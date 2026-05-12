import { Suspense } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../utils/hooks';
import PlanetScene from './PlanetScene';

function LoadingFallback() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '1rem',
        color: 'rgba(167,139,250,0.6)',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          border: '2px solid transparent',
          borderTopColor: '#7c3aed',
          borderRightColor: '#06b6d4',
        }}
      />
      <span style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.75rem', letterSpacing: '0.2em' }}>
        LOADING UNIVERSE...
      </span>
    </div>
  );
}

export default function PlanetsSection() {
  const [ref, inView] = useInView();

  return (
    <section
      id="planets"
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6rem 1.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative', zIndex: 2 }}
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
            marginBottom: '1rem',
          }}
        >
          SOLAR SYSTEM
        </div>
        <h2
          className="font-orbitron"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            fontWeight: 800,
            color: '#f0f9ff',
            marginBottom: '1rem',
          }}
        >
          <span className="aurora-text">3D Interactive</span> Planets
        </h2>
        <p
          style={{
            color: 'rgba(186,230,253,0.6)',
            fontSize: '1rem',
            maxWidth: '480px',
            margin: '0 auto',
            lineHeight: 1.7,
          }}
        >
          Drag to rotate. Explore the cosmic bodies orbiting in real-time 3D space.
        </p>
      </motion.div>

      {/* 3D Canvas */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          width: '100%',
          maxWidth: '900px',
          height: 'clamp(400px, 60vh, 600px)',
          borderRadius: '24px',
          overflow: 'hidden',
          border: '1px solid rgba(139,92,246,0.2)',
          boxShadow: '0 0 60px rgba(124,58,237,0.15), 0 0 120px rgba(6,182,212,0.08)',
          background: 'rgba(2,4,8,0.6)',
          backdropFilter: 'blur(10px)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <PlanetScene />
        </Suspense>
        {/* Corner decorations */}
        {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
          <div
            key={corner}
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 20,
              height: 20,
              [corner.includes('top') ? 'top' : 'bottom']: 12,
              [corner.includes('left') ? 'left' : 'right']: 12,
              borderTop: corner.includes('top') ? '2px solid rgba(6,182,212,0.5)' : 'none',
              borderBottom: corner.includes('bottom') ? '2px solid rgba(6,182,212,0.5)' : 'none',
              borderLeft: corner.includes('left') ? '2px solid rgba(6,182,212,0.5)' : 'none',
              borderRight: corner.includes('right') ? '2px solid rgba(6,182,212,0.5)' : 'none',
            }}
          />
        ))}
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          display: 'flex',
          gap: '3rem',
          marginTop: '3rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {[
          { value: '8', label: 'Planets' },
          { value: '200B+', label: 'Stars' },
          { value: '∞', label: 'Possibilities' },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div
              className="font-orbitron aurora-text"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 800 }}
            >
              {stat.value}
            </div>
            <div
              style={{
                color: 'rgba(186,230,253,0.5)',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginTop: '4px',
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
