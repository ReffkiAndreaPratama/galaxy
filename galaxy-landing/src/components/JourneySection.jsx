import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from '../utils/hooks';

const journeySteps = [
  {
    id: '01',
    icon: '🚀',
    title: 'Launch',
    subtitle: 'T-00:00:00',
    description:
      "Ignition sequence initiated. Main engines at full thrust. We break free from Earth's gravitational pull and pierce the atmosphere at 11.2 km/s.",
    color: '#7c3aed',
    glow: 'rgba(124,58,237,0.6)',
    stat: { label: 'ALTITUDE', value: '0 → 400 KM' },
  },
  {
    id: '02',
    icon: '🛸',
    title: 'Orbit',
    subtitle: 'T+00:08:30',
    description:
      'Achieving stable low Earth orbit at 400km altitude. Systems nominal. The curvature of Earth fills the viewport — breathtaking silence.',
    color: '#0ea5e9',
    glow: 'rgba(14,165,233,0.6)',
    stat: { label: 'VELOCITY', value: '7.66 KM/S' },
  },
  {
    id: '03',
    icon: '🌕',
    title: 'Moon Landing',
    subtitle: 'T+03:02:15',
    description:
      'Lunar descent initiated. Tranquility Base confirmed. One small step — the silence of the Moon is absolute and profound.',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.6)',
    stat: { label: 'DISTANCE', value: '384,400 KM' },
  },
  {
    id: '04',
    icon: '🌌',
    title: 'Galaxy Exploration',
    subtitle: 'T+∞',
    description:
      'Beyond the solar system, into the Milky Way. Warp drive engaged. The universe stretches infinitely before us — we are explorers.',
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.6)',
    stat: { label: 'RANGE', value: '∞ LIGHT-YRS' },
  },
];

function TimelineStep({ step, index, inView }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -70 : 70 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '2rem',
        flexDirection: isEven ? 'row' : 'row-reverse',
        marginBottom: '4.5rem',
        position: 'relative',
      }}
    >
      {/* Content card */}
      <motion.div
        whileHover={{ y: -4, transition: { duration: 0.25 } }}
        style={{
          flex: 1,
          maxWidth: '420px',
          padding: '1.8rem 2rem',
          borderRadius: '18px',
          background: 'rgba(255,255,255,0.025)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${step.color}28`,
          boxShadow: `0 0 30px ${step.glow}15`,
          transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
          cursor: 'default',
          position: 'relative',
          overflow: 'hidden',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 0 60px ${step.glow}35`;
          e.currentTarget.style.borderColor = `${step.color}55`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0 0 30px ${step.glow}15`;
          e.currentTarget.style.borderColor = `${step.color}28`;
        }}
      >
        {/* Corner accent */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            [isEven ? 'right' : 'left']: 0,
            width: 80,
            height: 80,
            background: `radial-gradient(circle at ${isEven ? 'top right' : 'top left'}, ${step.color}18, transparent 70%)`,
            borderRadius: isEven ? '0 18px 0 0' : '18px 0 0 0',
          }}
        />
        {/* Bottom glow line */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0,
            left: '15%',
            right: '15%',
            height: 1,
            background: `linear-gradient(90deg, transparent, ${step.color}50, transparent)`,
          }}
        />

        <div
          style={{
            fontSize: '0.62rem',
            letterSpacing: '0.28em',
            color: step.color,
            fontFamily: "'Orbitron', monospace",
            marginBottom: '0.6rem',
          }}
        >
          {step.subtitle}
        </div>
        <h3
          className="font-orbitron"
          style={{
            fontSize: '1.35rem',
            fontWeight: 700,
            color: '#f0f9ff',
            marginBottom: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <span>{step.icon}</span>
          {step.title}
        </h3>
        <p
          style={{
            color: 'rgba(186,230,253,0.62)',
            fontSize: '0.88rem',
            lineHeight: 1.75,
            marginBottom: '1.2rem',
          }}
        >
          {step.description}
        </p>

        {/* Stat badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '5px 12px',
            borderRadius: '999px',
            background: `${step.color}12`,
            border: `1px solid ${step.color}30`,
          }}
        >
          <span
            style={{
              fontSize: '0.58rem',
              color: 'rgba(186,230,253,0.5)',
              fontFamily: "'Orbitron', monospace",
              letterSpacing: '0.15em',
            }}
          >
            {step.stat.label}
          </span>
          <span
            style={{
              fontSize: '0.72rem',
              color: step.color,
              fontFamily: "'Orbitron', monospace",
              fontWeight: 700,
            }}
          >
            {step.stat.value}
          </span>
        </div>
      </motion.div>

      {/* Center node */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
          position: 'relative',
        }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.22 + 0.3, type: 'spring', bounce: 0.4 }}
          style={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${step.color}35, ${step.color}08)`,
            border: `2px solid ${step.color}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            boxShadow: `0 0 25px ${step.glow}, 0 0 50px ${step.glow}35`,
            zIndex: 2,
            position: 'relative',
          }}
        >
          {step.icon}
          {/* Pulse ring */}
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.5 }}
            style={{
              position: 'absolute',
              inset: -4,
              borderRadius: '50%',
              border: `1px solid ${step.color}`,
              pointerEvents: 'none',
            }}
          />
        </motion.div>
        <div
          className="font-orbitron"
          style={{
            fontSize: '0.62rem',
            color: step.color,
            marginTop: '8px',
            letterSpacing: '0.12em',
          }}
        >
          {step.id}
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1, maxWidth: '420px' }} />
    </motion.div>
  );
}

export default function JourneySection() {
  const sectionRef = useRef(null);
  const [inViewRef, inView] = useInView();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      id="journey"
      ref={(el) => {
        sectionRef.current = el;
        inViewRef.current = el;
      }}
      style={{
        position: 'relative',
        padding: '8rem 1.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '5rem' }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '4px 14px',
            borderRadius: '999px',
            background: 'rgba(124,58,237,0.1)',
            border: '1px solid rgba(124,58,237,0.3)',
            color: '#a78bfa',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            fontFamily: "'Orbitron', monospace",
            marginBottom: '1rem',
          }}
        >
          MISSION LOG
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
          Space <span className="aurora-text">Journey</span>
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
          Follow the mission timeline from launch to the edge of the galaxy.
        </p>
      </motion.div>

      {/* Timeline */}
      <div
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* Animated vertical line */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 1,
            background: 'rgba(255,255,255,0.04)',
            transform: 'translateX(-50%)',
          }}
        />
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            width: 1,
            height: lineHeight,
            background: 'linear-gradient(180deg, transparent, #7c3aed 10%, #06b6d4 50%, #a78bfa 90%, transparent)',
            transformOrigin: 'top',
            transform: 'translateX(-50%)',
            boxShadow: '0 0 8px rgba(124,58,237,0.5)',
          }}
        />

        {journeySteps.map((step, i) => (
          <TimelineStep key={step.id} step={step} index={i} inView={inView} />
        ))}
      </div>

      {/* Mobile responsive */}
      <style>{`
        @media (max-width: 768px) {
          .journey-step {
            flex-direction: column !important;
            align-items: center !important;
          }
          .journey-step-reverse {
            flex-direction: column !important;
            align-items: center !important;
          }
          .journey-step-content {
            max-width: 100% !important;
            width: 100% !important;
          }
          #journey [style*="left: 50%"][style*="position: absolute"] {
            left: 28px !important;
          }
        }
      `}</style>
    </section>
  );
}
