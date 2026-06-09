import { Sparkles } from 'lucide-react';
import { groupBy } from '../../utils/collections.js';

export function LibraryView({ prompts, onPrompt }) {
  const groupedPrompts = groupBy(prompts, (prompt) => prompt.section);

  return (
    <section className="contentView">
      <div className="viewIntro">
        <h2>Prompt Library</h2>
        <p>Reusable legal, compliance, and business prompts tuned for Jolly AI workflows.</p>
      </div>
      {Object.entries(groupedPrompts).map(([section, items]) => (
        <div className="librarySection" key={section}>
          <h3>{section}</h3>
          <div className="cardGrid">
            {items.map((item) => (
              <button className="promptCard" key={item.title} onClick={() => onPrompt(item.prompt, 'library')}>
                <Sparkles size={20} aria-hidden="true" />
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
