import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../utils/hooks';

function BlackHoleCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener('mousemove', handleMouse);

    // Particles sucked into black hole
    const particles = Array.from({ length: 80 }, (_, i) => ({
      angle: (i / 80) * Math.PI * 2,
      dist: Math.random() * 0.35 + 0.15,
      speed: Math.random() * 0.008 + 0.003,
      size: Math.random() * 2 + 0.5,
      color: i % 3 === 0 ? '#06b6d4' : i % 3 === 1 ? '#a78bfa' : '#fbbf24',
      opacity: Math.random() * 0.6 + 0.3,
    }));

    function draw() {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      timeRef.current += 0.008;
      const t = timeRef.current;

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.min(w, h) * 0.42;

      // Deep space background glow
      const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 1.5);
      bgGrad.addColorStop(0, 'rgba(0,0,0,0)');
      bgGrad.addColorStop(0.5, 'rgba(30,0,60,0.08)');
      bgGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Outer gravitational lensing rings
      for (let i = 5; i >= 0; i--) {
        const ringR = maxR * (0.95 - i * 0.06);
        const ringOpacity = 0.03 + i * 0.015;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, 0.32);
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(124,58,237,${ringOpacity + Math.sin(t + i) * 0.01})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // Accretion disk rings — outer to inner
      const diskColors = [
        { r: maxR * 0.88, opacity: 0.05, width: 20, color: '#6d28d9' },
        { r: maxR * 0.78, opacity: 0.09, width: 16, color: '#7c3aed' },
        { r: maxR * 0.68, opacity: 0.14, width: 13, color: '#9333ea' },
        { r: maxR * 0.58, opacity: 0.2, width: 11, color: '#c026d3' },
        { r: maxR * 0.48, opacity: 0.28, width: 9, color: '#e879f9' },
        { r: maxR * 0.40, opacity: 0.38, width: 7, color: '#fde68a' },
        { r: maxR * 0.33, opacity: 0.52, width: 6, color: '#fbbf24' },
        { r: maxR * 0.26, opacity: 0.68, width: 5, color: '#f97316' },
        { r: maxR * 0.20, opacity: 0.82, width: 4, color: '#ef4444' },
        { r: maxR * 0.15, opacity: 0.92, width: 3, color: '#fca5a5' },
      ];

      diskColors.forEach(({ r, opacity, width, color }) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, 0.3);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.globalAlpha = opacity + Math.sin(t * 1.8 + r * 0.012) * opacity * 0.25;
        ctx.lineWidth = width;
        ctx.stroke();
        ctx.restore();
      });

      // Photon sphere glow
      const photonR = maxR * 0.14;
      const photonGrad = ctx.createRadialGradient(cx, cy, photonR * 0.4, cx, cy, photonR * 1.6);
      photonGrad.addColorStop(0, 'rgba(251,191,36,0.7)');
      photonGrad.addColorStop(0.4, 'rgba(251,191,36,0.2)');
      photonGrad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(cx, cy, photonR * 1.6, 0, Math.PI * 2);
      ctx.fillStyle = photonGrad;
      ctx.globalAlpha = 0.85 + Math.sin(t * 2.5) * 0.15;
      ctx.fill();
      ctx.globalAlpha = 1;

      // Event horizon — pure black
      const horizonR = maxR * 0.11;
      const horizonGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, horizonR * 1.1);
      horizonGrad.addColorStop(0, '#000000');
      horizonGrad.addColorStop(0.75, '#000000');
      horizonGrad.addColorStop(1, 'rgba(0,0,0,0.97)');
      ctx.beginPath();
      ctx.arc(cx, cy, horizonR * 1.1, 0, Math.PI * 2);
      ctx.fillStyle = horizonGrad;
      ctx.globalAlpha = 1;
      ctx.fill();

      // Gravitational lensing arcs
      for (let i = 0; i < 4; i++) {
        const arcAngle = t * (0.35 + i * 0.12) + (i * Math.PI * 2) / 4;
        const arcR = maxR * (0.20 + i * 0.035);
        const arcLen = Math.PI * (0.5 + i * 0.1);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, 0.3);
        ctx.beginPath();
        ctx.arc(0, 0, arcR, arcAngle, arcAngle + arcLen);
        ctx.strokeStyle = `rgba(251,191,36,${0.45 - i * 0.08})`;
        ctx.lineWidth = 2.5 - i * 0.4;
        ctx.globalAlpha = 0.7 + Math.sin(t * 1.5 + i) * 0.25;
        ctx.stroke();
        ctx.restore();
      }

      // Sucked-in particles
      particles.forEach((p) => {
        p.angle += p.speed;
        p.dist = Math.max(0.05, p.dist - 0.0003);
        if (p.dist < 0.06) {
          p.dist = Math.random() * 0.35 + 0.2;
          p.angle = Math.random() * Math.PI * 2;
        }

        const px = cx + Math.cos(p.angle) * p.dist * maxR;
        const py = cy + Math.sin(p.angle) * p.dist * maxR * 0.3;

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity * (p.dist / 0.5);
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      });

      // Polar jets
      for (let side = -1; side <= 1; side += 2) {
        for (let j = 0; j < 10; j++) {
          const jetProgress = ((t * 0.45 + j * 0.1) % 1);
          const jetY = side * jetProgress * maxR * 0.85;
          const jetX = Math.sin(t * 2.5 + j * 0.8) * 10 * jetProgress;
          const jetOpacity = Math.sin(jetProgress * Math.PI) * 0.75;
          const jetSize = 1.5 + jetProgress * 3.5;

          ctx.beginPath();
          ctx.arc(cx + jetX, cy + jetY, jetSize, 0, Math.PI * 2);
          const jetGrad = ctx.createRadialGradient(cx + jetX, cy + jetY, 0, cx + jetX, cy + jetY, jetSize);
          jetGrad.addColorStop(0, `rgba(6,182,212,${jetOpacity})`);
          jetGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = jetGrad;
          ctx.globalAlpha = 1;
          ctx.fill();
        }
      }

      // Outer halo
      const haloGrad = ctx.createRadialGradient(cx, cy, maxR * 0.75, cx, cy, maxR * 1.25);
      haloGrad.addColorStop(0, 'rgba(124,58,237,0.07)');
      haloGrad.addColorStop(0.5, 'rgba(6,182,212,0.03)');
      haloGrad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 1.25, 0, Math.PI * 2);
      ctx.fillStyle = haloGrad;
      ctx.globalAlpha = 1;
      ctx.fill();

      rafRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
      aria-label="Interactive black hole visualization"
    />
  );
}

