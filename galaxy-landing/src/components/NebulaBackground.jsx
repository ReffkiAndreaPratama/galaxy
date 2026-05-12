import { useEffect, useRef } from 'react';
import { useMouseParallax } from '../utils/hooks';

/**
 * Animated nebula blobs with aurora effects that subtly shift with mouse movement.
 */
export default function NebulaBackground() {
  const mouse = useMouseParallax();
  const ref = useRef(null);
  const auroraRef = useRef(null);
  const deepRef = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.style.transform = `translate(${mouse.x * 14}px, ${mouse.y * 14}px)`;
    if (auroraRef.current) {
      auroraRef.current.style.transform = `translate(${mouse.x * -7}px, ${mouse.y * -7}px)`;
    }
    if (deepRef.current) {
      deepRef.current.style.transform = `translate(${mouse.x * 5}px, ${mouse.y * 5}px)`;
    }
  }, [mouse]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: '-10%',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Deep background layer */}
      <div
        ref={deepRef}
        style={{
          position: 'absolute',
          inset: 0,
          transition: 'transform 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        {/* Milky Way band */}
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '-20%',
            width: '140%',
            height: '40%',
            background: 'linear-gradient(135deg, transparent 0%, rgba(30,58,138,0.06) 30%, rgba(124,58,237,0.04) 50%, rgba(6,182,212,0.03) 70%, transparent 100%)',
            filter: 'blur(80px)',
            transform: 'rotate(-15deg)',
          }}
        />
      </div>

      {/* Main nebula layer */}
      <div
        ref={ref}
        style={{
          position: 'absolute',
          inset: 0,
          transition: 'transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        {/* Purple nebula — top left */}
        <div
          style={{
            position: 'absolute',
            top: '3%',
            left: '-8%',
            width: '58vw',
            height: '58vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.24) 0%, rgba(109,33,168,0.1) 40%, transparent 70%)',
            filter: 'blur(65px)',
            animation: 'nebula-drift 18s ease-in-out infinite',
          }}
        />
        {/* Cyan nebula — top right */}
        <div
          style={{
            position: 'absolute',
            top: '-12%',
            right: '-8%',
            width: '48vw',
            height: '48vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(6,182,212,0.16) 0%, rgba(14,165,233,0.07) 40%, transparent 70%)',
            filter: 'blur(85px)',
            animation: 'nebula-drift 22s ease-in-out infinite reverse',
          }}
        />
        {/* Blue nebula — center */}
        <div
          style={{
            position: 'absolute',
            top: '38%',
            left: '28%',
            width: '44vw',
            height: '44vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(30,58,138,0.2) 0%, transparent 70%)',
            filter: 'blur(100px)',
            animation: 'nebula-drift 26s ease-in-out infinite',
            animationDelay: '-8s',
          }}
        />
        {/* Aurora — bottom */}
        <div
          style={{
            position: 'absolute',
            bottom: '-5%',
            left: '5%',
            width: '90vw',
            height: '35vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(139,92,246,0.13) 0%, rgba(6,182,212,0.07) 50%, transparent 70%)',
            filter: 'blur(90px)',
            animation: 'nebula-drift 20s ease-in-out infinite reverse',
            animationDelay: '-5s',
          }}
        />
        {/* Pink accent nebula */}
        <div
          style={{
            position: 'absolute',
            top: '58%',
            right: '3%',
            width: '32vw',
            height: '32vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(190,24,93,0.09) 0%, transparent 70%)',
            filter: 'blur(75px)',
            animation: 'nebula-drift 30s ease-in-out infinite',
            animationDelay: '-12s',
          }}
        />
        {/* Teal accent */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            right: '20%',
            width: '20vw',
            height: '20vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(20,184,166,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animation: 'nebula-drift 24s ease-in-out infinite',
            animationDelay: '-6s',
          }}
        />
      </div>

      {/* Aurora wave layer */}
      <div
        ref={auroraRef}
        style={{
          position: 'absolute',
          inset: 0,
          transition: 'transform 1.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        {/* Aurora band 1 */}
        <div
          style={{
            position: 'absolute',
            bottom: '12%',
            left: '-10%',
            width: '120%',
            height: '220px',
            background: 'linear-gradient(180deg, transparent, rgba(124,58,237,0.07) 40%, rgba(6,182,212,0.04) 60%, transparent)',
            filter: 'blur(35px)',
            animation: 'aurora-wave 12s ease-in-out infinite',
            transform: 'skewY(-3deg)',
          }}
        />
        {/* Aurora band 2 */}
        <div
          style={{
            position: 'absolute',
            bottom: '22%',
            left: '-10%',
            width: '120%',
            height: '160px',
            background: 'linear-gradient(180deg, transparent, rgba(56,189,248,0.05) 50%, transparent)',
            filter: 'blur(45px)',
            animation: 'aurora-wave 16s ease-in-out infinite reverse',
            animationDelay: '-4s',
            transform: 'skewY(2deg)',
          }}
        />
        {/* Aurora band 3 */}
        <div
          style={{
            position: 'absolute',
            top: '15%',
            left: '-10%',
            width: '120%',
            height: '120px',
            background: 'linear-gradient(180deg, transparent, rgba(167,139,250,0.04) 50%, transparent)',
            filter: 'blur(40px)',
            animation: 'aurora-wave 20s ease-in-out infinite',
            animationDelay: '-8s',
            transform: 'skewY(-1deg)',
          }}
        />
      </div>
    </div>
  );
}
