"use client";
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#080808] flex flex-col pt-16"
    >
      {/* Top meta bar */}
      <div className="relative z-20 flex items-center justify-between px-6 sm:px-12 pt-5 pb-2">
        <div>
          <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#E50920]">DATA SCIENCE STUDENT</div>
          <div className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#999999] mt-0.5">AI & FULL-STACK DEVELOPER</div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50920] animate-pulse" />
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E50920]">AVAILABLE FOR FREELANCE</span>
        </div>
      </div>

      {/* Oversized background "VEDANT" behind portrait */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
      >
        <span
          className="font-['Anton'] text-[28vw] font-black uppercase leading-none text-[#E50920]/12 whitespace-nowrap"
          style={{ letterSpacing: '-0.03em', marginTop: '4rem' }}
        >
          VEDANT
        </span>
      </div>

      {/* Main layout: left text | center portrait | right stats */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 items-center px-6 sm:px-12 py-6 max-w-[1400px] mx-auto w-full">

        {/* LEFT — Typography block */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:pr-14"
        >
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-[#999999] mb-4 italic">Hello, I'm</p>

          <h1
            className="font-['Anton'] uppercase text-[#F5F5F5] leading-[0.88] mb-5"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7.5rem)', letterSpacing: '-0.02em' }}
          >
            VEDANT<br />
            <span className="text-[#E50920]">LOKHANDE</span>
          </h1>

          <div className="w-12 h-0.5 bg-[#E50920] mb-5" />

          <p className="text-[#999999] text-sm sm:text-base leading-relaxed max-w-sm mb-10">
            I explore the intersection of technology, innovation and creativity — building digital experiences, working on real-world challenges and turning ideas into practical solutions.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E50920] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#C0071A] transition-colors"
            >
              EXPLORE MY WORK <ArrowUpRight size={14} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#292929] text-[#F5F5F5] text-xs font-bold uppercase tracking-widest hover:border-[#E50920] hover:text-[#E50920] transition-colors"
            >
              LET'S CONNECT
            </a>
          </div>
        </motion.div>

        {/* CENTER — Portrait (ONLY here, nowhere else) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative flex justify-center items-end py-12 lg:py-0"
        >
          {/* Red glow */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-72 h-96 bg-[#E50920]/12 rounded-full blur-3xl pointer-events-none" />

          {/* Portrait */}
          <div
            className="relative overflow-hidden"
            style={{ width: 'clamp(240px, 28vw, 360px)', aspectRatio: '3/4' }}
          >
            <img
              src="/vedant-new-portrait.jpg"
              alt="Vedant Lokhande"
              className="w-full h-full object-cover object-top"
              loading="eager"
            />
            {/* Bottom fade into page bg */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/10 to-transparent" />
            {/* Red left accent */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#E50920]" />
          </div>
        </motion.div>

        {/* RIGHT — Stats panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="hidden lg:flex flex-col gap-7 pl-14 border-l border-[#292929]"
        >
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-1">Hackathons</div>
            <div className="font-['Anton'] text-5xl text-[#E50920] leading-none">10+</div>
            <div className="text-xs text-[#999999] mt-1 uppercase tracking-wider">Participated In</div>
          </div>

          <div className="w-full h-px bg-[#292929]" />

          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-2">Core Team</div>
            <div className="text-[#F5F5F5] font-bold text-sm">SUNHACK 2025</div>
            <div className="text-[#999999] text-xs mt-0.5">Tech Lead & Core Team</div>
          </div>

          <div className="w-full h-px bg-[#292929]" />

          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-2">Event Leadership</div>
            <div className="text-[#F5F5F5] font-bold text-sm">TechUdaan</div>
            <div className="text-[#999999] text-xs mt-0.5">Event Head · Organising Team</div>
          </div>

          <div className="w-full h-px bg-[#292929]" />

          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-2">Currently Pursuing</div>
            <div className="text-[#F5F5F5] font-bold text-sm">MSc Data Science</div>
            <div className="text-[#999999] text-xs mt-0.5">Parul University</div>
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="relative z-20 border-t border-[#292929] px-6 sm:px-12 py-4 flex items-center justify-between max-w-[1400px] mx-auto w-full">
        <div className="flex gap-8 text-[9px] font-mono uppercase tracking-widest text-[#999999]">
          <span>SELECTED PROJECTS ↓</span>
          <span className="hidden sm:block">SKILLS & EXPERIENCE ↓</span>
        </div>
        <a href="#about" className="border border-[#292929] p-2 text-[#999999] hover:border-[#E50920] hover:text-[#E50920] transition-colors text-sm">↓</a>
      </div>
    </section>
  );
};
