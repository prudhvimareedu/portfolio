const VARIANT_STYLES = {
  neutral: {
    color: 'var(--text-secondary)',
    borderColor: 'var(--border-subtle)',
    backgroundColor: 'var(--bg-glass)',
  },
  accent: {
    color: 'var(--accent-purple-soft)',
    borderColor: 'var(--border-accent)',
    backgroundColor: 'var(--bg-chip)',
  },
  cyan: {
    color: 'var(--accent-cyan-soft)',
    borderColor: 'var(--border-subtle)',
    backgroundColor: 'var(--bg-chip)',
  },
  status: {
    color: 'var(--text-primary)',
    borderColor: 'var(--border-strong)',
    backgroundColor: 'var(--bg-glass)',
  },
};

export function Badge({ variant = 'neutral', className = '', children, ...props }) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.neutral;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-md transition-colors ${className}`.trim()}
      style={style}
      {...props}
    >
      {children}
    </span>
  );
}
