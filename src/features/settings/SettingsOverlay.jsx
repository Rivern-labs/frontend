import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IconButton } from '../../components/shared/IconButton.jsx';
import { Logo } from '../../components/shared/Logo.jsx';
import { ToggleSwitch } from '../../components/shared/ToggleSwitch.jsx';
import { jollyApi } from '../../services/jollyApi.js';

const settingsSections = ['Account', 'Preference', 'Personalization', 'Notification', 'Skills', 'Connectors', 'Upgrade'];

export function SettingsOverlay({ settings, user, token, onClose, onSignOut }) {
  const account = user || settings.user;
  const [health, setHealth] = useState({ status: 'checking', message: 'Checking gateway health...' });

  useEffect(() => {
    let mounted = true;
    jollyApi
      .health({ token })
      .then((message) => {
        if (mounted) setHealth({ status: 'ok', message });
      })
      .catch(() => {
        if (mounted) setHealth({ status: 'error', message: 'Gateway health check failed.' });
      });

    return () => {
      mounted = false;
    };
  }, [token]);

  return (
    <div className="settingsOverlay">
      <aside>
        <div className="sidebarHeader">
          <Logo />
          <IconButton onClick={onClose} label="Close settings">
            <X size={18} aria-hidden="true" />
          </IconButton>
        </div>
        {settingsSections.map((item) => (
          <button className={item === 'Account' ? 'active' : ''} key={item}>
            {item}
          </button>
        ))}
      </aside>
      <section>
        <h2>Account</h2>
        <label>
          Name
          <input defaultValue={account.name} />
        </label>
        <label>
          Email
          <input defaultValue={account.email} type="email" />
        </label>
        <div className="settingsRow">
          <div>
            <strong>Legal citation mode</strong>
            <span>Prefer sourced answers and show citations by default.</span>
          </div>
          <ToggleSwitch on label="Toggle legal citation mode" />
        </div>
        <div className="enterpriseCard">
          <h3>Enterprise workspace</h3>
          <p>Centralized connectors, matter spaces, shared prompt governance, and audit-friendly history.</p>
          <button type="button">Manage plan</button>
        </div>
        <div className={`healthCard ${health.status}`}>
          <strong>Gateway health</strong>
          <span>{health.message}</span>
        </div>
        <AdminIngestPanel token={token} />
        <button className="secondaryDanger" type="button" onClick={onSignOut}>
          Sign out
        </button>
      </section>
    </div>
  );
}

function AdminIngestPanel({ token }) {
  const [state, setState] = useState({ status: 'idle', message: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get('file');
    const court = String(form.get('court') || '').trim();
    const caseTitle = String(form.get('caseTitle') || '').trim();

    if (!(file instanceof File) || !file.size || !court || !caseTitle) {
      setState({ status: 'error', message: 'PDF, court, and case title are required.' });
      return;
    }

    if (file.type !== 'application/pdf') {
      setState({ status: 'error', message: 'Only PDF files can be ingested.' });
      return;
    }

    setState({ status: 'submitting', message: 'Uploading PDF for ingestion...' });

    try {
      const message = await jollyApi.ingestDocument({ file, court, caseTitle }, { token });
      setState({ status: 'ok', message });
      event.currentTarget.reset();
    } catch (error) {
      const message = typeof error?.payload === 'string' ? error.payload : 'Ingestion failed. Check authentication and gateway logs.';
      setState({ status: 'error', message });
    }
  }

  return (
    <form className="ingestPanel" onSubmit={handleSubmit}>
      <h3>Document ingestion</h3>
      <p>Upload a single PDF through the admin service. The backend stores it and publishes ingestion work internally.</p>
      <label>
        PDF file
        <input name="file" type="file" accept="application/pdf" required />
      </label>
      <label>
        Court
        <input name="court" placeholder="Supreme Court of India" required />
      </label>
      <label>
        Case title
        <input name="caseTitle" placeholder="K.S. Puttaswamy v. Union of India" required />
      </label>
      {state.message ? <div className={`inlineStatus ${state.status}`}>{state.message}</div> : null}
      <button className="primaryButton" disabled={state.status === 'submitting'}>
        {state.status === 'submitting' ? 'Uploading...' : 'Upload for ingestion'}
      </button>
    </form>
  );
}
