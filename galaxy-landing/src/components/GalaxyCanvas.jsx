import { useEffect, useRef } from 'react';

/**
 * Full-screen canvas rendering a procedural Milky Way galaxy spiral
 * with dust lanes, star clusters, and a glowing core.
 * Renders once and stays fixed in the background.
 */
export default function GalaxyCanvas() {
  const canvasRef = useRef(null);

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

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.min(w, h) * 0.48;

      // ── Galactic core glow ──
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.22);
      coreGrad.addColorStop(0, 'rgba(255,220,160,0.06)');
      coreGrad.addColorStop(0.3, 'rgba(200,140,255,0.04)');
      coreGrad.addColorStop(0.7, 'rgba(80,40,180,0.025)');
      coreGrad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      // ── Spiral arms ──
      const ARMS = 2;
      const STARS_PER_ARM = 1800;
      const WIND = 3.5; // how tightly wound

      for (let arm = 0; arm < ARMS; arm++) {
        const armOffset = (arm / ARMS) * Math.PI * 2;

        for (let i = 0; i < STARS_PER_ARM; i++) {
          const t = i / STARS_PER_ARM;
          const angle = armOffset + t * Math.PI * WIND;
          const r = t * maxR;

          // Spread perpendicular to arm
          const spread = (Math.random() - 0.5) * maxR * 0.18 * (0.3 + t * 0.7);
          const perpAngle = angle + Math.PI / 2;

          const x = cx + Math.cos(angle) * r + Math.cos(perpAngle) * spread;
          const y = cy + Math.sin(angle) * r * 0.45 + Math.sin(perpAngle) * spread * 0.45;

          // Star size & brightness
          const brightness = Math.random();
          const size = brightness < 0.85 ? Math.random() * 0.8 + 0.2 : Math.random() * 1.5 + 0.8;

          // Color: core = warm, outer = cool blue/white
          const warmth = 1 - t;
          const r_c = Math.floor(180 + warmth * 75);
          const g_c = Math.floor(160 + warmth * 60);
          const b_c = 255;
          const alpha = (0.08 + brightness * 0.18) * (1 - t * 0.3);

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r_c},${g_c},${b_c},${alpha})`;
          ctx.fill();
        }
      }

      // ── Dust lanes ──
      for (let arm = 0; arm < ARMS; arm++) {
        const armOffset = (arm / ARMS) * Math.PI * 2 + 0.3;
        for (let i = 0; i < 400; i++) {
          const t = i / 400;
          const angle = armOffset + t * Math.PI * WIND;
          const r = t * maxR * 0.9;
          const spread = (Math.random() - 0.5) * maxR * 0.08;
          const perpAngle = angle + Math.PI / 2;

          const x = cx + Math.cos(angle) * r + Math.cos(perpAngle) * spread;
          const y = cy + Math.sin(angle) * r * 0.45 + Math.sin(perpAngle) * spread * 0.45;

          ctx.beginPath();
          ctx.arc(x, y, Math.random() * 3 + 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(20,5,40,${Math.random() * 0.06 + 0.02})`;
          ctx.fill();
        }
      }

      // ── Star clusters ──
      const clusters = [
        { x: cx + maxR * 0.3, y: cy - maxR * 0.15, r: maxR * 0.06, count: 80 },
        { x: cx - maxR * 0.25, y: cy + maxR * 0.2, r: maxR * 0.05, count: 60 },
        { x: cx + maxR * 0.1, y: cy + maxR * 0.35, r: maxR * 0.04, count: 50 },
      ];

      clusters.forEach((cluster) => {
        for (let i = 0; i < cluster.count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.pow(Math.random(), 0.5) * cluster.r;
          const x = cluster.x + Math.cos(angle) * dist;
          const y = cluster.y + Math.sin(angle) * dist * 0.45;
          const size = Math.random() * 1.2 + 0.3;
          const alpha = Math.random() * 0.2 + 0.05;

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,220,255,${alpha})`;
          ctx.fill();
        }
      });

      // ── Outer halo ──
      const haloGrad = ctx.createRadialGradient(cx, cy, maxR * 0.5, cx, cy, maxR * 1.1);
      haloGrad.addColorStop(0, 'rgba(80,40,160,0.025)');
      haloGrad.addColorStop(0.5, 'rgba(40,20,100,0.015)');
      haloGrad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * 1.1, 0, Math.PI * 2);
      ctx.fillStyle = haloGrad;
      ctx.fill();
    }

    draw();
    window.addEventListener('resize', draw);

    return () => {
      window.removeEventListener('resize', setSize);
      window.removeEventListener('resize', draw);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.55,
      }}
    />
  );
}
