export function ToggleSwitch({ on, onClick, label = 'Toggle setting' }) {
  return <button type="button" className={`switch ${on ? 'on' : ''}`} onClick={onClick} aria-label={label} />;
}
