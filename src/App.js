import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import ParticleField from './components/ParticleField';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Strengths from './components/Strengths';
import Contact from './components/Contact';
import CursorGlow from './components/CursorGlow';

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Grid Background */}
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 0,
            backgroundImage:
              'linear-gradient(rgba(0, 229, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.02) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />

          {/* 3D Particle Field Background */}
          <ParticleField />

          {/* Cursor Glow Effect */}
          <CursorGlow />

          {/* Navigation */}
          <Navbar />

          {/* Main Sections */}
          <main>
            <Hero />
            <About />
            <Education />
            <Skills />
            <Projects />
            <Strengths />
            <Contact />
          </main>
        </motion.div>
      )}
    </>
  );
}

export default App;
