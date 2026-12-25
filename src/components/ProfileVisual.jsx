import { useState } from 'react';
import { profile } from '../data/profile';
import { assetUrl } from '../utils/assetUrl';

/**
 * Dedicated portrait container designed for effortless swap from temporary avatar
 * to real photograph via `public/images/profile/` and `src/data/profile.js`.
 */
export function ProfileVisual({ className = '', showBadge = true }) {
  const [failed, setFailed] = useState(false);

  const primarySrc = assetUrl(profile.avatar.src);
  const fallbackSrc = assetUrl(profile.avatar.fallbackSrc);
  const resolvedSrc = failed ? fallbackSrc : primarySrc;

  return (
    <div className={`relative mx-auto w-full max-w-[360px] ${className}`.trim()}>
      {/* Soft aurora glow backing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2.25rem] opacity-55 blur-3xl"
        style={{ background: 'var(--gradient-brand)' }}
      />

      {/* Gradient border frame */}
      <div
        className="relative rounded-[2rem] p-[1.5px]"
        style={{
          backgroundImage: 'linear-gradient(145deg, rgba(139,92,246,0.65), rgba(59,130,246,0.28), rgba(6,182,212,0.6))',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div
          className="relative overflow-hidden rounded-[calc(2rem-1.5px)]"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <div className="aspect-[15/17] w-full overflow-hidden">
            <img
              src={resolvedSrc}
              alt={profile.avatar.alt}
              onError={() => setFailed(true)}
              loading="eager"
              decoding="async"
              className={`h-full w-full ${
                profile.avatar.isPlaceholder || failed
                  ? 'object-cover object-center'
                  : 'object-cover object-top'
              } transition-transform duration-700 hover:scale-[1.03]`}
            />
          </div>

          {showBadge && (
            <div
              className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 backdrop-blur-xl"
              style={{
                borderColor: 'rgba(255,255,255,0.14)',
                backgroundColor: 'rgba(6, 8, 20, 0.72)',
              }}
            >
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-white">
                  {profile.brand}
                </p>
                <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-300">
                  B.Tech IT • 2026
                </p>
              </div>
              <span
                className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300"
              >
                {profile.avatar.isPlaceholder ? 'Placeholder' : 'Portrait'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
