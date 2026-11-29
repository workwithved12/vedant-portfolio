"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const GALLERY_IMAGES = [
  { id: 'portrait', url: '/vedant-new-portrait.jpg', label: 'Vedant Lokhande', tag: 'Portrait · 2026' },
  { id: 'mtw1', url: '/achievements/mumbai-tech-week-1.jpg', label: 'Mumbai Tech Week', tag: 'Tech Summit · 2025' },
  { id: 'sih', url: '/achievements/sih-2026-event.jpg', label: 'SIH 2026', tag: 'Hackathon · Parul University' },
];

export const Hero = () => {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#080808] flex flex-col pt-16"
    >
      {/* Top meta bar */}
      <div className="relative z-20 flex items-center justify-between px-6 sm:px-10 pt-4 pb-2">
        <div>
          <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#E50920]">DATA SCIENCE STUDENT</div>
          <div className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#999999] mt-0.5">AI & FULL-STACK DEVELOPER</div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50920] animate-pulse" />
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E50920]">AVAILABLE FOR FREELANCE</span>
        </div>
      </div>

      {/* Oversized background text */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
      >
        <span
          className="font-['Anton'] text-[25vw] font-black uppercase leading-none text-[#E50920]/10 whitespace-nowrap"
          style={{ letterSpacing: '-0.03em' }}
        >
          VEDANT
        </span>
      </div>

      {/* Main grid */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 items-center px-6 sm:px-10 py-6 max-w-[1400px] mx-auto w-full">

        {/* LEFT — Typography */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:pr-12"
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

          <p className="text-[#999999] text-sm sm:text-base leading-relaxed max-w-sm mb-8">
            I explore the intersection of technology, innovation and creativity. I enjoy building digital experiences, working on real-world challenges and turning ideas into practical solutions.
          </p>

          <div className="flex items-center gap-2 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50920] animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#999999]">AVAILABLE WORLDWIDE</span>
          </div>

          {/* CTAs */}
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

        {/* CENTER — Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative flex justify-center items-end py-10 lg:py-0"
        >
          {/* Red glow behind portrait */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-80 bg-[#E50920]/15 rounded-full blur-3xl" />

          {/* Portrait */}
          <div
            className="relative overflow-hidden"
            style={{ width: 'clamp(240px, 28vw, 360px)', aspectRatio: '3/4' }}
          >
            <img
              src={GALLERY_IMAGES[activeImg].url}
              alt="Vedant Lokhande"
              className="w-full h-full object-cover object-top transition-all duration-700"
            />
            {/* Bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-60" />
            {/* Red left border */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#E50920]" />

            {/* Image label */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920]">{GALLERY_IMAGES[activeImg].tag}</div>
            </div>
          </div>

          {/* Thumbnail selector */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2"
               style={{ right: 'calc(50% - clamp(130px, 15vw, 185px) - 56px)' }}>
            {GALLERY_IMAGES.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActiveImg(i)}
                aria-label={img.label}
                className={`w-10 h-10 overflow-hidden border-2 transition-all ${i === activeImg ? 'border-[#E50920] scale-110' : 'border-[#292929] opacity-60 hover:opacity-100'}`}
              >
                <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Stats panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="hidden lg:flex flex-col gap-6 pl-12 border-l border-[#292929]"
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

          <div className="w-full h-px bg-[#292929]" />

          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-2">Turning ideas into</div>
            <p className="text-xs text-[#999999] italic leading-relaxed">
              "powerful digital experiences."
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll band */}
      <div className="relative z-20 border-t border-[#292929] px-6 sm:px-10 py-4 flex items-center justify-between max-w-[1400px] mx-auto w-full">
        <div className="flex gap-8 text-[9px] font-mono uppercase tracking-widest text-[#999999]">
          <span>SELECTED PROJECTS ↓</span>
          <span className="hidden sm:block">EDUCATION &amp; SKILLS ↓</span>
          <span className="hidden md:block">WORK PROCESS ↓</span>
        </div>
        <a href="#about" className="border border-[#292929] p-2 text-[#999999] hover:border-[#E50920] hover:text-[#E50920] transition-colors text-sm">↓</a>
      </div>
    </section>
  );
};
