"use client";
import { motion } from 'framer-motion';

// Section 07 — Technical Skills (text grid only, zero images)
const SKILL_CATEGORIES = [
  {
    num: '01',
    label: 'PROGRAMMING & DEVELOPMENT',
    skills: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    num: '02',
    label: 'DATA SCIENCE & ANALYTICS',
    skills: ['Data Analysis', 'Statistics', 'Data Visualization', 'Pandas', 'NumPy', 'Matplotlib', 'Power BI'],
  },
  {
    num: '03',
    label: 'AI & EMERGING TECHNOLOGY',
    skills: ['Machine Learning', 'Generative AI', 'Scikit-learn', 'Prompt Engineering', 'AI-powered Applications'],
  },
  {
    num: '04',
    label: 'TOOLS & PLATFORMS',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'Google Colab', 'VS Code', 'React', 'Tailwind CSS', 'Vite'],
  },
  {
    num: '05',
    label: 'PROFESSIONAL SKILLS',
    skills: ['Team Collaboration', 'Leadership', 'Event Management', 'Problem Solving', 'Technical Communication'],
  },
];

export const TechnicalSkills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 sm:px-12 bg-transparent border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#262626]"
        >
          <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">— 07 / TECHNICAL SKILLS</div>
          <h2
            className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            TOOLS I<br />
            <span className="text-[#8E8E8E]">BUILD WITH.</span>
          </h2>
        </motion.div>

        <div className="glass-panel rounded-3xl space-y-0 divide-y divide-white/10 overflow-hidden">
          {SKILL_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 px-7 py-7 hover:bg-[#0D0D0D] transition-colors"
            >
              <div className="md:col-span-1">
                <div className="font-['Anton'] text-3xl text-white/25 group-hover:text-white/75 transition-colors leading-none">{cat.num}</div>
              </div>
              <div className="md:col-span-3">
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4]">{cat.label}</div>
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {cat.skills.map(s => (
                  <span
                    key={s}
                    className="text-[11px] font-semibold uppercase tracking-wider border border-[#262626] text-[#9A9A9A] group-hover:border-white/30 group-hover:text-[#F2F2F2] px-3 py-1.5 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 text-[#9A9A9A] text-xs leading-relaxed border-l-2 border-[#F2F2F2] pl-5"
        >
          <span className="text-[#F2F2F2] font-semibold">Always learning.</span>{' '}
          Continuously expanding capabilities through online courses, hackathon participation and hands-on project work.
          Current focus areas: Generative AI applications, Power BI analytics, and advanced Python for data science.
        </motion.p>
      </div>
    </section>
  );
};
