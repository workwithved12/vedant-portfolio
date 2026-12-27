"use client";
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Layers, Cpu, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';

export interface ProjectDetail {
  num: string;
  featured?: boolean;
  name: string;
  tagline?: string;
  category: string;
  desc: string;
  problemStatement: string;
  solution: string;
  architectureOverview: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

interface ProjectDetailModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export const ProjectDetailModal = ({ project, onClose }: ProjectDetailModalProps) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050816]/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:p-10 text-[#F2F2F2]"
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                    {project.num} · {project.category}
                  </span>
                  {project.featured && (
                    <span className="font-mono text-[9px] font-bold uppercase tracking-widest bg-white/90 text-[#050816] px-2 py-0.5 rounded-full">
                      FEATURED
                    </span>
                  )}
                </div>
                <h3 id="project-modal-title" className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                  {project.name}
                </h3>
                {project.tagline && (
                  <p className="text-sm sm:text-base text-cyan-300/90 font-medium mt-1">
                    {project.tagline}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Overview */}
            <div className="mb-7">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-2">
                PROJECT OVERVIEW
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {project.desc}
              </p>
            </div>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-amber-300 mb-2.5">
                  <AlertTriangle size={13} />
                  PROBLEM STATEMENT
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-cyan-300 mb-2.5">
                  <Lightbulb size={13} />
                  SOLUTION
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Architecture Overview */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 mb-7">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-violet-300 mb-2.5">
                <Layers size={13} />
                ARCHITECTURE OVERVIEW
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.architectureOverview}
              </p>
            </div>

            {/* Key Features */}
            <div className="mb-7">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-3">
                KEY FEATURES
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs text-slate-200"
                  >
                    <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-3">
                <Cpu size={13} />
                TECHNOLOGY STACK
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-semibold uppercase tracking-wider rounded-full border border-white/15 bg-white/[0.05] text-slate-200 px-3 py-1.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/10">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 text-[#050816] text-xs font-bold uppercase tracking-widest hover:bg-white shadow-[0_8px_28px_rgba(6,182,212,0.28)] transition-all"
                >
                  LIVE DEMO <ArrowUpRight size={14} />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-xs font-bold uppercase tracking-widest hover:border-cyan-400/50 hover:bg-white/10 transition-all"
              >
                GITHUB REPOSITORY <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
