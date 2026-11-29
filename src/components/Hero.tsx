import { motion } from 'framer-motion';
import { PORTFOLIO_DATA, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

export const Hero = () => {
  const { personal, heroStats, heroRolePills } = PORTFOLIO_DATA;

  return (
    <section className="relative pt-20 pb-0 bg-white dark:bg-[#0A0A0A] border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Swiss Top Grid Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between py-4 border-b border-[#E8E8E8] dark:border-[#1E1E1E] gap-2"
        >
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
            01 · {personal.primaryIdentity}
          </span>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#9A9A9A]">
            {personal.location} · {personal.timezone}
          </span>
        </motion.div>

        {/* Main Swiss Asymmetric Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E8E8E8] dark:divide-[#1E1E1E]">
          {/* Left 8 Cols: Monumental Swiss Typography + Roles + CTAs */}
          <div className="lg:col-span-8 py-10 md:py-14 pr-0 lg:pr-12 flex flex-col justify-between">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="text-[clamp(3.6rem,9.5vw,8.5rem)] font-black leading-[0.88] tracking-[-0.04em] text-[#0A0A0A] dark:text-white uppercase select-none mb-8"
              >
                VEDANT
                <br />
                <span className="text-[#0F4CFF]">LOKHANDE</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="text-lg md:text-2xl font-medium text-[#0A0A0A] dark:text-white max-w-2xl leading-snug mb-3"
              >
                {personal.supportingLine}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="text-sm text-[#6B6B6B] dark:text-[#9A9A9A] max-w-xl mb-8 leading-relaxed"
              >
                {personal.alternativeLine}
              </motion.p>
            </div>

            <div>
              {/* Swiss Role Matrix */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="flex flex-wrap gap-2 mb-8"
              >
                {heroRolePills.map((pill) => (
                  <a
                    key={pill.target}
                    href="#ecosystem"
                    className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#E8E8E8] dark:border-[#1E1E1E] hover:border-[#0F4CFF] dark:hover:border-[#0F4CFF] transition-colors group"
                  >
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4CFF] font-bold">
                      {pill.role}
                    </span>
                    <span className="text-xs font-semibold text-[#0A0A0A] dark:text-white">
                      {pill.target}
                    </span>
                    <span className="text-[#9A9A9A] group-hover:text-[#0F4CFF] text-xs">
                      ↗
                    </span>
                  </a>
                ))}
              </motion.div>

              {/* Sharp Blue Swiss CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.32 }}
                className="flex flex-wrap items-center gap-3"
              >
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0F4CFF] text-white font-mono text-xs font-bold tracking-[0.18em] uppercase hover:bg-[#0033CC] transition-colors"
                >
                  View Work →
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#0A0A0A] dark:border-white text-[#0A0A0A] dark:text-white font-mono text-xs font-bold tracking-[0.18em] uppercase hover:bg-[#0A0A0A] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#0F4CFF] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#6B6B6B] dark:text-[#9A9A9A] hover:text-[#0A0A0A] dark:hover:text-white transition-colors"
                >
                  Contact →
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right 4 Cols: Swiss Blue Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4 py-10 md:py-14 pl-0 lg:pl-12 flex flex-col justify-between"
          >
            <div className="border border-[#E8E8E8] dark:border-[#1E1E1E] p-3 bg-[#F7F9FF] dark:bg-[#111]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#0F4CFF]">
                <img
                  src="/vedant-lokhande-og.jpg"
                  alt="Vedant Kisan Lokhande — Data Science Student & AI Builder"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-[#0F4CFF] text-white px-3 py-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span>Vedant K. Lokhande</span>
                  <span>MSc Data Science</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E8E8E8] dark:border-[#1E1E1E] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A9A9A]">
              <span>Blue Swiss Grid</span>
              <span className="text-[#0F4CFF] font-bold">v2.0 · 2026</span>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Ruled Swiss Stats Bar (Appears ONLY here) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 border-t border-[#E8E8E8] dark:border-[#1E1E1E]"
        >
          {heroStats.map((st, i) => (
            <div
              key={st.label}
              className={`py-7 px-6 ${
                i < heroStats.length - 1
                  ? 'border-r border-[#E8E8E8] dark:border-[#1E1E1E]'
                  : ''
              } ${
                i >= 2
                  ? 'border-t border-[#E8E8E8] dark:border-[#1E1E1E] md:border-t-0'
                  : ''
              }`}
            >
              <div className="text-3xl md:text-4xl font-black leading-none tracking-tight text-[#0A0A0A] dark:text-white mb-2">
                {st.value}
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#0F4CFF] font-bold mb-1">
                {st.label}
              </div>
              <div className="text-xs text-[#9A9A9A] font-mono">{st.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
