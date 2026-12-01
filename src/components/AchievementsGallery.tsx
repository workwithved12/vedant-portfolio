"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Images } from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';
import type { LightboxImage } from './ImageLightbox';
import { CardHandGallery, type FanCardItem } from './ui/card-hand-gallery';

gsap.registerPlugin(ScrollTrigger);

interface AchievementCard {
  num: string;
  category: string;
  title: string;
  subtitle: string;
  issuer: string;
  year: string;
  desc: string;
  note?: string;
  primaryImage: LightboxImage;
  gallery: LightboxImage[];
}

const ACHIEVEMENT_CARDS: AchievementCard[] = [
  {
    num: '01',
    category: 'HACKATHONS · CERTIFICATE',
    title: 'Smart India Hackathon 2026',
    subtitle: 'Institute-Level Selection Round',
    issuer: 'Parul University · SIH 2026',
    year: '2026',
    desc: 'Awarded participation certificate for the Smart India Hackathon 2026 Institute-Level Internal Hackathon at Parul University.',
    primaryImage: {
      url: '/achievements/sih-2026-certificate.jpg',
      caption: 'Smart India Hackathon 2026 — Participation Certificate',
      alt: 'SIH 2026 Institute-Level Participation Certificate awarded to Vedant Kisan Lokhande',
      isCertificate: true,
      organization: 'Parul University / SIH 2026',
      date: '2026',
      category: 'Hackathons & Competitions',
    },
    gallery: [
      {
        url: '/achievements/sih-2026-certificate.jpg',
        caption: 'Smart India Hackathon 2026 — Participation Certificate',
        alt: 'SIH 2026 Institute-Level Participation Certificate',
        isCertificate: true,
        organization: 'Parul University / SIH 2026',
        date: '2026',
        category: 'Hackathons & Competitions',
      },
      {
        url: '/achievements/sih-2026-event.jpg',
        caption: 'SIH 2026 — Parul University Arena',
        alt: 'Smart India Hackathon 2026 event at Parul University',
        organization: 'Parul University',
        date: '2026',
        category: 'Hackathons & Competitions',
      },
      {
        url: '/achievements/sih-2026-team.jpg',
        caption: 'SIH 2026 — Team Sprint',
        alt: 'Team collaborating on laptops during SIH 2026 internal round',
        organization: 'Parul University',
        date: '2026',
        category: 'Hackathons & Competitions',
      },
    ],
  },
  {
    num: '02',
    category: 'HACKATHONS · LIVE SPRINT',
    title: 'SIH 2026 Team & Arena',
    subtitle: 'Rapid MVP & Engineering Build',
    issuer: 'Parul University Campus',
    year: '2026',
    desc: 'Collaborated under competition time constraints to architect, build, and pitch working prototypes before the evaluation panel.',
    primaryImage: {
      url: '/achievements/sih-2026-team.jpg',
      caption: 'SIH 2026 — Engineering Team Sprint',
      alt: 'Vedant Lokhande and team building during Smart India Hackathon 2026',
      organization: 'Parul University',
      date: '2026',
      category: 'Hackathons & Competitions',
    },
    gallery: [
      {
        url: '/achievements/sih-2026-team.jpg',
        caption: 'SIH 2026 — Engineering Team Sprint',
        alt: 'Vedant Lokhande and team building during Smart India Hackathon 2026',
        organization: 'Parul University',
        date: '2026',
        category: 'Hackathons & Competitions',
      },
      {
        url: '/achievements/sih-2026-event.jpg',
        caption: 'SIH 2026 — Event & Pitch Session',
        alt: 'Smart India Hackathon 2026 event session at Parul University',
        organization: 'Parul University',
        date: '2026',
        category: 'Hackathons & Competitions',
      },
    ],
  },
  {
    num: '03',
    category: 'CERTIFICATION · BI',
    title: 'Power BI for Beginners',
    subtitle: 'Powered by Microsoft · Code 11064082',
    issuer: 'Simplilearn SkillUp',
    year: '21 Nov 2026',
    desc: 'Completed business intelligence fundamentals covering data modeling, DAX queries, and interactive dashboard visualization.',
    note: 'Simplilearn SkillUp course completion certificate (powered by Microsoft), not an official Microsoft certification.',
    primaryImage: {
      url: '/achievements/power-bi-certificate.jpg',
      caption: 'Power BI for Beginners — Simplilearn SkillUp (Powered by Microsoft)',
      alt: 'Power BI for Beginners Certificate issued to Vedant Kisan Lokhande',
      isCertificate: true,
      organization: 'Simplilearn SkillUp · Powered by Microsoft',
      date: '21 November 2026',
      category: 'Certifications',
    },
    gallery: [
      {
        url: '/achievements/power-bi-certificate.jpg',
        caption: 'Power BI for Beginners — Simplilearn SkillUp (Powered by Microsoft)',
        alt: 'Power BI for Beginners Certificate issued to Vedant Kisan Lokhande',
        isCertificate: true,
        organization: 'Simplilearn SkillUp · Powered by Microsoft',
        date: '21 November 2026',
        category: 'Certifications',
      },
    ],
  },
  {
    num: '04',
    category: 'TECH SUMMIT · KEYNOTES',
    title: 'Mumbai Tech Week',
    subtitle: 'Industry Networking & Sessions',
    issuer: 'Mumbai, India',
    year: '2025',
    desc: 'Engaged with startup founders, engineers, and community leaders across AI keynotes, developer tooling talks, and summit floors.',
    primaryImage: {
      url: '/achievements/mumbai-tech-week-1.jpg',
      caption: 'Mumbai Tech Week — Summit & Keynotes',
      alt: 'Mumbai Tech Week networking and keynote sessions',
      organization: 'Mumbai Tech Week',
      date: '2025',
      category: 'Tech Events & Summits',
    },
    gallery: [
      {
        url: '/achievements/mumbai-tech-week-1.jpg',
        caption: 'Mumbai Tech Week — Summit & Keynotes',
        alt: 'Mumbai Tech Week networking and keynote sessions',
        organization: 'Mumbai Tech Week',
        date: '2025',
        category: 'Tech Events & Summits',
      },
      {
        url: '/achievements/mumbai-tech-week-2.jpg',
        caption: 'Mumbai Tech Week — Stage Backdrop',
        alt: 'At Mumbai Tech Week community stage wall',
        organization: 'Mumbai Tech Week',
        date: '2025',
        category: 'Tech Events & Summits',
      },
      {
        url: '/achievements/mumbai-tech-week-3.jpg',
        caption: 'Mumbai Tech Week — Partner Wall',
        alt: 'Networking at Mumbai Tech Week partner showcase',
        organization: 'Mumbai Tech Week',
        date: '2025',
        category: 'Tech Events & Summits',
      },
    ],
  },
  {
    num: '05',
    category: 'COMMUNITY · MEETUPS',
    title: 'Mumbai Tech Week — Team',
    subtitle: 'Builder Community & Peer Exchange',
    issuer: 'Mumbai Tech Week · Builder Wall',
    year: '2025',
    desc: 'Collaborated with fellow developers and tech builders on site, sharing hackathon experiences and emerging AI workflows.',
    primaryImage: {
      url: '/achievements/mumbai-tech-week-team.jpg',
      caption: 'Mumbai Tech Week — Team Meetup',
      alt: 'Team photo at Mumbai Tech Week',
      organization: 'Mumbai Tech Week',
      date: '2025',
      category: 'Tech Events & Summits',
    },
    gallery: [
      {
        url: '/achievements/mumbai-tech-week-team.jpg',
        caption: 'Mumbai Tech Week — Team Meetup',
        alt: 'Team photo at Mumbai Tech Week',
        organization: 'Mumbai Tech Week',
        date: '2025',
        category: 'Tech Events & Summits',
      },
      {
        url: '/achievements/mumbai-tech-week-2.jpg',
        caption: 'Mumbai Tech Week — Venue & Stage',
        alt: 'Mumbai Tech Week venue and stage backdrop',
        organization: 'Mumbai Tech Week',
        date: '2025',
        category: 'Tech Events & Summits',
      },
      {
        url: '/achievements/mumbai-tech-week-3.jpg',
        caption: 'Mumbai Tech Week — Community Showcase',
        alt: 'Mumbai Tech Week partner and community showcase',
        organization: 'Mumbai Tech Week',
        date: '2025',
        category: 'Tech Events & Summits',
      },
    ],
  },
  {
    num: '06',
    category: 'SPEAKING · RECOGNITION',
    title: 'Public Speaking & Stage',
    subtitle: 'Live Demos & Community Recognition',
    issuer: 'Tech Summits & Hackathon Stages',
    year: '2024–2026',
    desc: 'Delivered live technical walkthroughs, defended data & AI architectures in Q&A, and received stage recognition with fellow builders.',
    primaryImage: {
      url: '/achievements/speaking-stage-1.jpg',
      caption: 'Live Stage Presentation & Technical Demo',
      alt: 'Delivering technical stage presentation',
      organization: 'Technology Community',
      date: '2024–2026',
      category: 'Speaking & Recognition',
    },
    gallery: [
      {
        url: '/achievements/speaking-stage-1.jpg',
        caption: 'Live Stage Presentation & Technical Demo',
        alt: 'Delivering technical stage presentation',
        organization: 'Technology Community',
        date: '2024–2026',
        category: 'Speaking & Recognition',
      },
      {
        url: '/achievements/speaking-recognition.jpg',
        caption: 'Stage Recognition & Community Award',
        alt: 'Recognition moment on stage at tech event',
        organization: 'Technology Community',
        date: '2024–2026',
        category: 'Speaking & Recognition',
      },
      {
        url: '/achievements/speaking-group.jpg',
        caption: 'Stage Group & Certificate Presentation',
        alt: 'Group photo on stage with fellow participants',
        organization: 'Technology Community',
        date: '2024–2026',
        category: 'Speaking & Recognition',
      },
    ],
  },
];

