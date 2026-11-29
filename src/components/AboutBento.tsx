import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const IDENTITY_ROLES = [
  'Data Science Student',
  'AI / ML Enthusiast',
  'GenAI Explorer',
  'Full-Stack Developer',
  'Hackathon Participant',
  'Technology Community Builder',
];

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
      className="py-24 md:py-32 px-4 sm:px-8 bg-[#F4F4F6] dark:bg-[#0D0E12]"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#0F4CFF] dark:text-[#4D7CFF] mb-3">
            About Me
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A] dark:text-white leading-[1.08]">
            {personal.fullName}
          </h2>
        </motion.div>

        {/* Glassmorphism Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-[28px] bg-white/75 dark:bg-white/[0.04] backdrop-blur-2xl border border-white/80 dark:border-white/10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.08)] p-8 sm:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Narrative & Identity */}
            <div className="lg:col-span-7 space-y-8">
              <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                I&apos;m <strong className="text-[#0A0A0A] dark:text-white">Vedant Lokhande</strong> — an MSc Data Science student and builder focused on turning data, machine learning, and generative AI into practical software. Across hackathons and student communities, I enjoy collaborating with ambitious teams to move ideas from early concepts to working prototypes.
              </p>

              {/* Identity Pillars */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
                  Focus &amp; Identity
                </p>
                <div className="flex flex-wrap gap-2">
                  {IDENTITY_ROLES.map((role) => (
                    <span
                      key={role}
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-neutral-900/5 dark:bg-white/10 text-[#0A0A0A] dark:text-white border border-black/5 dark:border-white/10"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="pt-4 border-t border-black/5 dark:border-white/10 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                  Education
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {education.map((edu) => (
                    <div key={edu.degree} className="space-y-1.5">
                      <div className="text-sm font-semibold text-[#0A0A0A] dark:text-white">
                        {edu.degree}
                      </div>
                      <div className="text-xs font-medium text-[#0F4CFF] dark:text-[#4D7CFF]">
                        {edu.institution} · {edu.status}
                      </div>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Portrait Crop + Availability + Live IST */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-200 dark:bg-neutral-900">
                <img
                  src="/vedant-lokhande-og.jpg"
                  alt="Vedant Lokhande"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="rounded-2xl bg-neutral-900 text-white p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 mb-1">
                    India · {personal.timezone}
                  </div>
                  <div className="text-2xl font-semibold font-mono">
                    {currentTime || '—'}
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4D7CFF]">
                    <span className="w-2 h-2 rounded-full bg-[#4D7CFF] animate-pulse" />
                    Open to Collabs
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Toolkit Filter */}
          <div className="mt-10 pt-8 border-t border-black/5 dark:border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                Technical Toolkit
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      activeCategory === cat
                        ? 'bg-[#0F4CFF] text-white'
                        : 'bg-black/5 dark:bg-white/5 text-neutral-600 dark:text-neutral-300 hover:text-[#0A0A0A] dark:hover:text-white'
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
                  className="px-3.5 py-1.5 rounded-full text-xs bg-white/80 dark:bg-white/5 border border-black/5 dark:border-white/10 text-neutral-800 dark:text-neutral-200"
                >
                  {skill.name}
                  <span className="text-neutral-400 ml-1.5">· {skill.level}</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
