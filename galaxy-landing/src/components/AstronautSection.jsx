import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView, useMouseParallax } from '../utils/hooks';

/**
 * Floating astronaut section with CSS-animated astronaut and tether.
 */
function AstronautSVG() {
  return (
    <svg
      viewBox="0 0 200 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      {/* Helmet */}
      <ellipse cx="100" cy="70" rx="42" ry="44" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <ellipse cx="100" cy="70" rx="34" ry="36" fill="#0f172a" />
      {/* Visor */}
      <ellipse cx="100" cy="72" rx="26" ry="24" fill="#0ea5e9" opacity="0.7" />
      <ellipse cx="100" cy="72" rx="26" ry="24" fill="url(#visorGrad)" />
      {/* Visor reflection */}
      <ellipse cx="90" cy="62" rx="8" ry="5" fill="white" opacity="0.15" transform="rotate(-20 90 62)" />
      {/* Helmet ring */}
      <ellipse cx="100" cy="112" rx="38" ry="8" fill="#334155" stroke="#475569" strokeWidth="1.5" />

      {/* Body / suit */}
      <rect x="62" y="110" width="76" height="90" rx="20" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      {/* Chest panel */}
      <rect x="78" y="125" width="44" height="30" rx="6" fill="#0f172a" stroke="#06b6d4" strokeWidth="1" />
      {/* Panel lights */}
      <circle cx="88" cy="135" r="3" fill="#06b6d4" opacity="0.9" />
      <circle cx="100" cy="135" r="3" fill="#7c3aed" opacity="0.9" />
      <circle cx="112" cy="135" r="3" fill="#22c55e" opacity="0.9" />
      <rect x="84" y="144" width="32" height="4" rx="2" fill="#334155" />
      <rect x="84" y="144" width="20" height="4" rx="2" fill="#06b6d4" opacity="0.6" />

      {/* Left arm */}
      <rect x="28" y="115" width="36" height="22" rx="11" fill="#1e293b" stroke="#475569" strokeWidth="1.5" transform="rotate(20 46 126)" />
      {/* Left glove */}
      <ellipse cx="22" cy="148" rx="12" ry="10" fill="#334155" stroke="#475569" strokeWidth="1.5" />

      {/* Right arm */}
      <rect x="136" y="115" width="36" height="22" rx="11" fill="#1e293b" stroke="#475569" strokeWidth="1.5" transform="rotate(-20 154 126)" />
      {/* Right glove */}
      <ellipse cx="178" cy="148" rx="12" ry="10" fill="#334155" stroke="#475569" strokeWidth="1.5" />

      {/* Legs */}
      <rect x="70" y="196" width="26" height="50" rx="13" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
      <rect x="104" y="196" width="26" height="50" rx="13" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
      {/* Boots */}
      <ellipse cx="83" cy="246" rx="16" ry="10" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
      <ellipse cx="117" cy="246" rx="16" ry="10" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />

      {/* Backpack */}
      <rect x="138" y="118" width="22" height="60" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
      <rect x="142" y="126" width="14" height="8" rx="3" fill="#06b6d4" opacity="0.4" />

      {/* Tether */}
      <path d="M 160 140 Q 200 100 240 80" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.6" />

      {/* Gradients */}
      <defs>
        <radialGradient id="visorGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0369a1" stopOpacity="0.8" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export default function AstronautSection() {
  const [ref, inView] = useInView();
  const mouse = useMouseParallax();
  const astroRef = useRef(null);

  useEffect(() => {
    if (astroRef.current) {
      astroRef.current.style.transform = `translate(${mouse.x * -10}px, ${mouse.y * -8}px)`;
    }
  }, [mouse]);

  return (
    <section
      id="astronaut"
      ref={ref}
      style={{
        position: 'relative',
        padding: '6rem 1.5rem',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '4rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ flex: 1, minWidth: '280px', maxWidth: '480px', position: 'relative', zIndex: 2 }}
        >
          <div
            style={{
              display: 'inline-block',
              padding: '4px 14px',
              borderRadius: '999px',
              background: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.3)',
              color: '#86efac',
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              fontFamily: "'Orbitron', monospace",
              marginBottom: '1.5rem',
            }}
          >
            CREW STATUS
          </div>

          <h2
            className="font-orbitron"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#f0f9ff',
              marginBottom: '1.5rem',
              lineHeight: 1.2,
            }}
          >
            Meet Your{' '}
            <span className="aurora-text">Cosmic</span>
            <br />
            Navigator 👨‍🚀
          </h2>

          <p
            style={{
              color: 'rgba(186,230,253,0.65)',
              fontSize: '1rem',
              lineHeight: 1.8,
              marginBottom: '2rem',
            }}
          >
            Drifting through the void between stars, our astronaut guides every mission. 
            Equipped with quantum navigation systems and an unbreakable spirit of exploration.
          </p>

          {/* Status indicators */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {[
              { label: 'Life Support', value: 98, color: '#22c55e' },
              { label: 'Oxygen Level', value: 87, color: '#06b6d4' },
              { label: 'Mission Progress', value: 64, color: '#7c3aed' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '4px',
                    fontSize: '0.75rem',
                    color: 'rgba(186,230,253,0.6)',
                    fontFamily: "'Orbitron', monospace",
                    letterSpacing: '0.1em',
                  }}
                >
                  <span>{stat.label}</span>
                  <span style={{ color: stat.color }}>{stat.value}%</span>
                </div>
                <div
                  style={{
                    height: '4px',
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: '999px',
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${stat.value}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                    style={{
                      height: '100%',
                      background: `linear-gradient(90deg, ${stat.color}80, ${stat.color})`,
                      borderRadius: '999px',
                      boxShadow: `0 0 8px ${stat.color}60`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(34,197,94,0.4)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 28px',
              borderRadius: '999px',
              background: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.4)',
              color: '#86efac',
              textDecoration: 'none',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              fontFamily: "'Orbitron', monospace",
              transition: 'box-shadow 0.3s ease',
            }}
          >
            JOIN THE CREW 🚀
          </motion.a>
        </motion.div>

        {/* Astronaut visual */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          style={{ position: 'relative', zIndex: 2 }}
        >
          {/* Glow backdrop */}
          <div
            style={{
              position: 'absolute',
              inset: '-20%',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(6,182,212,0.12) 0%, transparent 70%)',
              filter: 'blur(30px)',
              pointerEvents: 'none',
            }}
          />

          {/* Orbit ring */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '340px',
              height: '340px',
              marginLeft: '-170px',
              marginTop: '-170px',
              borderRadius: '50%',
              border: '1px solid rgba(6,182,212,0.15)',
              animation: 'cosmic-spin 20s linear infinite',
              pointerEvents: 'none',
            }}
          >
            {/* Orbiting dot */}
            <div
              style={{
                position: 'absolute',
                top: '-4px',
                left: '50%',
                marginLeft: '-4px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#06b6d4',
                boxShadow: '0 0 12px #06b6d4',
              }}
            />
          </div>

          {/* Second orbit ring */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '280px',
              height: '280px',
              marginLeft: '-140px',
              marginTop: '-140px',
              borderRadius: '50%',
              border: '1px solid rgba(124,58,237,0.12)',
              animation: 'cosmic-spin 14s linear infinite reverse',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                bottom: '-3px',
                left: '50%',
                marginLeft: '-3px',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#a78bfa',
                boxShadow: '0 0 10px #a78bfa',
              }}
            />
          </div>

          {/* Astronaut */}
          <div
            ref={astroRef}
            className="float-anim"
            style={{
              width: 'clamp(180px, 25vw, 260px)',
              height: 'clamp(230px, 32vw, 330px)',
              position: 'relative',
              transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              filter: 'drop-shadow(0 0 20px rgba(6,182,212,0.3)) drop-shadow(0 0 40px rgba(124,58,237,0.2))',
            }}
          >
            <AstronautSVG />
          </div>

          {/* HUD overlay badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{
              position: 'absolute',
              top: '10%',
              right: '-10%',
              padding: '8px 14px',
              borderRadius: '12px',
              background: 'rgba(2,4,8,0.85)',
              border: '1px solid rgba(6,182,212,0.3)',
              backdropFilter: 'blur(10px)',
              fontSize: '0.65rem',
              fontFamily: "'Orbitron', monospace",
              color: '#06b6d4',
              letterSpacing: '0.1em',
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{ color: 'rgba(186,230,253,0.5)', marginBottom: '2px' }}>ALTITUDE</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>408 KM</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            style={{
              position: 'absolute',
              bottom: '15%',
              left: '-15%',
              padding: '8px 14px',
              borderRadius: '12px',
              background: 'rgba(2,4,8,0.85)',
              border: '1px solid rgba(124,58,237,0.3)',
              backdropFilter: 'blur(10px)',
              fontSize: '0.65rem',
              fontFamily: "'Orbitron', monospace",
              color: '#a78bfa',
              letterSpacing: '0.1em',
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{ color: 'rgba(186,230,253,0.5)', marginBottom: '2px' }}>VELOCITY</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>7.66 KM/S</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
