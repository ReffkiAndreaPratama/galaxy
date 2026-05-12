import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('INITIALIZING');
  const [showLogo, setShowLogo] = useState(false);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  const phases = [
    'INITIALIZING SYSTEMS',
    'CALIBRATING SENSORS',
    'LOADING STAR MAPS',
    'ENGAGING WARP DRIVE',
    'READY FOR LAUNCH',
  ];

  // Warp speed star canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    const stars = Array.from({ length: 250 }, () => ({
      x: Math.random() * canvas.width - canvas.width / 2,
      y: Math.random() * canvas.height - canvas.height / 2,
      z: Math.random() * canvas.width,
      pz: 0,
    }));

    let speed = 1;

    function draw() {
      ctx.fillStyle = 'rgba(2,4,8,0.22)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      speed = Math.min(speed + 0.05, 22);

      stars.forEach((star) => {
        star.pz = star.z;
        star.z -= speed;

        if (star.z <= 0) {
          star.x = Math.random() * canvas.width - cx;
          star.y = Math.random() * canvas.height - cy;
          star.z = canvas.width;
          star.pz = star.z;
        }

        const sx = (star.x / star.z) * canvas.width + cx;
        const sy = (star.y / star.z) * canvas.width + cy;
        const px = (star.x / star.pz) * canvas.width + cx;
        const py = (star.y / star.pz) * canvas.width + cy;

        const size = Math.max(0.5, (1 - star.z / canvas.width) * 3.5);
        const brightness = 1 - star.z / canvas.width;

        // Color variation
        const r = Math.floor(160 + brightness * 95);
        const g = Math.floor(180 + brightness * 75);
        const b = 255;

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `rgba(${r},${g},${b},${brightness * 0.9})`;
        ctx.lineWidth = size;
        ctx.stroke();
      });

      rafRef.current = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', setSize);
    };
  }, []);

  useEffect(() => {
    const logoTimer = setTimeout(() => setShowLogo(true), 200);
    return () => clearTimeout(logoTimer);
  }, []);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 14 + 3;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => onComplete?.(), 800);
      }
      setProgress(Math.min(current, 100));
      setPhase(phases[Math.floor((current / 100) * (phases.length - 1))]);
    }, 220);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#020408',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Warp speed canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />

      {/* Center radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, rgba(6,182,212,0.06) 40%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      {/* Logo */}
      <AnimatePresence>
        {showLogo && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, type: 'spring', bounce: 0.35 }}
            style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}
          >
            {/* Outer orbit ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: 130,
                height: 130,
                marginLeft: -65,
                marginTop: -65,
                borderRadius: '50%',
                border: '1px solid rgba(6,182,212,0.25)',
                borderTopColor: 'rgba(6,182,212,0.7)',
              }}
            />
            {/* Inner orbit ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: 108,
                height: 108,
                marginLeft: -54,
                marginTop: -54,
                borderRadius: '50%',
                border: '1px solid rgba(124,58,237,0.2)',
                borderBottomColor: 'rgba(124,58,237,0.6)',
              }}
            />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              style={{
                width: 90,
                height: 90,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.8rem',
                margin: '0 auto 1.2rem',
                boxShadow: '0 0 60px rgba(124,58,237,0.7), 0 0 120px rgba(6,182,212,0.35)',
                position: 'relative',
              }}
            >
              🌌
            </motion.div>

            <h1
              className="font-orbitron shimmer-text"
              style={{
                fontSize: '2.4rem',
                fontWeight: 900,
                letterSpacing: '0.45em',
              }}
            >
              GALAXY
            </h1>
            <div
              style={{
                fontSize: '0.58rem',
                letterSpacing: '0.32em',
                color: 'rgba(186,230,253,0.35)',
                fontFamily: "'Orbitron', monospace",
                marginTop: '6px',
              }}
            >
              EXPLORE THE INFINITE UNIVERSE
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress section */}
      <div style={{ width: '320px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Progress bar */}
        <div
          style={{
            height: '2px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '999px',
            overflow: 'visible',
            marginBottom: '1rem',
            position: 'relative',
          }}
        >
          <motion.div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
              borderRadius: '999px',
              boxShadow: '0 0 14px rgba(6,182,212,0.9)',
              position: 'relative',
            }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
          {/* Glow dot */}
          <motion.div
            animate={{ left: `${Math.min(progress, 99)}%` }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#06b6d4',
              boxShadow: '0 0 12px #06b6d4, 0 0 24px rgba(6,182,212,0.5)',
            }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="font-orbitron"
            style={{
              fontSize: '0.62rem',
              letterSpacing: '0.22em',
              color: 'rgba(167,139,250,0.75)',
              marginBottom: '0.5rem',
            }}
          >
            {phase}
          </motion.div>
        </AnimatePresence>

        <div
          className="font-orbitron"
          style={{
            fontSize: '0.85rem',
            color: '#06b6d4',
            letterSpacing: '0.12em',
            fontWeight: 700,
          }}
        >
          {Math.round(progress)}%
        </div>
      </div>

      {/* HUD corner decorations */}
      {[
        { top: 20, left: 20, bt: true, bl: true },
        { top: 20, right: 20, bt: true, br: true },
        { bottom: 20, left: 20, bb: true, bl: true },
        { bottom: 20, right: 20, bb: true, br: true },
      ].map((corner, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.1 }}
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 28,
            height: 28,
            top: corner.top,
            right: corner.right,
            bottom: corner.bottom,
            left: corner.left,
            borderTop: corner.bt ? '1px solid rgba(6,182,212,0.45)' : 'none',
            borderBottom: corner.bb ? '1px solid rgba(6,182,212,0.45)' : 'none',
            borderLeft: corner.bl ? '1px solid rgba(6,182,212,0.45)' : 'none',
            borderRight: corner.br ? '1px solid rgba(6,182,212,0.45)' : 'none',
          }}
        />
      ))}

      {/* Scanning line */}
      <motion.div
        aria-hidden="true"
        animate={{ y: ['-100vh', '100vh'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(6,182,212,0.2), transparent)',
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  );
}
