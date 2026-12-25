import { Compass, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title={profile.name}
        description={`${profile.headline} | ${profile.roleHeadline}`}
      />

      <div className="grid gap-6 lg:grid-cols-[1.24fr_0.76fr]">
        {/* LEFT — Biography card + focus pillars */}
        <Card data-reveal className="flex flex-col gap-7 p-6 sm:p-9">
          <div className="space-y-4">
            <p className="text-base font-medium leading-[1.78] sm:text-[1.0625rem]" style={{ color: 'var(--text-primary)' }}>
              {profile.about.intro}
            </p>

            {profile.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-[1.82] sm:text-[0.95rem]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Focus Pillars */}
          <div className="grid gap-3.5 sm:grid-cols-3">
            {profile.about.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-[var(--radius-md)] border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-accent)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-subtle)',
                }}
              >
                <div
                  className="mb-3 flex h-9 w-9 items-center justify-center rounded-[var(--radius-xs)] border"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-chip)',
                    color: 'var(--accent-cyan-soft)',
                  }}
                >
                  <Icon name={pillar.icon} className="h-4 w-4" />
                </div>
                <h3 className="mb-1.5 text-sm font-bold" style={{ color: 'var(--text-heading)' }}>
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Career Goal callout */}
          <div
            className="rounded-[var(--radius-md)] border p-4 sm:p-5"
            style={{
              borderColor: 'var(--border-accent)',
              backgroundColor: 'var(--bg-chip)',
            }}
          >
            <p
              className="mb-1.5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em]"
              style={{ color: 'var(--accent-purple-soft)' }}
            >
              <Compass className="h-3.5 w-3.5" />
              Career Goal
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              {profile.about.objective}
            </p>
          </div>
        </Card>

        {/* RIGHT — Featured CGPA + Supporting Info + Details + Interests */}
        <div className="flex flex-col gap-5">
          {/* Featured CGPA Card */}
          <div
            data-reveal
            className="rounded-[var(--radius-xl)] p-[1.5px]"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(139,92,246,0.75), rgba(59,130,246,0.35), rgba(6,182,212,0.75))',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div
              className="flex items-center justify-between gap-4 rounded-[calc(var(--radius-xl)-1.5px)] p-6"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div className="space-y-1">
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--accent-cyan-soft)' }}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  Academic CGPA
                </span>
                <p className="text-gradient font-display text-5xl font-bold tracking-tight">
                  8.52
                </p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  B.Tech — Information Technology • 2022–2026
                </p>
              </div>
              <Badge variant="accent" className="shrink-0 font-mono text-[11px]">
                PVPSIT
              </Badge>
            </div>
          </div>

          {/* Remaining factual highlight tiles */}
          <div className="grid grid-cols-3 gap-3">
            {profile.highlights.slice(1).map((stat) => (
              <Card
                key={stat.label}
                data-reveal
                tilt
                className="flex flex-col items-center justify-center p-4 text-center"
              >
                <strong className="font-display text-lg font-bold sm:text-xl" style={{ color: 'var(--text-heading)' }}>
                  {stat.value}
                </strong>
                <span className="mt-0.5 text-[11px] font-medium" style={{ color: 'var(--accent-cyan-soft)' }}>
                  {stat.label}
                </span>
                <span className="mt-0.5 font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {stat.sublabel}
                </span>
              </Card>
            ))}
          </div>

          {/* Personal Details Card */}
          <Card data-reveal className="space-y-3 p-5">
            {profile.about.details.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-[var(--radius-sm)] border px-3.5 py-2.5"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-subtle)',
                }}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-chip)',
                    color: 'var(--accent-purple-soft)',
                  }}
                >
                  <Icon name={item.icon} className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="block truncate text-xs font-semibold transition-colors hover:text-[var(--accent-cyan-soft)] sm:text-[13px]"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="truncate text-xs font-semibold sm:text-[13px]" style={{ color: 'var(--text-heading)' }}>
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </Card>

          {/* Technical Interests */}
          <Card data-reveal className="space-y-3 p-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--text-muted)' }}>
              Core Interests
            </p>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.slice(0, 8).map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {interest}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