const ALL_ARCHIVE_IMAGES: LightboxImage[] = [
  { url: '/achievements/sih-2026-certificate.jpg', caption: 'SIH 2026 Participation Certificate', alt: 'SIH 2026 Participation Certificate', isCertificate: true, organization: 'Parul University', date: '2026', category: 'Hackathons' },
  { url: '/achievements/sih-2026-team.jpg', caption: 'SIH 2026 Team Sprint', alt: 'SIH 2026 Engineering Team Sprint', organization: 'Parul University', date: '2026', category: 'Hackathons' },
  { url: '/achievements/sih-2026-event.jpg', caption: 'SIH 2026 Arena & Pitch', alt: 'SIH 2026 Event at Parul University', organization: 'Parul University', date: '2026', category: 'Hackathons' },
  { url: '/achievements/power-bi-certificate.jpg', caption: 'Power BI for Beginners Certificate', alt: 'Power BI Certificate — Simplilearn SkillUp', isCertificate: true, organization: 'Simplilearn SkillUp · Microsoft', date: '21 Nov 2026', category: 'Certifications' },
  { url: '/achievements/mumbai-tech-week-1.jpg', caption: 'Mumbai Tech Week Keynotes', alt: 'Mumbai Tech Week Keynotes & Networking', organization: 'Mumbai Tech Week', date: '2025', category: 'Tech Summit' },
  { url: '/achievements/mumbai-tech-week-team.jpg', caption: 'Mumbai Tech Week Team', alt: 'Mumbai Tech Week Builder Team', organization: 'Mumbai Tech Week', date: '2025', category: 'Tech Summit' },
  { url: '/achievements/mumbai-tech-week-2.jpg', caption: 'Mumbai Tech Week Stage', alt: 'Mumbai Tech Week Stage Wall', organization: 'Mumbai Tech Week', date: '2025', category: 'Tech Summit' },
  { url: '/achievements/mumbai-tech-week-3.jpg', caption: 'Mumbai Tech Week Partners', alt: 'Mumbai Tech Week Partner Wall', organization: 'Mumbai Tech Week', date: '2025', category: 'Tech Summit' },
  { url: '/achievements/speaking-stage-1.jpg', caption: 'Stage Technical Demo', alt: 'Live Stage Technical Presentation', organization: 'Tech Community', date: '2024–2026', category: 'Speaking' },
  { url: '/achievements/speaking-recognition.jpg', caption: 'Stage Recognition', alt: 'Community Recognition on Stage', organization: 'Tech Community', date: '2024–2026', category: 'Speaking' },
  { url: '/achievements/speaking-group.jpg', caption: 'Stage Group Photo', alt: 'Stage Group & Certificate Presentation', organization: 'Tech Community', date: '2024–2026', category: 'Speaking' },
];

