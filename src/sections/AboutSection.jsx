import { profile } from '../data/profile';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="About Me"
        description={profile.about.title}
      />

      <div className="grid gap-6 lg:grid-cols-[1.22fr_0.78fr]">
        {/* Editorial bio card */}
        <Card data-reveal className="p-6 sm:p-9">
          <h3 className="mb-5 text-2xl font-bold" style={{ color: 'var(--text-heading)' }}>
            Building practical systems with modern web &amp; AI technologies
          </h3>

          <div className="space-y-4 text-[0.98rem] leading-[1.82]" style={{ color: 'var(--text-secondary)' }}>
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Key personal details */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {profile.about.details.map((item) => (
              <div
                key={item.label}
                className="rounded-[var(--radius-md)] border p-4 transition-colors hover:border-[var(--border-accent)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-subtle)',
                }}
              >
                <div className="mb-2 flex items-center gap-1.5">
                  <Icon
                    name={item.icon}
                    className="h-3.5 w-3.5"
                    style={{ color: 'var(--accent-cyan-soft)' }}
                  />
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em]"
                    style={{ color: 'var(--accent-cyan-soft)' }}
                  >
                    {item.label}
                  </span>
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    className="block break-all text-xs font-semibold transition-colors hover:text-[var(--accent-purple-soft)] sm:text-[13px]"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    className="text-xs font-semibold sm:text-[13px]"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Factual highlight metrics grid */}
        <div className="grid grid-cols-2 gap-4">
          {profile.highlights.map((stat) => (
            <Card
              key={stat.label}
              data-reveal
              tilt
              className="flex flex-col items-center justify-center p-6 text-center sm:p-7"
            >
              <strong
                className="text-gradient font-display text-3xl font-bold tracking-tight sm:text-[2.15rem]"
              >
                {stat.value}
              </strong>
              <span
                className="mt-1.5 text-sm font-semibold"
                style={{ color: 'var(--text-heading)' }}
              >
                {stat.label}
              </span>
              <span
                className="mt-0.5 font-mono text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                {stat.sublabel}
              </span>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
