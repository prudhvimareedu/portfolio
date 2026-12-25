import { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Calendar, Eye } from 'lucide-react';
import { certificateIssuers, certifications } from '../data/certifications';
import { assetUrl } from '../utils/assetUrl';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

function CertificateImage({ src, alt }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`img-fade h-full w-full object-cover object-top group-hover:scale-105 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}

export function CertificationsSection({ onSelectCertificate }) {
  const [selectedIssuer, setSelectedIssuer] = useState('All');

  const visibleCertificates = useMemo(() => {
    if (selectedIssuer === 'All') return certifications;
    return certifications.filter((cert) => cert.issuer === selectedIssuer);
  }, [selectedIssuer]);

  return (
    <Section id="certifications" stagger={0.07}>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Learning"
          title="Certifications"
          description="Verified courses and credentials completed to strengthen my foundations in programming, cybersecurity, and problem solving."
          className="mb-0 md:mb-12"
        />

        {/* Issuer filter pills */}
        <div
          data-reveal
          className="mb-10 flex flex-wrap gap-2 md:mb-12"
          role="tablist"
          aria-label="Filter certifications by issuer"
        >
          {certificateIssuers.map((issuer) => {
            const active = selectedIssuer === issuer;
            return (
              <button
                key={issuer}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIssuer(issuer)}
                className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200"
                style={{
                  borderColor: active ? 'var(--border-accent)' : 'var(--border-subtle)',
                  backgroundImage: active ? 'var(--gradient-brand)' : 'none',
                  backgroundColor: active ? 'transparent' : 'var(--bg-glass)',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  boxShadow: active ? 'var(--shadow-glow)' : 'none',
                }}
              >
                {issuer}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCertificates.map((cert) => {
          const originalIndex = certifications.findIndex((item) => item.id === cert.id);
          return (
            <Card
              key={cert.id}
              as="button"
              type="button"
              data-reveal
              tilt
              onClick={() => onSelectCertificate(originalIndex)}
              aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
              className="group flex cursor-pointer flex-col overflow-hidden text-left"
            >
              <div
                className="relative aspect-[16/11] w-full overflow-hidden border-b"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-media)',
                }}
              >
                <CertificateImage src={assetUrl(cert.image)} alt={cert.alt} />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 backdrop-blur-[3px] transition-opacity duration-300 group-hover:opacity-100"
                  style={{ backgroundColor: 'rgba(5, 6, 18, 0.56)' }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                    <Eye className="h-3.5 w-3.5" />
                    View Certificate
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium"
                    style={{ color: 'var(--accent-cyan-soft)' }}
                  >
                    <Award className="h-3.5 w-3.5" />
                    {cert.issuer}
                  </span>
                  <time
                    className="inline-flex items-center gap-1 font-mono text-[10px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {cert.issuedDate}
                  </time>
                </div>

                <h3 className="text-base font-bold leading-snug" style={{ color: 'var(--text-heading)' }}>
                  {cert.title}
                </h3>

                <p className="mt-auto pt-2 font-mono text-[11px] font-semibold" style={{ color: 'var(--accent-purple-soft)' }}>
                  View Certificate →
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
