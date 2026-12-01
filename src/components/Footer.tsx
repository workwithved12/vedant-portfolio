"use client";
import { GITHUB_URL, LINKEDIN_URL, INSTAGRAM_URL, PORTFOLIO_DATA } from '../data/portfolioData';

const NAV = ['Home', 'About', 'Projects', 'Experience', 'Achievements', 'Skills', 'Contact'];
const NAV_HREFS: Record<string, string> = {
  Home: '#home', About: '#about', Projects: '#work', Experience: '#leadership',
  Achievements: '#achievements', Skills: '#skills', Contact: '#contact',
};

export const Footer = () => {
  const year = new Date().getFullYear();
  const { personal } = PORTFOLIO_DATA;

  return (
    <footer className="relative z-10 bg-transparent border-t border-[#262626] px-6 sm:px-10 py-16">
      <div className="max-w-[1400px] mx-auto">

        {/* Top — large name + tagline */}
        <div className="mb-12 pb-12 border-b border-[#262626] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div
              className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase mb-3"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
            >
              VEDANT<br />
              <span className="text-[#8E8E8E]">LOKHANDE</span>
            </div>
            <p className="text-[#9A9A9A] text-sm font-medium">
              Building with technology. Expressing through creativity.
            </p>
          </div>
          <div className="flex items-center gap-2 border border-white/25 bg-white/[0.03] px-4 py-2 self-start sm:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2F2F2] animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#F2F2F2]">OPEN TO OPPORTUNITIES</span>
          </div>
        </div>

        {/* Middle — nav + social */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12 pb-12 border-b border-[#262626]">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4] mb-5">NAVIGATION</div>
            <div className="flex flex-col gap-3">
              {NAV.map(link => (
                <a
                  key={link}
                  href={NAV_HREFS[link]}
                  className="text-sm text-[#9A9A9A] hover:text-[#F2F2F2] transition-colors font-medium uppercase tracking-wider"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4] mb-5">SOCIAL PROFILES</div>
            <div className="flex flex-col gap-3">
              {[
                { label: 'GitHub', href: GITHUB_URL },
                { label: 'LinkedIn', href: LINKEDIN_URL },
                { label: 'Instagram', href: INSTAGRAM_URL },
                { label: `Email: ${personal.email}`, href: `mailto:${personal.email}` },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#9A9A9A] hover:text-[#F2F2F2] transition-colors font-medium"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4] mb-5">QUICK INFO</div>
            <div className="space-y-3 text-sm text-[#9A9A9A]">
              <div><span className="text-[#F2F2F2] font-semibold block">MSc Data Science</span>Parul University</div>
              <div><span className="text-[#F2F2F2] font-semibold block">Hackathons</span>10+ participated</div>
              <div><span className="text-[#F2F2F2] font-semibold block">Location</span>India</div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8E8E] font-mono">
          <span>© {year} Vedant Kisan Lokhande · vedantlokhande.in</span>
          <span className="uppercase tracking-widest">ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </footer>
  );
};
