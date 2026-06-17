'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ViewType, Thread } from '@/app/types/api';

// ─── Auth Context ───
interface AuthState {
  token: string | null;
  userId: string | null;
  email: string | null;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (token: string, userId: string, email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    token: null,
    userId: null,
    email: null,
    isAuthenticated: false,
  });

  const login = (token: string, userId: string, email: string) => {
    console.log('[Jolly AI] 🔐 login — auth success', { userId, email });
    setState({ token, userId, email, isAuthenticated: true });
  };

  const logout = () => {
    console.log('[Jolly AI] 🔓 logout — clearing auth state', { hadEmail: state.email });
    setState({ token: null, userId: null, email: null, isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// ─── App Context (view, sidebar, threads) ───
interface AppContextType {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  threads: Thread[];
  activeThreadId: string | null;
  setActiveThreadId: (id: string | null) => void;
  addThread: (thread: Thread) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  showAuthOverlay: boolean;
  setShowAuthOverlay: (show: boolean) => void;
  showSourcesPanel: boolean;
  setShowSourcesPanel: (show: boolean) => void;
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
  showNotifications: boolean;
  setShowNotifications: (show: boolean) => void;
  notificationCount: number;
  setNotificationCount: (n: number) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAuthOverlay, setShowAuthOverlay] = useState(false);
  const [showSourcesPanel, setShowSourcesPanel] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);

  const toggleSidebar = () => {
    const next = !sidebarCollapsed;
    console.log('[Jolly AI] 🔽 sidebar toggle', { collapsed: next });
    setSidebarCollapsed(next);
  };

  const addThread = (thread: Thread) => {
    console.log('[Jolly AI] 💬 addThread — new thread created', { threadId: thread.id, title: thread.title, messageCount: thread.messages.length });
    setThreads((prev) => [thread, ...prev]);
    setActiveThreadId(thread.id);
    setActiveView('thread');
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        sidebarCollapsed,
        toggleSidebar,
        threads,
        activeThreadId,
        setActiveThreadId,
        addThread,
        searchQuery,
        setSearchQuery,
        showAuthOverlay,
        setShowAuthOverlay,
        showSourcesPanel,
        setShowSourcesPanel,
        showSettings,
        setShowSettings,
        showNotifications,
        setShowNotifications,
        notificationCount,
        setNotificationCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
