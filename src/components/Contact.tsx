import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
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
      className="bg-white text-[#0A0A0A] border-b border-[#E8E8E8] py-16 md:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Top Rule + Corner Arrow */}
        <div className="flex items-center justify-between border-b border-[#E8E8E8] pb-4 mb-12">
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0F4CFF] font-bold">
            06 · Contact
          </span>
          <ArrowDownLeft size={24} className="text-[#0A0A0A]" />
        </div>

        {/* Giant Reference-Matched Headline: "LET'S WORK TOGETHER" */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <h2 className="font-display text-[clamp(3.2rem,9vw,8rem)] leading-[0.86] uppercase tracking-tight">
            <span className="text-[#0F4CFF] block">LET&apos;S WORK</span>
            <span className="text-[#0A0A0A] block">TOGETHER</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-[#E8E8E8]">
          {/* Left: Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <p className="text-sm md:text-base text-[#555555] leading-relaxed max-w-sm">
              Whether you&apos;re looking for a Data Science collaborator, a GenAI builder, or someone who thrives in hackathon-speed sprints — feel free to reach out directly.
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#888888] mb-1">
                  Email
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="text-base font-semibold text-[#0A0A0A] hover:text-[#0F4CFF] transition-colors flex items-center gap-2"
                >
                  {personal.email}
                  <span className="font-mono text-[10px] text-[#888888]">
                    {copiedEmail ? '✓ Copied' : '→ Copy'}
                  </span>
                </button>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#888888] mb-1">
                  Phone
                </div>
                <span className="text-base font-mono text-[#444444]">
                  {personal.phone}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0A0A0A] border border-[#E0E0E0] px-4 py-2.5 hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0A0A0A] border border-[#E0E0E0] px-4 py-2.5 hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            {formSubmitted ? (
              <div className="border border-[#0F4CFF] p-12 text-center">
                <div className="font-display text-5xl text-[#0F4CFF] mb-3">SENT ✓</div>
                <p className="text-sm text-[#555555]">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#888888] block mb-2">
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
                      className="w-full border border-[#E0E0E0] bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder-[#999999] focus:outline-none focus:border-[#0F4CFF] transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#888888] block mb-2">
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
                      className="w-full border border-[#E0E0E0] bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder-[#999999] focus:outline-none focus:border-[#0F4CFF] transition-colors font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#888888] block mb-2">
                    Message / Opportunity
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project or opportunity..."
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full border border-[#E0E0E0] bg-white px-4 py-3 text-sm text-[#0A0A0A] placeholder-[#999999] focus:outline-none focus:border-[#0F4CFF] transition-colors font-mono resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#0F4CFF] hover:bg-[#0033CC] text-white font-mono text-xs font-bold tracking-[0.18em] uppercase transition-colors self-start"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
