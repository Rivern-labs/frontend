export function IconButton({ children, className = '', label, ...props }) {
  return (
    <button className={`iconButton ${className}`.trim()} aria-label={label} title={label} {...props}>
      {children}
    </button>
  );
}
