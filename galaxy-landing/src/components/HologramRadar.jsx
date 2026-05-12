import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Enhanced holographic radar widget with contact labels and data readouts.
 */
export default function HologramRadar() {
  const canvasRef = useRef(null);
  const angleRef = useRef(0);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [contacts, setContacts] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2 - 8;

    const blips = Array.from({ length: 7 }, (_, i) => ({
      angle: (i / 7) * Math.PI * 2 + Math.random() * 0.5,
      dist: Math.random() * 0.65 + 0.2,
      alpha: 0,
      label: ['STAR', 'NEBULA', 'PLANET', 'COMET', 'VOID', 'PULSAR', 'QUASAR'][i],
    }));

    let activeCount = 0;

    function draw() {
      ctx.clearRect(0, 0, size, size);

      // Background
      ctx.fillStyle = 'rgba(2,4,8,0.92)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Grid circles
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (r * i) / 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(6,182,212,${0.06 + i * 0.025})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Cross lines
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        ctx.strokeStyle = 'rgba(6,182,212,0.07)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Sweep gradient fill
      const sweepAngle = angleRef.current;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      // Trailing glow arc
      for (let i = 0; i < 20; i++) {
        const a = -(i / 20) * (Math.PI * 0.7);
        const opacity = (1 - i / 20) * 0.12;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r, a - 0.05, a + 0.05);
        ctx.closePath();
        ctx.fillStyle = `rgba(6,182,212,${opacity})`;
        ctx.fill();
      }
      ctx.restore();

      // Sweep line
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r, 0);
      ctx.strokeStyle = 'rgba(6,182,212,0.9)';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 6;
      ctx.stroke();
      ctx.restore();

      // Blips
      let newActive = 0;
      blips.forEach((b) => {
        const diff = ((sweepAngle - b.angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        if (diff < 0.25) b.alpha = 1;
        else b.alpha = Math.max(0, b.alpha - 0.006);

        if (b.alpha > 0.05) newActive++;

        if (b.alpha > 0) {
          const bx = cx + Math.cos(b.angle) * b.dist * r;
          const by = cy + Math.sin(b.angle) * b.dist * r;

          // Outer ring
          ctx.beginPath();
          ctx.arc(bx, by, 7, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(6,182,212,${b.alpha * 0.4})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Inner dot
          ctx.beginPath();
          ctx.arc(bx, by, 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(6,182,212,${b.alpha})`;
          ctx.shadowColor = '#06b6d4';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      if (newActive !== activeCount) {
        activeCount = newActive;
        setContacts(newActive);
      }

      // Center dot
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6,182,212,0.8)';
      ctx.fill();

      // Outer ring
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(6,182,212,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      angleRef.current += 0.022;
      rafRef.current = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(rafRef.current);
  }, [open]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem',
        zIndex: 500,
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.4 }}
            className="hologram"
            style={{
              marginBottom: '12px',
              padding: '14px',
              borderRadius: '18px',
              background: 'rgba(2,4,8,0.9)',
              border: '1px solid rgba(6,182,212,0.3)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 0 40px rgba(6,182,212,0.12)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '10px',
              }}
            >
              <div
                style={{
                  fontSize: '0.58rem',
                  letterSpacing: '0.2em',
                  color: '#06b6d4',
                  fontFamily: "'Orbitron', monospace",
                }}
              >
                DEEP SPACE RADAR
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.55rem',
                  color: '#22c55e',
                  fontFamily: "'Orbitron', monospace",
                }}
              >
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: '#22c55e',
                    boxShadow: '0 0 6px #22c55e',
                    animation: 'pulse-glow 2s infinite',
                  }}
                />
                LIVE
              </div>
            </div>

            <canvas
              ref={canvasRef}
              width={170}
              height={170}
              style={{ display: 'block', borderRadius: '10px' }}
              aria-label="Holographic radar display"
            />

            {/* Footer data */}
            <div
              style={{
                marginTop: '10px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '6px',
              }}
            >
              {[
                { label: 'CONTACTS', value: contacts },
                { label: 'RANGE', value: '4.2 LY' },
                { label: 'FREQ', value: '2.4 GHz' },
                { label: 'STATUS', value: 'SCAN' },
              ].map((d) => (
                <div
                  key={d.label}
                  style={{
                    padding: '5px 8px',
                    borderRadius: '6px',
                    background: 'rgba(6,182,212,0.05)',
                    border: '1px solid rgba(6,182,212,0.1)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.48rem',
                      color: 'rgba(6,182,212,0.5)',
                      fontFamily: "'Orbitron', monospace",
                      letterSpacing: '0.1em',
                      marginBottom: '2px',
                    }}
                  >
                    {d.label}
                  </div>
                  <div
                    style={{
                      fontSize: '0.65rem',
                      color: '#06b6d4',
                      fontFamily: "'Orbitron', monospace",
                      fontWeight: 700,
                    }}
                  >
                    {d.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close radar' : 'Open radar'}
        aria-expanded={open}
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: open
            ? 'linear-gradient(135deg, rgba(6,182,212,0.3), rgba(124,58,237,0.3))'
            : 'rgba(255,255,255,0.05)',
          border: `1px solid ${open ? 'rgba(6,182,212,0.5)' : 'rgba(255,255,255,0.15)'}`,
          backdropFilter: 'blur(10px)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
          boxShadow: open ? '0 0 20px rgba(6,182,212,0.4)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        📡
      </motion.button>
    </div>
  );
}
