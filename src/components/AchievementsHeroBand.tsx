import { motion } from 'framer-motion';
import { TiltedGridHero } from './ui/tilted-grid-hero';

const ACHIEVEMENT_IMAGES = [
  { src: '/achievements/sih-2026-certificate.jpg', alt: 'SIH 2026 Certificate of Participation – Vedant Kisan Lokhande at Parul University' },
  { src: '/achievements/power-bi-certificate.jpg', alt: 'Microsoft Power BI for Beginners – Simplilearn SkillUp Declaration of Completion' },
  { src: '/achievements/mumbai-tech-week-1.jpg', alt: 'Mumbai Tech Week – team swag photo at the MTW venue' },
  { src: '/achievements/speaking-stage-1.jpg', alt: 'Vedant on stage presenting Gemini AI at a university event' },
  { src: '/achievements/sih-2026-team.jpg', alt: 'SIH 2026 internal hackathon – team sprint session at Parul University' },
  { src: '/achievements/mumbai-tech-week-team.jpg', alt: 'Mumbai Tech Week – large group networking photo at the Job Fair wall' },
  { src: '/achievements/speaking-recognition.jpg', alt: 'Stage recognition and certificate handover ceremony' },
  { src: '/achievements/mumbai-tech-week-2.jpg', alt: 'Mumbai Tech Week – community photo at the sponsor wall' },
  { src: '/achievements/sih-2026-event.jpg', alt: 'SIH 2026 hackathon arena at Parul University' },
  { src: '/achievements/speaking-group.jpg', alt: 'Group photo with certificates on stage at university event' },
  { src: '/achievements/mumbai-tech-week-3.jpg', alt: 'Mumbai Tech Week – networking and community moments' },
];

export function AchievementsHeroBand() {
  return (
    <section
      id="achievements"
      className="relative w-full overflow-hidden bg-[#FAF8F5] dark:bg-[#0B0C10] pt-28 pb-0"
    >
      {/* ── Editorial Header ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-mono tracking-[0.3em] uppercase text-amber-500 dark:text-amber-400 mb-5"
        >
          Achievements · Certifications · Experiences
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[clamp(2.8rem,8vw,7rem)] font-black leading-[0.9] tracking-tight text-neutral-900 dark:text-white uppercase"
        >
          VEDANT
          <span className="block text-transparent [-webkit-text-stroke:2px_theme(colors.amber.400)] dark:[-webkit-text-stroke:2px_theme(colors.amber.300)]">
            KISAN
          </span>
          <span className="block">LOKHANDE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-5 text-sm md:text-base font-mono text-neutral-500 dark:text-neutral-400 tracking-widest uppercase"
        >
          Tech Lead · Builder · Community Member
        </motion.p>

        {/* Thin rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 h-px bg-neutral-200 dark:bg-neutral-800 origin-left"
        />
      </div>

      {/* ── Cinematic Image Band ── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="w-full"
        style={{ containerType: 'size', height: 'clamp(340px, 44vw, 580px)' }}
      >
        <TiltedGridHero
          images={ACHIEVEMENT_IMAGES}
          speed={5}
          curve={75}
          tileHeight={28}
          fade={14}
          className="h-full w-full"
        />
      </motion.div>

      {/* Bottom fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#FAF8F5] dark:from-[#0B0C10] to-transparent pointer-events-none" />
    </section>
  );
}
