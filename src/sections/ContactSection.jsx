import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Connect"
        description="Feel free to get in touch with me. I am always open to discussing new projects, creative ideas, or opportunities."
      />

      <Card data-reveal className="relative overflow-hidden p-7 sm:p-10">
        {/* Soft gradient corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-35 blur-3xl"
          style={{ background: 'var(--gradient-brand)' }}
        />

        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-heading)' }}>
                Start a conversation
              </h3>
              <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                Reach out directly via email or connect through any of my developer and coding profiles.
              </p>
            </div>

            {/* Email display & copy control */}
            <div
              className="flex flex-col gap-3 rounded-[var(--radius-lg)] border p-4 sm:flex-row sm:items-center sm:justify-between"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-subtle)',
              }}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] text-white"
                  style={{ backgroundImage: 'var(--gradient-brand)' }}
                >
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block truncate text-sm font-semibold transition-colors hover:text-[var(--accent-cyan-soft)]"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--border-accent)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: copied ? 'var(--accent-success)' : 'var(--text-primary)',
                  backgroundColor: 'var(--bg-glass)',
                }}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button href={`mailto:${profile.email}`} variant="primary" size="lg">
                Send Message
                <Send className="h-4 w-4" />
              </Button>

              <span
                className="inline-flex items-center gap-1.5 text-sm"
                style={{ color: 'var(--text-secondary)' }}
              >
                <MapPin className="h-4 w-4" style={{ color: 'var(--accent-cyan-soft)' }} />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Profile link tiles */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {profile.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[var(--radius-md)] border px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-accent)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-subtle)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-chip)',
                      color: 'var(--accent-cyan-soft)',
                    }}
                  >
                    <Icon name={link.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
                      {link.label}
                    </p>
                    <p className="truncate font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {link.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  style={{ color: 'var(--text-muted)' }}
                />
              </a>
            ))}
          </div>
        </div>
      </Card>
    </Section>
  );
}
