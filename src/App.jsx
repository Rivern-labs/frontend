import { ROUTES } from './config/appConfig.js';
import { MobileMenuButton, Sidebar } from './components/layout/Sidebar.jsx';
import { SourcesPanel } from './components/layout/SourcesPanel.jsx';
import { ErrorBoundary } from './components/shared/ErrorBoundary.jsx';
import { LoadingScreen } from './components/shared/LoadingScreen.jsx';
import { useAuth } from './hooks/useAuth.js';
import { useBootstrap } from './hooks/useBootstrap.js';
import { useWorkspaceController } from './hooks/useWorkspaceController.js';
import { AuthOverlay } from './features/auth/AuthOverlay.jsx';
import { DraftView } from './features/draft/DraftView.jsx';
import { HomeView } from './features/home/HomeView.jsx';
import { LibraryView } from './features/library/LibraryView.jsx';
import { CustomizeModal } from './features/modals/CustomizeModal.jsx';
import { ShareModal } from './features/modals/ShareModal.jsx';
import { SettingsOverlay } from './features/settings/SettingsOverlay.jsx';
import { ThreadView } from './features/thread/ThreadView.jsx';

function AppContent({ bootstrap }) {
  const auth = useAuth(bootstrap.settings.user);
  const workspace = useWorkspaceController({ bootstrap, auth });
  const loadingChat = workspace.chatStatus === 'loading';

  async function handleSignIn(credentials) {
    const session = await auth.signIn(credentials);
    await workspace.resumePendingQuery(session);
    workspace.setAuthOpen(false);
  }

  async function handleSignUp(credentials) {
    const session = await auth.signUp(credentials);
    await workspace.resumePendingQuery(session);
    workspace.setAuthOpen(false);
  }

  function handleThreadSelect(threadId) {
    workspace.setActiveThreadId(threadId);
    workspace.navigate(ROUTES.thread);
  }

  return (
    <div className="app dark-theme">
      <MobileMenuButton onClick={() => workspace.setMobileSidebarOpen(true)} />
      <Sidebar
        view={workspace.view}
        threads={workspace.threads}
        activeThreadId={workspace.activeThreadId}
        settings={bootstrap.settings}
        isAuthenticated={auth.isAuthenticated}
        user={auth.user}
        collapsed={workspace.sidebarCollapsed}
        mobileOpen={workspace.mobileSidebarOpen}
        onNavigate={workspace.navigate}
        onThreadSelect={handleThreadSelect}
        onNewThread={workspace.startNewThread}
        onOpenModal={workspace.setActiveModal}
        onOpenSettings={() => workspace.setSettingsOpen(true)}
        onOpenAuth={() => workspace.setAuthOpen(true)}
        onToggleCollapsed={() => workspace.setSidebarCollapsed((value) => !value)}
        onCloseMobile={() => workspace.setMobileSidebarOpen(false)}
      />
      {workspace.mobileSidebarOpen ? (
        <button className="sidebarBackdrop" onClick={() => workspace.setMobileSidebarOpen(false)} aria-label="Close sidebar" />
      ) : null}

      <main className="main">
        {workspace.view === ROUTES.home ? (
          <HomeView
            query={workspace.query}
            setQuery={workspace.setQuery}
            loading={loadingChat}
            onSubmit={workspace.submitQuery}
          />
        ) : null}
        {workspace.view === ROUTES.thread ? (
          <ThreadView
            thread={workspace.activeThread}
            query={workspace.query}
            setQuery={workspace.setQuery}
            loading={loadingChat}
            error={workspace.chatError}
            onSubmit={workspace.submitQuery}
            onToggleSources={() => workspace.setSourcesOpen((value) => !value)}
            onOpenShare={() => workspace.setActiveModal('share')}
          />
        ) : null}
        {workspace.view === ROUTES.library ? (
          <LibraryView prompts={bootstrap.libraryPrompts} onPrompt={workspace.submitQuery} />
        ) : null}
        {workspace.view === ROUTES.draft ? (
          <DraftView
            templates={bootstrap.draftTemplates}
            draft={workspace.draft}
            setDraft={workspace.setDraft}
            onCreateDraft={workspace.createDraft}
          />
        ) : null}
      </main>

      <SourcesPanel
        open={workspace.sourcesOpen}
        sources={workspace.activeSources}
        onClose={() => workspace.setSourcesOpen(false)}
      />

      {workspace.activeModal === 'share' ? <ShareModal onClose={() => workspace.setActiveModal(null)} /> : null}
      {['skills', 'connectors', 'workflows'].includes(workspace.activeModal) ? (
        <CustomizeModal
          type={workspace.activeModal}
          items={bootstrap.settings[workspace.activeModal]}
          onClose={() => workspace.setActiveModal(null)}
        />
      ) : null}
      {workspace.settingsOpen ? (
        <SettingsOverlay
          settings={bootstrap.settings}
          user={auth.user}
          token={auth.session?.token}
          onClose={() => workspace.setSettingsOpen(false)}
          onSignOut={() => {
            auth.signOut();
            workspace.setSettingsOpen(false);
          }}
        />
      ) : null}
      {workspace.authOpen ? (
        <AuthOverlay
          status={auth.status}
          error={auth.error}
          onSignIn={handleSignIn}
          onSignUp={handleSignUp}
          onClose={() => {
            workspace.setPendingQuery(null);
            workspace.setAuthOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

function App() {
  const bootstrap = useBootstrap();

  if (bootstrap.status === 'loading') {
    return <LoadingScreen />;
  }

  if (bootstrap.status === 'error') {
    return (
      <div className="app dark-theme loadingScreen">
        <div className="fatalError">
          <h1>Jolly AI could not start.</h1>
          <p>Check the backend configuration or enable demo mode.</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <AppContent bootstrap={bootstrap.data} />
    </ErrorBoundary>
  );
}

export default App;
