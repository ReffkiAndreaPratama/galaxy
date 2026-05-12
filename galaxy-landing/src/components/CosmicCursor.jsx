import { useEffect, useRef } from 'react';

/**
 * Custom cosmic cursor with glowing trail effect.
 * Replaces the default cursor on desktop.
 */
export default function CosmicCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const trailsRef = useRef([]);
  const posRef = useRef({ x: -100, y: -100 });
  const dotPosRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    // Hide default cursor
    document.body.style.cursor = 'none';

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const onEnter = (e) => {
      const tag = e.target.tagName.toLowerCase();
      const isInteractive = ['a', 'button', 'input', 'textarea', 'select'].includes(tag) ||
        e.target.closest('a, button, [role="button"]');
      isHoveringRef.current = !!isInteractive;
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);

    function animate() {
      // Smooth dot follows cursor
      dotPosRef.current.x += (posRef.current.x - dotPosRef.current.x) * 0.18;
      dotPosRef.current.y += (posRef.current.y - dotPosRef.current.y) * 0.18;

      if (dot) {
        dot.style.left = `${posRef.current.x}px`;
        dot.style.top = `${posRef.current.y}px`;
      }

      if (cursor) {
        cursor.style.left = `${dotPosRef.current.x}px`;
        cursor.style.top = `${dotPosRef.current.y}px`;
        const scale = isHoveringRef.current ? 1.8 : 1;
        cursor.style.transform = `translate(-50%, -50%) scale(${scale})`;
        cursor.style.borderColor = isHoveringRef.current
          ? 'rgba(6,182,212,0.9)'
          : 'rgba(139,92,246,0.7)';
        cursor.style.boxShadow = isHoveringRef.current
          ? '0 0 20px rgba(6,182,212,0.6), 0 0 40px rgba(6,182,212,0.2)'
          : '0 0 12px rgba(139,92,246,0.5)';
      }

      rafRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Outer ring — lags behind */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid rgba(139,92,246,0.7)',
          boxShadow: '0 0 12px rgba(139,92,246,0.5)',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
          mixBlendMode: 'screen',
        }}
      />
      {/* Inner dot — snaps to cursor */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: '#06b6d4',
          boxShadow: '0 0 8px #06b6d4, 0 0 16px rgba(6,182,212,0.5)',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'screen',
        }}
      />
    </>
  );
}
