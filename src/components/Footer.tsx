import { PORTFOLIO_DATA, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-white/10 gap-6">
          <div>
            <div className="font-black text-2xl tracking-tight uppercase mb-1">
              {PORTFOLIO_DATA.personal.displayName}
            </div>
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/50">
              {PORTFOLIO_DATA.personal.primaryIdentity}
            </div>
          </div>
          <div className="flex flex-wrap gap-6">
            {[
              { label: 'About', href: '#about' },
              { label: 'Work', href: '#work' },
              { label: 'Achievements', href: '#achievements' },
              { label: 'Leadership', href: '#ecosystem' },
              { label: 'Contact', href: '#contact' },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-xs font-mono uppercase tracking-wider text-white/60 hover:text-[#4D7CFF] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 gap-4">
          <div className="font-mono text-xs text-white/45">
            © {year} Vedant Kisan Lokhande · vedantlokhande.in
          </div>
          <div className="flex gap-5">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-white/60 hover:text-[#4D7CFF] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-white/60 hover:text-[#4D7CFF] transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="text-xs font-mono text-white/60 hover:text-[#4D7CFF] transition-colors"
            >
              Email ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
