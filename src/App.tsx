import { useState } from 'react';
import { MatrixRain } from './components/MatrixRain';
import { BootScreen } from './components/BootScreen';
import { Navigation } from './components/Navigation';
import { HomeSection } from './sections/HomeSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { ContactSection } from './sections/ContactSection';

function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isBooting) {
    return <BootScreen onComplete={() => setIsBooting(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <MatrixRain />
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10">
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-green-500/30 bg-black/90 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-mono text-gray-400 text-sm">
            <span className="text-green-500">[SYSTEM]</span> © {new Date().getFullYear()} AJAY_DHANGAR | All exploits secured.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
