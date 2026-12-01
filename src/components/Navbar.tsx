"use client";
import { useState, useEffect } from 'react';
import { GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#work' },
  { name: 'Experience', href: '#leadership' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = ({ darkMode: _darkMode, setDarkMode: _setDarkMode }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0D0D0D]/95 backdrop-blur-xl border-b border-[#262626]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-6 px-6 sm:px-10 h-16">

        {/* Brand */}
        <a href="#home" className="font-black text-sm uppercase tracking-widest text-[#F2F2F2] hover:text-white transition-colors">
          VEDANT LOKHANDE
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActive(link.name)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-all ${
                active === link.name
                  ? 'text-[#F2F2F2]'
                  : 'text-[#8E8E8E] hover:text-[#F2F2F2]'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right — availability badge */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 border border-white/25 bg-white/[0.03] px-3 py-1.5 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2F2F2] animate-pulse" />
            <span className="text-[9px] font-bold uppercase tracking-widest text-[#F2F2F2]">Open to Opportunities</span>
          </div>
        </div>

        {/* Mobile */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-xs font-bold uppercase tracking-widest text-[#F2F2F2] border border-[#262626] px-4 py-2"
        >
          {mobileOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0D0D0D] border-t border-[#262626] px-6 py-6">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => { setActive(link.name); setMobileOpen(false); }}
                className="text-sm font-bold uppercase tracking-widest text-[#8E8E8E] hover:text-[#F2F2F2] py-2 border-b border-[#262626] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-6 pt-2">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold uppercase tracking-widest text-[#F2F2F2]">GitHub ↗</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold uppercase tracking-widest text-[#F2F2F2]">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
