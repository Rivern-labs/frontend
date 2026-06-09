import { X } from 'lucide-react';
import { IconButton } from '../../components/shared/IconButton.jsx';
import { ToggleSwitch } from '../../components/shared/ToggleSwitch.jsx';

const modalTitles = {
  skills: 'Skills',
  connectors: 'Connectors',
  workflows: 'Workflows',
};

export function CustomizeModal({ type, items, onClose }) {
  return (
    <div className="modalOverlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="panelHeader">
          <strong>{modalTitles[type]}</strong>
          <IconButton onClick={onClose} label="Close modal">
            <X size={18} aria-hidden="true" />
          </IconButton>
        </div>
        <div className="modalList">
          {items.map((item) => (
            <div className="modalItem" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span>{item.desc}</span>
              </div>
              <ToggleSwitch on={item.on} label={`Toggle ${item.name}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
