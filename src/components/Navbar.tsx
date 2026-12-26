"use client";
import { useState, useEffect } from 'react';
import { Mail } from 'lucide-react';
import { EMAIL_ADDRESS, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL } from '../data/portfolioData';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './Icons';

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

const HEADER_SOCIALS = [
  { name: 'GitHub', href: GITHUB_URL, Icon: GithubIcon, external: true },
  { name: 'LinkedIn', href: LINKEDIN_URL, Icon: LinkedinIcon, external: true },
  { name: 'Instagram', href: INSTAGRAM_URL, Icon: InstagramIcon, external: true },
  { name: 'Email', href: `mailto:${EMAIL_ADDRESS}`, Icon: Mail, external: false },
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
        scrolled
          ? 'bg-[#050816]/65 backdrop-blur-2xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
          : 'bg-[#050816]/25 backdrop-blur-md border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4 px-6 sm:px-10 h-16">

        {/* Brand */}
        <a href="#home" className="font-black text-sm uppercase tracking-widest text-[#F2F2F2] hover:text-white transition-colors shrink-0">
          VEDANT LOKHANDE
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map(link => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActive(link.name)}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-widest transition-all ${
                active === link.name
                  ? 'text-[#F2F2F2]'
                  : 'text-[#8E8E8E] hover:text-[#F2F2F2]'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right — Social links & availability badge */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5" aria-label="Social links">
            {HEADER_SOCIALS.map(({ name, href, Icon, external }) => (
              <a
                key={name}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={name}
                title={name}
                className="w-8 h-8 rounded-full flex items-center justify-center border border-white/15 bg-white/[0.05] text-[#CBD5E1] hover:border-cyan-400/60 hover:bg-white/15 hover:text-white transition-all duration-200"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-2 border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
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
        <div className="lg:hidden bg-[#0D0D0D]/95 backdrop-blur-xl border-t border-[#262626] px-6 py-6">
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
            <div className="flex flex-wrap gap-5 pt-2">
              {HEADER_SOCIALS.map(({ name, href, Icon, external }) => (
                <a
                  key={name}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#F2F2F2] hover:text-[#D4D4D4] transition-colors"
                >
                  <Icon size={13} />
                  <span>{name} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
