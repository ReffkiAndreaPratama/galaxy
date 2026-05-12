import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMouseParallax } from '../utils/hooks';

function Planet({ size, color1, color2, glow, style }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at 35% 35%, ${color1}, ${color2})`,
        boxShadow: `0 0 ${size * 0.3}px ${glow}, 0 0 ${size * 0.6}px ${glow}40, inset -${size * 0.1}px -${size * 0.1}px ${size * 0.2}px rgba(0,0,0,0.6)`,
        position: 'absolute',
        ...style,
      }}
    />
  );
}

function ParticleField() {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.sin(i * 137.5 * (Math.PI / 180)) * 50 + 50,
    y: Math.cos(i * 137.5 * (Math.PI / 180)) * 50 + 50,
    size: (i % 3) + 1,
    delay: i * 0.12,
    duration: 4 + (i % 3),
    color: i % 3 === 0 ? '#06b6d4' : i % 3 === 1 ? '#a78bfa' : '#38bdf8',
  }));

  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

function TypingText({ texts, style }) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    let timeout;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 45);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setTextIndex((i) => (i + 1) % texts.length);
    }

    setDisplayText(current.slice(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex, texts]);

  return (
    <span style={style} className="cursor-blink">
      {displayText}
    </span>
  );
}

function HUDElement({ label, value, position }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.5, duration: 0.6 }}
      style={{
        position: 'absolute',
        ...position,
        padding: '8px 14px',
        borderRadius: '10px',
        background: 'rgba(2,4,8,0.75)',
        border: '1px solid rgba(6,182,212,0.25)',
        backdropFilter: 'blur(12px)',
        fontSize: '0.6rem',
        fontFamily: "'Orbitron', monospace",
        color: '#06b6d4',
        letterSpacing: '0.1em',
        whiteSpace: 'nowrap',
        zIndex: 3,
        animation: 'neon-border 3s ease-in-out infinite',
      }}
    >
      <div style={{ color: 'rgba(186,230,253,0.45)', marginBottom: '2px', fontSize: '0.5rem' }}>{label}</div>
      <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>{value}</div>
    </motion.div>
  );
}

/** Animated grid lines for sci-fi floor effect */
function GridOverlay() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.04,
        backgroundImage: `
          linear-gradient(rgba(6,182,212,1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
      }}
    />
  );
}

