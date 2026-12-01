"use client";
import { motion } from 'framer-motion';

// Achievements + Certifications — combined, certificates shown with large previews
// No portrait here. Event photos only where genuinely needed (SIH event).
import { useState } from 'react';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';

const ACHIEVEMENTS = [
  {
    num: '01',
    category: 'HACKATHONS & COMPETITIONS',
    title: 'Smart India Hackathon 2026',
    subtitle: 'Institute-Level Internal Selection Round — Parul University',
    issuer: 'Parul University / Smart India Hackathon 2026',
    year: '2026',
    desc: 'Participated in the Smart India Hackathon 2026 Institute-Level Internal Selection Round hosted at Parul University. Collaborated with a competitive team to prototype and present technical solutions under national competition standards.',
    highlights: [
      'Institute-Level Internal Selection Round',
      'Participation certificate awarded',
      'Problem-solving and rapid MVP prototyping under time constraints',
      'Teamwork and technical communication skills demonstrated',
    ],
    certImage: '/achievements/sih-2026-certificate.jpg',
    certAlt: 'SIH 2026 Participation Certificate',
    eventImages: [
      { url: '/achievements/sih-2026-event.jpg', caption: 'SIH 2026 — Event at Parul University', alt: 'SIH 2026 event' },
    ] as LightboxImage[],
  },
  {
    num: '02',
    category: 'CERTIFICATIONS',
    title: 'Power BI for Beginners',
    subtitle: 'Course Completion Certificate — Simplilearn SkillUp, powered by Microsoft',
    issuer: 'Simplilearn SkillUp',
    poweredBy: 'Microsoft',
    year: '21 November 2026',
    certCode: '11064082',
    desc: 'Completed the Power BI for Beginners course through Simplilearn SkillUp, powered by Microsoft. Covered business intelligence fundamentals, data modelling, DAX queries, and visual analytics and dashboard design.',
    highlights: [
      'Business intelligence fundamentals',
      'Data modelling and DAX queries',
      'Interactive dashboard and report design',
      'Issued by Simplilearn SkillUp — a Microsoft-powered learning platform',
    ],
    note: 'Note: This is a Simplilearn SkillUp course completion certificate (powered by Microsoft), not an official Microsoft certification.',
    certImage: '/achievements/power-bi-certificate.jpg',
    certAlt: 'Power BI Certificate from Simplilearn SkillUp',
    eventImages: [] as LightboxImage[],
  },
];

