"use client";

import { useApp } from "@/app/lib/store";

export default function SettingsOverlay() {
  const { showSettings, setShowSettings } = useApp();

  if (!showSettings) return null;

  return (
    <div className="fixed inset-0 z-200 flex animate-fade-in">
      <div
        className="fixed inset-0 bg-black/50"
        onClick={() => setShowSettings(false)}
      />
      <div className="relative ml-auto w-full max-w-250 bg-bg-primary h-full flex animate-slide-up shadow-xl">
        {/* Settings Sidebar */}
        <div className="w-65 bg-bg-secondary border-r border-border-color h-full flex flex-col shrink-0">
          <div className="flex items-center justify-between px-4 h-14 border-b border-border-color">
            <h2 className="text-sm font-semibold text-text-primary">
              Settings
            </h2>
            <button
              onClick={() => setShowSettings(false)}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-text-tertiary hover:text-text-primary hover:bg-bg-hover transition-colors"
              aria-label="Close settings"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 p-2 space-y-0.5">
            {["Account", "Profile", "Preferences", "Billing", "Team"].map(
              (section) => (
                <button
                  key={section}
                  className="w-full h-9 px-3 rounded-[10px] text-sm text-left text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
                >
                  {section}
                </button>
              ),
            )}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-180">
            <h3 className="text-lg font-semibold text-text-primary mb-1">
              Account
            </h3>
            <p className="text-sm text-text-secondary mb-6">
              Manage your account settings and preferences.
            </p>

            <div className="space-y-6">
              <div className="p-4 rounded-[10px] bg-bg-secondary border border-border-color">
                <h4 className="text-sm font-medium text-text-primary mb-2">
                  Email
                </h4>
                <input
                  type="email"
                  defaultValue="user@example.com"
                  className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary outline-none focus:border-border-focus focus:shadow-glow transition-all"
                />
              </div>
              <div className="p-4 rounded-[10px] bg-bg-secondary border border-border-color">
                <h4 className="text-sm font-medium text-text-primary mb-2">
                  Display Name
                </h4>
                <input
                  type="text"
                  defaultValue="User"
                  className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary outline-none focus:border-border-focus focus:shadow-glow transition-all"
                />
              </div>
              <div className="p-4 rounded-[10px] bg-bg-secondary border border-border-color">
                <h4 className="text-sm font-medium text-text-primary mb-2">
                  Theme
                </h4>
                <select className="w-full h-11 px-3.5 rounded-[10px] bg-bg-tertiary border border-border-color text-sm text-text-primary outline-none focus:border-border-focus focus:shadow-glow transition-all">
                  <option>Dark (default)</option>
                  <option>Light</option>
                  <option>System</option>
                </select>
              </div>
              <div className="p-4 rounded-[10px] bg-bg-secondary border border-border-color">
                <h4 className="text-sm font-medium text-text-primary mb-2">
                  Notifications
                </h4>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-text-secondary">
                    Email notifications
                  </span>
                  <span className="w-10 h-5.5 rounded-full bg-accent-gold relative cursor-pointer">
                    <span className="absolute top-0.75 left-0.75 w-4 h-4 rounded-full bg-white shadow-sm transition-transform translate-x-4.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
