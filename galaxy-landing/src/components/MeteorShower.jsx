import { useMemo } from 'react';
import { createSeededRandom } from '../utils/random';

/**
 * Cinematic meteor shower with varied sizes, colors, and spark trails.
 */
export default function MeteorShower({ count = 20 }) {
  const meteors = useMemo(() => {
    const rng = createSeededRandom(99887);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: rng() * 70,
      left: rng() * 100,
      width: rng() * 160 + 60,
      height: rng() < 0.3 ? 2.5 : 1.5,
      delay: rng() * 15,
      duration: rng() * 2.5 + 1.2,
      // Color variation: cyan, white, purple
      colorType: i % 3,
      opacity: rng() * 0.4 + 0.6,
    }));
  }, [count]);

  const sparks = useMemo(() => {
    const rng = createSeededRandom(55443);
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      top: rng() * 80,
      left: rng() * 100,
      delay: rng() * 20,
      duration: rng() * 1.5 + 0.8,
      size: rng() * 3 + 1,
    }));
  }, []);

  const getGradient = (colorType) => {
    switch (colorType) {
      case 0:
        return 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(6,182,212,0.9) 50%, rgba(255,255,255,1) 100%)';
      case 1:
        return 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,1) 100%)';
      case 2:
        return 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(167,139,250,0.9) 50%, rgba(255,255,255,1) 100%)';
      default:
        return 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(6,182,212,0.9) 50%, rgba(255,255,255,1) 100%)';
    }
  };

  const getGlow = (colorType) => {
    switch (colorType) {
      case 0: return '0 0 8px rgba(6,182,212,0.9), 0 0 16px rgba(6,182,212,0.4)';
      case 1: return '0 0 8px rgba(255,255,255,0.8), 0 0 16px rgba(255,255,255,0.3)';
      case 2: return '0 0 8px rgba(167,139,250,0.9), 0 0 16px rgba(167,139,250,0.4)';
      default: return '0 0 8px rgba(6,182,212,0.9)';
    }
  };

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Main meteors */}
      {meteors.map((m) => (
        <div
          key={m.id}
          style={{
            position: 'absolute',
            top: `${m.top}%`,
            left: `${m.left}%`,
            width: `${m.width}px`,
            height: `${m.height}px`,
            background: getGradient(m.colorType),
            borderRadius: '999px',
            transform: 'rotate(45deg)',
            transformOrigin: 'right center',
            animation: `meteor ${m.duration}s ${m.delay}s linear infinite`,
            boxShadow: getGlow(m.colorType),
            opacity: m.opacity,
          }}
        />
      ))}

      {/* Spark particles — tiny bright dots that flash */}
      {sparks.map((s) => (
        <div
          key={`spark-${s.id}`}
          style={{
            position: 'absolute',
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: '50%',
            background: s.id % 2 === 0 ? '#06b6d4' : '#a78bfa',
            boxShadow: `0 0 ${s.size * 3}px ${s.id % 2 === 0 ? '#06b6d4' : '#a78bfa'}`,
            animation: `twinkle ${s.duration}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}
