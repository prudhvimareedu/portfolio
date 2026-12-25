import { ArrowUpRight, CheckCircle2, Layers, Target } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Icon } from './ui/Icon';
import { Modal } from './ui/Modal';

export function ProjectDetailModal({ project, onClose }) {
  if (!project) return null;

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={`${project.number} — ${project.shortTitle}`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6 p-5 sm:p-7">
        {/* Top visual & meta */}
        <ProjectVisual project={project} />

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{project.category}</Badge>
            {project.status && <Badge variant="cyan">{project.status}</Badge>}
          </div>

          <h2
            className="font-display text-xl font-bold leading-snug sm:text-2xl"
            style={{ color: 'var(--text-heading)' }}
          >
            {project.title}
          </h2>

          <p className="text-sm leading-[1.8] sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            {project.summary}
          </p>
        </div>

        {/* Objective */}
        <div
          className="rounded-[var(--radius-md)] border p-4"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-subtle)',
          }}
        >
          <p
            className="mb-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--accent-cyan-soft)' }}
          >
            <Target className="h-3.5 w-3.5" />
            Project Objective
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
            {project.objective}
          </p>
        </div>

        {/* Features & Architecture */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div
            className="rounded-[var(--radius-md)] border p-5"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-glass)',
            }}
          >
            <h3
              className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-cyan-soft)' }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Key Features
            </h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 leading-relaxed">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundImage: 'var(--gradient-brand)' }}
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-[var(--radius-md)] border p-5"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-glass)',
            }}
          >
            <h3
              className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--accent-purple-soft)' }}
            >
              <Layers className="h-3.5 w-3.5" />
              System Components
            </h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {project.components.map((component) => (
                <li key={component} className="flex items-start gap-2.5 leading-relaxed">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent-cyan-soft)' }}
                    aria-hidden="true"
                  />
                  <span>{component}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full Tech Stack */}
        <div className="space-y-2.5">
          <h3
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: 'var(--text-muted)' }}
          >
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-3 py-1 font-mono text-xs"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-chip)',
                  color: 'var(--text-primary)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action links */}
        <div
          className="flex flex-wrap items-center gap-3 border-t pt-5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <Button href={project.githubUrl} external variant="outline" size="md">
            <Icon name="github" className="h-4 w-4" />
            View Repository
            <ArrowUpRight className="h-4 w-4 opacity-70" />
          </Button>

          {project.liveUrl && (
            <Button href={project.liveUrl} external variant="primary" size="md">
              Launch Live Demo
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}
