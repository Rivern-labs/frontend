'use client';

import { useApp } from '@/app/lib/store';

export default function SourcesPanel() {
  const { showSourcesPanel, setShowSourcesPanel } = useApp();

  return (
    <div
      className="h-screen bg-bg-secondary border-l border-border-color overflow-hidden transition-all duration-250 shrink-0"
      style={{
        width: showSourcesPanel ? '340px' : '0px',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div className="w-[340px] h-full flex flex-col">
        <div className="flex items-center justify-between px-4 h-14 border-b border-border-color shrink-0">
          <h3 className="text-sm font-semibold text-text-primary">Sources</h3>
          <button
            onClick={() => setShowSourcesPanel(false)}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-hover transition-colors"
            aria-label="Close sources"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="text-sm text-text-tertiary text-center py-8">
            No sources to display yet.
          </div>
        </div>
      </div>
    </div>
  );
}
