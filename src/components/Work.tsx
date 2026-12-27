"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_URL } from '../data/portfolioData';
import { SignalDecayPreview } from './SignalDecayPreview';
import { ProjectDetailModal, type ProjectDetail } from './ProjectDetailModal';

interface PortfolioProject extends ProjectDetail {
  contribution: string;
  note?: string;
  hasCustomPreview?: boolean;
}

const PROJECTS: PortfolioProject[] = [
  {
    num: '01',
    featured: true,
    hasCustomPreview: true,
    name: 'SignalDecay',
    tagline: 'Global Socioeconomic Early Warning Intelligence',
    category: 'DATA SCIENCE | ECONOMIC INTELLIGENCE | AI ANALYTICS',
    desc: 'An economic intelligence platform designed to monitor global socioeconomic indicators, detect unusual patterns, analyze emerging risk signals, and provide a unified view of economic developments across countries and regions.',
    contribution:
      'Architected the full-stack FastAPI + Next.js platform, statistical anomaly and changepoint detection pipelines, NetworkX regional relationship graphs, and interactive Recharts dashboards.',
    problemStatement:
      'Socioeconomic signals are fragmented across regional indicators, news streams, and macro datasets, making early detection of structural shifts and emerging risk difficult.',
    solution:
      'SignalDecay unifies global indicator monitoring, statistical anomaly and changepoint detection, network relationship analysis, and economic news intelligence into a single early-warning interface.',
    architectureOverview:
      'Backend built with FastAPI, Pydantic v2, SQLAlchemy 2.0, Alembic, Pandas, NumPy, SciPy, Scikit-learn, Statsmodels, and NetworkX (PostgreSQL in production, SQLite for local development). Frontend built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Recharts, containerized with Docker.',
    features: [
      'Global Risk Index',
      'Economic Indicator Monitoring',
      'Statistical Anomaly Detection',
      'Changepoint Detection',
      'Regional Risk Analysis',
      'Economic News Intelligence',
      'Network Relationship Analysis',
      'Automated Data Ingestion',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'PostgreSQL (Prod) / SQLite (Local)',
      'Docker',
      'Statistical Analytics',
      'Recharts',
    ],
    githubUrl: 'https://github.com/workwithved12/signaldecay',
    liveUrl: 'https://signaldecay.vercel.app',
  },
  {
    num: '02',
    featured: true,
    name: 'BytePulse',
    category: 'FEATURED · TECHNOLOGY INTELLIGENCE',
    desc: 'A technology intelligence platform delivering automated technology updates, real-time AI and developer news tracking, and curated ecosystem insights through a fast, modern interface.',
    contribution:
      'Designed and built the automated tech-news aggregation pipeline, AI-focused signal tracking, and responsive web interface deployed on Vercel.',
    problemStatement:
      'Developers and AI practitioners face information overload across scattered release notes, research updates, and tech news channels.',
    solution:
      'BytePulse automates technology update collection and surfaces structured, high-signal AI and engineering developments in a clean interface.',
    architectureOverview:
      'Python-powered automated aggregation and tracking pipeline paired with a modern responsive web frontend deployed on Vercel.',
    features: [
      'Automated Technology Updates',
      'AI & Developer News Tracking',
      'Curated Ecosystem Insights',
      'Modern Responsive Interface',
    ],
    stack: ['Python', 'AI / News Tracking', 'Automated Updates', 'Tech Intelligence', 'Vercel'],
    githubUrl: 'https://github.com/workwithved12/BytePulse',
    liveUrl: 'https://bytepulse-alpha.vercel.app',
  },
  {
    num: '03',
    featured: false,
    name: 'GitHub Development Hub',
    category: 'OPEN SOURCE · REPOSITORY',
    desc: 'A collection of public repositories covering data science notebooks, Python utilities, generative AI experiments, and hackathon MVPs. Each project is documented and open for collaboration and review.',
    contribution:
      'Author and maintainer. Includes data science notebooks, Python scripts, AI experiments, and hackathon project codebases built across multiple competitions.',
    problemStatement:
      'Experimentation across hackathons and coursework needs a clean, reproducible home for open collaboration.',
    solution:
      'Maintains documented repositories spanning Python utilities, Jupyter notebooks, and rapid AI prototypes.',
    architectureOverview:
      'Modular Python scripts, Jupyter Notebooks, and web prototypes versioned and documented on GitHub.',
    features: [
      'Data Science Notebooks',
      'Python Utilities',
      'Generative AI Experiments',
      'Hackathon MVPs',
    ],
    stack: ['Python', 'Data Science', 'Generative AI', 'Jupyter', 'GitHub'],
    githubUrl: GITHUB_URL,
    note: 'More projects coming as coursework and hackathon work progresses.',
  },
];

