"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';

const EVENTS: { title: string; year: string; org: string; desc: string; images: LightboxImage[] }[] = [
  {
    title: 'Smart India Hackathon 2026',
    year: '2026',
    org: 'Parul University · Ministry of Education',
    desc: 'Competed in the Institute-Level Internal Selection Round of Smart India Hackathon 2026 at Parul University. Collaborated with a competitive team to prototype and present technical solutions under national competition standards.',
    images: [
      { url: '/achievements/sih-2026-event.jpg', caption: 'SIH 2026 — Event at Parul University', alt: 'SIH 2026 event', category: 'Hackathons', date: '2026', organization: 'Parul University' },
      { url: '/achievements/sih-2026-team.jpg', caption: 'SIH 2026 — Team Sprint', alt: 'SIH 2026 team', category: 'Hackathons', date: '2026', organization: 'Parul University' },
      { url: '/achievements/sih-2026-certificate.jpg', caption: 'SIH 2026 Participation Certificate', alt: 'SIH Certificate', category: 'Hackathons', date: '2026', organization: 'Ministry of Education', isCertificate: true },
    ],
  },
  {
    title: 'Mumbai Tech Week 2025',
    year: '2025',
    org: 'Mumbai · National Technology Event',
    desc: 'Attended Mumbai Tech Week, a premier technology summit bringing together founders, developers, researchers, and innovators. Gained exposure to the latest AI, startup, and technology ecosystem trends while networking with professionals and community leaders.',
    images: [
      { url: '/achievements/mumbai-tech-week-1.jpg', caption: 'Mumbai Tech Week — Event', alt: 'Mumbai Tech Week 2025', category: 'Tech Events', date: '2025', organization: 'Mumbai Tech Week' },
      { url: '/achievements/mumbai-tech-week-2.jpg', caption: 'Mumbai Tech Week — Venue', alt: 'Mumbai Tech Week venue', category: 'Tech Events', date: '2025', organization: 'Mumbai Tech Week' },
      { url: '/achievements/mumbai-tech-week-3.jpg', caption: 'Mumbai Tech Week — Activities', alt: 'Mumbai Tech Week activities', category: 'Tech Events', date: '2025', organization: 'Mumbai Tech Week' },
      { url: '/achievements/mumbai-tech-week-team.jpg', caption: 'Mumbai Tech Week — Team', alt: 'Mumbai Tech Week team', category: 'Tech Events', date: '2025', organization: 'Mumbai Tech Week' },
    ],
  },
  {
    title: 'Speaking & Stage Recognition',
    year: '2024–2025',
    org: 'Technology Events & Summits',
    desc: 'Participated in technology stage presentations and community recognition events, showcasing projects and sharing knowledge. These experiences developed confidence in public speaking and technical communication.',
    images: [
      { url: '/achievements/speaking-stage-1.jpg', caption: 'Stage Presentation', alt: 'Speaking at tech event', category: 'Speaking', date: '2024–2025', organization: 'Technology Community' },
      { url: '/achievements/speaking-recognition.jpg', caption: 'Community Recognition', alt: 'Recognition at event', category: 'Speaking', date: '2024–2025', organization: 'Technology Community' },
      { url: '/achievements/speaking-group.jpg', caption: 'Group Photo — Technology Event', alt: 'Group photo at event', category: 'Speaking', date: '2024–2025', organization: 'Technology Community' },
    ],
  },
];

export const EventsNetworking = () => {
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  return (
    <section id="events" className="py-24 md:py-32 px-6 sm:px-10 bg-[#080808] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— EVENTS & PHOTOGRAPHY</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            BEHIND<br />
            <span className="text-[#E50920]">THE BUILD.</span>
          </h2>
        </motion.div>

        <div className="space-y-20">
          {EVENTS.map((ev, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}
              >
                {/* Images */}
                <div className={!isEven ? 'lg:order-2' : ''}>
                  <div
                    className="relative overflow-hidden aspect-[16/11] mb-3 cursor-pointer border border-[#292929] hover:border-[#E50920]/40 transition-colors group"
                    onClick={() => { setLightboxImages(ev.images); setLightboxIndex(0); }}
                  >
                    <img src={ev.images[0].url} alt={ev.images[0].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute top-4 left-4">
                      <span className="text-[9px] font-bold uppercase tracking-widest bg-[#E50920] text-white px-2 py-1">{ev.year}</span>
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-black/80 text-[#E50920] border border-[#E50920]/30 px-3 py-1.5">View Gallery →</span>
                    </div>
                  </div>

                  {ev.images.length > 1 && (
                    <div className="grid grid-cols-3 gap-2">
                      {ev.images.slice(1, 4).map((img, mi) => (
                        <button
                          key={img.url}
                          onClick={() => { setLightboxImages(ev.images); setLightboxIndex(mi + 1); }}
                          className="aspect-square overflow-hidden border border-[#292929] hover:border-[#E50920] transition-colors group/t"
                        >
                          <img src={img.url} alt={img.alt} className="w-full h-full object-cover group-hover/t:scale-110 transition-transform" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Text */}
                <div className={!isEven ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#E50920]">{ev.year}</span>
                    <span className="text-[#292929]">·</span>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#999999]">{ev.org}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] mb-5 leading-tight">{ev.title}</h3>
                  <div className="w-8 h-0.5 bg-[#E50920] mb-5" />
                  <p className="text-[#999999] text-sm leading-relaxed mb-6">{ev.desc}</p>
                  <button
                    onClick={() => { setLightboxImages(ev.images); setLightboxIndex(0); }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50920] border-b border-[#E50920] pb-0.5 hover:gap-3 transition-all"
                  >
                    VIEW ALL PHOTOS →
                  </button>
                </div>
              </motion.div>
            );
          })}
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
