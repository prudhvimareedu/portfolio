import { lazy, Suspense, useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { gsap, registerGsap } from '../animations/gsapConfig';
import { MOTION_EASE } from '../animations/presets';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks';
import { ProfileVisual } from '../components/ProfileVisual';
import { WebGLFallback } from '../components/three/WebGLFallback';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { Icon } from '../components/ui/Icon';

// Lazy-load Three.js / React Three Fiber so initial text paint stays instant
const HeroScene = lazy(() => import('../components/three/HeroScene'));

export function HeroSection() {
  const heroRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const scope = heroRef.current;
    if (!scope || reducedMotion) return undefined;

    registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero]',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: MOTION_EASE.expoOut,
          clearProps: 'transform,opacity',
        },
      );
    }, scope);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center overflow-x-clip pb-16 pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Interactive 3D backdrop */}
      <Suspense fallback={<WebGLFallback />}>
        <HeroScene />
      </Suspense>

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-10">
          {/* Primary Copy */}
          <div className="max-w-3xl space-y-6">
            {profile.availability.active && (
              <div data-hero>
                <Badge variant="status" className="px-4 py-1.5 text-xs font-medium">
                  <span
                    className="relative flex h-2 w-2"
                    aria-hidden="true"
                  >
                    <span
                      className="absolute inline-flex h-full w-full rounded-full opacity-75"
                      style={{
                        backgroundColor: 'var(--accent-success)',
                        animation: 'pulseStatus 2.2s ease-in-out infinite',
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

            <h1
              data-hero
              className="font-bold"
              style={{
                fontSize: 'var(--text-hero)',
                lineHeight: 'var(--leading-tight)',
                letterSpacing: 'var(--tracking-tight)',
                color: 'var(--text-heading)',
              }}
            >
              {profile.name}
              <span className="text-gradient">.</span>
            </h1>

            <p
              data-hero
              className="text-gradient font-display font-semibold"
              style={{ fontSize: 'var(--text-xl)', lineHeight: 1.35 }}
            >
              {profile.roleHeadline}
            </p>

            <p
              data-hero
              className="max-w-2xl text-base leading-[1.8] sm:text-[1.0625rem]"
              style={{ color: 'var(--text-secondary)' }}
            >
              {profile.heroSummary}
            </p>

            {/* Primary CTA + preserved coding/social profile links */}
            <div data-hero className="flex flex-wrap items-center gap-3 pt-2">
              <Button href="#projects" variant="primary" size="lg">
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </Button>

              <Button href="#contact" variant="outline" size="lg">
                Get in Touch
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>

            <div data-hero className="flex flex-wrap items-center gap-2.5 pt-2">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-heading)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-glass)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Icon name={link.icon} className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>

            {/* Subtle scroll cue */}
            <div
              data-hero
              className="hidden items-center gap-3 pt-8 font-mono text-[11px] uppercase tracking-[0.18em] sm:flex"
              style={{ color: 'var(--text-muted)' }}
            >
              <span
                className="h-px w-12"
                style={{ backgroundImage: 'var(--gradient-brand)' }}
                aria-hidden="true"
              />
              Scroll to explore
            </div>
          </div>

          {/* Dedicated Replaceable Portrait Visual */}
          <div data-hero className="lg:justify-self-end">
            <ProfileVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}
