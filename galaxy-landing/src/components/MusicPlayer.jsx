import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Space ambient music player using Web Audio API to generate
 * a procedural ambient drone — no external audio file needed.
 */
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const audioCtxRef = useRef(null);
  const nodesRef = useRef([]);

  // Show after 3s
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(t);
  }, []);

  function createAmbience() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    audioCtxRef.current = ctx;
    const nodes = [];

    // Master gain
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 3);
    master.connect(ctx.destination);

    // Reverb via convolver
    const convolver = ctx.createConvolver();
    const bufferSize = ctx.sampleRate * 4;
    const impulse = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.5);
      }
    }
    convolver.buffer = impulse;
    convolver.connect(master);

    // Drone frequencies (space-like)
    const freqs = [55, 82.5, 110, 165, 220];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      // Slow frequency modulation
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.05 + i * 0.02;
      lfoGain.gain.value = freq * 0.008;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      filter.type = 'lowpass';
      filter.frequency.value = 800;
      filter.Q.value = 0.5;

      gain.gain.value = 0.06 / (i + 1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(convolver);

      osc.start();
      nodes.push(osc, lfo);
    });

    // Subtle high shimmer
    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmer.type = 'sine';
    shimmer.frequency.value = 880;
    shimmerGain.gain.value = 0.008;
    shimmer.connect(shimmerGain);
    shimmerGain.connect(convolver);
    shimmer.start();
    nodes.push(shimmer);

    nodesRef.current = nodes;
    return { ctx, master };
  }

  function stopAmbience() {
    if (audioCtxRef.current) {
      nodesRef.current.forEach((n) => {
        try { n.stop(); } catch (_) {}
      });
      audioCtxRef.current.close();
      audioCtxRef.current = null;
      nodesRef.current = [];
    }
  }

  function toggle() {
    if (playing) {
      stopAmbience();
      setPlaying(false);
    } else {
      createAmbience();
      setPlaying(true);
    }
  }

  useEffect(() => () => stopAmbience(), []);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 500,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        {/* Label */}
        <AnimatePresence>
          {playing && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'rgba(2,4,8,0.8)',
                border: '1px solid rgba(6,182,212,0.3)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(186,230,253,0.7)',
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                fontFamily: "'Orbitron', monospace",
              }}
            >
              {/* Waveform bars */}
              {[1, 2, 3, 4].map((b) => (
                <motion.div
                  key={b}
                  animate={{ scaleY: [0.4, 1, 0.4] }}
                  transition={{ duration: 0.8, delay: b * 0.15, repeat: Infinity }}
                  style={{
                    width: 2,
                    height: 12,
                    background: '#06b6d4',
                    borderRadius: '1px',
                    transformOrigin: 'bottom',
                  }}
                />
              ))}
              SPACE AMBIENT
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggle}
          aria-label={playing ? 'Mute space ambient music' : 'Play space ambient music'}
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: playing
              ? 'linear-gradient(135deg, rgba(6,182,212,0.3), rgba(124,58,237,0.3))'
              : 'rgba(255,255,255,0.05)',
            border: `1px solid ${playing ? 'rgba(6,182,212,0.5)' : 'rgba(255,255,255,0.15)'}`,
            backdropFilter: 'blur(10px)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            boxShadow: playing ? '0 0 20px rgba(6,182,212,0.4)' : 'none',
            transition: 'all 0.3s ease',
          }}
        >
          {playing ? '🔊' : '🔇'}
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}
