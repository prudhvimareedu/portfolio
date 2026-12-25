import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/experience';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Career"
        title="Experience"
        description="Practical full-stack development and internship experience."
      />

      <div className="relative max-w-4xl">
        {/* Vertical gradient timeline rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-[11px] top-4 w-[1.5px]"
          style={{
            background:
              'linear-gradient(180deg, var(--accent-purple), var(--accent-cyan), transparent)',
          }}
        />

        <div className="space-y-8">
          {experience.map((item) => (
            <div key={item.id} data-reveal className="relative pl-10 sm:pl-12">
              {/* Node */}
              <span
                aria-hidden="true"
                className="absolute left-[3px] top-7 h-[18px] w-[18px] rounded-full border-2"
                style={{
                  borderColor: 'var(--bg-canvas)',
                  backgroundImage: 'var(--gradient-brand)',
                  boxShadow: '0 0 22px rgba(139, 92, 246, 0.55)',
                }}
              />

              <Card className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="accent">{item.type}</Badge>
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium"
                      style={{ color: 'var(--accent-cyan-soft)' }}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {item.period}
                    </span>
                  </div>

                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Briefcase className="h-3 w-3" />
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
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-3 py-1 font-mono text-[11px]"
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
