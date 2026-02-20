import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import './styles/Projects.css';

const projects = [
  {
    title: 'Flow Board',
    subtitle: 'Visual Organizer',
    description: 'A frontend-based visual organizer that allows users to manage tasks and projects with an intuitive drag-and-drop interface. Built with modern web technologies for seamless user experience.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    category: 'FRONTEND',
    color: '#00E5FF',
  },
  {
    title: 'Image Compression',
    subtitle: 'Using SVD',
    description: 'An AI/ML project that implements Singular Value Decomposition (SVD) for efficient image compression. Demonstrates mathematical concepts applied to real-world image processing.',
    tech: ['Python', 'NumPy', 'Linear Algebra', 'AI/ML'],
    category: 'AI / ML',
    color: '#7B61FF',
  },
  {
    title: 'Guess the Number',
    subtitle: 'Interactive Game',
    description: 'An object-oriented programming project featuring an interactive number guessing game. Demonstrates OOP principles including encapsulation, inheritance, and clean code practices.',
    tech: ['Java', 'OOP', 'Logic Design'],
    category: 'OOP',
    color: '#00FFFF',
  },
  {
    title: 'Bank Management',
    subtitle: 'System',
    description: 'A comprehensive database management system for bank operations including account management, transactions, and customer data. Built with proper DBMS principles and SQL.',
    tech: ['MySQL', 'DBMS', 'SQL', 'Java'],
    category: 'DBMS',
    color: '#ff006e',
  },
];

const ProjectCard = ({ project, index, onClick }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    }
  };

  return (
    <motion.div
      className="project-card"
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      style={{ '--card-color': project.color }}
    >
      <div className="card-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}15, transparent 70%)` }} />
      
      <div className="card-header">
        <span className="card-category" style={{ color: project.color }}>{project.category}</span>
        <div className="card-number">0{index + 1}</div>
      </div>

      <h3 className="card-title">{project.title}</h3>
      <p className="card-subtitle">{project.subtitle}</p>

      <p className="card-description">{project.description}</p>

      <div className="card-tech">
        {project.tech.map((t) => (
          <span key={t} className="tech-tag" style={{ borderColor: `${project.color}40`, color: project.color }}>
            {t}
          </span>
        ))}
      </div>

      <div className="card-footer">
        <span className="card-view-btn" style={{ color: project.color }}>
          VIEW DETAILS
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      <div className="card-border-glow" style={{ boxShadow: `inset 0 0 0 1px ${project.color}20` }} />
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ scale: 0.8, opacity: 0, rotateX: 10 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.8, opacity: 0, rotateX: -10 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        style={{ '--modal-color': project.color }}
      >
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <span className="modal-category" style={{ color: project.color }}>{project.category}</span>
          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-subtitle">{project.subtitle}</p>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h4 className="modal-section-title">DESCRIPTION</h4>
            <p className="modal-description">{project.description}</p>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">TECH STACK</h4>
            <div className="modal-tech">
              {project.tech.map((t) => (
                <span key={t} className="modal-tech-tag" style={{ borderColor: `${project.color}60`, color: project.color }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}10, transparent 60%)` }} />
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        PROJECTS
      </motion.h2>

      <motion.p
        className="section-subtitle-text"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        A collection of projects showcasing my skills in frontend development, AI/ML, OOP, and database management.
      </motion.p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onClick={setSelectedProject}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
