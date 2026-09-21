"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SearchBar from "@/app/components/ui/SearchBar";
import { openChatSocket, sendChatMessage } from "@/app/lib/api";
import { useApp, useAuth } from "@/app/lib/store";
import type { Message } from "@/app/types/api";

const markdownPlugins = [remarkGfm];

export default function ChatView() {
  const { activeThreadId, threads } = useApp();
  const { token } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [showCitations, setShowCitations] = useState<number | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const pendingTextRef = useRef("");
  const animationFrameRef = useRef<number | null>(null);

  const thread = threads.find((t) => t.id === activeThreadId);
  const displayMessages = messages;

  // Seed messages from store thread when entering a chat
  useEffect(() => {
    if (
      thread?.messages &&
      thread.messages.length > 0 &&
      messages.length === 0
    ) {
      setMessages(thread.messages);
    }
  }, [thread?.id]);

  // WebSocket connection lifecycle
  useEffect(() => {
    if (!activeThreadId || !token) return;

    let cancelled = false;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let connTimeout: ReturnType<typeof setTimeout> | null = null;

    function doConnect() {
      if (cancelled) return;

      // Clean previous socket
      if (wsRef.current) {
        wsRef.current.onopen = null;
        wsRef.current.onmessage = null;
        wsRef.current.onclose = null;
        wsRef.current.onerror = null;
        wsRef.current.close();
        wsRef.current = null;
      }

      setConnectionError("Connecting...");
      console.log("[Jolly AI] 💬 chat — connecting", {
        sessionId: activeThreadId,
      });

      const ws = openChatSocket(token!, activeThreadId!);
      wsRef.current = ws;

      // Connection timeout (30s)
      connTimeout = setTimeout(() => {
        if (ws.readyState === WebSocket.CONNECTING && !cancelled) {
          console.warn("[Jolly AI] ⚠️ chat — connection timed out");
          setConnectionError("Connection timed out. Retrying...");
          ws.close();
        }
      }, 30_000);

      ws.onopen = () => {
        if (cancelled) return;
        console.log("[Jolly AI] 💬 chat — connected", {
          sessionId: activeThreadId,
        });
        if (connTimeout) {
          clearTimeout(connTimeout);
          connTimeout = null;
        }
        setConnectionError(null);
        setIsStreaming(false);
      };

      const flushPendingText = () => {
        const text = pendingTextRef.current;
        pendingTextRef.current = "";
        animationFrameRef.current = null;
        if (!text) return;

        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last?.role === "assistant") {
            const updated = prev.slice();
            updated[updated.length - 1] = {
              ...last,
              content: last.content + text,
            };
            return updated;
          }
          return [
            ...prev,
            { id: crypto.randomUUID(), role: "assistant", content: text },
          ];
        });
      };

      ws.onmessage = (event) => {
        if (cancelled) return;
        const text = event.data as string;
        if (text.startsWith("[ERROR]")) {
          console.error("[Jolly AI] ❌ chat — server error:", text);
          setIsStreaming(false);
          return;
        }

        setIsStreaming(true);
        pendingTextRef.current += text;
        if (animationFrameRef.current === null) {
          animationFrameRef.current = requestAnimationFrame(flushPendingText);
        }
      };

      ws.onclose = (event) => {
        if (cancelled) return;
        console.log("[Jolly AI] 💬 chat — closed", {
          code: event.code,
          reason: event.reason,
        });
        if (animationFrameRef.current !== null) {
          cancelAnimationFrame(animationFrameRef.current);
          flushPendingText();
        }
        setIsStreaming(false);
        wsRef.current = null;
        if (connTimeout) {
          clearTimeout(connTimeout);
          connTimeout = null;
        }

        // Auto-reconnect on abnormal close (not 1000=normal, 1001=going away)
        if (event.code !== 1000 && event.code !== 1001) {
          setConnectionError("Disconnected. Reconnecting in 3s...");
          reconnectTimer = setTimeout(doConnect, 3000);
        }
      };

      ws.onerror = () => {
        if (cancelled) return;
        console.error("[Jolly AI] ❌ chat — WebSocket error");
        // onclose will follow
      };
    }

    doConnect();

    return () => {
      cancelled = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (connTimeout) clearTimeout(connTimeout);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      pendingTextRef.current = "";
      if (wsRef.current) {
        wsRef.current.onopen = null;
        wsRef.current.onmessage = null;
        wsRef.current.onclose = null;
        wsRef.current.onerror = null;
        wsRef.current.close(1000, "Component unmounted");
        wsRef.current = null;
      }
      setConnectionError(null);
    };
  }, [activeThreadId, token]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayMessages, isStreaming]);

  const handleSearch = (query: string) => {
    const newMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: query,
    };
    setMessages((prev) => [...prev, newMsg]);

    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      console.log("[Jolly AI] 💬 chat — sending message", {
        sessionId: activeThreadId,
      });
      sendChatMessage(ws, activeThreadId!, query);
    } else {
      console.warn(
        "[Jolly AI] ⚠️ chat — WS not open, queueing. State:",
        ws?.readyState,
      );
      // If connecting, wait for open then send
      if (ws && ws.readyState === WebSocket.CONNECTING) {
        const onOpen = ws.onopen;
        ws.onopen = () => {
          if (onOpen) (onOpen as () => void)();
          sendChatMessage(ws, activeThreadId!, query);
        };
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[720px] mx-auto px-6 py-8">
          {connectionError && (
            <div className="mb-4 px-4 py-2 rounded-[10px] bg-accent-gold-bg border border-accent-gold-light text-sm text-accent-gold text-center animate-fade-in">
              {connectionError}
            </div>
          )}
          {displayMessages.length === 0 && !connectionError && (
            <div className="text-center py-16 text-text-tertiary text-sm">
              Ask a legal question to start the conversation.
            </div>
          )}
          {displayMessages.map((msg) => (
            <div
              key={msg.id}
              className="message py-6 border-b border-border-color last:border-b-0"
            >
              <div className="flex gap-4">
                <div
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    msg.role === "user"
                      ? "bg-accent-primary text-white"
                      : "bg-accent-gold-bg border border-accent-gold text-accent-gold"
                  }`}
                >
                  {msg.role === "user" ? "U" : "AI"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-text-primary leading-relaxed message-content">
                    {msg.content ? (
                      <ReactMarkdown remarkPlugins={markdownPlugins}>
                        {msg.content}
                      </ReactMarkdown>
                    ) : isStreaming ? (
                      "..."
                    ) : null}
                  </div>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {msg.citations.map((cite) => (
                        <button
                          key={cite.id}
                          onClick={() =>
                            setShowCitations(
                              showCitations === cite.id ? null : cite.id,
                            )
                          }
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-accent-gold-bg border border-accent-gold-light text-xs text-accent-gold hover:bg-accent-gold-light transition-colors"
                        >
                          <sup className="text-[10px]">{cite.id}</sup>
                          {cite.text.slice(0, 60)}...
                        </button>
                      ))}
                    </div>
                  )}
                  {msg.citations && showCitations && (
                    <div className="mt-2 p-3 rounded-[10px] bg-bg-secondary border border-border-color text-sm text-text-secondary">
                      {msg.citations.find((c) => c.id === showCitations)?.text}
                      <div className="text-xs text-text-tertiary mt-1">
                        Source:{" "}
                        {
                          msg.citations.find((c) => c.id === showCitations)
                            ?.source
                        }
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isStreaming &&
            displayMessages.filter((m) => m.role === "assistant").length >
              0 && (
              <div className="py-3 flex items-center gap-1.5 text-text-tertiary text-xs animate-fade-in">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-bounce [animation-delay:0.4s]" />
              </div>
            )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="sticky bottom-0 bg-bg-primary border-t border-border-color py-3 px-6">
        <div className="max-w-[720px] mx-auto">
          <SearchBar variant="thread" onSearch={handleSearch} />
        </div>
      </div>
    </div>
  );
}
