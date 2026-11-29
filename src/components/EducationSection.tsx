"use client";
import { motion } from 'framer-motion';

// Section 06 — Education (text-only, no photos)
export const EducationSection = () => {
  return (
    <section id="education" className="py-24 md:py-32 px-6 sm:px-12 bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— 06 / EDUCATION</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            THE<br />
            <span className="text-[#E50920]">FOUNDATION.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* BCA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="border border-[#292929] p-8 hover:border-[#E50920]/30 transition-colors group"
          >
            <div className="font-['Anton'] text-5xl text-[#E50920]/25 group-hover:text-[#E50920]/50 transition-colors leading-none mb-6">01</div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-1">Completed</div>
            <h3 className="text-xl font-bold text-[#F5F5F5] mb-1">Bachelor of Computer Applications</h3>
            <div className="text-[#E50920] text-sm font-semibold mb-4">BCA</div>
            <p className="text-[#999999] text-sm leading-relaxed">
              Established a strong foundation in computer science, programming fundamentals, software development methodologies, database management, and web technologies. This degree provided the technical bedrock for further specialisation in data science and AI.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Computer Science', 'Programming', 'Software Development', 'Databases', 'Web Technologies'].map(t => (
                <span key={t} className="text-[10px] border border-[#292929] text-[#999999] px-2.5 py-1 uppercase tracking-wider font-semibold">{t}</span>
              ))}
            </div>
          </motion.div>

          {/* MSc */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="border border-[#E50920]/30 p-8 hover:border-[#E50920]/60 transition-colors group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="font-['Anton'] text-5xl text-[#E50920]/50 group-hover:text-[#E50920] transition-colors leading-none">02</div>
              <span className="text-[9px] font-bold uppercase tracking-widest bg-[#E50920]/10 text-[#E50920] border border-[#E50920]/30 px-2.5 py-1">Currently Pursuing</span>
            </div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-1">Parul University</div>
            <h3 className="text-xl font-bold text-[#F5F5F5] mb-1">Master of Science — Data Science</h3>
            <div className="text-[#E50920] text-sm font-semibold mb-4">MSc Data Science · 2024–Present</div>
            <p className="text-[#999999] text-sm leading-relaxed">
              Deepening expertise in statistical analysis, machine learning algorithms, data engineering, artificial intelligence, and data-driven decision-making. Actively participating in university hackathons, applying theoretical knowledge to real-world problems and competitions.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Data Science', 'Machine Learning', 'AI/ML', 'Statistics', 'Data Engineering'].map(t => (
                <span key={t} className="text-[10px] border border-[#E50920]/20 text-[#E50920] px-2.5 py-1 uppercase tracking-wider font-semibold">{t}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Hackathon journey — text only timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 border border-[#292929] p-8"
        >
          <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-6">HACKATHON JOURNEY — 2024 TO 2026</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { year: '2024', event: 'Entered the hackathon ecosystem — competed in first national hackathon events, building rapid prototypes and MVPs.' },
              { year: '2025', event: 'Joined SUNHACK 2025 as Core Team / Tech Lead. Attended Mumbai Tech Week. Participated in 10+ hackathons across data science, AI and web development domains.' },
              { year: '2026', event: 'Selected for the Institute-Level Internal Selection Round of Smart India Hackathon (SIH) 2026 at Parul University. Continuing active competition participation.' },
            ].map(m => (
              <div key={m.year} className="border-l border-[#292929] pl-5 hover:border-[#E50920] transition-colors">
                <div className="font-['Anton'] text-3xl text-[#E50920] leading-none mb-3">{m.year}</div>
                <p className="text-[#999999] text-sm leading-relaxed">{m.event}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
