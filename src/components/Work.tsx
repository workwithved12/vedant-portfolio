import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_URL, LOVABLE_PROJECT_URL } from '../data/portfolioData';

const REAL_PROJECTS = [
  {
    name: 'GitHub Development Hub',
    description:
      'Public repositories spanning data science notebooks, Python tooling, generative AI experiments, and rapid hackathon MVPs.',
    stack: ['Python', 'Data Science', 'Generative AI', 'Hackathons'],
    image: '/achievements/sih-2026-team.jpg',
    githubUrl: GITHUB_URL,
    liveUrl: undefined,
  },
  {
    name: 'Personal Portfolio Platform',
    description:
      'Interactive portfolio architecture built with modern web technologies, editorial photography layouts, and responsive design.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    image: '/vedant-lokhande-og.jpg',
    githubUrl: GITHUB_URL,
    liveUrl: LOVABLE_PROJECT_URL,
  },
];

export const Work = () => {
  return (
    <section
      id="work"
      className="py-24 md:py-32 px-4 sm:px-8 bg-[#ECECEF] dark:bg-[#0A0B0E]"
    >
      <div className="max-w-[1240px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#0F4CFF] dark:text-[#4D7CFF] mb-3">
              Selected Work &amp; Code
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A] dark:text-white leading-[1.08]">
              Projects &amp; Public Repositories
            </h2>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-[#0A0A0A] text-xs font-medium hover:bg-[#0F4CFF] dark:hover:bg-[#0F4CFF] dark:hover:text-white transition-colors self-start md:self-auto"
          >
            <span>github.com/workwithved12</span>
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REAL_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-[28px] bg-white/75 dark:bg-white/[0.04] backdrop-blur-2xl border border-white/80 dark:border-white/10 overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.08)] flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-900">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white mb-2.5">
                    {project.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-5">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs bg-black/5 dark:bg-white/10 text-neutral-700 dark:text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-black/5 dark:border-white/10">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F4CFF] text-white text-xs font-medium hover:bg-[#0033CC] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/15 dark:border-white/20 text-xs font-medium text-[#0A0A0A] dark:text-white hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors"
                    >
                      <span>Live Project</span>
                      <ArrowUpRight size={13} />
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
