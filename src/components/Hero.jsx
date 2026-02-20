import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './styles/Hero.css';

const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      containerRef.current.style.setProperty('--mouse-x', `${x}px`);
      containerRef.current.style.setProperty('--mouse-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="hero-section" ref={containerRef}>
      <div className="hero-grid-bg" />
      
      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="badge-dot" />
          PORTFOLIO v2.0 — ONLINE
        </motion.div>

        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-name-line">SARAF</span>
          <span className="hero-name-line hero-name-accent">AKSHAYBHARADWAJ</span>
        </motion.h1>

        <motion.div
          className="hero-subtitle-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="hero-subtitle">
            <span className="subtitle-bracket">[</span>
            <span className="subtitle-text">Frontend Developer</span>
            <span className="subtitle-divider">|</span>
            <span className="subtitle-text">CSE Student</span>
            <span className="subtitle-divider">|</span>
            <span className="subtitle-text">AI/ML Enthusiast</span>
            <span className="subtitle-bracket">]</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="stat-item">
            <span className="stat-number">4+</span>
            <span className="stat-label">PROJECTS</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">5+</span>
            <span className="stat-label">LANGUAGES</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">2026</span>
            <span className="stat-label">BATCH</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <button className="cta-primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            <span className="cta-text">EXPLORE PROJECTS</span>
            <span className="cta-arrow">→</span>
          </button>
          <button className="cta-secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            <span className="cta-text">GET IN TOUCH</span>
          </button>
        </motion.div>

        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <div className="scroll-mouse">
            <div className="scroll-dot" />
          </div>
          <span className="scroll-text">SCROLL TO EXPLORE</span>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="hero-decoration hero-dec-1" />
      <div className="hero-decoration hero-dec-2" />
      <div className="hero-corner hero-corner-tl" />
      <div className="hero-corner hero-corner-tr" />
      <div className="hero-corner hero-corner-bl" />
      <div className="hero-corner hero-corner-br" />
    </section>
  );
};

export default Hero;
