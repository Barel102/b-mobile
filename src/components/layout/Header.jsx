import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import { navLinks, heroContent } from '../../data/content';
import Button from '../ui/Button';
import PageContainer from './PageContainer';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 pt-safe transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-brand-black/95 shadow-lg backdrop-blur-md'
          : 'bg-brand-black/85 backdrop-blur-sm lg:bg-transparent'
      }`}
    >
      <PageContainer className="relative py-3 sm:py-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <a
            href="#home"
            aria-label="B-Mobile — חזרה לדף הבית"
            className="group justify-self-start focus-ring rounded-lg"
          >
            <span className="text-glow text-xl font-extrabold text-brand-yellow transition-colors group-hover:text-brand-yellow-dark sm:text-2xl md:text-3xl">
              B-Mobile
            </span>
            <p className="mt-0.5 hidden text-xs text-white/80 sm:block md:text-sm">{heroContent.logoSub}</p>
          </a>

          <nav
            className="hidden items-center justify-center gap-6 lg:flex xl:gap-8"
            aria-label="ניווט ראשי"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                aria-current={activeSection === link.id ? 'page' : undefined}
                className={`text-link focus-ring relative whitespace-nowrap rounded px-1 text-sm font-medium transition-colors hover:text-brand-yellow ${
                  activeSection === link.id
                    ? 'font-semibold text-brand-yellow decoration-brand-yellow'
                    : 'text-white/90'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 inset-x-0 h-0.5 rounded-full bg-brand-yellow"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            <div className="hidden lg:block">
              <Button href="#contact" size="sm" icon={Phone}>
                צור קשר
              </Button>
            </div>
            <button
              type="button"
              className="touch-target focus-ring flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'סגור תפריט' : 'פתח תפריט'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={28} aria-hidden="true" />
              ) : (
                <Menu size={28} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </PageContainer>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-navigation"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-brand-black/98 backdrop-blur-lg lg:hidden"
          >
            <nav className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-4 pb-safe sm:px-6 lg:px-8" aria-label="ניווט נייד">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-link focus-ring rounded-lg px-4 py-3.5 text-center text-base font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-brand-yellow/15 text-brand-yellow'
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <Button
                href="#contact"
                className="mx-auto mt-2 w-full max-w-sm"
                icon={Phone}
                onClick={() => setMobileOpen(false)}
              >
                צור קשר
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
