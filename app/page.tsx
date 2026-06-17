'use client';

import { AuthProvider, AppProvider, useApp } from '@/app/lib/store';
import Sidebar from '@/app/components/layout/Sidebar';
import SourcesPanel from '@/app/components/layout/SourcesPanel';
import SettingsOverlay from '@/app/components/layout/SettingsOverlay';
import Notifications from '@/app/components/layout/Notifications';
import AuthOverlay from '@/app/components/auth/AuthOverlay';
import HomeView from '@/app/components/views/HomeView';
import ChatView from '@/app/components/views/ChatView';
import LibraryView from '@/app/components/views/LibraryView';
import DraftView from '@/app/components/views/DraftView';

function MainContent() {
  const { activeView } = useApp();
  return (
    <div className="flex-1 flex flex-col min-w-0 h-screen">
      <header className="flex items-center justify-end h-14 px-4 border-b border-border-color bg-bg-primary shrink-0">
        <Notifications />
      </header>
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex relative">
          {activeView === 'home' && <HomeView />}
          {activeView === 'thread' && <ChatView />}
          {activeView === 'library' && <LibraryView />}
          {activeView === 'draft' && <DraftView />}
        </div>
        <SourcesPanel />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <AppProvider>
        <div id="app" className="dark-theme">
          <Sidebar />
          <MainContent />
          <AuthOverlay />
          <SettingsOverlay />
        </div>
      </AppProvider>
    </AuthProvider>
  );
}

