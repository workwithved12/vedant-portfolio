import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  PORTFOLIO_DATA,
  GITHUB_URL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
} from '../data/portfolioData';

export const Contact = () => {
  const { personal } = PORTFOLIO_DATA;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#0F4CFF', '#0A0A0A', '#FFFFFF'],
    });
    setFormSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-4 sm:px-8 bg-[#ECECEF] dark:bg-[#0A0B0E]"
    >
      <div className="max-w-[1240px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-[30px] bg-white/75 dark:bg-white/[0.05] backdrop-blur-2xl border border-white/80 dark:border-white/15 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.12)] p-8 sm:p-12 md:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#0F4CFF] dark:text-[#4D7CFF] mb-3">
                  Contact
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A] dark:text-white leading-[1.04] mb-5">
                  Have an ambitious idea?
                  <span className="block text-[#0F4CFF] dark:text-[#4D7CFF]">
                    Let&apos;s build it.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-sm">
                  Open to Data Science collaborations, GenAI projects, hackathons, and creative technology opportunities.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1">
                    Email
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="text-sm sm:text-base font-medium text-[#0A0A0A] dark:text-white hover:text-[#0F4CFF] transition-colors flex items-center gap-2"
                  >
                    <span>{personal.email}</span>
                    <span className="font-mono text-[11px] text-neutral-500">
                      {copiedEmail ? '✓ Copied' : 'Copy'}
                    </span>
                  </button>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1">
                    Phone
                  </div>
                  <span className="text-sm font-mono text-neutral-700 dark:text-neutral-300">
                    {personal.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/5 dark:bg-white/10 text-xs font-medium text-[#0A0A0A] dark:text-white hover:bg-[#0F4CFF] hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/5 dark:bg-white/10 text-xs font-medium text-[#0A0A0A] dark:text-white hover:bg-[#0F4CFF] hover:text-white transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/5 dark:bg-white/10 text-xs font-medium text-[#0A0A0A] dark:text-white hover:bg-[#0F4CFF] hover:text-white transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {formSubmitted ? (
                <div className="rounded-3xl bg-[#0F4CFF]/10 border border-[#0F4CFF]/30 p-12 text-center">
                  <div className="text-3xl font-bold text-[#0F4CFF] mb-2">
                    Message Sent
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 block mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Priya Sharma"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        className="w-full rounded-2xl bg-white/80 dark:bg-white/5 border border-black/10 dark:border-white/15 px-4 py-3 text-sm text-[#0A0A0A] dark:text-white placeholder-neutral-400 focus:outline-none focus:border-[#0F4CFF] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 block mb-2">
                        Your Email
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. hello@domain.com"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        className="w-full rounded-2xl bg-white/80 dark:bg-white/5 border border-black/10 dark:border-white/15 px-4 py-3 text-sm text-[#0A0A0A] dark:text-white placeholder-neutral-400 focus:outline-none focus:border-[#0F4CFF] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 block mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your idea, project, or opportunity..."
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, message: e.target.value }))
                      }
                      className="w-full rounded-2xl bg-white/80 dark:bg-white/5 border border-black/10 dark:border-white/15 px-4 py-3 text-sm text-[#0A0A0A] dark:text-white placeholder-neutral-400 focus:outline-none focus:border-[#0F4CFF] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0A0A0A] dark:bg-white text-white dark:text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#0F4CFF] dark:hover:bg-[#0F4CFF] dark:hover:text-white transition-colors shadow-md"
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
