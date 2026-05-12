import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollProgress } from '../utils/hooks';

const navLinks = [
  { label: 'Universe', href: '#hero' },
  { label: 'Planets', href: '#planets' },
  { label: 'Journey', href: '#journey' },
  { label: 'Features', href: '#features' },
  { label: 'Singularity', href: '#blackhole' },
  { label: 'Wormhole', href: '#wormhole' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '2px',
          width: `${progress * 100}%`,
          background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
          zIndex: 1000,
          transition: 'width 0.1s linear',
        }}
      />

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          padding: '0 2rem',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled
            ? 'rgba(2,4,8,0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(139,92,246,0.15)'
            : 'none',
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease',
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}
          aria-label="Galaxy — Home"
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(124,58,237,0.6)',
              fontSize: '18px',
            }}
          >
            🌌
          </div>
          <span
            className="font-orbitron"
            style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #a78bfa, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '0.1em',
            }}
          >
            GALAXY
          </span>
        </a>

        {/* Desktop links */}
        <ul
          style={{
            display: 'flex',
            gap: '2rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
          className="hide-mobile"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  color: 'rgba(240,249,255,0.7)',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  letterSpacing: '0.12em',
                  fontWeight: 500,
                  transition: 'color 0.3s ease',
                  fontFamily: "'Exo 2', sans-serif",
                  textTransform: 'uppercase',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#06b6d4')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(240,249,255,0.7)')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <motion.a
          href="#hero"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hide-mobile"
          style={{
            padding: '8px 20px',
            borderRadius: '999px',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.3))',
            border: '1px solid rgba(139,92,246,0.5)',
            color: '#e0f2fe',
            textDecoration: 'none',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            fontWeight: 600,
            fontFamily: "'Orbitron', monospace",
            backdropFilter: 'blur(10px)',
            transition: 'box-shadow 0.3s ease',
            boxShadow: '0 0 15px rgba(124,58,237,0.3)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 30px rgba(6,182,212,0.5)')}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 0 15px rgba(124,58,237,0.3)')}
        >
          LAUNCH
        </motion.a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            color: '#e0f2fe',
          }}
          className="mobile-menu-btn"
        >
          <div style={{ width: 24, height: 2, background: '#e0f2fe', marginBottom: 5, transition: 'transform 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <div style={{ width: 24, height: 2, background: '#e0f2fe', marginBottom: 5, opacity: menuOpen ? 0 : 1, transition: 'opacity 0.3s' }} />
          <div style={{ width: 24, height: 2, background: '#e0f2fe', transition: 'transform 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: 72,
              left: 0,
              right: 0,
              zIndex: 998,
              background: 'rgba(2,4,8,0.95)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(139,92,246,0.2)',
              padding: '1.5rem 2rem',
            }}
          >
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      color: 'rgba(240,249,255,0.8)',
                      textDecoration: 'none',
                      fontSize: '1rem',
                      letterSpacing: '0.1em',
                      fontWeight: 500,
                      textTransform: 'uppercase',
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
