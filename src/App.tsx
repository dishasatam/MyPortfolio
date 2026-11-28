import React, { useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useSoundEffects } from './hooks/useSoundEffects';
import { useActiveSection } from './hooks/useActiveSection';
import { ParticleCanvas } from './three/ParticleCanvas';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Education } from './sections/Education';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { ProjectModal } from './components/ProjectModal';
import { Project } from './types';

const sectionIds = [
  'hero',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
  'contact',
];

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playClick, playHover, playSuccess } = useSoundEffects();
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="relative min-h-screen bg-midnight-950 text-slate-100 selection:bg-cyber-cyan/25 selection:text-cyber-cyan transition-colors duration-500 overflow-x-hidden font-sans">
      
      {/* Animated Loading Screen */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {/* Interactive Custom Mouse Glow Follower */}
      <CustomCursor />

      {/* 2D/3D Interactive Constellation Particle Canvas */}
      <ParticleCanvas />

      {/* Persistent Glassmorphism Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        theme={theme}
        toggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
        playClick={playClick}
      />

      {/* Main Content Layout */}
      <main className="relative z-10">
        <Hero playClick={playClick} playHover={playHover} />
        <About playHover={playHover} />
        <Skills playHover={playHover} playClick={playClick} />
        <Projects
          onSelectProject={(proj) => setSelectedProject(proj)}
          playHover={playHover}
          playClick={playClick}
        />
        <Experience playHover={playHover} />
        <Education playHover={playHover} />
        <Certifications playHover={playHover} />
        <Contact
          playHover={playHover}
          playClick={playClick}
          playSuccess={playSuccess}
        />
      </main>

      {/* Footer */}
      <Footer playClick={playClick} />

      {/* Back to top floating indicator */}
      <BackToTop playClick={playClick} />

      {/* Interactive Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        playClick={playClick}
      />
    </div>
  );
};

export default App;
