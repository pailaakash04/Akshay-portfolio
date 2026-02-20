import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './styles/About.css';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="about-section" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        ABOUT ME
      </motion.h2>

      <div className="about-container">
        <motion.div
          className="about-hologram"
          initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
          animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hologram-frame">
            <div className="hologram-avatar">
              <div className="avatar-placeholder">
                <span className="avatar-initials">AS</span>
                <div className="avatar-ring" />
                <div className="avatar-ring avatar-ring-2" />
              </div>
            </div>
            <div className="hologram-scanline" />
          </div>

          <div className="hologram-info">
            <div className="info-row">
              <span className="info-label">STATUS</span>
              <span className="info-value">
                <span className="status-dot" />
                ACTIVE
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">ROLE</span>
              <span className="info-value">CSE STUDENT</span>
            </div>
            <div className="info-row">
              <span className="info-label">YEAR</span>
              <span className="info-value">2ND YEAR</span>
            </div>
            <div className="info-row">
              <span className="info-label">LOCATION</span>
              <span className="info-value">HYDERABAD</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="about-glass-panel">
            <div className="panel-header">
              <div className="panel-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="panel-title-text">profile.json</span>
            </div>

            <div className="about-text-content">
              <div className="code-line">
                <span className="code-bracket">{'{'}</span>
              </div>
              <div className="code-line code-indent">
                <span className="code-key">"name"</span>
                <span className="code-colon">:</span>
                <span className="code-string">"Saraf Akshaybharadwaj"</span>
              </div>
              <div className="code-line code-indent">
                <span className="code-key">"role"</span>
                <span className="code-colon">:</span>
                <span className="code-string">"CSE Student & Developer"</span>
              </div>
              <div className="code-line code-indent">
                <span className="code-key">"about"</span>
                <span className="code-colon">:</span>
                <span className="code-string">"A passionate 2nd-year B.Tech CSE student with a strong foundation in Object-Oriented Programming, Database Management, and AI/ML basics. Driven by curiosity and the desire to build real-world software solutions."</span>
              </div>
              <div className="code-line code-indent">
                <span className="code-key">"focus"</span>
                <span className="code-colon">:</span>
                <span className="code-string">"Seeking internships and real-world project opportunities to apply technical skills and grow as a developer."</span>
              </div>
              <div className="code-line code-indent">
                <span className="code-key">"interests"</span>
                <span className="code-colon">:</span>
                <span className="code-array">["Software Development", "Frontend", "AI/ML", "Problem Solving"]</span>
              </div>
              <div className="code-line">
                <span className="code-bracket">{'}'}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
