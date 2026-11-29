"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const SKILLS_QUICK = ['Python', 'Data Science', 'Machine Learning', 'Generative AI', 'React', 'TypeScript', 'Power BI', 'Git', 'SQL', 'Data Visualization'];

export const AboutBento = () => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const update = () => {
      setCurrentTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit', minute: '2-digit', hour12: true,
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="about" className="py-24 md:py-32 px-6 sm:px-10 bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[#E50920] text-xs font-mono uppercase tracking-widest">— ABOUT ME</span>
          </div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.02em' }}
          >
            MORE THAN JUST<br />
            <span className="text-[#E50920]">TECHNOLOGY.</span>
          </h2>
        </motion.div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[4/5]">
              <img
                src="/vedant-new-portrait.jpg"
                alt="Vedant Lokhande — About"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#E50920]" />
            </div>

            {/* Floating info card */}
            <div className="absolute bottom-6 right-0 left-6 mr-6 bg-[#111111] border border-[#292929] p-5">
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-3">LOCATION & TIME</div>
              <div className="text-[#F5F5F5] font-bold text-lg" suppressHydrationWarning>{currentTime} IST</div>
              <div className="text-[#999999] text-xs mt-1">India · Open to Remote</div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-[#999999] text-base sm:text-lg leading-relaxed mb-8">
              I'm Vedant Lokhande, a BCA graduate currently pursuing MSc Data Science at Parul University. My interests include Data Science, Artificial Intelligence, Full-Stack Development, emerging technologies and creative digital experiences.
            </p>
            <p className="text-[#999999] text-base leading-relaxed mb-10">
              Beyond coding, I enjoy participating in hackathons, collaborating with teams, organizing technology events and exploring new ideas. I believe technology becomes meaningful when it solves real problems and creates impact.
            </p>

            {/* Info panel */}
            <div className="border border-[#292929] divide-y divide-[#292929] mb-8">
              {[
                { label: 'Education', value: 'BCA (Completed)' },
                { label: 'Currently Pursuing', value: 'MSc Data Science' },
                { label: 'University', value: 'Parul University' },
                { label: 'Interests', value: 'AI, Data Science, Full-Stack Dev' },
                { label: 'Also Into', value: 'Tech Events, Leadership, Content Creation' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-6 px-5 py-4">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] min-w-[130px]">{item.label}</div>
                  <div className="text-[#F5F5F5] text-sm font-medium">{item.value}</div>
                </div>
              ))}
            </div>

            {/* Skills quick view */}
            <div className="mb-8">
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-4">KEY SKILLS</div>
              <div className="flex flex-wrap gap-2">
                {SKILLS_QUICK.map(s => (
                  <span key={s} className="text-[11px] font-semibold uppercase tracking-wider border border-[#292929] text-[#999999] hover:border-[#E50920] hover:text-[#E50920] px-3 py-1.5 transition-colors">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-b border-[#E50920] pb-0.5 text-sm font-bold uppercase tracking-widest text-[#E50920] hover:gap-4 transition-all"
            >
              GET IN TOUCH →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
