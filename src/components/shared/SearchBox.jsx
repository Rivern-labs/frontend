import { Search, Send } from 'lucide-react';

export function SearchBox({ query, setQuery, onSubmit, loading, compact = false }) {
  return (
    <form
      className={`searchBox ${compact ? 'compact' : ''}`.trim()}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Search className="searchIcon" size={19} aria-hidden="true" />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Ask any legal question..."
        aria-label="Ask any legal question"
        autoComplete="off"
        spellCheck="false"
      />
      <button className="sendButton" disabled={loading || !query.trim()} aria-label="Send">
        <Send size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
