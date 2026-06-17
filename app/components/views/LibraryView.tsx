'use client';

import { useApp } from '@/app/lib/store';
import type { LibraryCard } from '@/app/types/api';

const LIBRARY_CARDS: LibraryCard[] = [
  // Legal Research
  { id: '1', title: 'Case Law Analysis', description: 'Analyze a specific case or line of cases', category: 'Legal Research', icon: 'scale' },
  { id: '2', title: 'Statutory Interpretation', description: 'Interpret a statute or regulation', category: 'Legal Research', icon: 'search' },
  { id: '3', title: 'Precedent Check', description: 'Find precedents for a legal argument', category: 'Legal Research', icon: 'gavel' },
  { id: '4', title: 'Jurisdiction Research', description: 'Research law in a specific jurisdiction', category: 'Legal Research', icon: 'globe' },
  // Contract Analysis
  { id: '5', title: 'Contract Review', description: 'Review a contract for key clauses', category: 'Contract Analysis', icon: 'file' },
  { id: '6', title: 'Clause Comparison', description: 'Compare standard vs proposed clauses', category: 'Contract Analysis', icon: 'file' },
  { id: '7', title: 'Obligation Extractor', description: 'Extract obligations from a contract', category: 'Contract Analysis', icon: 'file' },
  // Sales & Business
  { id: '8', title: 'NDA Drafting', description: 'Draft a non-disclosure agreement', category: 'Sales & Business', icon: 'file' },
  { id: '9', title: 'Service Agreement', description: 'Draft a service agreement', category: 'Sales & Business', icon: 'file' },
  { id: '10', title: 'Terms of Service', description: 'Generate Terms of Service', category: 'Sales & Business', icon: 'file' },
  // Compliance & Regulation
  { id: '11', title: 'Compliance Checklist', description: 'Generate a compliance checklist for regulations', category: 'Compliance & Regulation', icon: 'scale' },
  { id: '12', title: 'GDPR Assessment', description: 'Assess GDPR compliance requirements', category: 'Compliance & Regulation', icon: 'search' },
  { id: '13', title: 'Data Protection', description: 'Analyze data protection obligations', category: 'Compliance & Regulation', icon: 'gavel' },
  { id: '14', title: 'ESG Compliance', description: 'Research ESG regulatory requirements', category: 'Compliance & Regulation', icon: 'globe' },
];

const CATEGORIES = ['Legal Research', 'Contract Analysis', 'Sales & Business', 'Compliance & Regulation'];

const ICON_MAP: Record<string, React.ReactNode> = {
  scale: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
    </svg>
  ),
  search: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
  ),
  gavel: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m18 8 4 4" /><path d="m18 12 4-4" /><path d="M4 14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H3v10h1z" /><path d="M18 12h-4l-2 6" /><path d="M6 12h4l2 6" />
    </svg>
  ),
  globe: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="2" x2="22" y1="12" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  file: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" />
    </svg>
  ),
};

function getCategoryCards(cards: LibraryCard[], category: string) {
  return cards.filter((c) => c.category === category);
}

export default function LibraryView() {
  const { setSearchQuery } = useApp();

  return (
    <div className="flex-1 overflow-y-auto px-6 py-8">
      <div className="max-w-[720px] mx-auto">
        <h1 className="library-title text-[1.5rem] font-bold text-text-primary mb-2">Library</h1>
        <p className="text-sm text-text-secondary mb-8">Choose a prompt template to get started</p>

        {CATEGORIES.map((category) => {
          const cards = getCategoryCards(LIBRARY_CARDS, category);
          return (
            <div key={category} className="mb-10">
              <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">{category}</h2>
              <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
                {cards.map((card) => (
                  <button
                    key={card.id}
                    onClick={() => { setSearchQuery(card.title); }}
                    className="flex flex-col gap-2 p-4 rounded-[10px] bg-bg-secondary border border-border-color text-left cursor-pointer transition-all duration-150 hover:border-accent-gold hover:bg-bg-hover"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-accent-gold shrink-0">
                        {ICON_MAP[card.icon] || ICON_MAP.file}
                      </span>
                      <span className="text-sm font-medium text-text-primary">{card.title}</span>
                    </div>
                    <p className="text-xs text-text-tertiary leading-relaxed">{card.description}</p>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
