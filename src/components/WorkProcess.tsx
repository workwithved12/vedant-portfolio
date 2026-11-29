"use client";
import { motion } from 'framer-motion';

const STEPS = [
  { num: '01', title: 'DISCOVER', desc: 'Understanding the problem, identifying opportunities and defining goals clearly before writing a single line of code.' },
  { num: '02', title: 'PLAN', desc: 'Defining the approach, structure, technology stack and priorities. Mapping out the solution before building.' },
  { num: '03', title: 'BUILD', desc: 'Developing and implementing the solution with clean, maintainable code and thoughtful architecture.' },
  { num: '04', title: 'TEST', desc: 'Evaluating functionality, debugging edge cases and improving quality to ensure a reliable, robust result.' },
  { num: '05', title: 'IMPROVE', desc: 'Refining the experience, incorporating feedback, learning from results and continuously raising the standard.' },
];

export const WorkProcess = () => {
  return (
    <section id="process" className="py-24 md:py-32 px-6 sm:px-10 bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— WORK PROCESS</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            HOW I<br />
            <span className="text-[#E50920]">WORK.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#292929] border border-[#292929]">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="p-7 hover:bg-[#111111] transition-colors group"
            >
              <div className="font-['Anton'] text-5xl text-[#E50920]/30 group-hover:text-[#E50920] transition-colors leading-none mb-5">
                {step.num}
              </div>
              <div className="w-6 h-0.5 bg-[#E50920] mb-5" />
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#F5F5F5] mb-4">{step.title}</h3>
              <p className="text-[#999999] text-xs leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        >
          <div className="border-l-2 border-[#E50920] pl-8">
            <p className="text-xl sm:text-2xl font-semibold text-[#F5F5F5] leading-relaxed italic mb-4">
              "Good design is not just how it looks, but how it works."
            </p>
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920]">— A GUIDING PRINCIPLE</div>
          </div>
          <div className="border border-[#292929] p-7">
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-4">LET'S CREATE SOMETHING GREAT TOGETHER.</div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E50920] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#C0071A] transition-colors"
            >
              GET IN TOUCH →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
