import { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_URL } from '../data/portfolioData';
import { ImageLightbox, type LightboxImage } from './ImageLightbox';

const JOURNEY_PHOTOS: LightboxImage[] = [
  {
    url: '/vedant-lokhande-og.jpg',
    caption: 'Personal Style & Editorial Portrait',
    alt: 'Vedant Kisan Lokhande portrait',
    category: 'Style & Identity',
    date: '2026',
  },
  {
    url: '/achievements/speaking-stage-1.jpg',
    caption: 'Stage Presentation — Gemini Walkthrough',
    alt: 'Vedant presenting Gemini on stage',
    category: 'Stage & Content',
    date: '2025 — 2026',
  },
  {
    url: '/achievements/mumbai-tech-week-1.jpg',
    caption: 'Mumbai Tech Week — Community & Swag',
    alt: 'Mumbai Tech Week team photo',
    category: 'Tech Events',
    date: '2026',
  },
  {
    url: '/achievements/speaking-recognition.jpg',
    caption: 'On-Stage Recognition & Certificate Handover',
    alt: 'Stage recognition ceremony',
    category: 'Recognition',
    date: '2025 — 2026',
  },
  {
    url: '/achievements/mumbai-tech-week-2.jpg',
    caption: 'Mumbai Tech Week — Backdrop & Networking',
    alt: 'Mumbai Tech Week networking photo',
    category: 'Networking',
    date: '2026',
  },
  {
    url: '/achievements/speaking-group.jpg',
    caption: 'Collaborative Stage Group Moment',
    alt: 'Group photo with certificates on stage',
    category: 'Community',
    date: '2025 — 2026',
  },
];

export const CreativeJourney = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const openAt = (index: number) => {
    setLightboxIdx(index);
    setLightboxOpen(true);
  };

  return (
    <section
      id="journey"
      className="py-24 md:py-32 px-4 sm:px-8 bg-[#F4F4F6] dark:bg-[#0D0E12]"
    >
      <div className="max-w-[1240px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#0F4CFF] dark:text-[#4D7CFF] mb-3">
              Creative Journey
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A] dark:text-white leading-[1.08]">
              Style, Stage &amp; Tech Culture
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed">
              Fashion &amp; personal style, stage presentations, content creation, reels, and in-person networking across technology events.
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/15 text-xs font-medium text-[#0A0A0A] dark:text-white hover:border-[#0F4CFF] hover:text-[#0F4CFF] transition-colors self-start md:self-auto"
          >
            <span>Instagram Reels &amp; Visuals</span>
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {/* Editorial Photography Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Feature Portrait */}
          <motion.button
            type="button"
            onClick={() => openAt(0)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-5 group relative overflow-hidden rounded-[26px] bg-neutral-200 dark:bg-neutral-900 text-left shadow-lg"
          >
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={JOURNEY_PHOTOS[0].url}
                alt={JOURNEY_PHOTOS[0].alt}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                  Personal Style · 2026
                </div>
                <div className="text-base font-semibold">
                  {JOURNEY_PHOTOS[0].caption}
                </div>
              </div>
              <Maximize2 size={15} className="text-white/80" />
            </div>
          </motion.button>

          {/* Right 7 Cols: 2x2 Editorial Grid + Wide Bottom Frame */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {JOURNEY_PHOTOS.slice(1, 5).map((photo, idx) => (
              <motion.button
                key={photo.url}
                type="button"
                onClick={() => openAt(idx + 1)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative overflow-hidden rounded-[22px] bg-neutral-200 dark:bg-neutral-900 text-left shadow-md"
              >
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
                      {photo.category}
                    </div>
                    <div className="text-xs sm:text-sm font-medium">
                      {photo.caption}
                    </div>
                  </div>
                  <Maximize2 size={13} className="text-white/80 shrink-0" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        images={JOURNEY_PHOTOS}
        currentIndex={lightboxIdx}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(i) => setLightboxIdx(i)}
      />
    </section>
  );
};
