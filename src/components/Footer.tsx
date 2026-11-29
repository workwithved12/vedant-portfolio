import {
  PORTFOLIO_DATA,
  GITHUB_URL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
} from '../data/portfolioData';

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#E4E4E8] dark:bg-[#08090C] text-[#0A0A0A] dark:text-white border-t border-black/5 dark:border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10">
          <div>
            <div className="text-xl font-bold tracking-tight uppercase">
              {PORTFOLIO_DATA.personal.displayName}
            </div>
            <div className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
              Technology × Creativity · Data Science, AI &amp; Hackathons
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-medium text-neutral-600 dark:text-neutral-400">
            <a href="#home" className="hover:text-[#0F4CFF] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#0F4CFF] transition-colors">
              About
            </a>
            <a href="#work" className="hover:text-[#0F4CFF] transition-colors">
              Work
            </a>
            <a
              href="#achievements"
              className="hover:text-[#0F4CFF] transition-colors"
            >
              Achievements
            </a>
            <a
              href="#journey"
              className="hover:text-[#0F4CFF] transition-colors"
            >
              Journey
            </a>
            <a
              href="#contact"
              className="hover:text-[#0F4CFF] transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <span>© {year} Vedant Kisan Lokhande · vedantlokhande.in</span>
          <div className="flex gap-5">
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
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F4CFF] transition-colors"
            >
              Instagram ↗
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="hover:text-[#0F4CFF] transition-colors"
            >
              Email ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
