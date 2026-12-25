import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks';

export function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={!isDark}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`group relative inline-flex h-9 w-[66px] shrink-0 cursor-pointer items-center justify-between rounded-full border px-2 transition-colors duration-300 ${className}`.trim()}
      style={{
        borderColor: 'var(--border-strong)',
        backgroundColor: 'var(--bg-glass)',
        boxShadow: 'var(--border-highlight)',
      }}
    >
      {/* Animated active pill thumb */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[3px] left-[3px] h-7 w-7 rounded-full transition-transform duration-500"
        style={{
          backgroundImage: 'var(--gradient-brand)',
          boxShadow: '0 0 18px rgba(139, 92, 246, 0.48)',
          transform: isDark ? 'translateX(0px)' : 'translateX(30px)',
          transitionTimingFunction: 'var(--ease-spring)',
        }}
      />

      <span
        className="relative z-10 flex h-5 w-5 items-center justify-center transition-colors duration-300"
        style={{ color: isDark ? '#ffffff' : 'var(--text-muted)' }}
      >
        <Moon className="h-3.5 w-3.5" />
      </span>

      <span
        className="relative z-10 flex h-5 w-5 items-center justify-center transition-colors duration-300"
        style={{ color: !isDark ? '#ffffff' : 'var(--text-muted)' }}
      >
        <Sun className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}
