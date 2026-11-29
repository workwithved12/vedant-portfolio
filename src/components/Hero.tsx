import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const HERO_GALLERY_PREVIEWS = [
  {
    id: 'portrait',
    title: 'Vedant Lokhande',
    tag: 'Portrait · 2026',
    url: '/vedant-lokhande-og.jpg',
  },
  {
    id: 'sih',
    title: 'SIH 2026 Sprint',
    tag: 'Parul University',
    url: '/achievements/sih-2026-team.jpg',
  },
  {
    id: 'mtw',
    title: 'Mumbai Tech Week',
    tag: 'Tech Summit',
    url: '/achievements/mumbai-tech-week-1.jpg',
  },
  {
    id: 'stage',
    title: 'Gemini Stage Talk',
    tag: 'Presentation',
    url: '/achievements/speaking-stage-1.jpg',
  },
  {
    id: 'recognition',
    title: 'Stage Recognition',
    tag: 'Community',
    url: '/achievements/speaking-recognition.jpg',
  },
];

export const Hero = () => {
  const { personal } = PORTFOLIO_DATA;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePreview = HERO_GALLERY_PREVIEWS[selectedIndex];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#E7E7EB] via-[#F2F2F5] to-[#DCDCE2] dark:from-[#0C0D11] dark:via-[#14151C] dark:to-[#0A0B0E] flex items-center justify-center pt-24 pb-16 px-4 sm:px-8"
    >
      {/* Top-right subtle signature */}
      <div className="absolute top-20 right-8 hidden xl:block text-xs font-mono tracking-widest text-neutral-500 dark:text-neutral-400">
        vedantlokhande.in
      </div>

      {/* Full-Screen Dominant Background Portrait Behind the Glass Panel */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <motion.img
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          src="/vedant-lokhande-og.jpg"
          alt="Vedant Kisan Lokhande portrait"
          className="h-[104vh] max-h-[1050px] w-auto max-w-none object-cover object-top select-none opacity-90 dark:opacity-55 drop-shadow-[0_30px_60px_rgba(0,0,0,0.22)]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#DCDCE2]/70 via-transparent to-[#E7E7EB]/40 dark:from-[#0A0B0E]/85 dark:via-transparent dark:to-[#0C0D11]/55" />
      </div>

      {/* Central Floating Glassmorphism Panel (Reference Match) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-[1160px] rounded-[30px] bg-white/40 dark:bg-black/45 backdrop-blur-2xl border border-white/65 dark:border-white/15 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.25)] p-6 sm:p-10 md:p-12 overflow-hidden"
      >
        {/* Subtle Glass Specular Top Edge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT SIDE: Typography + CTAs + Interactive Strip */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#0F4CFF] dark:text-[#4D7CFF] font-semibold mb-3">
                HELLO, I&apos;M VEDANT
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0A0A0A] dark:text-white leading-[0.98] mb-3">
                {personal.displayName}
              </h1>

              <p className="text-lg sm:text-xl font-medium text-[#0A0A0A]/80 dark:text-white/85 mb-4">
                Technology <span className="text-[#0F4CFF] dark:text-[#4D7CFF]">×</span> Creativity
              </p>

              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 max-w-md leading-relaxed mb-7">
                {personal.supportingLine} Exploring data science, artificial intelligence, and building through hackathons and communities.
              </p>

              {/* Action Pills */}
              <div className="flex flex-wrap items-center gap-3 mb-9">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-[#0A0A0A] text-xs sm:text-sm font-medium hover:bg-[#0F4CFF] dark:hover:bg-[#0F4CFF] dark:hover:text-white transition-colors shadow-md"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/75 dark:bg-white/10 backdrop-blur-md border border-white/70 dark:border-white/20 text-[#0A0A0A] dark:text-white text-xs sm:text-sm font-medium hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors"
                >
                  <span>Let&apos;s Connect</span>
                </a>
              </div>
            </div>

            {/* Bottom Interactive Photo Strip (Matches Reference) */}
            <div className="inline-flex items-center gap-3 p-2 rounded-2xl bg-black/15 dark:bg-white/10 backdrop-blur-md border border-white/30 dark:border-white/10 self-start">
              <div className="flex items-center gap-1.5">
                {HERO_GALLERY_PREVIEWS.slice(0, 4).map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-10 h-10 rounded-xl overflow-hidden border transition-all ${
                      selectedIndex === idx
                        ? 'border-[#0F4CFF] scale-105'
                        : 'border-white/40 opacity-80 hover:opacity-100'
                    }`}
                    aria-label={`Preview ${item.title}`}
                  >
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
              <a
                href="#journey"
                className="px-3 text-xs font-medium text-[#0A0A0A] dark:text-white hover:text-[#0F4CFF] transition-colors whitespace-nowrap"
              >
                View more →
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: Nested Translucent Visual Card + Vertical Thumbnail Selector */}
          <div className="lg:col-span-6 flex items-center gap-4 justify-end">
            {/* Nested Glass Showcase Card */}
            <div className="relative flex-1 rounded-3xl bg-neutral-900/20 dark:bg-white/5 backdrop-blur-xl border border-white/50 dark:border-white/15 p-3 sm:p-4 shadow-xl">
              <div className="relative aspect-[4/5] sm:aspect-[5/6] w-full overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-900">
                <img
                  src={activePreview.url}
                  alt={activePreview.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                      {activePreview.tag}
                    </div>
                    <div className="text-base sm:text-lg font-semibold">
                      {activePreview.title}
                    </div>
                  </div>
                  <a
                    href="#achievements"
                    className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[11px] font-medium hover:bg-[#0F4CFF] hover:border-[#0F4CFF] transition-colors"
                  >
                    Details ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Vertical Thumbnail Selector Stack (Matches Reference Right Edge) */}
            <div className="hidden sm:flex flex-col gap-2.5">
              {HERO_GALLERY_PREVIEWS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Select ${item.title}`}
                  className={`w-11 h-11 rounded-full overflow-hidden border-2 transition-all ${
                    selectedIndex === idx
                      ? 'border-[#0F4CFF] scale-110 shadow-md'
                      : 'border-white/55 dark:border-white/20 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle Bottom Metadata Strip inside Glass Panel */}
        <div className="mt-8 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-700 dark:text-neutral-300">
          <span>© 2026 Vedant Kisan Lokhande</span>
          <span>MSc Data Science · AI / GenAI Builder · Tech Lead</span>
        </div>
      </motion.div>
    </section>
  );
};
