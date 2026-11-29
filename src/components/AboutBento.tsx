import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutBento = () => {
  const { skills, education, heroStats } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      setCurrentTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const categories = ['All', ...Object.keys(skills)];
  const allSkills = Object.entries(skills).flatMap(([cat, items]) =>
    items.map((item) => ({ ...item, category: cat }))
  );
  const filtered =
    activeCategory === 'All'
      ? allSkills
      : allSkills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="about"
      className="bg-[#0A0A0A] text-white relative overflow-hidden pt-16 md:pt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        {/* Top timeline rule matching reference "2024 / Project launch" */}
        <div className="border-t border-white/20 pt-3 pb-10 flex flex-wrap justify-between items-center gap-4">
          <span className="font-mono text-xs text-white/80">2025 — 2026</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
            02 · The Concept &amp; Foundation
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 7 cols: "The Concept", Bio, Education, Skills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 pb-8"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-5">
              The Concept
            </h2>
            <p className="text-sm md:text-base text-white/75 leading-relaxed max-w-xl mb-10">
              A strong technical portfolio does not need noise — it starts with clear
              foundations in <strong className="text-white">Data Science</strong>,
              continuous learning in <strong className="text-white">Generative AI</strong>,
              and real execution across <strong className="text-white">hackathons</strong>{' '}
              and collaborative developer communities.
            </p>

            {/* Education */}
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/45 mb-4">
              Academic Background
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="border border-white/15 bg-white/[0.02] p-5"
                >
                  <div className="w-8 h-0.5 bg-[#0F4CFF] mb-3" />
                  <div className="font-bold text-sm text-white mb-1">
                    {edu.degree}
                  </div>
                  <div className="font-mono text-[11px] text-[#4D7CFF] mb-2">
                    {edu.institution} · {edu.status}
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical Competencies */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/45">
                Technical Competencies
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border transition-colors ${
                      activeCategory === cat
                        ? 'bg-[#0F4CFF] text-white border-[#0F4CFF]'
                        : 'border-white/15 text-white/60 hover:text-white hover:border-white/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {filtered.map((skill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/15 text-xs font-mono text-white/85"
                >
                  <span className="w-1.5 h-1.5 bg-[#0F4CFF]" />
                  {skill.name}
                  <span className="text-white/45 text-[10px]">· {skill.level}</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right 5 cols: Elevated Cobalt Blue "Project Scale" Card (Exact Reference Match) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#0F4CFF] text-white p-7 md:p-9 flex flex-col justify-between shadow-2xl">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="text-xl md:text-2xl font-medium leading-tight">
                    Builder
                    <br />
                    Scale
                  </div>
                </div>
                <ArrowRight size={22} className="text-white" />
              </div>

              {/* Ruled rows matching reference's 127 / 560 / 85 card */}
              <div className="divide-y divide-white/25 border-t border-white/25">
                {heroStats.slice(0, 3).map((st) => (
                  <div
                    key={st.label}
                    className="py-4 flex items-baseline justify-between gap-4"
                  >
                    <span className="font-display text-3xl md:text-4xl tracking-tight">
                      {st.value}
                    </span>
                    <div className="text-right">
                      <div className="text-xs font-medium text-white">
                        {st.label}
                      </div>
                      <div className="font-mono text-[10px] text-white/75">
                        {st.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Big Display Footer inside Cobalt Card */}
              <div className="pt-6 mt-2 border-t border-white/25">
                <div className="font-display text-5xl md:text-6xl leading-none tracking-tight uppercase mb-2">
                  AI / GENAI
                </div>
                <div className="flex items-center justify-between font-mono text-[11px] text-white/80 pt-3 border-t border-white/20">
                  <span>IST · {currentTime || '—'}</span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    Open to Collabs
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Giant Cut-off Display Word at Bottom of Black Section (matches reference) */}
      <div
        aria-hidden="true"
        className="font-display text-[clamp(5rem,17vw,13rem)] leading-[0.74] tracking-tight text-white uppercase select-none px-6 md:px-12 mt-10 -mb-3 pointer-events-none max-w-[1440px] mx-auto"
      >
        DATA &amp; AI
      </div>
    </section>
  );
};
