'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { ListIcon as List, XIcon as X } from '@phosphor-icons/react';
import ThemeToggle from '@/components/shared/ThemeToggle';
import { scrollToSection } from '@/components/shared/HorizontalScroll';

const NAV_ITEMS = [
  { href: '#home',     key: 'home',     zh: '首頁', sectionIndex: 0 },
  { href: '#about',    key: 'about',    zh: '關於', sectionIndex: 1 },
  { href: '#research', key: 'research', zh: '研究', sectionIndex: 2 },
  { href: '#contact',  key: 'contact',  zh: '聯絡', sectionIndex: 3 },
] as const;

export default function Header() {
  const t = useTranslations('nav');
  const [compressed, setCompressed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const container = document.getElementById('main-scroll');
    if (!container) return;
    const onScroll = () => setCompressed(container.scrollLeft > 80);
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionIndex: number) => {
    e.preventDefault();
    scrollToSection(sectionIndex, true);
    setMobileOpen(false);
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color] duration-300 ease-in-out"
      animate={{
        paddingTop: compressed ? '0.875rem' : '1.5rem',
        paddingBottom: compressed ? '0.875rem' : '1.5rem',
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      style={{
        backgroundColor: compressed ? 'var(--color-parchment)' : 'rgba(0,0,0,0)',
        backdropFilter: compressed ? 'blur(12px)' : 'none',
        borderBottom: compressed
          ? '1px solid var(--color-ink-border)'
          : '1px solid rgba(0,0,0,0)',
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <span className="font-outfit text-sm text-ink-secondary tracking-wide">
          Anderson Gomez Tobon
        </span>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_ITEMS.map(({ href, key, zh, sectionIndex }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleNavClick(e, sectionIndex)}
              className="group flex flex-col items-center gap-0.5"
            >
              <span className="font-noto-sc text-[10px] text-ink-secondary/35 leading-none">
                {zh}
              </span>
              <span className="relative font-outfit text-xs text-ink-secondary hover:text-ink-primary transition-colors duration-200">
                {t(key)}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-ink-primary group-hover:w-full transition-all duration-300" />
              </span>
            </a>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-8 h-8 flex items-center justify-center text-ink-secondary hover:text-ink-primary transition-colors"
            aria-label={mobileOpen ? t('close_menu') : t('open_menu')}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="md:hidden border-t border-ink-border bg-parchment px-6 py-8 flex flex-col gap-6"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map(({ href, key, zh, sectionIndex }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleNavClick(e, sectionIndex)}
              className="flex items-center gap-4 font-outfit text-base text-ink-secondary hover:text-ink-primary transition-colors"
            >
              <span className="font-noto-sc text-sm text-ink-secondary/40">{zh}</span>
              <span>{t(key)}</span>
            </a>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}
