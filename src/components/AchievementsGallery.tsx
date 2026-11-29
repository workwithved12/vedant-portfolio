import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';
import type { GalleryMedia } from '../data/portfolioData';

type FilterKey = 'ALL' | 'HACKATHONS' | 'CERTIFICATIONS' | 'EVENTS' | 'SPEAKING';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'ALL', label: 'All' },
  { key: 'HACKATHONS', label: 'Hackathons' },
  { key: 'CERTIFICATIONS', label: 'Certifications' },
  { key: 'EVENTS', label: 'Tech Events' },
  { key: 'SPEAKING', label: 'Speaking' },
];

const categoryMap: Record<string, FilterKey> = {
  'Hackathons & Competitions': 'HACKATHONS',
  Certifications: 'CERTIFICATIONS',
  'Tech Events & Summits': 'EVENTS',
  'Speaking & Recognition': 'SPEAKING',
};

function mediaToLightbox(
  media: GalleryMedia[],
  category: string,
  date: string,
  organization: string
): LightboxImage[] {
  return media.map((m) => ({
    url: m.url,
    caption: m.caption,
    alt: m.alt,
    category,
    date,
    organization,
    isCertificate: m.isCertificate,
  }));
}

export const AchievementsGallery = () => {
  const { achievementsAndExperiences } = PORTFOLIO_DATA;
  const [activeFilter, setActiveFilter] = useState<FilterKey>('ALL');
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Showcase only entries backed by verified local photographs (SUNHACKS 2025 lives in Leadership #ecosystem)
  const photoBackedItems = achievementsAndExperiences.filter(
    (item) => item.id !== 'sunhacks-2025-leadership'
  );

  const filtered =
    activeFilter === 'ALL'
      ? photoBackedItems
      : photoBackedItems.filter((a) => categoryMap[a.category] === activeFilter);

  const openLightbox = (
    media: GalleryMedia[],
    index: number,
    category: string,
    date: string,
    organization: string
  ) => {
    setLightboxImages(mediaToLightbox(media, category, date, organization));
    setLightboxIndex(index);
  };

  return (
    <section
      id="achievements-gallery"
      className="bg-[#0B0B0D] text-white pb-24 md:pb-36 border-b border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        {/* Minimal Editorial Filter Bar */}
        <div className="flex flex-wrap items-center gap-6 md:gap-8 pt-6 pb-12 mb-16 border-b border-white/10">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`relative pb-2 text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-neutral-500 hover:text-neutral-200'
                }`}
              >
                {f.label}
                {isActive && (
                  <motion.span
                    layoutId="achievements-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3B82F6]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Alternating Large Editorial Showcases */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="space-y-28 md:space-y-36"
          >
            {filtered.map((item, idx) => {
              const imageOnLeft = idx % 2 === 0;
              const leadPhoto = item.media[0];
              const galleryPhotos = item.media.slice(1);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="space-y-8 md:space-y-10"
                >
                  {/* Primary Alternating Feature: Large Image + Editorial Details */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                    {/* Lead Photograph */}
                    {leadPhoto && (
                      <div
                        className={`lg:col-span-7 ${
                          imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            openLightbox(
                              item.media,
                              0,
                              item.category,
                              item.date,
                              item.organization
                            )
                          }
                          className="group relative block w-full overflow-hidden rounded-xl bg-[#141519] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={leadPhoto.url}
                              alt={leadPhoto.alt}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/70 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            <Maximize2 size={13} className="text-[#3B82F6]" />
                            <span>Expand</span>
                          </div>
                        </button>
                        <p className="mt-3 text-xs text-neutral-500">
                          {leadPhoto.caption}
                        </p>
                      </div>
                    )}

                    {/* Editorial Details */}
                    <div
                      className={`lg:col-span-5 ${
                        imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
                        {item.category} · {item.date}
                      </div>

                      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12] mb-4">
                        {item.title}
                      </h3>

                      <p className="text-sm font-medium text-neutral-300 mb-4">
                        {item.subtitle}
                      </p>

                      <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-7">
                        {item.description}
                      </p>

                      {/* Clean Certificate Metadata (no cluttered boxes) */}
                      {item.certificateDetails && (
                        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 pt-6 mb-7 border-t border-white/10 text-xs">
                          <div>
                            <dt className="text-neutral-500 mb-0.5">Issuer</dt>
                            <dd className="text-neutral-200 font-medium">
                              {item.certificateDetails.issuer}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-neutral-500 mb-0.5">Date</dt>
                            <dd className="text-neutral-200 font-medium">
                              {item.certificateDetails.completionDate}
                            </dd>
                          </div>
                          {item.certificateDetails.poweredBy && (
                            <div>
                              <dt className="text-neutral-500 mb-0.5">Powered By</dt>
                              <dd className="text-neutral-200 font-medium">
                                {item.certificateDetails.poweredBy}
                              </dd>
                            </div>
                          )}
                          {item.certificateDetails.certificateId && (
                            <div>
                              <dt className="text-neutral-500 mb-0.5">
                                Certificate Code
                              </dt>
                              <dd className="font-mono text-[#3B82F6] font-medium">
                                {item.certificateDetails.certificateId}
                              </dd>
                            </div>
                          )}
                          {item.id === 'power-bi-microsoft' && (
                            <div className="col-span-2 pt-2 text-[11px] text-neutral-500">
                              Course completion certificate issued by Simplilearn SkillUp (not an official Microsoft certification).
                            </div>
                          )}
                        </dl>
                      )}

                      {/* Key Highlights — Clean Typographic List */}
                      {item.keyHighlights.length > 0 && (
                        <ul className="space-y-2 pt-5 border-t border-white/10 text-xs sm:text-sm text-neutral-300">
                          {item.keyHighlights.slice(0, 3).map((highlight, hi) => (
                            <li key={hi} className="flex items-start gap-3">
                              <span className="mt-2 w-1.5 h-[1px] bg-[#3B82F6] shrink-0" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Secondary Large Photo Gallery Grid (2–3 large photos) */}
                  {galleryPhotos.length > 0 && (
                    <div
                      className={`grid gap-6 ${
                        galleryPhotos.length === 1
                          ? 'grid-cols-1 md:grid-cols-2'
                          : galleryPhotos.length === 2
                          ? 'grid-cols-1 md:grid-cols-2'
                          : 'grid-cols-1 md:grid-cols-3'
                      }`}
                    >
                      {galleryPhotos.map((photo, pi) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() =>
                            openLightbox(
                              item.media,
                              pi + 1,
                              item.category,
                              item.date,
                              item.organization
                            )
                          }
                          className="group relative block w-full overflow-hidden rounded-xl bg-[#141519] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={photo.url}
                              alt={photo.alt}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            <span className="text-xs font-medium text-white truncate">
                              {photo.caption}
                            </span>
                            <Maximize2
                              size={14}
                              className="text-[#3B82F6] shrink-0"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Subtle Pointer to Leadership Role (SUNHACKS 2025) */}
        <div className="mt-24 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-1">
              Leadership &amp; Community Roles
            </p>
            <p className="text-sm text-neutral-300">
              SUNHACKS 2025 (Core Team Member — Tech Lead) &amp; Team Nest are detailed in the Leadership section below.
            </p>
          </div>
          <a
            href="#ecosystem"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#3B82F6] hover:text-white transition-colors shrink-0"
          >
            <span>View Leadership</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      {/* Full-Screen Lightbox */}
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
