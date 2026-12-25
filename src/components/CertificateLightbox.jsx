import { useEffect } from 'react';
import { Award, Calendar, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';
import { Modal } from './ui/Modal';

export function CertificateLightbox({ certificates, activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < certificates.length;
  const current = isOpen ? certificates[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleArrows = (event) => {
      if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length);
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % certificates.length);
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [isOpen, activeIndex, certificates.length, onChangeIndex]);

  if (!current) return null;

  const src = assetUrl(current.image);
  const goPrev = () => onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % certificates.length);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={current.title} maxWidth="max-w-4xl">
      <div className="p-4 sm:p-6">
        <div
          className="relative flex items-center justify-center overflow-hidden rounded-[var(--radius-lg)] border p-2 sm:p-4"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-media)',
          }}
        >
          <img
            src={src}
            alt={current.alt}
            className="max-h-[65vh] w-auto rounded-[var(--radius-sm)] object-contain shadow-2xl"
          />

          {certificates.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous certificate"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform hover:scale-105"
                style={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  backgroundColor: 'rgba(6,8,20,0.72)',
                  color: '#ffffff',
                }}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next certificate"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform hover:scale-105"
                style={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  backgroundColor: 'rgba(6,8,20,0.72)',
                  color: '#ffffff',
                }}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Verified metadata footer */}
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <span className="inline-flex items-center gap-1.5 font-medium" style={{ color: 'var(--text-primary)' }}>
                <Award className="h-4 w-4" style={{ color: 'var(--accent-purple-soft)' }} />
                {current.issuerDetail}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent-cyan-soft)' }} />
                {current.issuedDate}
              </span>
            </div>
            <p className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Certificate {activeIndex + 1} of {certificates.length} • Use ← / → arrow keys to browse
            </p>
          </div>

          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[var(--radius-sm)] border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--border-accent)]"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-heading)',
              backgroundColor: 'var(--bg-glass)',
            }}
          >
            Open Full Image
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </Modal>
  );
}
