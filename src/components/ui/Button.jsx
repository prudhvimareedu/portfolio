const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-[var(--radius-sm)]',
  md: 'h-11 px-5 text-sm gap-2 rounded-[var(--radius-md)]',
  lg: 'h-12 px-6 text-sm gap-2.5 rounded-[var(--radius-md)]',
  icon: 'h-10 w-10 rounded-[var(--radius-sm)]',
};

function getVariantProps(variant) {
  switch (variant) {
    case 'primary':
      return {
        className:
          'btn-sheen text-white font-semibold hover:-translate-y-0.5 active:translate-y-0',
        style: {
          backgroundImage: 'var(--gradient-brand)',
          boxShadow: 'var(--shadow-glow)',
        },
      };
    case 'outline':
      return {
        className:
          'btn-sheen border font-semibold backdrop-blur-md hover:-translate-y-0.5 active:translate-y-0',
        style: {
          color: 'var(--text-primary)',
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg-glass)',
          boxShadow: 'var(--border-highlight)',
        },
      };
    case 'ghost':
      return {
        className: 'font-medium hover:-translate-y-0.5 active:translate-y-0',
        style: {
          color: 'var(--text-secondary)',
          backgroundColor: 'transparent',
        },
      };
    case 'icon':
      return {
        className: 'border backdrop-blur-md hover:-translate-y-0.5',
        style: {
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-glass)',
        },
      };
    default:
      return getVariantProps('primary');
  }
}

export function Button({
  as = 'button',
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  className = '',
  style,
  children,
  ...props
}) {
  const variantProps = getVariantProps(variant);
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const combinedClass =
    `relative inline-flex items-center justify-center overflow-hidden whitespace-nowrap select-none cursor-pointer transition-all duration-300 ${sizeClass} ${variantProps.className} ${className}`.trim();
  const combinedStyle = { ...variantProps.style, ...style };

  if (href || as === 'a') {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};
    return (
      <a
        href={href}
        className={combinedClass}
        style={combinedStyle}
        {...externalProps}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type || 'button'}
      className={combinedClass}
      style={combinedStyle}
      {...props}
    >
      {children}
    </button>
  );
}
