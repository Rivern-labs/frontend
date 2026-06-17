"use client";

import { useApp, useAuth } from "@/app/lib/store";
import type { ViewType } from "@/app/types/api";
import UserCard from "./UserCard";

const NAV_ITEMS: { view: ViewType; label: string; icon: React.ReactNode }[] = [
  {
    view: "home",
    label: "Home",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    view: "library",
    label: "Library",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    view: "draft",
    label: "Draft",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
];

const CUSTOMIZE_ITEMS: {
  label: string;
  badge: string | null;
  icon: React.ReactNode;
}[] = [
  {
    label: "Skills",
    badge: "5",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    label: "Connectors",
    badge: "32",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14" />
        <path d="M12 5l7 7-7 7" />
      </svg>
    ),
  },
  {
    label: "Workflows",
    badge: null,
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="8" height="8" x="3" y="3" rx="2" />
        <path d="M7 11v4a2 2 0 0 0 2 2h4" />
        <rect width="8" height="8" x="13" y="13" rx="2" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const {
    activeView,
    setActiveView,
    sidebarCollapsed,
    toggleSidebar,
    threads,
    setActiveThreadId,
    setShowAuthOverlay,
  } = useApp();
  const { isAuthenticated } = useAuth();

  return (
    <aside
      className={`h-screen bg-bg-sidebar border-r border-border-color flex flex-col shrink-0 transition-all duration-250 relative ${
        sidebarCollapsed ? "w-14" : "w-70"
      }`}
      style={{ transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)" }}
    >
      {/* Logo + Toggle */}
      <div className="flex items-center h-14 px-4 border-b border-border-color relative shrink-0">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent-gold flex items-center justify-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0d1117"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span className="font-semibold text-base text-text-primary">
              Jolly AI
            </span>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="mx-auto">
            <div className="w-7 h-7 rounded-lg bg-accent-gold flex items-center justify-center">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0d1117"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="absolute right-3 w-7 h-7 flex items-center justify-center rounded-lg text-text-tertiary opacity-0 hover:opacity-100 hover:bg-bg-hover transition-all duration-150"
          aria-label="Toggle sidebar"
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
            <rect width="18" height="18" x="3" y="3" rx="2" />
            {!sidebarCollapsed && <line x1="9" y1="3" x2="9" y2="21" />}
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-6">
        {/* Navigation */}
        <nav className="space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              onClick={() => setActiveView(item.view)}
              className={`flex items-center gap-2.5 w-full h-10 px-3 rounded-[10px] text-sm transition-colors duration-150 ${
                activeView === item.view
                  ? "bg-bg-active text-text-primary font-semibold"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
              } ${sidebarCollapsed ? "justify-center" : ""}`}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <span className="shrink-0">{item.icon}</span>
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Customize Section */}
        {/* {!sidebarCollapsed && (
          <div>
            <div className="px-3 mb-1 text-xs font-semibold uppercase tracking-wider text-text-quaternary">
              Customize
            </div>
            <div className="space-y-0.5">
              {CUSTOMIZE_ITEMS.map((item) => (
                <button
                  key={item.label}
                  className="flex items-center gap-2.5 w-full h-10 px-3 rounded-[10px] text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors duration-150"
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="text-xs text-text-quaternary">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Spaces */}
        {/* {!sidebarCollapsed && (
          <div>
            <div className="px-3 mb-1 text-xs font-semibold uppercase tracking-wider text-text-quaternary">
              Spaces
            </div>
            <button className="flex items-center gap-2.5 w-full h-10 px-3 rounded-[10px] text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors duration-150">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <path d="M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                <path d="M6 22a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3" />
              </svg>
              <span>Workspace</span>
            </button>
          </div>
        )} */}

        {/* Threads */}
        {!sidebarCollapsed && threads.length > 0 && (
          <div>
            <div className="px-3 mb-1 text-xs font-semibold uppercase tracking-wider text-text-quaternary">
              Threads
            </div>
            <div className="space-y-0.5">
              {threads.slice(0, 10).map((thread) => (
                <button
                  key={thread.id}
                  onClick={() => {
                    setActiveThreadId(thread.id);
                  }}
                  className="flex items-center gap-2.5 w-full h-9 px-3 rounded-[10px] text-xs text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors duration-150 truncate"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  <span className="truncate">{thread.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* New Thread + User */}
      <div className="px-2 py-3 border-t border-border-color space-y-2 shrink-0">
        <button
          onClick={() => {
            if (!isAuthenticated) {
              setShowAuthOverlay(true);
              return;
            }
            setActiveView("home");
          }}
          className={`flex items-center gap-2.5 w-full h-10 px-3 rounded-[10px] text-sm font-medium text-white bg-accent-primary hover:bg-accent-secondary transition-colors duration-150 ${
            sidebarCollapsed ? "justify-center" : ""
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          {!sidebarCollapsed && <span>New Thread</span>}
        </button>
        <UserCard />
      </div>
    </aside>
  );
}
