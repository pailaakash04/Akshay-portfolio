import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import './styles/Contact.css';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [terminalLines, setTerminalLines] = useState([]);
  const [, setCurrentLine] = useState(0);

  const lines = [
    { type: 'command', text: '> system.getContactInfo()' },
    { type: 'output', text: '{' },
    { type: 'data', text: '  "phone"    : "+91 XXXXXXXXXX",' },
    { type: 'data', text: '  "email"    : "akshay.saraf@email.com",' },
    { type: 'data', text: '  "location" : "Hyderabad, India",' },
    { type: 'data', text: '  "status"   : "Open to Internships"' },
    { type: 'output', text: '}' },
    { type: 'command', text: '> system.socialLinks()' },
    { type: 'data', text: '  "github"   : "github.com/Akshaybharadwaj480",' },
    { type: 'data', text: '  "linkedin" : "linkedin.com/in/akshay-bharadwaj-saraf",' },
    { type: 'data', text: '  "codechef" : "codechef.com/users/nifity_pine_53"' },
    { type: 'success', text: '✓ Connection established.' },
  ];

  useEffect(() => {
    if (!isInView) return;
    
    const timer = setInterval(() => {
      setCurrentLine(prev => {
        if (prev >= lines.length) {
          clearInterval(timer);
          return prev;
        }
        setTerminalLines(l => [...l, lines[prev]]);
        return prev + 1;
      });
    }, 300);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        CONTACT
      </motion.h2>

      <div className="contact-container">
        {/* Terminal */}
        <motion.div
          className="contact-terminal"
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="t-dot t-dot-red" />
              <span className="t-dot t-dot-yellow" />
              <span className="t-dot t-dot-green" />
            </div>
            <span className="terminal-title">contact_terminal — bash</span>
          </div>

          <div className="terminal-body">
            {terminalLines.map((line, i) => (
              <motion.div
                key={i}
                className={`terminal-line terminal-${line.type}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                {line.text}
              </motion.div>
            ))}
            <div className="terminal-cursor">
              <span className="cursor-prompt">{'>'}</span>
              <span className="cursor-blink">█</span>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="contact-form-container"
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="form-glass">
            <h3 className="form-title">SEND A TRANSMISSION</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">NAME</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">EMAIL</label>
                <input
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">MESSAGE</label>
                <textarea
                  className="form-input form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Type your message..."
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className={`form-submit ${sending ? 'submitting' : ''} ${sent ? 'submitted' : ''}`}>
                {sending ? (
                  <span className="submit-sending">TRANSMITTING...</span>
                ) : sent ? (
                  <span className="submit-success">✓ TRANSMITTED</span>
                ) : (
                  <span className="submit-text">
                    SEND MESSAGE
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </span>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Social Links */}
      <motion.div
        className="social-links"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <a href="https://github.com/Akshaybharadwaj480" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
          <span>GitHub</span>
        </a>
        <a href="https://www.linkedin.com/in/akshay-bharadwaj-saraf-6b5a98386/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          <span>LinkedIn</span>
        </a>
        <a href="https://www.codechef.com/users/nifity_pine_53" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="CodeChef">
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M11.007.22C5.31.22.79 4.74.79 10.44c0 3.07 1.34 5.83 3.47 7.72l.01-.02c.13-.07.26-.12.39-.18.3-.14.6-.28.91-.37.34-.1.58-.04.72.27.12.27.22.55.33.83l.04.09c.52-.08 1.06-.12 1.6-.12 5.69 0 10.21 4.52 10.21 10.21 0 .4-.02.79-.07 1.18h.01c1.75-2.06 2.81-4.73 2.81-7.64C21.22 4.74 16.7.22 11.01.22zm-.23 15.09c-2.83 0-5.12-2.29-5.12-5.12s2.29-5.12 5.12-5.12 5.12 2.29 5.12 5.12-2.29 5.12-5.12 5.12z"/></svg>
          <span>CodeChef</span>
        </a>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="contact-footer"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <div className="footer-line" />
        <p className="footer-text">
          DESIGNED & BUILT BY <span className="footer-name">SARAF AKSHAYBHARADWAJ</span>
        </p>
        <p className="footer-year">© 2026 — ALL SYSTEMS OPERATIONAL</p>
      </motion.div>
    </section>
  );
};

export default Contact;