const FAN_CARDS: FanCardItem[] = [
  {
    id: 'sih-2026-cert',
    src: '/achievements/sih-2026-certificate.jpg',
    title: 'SIH 2026 Certificate',
    description:
      'Smart India Hackathon 2026 Institute-Level Internal Selection Round participation certificate awarded at Parul University.',
    fit: 'contain',
  },
  {
    id: 'sih-2026-team',
    src: '/achievements/sih-2026-team.jpg',
    title: 'SIH 2026 Team Sprint',
    description:
      'Rapid MVP scoping, collaborative coding, and live architecture build during the Parul University hackathon round.',
    fit: 'cover',
  },
  {
    id: 'power-bi-cert',
    src: '/achievements/power-bi-certificate.jpg',
    title: 'Power BI Certification',
    description:
      'Power BI for Beginners course completion via Simplilearn SkillUp, powered by Microsoft (Certificate Code: 11064082).',
    fit: 'contain',
  },
  {
    id: 'mumbai-tech-week',
    src: '/achievements/mumbai-tech-week-1.jpg',
    title: 'Mumbai Tech Week',
    description:
      'Keynote sessions and in-person networking with startup founders, AI engineers, and builder communities.',
    fit: 'cover',
  },
  {
    id: 'mtw-team',
    src: '/achievements/mumbai-tech-week-team.jpg',
    title: 'Builder Community',
    description:
      'Team meetup and peer technical exchange on site at Mumbai Tech Week.',
    fit: 'cover',
  },
  {
    id: 'speaking-stage',
    src: '/achievements/speaking-stage-1.jpg',
    title: 'Stage Presentations',
    description:
      'Delivering live technical demos and system walkthroughs across university summits and competition stages.',
    fit: 'cover',
  },
  {
    id: 'speaking-recognition',
    src: '/achievements/speaking-recognition.jpg',
    title: 'Stage Recognition',
    description:
      'Community acknowledgment and certificate presentation alongside fellow builders.',
    fit: 'cover',
  },
];

