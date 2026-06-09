import { useMemo, useState } from 'react';
import { APP_CONFIG, ROUTES } from '../config/appConfig.js';
import { jollyApi } from '../services/jollyApi.js';
import { createId, latestMessageWithSources } from '../utils/collections.js';

const initialDraft = {
  template: null,
  counterparty: '',
  purpose: '',
  output: null,
  loading: false,
  error: null,
};

export function useWorkspaceController({ bootstrap, auth }) {
  const [view, setView] = useState(ROUTES.home);
  const [threads, setThreads] = useState(() => bootstrap.threads || []);
  const [activeThreadId, setActiveThreadId] = useState(() => bootstrap.threads?.[0]?.id || null);
  const [query, setQuery] = useState('');
  const [pendingQuery, setPendingQuery] = useState(null);
  const [chatStatus, setChatStatus] = useState('idle');
  const [chatError, setChatError] = useState(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [draft, setDraft] = useState(initialDraft);

  const activeThread = useMemo(
    () => threads.find((thread) => thread.id === activeThreadId) || null,
    [threads, activeThreadId],
  );

  const activeSources = useMemo(
    () => latestMessageWithSources(activeThread?.messages)?.sources || [],
    [activeThread],
  );

  function navigate(nextView) {
    setView(nextView);
    setMobileSidebarOpen(false);
  }

  function startNewThread() {
    setActiveThreadId(null);
    setQuery('');
    setSourcesOpen(false);
    setView(ROUTES.home);
  }

  async function submitQuery(value = query, source = 'manual', sessionOverride = null) {
    const cleanQuery = value.trim();
    if (!cleanQuery || chatStatus === 'loading') return;
    const effectiveSession = sessionOverride || auth.session;
    const isSignedIn = Boolean(effectiveSession?.token);

    if (!isSignedIn) {
      window.localStorage.setItem(APP_CONFIG.storageKeys.seenAuthGate, 'true');
      setPendingQuery({ query: cleanQuery, source });
      setAuthOpen(true);
      return;
    }

    setChatStatus('loading');
    setChatError(null);
    setQuery('');
    setView(ROUTES.thread);
    setSourcesOpen(false);

    const threadId = activeThreadId || createId('thread');
    const userMessage = { id: createId('message'), role: 'user', content: cleanQuery };

    setThreads((current) => {
      const existing = current.find((thread) => thread.id === threadId);
      if (existing) {
        return current.map((thread) =>
          thread.id === threadId ? { ...thread, messages: [...thread.messages, userMessage] } : thread,
        );
      }

      return [{ id: threadId, title: cleanQuery.slice(0, 56), messages: [userMessage] }, ...current];
    });
    setActiveThreadId(threadId);

    const assistantMessageId = createId('message');
    const assistantMessage = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      sources: [],
      followUps: [],
    };

    setThreads((current) =>
      current.map((thread) =>
        thread.id === threadId
          ? {
            ...thread,
            title: thread.title || cleanQuery.slice(0, 56),
            messages: [...thread.messages, assistantMessage],
          }
          : thread,
      ),
    );

    try {
      await jollyApi.ask(
        { query: cleanQuery, source, threadId },
        {
          token: effectiveSession.token,
          onToken: (chunk) => {
            setThreads((current) =>
              current.map((thread) => {
                if (thread.id !== threadId) return thread;
                return {
                  ...thread,
                  messages: thread.messages.map((m) =>
                    m.id === assistantMessageId ? { ...m, content: m.content + String(chunk) } : m,
                  ),
                };
              }),
            );
          },
          onDone: () => {
            setThreads((current) =>
              current.map((thread) =>
                thread.id === threadId
                  ? {
                    ...thread,
                    messages: thread.messages.map((m) =>
                      m.id === assistantMessageId
                        ? {
                          ...m,
                          content: m.content.trimEnd(),
                        }
                        : m,
                    ),
                  }
                  : thread,
              ),
            );
          },
        },
      );
    } catch (error) {
      setChatError(error);
      if (error.status === 401) {
        auth.signOut();
        setPendingQuery({ query: cleanQuery, source });
        setAuthOpen(true);
      }
    } finally {
      setChatStatus('idle');
    }
  }

  async function resumePendingQuery(sessionOverride = null) {
    if (!pendingQuery) return;
    const nextQuery = pendingQuery;
    setPendingQuery(null);
    await submitQuery(nextQuery.query, nextQuery.source, sessionOverride);
  }

  async function createDraft(event) {
    event.preventDefault();
    if (!draft.template || draft.loading) return;

    setDraft((current) => ({ ...current, loading: true, error: null }));

    try {
      const output = await jollyApi.createDraft({
        templateId: draft.template.id,
        templateName: draft.template.name,
        counterparty: draft.counterparty,
        purpose: draft.purpose,
      });
      setDraft((current) => ({ ...current, output, loading: false }));
    } catch (error) {
      setDraft((current) => ({ ...current, loading: false, error }));
    }
  }

  return {
    view,
    navigate,
    threads,
    activeThread,
    activeThreadId,
    setActiveThreadId,
    query,
    setQuery,
    chatStatus,
    chatError,
    sourcesOpen,
    setSourcesOpen,
    activeSources,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    activeModal,
    setActiveModal,
    settingsOpen,
    setSettingsOpen,
    authOpen,
    setAuthOpen,
    pendingQuery,
    setPendingQuery,
    submitQuery,
    resumePendingQuery,
    startNewThread,
    draft,
    setDraft,
    resetDraft: () => setDraft(initialDraft),
    createDraft,
  };
}
