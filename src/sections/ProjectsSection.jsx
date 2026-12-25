import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Selected Work"
        title="Featured Projects"
        description="Software, AI/ML, computer vision, and cloud auto-scaling systems built end to end."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const isExpanded = expandedId === project.id;

          return (
            <Card
              key={project.id}
              data-reveal
              tilt
              className="group flex flex-col gap-5 p-6 sm:p-7"
            >
              <ProjectVisual project={project} />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--accent-cyan-soft)' }}
                >
                  {project.number}
                </span>
                <Badge variant="accent">{project.category}</Badge>
              </div>

              <div className="space-y-3">
                <h3
                  className="text-xl font-bold leading-snug sm:text-[1.35rem]"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {project.title}
                </h3>

                <p className="text-sm leading-[1.75] sm:text-[0.95rem]" style={{ color: 'var(--text-secondary)' }}>
                  {project.summary}
                </p>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-2.5 py-1 font-mono text-[11px]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-chip)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Expandable architecture & feature details from README */}
              <div>
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : project.id)}
                  aria-expanded={isExpanded}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium transition-colors hover:text-[var(--accent-cyan-soft)]"
                  style={{ color: 'var(--accent-purple-soft)' }}
                >
                  {isExpanded ? 'Hide system details' : 'View system details'}
                  {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>

                {isExpanded && (
                  <div
                    className="mt-4 grid gap-4 rounded-[var(--radius-md)] border p-4 text-xs sm:grid-cols-2"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div>
                      <p
                        className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: 'var(--accent-cyan-soft)' }}
                      >
                        Key Features
                      </p>
                      <ul className="space-y-1.5 leading-relaxed">
                        {project.keyFeatures.map((feature) => (
                          <li key={feature} className="flex gap-2">
                            <span style={{ color: 'var(--accent-purple-soft)' }}>•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p
                        className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: 'var(--accent-purple-soft)' }}
                      >
                        Architecture Components
                      </p>
                      <ul className="space-y-1.5 leading-relaxed">
                        {project.components.map((component) => (
                          <li key={component} className="flex gap-2">
                            <span style={{ color: 'var(--accent-cyan-soft)' }}>•</span>
                            <span>{component}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <Button href={project.githubUrl} external variant="outline" size="sm">
                  <Icon name="github" className="h-3.5 w-3.5" />
                  View on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </Button>

                <Button href={project.liveUrl} external variant="primary" size="sm">
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
