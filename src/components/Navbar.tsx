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
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Leadership', href: '#ecosystem' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#0A0A0A] transition-all duration-200 ${scrolled ? 'border-b border-[#E8E8E8] dark:border-[#1E1E1E]' : 'border-b border-transparent'}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-14 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="font-bold text-sm tracking-[0.15em] text-[#0A0A0A] dark:text-white uppercase">
          {PORTFOLIO_DATA.personal.displayName}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#6B6B6B] dark:text-[#9A9A9A]">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="hover:text-[#0A0A0A] dark:hover:text-white transition-colors tracking-wide">
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 pl-6 border-l border-[#E8E8E8] dark:border-[#1E1E1E]">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#1A4BFF] dark:hover:text-[#1A4BFF] transition-colors tracking-wide">
              GitHub ↗
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#1A4BFF] dark:hover:text-[#1A4BFF] transition-colors tracking-wide">
              LinkedIn ↗
            </a>
            <button onClick={() => setDarkMode(p => !p)} aria-label="Toggle theme" className="p-1.5 text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#0A0A0A] dark:hover:text-white transition-colors">
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <button onClick={() => setDarkMode(p => !p)} aria-label="Toggle theme" className="p-1.5 text-[#6B6B6B] dark:text-[#9A9A9A]">
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-[#0A0A0A] dark:text-white text-xs font-mono tracking-widest uppercase">
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-[#0A0A0A] border-t border-[#E8E8E8] dark:border-[#1E1E1E] px-6 py-6">
          <div className="flex flex-col gap-5">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#0A0A0A] dark:text-white border-b border-[#E8E8E8] dark:border-[#1E1E1E] pb-4">
                {link.name}
              </a>
            ))}
            <div className="flex gap-6 pt-2">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-[#1A4BFF] font-medium">GitHub ↗</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-sm text-[#1A4BFF] font-medium">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
