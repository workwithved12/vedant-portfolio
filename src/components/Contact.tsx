import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA, GITHUB_URL, LINKEDIN_URL } from '../data/portfolioData';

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
      className="bg-white dark:bg-[#0A0A0A] border-b border-[#E8E8E8] dark:border-[#1E1E1E]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Swiss Section Header */}
        <div className="flex items-baseline gap-6 py-12 border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
            06
          </span>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-[#0A0A0A] dark:text-white uppercase leading-none">
            Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E8E8E8] dark:divide-[#1E1E1E]">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 py-12 pr-0 lg:pr-12"
          >
            <h3 className="text-4xl md:text-5xl font-black tracking-tight text-[#0A0A0A] dark:text-white leading-[0.98] uppercase mb-6">
              Let&apos;s work
              <br />
              <span className="text-[#0F4CFF]">together.</span>
            </h3>
            <p className="text-sm text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed mb-10 max-w-sm">
              Whether you&apos;re looking for a Data Science collaborator, a GenAI builder, or someone who thrives in hackathon-speed sprints — reach out directly.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              <div>
                <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-1">
                  Email
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="text-sm font-medium text-[#0A0A0A] dark:text-white hover:text-[#0F4CFF] transition-colors flex items-center gap-2"
                >
                  {personal.email}
                  <span className="font-mono text-[10px] text-[#9A9A9A]">
                    {copiedEmail ? '✓ Copied' : '→ Copy'}
                  </span>
                </button>
              </div>
              <div>
                <div className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-1">
                  Phone
                </div>
                <span className="text-sm font-mono text-[#6B6B6B] dark:text-[#9A9A9A]">
                  {personal.phone}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] dark:text-white border border-[#E8E8E8] dark:border-[#1E1E1E] px-4 py-2 hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-[#0A0A0A] dark:text-white border border-[#E8E8E8] dark:border-[#1E1E1E] px-4 py-2 hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 py-12 pl-0 lg:pl-12"
          >
            {formSubmitted ? (
              <div className="border border-[#0F4CFF] p-12 text-center">
                <div className="text-4xl font-black text-[#0F4CFF] mb-3">✓</div>
                <div className="text-xl font-bold text-[#0A0A0A] dark:text-white mb-2">
                  Message Sent
                </div>
                <p className="text-sm text-[#9A9A9A]">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#9A9A9A] block mb-2">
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
                    className="w-full border border-[#E8E8E8] dark:border-[#1E1E1E] bg-transparent px-4 py-3 text-sm text-[#0A0A0A] dark:text-white placeholder-[#9A9A9A] focus:outline-none focus:border-[#0F4CFF] transition-colors font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#9A9A9A] block mb-2">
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
                    className="w-full border border-[#E8E8E8] dark:border-[#1E1E1E] bg-transparent px-4 py-3 text-sm text-[#0A0A0A] dark:text-white placeholder-[#9A9A9A] focus:outline-none focus:border-[#0F4CFF] transition-colors font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#9A9A9A] block mb-2">
                    Message / Opportunity
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full border border-[#E8E8E8] dark:border-[#1E1E1E] bg-transparent px-4 py-3 text-sm text-[#0A0A0A] dark:text-white placeholder-[#9A9A9A] focus:outline-none focus:border-[#0F4CFF] transition-colors font-mono resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#0F4CFF] text-white font-mono text-xs font-bold tracking-[0.18em] uppercase hover:bg-[#0033CC] transition-colors self-start"
                >
                  Send Message →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
