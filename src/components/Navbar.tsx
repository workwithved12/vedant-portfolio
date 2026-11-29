import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { PORTFOLIO_DATA, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar = ({ darkMode, setDarkMode }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Leadership', href: '#ecosystem' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-sm transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#0A0A0A]/15 dark:border-white/15'
          : 'border-b border-[#E8E8E8] dark:border-[#1E1E1E]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
        {/* Swiss Brand Mark */}
        <a
          href="#"
          className="flex items-center gap-3 font-bold text-xs tracking-[0.2em] text-[#0A0A0A] dark:text-white uppercase"
        >
          <span className="w-3 h-3 bg-[#0F4CFF] inline-block" />
          <span>{PORTFOLIO_DATA.personal.displayName}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-[12px] font-mono uppercase tracking-[0.14em] text-[#6B6B6B] dark:text-[#9A9A9A]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#0F4CFF] dark:hover:text-[#4D7CFF] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 pl-6 border-l border-[#E8E8E8] dark:border-[#1E1E1E]">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F4CFF] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F4CFF] transition-colors"
            >
              LinkedIn ↗
            </a>
            <button
              onClick={() => setDarkMode((p) => !p)}
              aria-label="Toggle theme"
              className="p-1.5 text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#0F4CFF] transition-colors"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setDarkMode((p) => !p)}
            aria-label="Toggle theme"
            className="p-1.5 text-[#6B6B6B] dark:text-[#9A9A9A]"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-[#0A0A0A] dark:text-white text-xs font-mono tracking-widest uppercase border border-[#E8E8E8] dark:border-[#1E1E1E] px-3 py-1"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-[#0A0A0A] border-t border-[#E8E8E8] dark:border-[#1E1E1E] px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-mono uppercase tracking-wider text-[#0A0A0A] dark:text-white border-b border-[#E8E8E8] dark:border-[#1E1E1E] pb-3"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-6 pt-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase text-[#0F4CFF]"
              >
                GitHub ↗
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase text-[#0F4CFF]"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
