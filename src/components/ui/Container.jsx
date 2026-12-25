export function Container({ className = '', children }) {
  return (
    <div
      className={`mx-auto w-full ${className}`.trim()}
      style={{
        maxWidth: 'var(--container-max)',
        paddingInline: 'var(--container-pad)',
      }}
    >
      {children}
    </div>
  );
}
