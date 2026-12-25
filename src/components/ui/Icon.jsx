import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Monitor,
  Server,
  Terminal,
  Trophy,
  User,
  Wrench,
} from 'lucide-react';

const LUCIDE_MAP = {
  'code-2': Code2,
  layers: Layers,
  'brain-circuit': BrainCircuit,
  globe: Globe,
  database: Database,
  cloud: Cloud,
  cpu: Cpu,
  wrench: Wrench,
  user: User,
  mail: Mail,
  'map-pin': MapPin,
  monitor: Monitor,
  server: Server,
  trophy: Trophy,
  leaf: Leaf,
  terminal: Terminal,
};

/**
 * Minimal crisp vector glyphs for platforms not shipped in lucide-react v0.5x+.
 */
function BrandMark({ name, className = 'h-4 w-4' }) {
  switch (name) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55C20.22 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M13.5 4.5 6.5 12l7 7.5" />
          <path d="M10.5 7.5 14 4" />
          <path d="M11 12h8" />
        </svg>
      );
    case 'codechef':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M6 12a4 4 0 0 1 1.6-7.66A4.5 4.5 0 0 1 16.4 4.34 4 4 0 0 1 18 12v4H6v-4Z" />
          <path d="M6 19h12" />
        </svg>
      );
    case 'smartinterviews':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M9 18h6" />
          <path d="M10 21h4" />
          <path d="M12 2a7 7 0 0 0-4 12.74V16h8v-1.26A7 7 0 0 0 12 2Z" />
        </svg>
      );
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}

export function Icon({ name, className = 'h-4 w-4', ...props }) {
  if (['github', 'linkedin', 'leetcode', 'codechef', 'smartinterviews'].includes(name)) {
    return <BrandMark name={name} className={className} />;
  }
  const Component = LUCIDE_MAP[name] || Code2;
  return <Component className={className} aria-hidden="true" {...props} />;
}
