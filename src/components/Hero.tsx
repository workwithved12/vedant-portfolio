import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

export const Hero = () => {
  const { personal, heroStats, heroRolePills } = PORTFOLIO_DATA;

  return (
    <section className="relative pt-28 pb-0 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Top rule with identity tag */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between py-5 border-b border-[#E8E8E8] dark:border-[#1E1E1E]"
        >
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#1A4BFF]">
            {personal.primaryIdentity}
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#9A9A9A] hidden sm:block">
            India · IST UTC+5:30
          </span>
        </motion.div>

        {/* Main Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(4rem,12vw,10rem)] font-black leading-[0.88] tracking-[-0.04em] text-[#0A0A0A] dark:text-white uppercase pt-10 pb-2 select-none"
        >
          VEDANT<br />
          <span className="text-transparent" style={{ WebkitTextStroke: '2px #1A4BFF' }}>LOKHANDE</span>
        </motion.h1>

        {/* Supporting line */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl font-medium text-[#6B6B6B] dark:text-[#9A9A9A] max-w-2xl pt-6 pb-8 leading-snug"
        >
          {personal.supportingLine}<br />
          <span className="text-sm font-normal">{personal.alternativeLine}</span>
        </motion.p>

        {/* Role Pills — sharp rectangles */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="flex flex-wrap gap-2 pb-8"
        >
          {heroRolePills.map(pill => (
            <a
              key={pill.target}
              href="#ecosystem"
              className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#E8E8E8] dark:border-[#1E1E1E] hover:border-[#1A4BFF] dark:hover:border-[#1A4BFF] transition-colors group"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#1A4BFF]">{pill.role}</span>
              <span className="text-xs font-semibold text-[#0A0A0A] dark:text-white">{pill.target}</span>
              <span className="text-[#9A9A9A] group-hover:text-[#1A4BFF] transition-colors text-xs">↗</span>
            </a>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-wrap items-center gap-3 pb-14"
        >
          <a href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A4BFF] text-white text-sm font-bold tracking-wide hover:bg-[#0033CC] transition-colors">
            VIEW WORK →
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#0A0A0A] dark:border-white text-[#0A0A0A] dark:text-white text-sm font-bold tracking-wide hover:bg-[#0A0A0A] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] transition-colors">
            GITHUB ↗
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#1A4BFF] dark:hover:text-[#1A4BFF] transition-colors">
            LinkedIn ↗
          </a>
          <a href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#0A0A0A] dark:hover:text-white transition-colors">
            Contact →
          </a>
        </motion.div>

        {/* Stats Row — 4 columns, ruled grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="grid grid-cols-2 md:grid-cols-4 border-t border-[#E8E8E8] dark:border-[#1E1E1E]"
        >
          {heroStats.map((st, i) => (
            <div
              key={st.label}
              className={`py-8 px-6 ${i < heroStats.length - 1 ? 'border-r border-[#E8E8E8] dark:border-[#1E1E1E]' : ''} ${i >= 2 ? 'border-t border-[#E8E8E8] dark:border-[#1E1E1E] md:border-t-0' : ''}`}
            >
              <div className="text-[2.5rem] font-black leading-none tracking-tight text-[#0A0A0A] dark:text-white mb-2">
                {st.value}
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#1A4BFF] mb-1">{st.label}</div>
              <div className="text-xs text-[#9A9A9A] font-mono">{st.detail}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
