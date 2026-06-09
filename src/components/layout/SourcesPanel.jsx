import { X } from 'lucide-react';
import { IconButton } from '../shared/IconButton.jsx';

export function SourcesPanel({ open, sources, onClose }) {
  return (
    <aside className={`sourcesPanel ${open ? 'open' : ''}`}>
      <div className="panelHeader">
        <strong>Sources</strong>
        <IconButton onClick={onClose} label="Close sources">
          <X size={18} aria-hidden="true" />
        </IconButton>
      </div>
      {sources.length ? (
        sources.map((source) => (
          <article className="sourceCard" key={source.id}>
            <span>{source.domain}</span>
            <strong>{source.title}</strong>
            <p>{source.excerpt}</p>
            <small>{source.date}</small>
          </article>
        ))
      ) : (
        <p className="empty">Sources appear after a researched answer.</p>
      )}
    </aside>
  );
}
