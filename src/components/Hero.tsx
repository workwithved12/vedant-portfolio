import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

export const Hero = () => {
  const { personal, heroRolePills } = PORTFOLIO_DATA;

  return (
    <section className="relative overflow-hidden">
      {/* ── TIER 1: Deep Midnight-to-Cobalt Header Banner (Reference Top) ── */}
      <div
        className="pt-28 pb-14 md:pt-36 md:pb-20 px-6 md:px-12 text-white"
        style={{
          background:
            'linear-gradient(135deg, #050914 0%, #071436 52%, #0F4CFF 100%)',
        }}
      >
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono text-xs md:text-sm tracking-[0.22em] uppercase text-white/75 mb-3"
          >
            {personal.primaryIdentity}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.88] tracking-tight uppercase text-white select-none"
          >
            {personal.fullName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 text-base md:text-xl text-white/85 max-w-2xl font-light"
          >
            {personal.supportingLine}
          </motion.p>
        </div>
      </div>

      {/* ── TIER 2: Electric Cobalt Feature Block + Black Editorial Sidebar ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left 8 cols: Cobalt Blue Block with Phone Portrait + Giant "VISION" */}
        <div className="lg:col-span-8 bg-[#0F4CFF] text-white relative overflow-hidden pt-12 md:pt-16 px-6 md:px-12 flex flex-col justify-between min-h-[540px] md:min-h-[620px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
            {/* iPhone-style Portrait Frame featuring Vedant's photo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="md:col-span-6 flex justify-center md:justify-start"
            >
              <div className="relative w-[240px] sm:w-[270px] bg-[#0A0A0A] rounded-[42px] p-2.5 shadow-2xl border-[3px] border-[#1A1A1A]">
                {/* Dynamic Island */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#0A0A0A] rounded-full z-20" />
                <div className="overflow-hidden rounded-[32px] aspect-[3/4] bg-[#111]">
                  <img
                    src="/vedant-lokhande-og.jpg"
                    alt="Vedant Kisan Lokhande — Data Science Student & AI/GenAI Builder"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Metadata Rules inside Blue Block */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="md:col-span-6 flex flex-col gap-10 pt-2 md:pt-8"
            >
              <div className="border-t border-white/30 pt-3 flex justify-between gap-4 text-xs">
                <span className="text-white/90 max-w-[210px] leading-relaxed">
                  {personal.alternativeLine}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/75 shrink-0">
                  MSc Data Science
                </span>
              </div>

              <div className="border-t border-white/30 pt-3 flex justify-between items-center text-xs">
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/75">
                  Core Roles &amp; Collectives
                </span>
                <span className="font-mono text-[11px] text-white">
                  {personal.location} · {personal.timezone}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {heroRolePills.map((pill) => (
                  <a
                    key={pill.target}
                    href="#ecosystem"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white hover:text-[#0F4CFF] border border-white/25 text-white transition-colors text-[11px] font-mono uppercase tracking-wider"
                  >
                    <span className="font-bold">{pill.role}</span>
                    <span className="opacity-75">· {pill.target}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Giant Bleeding White Display Word at Bottom Edge (matches "VISION" in reference) */}
          <div
            aria-hidden="true"
            className="font-display text-[clamp(5.5rem,18vw,13.5rem)] leading-[0.76] tracking-tight text-white uppercase select-none mt-6 -mb-3 pointer-events-none"
          >
            VISION
          </div>
        </div>

        {/* Right 4 cols: Pitch Black Editorial Sidebar */}
        <div className="lg:col-span-4 bg-[#0A0A0A] text-white p-8 md:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
          <div>
            <div className="h-2 w-full bg-[#0F4CFF] mb-8" />
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-white/60">
                01 · Portfolio
              </span>
              <ArrowDown size={20} className="text-white" />
            </div>
            <p className="text-sm text-white/75 leading-relaxed mb-8">
              Exploring data, artificial intelligence and rapid prototyping across hackathons, student communities, and production-grade builds.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="#work"
              className="w-full py-4 px-6 bg-[#0F4CFF] hover:bg-[#0033CC] text-white font-mono text-xs font-bold tracking-[0.18em] uppercase flex items-center justify-between transition-colors"
            >
              <span>View Work</span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 border border-white/25 hover:border-white text-white font-mono text-xs tracking-[0.18em] uppercase flex items-center justify-between transition-colors"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 border border-white/25 hover:border-[#0F4CFF] hover:text-[#4D7CFF] text-white/80 font-mono text-xs tracking-[0.18em] uppercase flex items-center justify-between transition-colors"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