export const Work = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <section id="work" className="py-24 md:py-32 px-6 sm:px-12 bg-transparent border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10"
        >
          <div>
            <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">— 03 / SELECTED PROJECTS</div>
            <h2
              className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
            >
              SELECTED<br />
              <span className="text-[#8E8E8E]">PROJECTS</span>
            </h2>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8E8E8E] hover:text-[#F2F2F2] transition-colors whitespace-nowrap"
          >
            VIEW ALL ON GITHUB <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              aria-label={`Inspect ${project.name} details`}
              className={`glass-panel group cursor-pointer rounded-3xl transition-all duration-300 p-7 sm:p-10 ${
                project.featured
                  ? 'border-cyan-400/35 hover:border-cyan-400/60 shadow-[0_16px_48px_rgba(6,182,212,0.12)]'
                  : 'hover:border-white/25'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Number */}
                <div className="lg:col-span-1">
                  <div className="font-['Anton'] text-5xl text-white/25 group-hover:text-white/75 transition-colors leading-none">
                    {project.num}
                  </div>
                </div>

                {/* Content */}
                <div className={project.hasCustomPreview ? 'lg:col-span-6' : 'lg:col-span-11'}>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-300">{project.category}</span>
                    {project.featured && (
                      <span className="font-mono text-[9px] font-bold uppercase tracking-widest bg-white/90 text-[#050816] px-2.5 py-0.5 rounded-full">
                        FEATURED
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#F2F2F2] mb-1.5 group-hover:text-white transition-colors">
                    {project.name}
                  </h3>
                  {project.tagline && (
                    <div className="text-sm font-medium text-cyan-300/90 mb-3">{project.tagline}</div>
                  )}
                  <p className="text-[#CBD5E1] text-sm leading-relaxed mb-5 max-w-2xl">{project.desc}</p>

                  {/* Feature highlights for SignalDecay */}
                  {project.hasCustomPreview && (
                    <div className="grid grid-cols-2 gap-2 mb-5">
                      {project.features.slice(0, 6).map((feat) => (
                        <div
                          key={feat}
                          className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-slate-200"
                        >
                          + {feat}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mb-5">
                    <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] mb-2">MY CONTRIBUTION</div>
                    <p className="text-[#9A9A9A] text-xs leading-relaxed max-w-2xl">{project.contribution}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map(tech => (
                      <span key={tech} className="text-[10px] font-semibold uppercase tracking-wider rounded-full border border-white/15 bg-white/[0.04] text-[#CBD5E1] px-3 py-1 hover:border-cyan-400/50 hover:text-white transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 text-[#050816] text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
                      >
                        LIVE DEMO <ArrowUpRight size={14} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={
                        project.liveUrl
                          ? 'glass-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[#F2F2F2] text-xs font-bold uppercase tracking-widest hover:border-cyan-400/50 hover:bg-white/10 transition-colors'
                          : 'inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F2F2F2] border-b border-[#F2F2F2] pb-0.5 hover:gap-3 transition-all'
                      }
                    >
                      {project.liveUrl ? 'GITHUB REPOSITORY' : 'VIEW ON GITHUB'} <ArrowUpRight size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="font-mono text-[10px] uppercase tracking-widest text-cyan-300 hover:text-white transition-colors ml-auto"
                    >
                      INSPECT DETAILS →
                    </button>
                    {project.note && (
                      <span className="text-[10px] text-[#8E8E8E] italic w-full mt-1">{project.note}</span>
                    )}
                  </div>
                </div>

                {/* Right: Cinematic SignalDecay Preview */}
                {project.hasCustomPreview && (
                  <div className="lg:col-span-5">
                    <SignalDecayPreview />
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
