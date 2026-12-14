import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, Moon } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import LanguageSwitch from './LanguageSwitch';

export default function ArchiveHeader({ label }) {
  const { siteContent, language, setLanguage, theme, toggleTheme, t } = usePortfolioData();
  const navConfig = siteContent?.navbar || {};

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[#f7f5f0]/95 backdrop-blur-md border-b border-[#d8d2c7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-2 sm:px-3.5 py-2 bg-[#fcfbf9] text-[#181818] border border-[#d8d2c7] hover:border-[#181818] font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5 text-[#8c7355]" />
              <span>{t.projects.backToHome}</span>
            </Link>

            <span className="hidden md:inline-flex items-center px-2.5 py-1 text-xs font-mono font-bold text-[#181818] bg-[#fcfbf9] border border-[#d8d2c7]">
              {navConfig.brandName || 'IRFAN HARIYANTO'} //{' '}
              {label}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <LanguageSwitch language={language} onChange={setLanguage} />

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
              className="inline-flex items-center justify-center w-9 h-9 border border-[#d8d2c7] bg-[#fcfbf9] text-[#181818] hover:border-[#181818] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#8c7355]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#8c7355]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>
      <div className="h-20 shrink-0" aria-hidden="true" />
    </>
  );
}
