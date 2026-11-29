"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';

const CERTS: LightboxImage[] = [
  {
    url: '/achievements/sih-2026-certificate.jpg',
    caption: 'Smart India Hackathon 2026 — Participation Certificate',
    alt: 'SIH 2026 Participation Certificate',
    category: 'Hackathons & Competitions',
    date: '2026',
    organization: 'Ministry of Education, Government of India',
    isCertificate: true,
  },
  {
    url: '/achievements/power-bi-certificate.jpg',
    caption: 'Power BI for Beginners — Simplilearn SkillUp (Powered by Microsoft)',
    alt: 'Power BI Certificate from Simplilearn SkillUp',
    category: 'Certifications',
    date: '21 November 2026',
    organization: 'Simplilearn SkillUp · Powered by Microsoft',
    isCertificate: true,
  },
];

const CERT_DETAILS = [
  {
    num: 'ACHIEVEMENT 01',
    title: 'Smart India Hackathon 2026',
    category: 'HACKATHONS & COMPETITIONS',
    subtitle: 'Institute-Level Internal Selection Round — Parul University',
    issuer: 'Parul University / Smart India Hackathon 2026',
    year: '2026',
    desc: 'Participated in the Smart India Hackathon 2026 Institute-Level Internal Selection Round hosted at Parul University. Collaborated with a competitive team to prototype and present technical solutions under national competition standards.',
    highlights: [
      'Institute-Level Internal Selection Round',
      'Participation certificate awarded',
      'Problem-solving and rapid MVP scoping',
    ],
    note: undefined as string | undefined,
    image: '/achievements/sih-2026-certificate.jpg',
    extra: '/achievements/sih-2026-event.jpg',
  },
  {
    num: 'ACHIEVEMENT 02',
    title: 'Power BI for Beginners',
    category: 'CERTIFICATIONS',
    subtitle: 'Course Completion Certificate',
    issuer: 'Simplilearn SkillUp',
    poweredBy: 'Microsoft',
    year: '21 November 2026',
    certCode: '11064082',
    desc: 'Completed the Power BI for Beginners course through Simplilearn SkillUp, powered by Microsoft. The course covered business intelligence fundamentals, reporting, data modelling, DAX queries and visual analytics.',
    highlights: [
      'Business intelligence fundamentals',
      'Data modelling and DAX queries',
      'Visual analytics and dashboard design',
    ],
    note: 'Note: This is a Simplilearn SkillUp course completion certificate powered by Microsoft — not an official Microsoft certification.',
    image: '/achievements/power-bi-certificate.jpg',
    extra: undefined as string | undefined,
  },
];

export const CertificationsSection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  return (
    <section id="certifications" className="py-24 md:py-32 px-6 sm:px-10 bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* This section is embedded in achievements flow — no separate header needed */}
        <div className="space-y-20">
          {CERT_DETAILS.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image side */}
              <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                <button
                  className="relative w-full aspect-[16/11] overflow-hidden border border-[#292929] hover:border-[#E50920]/40 transition-colors group block"
                  onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
                  aria-label={`View ${cert.title} certificate`}
                >
                  <img src={cert.image} alt={cert.subtitle} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[9px] font-bold uppercase tracking-widest bg-[#E50920] text-white px-2 py-1">{cert.category}</span>
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-black/80 text-[#E50920] border border-[#E50920]/30 px-3 py-1.5">View Full Certificate →</span>
                  </div>
                </button>
                {cert.extra && (
                  <div className="mt-2 aspect-[16/8] overflow-hidden border border-[#292929]">
                    <img src={cert.extra} alt="Supporting photo" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Text side */}
              <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-3">{cert.num}</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-2 leading-tight">{cert.title}</h3>
                <p className="text-[#E50920] text-sm font-semibold mb-5">{cert.subtitle}</p>

                <div className="border border-[#292929] p-5 mb-5 space-y-2">
                  <div className="flex gap-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#999999] min-w-[80px]">Issuer</span>
                    <span className="text-[#F5F5F5] text-sm font-semibold">{cert.issuer}</span>
                  </div>
                  {'poweredBy' in cert && cert.poweredBy && (
                    <div className="flex gap-4">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#999999] min-w-[80px]">Powered by</span>
                      <span className="text-[#F5F5F5] text-sm font-semibold">{cert.poweredBy}</span>
                    </div>
                  )}
                  <div className="flex gap-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#999999] min-w-[80px]">Year</span>
                    <span className="text-[#F5F5F5] text-sm font-semibold">{cert.year}</span>
                  </div>
                  {'certCode' in cert && cert.certCode && (
                    <div className="flex gap-4">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#999999] min-w-[80px]">Code</span>
                      <span className="font-mono text-[#F5F5F5] text-sm">{cert.certCode}</span>
                    </div>
                  )}
                </div>

                <p className="text-[#999999] text-sm leading-relaxed mb-5">{cert.desc}</p>

                <ul className="space-y-2 mb-6">
                  {cert.highlights.map((h, hi) => (
                    <li key={hi} className="flex items-start gap-3 text-sm text-[#999999]">
                      <span className="text-[#E50920] mt-1 shrink-0">+</span> {h}
                    </li>
                  ))}
                </ul>

                {cert.note && (
                  <p className="text-[#999999]/60 text-xs leading-relaxed italic mb-5">{cert.note}</p>
                )}

                <button
                  onClick={() => { setLightboxIndex(i); setLightboxOpen(true); }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50920] border-b border-[#E50920] pb-0.5 hover:gap-3 transition-all"
                >
                  VIEW CERTIFICATE →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          images={CERTS}
          currentIndex={lightboxIndex}
          isOpen={true}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
};