export default function HeroSection() {
  const mouse = useMouseParallax();
  const planetRef = useRef(null);
  const ringRef = useRef(null);
  const planetSize = typeof window !== 'undefined' ? Math.min(520, window.innerWidth * 0.48) : 400;

  useEffect(() => {
    if (planetRef.current) {
      planetRef.current.style.transform = `translate(${mouse.x * -20}px, ${mouse.y * -14}px)`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate(${mouse.x * -9}px, ${mouse.y * -7}px) rotateX(70deg)`;
    }
  }, [mouse]);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '0 1.5rem',
      }}
    >
      {/* Radial glow behind hero text */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '35%',
          transform: 'translate(-50%, -50%)',
          width: '70vw',
          height: '70vw',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, rgba(6,182,212,0.06) 40%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Sci-fi grid overlay */}
      <GridOverlay />

      {/* Background planet */}
      <div
        ref={planetRef}
        style={{
          position: 'absolute',
          right: '-5vw',
          top: '50%',
          transform: 'translateY(-50%)',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          zIndex: 1,
        }}
      >
        <div className="float-anim" style={{ animationDuration: '9s' }}>
          <Planet
            size={planetSize}
            color1="#4c1d95"
            color2="#1e1b4b"
            glow="rgba(124,58,237,0.5)"
            style={{}}
          />
          {/* Atmosphere glow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '-18%',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, transparent 52%, rgba(124,58,237,0.18) 68%, transparent 85%)',
              pointerEvents: 'none',
            }}
          />
          {/* Surface cloud bands */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '18%',
              left: '12%',
              width: '35%',
              height: '12%',
              borderRadius: '50%',
              background: 'rgba(139,92,246,0.18)',
              filter: 'blur(10px)',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '55%',
              left: '25%',
              width: '25%',
              height: '8%',
              borderRadius: '50%',
              background: 'rgba(6,182,212,0.12)',
              filter: 'blur(8px)',
            }}
          />
        </div>
      </div>

      {/* Saturn-like ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-8vw',
          top: '50%',
          marginTop: planetSize * -0.05,
          width: planetSize * 1.85,
          height: planetSize * 0.38,
          borderRadius: '50%',
          border: '2px solid rgba(139,92,246,0.25)',
          boxShadow: '0 0 25px rgba(139,92,246,0.15), inset 0 0 25px rgba(6,182,212,0.08)',
          transform: 'rotateX(70deg)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {/* Second ring */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-8vw',
          top: '50%',
          marginTop: planetSize * -0.05,
          width: planetSize * 2.1,
          height: planetSize * 0.44,
          borderRadius: '50%',
          border: '1px solid rgba(6,182,212,0.12)',
          transform: 'rotateX(70deg)',
          transformStyle: 'preserve-3d',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Small accent planets */}
      <div aria-hidden="true" style={{ position: 'absolute', top: '12%', left: '6%', zIndex: 1 }}>
        <div className="float-anim" style={{ animationDuration: '5s', animationDelay: '1s' }}>
          <Planet size={65} color1="#0e7490" color2="#164e63" glow="rgba(6,182,212,0.7)" style={{}} />
        </div>
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', bottom: '18%', left: '12%', zIndex: 1 }}>
        <div className="float-anim" style={{ animationDuration: '7s', animationDelay: '2s' }}>
          <Planet size={38} color1="#7c3aed" color2="#4c1d95" glow="rgba(139,92,246,0.8)" style={{}} />
        </div>
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', top: '28%', right: '52%', zIndex: 1 }}>
        <div className="float-anim" style={{ animationDuration: '10s', animationDelay: '0.5s' }}>
          <Planet size={22} color1="#38bdf8" color2="#0369a1" glow="rgba(56,189,248,0.9)" style={{}} />
        </div>
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', top: '70%', right: '40%', zIndex: 1 }}>
        <div className="float-anim" style={{ animationDuration: '8s', animationDelay: '3s' }}>
          <Planet size={16} color1="#f59e0b" color2="#92400e" glow="rgba(245,158,11,0.8)" style={{}} />
        </div>
      </div>

      {/* Particles */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ParticleField />
      </div>

      {/* HUD elements */}
      <HUDElement label="COORDINATES" value="NGC-4889" position={{ top: '22%', left: '5%' }} />
      <HUDElement label="WARP SPEED" value="9.6 WARP" position={{ bottom: '28%', left: '5%' }} />

      {/* Hero content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '820px',
          width: '100%',
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 18px',
            borderRadius: '999px',
            background: 'rgba(124,58,237,0.12)',
            border: '1px solid rgba(139,92,246,0.3)',
            marginBottom: '2rem',
            fontSize: '0.72rem',
            letterSpacing: '0.22em',
            color: '#a78bfa',
            fontFamily: "'Orbitron', monospace",
            backdropFilter: 'blur(12px)',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#06b6d4',
              boxShadow: '0 0 10px #06b6d4',
              display: 'inline-block',
              animation: 'pulse-glow 2s infinite',
            }}
          />
          MISSION CONTROL ACTIVE
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-orbitron"
          style={{
            fontSize: 'clamp(2.4rem, 6.5vw, 5.5rem)',
            fontWeight: 900,
            lineHeight: 1.08,
            marginBottom: '1.5rem',
            letterSpacing: '-0.02em',
          }}
        >
          <span className="aurora-text">Explore The</span>
          <br />
          <span style={{ color: '#f0f9ff' }} className="glow-white">
            Infinite Universe
          </span>{' '}
          <motion.span
            animate={{ rotate: [0, 15, -10, 15, 0] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 4 }}
            style={{ display: 'inline-block' }}
          >
            ✨
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(186,230,253,0.75)',
            marginBottom: '1rem',
            lineHeight: 1.7,
            maxWidth: '560px',
            margin: '0 auto 1rem',
            fontWeight: 300,
            letterSpacing: '0.02em',
          }}
        >
          Beyond the stars lies endless possibilities.
        </motion.p>

        {/* Typing subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={{
            fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
            color: 'rgba(186,230,253,0.45)',
            marginBottom: '3rem',
            fontFamily: "'Orbitron', monospace",
            letterSpacing: '0.08em',
            minHeight: '1.5em',
          }}
        >
          <TypingText
            texts={[
              'Embark on a cinematic journey through the cosmos.',
              'Navigate the infinite expanse of deep space.',
              'Discover worlds beyond imagination.',
              'Where science meets the sublime.',
            ]}
            style={{ color: '#38bdf8' }}
          />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.a
            href="#journey"
            whileHover={{
              scale: 1.06,
              boxShadow: '0 0 50px rgba(124,58,237,0.8), 0 0 100px rgba(124,58,237,0.3)',
            }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '15px 36px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #7c3aed, #4c1d95)',
              border: '1px solid rgba(139,92,246,0.5)',
              color: '#f0f9ff',
              textDecoration: 'none',
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              fontFamily: "'Orbitron', monospace",
              boxShadow: '0 0 30px rgba(124,58,237,0.5)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'box-shadow 0.3s ease',
            }}
          >
            🚀 Launch Journey
          </motion.a>

          <motion.a
            href="#planets"
            whileHover={{ scale: 1.06, boxShadow: '0 0 50px rgba(6,182,212,0.6)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '15px 36px',
              borderRadius: '999px',
              background: 'rgba(6,182,212,0.08)',
              border: '1px solid rgba(6,182,212,0.4)',
              color: '#67e8f9',
              textDecoration: 'none',
              fontSize: '0.88rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              fontFamily: "'Orbitron', monospace",
              backdropFilter: 'blur(12px)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'box-shadow 0.3s ease',
            }}
          >
            🌌 Explore Galaxy
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          style={{
            position: 'absolute',
            bottom: '-130px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            color: 'rgba(186,230,253,0.35)',
            fontSize: '0.65rem',
            letterSpacing: '0.25em',
            fontFamily: "'Orbitron', monospace",
          }}
        >
          <span>SCROLL</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: 1,
              height: 44,
              background: 'linear-gradient(180deg, rgba(6,182,212,0.7), transparent)',
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
