import { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/navigation';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks';
import { Container } from './ui/Container';
import { ThemeToggle } from './ui/ThemeToggle';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds, 'home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[var(--z-header)] transition-all duration-300"
      style={{
        paddingBlock: scrolled ? '0.65rem' : '1rem',
      }}
    >
      <Container>
        <div
          className="flex items-center justify-between gap-4 rounded-full border px-4 py-2 transition-all duration-300 sm:px-5"
          style={{
            backgroundColor: scrolled ? 'var(--bg-nav-scrolled)' : 'var(--bg-nav)',
            borderColor: scrolled ? 'var(--border-strong)' : 'var(--border-subtle)',
            boxShadow: scrolled ? 'var(--shadow-md), var(--border-highlight)' : 'var(--border-highlight)',
            backdropFilter: 'blur(22px) saturate(145%)',
            WebkitBackdropFilter: 'blur(22px) saturate(145%)',
          }}
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            className="flex shrink-0 items-center font-display text-xl font-bold tracking-tight transition-transform hover:scale-[1.02] sm:text-[1.35rem]"
            style={{ color: 'var(--text-heading)' }}
            aria-label={`${profile.name} — Back to top`}
          >
            {profile.brand}
            <span className="text-gradient">.</span>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-0.5 xl:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-200"
                  style={{
                    color: isActive ? 'var(--text-heading)' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'var(--bg-chip)' : 'transparent',
                    boxShadow: isActive ? 'inset 0 0 0 1px var(--border-accent)' : 'none',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors xl:hidden"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-glass)',
                color: 'var(--text-heading)',
              }}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {menuOpen && (
          <div
            className="fixed inset-0 top-[4.8rem] z-[var(--z-drawer)] p-4 xl:hidden"
            onClick={(event) => {
              if (event.target === event.currentTarget) setMenuOpen(false);
            }}
          >
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="glass-surface mx-auto flex max-w-md flex-col gap-1 rounded-[var(--radius-xl)] p-3"
              style={{ backgroundColor: 'var(--bg-glass-strong)' }}
            >
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-[var(--radius-sm)] px-4 py-3 text-sm font-medium transition-colors"
                    style={{
                      color: isActive ? 'var(--text-heading)' : 'var(--text-secondary)',
                      backgroundColor: isActive ? 'var(--bg-chip)' : 'transparent',
                    }}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: 'var(--gradient-brand)' }}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
