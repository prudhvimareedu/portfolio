export function SectionHeading({ eyebrow, title, description, align = 'left', className = '', id }) {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div
      data-reveal-heading
      className={`mb-12 flex flex-col gap-3 md:mb-14 ${alignClasses} ${className}`.trim()}
    >
      <span
        data-heading-line
        className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
        style={{
          color: 'var(--accent-cyan-soft)',
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-chip)',
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: 'var(--gradient-brand)' }}
          aria-hidden="true"
        />
        {eyebrow}
      </span>

      <h2
        id={id}
        data-heading-line
        className="font-bold leading-[1.06]"
        style={{
          fontSize: 'var(--text-4xl)',
          letterSpacing: 'var(--tracking-tight)',
          color: 'var(--text-heading)',
        }}
      >
        {title}
      </h2>

      {description && (
        <p
          data-heading-line
          className="max-w-2xl text-base leading-relaxed md:text-[1.0625rem]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
