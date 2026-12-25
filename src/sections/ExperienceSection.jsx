import { useEffect, useRef } from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { gsap, registerGsap } from '../animations/gsapConfig';
import { experience } from '../data/experience';
import { usePrefersReducedMotion } from '../hooks';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ExperienceSection() {
  const railWrapperRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const scope = railWrapperRef.current;
    if (!scope || reducedMotion) return undefined;

    registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-timeline-rail]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top 82%',
            end: 'bottom 58%',
            scrub: 0.5,
          },
        },
      );

      gsap.fromTo(
        '[data-timeline-node]',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          ease: 'back.out(1.7)',
          stagger: 0.14,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: scope,
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, scope);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Career"
        title="Experience"
        description="Practical full-stack development and internship experience."
      />

      <div ref={railWrapperRef} className="relative max-w-4xl">
        {/* Scroll-drawn vertical gradient timeline rail */}
        <div
          aria-hidden="true"
          data-timeline-rail
          className="absolute bottom-4 left-[11px] top-4 w-[2px] origin-top will-change-transform"
          style={{
            background:
              'linear-gradient(180deg, var(--accent-purple), var(--accent-cyan), transparent)',
          }}
        />

        <div className="space-y-8">
          {experience.map((item) => (
            <div key={item.id} data-reveal className="relative pl-10 sm:pl-12">
              {/* Animated timeline node */}
              <span
                aria-hidden="true"
                data-timeline-node
                className="absolute left-[3px] top-7 h-[18px] w-[18px] rounded-full border-2"
                style={{
                  borderColor: 'var(--bg-canvas)',
                  backgroundImage: 'var(--gradient-brand)',
                  boxShadow: '0 0 22px rgba(139, 92, 246, 0.55)',
                }}
              />

              <Card as="article" className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="accent">{item.type}</Badge>
                    <time
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium"
                      style={{ color: 'var(--accent-cyan-soft)' }}
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.period}
                    </time>
                  </div>

                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Briefcase className="h-3 w-3" aria-hidden="true" />
                    {item.shortOrg}
                  </span>
                </div>

                <h3
                  className="mt-4 text-xl font-bold sm:text-2xl"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {item.organization}
                </p>

                <p className="mt-4 text-sm leading-[1.8] sm:text-[0.95rem]" style={{ color: 'var(--text-secondary)' }}>
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent-cyan-soft)' }}
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="tag-interactive rounded-full border px-3 py-1 font-mono text-[11px]"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-chip)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
