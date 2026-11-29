import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutBento = () => {
  const { personal, skills, education } = PORTFOLIO_DATA;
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
      className="bg-white dark:bg-[#0A0A0A] border-b border-[#E8E8E8] dark:border-[#1E1E1E]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Swiss Section Header */}
        <div className="flex items-baseline gap-6 py-12 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
            02
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-[#0A0A0A] dark:text-white uppercase leading-none">
            About &amp; Stack
          </h2>
        </div>

        {/* 2-Column Swiss Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E8E8E8] dark:divide-[#1E1E1E]">
          {/* Left: Bio + Education */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 py-12 pr-0 lg:pr-12"
          >
            <p className="text-base md:text-lg leading-relaxed text-[#3A3A3A] dark:text-[#C0C0C0] mb-10 max-w-xl">
              I&apos;m an{' '}
              <strong className="text-[#0A0A0A] dark:text-white">
                MSc Data Science
              </strong>{' '}
              student and technologist who thrives in high-tempo collaborative
              building — from leading technical execution at{' '}
              <strong className="text-[#0A0A0A] dark:text-white">
                SUNHACKS 2025
              </strong>{' '}
              to competing in{' '}
              <strong className="text-[#0A0A0A] dark:text-white">
                10+ hackathons
              </strong>
              . I turn data insights and AI models into working software.
            </p>

            <div className="mb-3 font-mono text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A]">
              Education
            </div>
            <div className="flex flex-col divide-y divide-[#E8E8E8] dark:divide-[#1E1E1E] border-t border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
              {education.map((edu) => (
                <div key={edu.degree} className="py-5 flex gap-4">
                  <div className="w-1 bg-[#0F4CFF] shrink-0" />
                  <div>
                    <div className="font-bold text-sm text-[#0A0A0A] dark:text-white mb-0.5">
                      {edu.degree}
                    </div>
                    <div className="font-mono text-xs text-[#0F4CFF] mb-1">
                      {edu.institution} · {edu.status}
                    </div>
                    <div className="text-xs text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed">
                      {edu.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: IST Clock + Direct Contact + Cobalt Availability */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 py-12 pl-0 lg:pl-12 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-3">
                Local Time — India
              </div>
              <div className="text-[2.75rem] font-black tracking-tight text-[#0A0A0A] dark:text-white leading-none font-mono">
                {currentTime || '—'}
              </div>
              <div className="font-mono text-xs text-[#9A9A9A] mt-2">
                {personal.timezone}
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-3">
                Direct Contact
              </div>
              <div className="flex flex-col gap-1.5">
                <a
                  href={`mailto:${personal.email}`}
                  className="text-sm font-medium text-[#0A0A0A] dark:text-white hover:text-[#0F4CFF] transition-colors"
                >
                  {personal.email}
                </a>
                <span className="text-sm font-mono text-[#6B6B6B] dark:text-[#9A9A9A]">
                  {personal.phone}
                </span>
              </div>
            </div>

            <div className="bg-[#0F4CFF] text-white p-5">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold">
                  Open to Opportunities
                </span>
              </div>
              <p className="text-xs text-white/85">
                Internships, AI hackathons &amp; developer collaborations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Technical Competencies Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="py-10 border-t border-[#E8E8E8] dark:border-[#1E1E1E]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A]">
              Technical Competencies
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-mono tracking-wide border transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#0F4CFF] text-white border-[#0F4CFF]'
                      : 'border-[#E8E8E8] dark:border-[#1E1E1E] text-[#6B6B6B] dark:text-[#9A9A9A] hover:border-[#0F4CFF] hover:text-[#0F4CFF]'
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
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#E8E8E8] dark:border-[#1E1E1E] text-xs font-mono text-[#0A0A0A] dark:text-white hover:border-[#0F4CFF] transition-colors"
              >
                <span className="w-1.5 h-1.5 bg-[#0F4CFF]" />
                {skill.name}
                <span className="text-[#9A9A9A]">· {skill.level}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
