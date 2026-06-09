import { Copy, X } from 'lucide-react';
import { useState } from 'react';
import { IconButton } from '../../components/shared/IconButton.jsx';

export function ShareModal({ onClose }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="panelHeader">
          <strong>Share this chat</strong>
          <IconButton onClick={onClose} label="Close share modal">
            <X size={18} aria-hidden="true" />
          </IconButton>
        </div>
        <div className="shareBox">
          <label>
            Add people
            <div className="shareRow">
              <input placeholder="name@firm.com" type="email" />
              <button className="primaryButton" type="button">Add</button>
            </div>
          </label>
          <button className={`copyButton ${copied ? 'copied' : ''}`} onClick={copyLink} type="button">
            <Copy size={16} aria-hidden="true" />
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </div>
      </div>
    </div>
  );
}
