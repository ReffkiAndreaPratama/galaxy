import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import StarField from './components/StarField';
import MeteorShower from './components/MeteorShower';
import NebulaBackground from './components/NebulaBackground';
import GalaxyCanvas from './components/GalaxyCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PlanetsSection from './components/PlanetsSection';
import JourneySection from './components/JourneySection';
import FeaturesSection from './components/FeaturesSection';
import BlackHoleSection from './components/BlackHoleSection';
import WormholeSection from './components/WormholeSection';
import ConstellationSection from './components/ConstellationSection';
import AstronautSection from './components/AstronautSection';
import ContactSection from './components/ContactSection';
import LoadingScreen from './components/LoadingScreen';
import MusicPlayer from './components/MusicPlayer';
import HologramRadar from './components/HologramRadar';
import CosmicCursor from './components/CosmicCursor';

function SectionDivider({ flip = false }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        padding: '0 1.5rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '900px',
          height: '1px',
          background: flip
            ? 'linear-gradient(90deg, transparent, rgba(6,182,212,0.25), rgba(139,92,246,0.25), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(139,92,246,0.25), rgba(6,182,212,0.25), transparent)',
        }}
      />
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {/* Loading screen */}
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {/* Main site */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{
          minHeight: '100vh',
          background: '#020408',
          position: 'relative',
        }}
      >
        {/* Global background layers */}
        <NebulaBackground />
        <GalaxyCanvas />
        <StarField count={420} />
        <MeteorShower count={24} />

        {/* Navigation */}
        <Navbar />

        {/* Page sections */}
        <main>
          <HeroSection />
          <SectionDivider />
          <PlanetsSection />
          <SectionDivider flip />
          <JourneySection />
          <SectionDivider />
          <FeaturesSection />
          <SectionDivider flip />
          <BlackHoleSection />
          <SectionDivider />
          <WormholeSection />
          <SectionDivider flip />
          <ConstellationSection />
          <SectionDivider />
          <AstronautSection />
          <SectionDivider flip />
          <ContactSection />
        </main>

        {/* Floating widgets */}
        <MusicPlayer />
        <HologramRadar />
        <CosmicCursor />
      </motion.div>
    </>
  );
}
