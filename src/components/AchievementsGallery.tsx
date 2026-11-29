import { useState, useRef } from 'react';
import { 
  Award, 
  Calendar, 
  ShieldCheck, 
  Image as ImageIcon, 
  Upload, 
  Sparkles, 
  MapPin, 
  CheckCircle2, 
  Maximize2,
  FileText,
  Users,
  Mic,
  Trophy,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { AchievementExperience } from '../data/portfolioData';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';
import { useCursor } from '../context/CursorContext';

export const AchievementsGallery = () => {
  const { achievementsAndExperiences } = PORTFOLIO_DATA;
  const { setCursor, resetCursor } = useCursor();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  // Dynamic user uploaded custom image overrides (live in-browser preview)
  const [customMediaOverrides, setCustomMediaOverrides] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    'All',
    'Certifications',
    'Hackathons & Competitions',
    'Tech Events & Summits',
    'Speaking & Recognition'
  ];

  const filteredItems = activeCategory === 'All'
    ? achievementsAndExperiences
    : achievementsAndExperiences.filter((item) => item.category === activeCategory);

  // Open Lightbox for a specific media item
  const openItemLightbox = (item: AchievementExperience, startingIndex: number = 0) => {
    const images: LightboxImage[] = item.media.map((m) => ({
      url: customMediaOverrides[m.id] || m.url,
      caption: `${item.title} — ${m.caption}`,
      alt: m.alt,
      category: item.category,
      date: item.date,
      organization: item.organization,
      isCertificate: m.isCertificate
    }));

    setLightboxImages(images);
    setActiveImageIndex(startingIndex);
    setLightboxOpen(true);
  };

  // Open Lightbox across all available media
  const openAllMediaLightbox = (initialImageId?: string) => {
    const allImages: LightboxImage[] = [];
    let targetIndex = 0;

    achievementsAndExperiences.forEach((item) => {
      item.media.forEach((m) => {
        if (m.id === initialImageId) {
          targetIndex = allImages.length;
        }
        allImages.push({
          url: customMediaOverrides[m.id] || m.url,
          caption: `${item.title} — ${m.caption}`,
          alt: m.alt,
          category: item.category,
          date: item.date,
          organization: item.organization,
          isCertificate: m.isCertificate
        });
      });
    });

    setLightboxImages(allImages);
    setActiveImageIndex(targetIndex);
    setLightboxOpen(true);
  };

  // Handle local file uploads for instant real photo preview
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newOverrides = { ...customMediaOverrides };

    Array.from(files).forEach((file, idx) => {
      const objectUrl = URL.createObjectURL(file);
      const fileNameLower = file.name.toLowerCase();

      // Smart match by filename keywords
      if (fileNameLower.includes('power') || fileNameLower.includes('bi')) {
        newOverrides['power-bi-cert'] = objectUrl;
      } else if (fileNameLower.includes('sih') && fileNameLower.includes('cert')) {
        newOverrides['sih-cert'] = objectUrl;
      } else if (fileNameLower.includes('sih') && fileNameLower.includes('team')) {
        newOverrides['sih-team'] = objectUrl;
      } else if (fileNameLower.includes('sih')) {
        newOverrides['sih-event'] = objectUrl;
      } else if (fileNameLower.includes('mumbai') || fileNameLower.includes('tech')) {
        newOverrides['mtw-networking'] = objectUrl;
      } else if (fileNameLower.includes('speak') || fileNameLower.includes('stage')) {
        newOverrides['speaking-stage'] = objectUrl;
      } else {
        // Fallback slot assignment
        const allIds = ['sih-cert', 'power-bi-cert', 'mtw-networking', 'speaking-stage', 'sih-team', 'mtw-team', 'speaking-recog', 'sih-event'];
        const assignedId = allIds[idx % allIds.length];
        newOverrides[assignedId] = objectUrl;
      }
    });

    setCustomMediaOverrides(newOverrides);
    setUploadModalOpen(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Certifications':
        return <Award size={18} className="text-amber-500" />;
      case 'Hackathons & Competitions':
        return <Trophy size={18} className="text-orange-500" />;
      case 'Tech Events & Summits':
        return <Users size={18} className="text-blue-500" />;
      case 'Speaking & Recognition':
        return <Mic size={18} className="text-purple-500" />;
      default:
        return <Sparkles size={18} className="text-amber-400" />;
    }
  };

  return (
    <section className="py-20 md:py-32 relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-r from-amber-500/5 via-blue-500/5 to-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.24em] font-semibold text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-2">
              <ShieldCheck size={14} className="text-amber-500" />
              <span>VERIFIED MILESTONES & JOURNEY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
              Achievements, Certifications & <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-neutral-700 dark:text-neutral-300">
                real-world experiences.
              </span>
            </h2>
          </div>

          {/* Action to upload / inspect photos */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setUploadModalOpen(true)}
              onMouseEnter={() => setCursor('UPLOAD')}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/80 text-neutral-800 dark:text-neutral-200 text-xs font-mono font-semibold hover:border-amber-500 transition-colors shadow-xs"
            >
              <Upload size={14} className="text-amber-500" />
              <span>Upload / Replace Photos</span>
            </button>

            <button
              onClick={() => openAllMediaLightbox()}
              onMouseEnter={() => setCursor('GALLERY')}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-mono font-bold hover:opacity-90 transition-opacity shadow-xs"
            >
              <ImageIcon size={14} />
              <span>Open Photo Lightbox</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-neutral-200/80 dark:border-neutral-800/80">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-xs'
                  : 'bg-white/70 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Achievements & Experiences Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item, index) => {
            const hasCertificate = item.certificateDetails !== undefined;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseEnter={() => setCursor(item.cursorLabel)}
                onMouseLeave={resetCursor}
                className="group relative rounded-[34px] bg-white dark:bg-[#12141C] border border-neutral-200/90 dark:border-neutral-800 p-7 sm:p-9 shadow-xs hover:shadow-xl hover:border-neutral-400 dark:hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                        {getCategoryIcon(item.category)}
                      </div>
                      <span className="text-xs font-mono font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/40 flex items-center gap-1.5">
                        <Calendar size={12} />
                        <span>{item.date}</span>
                      </span>
                      <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                        {item.badge}
                      </span>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <div className="mb-4">
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950 dark:text-white mb-1.5 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {item.title}
                    </h3>
                    <div className="text-xs font-mono font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider flex items-center gap-2">
                      <span>{item.organization}</span>
                      {item.eventLocation && (
                        <>
                          <span className="text-neutral-300 dark:text-neutral-700">•</span>
                          <span className="flex items-center gap-1 text-neutral-500">
                            <MapPin size={12} />
                            <span>{item.eventLocation}</span>
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 mb-6">
                    {item.keyHighlights.map((hl, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-700 dark:text-neutral-300">
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Certificate Verification Box (if applicable) */}
                  {hasCertificate && item.certificateDetails && (
                    <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-900 dark:text-amber-300 mb-1">
                          <ShieldCheck size={14} className="text-amber-500" />
                          <span>Official Credential Details</span>
                        </div>
                        <div className="text-xs text-neutral-700 dark:text-neutral-300 font-mono">
                          Issued by: <span className="font-semibold">{item.certificateDetails.issuer}</span>
                          {item.certificateDetails.poweredBy && ` · Powered by ${item.certificateDetails.poweredBy}`}
                        </div>
                        <div className="text-[11px] text-neutral-500 font-mono mt-0.5">
                          Completion Date: {item.certificateDetails.completionDate}
                        </div>
                      </div>

                      <button
                        onClick={() => openItemLightbox(item, 0)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-neutral-950 font-mono text-xs font-bold hover:bg-amber-400 transition-colors shrink-0 shadow-xs"
                      >
                        <FileText size={13} />
                        <span>Inspect Certificate</span>
                      </button>
                    </div>
                  )}

                  {/* Interactive Photo Thumbnail Strip / Gallery */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                      <span>Event & Certificate Media ({item.media.length})</span>
                      <span className="text-[11px] text-amber-500 font-semibold">Click to preview full-screen</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {item.media.map((mediaItem, mediaIdx) => {
                        const effectiveUrl = customMediaOverrides[mediaItem.id] || mediaItem.url;

                        return (
                          <div
                            key={mediaItem.id}
                            onClick={() => openItemLightbox(item, mediaIdx)}
                            className="group/img relative h-28 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-700/80 cursor-pointer flex items-center justify-center"
                          >
                            <img
                              src={effectiveUrl}
                              alt={mediaItem.alt}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover/img:scale-110"
                              onError={(e) => {
                                // If local file isn't uploaded yet, render a beautiful minimal credential badge
                                const target = e.currentTarget;
                                target.style.display = 'none';
                                const parent = target.parentElement;
                                if (parent && !parent.querySelector('.thumb-fallback')) {
                                  const fallback = document.createElement('div');
                                  fallback.className = 'thumb-fallback absolute inset-0 flex flex-col items-center justify-center p-2 text-center text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800/90';
                                  fallback.innerHTML = `
                                    <div class="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center mb-1">
                                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                    </div>
                                    <span class="text-[10px] font-mono font-semibold truncate max-w-full px-1">${mediaItem.caption}</span>
                                  `;
                                  parent.appendChild(fallback);
                                }
                              }}
                            />
                            
                            {/* Hover overlay with maximize icon */}
                            <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white backdrop-blur-xs">
                              <Maximize2 size={18} />
                            </div>

                            {mediaItem.isCertificate && (
                              <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-500 text-neutral-950 shadow-xs">
                                Certificate
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-400">
                    {item.cursorLabel} · Verified Record
                  </span>

                  <button
                    onClick={() => openItemLightbox(item, 0)}
                    className="inline-flex items-center gap-1.5 font-bold text-neutral-950 dark:text-white hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                  >
                    <span>View Gallery</span>
                    <Maximize2 size={13} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* High-Definition Image & Certificate Lightbox */}
      <ImageLightbox
        images={lightboxImages}
        currentIndex={activeImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setActiveImageIndex(newIdx)}
      />

      {/* Upload & Photo Replacement Helper Modal */}
      <AnimatePresence>
        {uploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUploadModalOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-[#12141C] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 z-10 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                    <Upload size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-neutral-950 dark:text-white">
                      Upload Photos & Certificates
                    </h3>
                    <p className="text-xs text-neutral-500 font-mono">
                      Add your original event photos and certificates
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setUploadModalOpen(false)}
                  className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Direct In-Browser File Picker for Instant Preview */}
              <div className="mb-6 p-6 rounded-2xl border-2 border-dashed border-amber-500/40 bg-amber-50/30 dark:bg-amber-950/20 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center mx-auto mb-3">
                  <ImageIcon size={22} />
                </div>
                <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-1">
                  Select Photos from Your Computer
                </h4>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-4 leading-relaxed font-sans">
                  Choose your SIH 2026 certificate, Microsoft Power BI certificate, Mumbai Tech Week photos, or stage recognition photos.
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-mono font-bold hover:opacity-90 transition-opacity"
                >
                  Browse Image Files
                </button>
              </div>

              {/* Permanent Disk Placement Guide */}
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-600 dark:text-neutral-400 space-y-2">
                <div className="font-bold text-neutral-900 dark:text-white">
                  📁 Permanent File Storage Location:
                </div>
                <p className="font-sans text-[11px] leading-relaxed">
                  Drop your images into <code className="bg-neutral-200 dark:bg-neutral-800 px-1 py-0.5 rounded text-amber-600 dark:text-amber-400">public/achievements/</code> with these names to link permanently:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-[11px]">
                  <div>• <code className="text-neutral-900 dark:text-white">power-bi-certificate.png</code></div>
                  <div>• <code className="text-neutral-900 dark:text-white">sih-2026-certificate.png</code></div>
                  <div>• <code className="text-neutral-900 dark:text-white">sih-2026-team.jpg</code></div>
                  <div>• <code className="text-neutral-900 dark:text-white">mumbai-tech-week-1.jpg</code></div>
                  <div>• <code className="text-neutral-900 dark:text-white">speaking-stage-1.jpg</code></div>
                  <div>• <code className="text-neutral-900 dark:text-white">speaking-recognition.jpg</code></div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setUploadModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-mono font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
