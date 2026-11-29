"use client";
import { motion } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    label: 'PROGRAMMING & DEVELOPMENT',
    skills: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    label: 'DATA & ANALYTICS',
    skills: ['Data Science', 'Data Analysis', 'Power BI', 'Data Visualization', 'Pandas', 'NumPy', 'Matplotlib', 'Statistics'],
  },
  {
    label: 'AI & EMERGING TECHNOLOGY',
    skills: ['Machine Learning', 'Generative AI', 'AI Tools', 'Scikit-learn', 'Prompt Engineering', 'AI-powered Applications'],
  },
  {
    label: 'DEVELOPMENT & FRAMEWORKS',
    skills: ['React', 'Tailwind CSS', 'REST APIs', 'Responsive Design', 'Vite', 'Framer Motion'],
  },
  {
    label: 'TOOLS & PLATFORMS',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'Google Colab', 'VS Code'],
  },
  {
    label: 'PROFESSIONAL SKILLS',
    skills: ['Team Collaboration', 'Leadership', 'Event Management', 'Problem Solving', 'Communication'],
  },
];

export const TechnicalSkills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 sm:px-10 bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— TECHNICAL SKILLS</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            TOOLS I<br />
            <span className="text-[#E50920]">BUILD WITH.</span>
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 divide-y divide-[#292929] md:divide-y-0 border border-[#292929]">
          {SKILL_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="p-7 border-b border-r border-[#292929] hover:bg-[#111111] transition-colors group"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-[#E50920] font-['Anton'] text-2xl leading-none">{String(i + 1).padStart(2, '0')}</span>
                <div className="w-6 h-px bg-[#E50920]" />
              </div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-5">{cat.label}</div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(s => (
                  <span
                    key={s}
                    className="text-[11px] font-semibold uppercase tracking-wider border border-[#292929] text-[#999999] group-hover:border-[#E50920]/30 group-hover:text-[#F5F5F5] px-2.5 py-1.5 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Learning note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 border-l-2 border-[#E50920] pl-6"
        >
          <p className="text-[#999999] text-sm leading-relaxed">
            <span className="text-[#F5F5F5] font-semibold">Always learning.</span>{' '}
            Continuously expanding skills through online courses, hackathon challenges, and hands-on projects. Latest focus: Generative AI, Power BI, and advanced Python for data science.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
