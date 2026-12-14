import LanguageSwitch from './LanguageSwitch';
import { brandMark } from './PortfolioArt';
import React, { useState, useEffect, useMemo } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';

export default function Navbar() {
  const { siteContent, language, setLanguage, theme, toggleTheme, t } =
    usePortfolioData();
  const navConfig = siteContent?.navbar || {};
  const heroConfig = siteContent?.hero || {};

  const navItems = useMemo(
    () => [
      { id: 'home', index: '00', label: t.nav.home, href: '#home' },
      { id: 'about', index: '01', label: t.nav.about, href: '#about' },
      { id: 'skills', index: '02', label: t.nav.skills, href: '#skills' },
      { id: 'projects', index: '03', label: t.nav.projects, href: '#projects' },
      {
        id: 'experience',
        index: '04',
        label: t.nav.experience,
        href: '#experience',
      },
      { id: 'contact', index: '05', label: t.nav.contact, href: '#contact' },
    ],
    [t]
  );

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (let i = navItems.length - 1; i >= 0; i -= 1) {
        const sectionEl = document.getElementById(navItems[i].id);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    let frame;
    const queueScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        handleScroll();
      });
    };
    window.addEventListener('scroll', queueScroll, { passive: true });
    handleScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queueScroll);
    };
  }, [navItems]);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(id);
    document.querySelector(href)?.scrollIntoView();
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-ui-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home', 'home')}
              className="brand-lockup font-display font-bold text-sm sm:text-lg md:text-xl tracking-tight text-ui-ink hover:text-ui-spot transition-colors cursor-pointer truncate"
            >
              {brandMark}
              <span>{navConfig.brandName || 'IRFAN HARIYANTO'}</span>
            </a>
          </div>

          {/* Right (Desktop): Navigation Links + Language Switcher + Theme Switcher */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5"
          >
            <ul className="flex items-center gap-5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      aria-current={isActive ? 'location' : undefined}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href, item.id)}
                      className={`group relative py-1.5 text-sm font-sans font-semibold tracking-tight transition-colors cursor-pointer ${
                        isActive
                          ? 'text-ui-ink'
                          : 'text-ui-soft hover:text-ui-ink'
                      }`}
                    >
                      <span className="font-mono font-bold text-[11px] text-ui-spot mr-1">
                        {item.index}
                      </span>
                      {item.label}
                      <span
                        className={`absolute left-0 bottom-0 h-[2px] w-full bg-ui-ink origin-left transition-transform duration-300 ease-out ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="h-5 w-[1px] bg-ui-rule" aria-hidden="true" />

            {/* Bilingual Toggle: ID | EN */}
            <LanguageSwitch language={language} onChange={setLanguage} />

            {/* Light / Dark Mode Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
              }
              title={
                theme === 'dark'
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
              }
              className="inline-flex items-center justify-center w-9 h-9 border border-ui-rule bg-ui-sheet text-ui-ink hover:border-ui-spot transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-ui-spot" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-ui-spot" aria-hidden="true" />
              )}
            </button>
          </nav>

          {/* Right (Mobile): Language Switcher + Theme Switcher + Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <LanguageSwitch language={language} onChange={setLanguage} className="h-10" />

            {/* Mobile Light / Dark Mode Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
              }
              className="inline-flex items-center justify-center w-10 h-10 border border-ui-rule bg-ui-sheet text-ui-ink cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-ui-spot" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-ui-spot" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-swiss-drawer"
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 border border-ui-rule bg-ui-sheet text-ui-ink hover:border-ui-spot transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-swiss-drawer"
            className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto bg-ui-sheet border-b border-ui-rule"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
              <div className="mb-4 pb-3 border-b border-ui-rule flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-ui-soft uppercase tracking-wider">
                  {t.nav.indexNavigation}
                </span>
                <span className="font-mono font-bold text-xs text-ui-ink px-2 py-0.5 bg-ui-paper border border-ui-rule">
                  {heroConfig.editionBadge || 'EDITION // 2025'}
                </span>
              </div>

              <ul className="divide-y divide-ui-rule border-b border-ui-rule">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href, item.id)}
                        className={`flex items-center justify-between py-3 sm:py-3.5 font-sans font-bold text-sm sm:text-base transition-colors cursor-pointer ${
                          isActive
                            ? 'text-ui-spot'
                            : 'text-ui-ink hover:text-ui-spot'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-xs text-ui-spot">
                            {item.index} /
                          </span>
                          <span>{item.label}</span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-ui-soft"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

      </header>
      {/* Spacer matching fixed navbar height (h-20) so content starts cleanly below */}
      <div className="h-20 shrink-0" aria-hidden="true" />
    </>
  );
}
