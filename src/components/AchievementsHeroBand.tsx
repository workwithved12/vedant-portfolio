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
    <section id="achievements" className="border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* Section Header */}
        <div className="flex items-baseline gap-6 py-14 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#1A4BFF]">04</span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-[#0A0A0A] dark:text-white uppercase leading-none">
            Achievements
          </h2>
        </div>

        {/* Swiss Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-14"
        >
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#9A9A9A] mb-6">
            Certifications · Events · Recognition · Leadership
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <div className="text-[clamp(5rem,15vw,12rem)] font-black leading-none tracking-tighter text-[#E8E8E8] dark:text-[#1E1E1E] select-none">
                04
              </div>
            </div>
            <div className="md:col-span-4">
              <p className="text-sm text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed">
                A curated record of real achievements, certifications and professional experiences — documented with proof, presented with precision.
              </p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Cinematic Image Band — full width */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        style={{ containerType: 'size', height: 'clamp(320px, 40vw, 540px)' }}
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
