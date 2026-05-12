import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../utils/hooks';

/**
 * Interactive wormhole / tunnel effect using Canvas 2D.
 * Mouse movement warps the tunnel direction.
 */
function WormholeCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener('mousemove', onMouse);

    // Tunnel rings
    const RINGS = 28;
    const SEGMENTS = 64;

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      timeRef.current += 0.012;
      const t = timeRef.current;

      ctx.fillStyle = 'rgba(2,4,8,0.18)';
      ctx.fillRect(0, 0, w, h);

      const cx = w * (0.3 + mouseRef.current.x * 0.4);
      const cy = h * (0.3 + mouseRef.current.y * 0.4);

      for (let ring = RINGS; ring >= 0; ring--) {
        const progress = ring / RINGS;
        const depth = 1 - progress;
        const radius = depth * Math.min(w, h) * 0.55;
        const twist = t * 1.2 + ring * 0.22;

        // Color cycling
        const hue1 = (t * 20 + ring * 8) % 360;
        const hue2 = (hue1 + 60) % 360;

        // Draw polygon ring
        ctx.beginPath();
        for (let s = 0; s <= SEGMENTS; s++) {
          const angle = (s / SEGMENTS) * Math.PI * 2 + twist;
          const wobble = Math.sin(angle * 3 + t * 2) * radius * 0.04;
          const r = radius + wobble;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r * 0.55; // elliptical
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();

        const alpha = depth * 0.55 + 0.05;
        const lineW = depth * 2.5 + 0.3;

        // Gradient stroke
        const grad = ctx.createLinearGradient(cx - radius, cy, cx + radius, cy);
        grad.addColorStop(0, `hsla(${hue1}, 80%, 65%, ${alpha})`);
        grad.addColorStop(0.5, `hsla(${hue2}, 90%, 75%, ${alpha * 1.3})`);
        grad.addColorStop(1, `hsla(${hue1}, 80%, 65%, ${alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = lineW;
        ctx.shadowColor = `hsla(${hue1}, 80%, 65%, 0.4)`;
        ctx.shadowBlur = depth * 8;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Connecting spokes every few rings
        if (ring % 4 === 0 && ring > 0) {
          const prevProgress = (ring - 4) / RINGS;
          const prevDepth = 1 - prevProgress;
          const prevRadius = prevDepth * Math.min(w, h) * 0.55;
          const prevTwist = t * 1.2 + (ring - 4) * 0.22;

          for (let s = 0; s < 8; s++) {
            const angle = (s / 8) * Math.PI * 2 + twist;
            const prevAngle = (s / 8) * Math.PI * 2 + prevTwist;

            const x1 = cx + Math.cos(angle) * radius;
            const y1 = cy + Math.sin(angle) * radius * 0.55;
            const x2 = cx + Math.cos(prevAngle) * prevRadius;
            const y2 = cy + Math.sin(prevAngle) * prevRadius * 0.55;

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = `hsla(${hue1}, 70%, 60%, ${alpha * 0.3})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Center glow
      const centerGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80);
      centerGrad.addColorStop(0, `rgba(167,139,250,${0.4 + Math.sin(t * 2) * 0.1})`);
      centerGrad.addColorStop(0.4, 'rgba(6,182,212,0.15)');
      centerGrad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(cx, cy, 80, 0, Math.PI * 2);
      ctx.fillStyle = centerGrad;
      ctx.fill();

      // Floating particles in tunnel
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + t * 0.5;
        const dist = (Math.sin(t * 0.8 + i) * 0.5 + 0.5) * Math.min(w, h) * 0.3;
        const px = cx + Math.cos(angle) * dist;
        const py = cy + Math.sin(angle) * dist * 0.55;
        const pSize = 2 + Math.sin(t + i) * 1;

        ctx.beginPath();
        ctx.arc(px, py, pSize, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(6,182,212,0.8)' : 'rgba(167,139,250,0.8)';
        ctx.shadowColor = i % 2 === 0 ? '#06b6d4' : '#a78bfa';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
      aria-label="Interactive wormhole visualization"
    />
  );
}

export default function WormholeSection() {
  const [ref, inView] = useInView();

  return (
    <section
      id="wormhole"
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
            background: 'rgba(167,139,250,0.1)',
            border: '1px solid rgba(167,139,250,0.3)',
            color: '#c084fc',
            fontSize: '0.7rem',
            letterSpacing: '0.25em',
            fontFamily: "'Orbitron', monospace",
            marginBottom: '1rem',
          }}
        >
          QUANTUM TUNNEL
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
          Enter The <span className="aurora-text">Wormhole</span>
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
          Move your cursor to warp the tunnel. A gateway through spacetime — connecting distant corners of the universe.
        </p>
      </motion.div>

      {/* Canvas container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.3 }}
        style={{
          width: '100%',
          maxWidth: '860px',
          height: 'clamp(320px, 50vh, 520px)',
          borderRadius: '24px',
          overflow: 'hidden',
          border: '1px solid rgba(167,139,250,0.2)',
          boxShadow: '0 0 60px rgba(124,58,237,0.15), 0 0 120px rgba(6,182,212,0.06)',
          background: '#020408',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <WormholeCanvas />

        {/* Corner HUD decorations */}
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
              borderTop: corner.includes('top') ? '2px solid rgba(167,139,250,0.5)' : 'none',
              borderBottom: corner.includes('bottom') ? '2px solid rgba(167,139,250,0.5)' : 'none',
              borderLeft: corner.includes('left') ? '2px solid rgba(167,139,250,0.5)' : 'none',
              borderRight: corner.includes('right') ? '2px solid rgba(167,139,250,0.5)' : 'none',
            }}
          />
        ))}

        {/* HUD label */}
        <div
          style={{
            position: 'absolute',
            top: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '4px 12px',
            borderRadius: '999px',
            background: 'rgba(2,4,8,0.7)',
            border: '1px solid rgba(167,139,250,0.25)',
            backdropFilter: 'blur(8px)',
            fontSize: '0.58rem',
            fontFamily: "'Orbitron', monospace",
            color: 'rgba(167,139,250,0.7)',
            letterSpacing: '0.2em',
            whiteSpace: 'nowrap',
          }}
        >
          INTERACTIVE — MOVE CURSOR
        </div>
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
          { value: '< 1s', label: 'Transit Time' },
          { value: '∞ LY', label: 'Range' },
          { value: '99.9%', label: 'Stability' },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div
              className="font-orbitron aurora-text"
              style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2.2rem)', fontWeight: 800 }}
            >
              {stat.value}
            </div>
            <div
              style={{
                color: 'rgba(186,230,253,0.5)',
                fontSize: '0.72rem',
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
