import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './styles/Strengths.css';

const strengths = [
  {
    title: 'Problem Solving',
    description: 'Analytical approach to breaking down complex challenges into actionable solutions.',
    icon: '🧩',
    color: '#00E5FF',
  },
  {
    title: 'Analytical Thinking',
    description: 'Deep logical reasoning and data-driven decision making for optimal outcomes.',
    icon: '🔬',
    color: '#7B61FF',
  },
  {
    title: 'Quick Learner',
    description: 'Rapid absorption of new technologies, frameworks, and programming concepts.',
    icon: '⚡',
    color: '#00FFFF',
  },
  {
    title: 'Adaptability',
    description: 'Flexible mindset to thrive in dynamic environments and embrace change.',
    icon: '🔄',
    color: '#ff006e',
  },
];

const StrengthCard = ({ strength, index }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--x', `${x}%`);
    cardRef.current.style.setProperty('--y', `${y}%`);
  };

  return (
    <motion.div
      className="strength-card"
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ scale: 1.03, y: -5 }}
      onMouseMove={handleMouseMove}
      style={{ '--strength-color': strength.color }}
    >
      <div className="strength-spotlight" />
      
      <div className="strength-icon">
        <span>{strength.icon}</span>
      </div>

      <h3 className="strength-title">{strength.title}</h3>
      <p className="strength-desc">{strength.description}</p>

      <div className="strength-line" style={{ background: `linear-gradient(90deg, ${strength.color}, transparent)` }} />
    </motion.div>
  );
};

const Strengths = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="strengths" className="strengths-section" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        STRENGTHS
      </motion.h2>

      <div className="strengths-grid">
        {strengths.map((s, i) => (
          <StrengthCard key={s.title} strength={s} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Strengths;