export const AchievementsGallery = () => {
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  return (
    <section id="achievements" className="py-24 md:py-32 px-6 sm:px-12 bg-[#141414]/80 border-t border-[#262626]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#262626]"
        >
          <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">— 05 / ACHIEVEMENTS & CERTIFICATIONS</div>
          <h2
            className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            PROOF OF WORK.<br />
            <span className="text-[#8E8E8E]">NOT JUST WORDS.</span>
          </h2>
        </motion.div>

        <div className="space-y-16">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${idx % 2 !== 0 ? '' : ''}`}
            >
              {/* Certificate preview — large and prominent */}
              <div className={idx % 2 !== 0 ? 'lg:order-2' : ''}>
                <button
                  className="relative w-full aspect-[16/11] overflow-hidden border border-[#262626] hover:border-white/40 transition-colors group block"
                  onClick={() => {
                    const imgs: LightboxImage[] = [
                      { url: item.certImage, caption: item.subtitle, alt: item.certAlt, isCertificate: true, organization: item.issuer, date: item.year, category: item.category },
                      ...item.eventImages,
                    ];
                    setLightboxImages(imgs);
                    setLightboxIndex(0);
                  }}
                  aria-label={`View ${item.title} certificate`}
                >
                  <img
                    src={item.certImage}
                    alt={item.certAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[9px] font-bold uppercase tracking-widest bg-[#F2F2F2] text-[#0D0D0D] px-2 py-1">{item.category}</span>
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-[#0D0D0D]/90 text-[#F2F2F2] border border-white/25 px-3 py-1.5">View Full Certificate →</span>
                  </div>
                </button>

                {/* Small event thumbnail only if SIH (genuinely useful) */}
                {item.eventImages.length > 0 && (
                  <button
                    className="mt-2 w-full aspect-[21/8] overflow-hidden border border-[#262626] hover:border-white/40 transition-colors group/ev block"
                    onClick={() => {
                      const imgs: LightboxImage[] = [
                        { url: item.certImage, caption: item.subtitle, alt: item.certAlt, isCertificate: true, organization: item.issuer, date: item.year, category: item.category },
                        ...item.eventImages,
                      ];
                      setLightboxImages(imgs);
                      setLightboxIndex(1);
                    }}
                    aria-label="View event photo"
                  >
                    <img src={item.eventImages[0].url} alt={item.eventImages[0].alt} className="w-full h-full object-cover group-hover/ev:scale-[1.03] transition-transform duration-700" />
                  </button>
                )}
              </div>

              {/* Details */}
              <div className={idx % 2 !== 0 ? 'lg:order-1' : ''}>
                <div className="font-['Anton'] text-5xl text-white/20 leading-none mb-5">{item.num}</div>

                <div className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4] mb-3">{item.category}</div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F2F2F2] mb-2 leading-tight">{item.title}</h3>
                <p className="text-[#D4D4D4] text-sm font-semibold mb-5">{item.subtitle}</p>

                {/* Meta panel */}
                <div className="border border-[#262626] bg-[#0D0D0D]/50 p-5 mb-5 space-y-2.5">
                  <div className="flex gap-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] min-w-[90px]">Issuer</span>
                    <span className="text-[#F2F2F2] text-sm font-semibold">{item.issuer}</span>
                  </div>
                  {'poweredBy' in item && (
                    <div className="flex gap-4">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] min-w-[90px]">Powered by</span>
                      <span className="text-[#F2F2F2] text-sm font-semibold">{(item as typeof ACHIEVEMENTS[1]).poweredBy}</span>
                    </div>
                  )}
                  <div className="flex gap-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] min-w-[90px]">Date</span>
                    <span className="text-[#F2F2F2] text-sm font-semibold">{item.year}</span>
                  </div>
                  {'certCode' in item && (item as typeof ACHIEVEMENTS[1]).certCode && (
                    <div className="flex gap-4">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] min-w-[90px]">Code</span>
                      <span className="font-mono text-[#F2F2F2] text-sm">{(item as typeof ACHIEVEMENTS[1]).certCode}</span>
                    </div>
                  )}
                </div>

                <p className="text-[#9A9A9A] text-sm leading-relaxed mb-5">{item.desc}</p>

                <ul className="space-y-2 mb-5">
                  {item.highlights.map((h, hi) => (
                    <li key={hi} className="flex items-start gap-3 text-sm text-[#9A9A9A]">
                      <span className="text-[#F2F2F2] mt-1 shrink-0">+</span> {h}
                    </li>
                  ))}
                </ul>

                {'note' in item && item.note && (
                  <p className="text-[#8E8E8E]/70 text-xs italic leading-relaxed mb-5">{item.note}</p>
                )}

                <button
                  onClick={() => {
                    const imgs: LightboxImage[] = [
                      { url: item.certImage, caption: item.subtitle, alt: item.certAlt, isCertificate: true, organization: item.issuer, date: item.year, category: item.category },
                      ...item.eventImages,
                    ];
                    setLightboxImages(imgs);
                    setLightboxIndex(0);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F2F2F2] border-b border-[#F2F2F2] pb-0.5 hover:gap-3 transition-all"
                >
                  VIEW CERTIFICATE →
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {lightboxImages && (
        <ImageLightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          isOpen={true}
          onClose={() => setLightboxImages(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
};
