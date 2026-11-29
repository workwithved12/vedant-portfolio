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
      className="bg-white dark:bg-[#0A0A0A] border-b border-[#E8E8E8] dark:border-[#1E1E1E] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Swiss Section Header */}
        <div className="flex items-baseline justify-between gap-6 py-12 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
          <div className="flex items-baseline gap-6">
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
              04
            </span>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-[#0A0A0A] dark:text-white uppercase leading-none">
              Achievements
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A9A9A] hidden sm:block">
            Scroll or Drag Wheel ↓
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end py-10"
        >
          <div className="md:col-span-7">
            <div className="text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-[0.9] tracking-tight text-[#0A0A0A] dark:text-white uppercase">
              PROOF OF <span className="text-[#0F4CFF]">WORK</span>
            </div>
          </div>
          <div className="md:col-span-5">
            <p className="text-xs md:text-sm text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed">
              Scroll inside the wheel or click any index item on the right to rotate through official certificates, hackathon sprints, and stage presentations.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Interactive 3D Scroll WorksWheel */}
      <div className="w-full h-[500px] md:h-[600px] border-t border-[#E8E8E8] dark:border-[#1E1E1E]">
        <WorksWheel items={WHEEL_ITEMS} label="Proof '26" action="Inspect" />
      </div>
    </section>
  );
}
