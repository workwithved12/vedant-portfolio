import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Calendar, Tag, ShieldCheck, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface LightboxImage {
  url: string;
  caption: string;
  alt: string;
  category?: string;
  date?: string;
  organization?: string;
  isCertificate?: boolean;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const ImageLightbox = ({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: ImageLightboxProps) => {
  const [zoomLevel, setZoomLevel] = useState(1);

  // Reset zoom on index change
  useEffect(() => {
    setZoomLevel(1);
  }, [currentIndex]);

  // Keyboard navigation & escape close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onNavigate((currentIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || images.length === 0) return null;

  const currentItem = images[currentIndex];

  const handleNext = () => {
    onNavigate((currentIndex + 1) % images.length);
  };

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const toggleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.6 : 1));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-950/90 dark:bg-black/95 backdrop-blur-md cursor-pointer transition-opacity"
        />

        {/* Top Control Bar */}
        <div className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between text-white pointer-events-auto">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
              {currentIndex + 1} / {images.length}
            </span>
            {currentItem?.isCertificate && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <ShieldCheck size={13} />
                <span>Verified Certificate</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleZoom}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-md"
              title={zoomLevel > 1 ? "Zoom Out" : "Zoom In"}
              aria-label="Toggle zoom"
            >
              {zoomLevel > 1 ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
            </button>
            {currentItem?.url && (
              <a
                href={currentItem.url}
                download
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-md"
                title="Open / Download Full Image"
                aria-label="Download image"
              >
                <Download size={18} />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/10 hover:bg-rose-500/80 text-white transition-colors backdrop-blur-md"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Previous Button */}
        {images.length > 1 && (
          <button
            onClick={handlePrev}
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={handleNext}
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        )}

        {/* Modal Content */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="relative z-40 max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center p-2"
        >
          {/* Main Visual Display */}
          <div className="relative w-full max-h-[68vh] flex items-center justify-center overflow-auto rounded-2xl bg-neutral-900/60 border border-white/10 p-2 sm:p-4">
            <img
              src={currentItem.url}
              alt={currentItem.alt}
              className="max-h-[64vh] w-auto max-w-full object-contain rounded-lg transition-transform duration-300"
              style={{ transform: `scale(${zoomLevel})`, cursor: zoomLevel > 1 ? 'zoom-out' : 'zoom-in' }}
              onClick={toggleZoom}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent && !parent.querySelector('.fallback-container')) {
                  const fallback = document.createElement('div');
                  fallback.className = 'fallback-container flex flex-col items-center justify-center p-10 text-center text-white';
                  fallback.innerHTML = `
                    <div class="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-4 border border-amber-500/30">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    </div>
                    <h3 class="text-xl font-bold font-mono tracking-tight mb-2">${currentItem.caption || 'Verified Record'}</h3>
                    <p class="text-xs text-neutral-400 max-w-md font-sans leading-relaxed mb-4">${currentItem.alt}</p>
                    <span class="px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30">Original Photo Upload Ready (Drop into public/achievements)</span>
                  `;
                  parent.appendChild(fallback);
                }
              }}
            />
          </div>

          {/* Caption & Metadata Bar */}
          <div className="w-full mt-3 p-4 rounded-xl bg-neutral-900/80 backdrop-blur-md border border-white/10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-sm sm:text-base font-bold font-sans tracking-tight">
                {currentItem.caption}
              </h4>
              <p className="text-xs text-neutral-400 font-sans mt-0.5 line-clamp-2">
                {currentItem.alt}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
              {currentItem.category && (
                <span className="flex items-center gap-1 text-[11px] font-mono text-neutral-300 px-2.5 py-0.5 rounded-md bg-white/10">
                  <Tag size={12} className="text-amber-400" />
                  <span>{currentItem.category}</span>
                </span>
              )}
              {currentItem.date && (
                <span className="flex items-center gap-1 text-[11px] font-mono text-neutral-300 px-2.5 py-0.5 rounded-md bg-white/10">
                  <Calendar size={12} className="text-blue-400" />
                  <span>{currentItem.date}</span>
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
