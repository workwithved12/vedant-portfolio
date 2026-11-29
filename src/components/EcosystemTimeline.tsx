import { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const EcosystemTimeline = () => {
  const { ecosystemTimeline } = PORTFOLIO_DATA;
  const [activeId, setActiveId] = useState<string>(ecosystemTimeline[0].id);

  return (
    <section id="ecosystem" className="bg-[#0A0A0A] text-white border-b border-white/15">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Section Header */}
        <div className="flex items-baseline gap-6 py-14 border-b border-white/15">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#4D7CFF]">05</span>
          <h2 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] tracking-tight text-white uppercase leading-none">
            Leadership &amp; Community
          </h2>
        </div>

        {/* Intro line */}
        <div className="grid grid-cols-1 md:grid-cols-12 py-8 border-b border-white/15">
          <p className="md:col-span-6 text-sm md:text-base text-white/65 leading-relaxed">
            Real responsibilities across flagship hackathons, builder collectives, and university-level technology communities.
          </p>
        </div>

        {/* Timeline Items */}
        <div className="flex flex-col divide-y divide-white/15">
          {ecosystemTimeline.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onMouseEnter={() => setActiveId(item.id)}
                className="grid grid-cols-1 md:grid-cols-12 py-10 gap-6 cursor-default group"
              >
                {/* Left — Number + Type */}
                <div className="md:col-span-2">
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/40 mb-1">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className={`font-mono text-[10px] tracking-[0.2em] uppercase font-bold transition-colors ${isActive ? 'text-[#4D7CFF]' : 'text-white/50'}`}>
                    {item.type}
                  </div>
                  {item.year && (
                    <div className="font-mono text-xs text-white/40 mt-1">{item.year}</div>
                  )}
                </div>

                {/* Middle — Entity + Role + Summary */}
                <div className="md:col-span-7">
                  <div className="font-mono text-xs tracking-widest uppercase text-white/45 mb-1">{item.entity}</div>
                  <h3 className={`text-2xl md:text-3xl font-black tracking-tight mb-4 transition-colors ${isActive ? 'text-[#4D7CFF]' : 'text-white'}`}>
                    {item.role}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed mb-5">{item.summary}</p>

                  {/* Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.highlights.map((hl, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-white/70">
                        <span className="w-1.5 h-1.5 bg-[#0F4CFF] shrink-0" />
                        {hl}
                      </div>
                    ))}
                  </div>

                  {/* Event context box — clearly labelled as event facts, NOT personal claims */}
                  {item.eventContext && (
                    <div className="mt-6 border border-[#0F4CFF]/40 bg-[#0F4CFF]/5 p-5">
                      <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#4D7CFF] font-bold mb-3">
                        ⓘ {item.eventContext.title} — External Event Record
                      </div>
                      <p className="font-mono text-[10px] text-white/50 mb-3">
                        * These are official event-level statistics from Sandip University, reported as external context — not personal claims.
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {item.eventContext.metrics.map((m, mi) => (
                          <div key={mi} className="border border-white/15 p-2 text-center">
                            <span className="font-mono text-[10px] text-white/75">{m}</span>
                          </div>
                        ))}
                      </div>
                      {item.eventContext.recordNote && (
                        <div className="mt-3 font-mono text-[10px] text-[#4D7CFF]">
                          {item.eventContext.recordNote}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Right — Accent line */}
                <div className="md:col-span-3 flex justify-end">
                  <div className={`w-px self-stretch transition-colors ${isActive ? 'bg-[#0F4CFF]' : 'bg-white/15'}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
