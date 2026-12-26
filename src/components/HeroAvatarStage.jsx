import { useCallback, useEffect, useRef, useState } from 'react';
import { BrainCircuit, Cloud, Code2, Orbit, Sparkles } from 'lucide-react';
import { gsap } from '../animations/gsapConfig';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks';
import { assetUrl } from '../utils/assetUrl';

const FLOATING_CHIPS = [
  {
    id: 'react',
    label: 'React.js',
    icon: Code2,
    positionClass: '-left-3 top-[12%] sm:-left-7',
    accent: 'var(--accent-cyan-soft)',
    depth: 56,
    delay: '0s',
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    icon: BrainCircuit,
    positionClass: '-right-3 top-[24%] sm:-right-7',
    accent: 'var(--accent-purple-soft)',
    depth: 68,
    delay: '0.8s',
  },
  {
    id: 'cloud',
    label: 'Full Stack',
    icon: Cloud,
    positionClass: '-left-2 bottom-[22%] sm:-left-8',
    accent: 'var(--accent-blue-soft)',
    depth: 48,
    delay: '1.5s',
  },
  {
    id: 'python',
    label: 'Python',
    icon: Sparkles,
    positionClass: '-right-2 bottom-[14%] sm:-right-6',
    accent: 'var(--accent-cyan-soft)',
    depth: 60,
    delay: '2.1s',
  },
];

/**
 * Dimensional perspective showcase for the temporary 3D-style cartoon developer image
 * (`public/images/developer-avatar.png`).
 *
 * NOTE: A flat raster image is NOT a 360-degree mesh. This stage applies honest layered
 * perspective tilt, depth-separated floating chips, cursor-tracked specular sheen, and
 * delegates genuine 360-degree pointer drag rotation to the WebGL orbital sculpture behind it
 * via `onOrbitDrag`.
 */
