"use client";
import { motion } from 'framer-motion';

const EDUCATION = [
  {
    num: '01',
    degree: 'Bachelor of Computer Applications',
    shortDegree: 'BCA',
    institution: 'Completed',
    status: 'COMPLETED',
    desc: 'Foundation in computer science, programming fundamentals, software development, database management, and web technologies.',
    tags: ['Computer Science', 'Programming', 'Software Development'],
  },
  {
    num: '02',
    degree: 'Master of Science — Data Science',
    shortDegree: 'MSc Data Science',
    institution: 'Parul University',
    status: 'CURRENTLY PURSUING',
    desc: 'Specializing in statistical analysis, machine learning algorithms, data engineering, artificial intelligence, and data-driven decision making. Active participant in university hackathons and technology initiatives.',
    tags: ['Data Science', 'Machine Learning', 'AI/ML', 'Statistics', 'Parul University'],
  },
];

const MILESTONES = [
  { year: 'Early', event: 'Discovered programming & computer science fundamentals' },
  { year: 'BCA', event: 'Completed Bachelor of Computer Applications' },
  { year: '2024', event: 'Enrolled in MSc Data Science at Parul University' },
  { year: '2025', event: 'Joined SUNHACK 2025 as Core Team / Tech Lead' },
  { year: '2025', event: 'Attended Mumbai Tech Week — technology networking summit' },
  { year: '2025', event: 'Event Head at TechUdaan · Active in Team NEST' },
  { year: '2026', event: 'SIH 2026 — Institute-Level Internal Selection Round, Parul University' },
];

export const ProfessionalJourney = () => {
  return (
    <section id="journey" className="py-24 md:py-32 px-6 sm:px-10 bg-[#111111] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— EDUCATION & JOURNEY</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            THE<br />
            <span className="text-[#E50920]">FOUNDATION.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Education cards */}
          <div className="space-y-6">
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-6">DEGREES</div>
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="border border-[#292929] p-7 hover:border-[#E50920]/30 transition-colors group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="font-['Anton'] text-5xl text-[#E50920]/30 group-hover:text-[#E50920]/60 transition-colors leading-none">
                    {edu.num}
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 ${
                    edu.status === 'CURRENTLY PURSUING'
                      ? 'bg-[#E50920]/10 text-[#E50920] border border-[#E50920]/30'
                      : 'bg-[#292929] text-[#999999]'
                  }`}>
                    {edu.status}
                  </span>
                </div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-1">{edu.institution}</div>
                <h3 className="text-xl font-bold text-[#F5F5F5] mb-3">{edu.degree}</h3>
                <p className="text-[#999999] text-sm leading-relaxed mb-4">{edu.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.tags.map(t => (
                    <span key={t} className="text-[10px] font-semibold uppercase tracking-wider border border-[#292929] text-[#999999] px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Milestone timeline */}
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-6">KEY MILESTONES</div>
            <div className="relative pl-4 border-l border-[#292929]">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="relative mb-8 pl-6 group"
                >
                  {/* Dot */}
                  <div className="absolute -left-[21px] top-1 w-4 h-4 border border-[#292929] bg-[#111111] group-hover:border-[#E50920] group-hover:bg-[#E50920] transition-all flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-[#E50920] group-hover:bg-white transition-colors" />
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-1">{m.year}</div>
                  <div className="text-sm text-[#999999] group-hover:text-[#F5F5F5] transition-colors leading-relaxed">{m.event}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
