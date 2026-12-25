import { Activity, Bot, Cloud, Cpu, FileText, Hand, MessageSquare, ScanEye, Sparkles } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';

/**
 * Renders either a real project screenshot (when placed in public/projects/ and wired in data/projects.js)
 * or a crisp bespoke abstract technical diagram matching the project's real system architecture.
 */
export function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div
        className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-lg)] border"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-media)',
        }}
      >
        <img
          src={assetUrl(project.image)}
          alt={`${project.shortTitle} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  if (project.visualVariant === 'cloud-drl') {
    return (
      <div
        className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border p-5"
        style={{
          borderColor: 'var(--border-subtle)',
          background:
            'radial-gradient(circle at 18% 20%, rgba(139,92,246,0.28), transparent 55%), radial-gradient(circle at 86% 80%, rgba(6,182,212,0.24), transparent 55%), var(--bg-elevated)',
        }}
        aria-hidden="true"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative flex items-center justify-between">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-glass-strong)',
              color: 'var(--accent-cyan-soft)',
            }}
          >
            <Cloud className="h-3 w-3" />
            DRL Auto-Scaler
          </span>
          <Activity className="h-4 w-4" style={{ color: 'var(--accent-purple-soft)' }} />
        </div>

        {/* Abstract architecture pipeline nodes */}
        <div className="relative my-auto grid grid-cols-3 items-center gap-3">
          {['LSTM Forecast', 'DRL Agent', 'SHAP XAI'].map((node, index) => (
            <div
              key={node}
              className="flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1"
              style={{
                borderColor: index === 1 ? 'var(--border-accent)' : 'var(--border-subtle)',
                backgroundColor: 'var(--bg-glass-strong)',
                transitionDelay: `${index * 60}ms`,
              }}
            >
              {index === 0 && <Activity className="h-4 w-4" style={{ color: 'var(--accent-cyan-soft)' }} />}
              {index === 1 && <Cpu className="h-4 w-4" style={{ color: 'var(--accent-purple-soft)' }} />}
              {index === 2 && <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-blue-soft)' }} />}
              <span className="font-mono text-[10px] font-medium" style={{ color: 'var(--text-primary)' }}>
                {node}
              </span>
            </div>
          ))}
        </div>

        {/* Minimal telemetry bars */}
        <div className="relative flex h-6 items-end gap-1.5 opacity-80">
          {[38, 62, 48, 82, 58, 74, 44, 68, 90, 64, 52, 76].map((height, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${height}%`,
                backgroundImage: 'var(--gradient-brand)',
                opacity: 0.45 + (i % 3) * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (project.visualVariant === 'skillora-ai') {
    return (
      <div
        className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border p-5"
        style={{
          borderColor: 'var(--border-subtle)',
          background:
            'radial-gradient(circle at 20% 80%, rgba(6,182,212,0.28), transparent 55%), radial-gradient(circle at 82% 20%, rgba(139,92,246,0.28), transparent 55%), var(--bg-elevated)',
        }}
        aria-hidden="true"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative flex items-center justify-between">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-glass-strong)',
              color: 'var(--accent-purple-soft)',
            }}
          >
            <Bot className="h-3 w-3" />
            Gemini AI Suite
          </span>
          <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-cyan-soft)' }} />
        </div>

        <div className="relative my-auto grid grid-cols-3 gap-2.5">
          {[
            { label: 'AI Chat', icon: MessageSquare, color: 'var(--accent-cyan-soft)' },
            { label: 'Resume Lab', icon: FileText, color: 'var(--accent-purple-soft)' },
            { label: 'Interviews', icon: Bot, color: 'var(--accent-blue-soft)' },
          ].map((tile, idx) => {
            const TileIcon = tile.icon;
            return (
              <div
                key={tile.label}
                className="flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-center backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1"
                style={{
                  borderColor: idx === 1 ? 'var(--border-accent)' : 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-glass-strong)',
                  transitionDelay: `${idx * 60}ms`,
                }}
              >
                <TileIcon className="h-4 w-4" style={{ color: tile.color }} />
                <span className="font-mono text-[10px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {tile.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="relative flex items-center justify-between font-mono text-[10px]" style={{ color: 'var(--text-secondary)' }}>
          <span>React + FastAPI</span>
          <span style={{ color: 'var(--accent-cyan-soft)' }}>PostgreSQL • OAuth</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border p-5"
      style={{
        borderColor: 'var(--border-subtle)',
        background:
          'radial-gradient(circle at 80% 18%, rgba(59,130,246,0.28), transparent 55%), radial-gradient(circle at 16% 84%, rgba(139,92,246,0.24), transparent 55%), var(--bg-elevated)',
      }}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-glass-strong)',
            color: 'var(--accent-blue-soft)',
          }}
        >
          <ScanEye className="h-3 w-3" />
          63-D Landmarks
        </span>
        <Hand className="h-4 w-4" style={{ color: 'var(--accent-cyan-soft)' }} />
      </div>

      {/* Stylized vision recognition graph */}
      <div className="relative my-auto flex items-center justify-center">
        <svg viewBox="0 0 280 96" className="h-20 w-full max-w-[260px]" fill="none">
          <defs>
            <linearGradient id="rsaLine" x1="0" y1="0" x2="280" y2="96" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8b5cf6" />
              <stop offset="0.5" stopColor="#3b82f6" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d="M28 66 L76 34 L128 54 L182 22 L248 48"
            stroke="url(#rsaLine)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M28 66 L76 72 L128 54 L182 70 L248 48"
            stroke="url(#rsaLine)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          {[
            [28, 66],
            [76, 34],
            [76, 72],
            [128, 54],
            [182, 22],
            [182, 70],
            [248, 48],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="7" fill="url(#rsaLine)" fillOpacity="0.22" />
              <circle cx={cx} cy={cy} r="3" fill="#22d3ee" />
            </g>
          ))}
        </svg>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px]" style={{ color: 'var(--text-secondary)' }}>
        <span>OpenCV + MediaPipe</span>
        <span style={{ color: 'var(--accent-purple-soft)' }}>RSA Optimizer</span>
      </div>
    </div>
  );
}
