import { ArrowUp, Mail } from 'lucide-react';
import { navItems, secondaryNavItems } from '../data/navigation';
import { profile } from '../data/profile';
import { Container } from './ui/Container';
import { Icon } from './ui/Icon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative border-t py-12"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-subtle)',
      }}
    >
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Identity */}
          <div className="max-w-sm space-y-3">
            <a
              href="#home"
              className="inline-flex font-display text-2xl font-bold tracking-tight"
              style={{ color: 'var(--text-heading)' }}
            >
              {profile.brand}
              <span className="text-gradient">.</span>
            </a>
            <p className="text-sm font-medium" style={{ color: 'var(--text-heading)' }}>
              {profile.fullName}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {profile.headline} | {profile.roleHeadline}
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <div>
              <p
                className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Navigation
              </p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                {[...navItems, ...secondaryNavItems].map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-[var(--accent-cyan-soft)]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p
                className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Profiles
              </p>
              <ul className="flex flex-col gap-2 text-sm">
                {profile.socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-cyan-soft)]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <Icon name={link.icon} className="h-3.5 w-3.5" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-cyan-soft)]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
            © {currentYear} {profile.fullName}. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all hover:-translate-y-0.5 hover:border-[var(--border-accent)]"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
              backgroundColor: 'var(--bg-glass)',
            }}
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
