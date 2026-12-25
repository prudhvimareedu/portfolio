import { skillCategories } from '../data/skills';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

const ACCENT_RING = {
  purple: 'var(--accent-purple-soft)',
  blue: 'var(--accent-blue-soft)',
  cyan: 'var(--accent-cyan-soft)',
};

export function SkillsSection() {
  return (
    <Section id="skills" stagger={0.06}>
      <SectionHeading
        eyebrow="Expertise"
        title="Technical Skills"
        description="Technologies, frameworks, cloud platforms, and core computer science foundations I work with."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {skillCategories.map((category) => (
          <Card
            key={category.id}
            data-reveal
            className={`flex flex-col justify-between gap-5 p-6 ${category.span || ''}`.trim()}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-chip)',
                  color: ACCENT_RING[category.accent] || 'var(--accent-purple-soft)',
                }}
              >
                <Icon name={category.icon} className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold sm:text-lg" style={{ color: 'var(--text-heading)' }}>
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border px-3 py-1 text-xs font-medium transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-heading)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
