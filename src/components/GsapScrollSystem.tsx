import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const GsapScrollSystem = () => {
  useEffect(() => {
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

      // 2. Parallax Background Orbs
      gsap.utils.toArray<HTMLElement>('.gsap-parallax-slow').forEach((el) => {
        gsap.to(el, {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        });
      });

      // 3. Smooth Scroll-Triggered Section Reveals
      gsap.utils.toArray<HTMLElement>('main > section').forEach((section, index) => {
        if (index === 0) return; // Hero is immediately visible on load
        gsap.fromTo(
          section,
          { opacity: 0.85, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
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
        className="gsap-scroll-progress h-full w-full bg-gradient-to-r from-amber-500 via-orange-500 to-blue-500 origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};
