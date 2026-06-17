"use client";

import { useState, useRef, type FormEvent } from "react";
import { useApp, useAuth } from "@/app/lib/store";

interface SearchBarProps {
  variant?: "hero" | "thread";
  onSearch?: (query: string) => void;
}

export default function SearchBar({
  variant = "hero",
  onSearch,
}: SearchBarProps) {
  const { searchQuery, setSearchQuery, setShowAuthOverlay } = useApp();
  const { isAuthenticated } = useAuth();
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;

    console.log('[Jolly AI] 🔍 searchbar — submit', { variant, query: q, isAuthenticated });

    if (!isAuthenticated) {
      console.log('[Jolly AI] 🔍 searchbar — auth required, showing overlay');
      setShowAuthOverlay(true);
      return;
    }

    console.log('[Jolly AI] 🔍 searchbar — dispatching onSearch', { variant, query: q });
    onSearch?.(q);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`
        flex items-center gap-2 w-full
        rounded-[20px] border-[1.5px] transition-all duration-150
        ${focused ? "border-border-focus shadow-glow" : "border-border-color"}
        ${
          variant === "hero"
            ? "max-w-170 bg-bg-search px-5 py-3"
            : "max-w-170 bg-bg-search px-4 py-2.5"
        }
      `}
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {variant === "thread" && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-text-tertiary shrink-0"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      )}
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={
          variant === "hero"
            ? "Ask any legal question..."
            : "Ask a follow-up..."
        }
        className="flex-1 bg-transparent text-text-primary text-base outline-none placeholder:text-text-quaternary"
        autoComplete="off"
      />
      <button
        type="submit"
        className="shrink-0 w-9 h-9 rounded-lg bg-accent-primary flex items-center justify-center text-white hover:bg-accent-secondary transition-colors duration-150"
        aria-label="Send"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </button>
    </form>
  );
}