export function HeroAvatarStage({ dragStateRef }) {
  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const sheenRef = useRef(null);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const imgRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isDraggingOrbit, setIsDraggingOrbit] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const primarySrc = assetUrl(profile.avatar.src);
  const webpSrc = !failed && profile.avatar.webpSrc ? assetUrl(profile.avatar.webpSrc) : null;
  const fallbackSrc = assetUrl(profile.avatar.fallbackSrc);
  const resolvedSrc = failed ? fallbackSrc : primarySrc;

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [resolvedSrc]);

  useEffect(() => {
    const tiltEl = tiltRef.current;
    if (!tiltEl || reducedMotion) return undefined;

    const rotXTo = gsap.quickTo(tiltEl, 'rotationX', { duration: 0.55, ease: 'power3.out' });
    const rotYTo = gsap.quickTo(tiltEl, 'rotationY', { duration: 0.55, ease: 'power3.out' });

    const stage = stageRef.current;
    const handleMove = (event) => {
      if (!stage || window.matchMedia('(pointer: coarse)').matches) return;
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;

      rotXTo((0.5 - ny) * 14);
      rotYTo((nx - 0.5) * 16);

      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(circle at ${(nx * 100).toFixed(1)}% ${(ny * 100).toFixed(1)}%, rgba(255,255,255,0.22), transparent 55%)`;
        sheenRef.current.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      rotXTo(0);
      rotYTo(0);
      if (sheenRef.current) {
        sheenRef.current.style.opacity = '0';
      }
    };

    stage?.addEventListener('pointermove', handleMove);
    stage?.addEventListener('pointerleave', handleLeave);

    return () => {
      stage?.removeEventListener('pointermove', handleMove);
      stage?.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion]);

  const handleOrbitDown = useCallback(
    (event) => {
      if (!dragStateRef?.current || reducedMotion) return;
      setIsDraggingOrbit(true);
      dragStateRef.current.dragging = true;
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture?.(event.pointerId);
    },
    [dragStateRef, reducedMotion],
  );

  const handleOrbitMove = useCallback(
    (event) => {
      if (!isDraggingOrbit || !dragStateRef?.current) return;
      const dx = event.clientX - lastPointerRef.current.x;
      const dy = event.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
      dragStateRef.current.velX = dx * 0.0085;
      dragStateRef.current.velY = dy * 0.0065;
    },
    [isDraggingOrbit, dragStateRef],
  );

  const handleOrbitUp = useCallback(() => {
    setIsDraggingOrbit(false);
    if (dragStateRef?.current) {
      dragStateRef.current.dragging = false;
    }
  }, [dragStateRef]);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto w-full max-w-[445px] select-none py-4"
      style={{ perspective: '1200px' }}
    >
      {/* Ambient purple-blue-cyan studio glow behind avatar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-[72px]"
        style={{
          background:
            'radial-gradient(circle at 28% 32%, rgba(139,92,246,0.58), transparent 58%), radial-gradient(circle at 76% 72%, rgba(6,182,212,0.52), transparent 58%)',
        }}
      />

      {/* Concentric CSS orbital halo rings framing the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 hidden rounded-full border opacity-20 sm:block"
        style={{
          borderColor: 'var(--accent-cyan-soft)',
          animation: reducedMotion ? 'none' : 'spinSlow 50s linear infinite',
        }}
      />

      {/* Floating gentle container */}
      <div
        className="relative"
        style={{
          animation: reducedMotion ? 'none' : 'floatGentle 6.5s ease-in-out infinite',
        }}
      >
        {/* Tight wrapper so the dashed border hugs the portrait evenly */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-[2.6rem] border border-dashed opacity-35"
            style={{ borderColor: 'var(--accent-purple-soft)' }}
          />

          {/* Perspective-tilted layered card */}
        <div
          ref={tiltRef}
          onPointerDown={handleOrbitDown}
          onPointerMove={handleOrbitMove}
          onPointerUp={handleOrbitUp}
          onPointerCancel={handleOrbitUp}
          className={`relative rounded-[2.25rem] p-[1.5px] ${
            isDraggingOrbit ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            backgroundImage:
              'linear-gradient(145deg, rgba(139,92,246,0.78), rgba(59,130,246,0.34), rgba(6,182,212,0.72))',
            boxShadow: '0 32px 90px rgba(0,0,0,0.48), 0 0 60px rgba(139,92,246,0.18)',
          }}
        >
          <div
            className="relative overflow-hidden rounded-[calc(2.25rem-1.5px)]"
            style={{ backgroundColor: '#070814' }}
          >
            {/* Character artwork */}
            <div className="aspect-square w-full overflow-hidden">
              <picture className="block h-full w-full">
                {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
                <img
                  ref={imgRef}
                  src={resolvedSrc}
                  alt={profile.avatar.alt}
                  width={896}
                  height={896}
                  fetchPriority="high"
                  onLoad={() => setImgLoaded(true)}
                  onError={() => {
                    setFailed(true);
                    setImgLoaded(true);
                  }}
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  className={`img-fade h-full w-full object-cover object-center ${
                    imgLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </picture>
            </div>

            {/* Subtle bottom vignette matching obsidian card edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
              style={{
                background:
                  'linear-gradient(to top, rgba(7,8,20,0.62) 0%, transparent 100%)',
              }}
            />

            {/* Cursor-tracked specular sheen overlay */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-300"
            />
          </div>

          {/* Floating depth-separated tech pills */}
          {FLOATING_CHIPS.map((chip) => {
            const ChipIcon = chip.icon;
            return (
              <div
                key={chip.id}
                aria-hidden="true"
                className={`pointer-events-none absolute z-20 hidden items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-xl backdrop-blur-xl sm:inline-flex ${chip.positionClass}`}
                style={{
                  transform: `translateZ(${chip.depth}px)`,
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-glass-strong)',
                  color: 'var(--text-heading)',
                  animation: reducedMotion ? 'none' : 'floatGentle 5.5s ease-in-out infinite',
                  animationDelay: chip.delay,
                }}
              >
                <ChipIcon className="h-3.5 w-3.5" style={{ color: chip.accent }} />
                <span>{chip.label}</span>
              </div>
            );
          })}
          </div>
        </div>

        {/* Unobstructed interaction hint below the artwork */}
        <div className="mt-4 flex justify-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-glass)',
              color: 'var(--text-secondary)',
            }}
          >
            <Orbit className="h-3.5 w-3.5" style={{ color: 'var(--accent-cyan-soft)' }} />
            Drag artwork to orbit 3D rings
          </span>
        </div>
      </div>
    </div>
  );
}
