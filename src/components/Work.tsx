import { motion } from 'framer-motion';
import { GITHUB_URL } from '../data/portfolioData';

export const Work = () => {
  return (
    <section
      id="work"
      className="bg-white dark:bg-[#0A0A0A] border-b border-[#E8E8E8] dark:border-[#1E1E1E]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Swiss Section Header */}
        <div className="flex items-baseline gap-6 py-12 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
            03
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-[#0A0A0A] dark:text-white uppercase leading-none">
            Work &amp; Code
          </h2>
        </div>

        {/* GitHub Hub Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="py-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-4">
                Public Codebases
              </div>
              <h3 className="text-3xl md:text-4xl font-black tracking-tight text-[#0A0A0A] dark:text-white uppercase mb-4">
                GitHub <span className="text-[#0F4CFF]">Development Hub</span>
              </h3>
              <p className="text-sm md:text-base text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed max-w-lg mb-7">
                All active engineering work, hackathon codebases, and experimental AI pipelines live on GitHub — from data analysis notebooks to competitive hackathon MVP architectures and prompt engineering experiments.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Python',
                  'Data Science',
                  'Generative AI',
                  'Hackathons',
                  'Prompt Engineering',
                  'Web Builds',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 border border-[#E8E8E8] dark:border-[#1E1E1E] text-xs font-mono text-[#6B6B6B] dark:text-[#9A9A9A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-start gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#0F4CFF] text-white font-mono text-xs font-bold tracking-[0.18em] uppercase hover:bg-[#0033CC] transition-colors"
              >
                Explore on GitHub ↗
              </a>
              <span className="font-mono text-xs text-[#9A9A9A]">
                github.com/workwithved12 · Updated with ongoing sprints
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
