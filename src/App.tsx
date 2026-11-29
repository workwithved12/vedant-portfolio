import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutBento } from './components/AboutBento';
import { Work } from './components/Work';
import { LeadershipCommunity } from './components/LeadershipCommunity';
import { AchievementsHeroBand } from './components/AchievementsHeroBand';
import { AchievementsGallery } from './components/AchievementsGallery';
import { CertificationsSection } from './components/CertificationsSection';
import { TechnicalSkills } from './components/TechnicalSkills';
import { ProfessionalJourney } from './components/ProfessionalJourney';
import { EventsNetworking } from './components/EventsNetworking';
import { BeyondTechnology } from './components/BeyondTechnology';
import { WorkProcess } from './components/WorkProcess';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GsapScrollSystem } from './components/GsapScrollSystem';

export function App() {
  return (
    <CursorProvider>
      <div className="min-h-screen bg-[#080808] text-[#F5F5F5] selection:bg-[#E50920] selection:text-white font-sans cursor-default overflow-x-hidden">
        <GsapScrollSystem />
        <CustomCursor />
        <Navbar darkMode={false} setDarkMode={() => {}} />
        <main>
          <Hero />
          <AboutBento />
          <Work />
          <LeadershipCommunity />
          <AchievementsHeroBand />
          <AchievementsGallery />
          <CertificationsSection />
          <TechnicalSkills />
          <ProfessionalJourney />
          <EventsNetworking />
          <BeyondTechnology />
          <WorkProcess />
          <Contact />
        </main>
        <Footer />
      </div>
    </CursorProvider>
  );
}

export default App;
