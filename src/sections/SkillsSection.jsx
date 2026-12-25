import { useMemo, useState } from 'react';
import { skillCategories } from '../data/skills';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';

const ACCENT_COLOR = {
  purple: 'var(--accent-purple-soft)',
  blue: 'var(--accent-blue-soft)',
  cyan: 'var(--accent-cyan-soft)',
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories = useMemo(() => {
    if (activeCategory === 'all') return skillCategories;
    return skillCategories.filter((cat) => cat.id === activeCategory);
  }, [activeCategory]);

  return (
    <Section id="skills" stagger={0.06}>
      <SectionHeading
        eyebrow="Expertise"
        title="Technical Skills"
        description="Languages, frameworks, databases, AI/ML technologies, cloud tools, and computer science foundations supported by my projects and coursework."
      />

      {/* Interactive Category Tabs */}
      <div
        data-reveal
        className="mb-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter skills by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
          className="cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200"
          style={{
            borderColor: activeCategory === 'all' ? 'var(--border-accent)' : 'var(--border-subtle)',
            backgroundImage: activeCategory === 'all' ? 'var(--gradient-brand)' : 'none',
            backgroundColor: activeCategory === 'all' ? 'transparent' : 'var(--bg-glass)',
            color: activeCategory === 'all' ? '#ffffff' : 'var(--text-secondary)',
            boxShadow: activeCategory === 'all' ? 'var(--shadow-glow)' : 'none',
          }}
        >
          All Categories ({skillCategories.length})
        </button>

        {skillCategories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200"
              style={{
                borderColor: isActive ? 'var(--border-accent)' : 'var(--border-subtle)',
                backgroundImage: isActive ? 'var(--gradient-brand)' : 'none',
                backgroundColor: isActive ? 'transparent' : 'var(--bg-glass)',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
              }}
            >
              <Icon name={category.icon} className="h-3.5 w-3.5" />
              <span>{category.title}</span>
              <span className="font-mono text-[10px] opacity-75">{category.items.length}</span>
            </button>
          );
        })}
      </div>

      {/* Category Cards Grid */}
      <div
        className={`grid gap-4 ${
          activeCategory === 'all'
            ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            : 'mx-auto max-w-2xl grid-cols-1'
        }`}
      >
        {visibleCategories.map((category) => (
          <Card
            key={category.id}
            data-reveal
            tilt
            className="flex flex-col gap-5 p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-chip)',
                    color: ACCENT_COLOR[category.accent] || 'var(--accent-purple-soft)',
                  }}
                >
                  <Icon name={category.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold leading-tight" style={{ color: 'var(--text-heading)' }}>
                    {category.title}
                  </h3>
                  <p className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:text-[var(--text-heading)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
