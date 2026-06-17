'use client';

import SearchBar from '@/app/components/ui/SearchBar';
import SuggestedCard from '@/app/components/ui/SuggestedCard';
import { useApp, useAuth } from '@/app/lib/store';
import { createChatSession } from '@/app/lib/api';
import type { Thread, Message } from '@/app/types/api';

const SUGGESTED: { icon: string; label: string; query: string }[] = [
  { icon: 'scale', label: 'Right to privacy under Article 21', query: 'What is the right to privacy under Article 21?' },
  { icon: 'gavel', label: 'Landmark judgment on corporate liability', query: 'Summarize landmark judgment on corporate liability in India' },
  { icon: 'file', label: 'Draft a non-disclosure agreement', query: 'Draft a standard non-disclosure agreement' },
  { icon: 'search', label: 'Recent Supreme Court rulings on AI', query: 'Recent Supreme Court rulings on artificial intelligence' },
];

export default function HomeView() {
  const { addThread, setSearchQuery } = useApp();
  const { token, isAuthenticated } = useAuth();

  const handleSearch = async (query: string) => {
    console.log('[Jolly AI] 🏠 home — search initiated', { query, isAuthenticated });
    setSearchQuery('');

    if (!token) {
      console.error('[Jolly AI] ❌ home — no auth token available');
      return;
    }

    try {
      console.log('[Jolly AI] 🏠 home — calling createChatSession', { query });
      const sessionId = await createChatSession(token, query);
      console.log('[Jolly AI] 🏠 home — session created', { sessionId });

      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: query,
      };

      const newThread: Thread = {
        id: sessionId,
        title: query.slice(0, 60) + (query.length > 60 ? '...' : ''),
        messages: [userMessage],
        createdAt: new Date(),
      };

      addThread(newThread);
    } catch (err) {
      console.error('[Jolly AI] ❌ home — createChatSession failed', err);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 animate-fade-up">
      <div className="text-center mb-8 max-w-xl">
        <h1 className="hero-title text-[2.6rem] font-bold text-text-primary leading-tight">
          What legal question<br />can I help with?
        </h1>
        <p className="text-text-secondary text-base mt-3">
          AI-powered legal research and drafting assistant
        </p>
      </div>

      <SearchBar variant="hero" onSearch={handleSearch} />

      <div className="mt-10 w-full max-w-[680px]">
        <div className="grid grid-cols-2 gap-2">
          {SUGGESTED.map((card, i) => (
            <SuggestedCard key={i} card={card} />
          ))}
        </div>
      </div>

      <div className="mt-12 text-xs text-text-quaternary text-center">
        <p>Jolly AI can make mistakes. Verify important legal information.</p>
      </div>
    </div>
  );
}
