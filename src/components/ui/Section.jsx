import { useScrollReveal } from '../../hooks';
import { Container } from './Container';

export function Section({
  id,
  className = '',
  containerClassName = '',
  revealPreset = 'fadeUp',
  stagger = 0.08,
  children,
}) {
  const revealRef = useScrollReveal({ preset: revealPreset, stagger });

  return (
    <section
      id={id}
      ref={revealRef}
      className={`relative scroll-mt-20 ${className}`.trim()}
      style={{
        paddingBlock: 'var(--space-section)',
      }}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
