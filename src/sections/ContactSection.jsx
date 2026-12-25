import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Magnetic } from '../components/ui/Magnetic';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const emailSubject = subject.trim() || `Portfolio inquiry from ${senderName.trim() || 'a visitor'}`;
    const bodyLines = [
      senderName.trim() ? `Name: ${senderName.trim()}` : null,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      '',
      message.trim(),
    ].filter((line) => line !== null);

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoUrl;
  };

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Connect"
        description="I am always open to software developer roles, collaborative projects, and conversations around full-stack web engineering and AI/ML."
      />

      <Card data-reveal className="relative overflow-hidden p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{ background: 'var(--gradient-brand)' }}
        />

        <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT — Direct Info & Profiles */}
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-heading)' }}>
                Start a conversation
              </h3>
              <p className="text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: 'var(--text-secondary)' }}>
                Reach out directly by email or connect through GitHub, LinkedIn, and my competitive programming profiles.
              </p>
            </div>

            {/* Email card with Copy */}
            <address className="not-italic flex flex-col gap-3">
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
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--text-muted)' }}>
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
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--border-accent)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: copied ? 'var(--accent-success)' : 'var(--text-primary)',
                    backgroundColor: 'var(--bg-glass)',
                  }}
                >
                  {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" style={{ color: 'var(--accent-cyan-soft)' }} aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </address>

            {/* Social & Coding Profiles */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-accent)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-subtle)',
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-chip)',
                        color: 'var(--accent-cyan-soft)',
                      }}
                    >
                      <Icon name={link.icon} className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold" style={{ color: 'var(--text-heading)' }}>
                        {link.label}
                      </p>
                      <p className="truncate font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        {link.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: 'var(--text-muted)' }} />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Working Mailto Composer */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-[var(--radius-lg)] border p-5 sm:p-6"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Your Name
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Sharma"
                  className="rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-glass)',
                    color: 'var(--text-heading)',
                  }}
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Your Email
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-glass)',
                    color: 'var(--text-heading)',
                  }}
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              Subject
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Software Developer Opportunity"
                className="rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-glass)',
                  color: 'var(--text-heading)',
                }}
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              Message
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or idea..."
                className="resize-none rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent-cyan)]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-glass)',
                  color: 'var(--text-heading)',
                }}
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Magnetic>
                <Button type="submit" variant="primary" size="md">
                  Send Message
                  <Send className="h-4 w-4" />
                </Button>
              </Magnetic>
              <a
                href={`mailto:${profile.email}`}
                className="text-xs font-medium transition-colors hover:text-[var(--accent-cyan-soft)]"
                style={{ color: 'var(--text-muted)' }}
              >
                Or open email directly →
              </a>
            </div>

            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Opens your default email client pre-filled with your message. Nothing is sent to or stored on a third-party server.
            </p>
          </form>
        </div>
      </Card>
    </Section>
  );
}
