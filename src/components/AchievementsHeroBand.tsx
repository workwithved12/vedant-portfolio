import { motion } from 'framer-motion';
import { WorksWheel, type WorksWheelItem } from './ui/works-wheel';

const WHEEL_ITEMS: WorksWheelItem[] = [
  {
    title: 'SIH 2026 Certificate',
    image: '/achievements/sih-2026-certificate.jpg',
    href: '#achievements-gallery',
  },
  {
    title: 'Microsoft Power BI',
    image: '/achievements/power-bi-certificate.jpg',
    href: '#achievements-gallery',
  },
  {
    title: 'SIH 2026 Team Sprint',
    image: '/achievements/sih-2026-team.jpg',
    href: '#achievements-gallery',
  },
  {
    title: 'Mumbai Tech Week',
    image: '/achievements/mumbai-tech-week-1.jpg',
    href: '#achievements-gallery',
  },
  {
    title: 'Gemini Stage Talk',
    image: '/achievements/speaking-stage-1.jpg',
    href: '#achievements-gallery',
  },
  {
    title: 'Stage Recognition',
    image: '/achievements/speaking-recognition.jpg',
    href: '#achievements-gallery',
  },
  {
    title: 'MTW Job Fair Team',
    image: '/achievements/mumbai-tech-week-team.jpg',
    href: '#achievements-gallery',
  },
  {
    title: 'SIH 2026 Arena',
    image: '/achievements/sih-2026-event.jpg',
    href: '#achievements-gallery',
  },
];

export function AchievementsHeroBand() {
  return (
    <section
      id="achievements"
      className="bg-[#0A0A0A] text-white pt-16 md:pt-24 overflow-hidden border-b border-white/15"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="border-t border-white/20 pt-3 pb-10 flex flex-wrap justify-between items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#4D7CFF]">
            04 · Achievements · Certifications · Events
          </span>
          <span className="font-mono text-xs text-white/50">
            Scroll or Drag Wheel ↓
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pb-8"
        >
          <div className="md:col-span-8">
            <h2 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.88] uppercase tracking-tight text-white">
              PROOF OF <span className="text-[#0F4CFF]">WORK</span>
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs md:text-sm text-white/65 leading-relaxed">
              Scroll inside the wheel or click any index item on the right to rotate through official certificates, hackathon sprints, and stage presentations.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Interactive 3D Scroll WorksWheel */}
      <div className="w-full h-[520px] md:h-[640px] border-t border-white/10">
        <WorksWheel items={WHEEL_ITEMS} label="Proof '26" action="Inspect" />
      </div>
    </section>
  );
}
