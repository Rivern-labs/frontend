# BACKEND.md

API contract for the **legalAI** backend, intended as the single source of truth
for the frontend coding agent.

The current backend is a microservice system where **Java/Spring services own
all frontend-facing request handlers**. The Go services are internal workers:

- `retrieval` is a gRPC service called by the Java `chat` service.
- `ingestion` consumes Kafka messages published by the Java `admin` service.

Do not call Go services directly from the frontend.

---

## 1. Architecture

### Frontend-facing services

| Service | Stack | Port | Frontend role |
| - | - | - | - |
| `authentication` | Spring Boot | `8081` | Signup, signin, Google OAuth redirect, JWKS |
| `admin` | Spring Boot | `8080` | Document upload/ingestion request |
| `chat` | Spring Boot | `8085` | Chat session creation and chat WebSocket streaming |

### Internal services

| Service | Stack | Port / transport | Role |
| - | - | - | - |
| `retrieval` | Go | gRPC on `GRPC_URL` | Embeds query, searches Pinecone, reranks, returns prompt-ready context to `chat` |
| `ingestion` | Go | Kafka consumer; empty HTTP server on `:8083` | Reads `document-ingestion-topic`, chunks/embeds/upserts documents |

### Main request flows

1. Auth:
   frontend -> `authentication` -> Postgres -> JWT response.
2. Document ingestion:
   frontend -> `admin` -> S3 upload -> Kafka `document-ingestion-topic` -> Go `ingestion` -> Pinecone.
3. Chat:
   frontend -> `chat` `POST /chat/new` -> Go `retrieval` gRPC -> Mongo chat session.
   frontend -> `chat` WebSocket `/ws/chat` -> LLM streaming response.

---

## 2. Endpoint Inventory

These are the frontend-facing endpoints present in the Java services.

| # | Service | Method | Path | Auth |
| - | - | - | - | - |
| 1 | authentication | POST | `/auth/signup` | none |
| 2 | authentication | POST | `/auth/signin` | none |
| 3 | authentication | GET | `/auth/oauth2/google` | none |
| 4 | authentication | GET | `/.well-known/jwks.json` | none |
| 5 | admin | POST | `/admin/ingest` | JWT |
| 6 | admin | GET | `/health` | JWT by current `SecurityConfig` |
| 7 | chat | POST | `/chat/new` | JWT |
| 8 | chat | WebSocket | `/ws/chat?sessionId=<id>&token=<jwt>` | JWT query parameter |

There is no frontend-facing `POST /retrieval/query` endpoint in the current
architecture. Retrieval is internal gRPC only.

---

## 3. Authentication Model

- Tokens are issued by `authentication` from `/auth/signup`, `/auth/signin`,
  or the OAuth2 success handler.
- JWT `sub` is the user id UUID string.
- JWTs are signed with a generated RSA keypair in `EncryptionService`.
- The public key is exposed by `GET /.well-known/jwks.json` with key id
  `auth-key-1`.
- The `chat` service validates JWTs by fetching JWKS from
  `AUTHSERVICE_ENDPOINT/.well-known/jwks.json`.
- `chat` WebSocket auth uses a `token` query parameter, not an
  `Authorization` header.
- There is no refresh endpoint. On `401`, force re-signin.

Important current-code caveat: `admin` is configured as a JWT resource server,
but its `application.yaml` uses `spring.security.jwt.secret` while
`SecurityConfig` looks for `security.jwt.secret`. If this is not corrected by
environment or config binding, admin JWT validation may not start correctly.

---

## 4. Endpoints

### 4.1 `POST /auth/signup`

Create a user and return a JWT.

**Request - `application/json`**

DTO: `authentication/.../controllers/dto/SignUpRequest.java`

```java
public class SignUpRequest {
    String email;
    String password;
    String username;
}
```

Example:

```json
{
  "username": "Asha",
  "email": "user@example.com",
  "password": "plaintext-password"
}
```

**Response - 201 Created, `application/json`**

DTO: `AuthResponse.java`

```java
public class AuthResponse {
    private String token;
    private String userId;
    private String email;
    private String error;
}
```

Example:

```json
{
  "token": "eyJhbGciOiJSUzI1NiJ9...",
  "userId": "b1e3a3b0-1a2b-4c3d-9e8f-0123456789ab",
  "email": "user@example.com",
  "error": null
}
```

**Validation failures**

The controller returns `400` with an `AuthResponse` body, not `{ "error": ... }`,
for missing direct fields:

```json
{
  "token": null,
  "userId": null,
  "email": null,
  "error": "Username is required"
}
```

Possible messages:

- `Username is required`
- `Email is required`
- `Password is required`

**Exception responses**

Exception handlers return `Map<String, String>`:

```json
{ "error": "Email already in use" }
```

