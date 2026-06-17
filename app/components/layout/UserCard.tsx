'use client';

import { useAuth, useApp } from '@/app/lib/store';

export default function UserCard() {
  const { isAuthenticated, email, logout } = useAuth();
  const { setShowAuthOverlay, sidebarCollapsed } = useApp();

  const handleClick = () => {
    if (!isAuthenticated) {
      setShowAuthOverlay(true);
    }
  };

  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded-[10px] cursor-pointer transition-colors duration-150 hover:bg-bg-hover ${sidebarCollapsed ? 'justify-center' : ''}`}
      onClick={handleClick}
    >
      <div className={`shrink-0 w-[34px] h-[34px] rounded-full flex items-center justify-center text-sm font-semibold ${
        isAuthenticated
          ? 'bg-accent-primary text-white'
          : 'bg-bg-tertiary text-text-tertiary border border-dashed border-border-color'
      }`}>
        {isAuthenticated ? (email?.[0] ?? 'U').toUpperCase() : '?'}
      </div>
      {!sidebarCollapsed && (
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-text-primary truncate">
            {isAuthenticated ? email?.split('@')[0] ?? 'User' : 'Sign Up'}
          </div>
          <div className="text-xs text-text-tertiary truncate">
            {isAuthenticated ? (
              <span className="inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-gold" />
                Enterprise
              </span>
            ) : 'Create account'}
          </div>
        </div>
      )}
      {!sidebarCollapsed && isAuthenticated && (
        <button
          onClick={(e) => { e.stopPropagation(); logout(); }}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-hover transition-colors"
          aria-label="Settings"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        </button>
      )}
    </div>
  );
}
