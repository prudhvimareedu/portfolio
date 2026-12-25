import { achievements } from '../data/achievements';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function AchievementsSection() {
  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="Highlights"
        title="Achievements & Activities"
        description="Hackathons and community initiatives beyond academics."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {achievements.map((item) => (
          <Card key={item.id} as="article" data-reveal className="flex flex-col gap-4 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] border"
                style={{
                  borderColor: 'var(--border-accent)',
                  backgroundColor: 'var(--bg-chip)',
                  color: 'var(--accent-purple-soft)',
                }}
              >
                <Icon name={item.icon} className="h-5 w-5" />
              </div>
              <Badge variant="cyan" className="font-mono text-[10px] uppercase tracking-wider">
                {item.meta}
              </Badge>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-heading)' }}>
                {item.title}
              </h3>
              <p className="font-mono text-xs" style={{ color: 'var(--accent-cyan-soft)' }}>
                {item.organization}
              </p>
            </div>

            <p className="text-sm leading-[1.8]" style={{ color: 'var(--text-secondary)' }}>
              {item.description}
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3 py-1 text-[11px] font-medium"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