export const AchievementsGallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const header = root.querySelector<HTMLElement>('.achievements-header');
      if (header) {
        gsap.set(header, { opacity: 0, y: 28 });
        ScrollTrigger.create({
          trigger: header,
          start: 'top 90%',
          end: 'bottom 8%',
          onEnter: () => gsap.to(header, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', overwrite: 'auto' }),
          onLeave: () => gsap.to(header, { opacity: 0, y: -24, duration: 0.4, ease: 'power2.in', overwrite: 'auto' }),
          onEnterBack: () => gsap.to(header, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', overwrite: 'auto' }),
          onLeaveBack: () => gsap.to(header, { opacity: 0, y: 28, duration: 0.4, ease: 'power2.in', overwrite: 'auto' }),
        });
      }

      const fanShowcase = root.querySelector<HTMLElement>('.achievements-fan-showcase');
      if (fanShowcase) {
        gsap.set(fanShowcase, { opacity: 0, y: 36, scale: 0.98 });
        ScrollTrigger.create({
          trigger: fanShowcase,
          start: 'top 88%',
          end: 'bottom 10%',
          onEnter: () =>
            gsap.to(fanShowcase, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }),
          onLeave: () =>
            gsap.to(fanShowcase, { opacity: 0, y: -26, scale: 0.98, duration: 0.45, ease: 'power2.in', overwrite: 'auto' }),
          onEnterBack: () =>
            gsap.to(fanShowcase, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }),
          onLeaveBack: () =>
            gsap.to(fanShowcase, { opacity: 0, y: 36, scale: 0.98, duration: 0.45, ease: 'power2.in', overwrite: 'auto' }),
        });
      }

      const cards = gsap.utils.toArray<HTMLElement>('.achievement-grid-card', root);
      cards.forEach((card, index) => {
        const colDelay = (index % 3) * 0.08;
        gsap.set(card, { opacity: 0, y: 44, scale: 0.96 });

        ScrollTrigger.create({
          trigger: card,
          start: 'top 90%',
          end: 'bottom 10%',
          onEnter: () =>
            gsap.to(card, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              delay: colDelay,
              ease: 'power3.out',
              overwrite: 'auto',
            }),
          onLeave: () =>
            gsap.to(card, {
              opacity: 0,
              y: -30,
              scale: 0.97,
              duration: 0.45,
              ease: 'power2.in',
              overwrite: 'auto',
            }),
          onEnterBack: () =>
            gsap.to(card, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              delay: colDelay,
              ease: 'power3.out',
              overwrite: 'auto',
            }),
          onLeaveBack: () =>
            gsap.to(card, {
              opacity: 0,
              y: 44,
              scale: 0.96,
              duration: 0.45,
              ease: 'power2.in',
              overwrite: 'auto',
            }),
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const openGallery = (images: LightboxImage[], index = 0) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="py-24 md:py-32 px-6 sm:px-12 bg-[#141414]/80 border-t border-[#262626]"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="achievements-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#262626]">
          <div>
            <div className="text-[#D4D4D4] text-xs font-mono uppercase tracking-widest mb-3">
              — 05 / ACHIEVEMENTS, CERTIFICATIONS &amp; EVENTS
            </div>
            <h2
              className="font-['Anton'] text-[#F2F2F2] leading-[0.92] uppercase"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)', letterSpacing: '-0.02em' }}
            >
              PROOF OF WORK.<br />
              <span className="text-[#8E8E8E]">NOT JUST WORDS.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-[#8E8E8E]">
            <span>06 SECTIONS</span>
            <span className="text-[#262626]">·</span>
            <span>11 ARCHIVE FRAMES</span>
          </div>
        </div>

        {/* 21st.dev Card Hand Gallery */}
        <div className="achievements-fan-showcase mb-14 border border-[#262626] bg-[#0D0D0D]/80 px-5 sm:px-10 py-8 sm:py-10">
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-[#262626]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F2F2F2] animate-pulse" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#8E8E8E]">
                INTERACTIVE ARCHIVE · CLICK OR DRAG A CARD UP TO SELECT
              </span>
            </div>
            <span className="hidden sm:block font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E]">
              CLICK ACTIVE CARD TO ZOOM
            </span>
          </div>

          <CardHandGallery
            cards={FAN_CARDS}
            cardWidth={310}
            className="max-w-6xl mx-auto pt-4"
            onActiveClick={(card) => {
              const idx = ALL_ARCHIVE_IMAGES.findIndex((img) => img.url === card.src);
              openGallery(ALL_ARCHIVE_IMAGES, idx >= 0 ? idx : 0);
            }}
          />
        </div>

        {/* 6-Section Editorial Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENT_CARDS.map((card) => (
            <article
              key={card.num}
              className="achievement-grid-card group flex flex-col border border-[#262626] bg-[#0D0D0D]/90 hover:border-white/40 transition-colors"
            >
              {/* Card Top Meta */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#262626]">
                <div className="flex items-center gap-2.5">
                  <span className="font-['Anton'] text-lg text-[#F2F2F2] leading-none">{card.num}</span>
                  <span className="text-[#262626]">/</span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#D4D4D4]">
                    {card.category}
                  </span>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E]">
                  {card.year}
                </span>
              </div>

              {/* Clean Primary Image (no overlapping badges) */}
              <button
                type="button"
                onClick={() => openGallery(card.gallery, 0)}
                className="relative w-full aspect-[16/10] overflow-hidden bg-[#141414] border-b border-[#262626] block text-left"
                aria-label={`Open ${card.title} full view`}
              >
                <img
                  src={card.primaryImage.url}
                  alt={card.primaryImage.alt}
                  className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.04] ${
                    card.primaryImage.isCertificate
                      ? 'object-contain bg-[#111111] p-2'
                      : 'object-cover object-top'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors" />
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-widest bg-[#0D0D0D]/90 text-[#F2F2F2] border border-white/25 px-2.5 py-1">
                    EXPAND <ArrowUpRight size={11} />
                  </span>
                </div>
              </button>

              {/* Multi-image Thumbnail Strip (shows all images cleanly) */}
              {card.gallery.length > 1 && (
                <div
                  className={`grid gap-1 p-1.5 bg-[#0D0D0D] border-b border-[#262626] ${
                    card.gallery.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {card.gallery.map((img, gi) => (
                    <button
                      key={`${card.num}-${img.url}-${gi}`}
                      type="button"
                      onClick={() => openGallery(card.gallery, gi)}
                      className="relative aspect-[16/10] overflow-hidden border border-[#262626] hover:border-[#F2F2F2] transition-colors group/thumb"
                      aria-label={`View ${img.caption}`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Card Body */}
              <div className="flex-1 flex flex-col justify-between p-5">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#8E8E8E] mb-1.5">
                    {card.issuer}
                  </div>
                  <h3 className="text-lg font-bold text-[#F2F2F2] leading-snug mb-1 group-hover:text-white transition-colors">
                    {card.title}
                  </h3>
                  <div className="text-xs font-medium text-[#D4D4D4] mb-3">
                    {card.subtitle}
                  </div>
                  <p className="text-xs text-[#9A9A9A] leading-relaxed mb-4">
                    {card.desc}
                  </p>
                  {card.note && (
                    <p className="text-[11px] text-[#8E8E8E]/75 italic leading-relaxed mb-4">
                      {card.note}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-[#262626] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => openGallery(card.gallery, 0)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#F2F2F2] hover:text-white transition-colors"
                  >
                    <Images size={12} />
                    <span>
                      {card.gallery.length > 1
                        ? `VIEW ALL ${card.gallery.length} PHOTOS`
                        : 'VIEW CERTIFICATE'}
                    </span>
                    <span>→</span>
                  </button>
                  <span className="font-mono text-[9px] text-[#8E8E8E]">
                    #{card.num}
                  </span>
                </div>
              </div>
            </article>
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
