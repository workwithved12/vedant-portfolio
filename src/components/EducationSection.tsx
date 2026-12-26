"use client";
import { motion } from 'framer-motion';

// Section 06 — Education (text-only, no photos)
export const EducationSection = () => {
  return (
    <section id="education" className="py-24 md:py-32 px-6 sm:px-12 bg-transparent border-t border-[#262626]">
      <div className="max-w-[1400px] mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#262626]"
        >
          <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">— 06 / EDUCATION</div>
          <h2
            className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            THE<br />
            <span className="text-[#8E8E8E]">FOUNDATION.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* BCA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="glass-panel rounded-2xl p-8 hover:border-white/30 transition-all group"
          >
            <div className="font-['Anton'] text-5xl text-white/20 group-hover:text-white/50 transition-colors leading-none mb-6">01</div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] mb-1">Completed</div>
            <h3 className="text-xl font-bold text-[#F2F2F2] mb-1">Bachelor of Computer Applications</h3>
            <div className="text-[#D4D4D4] text-sm font-semibold mb-4">BCA</div>
            <p className="text-[#9A9A9A] text-sm leading-relaxed">
              Established a strong foundation in computer science, programming fundamentals, software development methodologies, database management, and web technologies. This degree provided the technical bedrock for further specialisation in data science and AI.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Computer Science', 'Programming', 'Software Development', 'Databases', 'Web Technologies'].map(t => (
                <span key={t} className="text-[10px] border border-[#262626] text-[#9A9A9A] px-2.5 py-1 uppercase tracking-wider font-semibold">{t}</span>
              ))}
            </div>
          </motion.div>

          {/* MSc */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="glass-panel rounded-2xl p-8 border-cyan-400/30 hover:border-cyan-400/60 transition-all group"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="font-['Anton'] text-5xl text-white/45 group-hover:text-[#F2F2F2] transition-colors leading-none">02</div>
              <span className="text-[9px] font-bold uppercase tracking-widest bg-white/10 text-[#F2F2F2] border border-white/25 px-2.5 py-1">Currently Pursuing</span>
            </div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] mb-1">Parul University</div>
            <h3 className="text-xl font-bold text-[#F2F2F2] mb-1">Master of Science — Data Science</h3>
            <div className="text-[#D4D4D4] text-sm font-semibold mb-4">MSc Data Science · 2024–Present</div>
            <p className="text-[#9A9A9A] text-sm leading-relaxed">
              Deepening expertise in statistical analysis, machine learning algorithms, data engineering, artificial intelligence, and data-driven decision-making. Actively participating in university hackathons, applying theoretical knowledge to real-world problems and competitions.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Data Science', 'Machine Learning', 'AI/ML', 'Statistics', 'Data Engineering'].map(t => (
                <span key={t} className="text-[10px] border border-white/20 text-[#F2F2F2] px-2.5 py-1 uppercase tracking-wider font-semibold">{t}</span>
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
          className="mt-12 border border-[#262626] p-8"
        >
          <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4] mb-6">HACKATHON JOURNEY — 2024 TO 2026</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { year: '2024', event: 'Entered the hackathon ecosystem — competed in first national hackathon events, building rapid prototypes and MVPs.' },
              { year: '2025', event: 'Joined SUNHACK 2025 as Core Team / Tech Lead. Attended Mumbai Tech Week. Participated in 10+ hackathons across data science, AI and web development domains.' },
              { year: '2026', event: 'Selected for the Institute-Level Internal Selection Round of Smart India Hackathon (SIH) 2026 at Parul University. Continuing active competition participation.' },
            ].map(m => (
              <div key={m.year} className="border-l border-[#262626] pl-5 hover:border-[#F2F2F2] transition-colors">
                <div className="font-['Anton'] text-3xl text-[#F2F2F2] leading-none mb-3">{m.year}</div>
                <p className="text-[#9A9A9A] text-sm leading-relaxed">{m.event}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
