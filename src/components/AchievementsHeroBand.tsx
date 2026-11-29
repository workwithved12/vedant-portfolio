import { motion } from 'framer-motion';
import { TiltedGridHero } from './ui/tilted-grid-hero';

const ACHIEVEMENT_IMAGES = [
  { src: '/achievements/sih-2026-certificate.jpg', alt: 'SIH 2026 Certificate of Participation – Vedant Kisan Lokhande' },
  { src: '/achievements/power-bi-certificate.jpg', alt: 'Microsoft Power BI Declaration of Completion – Simplilearn SkillUp' },
  { src: '/achievements/mumbai-tech-week-1.jpg', alt: 'Mumbai Tech Week – team swag photo at the MTW venue' },
  { src: '/achievements/speaking-stage-1.jpg', alt: 'Vedant on stage presenting Gemini AI at a university event' },
  { src: '/achievements/sih-2026-team.jpg', alt: 'SIH 2026 internal hackathon team sprint session' },
  { src: '/achievements/mumbai-tech-week-team.jpg', alt: 'Mumbai Tech Week – large group networking photo' },
  { src: '/achievements/speaking-recognition.jpg', alt: 'Stage recognition and certificate handover ceremony' },
  { src: '/achievements/mumbai-tech-week-2.jpg', alt: 'Mumbai Tech Week – community photo at sponsor wall' },
  { src: '/achievements/sih-2026-event.jpg', alt: 'SIH 2026 hackathon arena at Parul University' },
  { src: '/achievements/speaking-group.jpg', alt: 'Group photo with certificates on stage' },
  { src: '/achievements/mumbai-tech-week-3.jpg', alt: 'Mumbai Tech Week – networking and community moments' },
];

export function AchievementsHeroBand() {
  return (
    <section id="achievements" className="bg-[#0A0A0A] text-white pt-16 md:pt-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="border-t border-white/20 pt-3 pb-10 flex flex-wrap justify-between items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#4D7CFF]">
            04 · Achievements · Certifications · Events
          </span>
          <span className="font-mono text-xs text-white/50">Verified Proof</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pb-12"
        >
          <div className="md:col-span-8">
            <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.88] uppercase tracking-tight text-white">
              PROOF OF <span className="text-[#0F4CFF]">WORK</span>
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs md:text-sm text-white/65 leading-relaxed">
              Official certificates, hackathon sprints, tech summits, and live stage presentations — documented with original photos.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Cinematic Curved Image Band */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ containerType: 'size', height: 'clamp(300px, 38vw, 500px)' }}
        className="w-full"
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
    </section>
  );
}
