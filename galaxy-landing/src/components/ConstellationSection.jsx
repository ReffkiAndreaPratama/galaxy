import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../utils/hooks';

const CONSTELLATIONS = [
  {
    name: 'ORION',
    stars: [
      { x: 0.42, y: 0.22 }, { x: 0.48, y: 0.30 }, { x: 0.54, y: 0.22 },
      { x: 0.38, y: 0.42 }, { x: 0.62, y: 0.42 },
      { x: 0.44, y: 0.55 }, { x: 0.56, y: 0.55 },
      { x: 0.50, y: 0.68 },
    ],
    lines: [[0,1],[1,2],[0,3],[2,4],[3,5],[4,6],[5,7],[6,7],[1,5],[1,6]],
    color: '#06b6d4',
    desc: 'The Hunter',
  },
  {
    name: 'CASSIOPEIA',
    stars: [
      { x: 0.15, y: 0.35 }, { x: 0.25, y: 0.25 }, { x: 0.35, y: 0.35 },
      { x: 0.45, y: 0.22 }, { x: 0.55, y: 0.32 },
    ],
    lines: [[0,1],[1,2],[2,3],[3,4]],
    color: '#a78bfa',
    desc: 'The Queen',
  },
  {
    name: 'LYRA',
    stars: [
      { x: 0.50, y: 0.15 },
      { x: 0.42, y: 0.28 }, { x: 0.58, y: 0.28 },
      { x: 0.40, y: 0.42 }, { x: 0.60, y: 0.42 },
      { x: 0.50, y: 0.52 },
    ],
    lines: [[0,1],[0,2],[1,3],[2,4],[3,5],[4,5],[1,2],[3,4]],
    color: '#fbbf24',
    desc: 'The Lyre',
  },
];

function ConstellationCanvas({ active }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const timeRef = useRef(0);
  const progressRef = useRef(0);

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

    const constellation = CONSTELLATIONS[active];
    progressRef.current = 0;

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      timeRef.current += 0.015;
      const t = timeRef.current;

      // Fade in progress
      progressRef.current = Math.min(1, progressRef.current + 0.012);
      const p = progressRef.current;

      ctx.clearRect(0, 0, w, h);

      // Background subtle glow
      const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.min(w, h) * 0.6);
      bgGrad.addColorStop(0, `${constellation.color}08`);
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Background stars
      for (let i = 0; i < 80; i++) {
        const sx = ((i * 137.5 * 7) % 100) / 100 * w;
        const sy = ((i * 137.5 * 13) % 100) / 100 * h;
        const sr = 0.3 + (i % 3) * 0.3;
        const alpha = 0.15 + Math.sin(t + i * 0.5) * 0.08;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      }

      const stars = constellation.stars.map((s) => ({
        x: s.x * w,
        y: s.y * h,
      }));

      // Draw lines with draw-on animation
      const totalLines = constellation.lines.length;
      constellation.lines.forEach((line, li) => {
        const lineProgress = Math.max(0, Math.min(1, (p * (totalLines + 1) - li) ));
        if (lineProgress <= 0) return;

        const s1 = stars[line[0]];
        const s2 = stars[line[1]];
        const ex = s1.x + (s2.x - s1.x) * lineProgress;
        const ey = s1.y + (s2.y - s1.y) * lineProgress;

        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = `${constellation.color}50`;
        ctx.lineWidth = 1;
        ctx.shadowColor = constellation.color;
        ctx.shadowBlur = 4;
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      // Draw stars
      stars.forEach((star, si) => {
        const starProgress = Math.max(0, Math.min(1, p * (stars.length + 1) - si));
        if (starProgress <= 0) return;

        const pulse = Math.sin(t * 1.5 + si * 0.8) * 0.3 + 0.7;
        const size = (2.5 + (si === 0 ? 2 : 0)) * starProgress;

        // Outer glow
        const glow = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, size * 5);
        glow.addColorStop(0, `${constellation.color}${Math.floor(pulse * 60).toString(16).padStart(2, '0')}`);
        glow.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(star.x, star.y, size * 5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Star core
        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.8 * starProgress * pulse})`;
        ctx.shadowColor = constellation.color;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Cross sparkle on main star
        if (si === 0) {
          const sparkLen = 12 * pulse * starProgress;
          ctx.strokeStyle = `rgba(255,255,255,${0.4 * starProgress})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(star.x - sparkLen, star.y);
          ctx.lineTo(star.x + sparkLen, star.y);
          ctx.moveTo(star.x, star.y - sparkLen);
          ctx.lineTo(star.x, star.y + sparkLen);
          ctx.stroke();
        }
      });

      // Constellation name label
      if (p > 0.8) {
        const labelAlpha = (p - 0.8) / 0.2;
        ctx.font = `${Math.floor(w * 0.028)}px 'Orbitron', monospace`;
        ctx.fillStyle = `${constellation.color}${Math.floor(labelAlpha * 180).toString(16).padStart(2, '0')}`;
        ctx.textAlign = 'center';
        ctx.fillText(constellation.name, w / 2, h - 20);
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-label={`${CONSTELLATIONS[active].name} constellation`}
    />
  );
}

