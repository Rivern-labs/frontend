'use client';

import { useApp } from '@/app/lib/store';

export default function Notifications() {
  const { showNotifications, setShowNotifications, notificationCount, setNotificationCount } = useApp();

  const togglePanel = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) {
      setNotificationCount(0);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={togglePanel}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-hover transition-colors relative"
        aria-label="Notifications"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {notificationCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent-gold text-[10px] font-bold flex items-center justify-center text-[#0d1117]">
            {notificationCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
          <div className="absolute right-0 top-full mt-2 w-[320px] bg-bg-primary border border-border-color rounded-xl shadow-md z-50 animate-slide-up">
            <div className="px-4 py-3 border-b border-border-color">
              <h3 className="text-sm font-semibold text-text-primary">Notifications</h3>
            </div>
            <div className="py-8 text-center text-sm text-text-tertiary">
              No new notifications.
            </div>
            <div className="px-4 py-2 border-t border-border-color">
              <button
                onClick={() => setNotificationCount(0)}
                className="w-full text-xs text-accent-gold hover:text-accent-gold-light transition-colors text-center"
              >
                Mark all as read
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
