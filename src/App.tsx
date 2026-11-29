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
import { CreativeJourney } from './components/CreativeJourney';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GsapScrollSystem } from './components/GsapScrollSystem';
import { ScrollProgressDock } from './components/ScrollProgressDock';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : false;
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
      <div className="min-h-screen bg-[#ECECEF] dark:bg-[#0A0B0E] text-[#0A0A0A] dark:text-white selection:bg-[#0F4CFF] selection:text-white transition-colors duration-200 font-sans cursor-default">
        <GsapScrollSystem />
        <ScrollProgressDock />
        <CustomCursor />
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main>
          <Hero />
          <AboutBento />
          <Work />
          <AchievementsHeroBand />
          <AchievementsGallery />
          <EcosystemTimeline />
          <CreativeJourney />
          <Contact />
        </main>
        <Footer />
      </div>
    </CursorProvider>
  );
}

export default App;
