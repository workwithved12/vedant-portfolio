import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar = ({ darkMode, setDarkMode }: NavbarProps) => {
  const [activeSection, setActiveSection] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 300) setActiveSection('Home');
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-4 pointer-events-auto">
        {/* Left Brand Pill */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/65 dark:bg-black/55 backdrop-blur-xl border border-white/60 dark:border-white/15 shadow-sm text-xs font-semibold tracking-[0.14em] uppercase text-[#0A0A0A] dark:text-white"
        >
          <span className="w-2 h-2 rounded-full bg-[#0F4CFF]" />
          <span>Vedant</span>
        </a>

        {/* Center Floating Glass Pill Nav (Reference Match) */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-neutral-900/75 dark:bg-white/10 backdrop-blur-2xl border border-white/20 shadow-lg">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.name)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#0A0A0A] shadow-xs'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Social & Theme Pills */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-white/65 dark:bg-black/55 backdrop-blur-xl border border-white/60 dark:border-white/15 text-xs font-medium text-[#0A0A0A] dark:text-white hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors shadow-sm"
          >
            GitHub ↗
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-white/65 dark:bg-black/55 backdrop-blur-xl border border-white/60 dark:border-white/15 text-xs font-medium text-[#0A0A0A] dark:text-white hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors shadow-sm"
          >
            LinkedIn ↗
          </a>
          <button
            onClick={() => setDarkMode((p) => !p)}
            aria-label="Toggle theme"
            className="p-2 rounded-full bg-white/65 dark:bg-black/55 backdrop-blur-xl border border-white/60 dark:border-white/15 text-[#0A0A0A] dark:text-white hover:text-[#0F4CFF] transition-colors shadow-sm"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setDarkMode((p) => !p)}
            aria-label="Toggle theme"
            className="p-2 rounded-full bg-white/70 dark:bg-black/60 backdrop-blur-xl border border-white/50 dark:border-white/15 text-[#0A0A0A] dark:text-white"
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="px-4 py-2 rounded-full bg-neutral-900/85 dark:bg-white/15 backdrop-blur-xl text-white text-xs font-medium tracking-wide"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 max-w-[1320px] mx-auto rounded-3xl bg-white/85 dark:bg-[#111216]/90 backdrop-blur-2xl border border-white/60 dark:border-white/15 p-6 shadow-2xl pointer-events-auto">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveSection(link.name);
                  setMobileOpen(false);
                }}
                className="text-sm font-medium text-[#0A0A0A] dark:text-white py-2 border-b border-black/5 dark:border-white/10"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-4 pt-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#0F4CFF]"
              >
                GitHub ↗
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#0F4CFF]"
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
