"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { GITHUB_URL, LINKEDIN_URL, INSTAGRAM_URL } from '../data/portfolioData';

const EMAIL = 'workwithved12@gmail.com';
const WEBSITE = 'https://www.vedantlokhande.in';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    if (!name || !email || !message) return;
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.open(mailto);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 sm:px-10 bg-transparent border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#262626]"
        >
          <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">— 09 / CONTACT</div>
          <h2
            className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            LET'S BUILD SOMETHING<br />
            <span className="text-[#8E8E8E]">MEANINGFUL.</span>
          </h2>
          <p className="text-[#9A9A9A] text-base mt-4 max-w-xl leading-relaxed">
            Have an idea, a collaboration opportunity or a technology project? Let's connect and create something valuable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Email */}
            <div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4] mb-3">EMAIL</div>
              <button
                onClick={handleCopy}
                className="text-[#F2F2F2] font-bold text-lg hover:text-white transition-colors flex items-center gap-3"
              >
                {EMAIL}
                <span className="font-mono text-[10px] text-[#8E8E8E]">{copied ? '✓ COPIED' : 'COPY'}</span>
              </button>
            </div>

            <div className="w-full h-px bg-[#262626]" />

            {/* Links */}
            <div className="space-y-5">
              {[
                { label: 'LINKEDIN', value: 'vedant-lokhande-ab190a351', href: LINKEDIN_URL },
                { label: 'GITHUB', value: 'workwithved12', href: GITHUB_URL },
                { label: 'INSTAGRAM', value: '@itx_.vedant', href: INSTAGRAM_URL },
                { label: 'WEBSITE', value: 'vedantlokhande.in', href: WEBSITE },
              ].map(link => (
                <div key={link.label}>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] mb-1">{link.label}</div>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2F2F2] font-medium text-sm hover:text-white transition-colors"
                  >
                    {link.value} ↗
                  </a>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-[#262626]" />

            {/* Availability */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#F2F2F2] animate-pulse" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#F2F2F2]">OPEN TO OPPORTUNITIES</span>
              </div>
              <p className="text-[#9A9A9A] text-xs leading-relaxed">
                Available for Data Science collaborations, GenAI projects, hackathons, freelance work, and creative technology opportunities.
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] block mb-2">NAME *</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    required
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    className="w-full bg-[#0D0D0D] border border-[#262626] text-[#F2F2F2] placeholder-[#8E8E8E]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#F2F2F2] transition-colors"
                  />
                </div>
                <div>
                  <label className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] block mb-2">EMAIL *</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    required
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    className="w-full bg-[#0D0D0D] border border-[#262626] text-[#F2F2F2] placeholder-[#8E8E8E]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#F2F2F2] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] block mb-2">SUBJECT</label>
                <input
                  type="text"
                  placeholder="Project collaboration, hackathon, freelance..."
                  value={formData.subject}
                  onChange={e => setFormData(p => ({ ...p, subject: e.target.value }))}
                  className="w-full bg-[#0D0D0D] border border-[#262626] text-[#F2F2F2] placeholder-[#8E8E8E]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#F2F2F2] transition-colors"
                />
              </div>

              <div>
                <label className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] block mb-2">MESSAGE *</label>
                <textarea
                  rows={6}
                  placeholder="Tell me about your idea or opportunity..."
                  required
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  className="w-full bg-[#0D0D0D] border border-[#262626] text-[#F2F2F2] placeholder-[#8E8E8E]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#F2F2F2] transition-colors resize-none"
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/90 text-[#050816] text-xs font-bold uppercase tracking-widest hover:bg-white shadow-[0_8px_28px_rgba(59,130,246,0.28)] transition-all"
                >
                  SEND MESSAGE →
                </button>
                <span className="text-[#8E8E8E] text-xs">Opens your email client</span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
