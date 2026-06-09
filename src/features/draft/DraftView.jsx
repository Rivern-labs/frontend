const emptyDraftState = { template: null, counterparty: '', purpose: '', output: null, loading: false, error: null };

export function DraftView({ templates, draft, setDraft, onCreateDraft }) {
  if (draft.output) {
    return (
      <section className="contentView">
        <button className="backButton" onClick={() => setDraft((current) => ({ ...current, output: null }))}>
          Back to form
        </button>
        <div className="draftOutput">
          <h2>{draft.output.title}</h2>
          <pre>{draft.output.body}</pre>
        </div>
      </section>
    );
  }

  if (draft.template) {
    return (
      <section className="contentView narrow">
        <button className="backButton" onClick={() => setDraft(emptyDraftState)}>
          Back to templates
        </button>
        <div className="viewIntro">
          <h2>{draft.template.name}</h2>
          <p>{draft.template.desc}</p>
        </div>
        <form className="draftForm" onSubmit={onCreateDraft}>
          <label>
            Counterparty
            <input
              value={draft.counterparty}
              onChange={(event) => setDraft((current) => ({ ...current, counterparty: event.target.value }))}
              placeholder="Acme Corp"
            />
          </label>
          <label>
            Purpose
            <textarea
              value={draft.purpose}
              onChange={(event) => setDraft((current) => ({ ...current, purpose: event.target.value }))}
              placeholder="Describe the transaction, risk, or drafting goal."
            />
          </label>
          {draft.error ? <div className="inlineError">Draft generation failed. Please retry.</div> : null}
          <button className="primaryButton" disabled={draft.loading}>
            {draft.loading ? 'Drafting...' : 'Generate draft'}
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="contentView">
      <div className="viewIntro">
        <h2>Draft Documents</h2>
        <p>Choose a template, add matter context, and generate a structured first draft.</p>
      </div>
      <div className="templateGrid">
        {templates.map((template) => (
          <button className="templateCard" key={template.id} onClick={() => setDraft((current) => ({ ...current, template }))}>
            <span>{template.icon}</span>
            <strong>{template.name}</strong>
            <small>{template.category}</small>
            <p>{template.desc}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
