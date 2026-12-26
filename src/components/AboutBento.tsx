"use client";
import { motion } from 'framer-motion';

// About — text-only, no portrait (portrait is ONLY in Hero)
export const AboutBento = () => {
  return (
    <section id="about" className="py-24 md:py-32 px-6 sm:px-12 bg-transparent border-t border-[#262626]">
      <div className="max-w-[1400px] mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">— 02 / ABOUT ME</div>
          <h2
            className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase mb-6"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.02em' }}
          >
            MORE THAN JUST<br />
            <span className="text-[#8E8E8E]">TECHNOLOGY.</span>
          </h2>
          <div className="w-12 h-0.5 bg-[#F2F2F2]" />
        </motion.div>

        {/* Two column: intro paragraph left, details right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#F2F2F2] text-base sm:text-lg leading-relaxed mb-5">
              I'm Vedant Lokhande, a BCA graduate currently pursuing my MSc in Data Science at Parul University.
            </p>
            <p className="text-[#9A9A9A] text-base leading-relaxed mb-5">
              My academic and practical focus lies at the intersection of data, artificial intelligence, and software development. I'm driven by the belief that technology becomes truly meaningful when it solves real problems and creates genuine impact.
            </p>
            <p className="text-[#9A9A9A] text-base leading-relaxed mb-8">
              Beyond academics, I actively participate in hackathons, contribute to community-driven technology initiatives, organize events, and explore emerging fields like generative AI and data-driven decision-making.
            </p>

            <div className="flex items-center gap-2 border-l-2 border-[#F2F2F2] pl-5">
              <p className="text-[#9A9A9A] text-sm italic leading-relaxed">
                "I believe the best solutions come from combining technical rigour with creative thinking and consistent collaboration."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass-panel rounded-2xl divide-y divide-white/10 overflow-hidden">
              {[
                { label: 'Full Name', value: 'Vedant Kisan Lokhande' },
                { label: 'Education', value: 'BCA (Completed)' },
                { label: 'Currently Pursuing', value: 'MSc Data Science — Parul University' },
                { label: 'Focus Areas', value: 'Data Science · AI/ML · Full-Stack Development' },
                { label: 'Interests', value: 'Hackathons · Tech Events · Leadership · Content Creation' },
                { label: 'Location', value: 'India · Open to Remote Collaboration' },
                { label: 'Email', value: 'workwithved12@gmail.com' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-6 px-5 py-4 hover:bg-[#141414] transition-colors">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] min-w-[130px] pt-0.5">{item.label}</div>
                  <div className="text-[#F2F2F2] text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 mt-6 text-xs font-bold uppercase tracking-widest text-[#F2F2F2] border-b border-[#F2F2F2] pb-0.5 hover:gap-3 transition-all"
            >
              GET IN TOUCH →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
