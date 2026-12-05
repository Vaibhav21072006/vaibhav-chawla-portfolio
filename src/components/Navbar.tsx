import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    const handleScrollBounds = () => {
      if (window.scrollY < 120) {
        setActiveId('hero');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveId('contact');
      }
    };

    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-32px)] md:w-auto">
      {/* Desktop Pill Nav */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:flex items-center h-12 p-1.5 rounded-tag bg-black/50 backdrop-blur-xl border border-white/10"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveId(item.id)}
              className={`relative px-4 py-2 rounded-tag text-[14px] font-medium transition-colors duration-200 whitespace-nowrap ${
                isActive ? 'text-ink' : 'text-mutedSoft hover:text-ink'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-tag bg-white/10"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Mobile Menu Button & Dropdown */}
      <div className="md:hidden flex flex-col items-end">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="h-12 px-4 rounded-tag bg-black/50 backdrop-blur-xl border border-white/10 text-ink flex items-center gap-2 text-[14px] font-medium"
        >
          <span>{NAV_ITEMS.find((i) => i.id === activeId)?.label ?? 'Menu'}</span>
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 w-full rounded-[20px] bg-black/50 backdrop-blur-xl border border-white/10 p-2 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`px-4 py-2.5 rounded-tag text-[14px] font-medium transition-colors ${
                      isActive ? 'bg-white/10 text-ink' : 'text-mutedSoft hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
