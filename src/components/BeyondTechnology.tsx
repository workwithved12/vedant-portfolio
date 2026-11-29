"use client";
import { motion } from 'framer-motion';
import { INSTAGRAM_URL } from '../data/portfolioData';

export const BeyondTechnology = () => {
  return (
    <section id="beyond" className="py-24 md:py-32 px-6 sm:px-10 bg-[#111111] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— CREATIVE SIDE</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            TECHNOLOGY MEETS<br />
            <span className="text-[#E50920]">CREATIVITY.</span>
          </h2>
          <p className="text-[#999999] text-base mt-4 max-w-xl leading-relaxed">
            Technology is at the core, but creativity, style, and personal expression are equally important parts of my identity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">

          {/* Portrait — large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative overflow-hidden min-h-[400px] border border-[#292929] group hover:border-[#E50920]/30 transition-colors"
          >
            <img
              src="/vedant-new-portrait.jpg"
              alt="Vedant Lokhande — Personal Style"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#E50920]" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-1">PERSONAL STYLE</div>
              <div className="text-[#F5F5F5] font-bold text-lg">Vedant Lokhande · 2026</div>
            </div>
          </motion.div>

          {/* Info cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: '👔',
                title: 'FASHION & LIFESTYLE',
                desc: 'A keen interest in fashion and personal style. Believes that how you present yourself reflects your attention to detail — a quality that translates directly into creative and technical work.',
              },
              {
                icon: '📱',
                title: 'DIGITAL CONTENT CREATION',
                desc: 'Exploring digital storytelling through Instagram reels, photography, and visual content. Building a personal brand that merges technology, creativity, and authentic self-expression.',
              },
              {
                icon: '📸',
                title: 'PHOTOGRAPHY & VISUALS',
                desc: 'An appreciation for visual storytelling through photography — capturing moments from technology events, travel, and everyday life with a creative eye for composition and lighting.',
              },
              {
                icon: '✨',
                title: 'PERSONAL BRANDING',
                desc: 'Developing a consistent personal brand across digital platforms. Combining technical depth with creative expression to build an authentic online presence.',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="border border-[#292929] p-6 hover:border-[#E50920]/30 transition-colors group"
              >
                <div className="text-2xl mb-4">{card.icon}</div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-3">{card.title}</div>
                <p className="text-[#999999] text-xs leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 border border-[#E50920]/30 p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-2">OFFICIAL INSTAGRAM</div>
            <div className="text-[#F5F5F5] font-bold text-lg">@itx_.vedant</div>
            <div className="text-[#999999] text-xs mt-1">Fashion, lifestyle, tech content and personal moments.</div>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#E50920] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#C0071A] transition-colors whitespace-nowrap"
          >
            FOLLOW ON INSTAGRAM ↗
          </a>
        </motion.div>
      </div>
    </section>
  );
};
