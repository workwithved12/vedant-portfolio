"use client";
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_URL, LOVABLE_PROJECT_URL } from '../data/portfolioData';

const PROJECTS = [
  {
    num: '01',
    name: 'GitHub Development Hub',
    category: 'OPEN SOURCE · REPOSITORY',
    desc: 'Public repositories spanning data science notebooks, Python utilities, generative AI experiments, and hackathon MVPs. Each project documents problem-solving approaches and technical implementations.',
    contribution: 'Author and maintainer of all repositories. Data science notebooks, Python scripts, AI experiments, and hackathon project codebases.',
    stack: ['Python', 'Data Science', 'Generative AI', 'Jupyter', 'GitHub'],
    image: '/achievements/sih-2026-event.jpg',
    githubUrl: GITHUB_URL,
    liveUrl: undefined as string | undefined,
  },
  {
    num: '02',
    name: 'Personal Portfolio Platform',
    category: 'WEB APPLICATION · FRONTEND',
    desc: 'A premium personal portfolio website featuring editorial layouts, smooth animations, glassmorphism design elements, and a fully responsive architecture built from scratch.',
    contribution: 'Complete design and development including component architecture, animation systems, SEO optimization, and deployment pipeline.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    image: '/vedant-new-portrait.jpg',
    githubUrl: GITHUB_URL,
    liveUrl: LOVABLE_PROJECT_URL,
  },
];

export const Work = () => {
  return (
    <section id="work" className="py-24 md:py-32 px-6 sm:px-10 bg-[#111111] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between gap-6 mb-16 pb-6 border-b border-[#292929]"
        >
          <div>
            <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— SELECTED PROJECTS</div>
            <h2
              className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
            >
              SELECTED<br />PROJECTS
            </h2>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#999999] hover:text-[#E50920] transition-colors whitespace-nowrap"
          >
            VIEW ALL PROJECTS <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {/* Projects */}
        <div className="space-y-0 divide-y divide-[#292929]">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-0 py-12"
            >
              {/* Number + category */}
              <div className="lg:col-span-1 mb-6 lg:mb-0">
                <div className="font-['Anton'] text-5xl text-[#E50920]/30 leading-none group-hover:text-[#E50920]/60 transition-colors">
                  {project.num}
                </div>
              </div>

              {/* Image */}
              <div className="lg:col-span-4 aspect-[16/10] overflow-hidden mb-6 lg:mb-0 lg:mr-8 border border-[#292929] group-hover:border-[#E50920]/30 transition-colors">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>

              {/* Content */}
              <div className="lg:col-span-7">
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-3">{project.category}</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-4 group-hover:text-[#E50920] transition-colors">
                  {project.name}
                </h3>
                <p className="text-[#999999] text-sm leading-relaxed mb-4">{project.desc}</p>
                <div className="mb-5">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-2">MY CONTRIBUTION</div>
                  <p className="text-[#999999] text-xs leading-relaxed">{project.contribution}</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map(tech => (
                    <span key={tech} className="text-[10px] font-semibold uppercase tracking-wider border border-[#292929] text-[#999999] px-2.5 py-1">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50920] border-b border-[#E50920] pb-0.5 hover:gap-3 transition-all"
                  >
                    GitHub ↗
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#999999] border-b border-[#292929] pb-0.5 hover:text-[#E50920] hover:border-[#E50920] transition-all"
                    >
                      Live Project ↗
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
