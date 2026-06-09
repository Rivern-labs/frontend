import { MoreHorizontal, PanelRightOpen, Share2 } from 'lucide-react';
import { IconButton } from '../../components/shared/IconButton.jsx';
import { SearchBox } from '../../components/shared/SearchBox.jsx';
import { MessageList } from './MessageList.jsx';

export function ThreadView({
  thread,
  query,
  setQuery,
  loading,
  error,
  onSubmit,
  onToggleSources,
  onOpenShare,
}) {
  return (
    <section className="threadView">
      <header className="threadHeader">
        <strong>{thread?.title || 'New thread'}</strong>
        <div className="headerActions">
          <IconButton onClick={onToggleSources} label="Toggle sources">
            <PanelRightOpen size={18} aria-hidden="true" />
          </IconButton>
          <IconButton onClick={onOpenShare} label="Share thread">
            <Share2 size={18} aria-hidden="true" />
          </IconButton>
          <IconButton label="More options">
            <MoreHorizontal size={18} aria-hidden="true" />
          </IconButton>
        </div>
      </header>
      {error ? <div className="errorBanner">The last request failed. Please retry or check the backend connection.</div> : null}
      <MessageList thread={thread} loading={loading} onFollowUp={onSubmit} />
      <div className="threadComposer">
        <SearchBox query={query} setQuery={setQuery} onSubmit={onSubmit} loading={loading} compact />
      </div>
    </section>
  );
}