const facts = [
  { icon: '⚫', title: 'Event Horizon', desc: 'The point of no return — where escape velocity exceeds the speed of light.' },
  { icon: '🌀', title: 'Accretion Disk', desc: 'Superheated plasma spiraling inward, glowing brighter than entire galaxies.' },
  { icon: '💫', title: 'Hawking Radiation', desc: 'Quantum effects cause black holes to slowly evaporate over cosmic timescales.' },
  { icon: '🔭', title: 'Gravitational Lensing', desc: 'Massive gravity bends spacetime, warping the light of stars behind it.' },
];

export default function BlackHoleSection() {
  const [ref, inView] = useInView();
  const [activeFact, setActiveFact] = useState(0);

  return (
    <section
      id="blackhole"
      ref={ref}
      style={{
        position: 'relative',
        padding: '8rem 1.5rem',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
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
            background: 'rgba(251,191,36,0.1)',
            border: '1px solid rgba(251,191,36,0.3)',
            color: '#fbbf24',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            fontFamily: "'Orbitron', monospace",
            marginBottom: '1rem',
          }}
        >
          SINGULARITY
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
          The <span className="aurora-text">Black Hole</span>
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
          Where gravity bends light itself. An event horizon from which nothing — not even light — can escape.
        </p>
      </motion.div>

      {/* Main content: canvas + facts */}
      <div
        style={{
          display: 'flex',
          gap: '3rem',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
          width: '100%',
          maxWidth: '1100px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{
            width: 'clamp(280px, 45vw, 480px)',
            height: 'clamp(280px, 45vw, 480px)',
            borderRadius: '50%',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: '0 0 80px rgba(124,58,237,0.2), 0 0 160px rgba(6,182,212,0.08)',
            flexShrink: 0,
          }}
        >
          <BlackHoleCanvas />
        </motion.div>

        {/* Facts panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5 }}
          style={{ flex: 1, minWidth: '260px', maxWidth: '400px' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {facts.map((fact, i) => (
              <motion.div
                key={fact.title}
                onClick={() => setActiveFact(i)}
                whileHover={{ x: 4 }}
                style={{
                  padding: '1.2rem 1.5rem',
                  borderRadius: '14px',
                  background: activeFact === i
                    ? 'rgba(124,58,237,0.12)'
                    : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${activeFact === i ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.06)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)',
                  boxShadow: activeFact === i ? '0 0 30px rgba(124,58,237,0.15)' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: activeFact === i ? '0.6rem' : 0 }}>
                  <span style={{ fontSize: '1.3rem' }}>{fact.icon}</span>
                  <span
                    className="font-orbitron"
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: activeFact === i ? '#a78bfa' : 'rgba(240,249,255,0.7)',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {fact.title}
                  </span>
                </div>
                {activeFact === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{
                      color: 'rgba(186,230,253,0.6)',
                      fontSize: '0.85rem',
                      lineHeight: 1.7,
                      paddingLeft: '2.3rem',
                    }}
                  >
                    {fact.desc}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
        style={{
          display: 'flex',
          gap: '3rem',
          marginTop: '4rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {[
          { value: '10⁶ M☉', label: 'Solar Masses' },
          { value: 'c', label: 'Escape Velocity' },
          { value: '∞', label: 'Density' },
          { value: '0 K', label: 'Hawking Temp' },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div
              className="font-orbitron aurora-text"
              style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2rem)', fontWeight: 800 }}
            >
              {stat.value}
            </div>
            <div
              style={{
                color: 'rgba(186,230,253,0.5)',
                fontSize: '0.7rem',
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
