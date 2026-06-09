function parseInlineMarkdown(text) {
  if (!text) return '';

  const regex = /\*\*(.*?)\*\*/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const before = text.substring(lastIndex, match.index);
    if (before) parts.push(before);
    parts.push(<strong key={match.index}>{match[1]}</strong>);
    lastIndex = regex.lastIndex;
  }

  const after = text.substring(lastIndex);
  if (after) parts.push(after);

  return parts.length > 0 ? parts : text;
}

function Markdown({ text }) {
  if (!text) return null;

  const blocks = text.split(/\n\n+/);

  return (
    <div className="markdown-content">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('### ')) {
          return <h4 key={index}>{parseInlineMarkdown(trimmed.slice(4))}</h4>;
        }
        if (trimmed.startsWith('## ')) {
          return <h3 key={index}>{parseInlineMarkdown(trimmed.slice(3))}</h3>;
        }
        if (trimmed.startsWith('# ')) {
          return <h2 key={index}>{parseInlineMarkdown(trimmed.slice(2))}</h2>;
        }

        const lines = trimmed.split('\n');
        const elements = [];
        let currentList = null;

        const flushList = (key) => {
          if (!currentList) return;
          if (currentList.type === 'ul') {
            elements.push(
              <ul key={key}>
                {currentList.items.map((item, idx) => (
                  <li key={idx}>{parseInlineMarkdown(item)}</li>
                ))}
              </ul>
            );
          } else {
            elements.push(
              <ol key={key}>
                {currentList.items.map((item, idx) => (
                  <li key={idx}>{parseInlineMarkdown(item)}</li>
                ))}
              </ol>
            );
          }
          currentList = null;
        };

        lines.forEach((line, lineIdx) => {
          const trimmedLine = line.trim();
          if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
            if (currentList && currentList.type !== 'ul') {
              flushList(`list_${lineIdx}`);
            }
            if (!currentList) {
              currentList = { type: 'ul', items: [] };
            }
            currentList.items.push(trimmedLine.slice(2));
          } else if (/^\d+\.\s/.test(trimmedLine)) {
            if (currentList && currentList.type !== 'ol') {
              flushList(`list_${lineIdx}`);
            }
            if (!currentList) {
              currentList = { type: 'ol', items: [] };
            }
            currentList.items.push(trimmedLine.replace(/^\d+\.\s/, ''));
          } else {
            flushList(`list_${lineIdx}`);
            if (trimmedLine) {
              elements.push(<p key={`p_${lineIdx}`}>{parseInlineMarkdown(trimmedLine)}</p>);
            }
          }
        });

        flushList(`list_end`);
        return <div key={index}>{elements}</div>;
      })}
    </div>
  );
}

export function MessageList({ thread, loading, onFollowUp }) {
  return (
    <div className="messages" aria-live="polite">
      {thread?.messages.map((message) => (
        <article key={message.id} className={`message ${message.role}`}>
          <div className="messageAvatar">{message.role === 'user' ? 'You' : 'J'}</div>
          <div className="messageBody">
            <Markdown text={message.content} />
            {message.followUps?.length ? (
              <div className="followUps">
                {message.followUps.map((followUp) => (
                  <button key={followUp} onClick={() => onFollowUp(followUp, 'followup')}>
                    {followUp}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </article>
      ))}
      {loading && (
        <article className="message assistant">
          <div className="messageAvatar">J</div>
          <div className="typing" aria-label="Jolly AI is typing">
            <span />
            <span />
            <span />
          </div>
        </article>
      )}
    </div>
  );
}
