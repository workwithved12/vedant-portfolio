"use client";
import { motion } from 'framer-motion';
import { INSTAGRAM_URL } from '../data/portfolioData';

// Section 08 — Creative Identity (text-only, no photo gallery, one Instagram CTA)
export const CreativeIdentity = () => {
  return (
    <section id="creative" className="py-24 md:py-32 px-6 sm:px-12 bg-transparent border-t border-[#262626]">
      <div className="max-w-[1400px] mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 pb-6 border-b border-[#262626]"
        >
          <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">— 08 / CREATIVE IDENTITY</div>
          <h2
            className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            TECHNOLOGY MEETS<br />
            <span className="text-[#8E8E8E]">CREATIVITY.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#F2F2F2] text-base sm:text-lg leading-relaxed mb-5">
              Technology defines my professional identity, but creativity runs alongside it as an equally important part of who I am.
            </p>
            <p className="text-[#9A9A9A] text-base leading-relaxed mb-5">
              I have a genuine interest in fashion and personal style — the way you present yourself reflects the same care and attention to detail that great technical work demands. This sensibility influences how I approach design, communication, and personal branding.
            </p>
            <p className="text-[#9A9A9A] text-base leading-relaxed mb-8">
              I explore digital content creation through short-form video, photography, and visual storytelling on Instagram. Building a personal brand at the intersection of technology and creativity is an ongoing experiment that I find genuinely rewarding.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#F2F2F2] text-[#0D0D0D] text-xs font-bold uppercase tracking-widest hover:bg-[#D4D4D4] transition-colors"
            >
              @itx_.vedant ON INSTAGRAM ↗
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-2xl space-y-0 divide-y divide-white/10 overflow-hidden"
          >
            {[
              { label: 'FASHION & LIFESTYLE', desc: 'An interest in personal style and how visual presentation connects to attention to detail — a quality that carries over into every technical project.' },
              { label: 'DIGITAL CONTENT', desc: 'Creating short-form video content, reels, and photography. Experimenting with visual storytelling across digital platforms.' },
              { label: 'PHOTOGRAPHY', desc: 'Capturing moments from technology events, travel, and everyday life. An appreciation for composition, lighting and genuine moments.' },
              { label: 'PERSONAL BRANDING', desc: 'Building a consistent, authentic presence that combines technical depth with creative expression — honest, not performative.' },
            ].map((item) => (
              <div key={item.label} className="p-6 hover:bg-[#141414] transition-colors">
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4] mb-2">{item.label}</div>
                <p className="text-[#9A9A9A] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
