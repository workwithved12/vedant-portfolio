import { motion } from 'framer-motion';

export function AchievementsHeroBand() {
  return (
    <section
      id="achievements"
      className="bg-[#0B0B0D] text-white pt-24 md:pt-32 pb-8"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#3B82F6] mb-4">
            04 · Achievements, Certifications &amp; Experiences
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.06] mb-5">
            Milestones in code, credentials, and live stages.
          </h2>
          <p className="text-base md:text-lg text-neutral-400 leading-relaxed font-normal">
            Verified certificates, national hackathon sprints, and industry tech summits documented through original photography.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
