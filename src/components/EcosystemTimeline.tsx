import { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const EcosystemTimeline = () => {
  const { ecosystemTimeline } = PORTFOLIO_DATA;
  const [activeId, setActiveId] = useState<string>(ecosystemTimeline[0].id);

  return (
    <section
      id="ecosystem"
      className="bg-white dark:bg-[#0A0A0A] border-b border-[#E8E8E8] dark:border-[#1E1E1E]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Swiss Section Header */}
        <div className="flex items-baseline gap-6 py-12 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
            05
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-[#0A0A0A] dark:text-white uppercase leading-none">
            Leadership &amp; Community
          </h2>
        </div>

        {/* Intro line */}
        <div className="grid grid-cols-1 md:grid-cols-12 py-8 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
          <p className="md:col-span-6 text-sm md:text-base text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed">
            Real responsibilities across flagship hackathons, builder collectives, and university-level technology communities.
          </p>
        </div>

        {/* Timeline Rows */}
        <div className="flex flex-col divide-y divide-[#E8E8E8] dark:divide-[#1E1E1E]">
          {ecosystemTimeline.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                onMouseEnter={() => setActiveId(item.id)}
                className="grid grid-cols-1 md:grid-cols-12 py-10 gap-6 cursor-default"
              >
                {/* Left — Number + Type */}
                <div className="md:col-span-2">
                  <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-1">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div
                    className={`font-mono text-[10px] tracking-[0.2em] uppercase font-bold transition-colors ${
                      isActive ? 'text-[#0F4CFF]' : 'text-[#9A9A9A]'
                    }`}
                  >
                    {item.type}
                  </div>
                  {item.year && (
                    <div className="font-mono text-xs text-[#9A9A9A] mt-1">
                      {item.year}
                    </div>
                  )}
                </div>

                {/* Middle — Entity + Role + Summary */}
                <div className="md:col-span-7">
                  <div className="font-mono text-xs tracking-widest uppercase text-[#9A9A9A] mb-1">
                    {item.entity}
                  </div>
                  <h3
                    className={`text-2xl md:text-3xl font-black tracking-tight mb-4 transition-colors ${
                      isActive
                        ? 'text-[#0F4CFF]'
                        : 'text-[#0A0A0A] dark:text-white'
                    }`}
                  >
                    {item.role}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  {/* Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.highlights.map((hl, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-[#6B6B6B] dark:text-[#9A9A9A]"
                      >
                        <span className="w-1.5 h-1.5 bg-[#0F4CFF] shrink-0" />
                        {hl}
                      </div>
                    ))}
                  </div>

                  {/* External Event Context */}
                  {item.eventContext && (
                    <div className="mt-6 border border-[#0F4CFF]/30 bg-[#F7F9FF] dark:bg-[#0F4CFF]/5 p-5">
                      <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold mb-2">
                        ⓘ {item.eventContext.title} — External Event Record
                      </div>
                      <p className="font-mono text-[10px] text-[#6B6B6B] dark:text-[#9A9A9A] mb-3">
                        * Official event-level statistics from Sandip University, reported as external context — not personal claims.
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {item.eventContext.metrics.map((m, mi) => (
                          <div
                            key={mi}
                            className="border border-[#E8E8E8] dark:border-[#1E1E1E] bg-white dark:bg-[#0A0A0A] p-2 text-center"
                          >
                            <span className="font-mono text-[10px] text-[#0A0A0A] dark:text-white">
                              {m}
                            </span>
                          </div>
                        ))}
                      </div>
                      {item.eventContext.recordNote && (
                        <div className="mt-3 font-mono text-[10px] text-[#0F4CFF]">
                          {item.eventContext.recordNote}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Right — Accent line */}
                <div className="md:col-span-3 flex justify-end">
                  <div
                    className={`w-px self-stretch transition-colors ${
                      isActive
                        ? 'bg-[#0F4CFF]'
                        : 'bg-[#E8E8E8] dark:bg-[#1E1E1E]'
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
