import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { GITHUB_URL } from '../data/portfolioData';

export const Work = () => {
  return (
    <section
      id="work"
      className="bg-white text-[#0A0A0A] border-b border-[#E8E8E8] py-16 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Top Row with Corner Arrow */}
        <div className="flex items-center justify-between border-b border-[#E8E8E8] pb-4 mb-12">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
            03 · Public Codebases
          </span>
          <ArrowDownLeft size={22} className="text-[#0A0A0A]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.5rem)] leading-[0.9] uppercase tracking-tight mb-6">
              <span className="text-[#0F4CFF] block">GITHUB</span>
              <span className="text-[#0A0A0A] block">DEVELOPMENT HUB</span>
            </h2>
            <p className="text-sm md:text-base text-[#555555] leading-relaxed max-w-xl mb-6">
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
                  className="px-3 py-1.5 border border-[#E0E0E0] text-xs font-mono text-[#444444]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#0F4CFF] hover:bg-[#0033CC] text-white font-mono text-xs font-bold tracking-[0.18em] uppercase transition-colors"
            >
              <span>Explore on GitHub</span>
              <ArrowUpRight size={16} />
            </a>
            <span className="font-mono text-xs text-[#888888]">
              github.com/workwithved12 · Updated with ongoing sprints
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
