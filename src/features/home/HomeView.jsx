import { BookOpen } from 'lucide-react';
import { suggestedQuestions } from '../../data/mockData.js';
import { SearchBox } from '../../components/shared/SearchBox.jsx';

export function HomeView({ query, setQuery, loading, onSubmit }) {
  return (
    <section className="homeView">
      <div className="hero">
        <div className="eyebrow">Legal Intelligence</div>
        <h1>Ask Jolly AI</h1>
        <p>Legal research, document analysis, drafting support, and sourced answers in one calm workspace.</p>
      </div>
      <SearchBox query={query} setQuery={setQuery} onSubmit={onSubmit} loading={loading} />
      <div className="suggestions">
        {suggestedQuestions.map((question) => (
          <button key={question} className="suggestion" onClick={() => onSubmit(question, 'suggestion')}>
            <BookOpen size={18} aria-hidden="true" />
            <span>{question}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