export default function ConstellationSection() {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(0);

  return (
    <section
      id="constellations"
      ref={ref}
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
          STAR ATLAS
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
          Interactive <span className="aurora-text">Constellations</span>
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
          Ancient star patterns mapped across the cosmos. Select a constellation to reveal its story.
        </p>
      </motion.div>

      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'flex',
          gap: '2.5rem',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            width: 'clamp(280px, 45vw, 460px)',
            height: 'clamp(280px, 45vw, 460px)',
            borderRadius: '20px',
            overflow: 'hidden',
            border: `1px solid ${CONSTELLATIONS[active].color}30`,
            boxShadow: `0 0 60px ${CONSTELLATIONS[active].color}12`,
            background: 'rgba(2,4,8,0.8)',
            backdropFilter: 'blur(10px)',
            transition: 'border-color 0.5s ease, box-shadow 0.5s ease',
            flexShrink: 0,
          }}
        >
          <ConstellationCanvas active={active} />
        </motion.div>

        {/* Selector panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          style={{ flex: 1, minWidth: '240px', maxWidth: '360px' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {CONSTELLATIONS.map((c, i) => (
              <motion.button
                key={c.name}
                onClick={() => setActive(i)}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '1.4rem 1.6rem',
                  borderRadius: '16px',
                  background: active === i ? `${c.color}12` : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${active === i ? c.color + '50' : 'rgba(255,255,255,0.06)'}`,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(10px)',
                  boxShadow: active === i ? `0 0 30px ${c.color}15` : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: c.color,
                      boxShadow: active === i ? `0 0 12px ${c.color}` : 'none',
                      flexShrink: 0,
                      transition: 'box-shadow 0.3s ease',
                    }}
                  />
                  <span
                    className="font-orbitron"
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: active === i ? c.color : 'rgba(240,249,255,0.7)',
                      letterSpacing: '0.08em',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {c.name}
                  </span>
                </div>
                <p
                  style={{
                    color: 'rgba(186,230,253,0.5)',
                    fontSize: '0.82rem',
                    lineHeight: 1.6,
                    paddingLeft: '22px',
                    margin: 0,
                  }}
                >
                  {c.desc}
                </p>
              </motion.button>
            ))}
          </div>

          {/* Info card */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              marginTop: '1.5rem',
              padding: '1.2rem 1.4rem',
              borderRadius: '14px',
              background: 'rgba(255,255,255,0.025)',
              border: `1px solid ${CONSTELLATIONS[active].color}20`,
              backdropFilter: 'blur(10px)',
            }}
          >
            <div
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                color: CONSTELLATIONS[active].color,
                fontFamily: "'Orbitron', monospace",
                marginBottom: '6px',
              }}
            >
              STAR COUNT
            </div>
            <div
              className="font-orbitron aurora-text"
              style={{ fontSize: '1.8rem', fontWeight: 800 }}
            >
              {CONSTELLATIONS[active].stars.length}
            </div>
            <div
              style={{
                fontSize: '0.72rem',
                color: 'rgba(186,230,253,0.45)',
                marginTop: '4px',
                letterSpacing: '0.05em',
              }}
            >
              principal stars mapped
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
