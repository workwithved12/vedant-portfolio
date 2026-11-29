import { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const EcosystemTimeline = () => {
  const { ecosystemTimeline } = PORTFOLIO_DATA;
  const [activeId, setActiveId] = useState<string>(ecosystemTimeline[0].id);

  return (
    <section
      id="ecosystem"
      className="py-24 md:py-32 px-4 sm:px-8 bg-[#ECECEF] dark:bg-[#0A0B0E]"
    >
      <div className="max-w-[1240px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#0F4CFF] dark:text-[#4D7CFF] mb-3">
            Leadership &amp; Communities
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A] dark:text-white leading-[1.08]">
            Roles, Hackathons &amp; Organising Teams
          </h2>
        </motion.div>

        <div className="rounded-[28px] bg-white/75 dark:bg-white/[0.04] backdrop-blur-2xl border border-white/80 dark:border-white/10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.08)] divide-y divide-black/5 dark:divide-white/10 px-6 sm:px-10">
          {ecosystemTimeline.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onMouseEnter={() => setActiveId(item.id)}
                className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6"
              >
                <div className="md:col-span-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0F4CFF] dark:text-[#4D7CFF] font-semibold">
                    {item.type}
                  </div>
                  <div className="text-xs font-mono text-neutral-500 mt-1">
                    {item.year || 'Ongoing'}
                  </div>
                </div>

                <div className="md:col-span-9 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                    {item.entity}
                  </div>
                  <h3
                    className={`text-2xl font-bold tracking-tight transition-colors ${
                      isActive
                        ? 'text-[#0F4CFF] dark:text-[#4D7CFF]'
                        : 'text-[#0A0A0A] dark:text-white'
                    }`}
                  >
                    {item.role}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
                    {item.summary}
                  </p>

                  {item.eventContext && (
                    <div className="mt-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/10 p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0F4CFF] dark:text-[#4D7CFF] font-semibold mb-2">
                        {item.eventContext.title} (External Event Statistics)
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-neutral-700 dark:text-neutral-300">
                        {item.eventContext.metrics.map((m, mi) => (
                          <div key={mi} className="font-medium">
                            {m}
                          </div>
                        ))}
                      </div>
                      {item.eventContext.recordNote && (
                        <div className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                          {item.eventContext.recordNote}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
