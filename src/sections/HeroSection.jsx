import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { gsap, registerGsap } from '../animations/gsapConfig';
import { MOTION_EASE, PARALLAX_DEFAULTS } from '../animations/presets';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks';
import { assetUrl } from '../utils/assetUrl';
import { HeroAvatarStage } from '../components/HeroAvatarStage';
import { WebGLFallback } from '../components/three/WebGLFallback';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Icon } from '../components/ui/Icon';
import { Magnetic } from '../components/ui/Magnetic';

// Lazy-load Three.js / React Three Fiber so initial hero text paints immediately
const HeroScene = lazy(() => import('../components/three/HeroScene'));

export function HeroSection({ onOpenResume }) {
  const heroRef = useRef(null);
  const orbitDragRef = useRef({ dragging: false, rotX: 0.12, rotY: 0, velX: 0, velY: 0 });
  const [mount3D, setMount3D] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const primarySocials = profile.socialLinks.filter((link) => link.primaryHero);
  const codingProfiles = profile.socialLinks.filter((link) => !link.primaryHero);
  const hasPdfResume = Boolean(profile.resume?.pdfUrl);

  // Load the heavy WebGL / React Three Fiber backdrop on first user interaction
  // so initial paint is instant and mobile devices avoid unnecessary GPU/bundle overhead.
  useEffect(() => {
    if (reducedMotion) return undefined;

    let cancelled = false;

    const cleanupListeners = () => {
      window.removeEventListener('pointermove', activate);
      window.removeEventListener('pointerdown', activate);
      window.removeEventListener('scroll', activate);
      window.removeEventListener('keydown', activate);
    };

    const activate = () => {
      if (!cancelled) {
        setMount3D(true);
      }
      cleanupListeners();
    };

    window.addEventListener('pointermove', activate, { passive: true, once: true });
    window.addEventListener('pointerdown', activate, { passive: true, once: true });
    window.addEventListener('scroll', activate, { passive: true, once: true });
    window.addEventListener('keydown', activate, { passive: true, once: true });

    return () => {
      cancelled = true;
      cleanupListeners();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const scope = heroRef.current;
    if (!scope || reducedMotion) return undefined;

    registerGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.expoOut } });

      tl.fromTo(
        '[data-hero-item]',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.82,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
      ).fromTo(
        '[data-hero-stage]',
        { opacity: 0, scale: 0.94, y: 28 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.95,
          clearProps: 'transform,opacity',
        },
        '-=0.55',
      );

      // Subtle scrubbed scroll parallax on desktop hero depth layers
      gsap.to('[data-hero-parallax-stage]', {
        y: PARALLAX_DEFAULTS.heroStageY,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('.hero-perspective-floor', {
        y: PARALLAX_DEFAULTS.heroFloorY,
        opacity: 0.14,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, scope);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-28"
    >
      {/* Subtle perspective floor grid accent */}
      <div className="hero-perspective-floor" aria-hidden="true" />

      {/* Interactive 3D orbital backdrop — deferred until idle or first interaction */}
      {mount3D ? (
        <Suspense fallback={<WebGLFallback />}>
          <HeroScene dragStateRef={orbitDragRef} model3dUrl={profile.avatar.model3dUrl} />
        </Suspense>
      ) : (
        <WebGLFallback />
      )}

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN — Editorial Identity & CTAs */}
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            {profile.availability.active && (
              <div data-hero-item>
                <Badge variant="status" className="px-4 py-1.5 text-xs font-medium">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span
                      className="absolute inline-flex h-full w-full rounded-full opacity-75"
                      style={{
                        backgroundColor: 'var(--accent-success)',
                        animation: reducedMotion ? 'none' : 'pulseStatus 2.2s ease-in-out infinite',
                      }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ backgroundColor: 'var(--accent-success)' }}
                    />
                  </span>
                  {profile.availability.label}
                </Badge>
              </div>
            )}

            <div data-hero-item className="space-y-2">
              <p
                className="font-mono text-xs font-semibold uppercase tracking-[0.22em] sm:text-[13px]"
                style={{ color: 'var(--accent-cyan-soft)' }}
              >
                {profile.name}
              </p>

              <h1
                className="font-bold"
                style={{
                  fontSize: 'var(--text-hero)',
                  lineHeight: 'var(--leading-tight)',
                  letterSpacing: 'var(--tracking-tight)',
                  color: 'var(--text-heading)',
                }}
              >
                {profile.headline}
                <span className="text-gradient">.</span>
              </h1>
            </div>

            <p
              data-hero-item
              className="text-gradient font-display font-semibold"
              style={{ fontSize: 'var(--text-xl)', lineHeight: 1.35 }}
            >
              {profile.roleHeadline}
            </p>

            <p
              data-hero-item
              className="max-w-xl text-base leading-[1.8] sm:text-[1.0625rem]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {profile.heroSummary}
            </p>

            {/* Primary CTA row with magnetic hover on fine-pointer desktops */}
            <div data-hero-item className="flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <Button href="#projects" variant="primary" size="lg">
                  Explore My Work
                  <ArrowDownRight className="h-4 w-4" />
                </Button>
              </Magnetic>

              {hasPdfResume ? (
                <Magnetic>
                  <Button
                    href={assetUrl(profile.resume.pdfUrl)}
                    download={profile.resume.fileName}
                    variant="outline"
                    size="lg"
                  >
                    <FileText className="h-4 w-4" />
                    Download Resume
                  </Button>
                </Magnetic>
              ) : (
                <Magnetic>
                  <Button
                    type="button"
                    onClick={onOpenResume}
                    variant="outline"
                    size="lg"
                  >
                    <FileText className="h-4 w-4" />
                    Download Resume
                  </Button>
                </Magnetic>
              )}
            </div>

            {/* GitHub & LinkedIn prominent links */}
            <div data-hero-item className="flex flex-wrap items-center gap-2.5 pt-1">
              {primarySocials.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-heading)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-glass)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Icon name={link.icon} className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-65" />
                </a>
              ))}

              {/* Secondary coding profiles kept preserved & accessible */}
              <div className="flex flex-wrap items-center gap-2 sm:border-l sm:pl-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                {codingProfiles.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} profile (${link.handle})`}
                    title={`${link.label}: ${link.handle}`}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--accent-cyan-soft)]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Icon name={link.icon} className="h-3 w-3" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Dimensional Cartoon Developer Character Stage */}
          <div data-hero-stage data-hero-parallax-stage className="relative lg:justify-self-end">
            <HeroAvatarStage dragStateRef={orbitDragRef} />
          </div>
        </div>

        {/* Scroll cue indicator */}
        <div
          data-hero-item
          className="mt-12 hidden items-center justify-center sm:flex lg:mt-10"
        >
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors hover:text-[var(--accent-cyan-soft)]"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>Scroll to explore</span>
            <span
              className="flex h-8 w-5 justify-center rounded-full border p-1"
              style={{ borderColor: 'var(--border-strong)' }}
              aria-hidden="true"
            >
              <span
                className="h-2 w-1 rounded-full"
                style={{
                  backgroundImage: 'var(--gradient-brand)',
                  animation: reducedMotion ? 'none' : 'scrollDot 1.9s ease-in-out infinite',
                }}
              />
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
