import { Printer } from 'lucide-react';
import { achievements } from '../data/achievements';
import { certifications } from '../data/certifications';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { Modal } from './ui/Modal';

/**
 * Clean, printable Resume Preview built strictly from verified repository data.
 * Activated whenever `profile.resume.pdfUrl` is not yet configured, ensuring the
 * "Download Resume" CTA is always functional with zero broken links or fabricated facts.
 */
export function ResumeModal({ isOpen, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Resume Preview — Mareedu Prudhvi Raju" maxWidth="max-w-3xl">
      <div className="space-y-6 p-6 sm:p-8" id="printable-resume">
        {/* Action bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border p-4"
          style={{
            borderColor: 'var(--border-accent)',
            backgroundColor: 'var(--bg-chip)',
          }}
        >
          <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--text-primary)' }}>
            Generated directly from verified portfolio data. Use <strong>Print / Save as PDF</strong> to export a clean copy.
          </p>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
            style={{ backgroundImage: 'var(--gradient-brand)' }}
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save as PDF
          </button>
        </div>

        {/* Header */}
        <div className="border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2 className="font-display text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-heading)' }}>
            {profile.fullName}
          </h2>
          <p className="mt-1 text-sm font-medium" style={{ color: 'var(--accent-cyan-soft)' }}>
            {profile.headline} • {profile.roleHeadline}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <span>{profile.location}</span>
            <span aria-hidden="true">•</span>
            <a href={`mailto:${profile.email}`} className="hover:underline" style={{ color: 'var(--accent-cyan-soft)' }}>
              {profile.email}
            </a>
            <span aria-hidden="true">•</span>
            <a href="https://github.com/prudhvimareedu" target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: 'var(--accent-cyan-soft)' }}>
              github.com/prudhvimareedu
            </a>
            <span aria-hidden="true">•</span>
            <a href="https://www.linkedin.com/in/prudhvi-mareedu-a79173314/" target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: 'var(--accent-cyan-soft)' }}>
              LinkedIn
            </a>
          </p>
        </div>

        {/* Summary */}
        <div className="space-y-1.5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-purple-soft)' }}>
            Objective
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {profile.about.objective}
          </p>
        </div>

        {/* Experience */}
        <div className="space-y-2.5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-purple-soft)' }}>
            Experience
          </h3>
          {experience.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-bold" style={{ color: 'var(--text-heading)' }}>
                  {item.role} — {item.organization}
                </p>
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  {item.period}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-purple-soft)' }}>
            Projects
          </h3>
          {projects.map((proj) => (
            <div key={proj.id} className="space-y-1">
              <p className="text-sm font-bold" style={{ color: 'var(--text-heading)' }}>
                {proj.title}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {proj.summary}
              </p>
              <p className="font-mono text-[11px]" style={{ color: 'var(--accent-cyan-soft)' }}>
                {proj.tags.join(' • ')}
              </p>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="space-y-2">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-purple-soft)' }}>
            Education
          </h3>
          {education.map((edu) => (
            <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <div>
                <span className="font-bold" style={{ color: 'var(--text-heading)' }}>{edu.degree}</span>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}> — {edu.institution}</span>
              </div>
              <span className="font-mono text-xs" style={{ color: 'var(--accent-cyan-soft)' }}>
                {edu.period} • {edu.score}
              </span>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-purple-soft)' }}>
            Technical Skills
          </h3>
          <div className="grid gap-1.5 text-xs sm:grid-cols-2" style={{ color: 'var(--text-secondary)' }}>
            {skillCategories.map((cat) => (
              <p key={cat.id}>
                <strong style={{ color: 'var(--text-heading)' }}>{cat.title}:</strong> {cat.items.join(', ')}
              </p>
            ))}
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-purple-soft)' }}>
              Certifications
            </h3>
            <ul className="space-y-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <strong style={{ color: 'var(--text-heading)' }}>{cert.title}</strong> — {cert.issuer} ({cert.issuedDate})
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-purple-soft)' }}>
              Achievements
            </h3>
            <ul className="space-y-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {achievements.map((ach) => (
                <li key={ach.id}>
                  <strong style={{ color: 'var(--text-heading)' }}>{ach.title}</strong> — {ach.organization}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}