| Status | When |
| - | - |
| 400 | `IllegalArgumentException` |
| 409 | Runtime message contains `already in use` |
| 500 | Any other runtime error |

---

### 4.2 `POST /auth/signin`

Authenticate a user and return a JWT.

**Request - `application/json`**

DTO: `SignInRequest.java`

```java
public class SignInRequest {
    private String email;
    private String password;
}
```

Example:

```json
{
  "email": "user@example.com",
  "password": "plaintext-password"
}
```

**Response - 200 OK, `application/json`**

Same `AuthResponse` shape as signup:

```json
{
  "token": "eyJhbGciOiJSUzI1NiJ9...",
  "userId": "b1e3a3b0-1a2b-4c3d-9e8f-0123456789ab",
  "email": "user@example.com",
  "error": null
}
```

**Validation failures**

Missing direct fields return `400` with an `AuthResponse` body:

```json
{
  "token": null,
  "userId": null,
  "email": null,
  "error": "Email is required"
}
```

**Exception responses**

| Status | When |
| - | - |
| 400 | `IllegalArgumentException` |
| 401 | Runtime message contains `Invalid email or password` |
| 401 | Runtime message contains `expired`, `revoked`, or `Invalid refresh token` |
| 409 | Runtime message contains `already in use` |
| 500 | Any other runtime error |

---

### 4.3 `GET /auth/oauth2/google`

Starts Google OAuth2 login.

**Request**

No body.

**Response**

`302 Found` with:

```http
Location: /oauth2/authorization/google
```

After successful OAuth login, `OAuth2LoginSuccessHandler` writes an auth JSON
body:

```json
{
  "token": "eyJhbGciOiJSUzI1NiJ9...",
  "userId": "b1e3a3b0-1a2b-4c3d-9e8f-0123456789ab",
  "email": "user@example.com"
}
```

---

### 4.4 `GET /.well-known/jwks.json`

Returns the authentication service public RSA key for downstream JWT
verification.

**Response - 200 OK, `application/json`**

Shape:

```json
{
  "keys": [
    {
      "kty": "RSA",
      "kid": "auth-key-1",
      "n": "...",
      "e": "AQAB"
    }
  ]
}
```

The exact JWK fields are produced by Nimbus `RSAKey.toPublicJWK()`.

---

### 4.5 `POST /admin/ingest`

Upload a single PDF for ingestion. The Java `admin` service stores the file in
S3 and publishes a Kafka `IngestionMessage`; the Go `ingestion` service later
consumes that message.

**Request - `multipart/form-data`**

Controller: `admin/.../controller/AdminController.java`

| Field | Type | Required | Description |
| - | - | - | - |
| `file` | File | yes | PDF document. Max request/file size is `50MB`. |
| `court` | string | yes | Court name. |
| `caseTitle` | string | yes | Case title. |

Headers:

```http
Authorization: Bearer <jwt>
Content-Type: multipart/form-data; boundary=...
```

**Response - 200 OK, `text/plain`**

Possible current source responses:

- `PDF received for ingestion`
- `Invalid file type. Please upload a PDF document.`

The invalid file type case currently returns HTTP `200`, so the frontend should
treat the text body as the status.

**Errors**

| Status | Body | When |
| - | - | - |
| 400 | `No PDF file provided` | `file` missing or empty |
| 401 | framework-generated | Missing/invalid JWT |
| 413 | framework/gateway-generated | File larger than 50 MB |
| 500 | Spring default error JSON | S3 or Kafka failure |

**Published Kafka message**

DTO: `admin/.../kafka/dto/IngestionMessage.java`

```java
public class IngestionMessage {
    private String documentId;
    private String documentUrl;
    private String caseTitle;
    private String court;
}
```

---

### 4.6 `GET /health`

Admin service health endpoint.

**Request**

No body.

**Response - 200 OK, `text/plain`**

```text
Health check passed
```

Current `admin` security config requires authentication for every non-OPTIONS
request, so this endpoint is JWT-protected unless security rules are changed.

---

### 4.7 `POST /chat/new`

Create a chat session for the authenticated user. This endpoint calls internal
Go retrieval over gRPC using the initial query, stores a Mongo chat session, and
returns the session id.

**Request - `application/json`**

DTO: `chat/.../dto/NewChatSessionRequest.java`

```java
public record NewChatSessionRequest(String initialQuery) {
}
```

Headers:

```http
Authorization: Bearer <jwt>
Content-Type: application/json
```

Example:

```json
{
  "initialQuery": "What is the right to privacy under Article 21?"
}
```

**Response - 200 OK, `text/plain`**

Body is the chat session id:

```text
5f460f12-d9af-42c5-bf9d-1d815a40ec64
```

**Errors**

| Status | Body | When |
| - | - | - |
| 400 | `{ "error": "query must not be blank" }` | Blank `initialQuery` rejected by `RetrievalClient` |
| 401 | framework-generated | Missing/invalid JWT |
| 500 | `{ "error": "..." }` | Retrieval, Mongo, or LLM orchestration failure |

