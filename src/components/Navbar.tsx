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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#060B18]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Brand Badge */}
        <a href="#" className="flex items-center gap-3 group">
          <span className="w-7 h-7 rounded-full bg-[#0F4CFF] text-white font-mono text-[10px] font-bold flex items-center justify-center tracking-wider">
            VL
          </span>
          <span className="font-mono text-xs tracking-[0.18em] text-white/80 group-hover:text-white transition-colors uppercase">
            {PORTFOLIO_DATA.personal.displayName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-[12px] font-mono tracking-[0.12em] uppercase text-white/70">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 pl-6 border-l border-white/15">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#4D7CFF] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#4D7CFF] transition-colors"
            >
              LinkedIn ↗
            </a>
            <button
              onClick={() => setDarkMode((p) => !p)}
              aria-label="Toggle theme"
              className="p-1.5 text-white/70 hover:text-white transition-colors"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setDarkMode((p) => !p)}
            aria-label="Toggle theme"
            className="p-1.5 text-white/80"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white text-xs font-mono tracking-widest uppercase border border-white/20 px-3 py-1.5"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#060B18] border-t border-white/10 px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-mono uppercase tracking-wider text-white border-b border-white/10 pb-3"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-6 pt-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#4D7CFF] uppercase"
              >
                GitHub ↗
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#4D7CFF] uppercase"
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
