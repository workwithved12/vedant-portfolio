import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';
import type { GalleryMedia } from '../data/portfolioData';

type FilterKey = 'ALL' | 'ACHIEVEMENTS' | 'CERTIFICATIONS' | 'EVENTS' | 'SPEAKING';

const FILTERS: FilterKey[] = ['ALL', 'ACHIEVEMENTS', 'CERTIFICATIONS', 'EVENTS', 'SPEAKING'];

const categoryMap: Record<string, FilterKey> = {
  'Hackathons & Competitions': 'ACHIEVEMENTS',
  'Certifications': 'CERTIFICATIONS',
  'Tech Events & Summits': 'EVENTS',
  'Speaking & Recognition': 'SPEAKING',
  'Leadership & Community': 'ACHIEVEMENTS',
};

function mediaToLightbox(media: GalleryMedia[]): LightboxImage[] {
  return media.map(m => ({ url: m.url, caption: m.caption, alt: m.alt, isCertificate: m.isCertificate }));
}

export const AchievementsGallery = () => {
  const { achievementsAndExperiences } = PORTFOLIO_DATA;
  const [activeFilter, setActiveFilter] = useState<FilterKey>('ALL');
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = activeFilter === 'ALL'
    ? achievementsAndExperiences
    : achievementsAndExperiences.filter(a => categoryMap[a.category] === activeFilter);

  const openLightbox = (media: GalleryMedia[], index: number) => {
    setLightboxImages(mediaToLightbox(media));
    setLightboxIndex(index);
  };

  return (
    <section id="achievements-gallery" className="border-b border-[#E8E8E8] dark:border-[#1E1E1E]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 text-xs font-mono tracking-[0.15em] uppercase border transition-colors ${
                activeFilter === f
                  ? 'bg-[#0A0A0A] dark:bg-white text-white dark:text-[#0A0A0A] border-[#0A0A0A] dark:border-white'
                  : 'border-[#E8E8E8] dark:border-[#1E1E1E] text-[#6B6B6B] dark:text-[#9A9A9A] hover:border-[#1A4BFF] hover:text-[#1A4BFF]'
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto font-mono text-xs text-[#9A9A9A] self-center">{filtered.length} items</span>
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-[#E8E8E8] dark:bg-[#1E1E1E] border border-[#E8E8E8] dark:border-[#1E1E1E]"
          >
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white dark:bg-[#0A0A0A] p-7 flex flex-col justify-between min-h-[280px]"
              >
                {/* Card header */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#1A4BFF] mb-2">
                        {String(idx + 1).padStart(2, '0')} — {item.category}
                      </div>
                      <h3 className="text-lg font-black tracking-tight text-[#0A0A0A] dark:text-white leading-tight">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-[#9A9A9A] shrink-0">{item.date}</span>
                  </div>

                  <div className="font-mono text-xs text-[#1A4BFF] mb-3">{item.subtitle}</div>
                  <p className="text-xs text-[#6B6B6B] dark:text-[#9A9A9A] leading-relaxed mb-4">{item.description}</p>

                  {/* Certificate details */}
                  {item.certificateDetails && (
                    <div className="border border-[#E8E8E8] dark:border-[#1E1E1E] p-3 mb-4">
                      <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9A9A9A] mb-2">Certificate Details</div>
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <span className="text-[#9A9A9A]">Issuer</span>
                        <span className="font-medium text-[#0A0A0A] dark:text-white text-right">{item.certificateDetails.issuer}</span>
                        <span className="text-[#9A9A9A]">Date</span>
                        <span className="font-medium text-[#0A0A0A] dark:text-white text-right">{item.certificateDetails.completionDate}</span>
                        {item.certificateDetails.certificateId && (
                          <>
                            <span className="text-[#9A9A9A]">Code</span>
                            <span className="font-mono font-medium text-[#1A4BFF] text-right">{item.certificateDetails.certificateId}</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Highlights */}
                  {item.keyHighlights.length > 0 && (
                    <div className="flex flex-col gap-1.5 mb-4">
                      {item.keyHighlights.slice(0, 3).map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#6B6B6B] dark:text-[#9A9A9A]">
                          <span className="w-1 h-1 bg-[#1A4BFF] shrink-0" />
                          {h}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Photos */}
                {item.media.length > 0 && (
                  <div>
                    <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#9A9A9A] mb-2">
                      {item.media.length} Photo{item.media.length > 1 ? 's' : ''}
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                      {item.media.slice(0, 4).map((m, mi) => (
                        <button
                          key={m.id}
                          onClick={() => openLightbox(item.media, mi)}
                          className="relative overflow-hidden border border-[#E8E8E8] dark:border-[#1E1E1E] hover:border-[#1A4BFF] dark:hover:border-[#1A4BFF] transition-colors group"
                        >
                          <img
                            src={m.url}
                            alt={m.alt}
                            className="w-16 h-12 object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                          />
                          {mi === 3 && item.media.length > 4 && (
                            <div className="absolute inset-0 bg-[#0A0A0A]/70 flex items-center justify-center">
                              <span className="text-white font-mono text-xs">+{item.media.length - 4}</span>
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-24 font-mono text-sm text-[#9A9A9A]">No items in this category.</div>
        )}
      </div>

      {lightboxImages && (
        <ImageLightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          isOpen={true}
          onClose={() => setLightboxImages(null)}
          onNavigate={(i) => setLightboxIndex(i)}
        />
      )}
    </section>
  );
};
