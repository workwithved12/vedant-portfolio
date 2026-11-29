"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';
import type { GalleryMedia } from '../data/portfolioData';

type FilterKey = 'ALL' | 'HACKATHONS' | 'CERTIFICATIONS' | 'EVENTS' | 'SPEAKING';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: 'ALL' },
  { key: 'HACKATHONS', label: 'HACKATHONS' },
  { key: 'CERTIFICATIONS', label: 'CERTIFICATIONS' },
  { key: 'EVENTS', label: 'TECH EVENTS' },
  { key: 'SPEAKING', label: 'SPEAKING' },
];

const categoryMap: Record<string, FilterKey> = {
  'Hackathons & Competitions': 'HACKATHONS',
  Certifications: 'CERTIFICATIONS',
  'Tech Events & Summits': 'EVENTS',
  'Speaking & Recognition': 'SPEAKING',
};

function mediaToLightbox(media: GalleryMedia[], category: string, date: string, organization: string): LightboxImage[] {
  return media.map(m => ({
    url: m.url, caption: m.caption, alt: m.alt,
    category, date, organization, isCertificate: m.isCertificate,
  }));
}

export const AchievementsGallery = () => {
  const { achievementsAndExperiences } = PORTFOLIO_DATA;
  const [activeFilter, setActiveFilter] = useState<FilterKey>('ALL');
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const photoBackedItems = achievementsAndExperiences.filter(item => item.id !== 'sunhacks-2025-leadership');
  const filtered = activeFilter === 'ALL'
    ? photoBackedItems
    : photoBackedItems.filter(a => categoryMap[a.category] === activeFilter);

  const openLightbox = (media: GalleryMedia[], index: number, category: string, date: string, organization: string) => {
    setLightboxImages(mediaToLightbox(media, category, date, organization));
    setLightboxIndex(index);
  };

  return (
    <section id="achievements" className="py-24 md:py-32 px-6 sm:px-10 bg-[#111111] border-t border-[#292929]">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 pb-6 border-b border-[#292929]"
        >
          <div className="text-[#E50920] text-xs font-mono uppercase tracking-widest mb-3">— ACHIEVEMENTS & CERTIFICATIONS</div>
          <h2
            className="font-['Anton'] text-[#F5F5F5] leading-[0.92] uppercase"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
          >
            PROOF OF WORK.<br />
            <span className="text-[#E50920]">NOT JUST WORDS.</span>
          </h2>
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-14">
          {FILTERS.map(f => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`text-[10px] font-bold uppercase tracking-widest px-4 py-2 border transition-all ${
                  isActive
                    ? 'border-[#E50920] text-[#E50920] bg-[#E50920]/10'
                    : 'border-[#292929] text-[#999999] hover:border-[#999999] hover:text-[#F5F5F5]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Items */}
        <AnimatePresence mode="popLayout">
          <div className="space-y-20">
            {filtered.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const primaryMedia = item.media[0];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
                >
                  {/* Image side */}
                  <div className={isEven ? '' : 'lg:order-2'}>
                    <div
                      className="relative group overflow-hidden aspect-[16/11] cursor-pointer border border-[#292929] hover:border-[#E50920]/40 transition-colors"
                      onClick={() => primaryMedia && openLightbox(item.media, 0, item.category, item.date, item.organization)}
                    >
                      {primaryMedia && (
                        <>
                          <img src={primaryMedia.url} alt={primaryMedia.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                          <div className="absolute top-4 left-4">
                            <span className="text-[9px] font-bold uppercase tracking-widest bg-[#E50920] text-white px-2 py-1">
                              {item.category}
                            </span>
                          </div>
                          {item.media.length > 1 && (
                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="text-[10px] font-bold uppercase tracking-widest bg-black/80 text-[#E50920] border border-[#E50920]/30 px-3 py-1.5">
                                +{item.media.length - 1} More →
                              </span>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {/* Additional thumbnails */}
                    {item.media.length > 1 && (
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {item.media.slice(1, 5).map((m, mi) => (
                          <button
                            key={m.id}
                            onClick={() => openLightbox(item.media, mi + 1, item.category, item.date, item.organization)}
                            className="aspect-square overflow-hidden border border-[#292929] hover:border-[#E50920] transition-colors group/t"
                          >
                            <img src={m.url} alt={m.alt} className="w-full h-full object-cover group-hover/t:scale-110 transition-transform" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Text side */}
                  <div className={isEven ? '' : 'lg:order-1'}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#E50920]">{item.date}</span>
                      <span className="text-[#292929]">·</span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#999999]">{item.organization}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight mb-2">{item.title}</h3>
                    <p className="text-[#E50920] text-sm font-semibold mb-5">{item.subtitle}</p>
                    <p className="text-[#999999] text-sm leading-relaxed mb-5">{item.description}</p>

                    {item.keyHighlights.length > 0 && (
                      <ul className="space-y-2 mb-6">
                        {item.keyHighlights.map((h, hi) => (
                          <li key={hi} className="flex items-start gap-3 text-sm text-[#999999]">
                            <span className="text-[#E50920] mt-1 shrink-0">+</span> {h}
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.certificateDetails && (
                      <div className="border border-[#292929] p-5 mb-5">
                        <div className="font-mono text-[9px] uppercase tracking-widest text-[#E50920] mb-3">CERTIFICATE DETAILS</div>
                        <div className="text-[#F5F5F5] font-bold text-sm mb-1">{item.certificateDetails.courseName}</div>
                        <div className="text-[#999999] text-xs">
                          Issued by: {item.certificateDetails.issuer}
                          {item.certificateDetails.poweredBy && ` · Powered by ${item.certificateDetails.poweredBy}`}
                        </div>
                        <div className="text-[#999999] text-xs mt-0.5">Completed: {item.certificateDetails.completionDate}</div>
                        {item.certificateDetails.certificateId && (
                          <div className="font-mono text-[10px] text-[#999999] mt-0.5">Code: {item.certificateDetails.certificateId}</div>
                        )}
                      </div>
                    )}

                    {item.media.length > 0 && (
                      <button
                        onClick={() => openLightbox(item.media, 0, item.category, item.date, item.organization)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E50920] border-b border-[#E50920] pb-0.5 hover:gap-3 transition-all"
                      >
                        VIEW PHOTOS →
                      </button>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[#999999] font-mono text-xs uppercase tracking-widest">
            No items for this filter.
          </div>
        )}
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
