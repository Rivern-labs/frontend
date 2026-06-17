// Auth
export interface SignUpRequest {
  username: string;
  email: string;
  password: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string | null;
  userId: string | null;
  email: string | null;
  error: string | null;
}

// Chat
export interface NewChatSessionRequest {
  initialQuery: string;
}

export interface ChatRequest {
  conversationId: string;
  message: string;
}

// Admin
export interface IngestResponse {
  message: string;
}

// App State
export type ViewType = 'home' | 'thread' | 'library' | 'draft';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
}

export interface Citation {
  id: number;
  text: string;
  source: string;
}

export interface Thread {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

export interface SuggestedQuery {
  icon: string;
  label: string;
  query: string;
}

export interface LibraryCard {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

export interface DraftTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
}
