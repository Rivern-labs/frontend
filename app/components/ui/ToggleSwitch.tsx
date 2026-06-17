'use client';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: 'default' | 'small';
}

export default function ToggleSwitch({ checked, onChange, size = 'default' }: ToggleSwitchProps) {
  const width = size === 'small' ? 36 : 40;
  const height = size === 'small' ? 20 : 22;
  const knobSize = size === 'small' ? 14 : 16;
  const translateX = size === 'small' ? 16 : 18;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:ring-offset-2 ${
        checked ? 'bg-accent-gold' : 'bg-border-color'
      }`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <span
        className="inline-block rounded-full bg-white shadow-sm transition-transform duration-200"
        style={{
          width: `${knobSize}px`,
          height: `${knobSize}px`,
          transform: checked ? `translateX(${translateX}px)` : 'translateX(2px)',
        }}
      />
    </button>
  );
}
