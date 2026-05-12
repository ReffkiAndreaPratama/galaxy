import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../utils/hooks';

const socialLinks = [
  { label: 'Twitter', icon: '𝕏', color: '#38bdf8' },
  { label: 'GitHub', icon: '⌥', color: '#a78bfa' },
  { label: 'Discord', icon: '◈', color: '#818cf8' },
  { label: 'YouTube', icon: '▶', color: '#f87171' },
];

function InputField({ label, type = 'text', placeholder, value, onChange, multiline = false }) {
  const [focused, setFocused] = useState(false);

  const baseStyle = {
    width: '100%',
    padding: '14px 18px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.04)',
    border: `1px solid ${focused ? 'rgba(6,182,212,0.5)' : 'rgba(139,92,246,0.2)'}`,
    color: '#f0f9ff',
    fontSize: '0.9rem',
    outline: 'none',
    backdropFilter: 'blur(10px)',
    fontFamily: "'Exo 2', sans-serif",
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
    boxShadow: focused ? '0 0 20px rgba(6,182,212,0.15)' : 'none',
    resize: multiline ? 'vertical' : 'none',
    minHeight: multiline ? '120px' : 'auto',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label
        style={{
          fontSize: '0.68rem',
          letterSpacing: '0.18em',
          color: focused ? '#06b6d4' : 'rgba(186,230,253,0.5)',
          fontFamily: "'Orbitron', monospace",
          transition: 'color 0.3s ease',
        }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
        />
      )}
    </div>
  );
}

export default function ContactSection() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.email && form.name) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        position: 'relative',
        padding: '8rem 1.5rem 4rem',
        overflow: 'hidden',
      }}
    >
      {/* Glow backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw',
          height: '70vw',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'flex',
          gap: '4rem',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left: heading + info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ flex: 1, minWidth: '260px' }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '4px 14px',
              borderRadius: '999px',
              background: 'rgba(6,182,212,0.1)',
              border: '1px solid rgba(6,182,212,0.3)',
              color: '#67e8f9',
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              fontFamily: "'Orbitron', monospace",
              marginBottom: '1.5rem',
            }}
          >
            TRANSMISSION
          </div>

          <h2
            className="font-orbitron"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: '1.5rem',
            }}
          >
            <span style={{ color: '#f0f9ff' }}>Ready to</span>
            <br />
            <span className="aurora-text">Begin Your Mission?</span>
          </h2>

          <p
            style={{
              color: 'rgba(186,230,253,0.6)',
              fontSize: '1rem',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              maxWidth: '380px',
            }}
          >
            Join thousands of cosmic explorers. Your journey through the infinite universe starts with a single transmission.
          </p>

          {/* Info cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
            {[
              { icon: '📡', label: 'FREQUENCY', value: 'Deep Space Band' },
              { icon: '🌐', label: 'NETWORK', value: 'Quantum Mesh' },
              { icon: '⚡', label: 'RESPONSE', value: '< 1 Planck Time' },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(139,92,246,0.15)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                <div>
                  <div
                    style={{
                      fontSize: '0.58rem',
                      color: 'rgba(186,230,253,0.4)',
                      fontFamily: "'Orbitron', monospace",
                      letterSpacing: '0.15em',
                      marginBottom: '2px',
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: '0.82rem',
                      color: '#a78bfa',
                      fontFamily: "'Orbitron', monospace",
                      fontWeight: 600,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {socialLinks.map((s) => (
              <motion.a
                key={s.label}
                href="#"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${s.color}25`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: s.color,
                  textDecoration: 'none',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${s.color}15`;
                  e.currentTarget.style.boxShadow = `0 0 20px ${s.color}30`;
                  e.currentTarget.style.borderColor = `${s.color}50`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = `${s.color}25`;
                }}
                aria-label={s.label}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1, minWidth: '280px' }}
        >
          <div
            style={{
              padding: '2.5rem',
              borderRadius: '24px',
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(139,92,246,0.2)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 0 60px rgba(124,58,237,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Corner decorations */}
            <div className="hud-corner-tl" />
            <div className="hud-corner-tr" />
            <div className="hud-corner-bl" />
            <div className="hud-corner-br" />

            <div
              className="font-orbitron"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: '#a78bfa',
                marginBottom: '1.8rem',
              }}
            >
              SEND TRANSMISSION
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  style={{
                    textAlign: 'center',
                    padding: '3rem 1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{ fontSize: '3rem' }}
                  >
                    🚀
                  </motion.div>
                  <div
                    className="font-orbitron aurora-text"
                    style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.1em' }}
                  >
                    TRANSMISSION SENT
                  </div>
                  <p style={{ color: 'rgba(186,230,253,0.6)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    Your message is traveling at the speed of light. We'll respond faster than a pulsar.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
                >
                  <InputField
                    label="COMMANDER NAME"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <InputField
                    label="COMM FREQUENCY"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  <InputField
                    label="MESSAGE"
                    placeholder="Your transmission..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    multiline
                  />

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(124,58,237,0.7)' }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      padding: '15px 28px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #7c3aed, #4c1d95)',
                      border: '1px solid rgba(139,92,246,0.5)',
                      color: '#f0f9ff',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      fontFamily: "'Orbitron', monospace",
                      cursor: 'pointer',
                      boxShadow: '0 0 25px rgba(124,58,237,0.4)',
                      transition: 'box-shadow 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      marginTop: '0.5rem',
                    }}
                  >
                    🚀 TRANSMIT MESSAGE
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.7 }}
        style={{
          marginTop: '6rem',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(139,92,246,0.1)',
          color: 'rgba(186,230,253,0.3)',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          maxWidth: '1000px',
          margin: '6rem auto 0',
        }}
      >
        <span className="font-orbitron" style={{ color: 'rgba(167,139,250,0.5)' }}>
          🌌 GALAXY © 2026
        </span>
        <span>Explore The Infinite Universe</span>
        <span>Built with React + Three.js + Framer Motion</span>
      </motion.footer>
    </section>
  );
}
