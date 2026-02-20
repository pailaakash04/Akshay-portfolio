import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './styles/Education.css';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="education-section" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        EDUCATION
      </motion.h2>

      <motion.div
        className="edu-dashboard"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="edu-glass-panel">
          <div className="edu-header">
            <div className="edu-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
              </svg>
            </div>
            <div className="edu-main-info">
              <h3 className="edu-degree">B.Tech — Computer Science & Engineering</h3>
              <p className="edu-university">KL University</p>
            </div>
            <div className="edu-year-badge">
              <span className="year-text">2024 — 2028</span>
            </div>
          </div>

          <div className="edu-timeline">
            <div className="timeline-track">
              <motion.div
                className="timeline-progress"
                initial={{ width: 0 }}
                animate={isInView ? { width: '25%' } : {}}
                transition={{ duration: 1.5, delay: 0.8, ease: 'easeOut' }}
              />
              <div className="timeline-markers">
                {['2024', '2025', '2026', '2027', '2028'].map((year, i) => (
                  <div key={year} className={`timeline-marker ${i === 0 ? 'marker-active' : i === 1 ? 'marker-current' : ''}`}>
                    <div className="marker-dot" />
                    <span className="marker-year">{year}</span>
                    <span className="marker-label">
                      {i === 0 ? 'START' : i === 1 ? 'CURRENT' : `YEAR ${i + 1}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="edu-stats-grid">
            <div className="edu-stat-card">
              <div className="stat-icon-wrap">
                <span className="stat-emoji">📚</span>
              </div>
              <div className="stat-info">
                <span className="edu-stat-label">PROGRAM</span>
                <span className="edu-stat-value">B.Tech CSE</span>
              </div>
            </div>
            <div className="edu-stat-card">
              <div className="stat-icon-wrap">
                <span className="stat-emoji">🎓</span>
              </div>
              <div className="stat-info">
                <span className="edu-stat-label">YEAR</span>
                <span className="edu-stat-value">2nd Year</span>
              </div>
            </div>
            <div className="edu-stat-card">
              <div className="stat-icon-wrap">
                <span className="stat-emoji">🏛️</span>
              </div>
              <div className="stat-info">
                <span className="edu-stat-label">UNIVERSITY</span>
                <span className="edu-stat-value">KL University</span>
              </div>
            </div>
            <div className="edu-stat-card">
              <div className="stat-icon-wrap">
                <span className="stat-emoji">📍</span>
              </div>
              <div className="stat-info">
                <span className="edu-stat-label">DURATION</span>
                <span className="edu-stat-value">4 Years</span>
              </div>
            </div>
          </div>

          <div className="edu-core-subjects">
            <h4 className="subjects-title">CORE FOCUS AREAS</h4>
            <div className="subjects-tags">
              {['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'AI/ML', 'Web Development', 'Operating Systems', 'Computer Networks'].map((subject, i) => (
                <motion.span
                  key={subject}
                  className="subject-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
                >
                  {subject}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
