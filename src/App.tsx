import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';
import { AnimatedFadeBackground } from './components/AnimatedFadeBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBento } from './components/AboutBento';
import { Work } from './components/Work';
import { LeadershipCommunity } from './components/LeadershipCommunity';
import { AchievementsGallery } from './components/AchievementsGallery';
import { EducationSection } from './components/EducationSection';
import { TechnicalSkills } from './components/TechnicalSkills';
import { CreativeIdentity } from './components/CreativeIdentity';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GsapScrollSystem } from './components/GsapScrollSystem';

// Section order:
// 01 Hero | 02 About | 03 Projects | 04 Experience | 05 Achievements
// 06 Education | 07 Skills | 08 Creative | 09 Contact | 10 Footer

export function App() {
  return (
    <CursorProvider>
      <div className="relative min-h-screen bg-[#0D0D0D] text-[#F2F2F2] selection:bg-[#F2F2F2] selection:text-[#0D0D0D] font-sans cursor-default overflow-x-hidden">
        <AnimatedFadeBackground />
        <GsapScrollSystem />
        <CustomCursor />
        <Navbar darkMode={false} setDarkMode={() => {}} />
        <main className="relative z-10">
          {/* 01 — Hero: portrait lives here and ONLY here */}
          <Hero />
          {/* 02 — About: text-only */}
          <AboutBento />
          {/* 03 — Projects */}
          <Work />
          {/* 04 — Experience & Leadership */}
          <LeadershipCommunity />
          {/* 05 — Achievements & Certifications */}
          <AchievementsGallery />
          {/* 06 — Education */}
          <EducationSection />
          {/* 07 — Technical Skills */}
          <TechnicalSkills />
          {/* 08 — Creative Identity */}
          <CreativeIdentity />
          {/* 09 — Contact */}
          <Contact />
        </main>
        {/* 10 — Footer */}
        <Footer />
      </div>
    </CursorProvider>
  );
}

export default App;
