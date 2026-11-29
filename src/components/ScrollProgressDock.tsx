import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useCursor } from '../context/CursorContext';

const SECTIONS = [
  { id: 'top', label: 'Hero', href: '#' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'ecosystem', label: 'Ecosystem', href: '#ecosystem' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ScrollProgressDock = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState('Hero');
  const [visible, setVisible] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollPercent(percent);
      setVisible(scrollTop > 180);

      // Determine active section
      let current = 'Hero';
      for (const sec of SECTIONS) {
        if (sec.id === 'top') continue;
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = sec.label;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-3 px-4 py-2 rounded-full bg-white/85 dark:bg-[#12141C]/85 backdrop-blur-md border border-neutral-200/80 dark:border-neutral-800/80 shadow-xl transition-all duration-300">
      {/* Live Section Indicator */}
      <div className="flex items-center gap-2 pr-3 border-r border-neutral-200 dark:border-neutral-800">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">
          {activeSection}
        </span>
      </div>

      {/* Scroll Percentage */}
      <span className="text-[11px] font-mono font-semibold text-neutral-500 dark:text-neutral-400 w-9 text-right">
        {scrollPercent}%
      </span>

      {/* Quick Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onMouseEnter={() => setCursor('TOP ↑')}
        onMouseLeave={resetCursor}
        aria-label="Scroll to top"
        className="p-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 hover:scale-110 transition-transform"
      >
        <ArrowUp size={13} />
      </button>
    </div>
  );
};
