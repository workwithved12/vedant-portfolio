"use client";
import { motion } from 'framer-motion';

const EXPERIENCE = [
  {
    num: '01',
    entity: 'SUNHACK 2025',
    role: 'Core Team Member · Tech Lead',
    type: 'LEADERSHIP',
    year: '2025',
    desc: 'Contributed as part of the core team in coordinating and supporting a large-scale technology hackathon event at Sandip University. Provided technical guidance, managed coordination tasks, and supported participant teams throughout the event.',
  },
  {
    num: '02',
    entity: 'Team NEST',
    role: 'Core Member',
    type: 'COMMUNITY',
    year: 'Ongoing',
    desc: 'Active core member contributing to team activities, collaborative technology projects, and community-driven initiatives. Engaged in knowledge-sharing and consistent team collaboration.',
  },
  {
    num: '03',
    entity: 'TechUdaan',
    role: 'Event Head · Organising Team',
    type: 'LEADERSHIP',
    year: '2025',
    desc: 'Involved in event coordination, planning and organizing activities as Event Head. Led aspects of participant engagement, logistics management, and ensured smooth execution of the event.',
  },
  {
    num: '04',
    entity: 'Team Dark Arcane',
    role: 'Team Member · Hackathon Competitor',
    type: 'HACKATHON',
    year: 'Active',
    desc: 'Participated in collaborative technology and hackathon activities as a core team member. Built rapid prototypes and MVPs for competition challenges.',
  },
  {
    num: '05',
    entity: 'Hackathon Ecosystem',
    role: 'Competitor · Participant',
    type: 'HACKATHON',
    year: '2024–2026',
    desc: 'Competed consistently in 10+ hackathons across data science, AI, and web development domains. Developed strong rapid-prototyping, problem-scoping, and team-collaboration skills.',
  },
];

export const LeadershipCommunity = () => {
  return (
    <section id="leadership" className="py-24 md:py-32 px-6 sm:px-10 bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— 04 / EXPERIENCE & LEADERSHIP</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            BUILDING BEYOND<br />
            <span className="text-[#E50920]">THE SCREEN.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-0 divide-y divide-[#292929]">
          {EXPERIENCE.map((item, i) => (
            <motion.div
              key={item.entity}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-6 py-10 hover:bg-[#111111]/50 transition-colors px-4 -mx-4"
            >
              <div className="md:col-span-1">
                <div className="font-['Anton'] text-3xl text-[#E50920]/40 group-hover:text-[#E50920] transition-colors leading-none">
                  {item.num}
                </div>
              </div>
              <div className="md:col-span-2">
                <span className="font-mono text-[9px] uppercase tracking-widest border border-[#E50920]/30 text-[#E50920] px-2 py-1">
                  {item.type}
                </span>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mt-2">{item.year}</div>
              </div>
              <div className="md:col-span-9">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#999999] mb-1">{item.entity}</div>
                <h3 className="text-xl font-bold text-[#F5F5F5] mb-3 group-hover:text-[#E50920] transition-colors">
                  {item.role}
                </h3>
                <p className="text-[#999999] text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
