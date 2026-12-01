import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const GsapScrollSystem = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // 1. Top Scroll Progress Bar (Scrubbed 0 -> 100%)
      gsap.to('.gsap-scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });

      // 2. Scrubbed Parallax on Giant Display Words ("VISION", "DATA & AI", etc.)
      gsap.utils.toArray<HTMLElement>('.font-display').forEach((el, i) => {
        if (i === 0) return; // Skip hero H1
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -35 : 35, opacity: 0.85 },
          {
            x: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'top 35%',
              scrub: 0.8,
            },
          }
        );
      });

      // 3. Smooth Scroll-Triggered Section Entrances
      gsap.utils.toArray<HTMLElement>('main > section').forEach((section, index) => {
        if (index === 0) return;
        gsap.fromTo(
          section,
          { opacity: 0.9, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // 4. Subtle Parallax Lift on Cards & Grid Blocks on Every Scroll
      gsap.utils
        .toArray<HTMLElement>('main section:not(#achievements) p, main section form, main section .divide-y > div')
        .forEach((item) => {
          gsap.fromTo(
            item,
            { y: 18, opacity: 0.7 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent">
      <div
        className="gsap-scroll-progress h-full w-full bg-gradient-to-r from-[#525252] via-[#A3A3A3] to-[#F2F2F2] origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};
