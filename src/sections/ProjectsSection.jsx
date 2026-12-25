import { ArrowUpRight, Eye } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ProjectsSection({ onSelectProject }) {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Selected Work"
        title="Featured Projects"
        description="Deployed AI/ML, computer vision, cloud auto-scaling, and full-stack software systems. Click View Project to inspect features and architecture."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Card
            key={project.id}
            as="article"
            data-reveal
            tilt
            className="group flex flex-col gap-5 p-5 sm:p-6"
          >
            {/* Clickable visual opens project detail modal */}
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Inspect ${project.shortTitle} project details`}
              className="relative cursor-pointer overflow-hidden rounded-[var(--radius-lg)] text-left focus-visible:outline-2 focus-visible:outline-[var(--accent-cyan)]"
            >
              <ProjectVisual project={project} />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100"
                style={{ backgroundColor: 'rgba(5, 6, 18, 0.5)' }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                  <Eye className="h-3.5 w-3.5" />
                  View Project
                </span>
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: 'var(--accent-cyan-soft)' }}
              >
                {project.number}
              </span>
              <Badge variant="accent" className="text-[11px]">
                {project.category}
              </Badge>
            </div>

            <div className="space-y-2.5">
              <h3
                className="text-lg font-bold leading-snug sm:text-[1.2rem]"
                style={{ color: 'var(--text-heading)' }}
              >
                {project.title}
              </h3>

              <p className="text-sm leading-[1.72]" style={{ color: 'var(--text-secondary)' }}>
                {project.summary}
              </p>
            </div>

            {/* Clean tech tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 6).map((tag) => (
                <span
                  key={tag}
                  className="tag-interactive rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-chip)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 6 && (
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[10.5px]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  +{project.tags.length - 6} more
                </span>
              )}
            </div>

            {/* Action buttons */}
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
              <Button
                type="button"
                onClick={() => onSelectProject(project)}
                variant="outline"
                size="sm"
              >
                <Eye className="h-3.5 w-3.5" />
                View Project
              </Button>

              <Button href={project.githubUrl} external variant="ghost" size="sm"
                style={{
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-subtle)',
                }}
              >
                <Icon name="github" className="h-3.5 w-3.5" />
                GitHub
              </Button>

              {project.liveUrl && (
                <Button href={project.liveUrl} external variant="primary" size="sm" className="sm:ml-auto">
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
