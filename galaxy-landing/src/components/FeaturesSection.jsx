import { motion } from 'framer-motion';
import { useInView } from '../utils/hooks';

const features = [
  {
    icon: '🛸',
    title: 'Space Exploration',
    description:
      'Navigate through uncharted star systems with advanced propulsion mapping and real-time cosmic data streams.',
    color: '#7c3aed',
    glow: 'rgba(124,58,237,0.5)',
    tag: 'NAVIGATION',
    metric: '400B+ Stars Mapped',
  },
  {
    icon: '🤖',
    title: 'AI Navigation',
    description:
      'Quantum neural networks process 10¹⁸ data points per second to chart the safest routes through deep space.',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.5)',
    tag: 'INTELLIGENCE',
    metric: '99.97% Accuracy',
  },
  {
    icon: '🌠',
    title: 'Interstellar Journey',
    description:
      'Warp-capable vessels breach the light-speed barrier. Experience time dilation as you traverse light-years in moments.',
    color: '#0ea5e9',
    glow: 'rgba(14,165,233,0.5)',
    tag: 'TRAVEL',
    metric: 'Warp 9.6 Max',
  },
  {
    icon: '⚛️',
    title: 'Quantum Technology',
    description:
      'Harness quantum entanglement for instantaneous communication across any distance in the observable universe.',
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.5)',
    tag: 'TECHNOLOGY',
    metric: '0ms Latency',
  },
  {
    icon: '🌌',
    title: 'Galaxy Mapping',
    description:
      'Real-time 3D cartography of the Milky Way with 400 billion star positions updated every millisecond.',
    color: '#38bdf8',
    glow: 'rgba(56,189,248,0.5)',
    tag: 'MAPPING',
    metric: '13.8B LY Range',
  },
  {
    icon: '🔭',
    title: 'Deep Space Scan',
    description:
      'Multi-spectrum telescopic arrays detect exoplanets, black holes, and dark matter signatures across the cosmos.',
    color: '#c084fc',
    glow: 'rgba(192,132,252,0.5)',
    tag: 'DETECTION',
    metric: '10⁻³⁵ m Resolution',
  },
];

function FeatureCard({ feature, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      style={{
        padding: '2rem',
        borderRadius: '22px',
        background: 'rgba(255,255,255,0.025)',
        backdropFilter: 'blur(20px)',
        border: `1px solid ${feature.color}22`,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
        transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 24px 70px ${feature.glow}28, 0 0 0 1px ${feature.color}38`;
        e.currentTarget.style.borderColor = `${feature.color}45`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = `${feature.color}22`;
      }}
    >
      {/* Top-right corner gradient */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: `radial-gradient(circle at top right, ${feature.color}18, transparent 70%)`,
          borderRadius: '0 22px 0 0',
        }}
      />

      {/* Animated top border line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '20%',
          right: '20%',
          height: 1,
          background: `linear-gradient(90deg, transparent, ${feature.color}60, transparent)`,
        }}
      />

      {/* Tag */}
      <div
        style={{
          display: 'inline-block',
          padding: '3px 10px',
          borderRadius: '999px',
          background: `${feature.color}12`,
          border: `1px solid ${feature.color}28`,
          color: feature.color,
          fontSize: '0.58rem',
          letterSpacing: '0.22em',
          fontFamily: "'Orbitron', monospace",
          marginBottom: '1.3rem',
        }}
      >
        {feature.tag}
      </div>

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
        style={{
          width: 58,
          height: 58,
          borderRadius: '15px',
          background: `${feature.color}12`,
          border: `1px solid ${feature.color}28`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.7rem',
          marginBottom: '1.3rem',
          boxShadow: `0 0 25px ${feature.glow}25`,
        }}
      >
        {feature.icon}
      </motion.div>

      {/* Title */}
      <h3
        className="font-orbitron"
        style={{
          fontSize: '0.95rem',
          fontWeight: 700,
          color: '#f0f9ff',
          marginBottom: '0.75rem',
          letterSpacing: '0.05em',
        }}
      >
        {feature.title}
      </h3>

      {/* Description */}
      <p
        style={{
          color: 'rgba(186,230,253,0.58)',
          fontSize: '0.85rem',
          lineHeight: 1.75,
          marginBottom: '1.5rem',
        }}
      >
        {feature.description}
      </p>

      {/* Metric */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          paddingTop: '1rem',
          borderTop: `1px solid ${feature.color}15`,
        }}
      >
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: feature.color,
            boxShadow: `0 0 8px ${feature.color}`,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: '0.72rem',
            color: feature.color,
            fontFamily: "'Orbitron', monospace",
            letterSpacing: '0.08em',
            fontWeight: 600,
          }}
        >
          {feature.metric}
        </span>
      </div>

      {/* Bottom glow line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: '20%',
          right: '20%',
          height: 1,
          background: `linear-gradient(90deg, transparent, ${feature.color}50, transparent)`,
        }}
      />
    </motion.div>
  );
}

export default function FeaturesSection() {
  const [ref, inView] = useInView();

  return (
    <section
      id="features"
      ref={ref}
      style={{
        position: 'relative',
        padding: '8rem 1.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80vw',
          height: '80vw',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '4px 14px',
            borderRadius: '999px',
            background: 'rgba(167,139,250,0.1)',
            border: '1px solid rgba(167,139,250,0.3)',
            color: '#c084fc',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            fontFamily: "'Orbitron', monospace",
            marginBottom: '1rem',
          }}
        >
          CAPABILITIES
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
          Futuristic <span className="aurora-text">Features</span>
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
          Cutting-edge technology that pushes the boundaries of what's possible in space exploration.
        </p>
      </motion.div>

      {/* Cards grid */}
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {features.map((feature, i) => (
          <FeatureCard key={feature.title} feature={feature} index={i} inView={inView} />
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        style={{ textAlign: 'center', marginTop: '4rem' }}
      >
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(124,58,237,0.6)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 36px',
            borderRadius: '999px',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.2))',
            border: '1px solid rgba(139,92,246,0.4)',
            color: '#e0f2fe',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            fontFamily: "'Orbitron', monospace",
            backdropFilter: 'blur(12px)',
            boxShadow: '0 0 20px rgba(124,58,237,0.2)',
            transition: 'box-shadow 0.3s ease',
          }}
        >
          🌌 Explore All Features
        </motion.a>
      </motion.div>
    </section>
  );
}
