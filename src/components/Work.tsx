"use client";
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_URL } from '../data/portfolioData';

// Only 1 real project — no portrait used here
const PROJECTS = [
  {
    num: '01',
    name: 'GitHub Development Hub',
    category: 'OPEN SOURCE · REPOSITORY',
    desc: 'A collection of public repositories covering data science notebooks, Python utilities, generative AI experiments, and hackathon MVPs. Each project is documented and open for collaboration and review.',
    contribution: 'Author and maintainer. Includes data science notebooks, Python scripts, AI experiments, and hackathon project codebases built across multiple competitions.',
    stack: ['Python', 'Data Science', 'Generative AI', 'Jupyter', 'GitHub'],
    githubUrl: GITHUB_URL,
    liveUrl: undefined as string | undefined,
    note: 'More projects coming as coursework and hackathon work progresses.',
  },
];

export const Work = () => {
  return (
    <section id="work" className="py-24 md:py-32 px-6 sm:px-12 bg-[#111111] border-t border-[#292929]">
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
            <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— 03 / SELECTED PROJECTS</div>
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
            VIEW ALL ON GITHUB <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group border border-[#292929] hover:border-[#E50920]/30 transition-colors p-8 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Number */}
              <div className="lg:col-span-1">
                <div className="font-['Anton'] text-5xl text-[#E50920]/30 group-hover:text-[#E50920]/70 transition-colors leading-none">
                  {project.num}
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-11">
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-3">{project.category}</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-4 group-hover:text-[#E50920] transition-colors">
                  {project.name}
                </h3>
                <p className="text-[#999999] text-sm leading-relaxed mb-5 max-w-2xl">{project.desc}</p>

                <div className="mb-5">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#999999] mb-2">MY CONTRIBUTION</div>
                  <p className="text-[#999999] text-xs leading-relaxed max-w-2xl">{project.contribution}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map(tech => (
                    <span key={tech} className="text-[10px] font-semibold uppercase tracking-wider border border-[#292929] text-[#999999] px-2.5 py-1.5 hover:border-[#E50920]/40 hover:text-[#F5F5F5] transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50920] border-b border-[#E50920] pb-0.5 hover:gap-3 transition-all"
                  >
                    VIEW ON GITHUB ↗
                  </a>
                  {project.note && (
                    <span className="text-[10px] text-[#999999] italic">{project.note}</span>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
