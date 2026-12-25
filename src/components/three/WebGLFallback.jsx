/**
 * Lightweight CSS/SVG fallback shown if WebGL is unavailable, context is lost,
 * or the user prefers reduced motion.
 */
export function WebGLFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-75"
      aria-hidden="true"
    >
      <div
        className="absolute right-[6%] top-[18%] h-[22rem] w-[22rem] rounded-full border border-dashed opacity-40 sm:h-[30rem] sm:w-[30rem]"
        style={{
          borderColor: 'var(--accent-purple)',
          animation: 'spinSlow 48s linear infinite',
        }}
      />
      <div
        className="absolute right-[10%] top-[24%] h-[16rem] w-[16rem] rounded-full border opacity-30 sm:h-[22rem] sm:w-[22rem]"
        style={{
          borderColor: 'var(--accent-cyan)',
          animation: 'spinSlow 36s linear infinite reverse',
        }}
      />
    </div>
  );
}
