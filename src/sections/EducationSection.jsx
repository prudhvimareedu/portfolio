import { GraduationCap } from 'lucide-react';
import { education } from '../data/education';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function EducationSection() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Academic Journey"
        title="Education"
        description="My academic background and scholastic milestones."
      />

      <div className="space-y-4">
        {education.map((entry) => (
          <Card
            key={entry.id}
            data-reveal
            className="grid items-center gap-4 p-6 transition-transform duration-300 hover:translate-x-1 md:grid-cols-[150px_1fr_auto] md:gap-6"
          >
            <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1.5">
              <span
                className="font-mono text-xs font-semibold tracking-wide"
                style={{ color: 'var(--accent-cyan-soft)' }}
              >
                {entry.period}
              </span>
              <span
                className="inline-flex items-center gap-1 font-mono text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                {entry.level}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold sm:text-xl" style={{ color: 'var(--text-heading)' }}>
                {entry.degree}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {entry.institution}
              </p>
            </div>

            <Badge variant="accent" className="w-fit px-4 py-1.5 font-mono text-xs font-semibold">
              {entry.score}
            </Badge>
          </Card>
        ))}
      </div>
    </Section>
  );
}
