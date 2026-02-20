import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/LoadingScreen.css';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING SYSTEM...');

  useEffect(() => {
    const messages = [
      { at: 0, text: 'INITIALIZING SYSTEM...' },
      { at: 20, text: 'LOADING 3D ASSETS...' },
      { at: 40, text: 'COMPILING SHADERS...' },
      { at: 60, text: 'RENDERING PORTFOLIO...' },
      { at: 80, text: 'ESTABLISHING CONNECTION...' },
      { at: 95, text: 'SYSTEM READY.' },
    ];

    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 3 + 1;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 600);
          return 100;
        }
        const currentMsg = messages.filter(m => m.at <= next).pop();
        if (currentMsg) setStatusText(currentMsg.text);
        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="loading-screen"
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <div className="loading-grid-bg" />
        
        <div className="loading-content">
          <motion.div
            className="loading-logo"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="logo-hex">
              <span className="logo-letter">AS</span>
            </div>
          </motion.div>

          <motion.h2
            className="loading-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            DEVELOPER PORTFOLIO
          </motion.h2>

          <div className="loading-bar-container">
            <div className="loading-bar">
              <motion.div
                className="loading-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="loading-percent">{Math.floor(progress)}%</span>
          </div>

          <motion.p
            className="loading-status"
            key={statusText}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {statusText}
          </motion.p>

          <div className="loading-decorative">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="loading-dot"
                animate={{
                  opacity: [0.2, 1, 0.2],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </div>

        <div className="loading-scanline" />
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
