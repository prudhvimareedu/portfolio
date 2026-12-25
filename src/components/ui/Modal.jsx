import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * Accessible dialog portal with Escape key dismissal, backdrop click close, and body scroll lock.
 */
export function Modal({ isOpen, onClose, title, maxWidth = 'max-w-5xl', children }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--backdrop-overlay)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`glass-surface relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-[var(--radius-xl)] ${maxWidth}`}
        style={{ backgroundColor: 'var(--bg-glass-strong)' }}
      >
        <div
          className="flex items-center justify-between gap-4 border-b px-5 py-3.5 sm:px-6"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p
            className="truncate font-display text-sm font-semibold sm:text-base"
            style={{ color: 'var(--text-heading)' }}
          >
            {title}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--border-accent)]"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-glass)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