---

### 4.8 `WebSocket /ws/chat?sessionId=<id>&token=<jwt>`

Streams chat responses from the Java `chat` service.

**Handshake**

The JWT is passed as the `token` query parameter and validated by
`JwtHandshakeInterceptor`.

Example URL:

```text
ws://localhost:8085/ws/chat?sessionId=5f460f12-d9af-42c5-bf9d-1d815a40ec64&token=<jwt>
```

If `token` is missing or invalid, the handshake is rejected.

**Initial assistant response**

When the WebSocket connects, `ChatWebSocketHandler.afterConnectionEstablished`
loads the session. If the session only contains the initial user query and the
system prompt, it immediately streams the initial assistant response as text
messages.

**Client message**

DTO: `chat/.../dto/ChatRequest.java`

```java
public record ChatRequest(
        String conversationId,
        String message) {
}
```

Example WebSocket text frame:

```json
{
  "conversationId": "5f460f12-d9af-42c5-bf9d-1d815a40ec64",
  "message": "How did later cases apply that principle?"
}
```

The handler also reads `sessionId` from the WebSocket URL query string. In
current code, streamed completion persistence uses `conversationId`, so clients
should set `conversationId` equal to the URL `sessionId`.

**Server messages**

Each text frame is a streamed token/string fragment from the assistant. There
is no structured completion envelope.

On stream error, the server sends a text frame prefixed with `[ERROR]`, for
example:

```text
[ERROR]LLM request failed
```

---

## 5. Internal Retrieval gRPC Contract

The frontend does not call this contract. It is documented so frontend and
backend agents understand where chat context comes from.

Proto source:

- `chat/src/main/proto/contextRequest.proto`
- `chat/src/main/proto/contextResponse.proto`

RPC:

```proto
service RetrievalService {
  rpc RetrieveContext(RetrieveContextRequest) returns (RetrieveContextResponse);
}

message RetrieveContextRequest {
  string query = 1;
}
```

The response contains:

- `chunks`: ordered retrieved legal chunks.
- `citations`: structured citation records.
- `prompt_ready_context`: preformatted context used by `chat` as an opaque
  prompt fragment.

Go implementation:

- `retrieval/main.go` starts `grpc.NewServer()`.
- `retrieval/handlers/query_handler.go` implements `RetrieveContext`.
- The service creates embeddings, searches Pinecone, reranks results, and
  returns `RetrieveContextResponse`.

---

## 6. Frontend Integration Recipe

### Auth flow

1. Call `/auth/signup` or `/auth/signin` to obtain `token`, `userId`, and
   `email`.
2. Store the token client-side according to the app's auth strategy.
3. Send `Authorization: Bearer <token>` to `/admin/ingest` and `/chat/new`.
4. Connect chat streaming with `/ws/chat?sessionId=<sessionId>&token=<token>`.
5. On any `401` or rejected WebSocket handshake, clear auth state and route the
   user back to sign-in.

### Example fetch/WebSocket helpers

```ts
const BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;
const WS_BASE = process.env.NEXT_PUBLIC_WS_BASE_URL!;

async function signUp(username: string, email: string, password: string) {
  const r = await fetch(`${BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
  const body = await r.json();
  if (!r.ok) throw body;
  return body; // { token, userId, email, error }
}

async function signIn(email: string, password: string) {
  const r = await fetch(`${BASE}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const body = await r.json();
  if (!r.ok) throw body;
  return body; // { token, userId, email, error }
}

async function ingest(token: string, file: File, court: string, caseTitle: string) {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("court", court);
  fd.append("caseTitle", caseTitle);

  const r = await fetch(`${BASE}/admin/ingest`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: fd,
  });
  if (!r.ok) throw new Error(await r.text());
  return r.text();
}

async function createChatSession(token: string, initialQuery: string) {
  const r = await fetch(`${BASE}/chat/new`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ initialQuery }),
  });
  if (!r.ok) throw await r.json();
  return r.text(); // session id
}

function openChatSocket(token: string, sessionId: string) {
  const url = new URL(`${WS_BASE}/ws/chat`);
  url.searchParams.set("sessionId", sessionId);
  url.searchParams.set("token", token);
  return new WebSocket(url);
}

function sendChatMessage(ws: WebSocket, sessionId: string, message: string) {
  ws.send(JSON.stringify({ conversationId: sessionId, message }));
}
```

---

## 7. Out Of Scope For The Frontend

- Go `retrieval`: internal gRPC only; no browser calls.
- Go `ingestion`: Kafka consumer only; no browser calls.
- Kafka, Kafka UI, Pinecone, OpenAI/OpenRouter/Groq, S3, Mongo, Postgres:
  backend infrastructure only.
