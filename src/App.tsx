import { useState, useEffect } from 'react';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBento } from './components/AboutBento';
import { Work } from './components/Work';
import { AchievementsHeroBand } from './components/AchievementsHeroBand';
import { AchievementsGallery } from './components/AchievementsGallery';
import { EcosystemTimeline } from './components/EcosystemTimeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GsapScrollSystem } from './components/GsapScrollSystem';
import { ScrollProgressDock } from './components/ScrollProgressDock';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : false; // default: light (Swiss Design is light)
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <CursorProvider>
      <div className="min-h-screen bg-white dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-white selection:bg-[#1A4BFF] selection:text-white transition-colors duration-200 font-sans cursor-default">
        <GsapScrollSystem />
        <ScrollProgressDock />
        <CustomCursor />
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main>
          {/* 01 — Hero */}
          <Hero />
          {/* 02 — About */}
          <AboutBento />
          {/* 03 — Work */}
          <Work />
          {/* 04 — Achievements (Hero Band + Gallery) */}
          <AchievementsHeroBand />
          <AchievementsGallery />
          {/* 05 — Leadership & Community */}
          <EcosystemTimeline />
          {/* 06 — Contact */}
          <Contact />
        </main>
        <Footer />
      </div>
    </CursorProvider>
  );
}

export default App;
