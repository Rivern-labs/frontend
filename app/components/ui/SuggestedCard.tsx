'use client';

import type { SuggestedQuery } from '@/app/types/api';
import { useApp } from '@/app/lib/store';

interface SuggestedCardProps {
  card: SuggestedQuery;
}

const ICONS: Record<string, React.ReactNode> = {
  search: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
  ),
  scale: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
    </svg>
  ),
  file: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  gavel: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m18 8 4 4" /><path d="m18 12 4-4" /><path d="M4 14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H3v10h1z" /><path d="M18 12h-4l-2 6" /><path d="M6 12h4l2 6" />
    </svg>
  ),
};

export default function SuggestedCard({ card }: SuggestedCardProps) {
  const { setSearchQuery } = useApp();

  const handleClick = () => {
    setSearchQuery(card.query);
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-3 h-11 px-3 rounded-[10px] bg-bg-secondary border border-border-color text-text-secondary text-sm cursor-pointer transition-all duration-150 hover:bg-bg-hover hover:border-border-focus hover:text-text-primary w-full"
    >
      <span className="text-accent-gold shrink-0">
        {ICONS[card.icon] || ICONS.search}
      </span>
      <span className="truncate">{card.label}</span>
    </button>
  );
}
