import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

function GalaxyPlanet({
  position,
  radius,
  color1,
  color2,
  speed,
  ringColor,
  emissiveIntensity = 0.08,
  name,
  cloudColor,
}) {
  const meshRef = useRef();
  const ringRef = useRef();
  const atmosphereRef = useRef();
  const cloudRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += speed;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.03;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += speed * 0.15;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y -= speed * 0.25;
    }
    if (cloudRef.current) {
      cloudRef.current.rotation.y += speed * 0.6;
    }
  });

  const gradientTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base gradient
    const gradient = ctx.createRadialGradient(160, 160, 0, 256, 256, 320);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(0.4, color2);
    gradient.addColorStop(0.75, '#000820');
    gradient.addColorStop(1, '#000010');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    // Surface bands
    for (let i = 0; i < 8; i++) {
      const y = (i / 8) * 512;
      const bandGrad = ctx.createLinearGradient(0, y, 512, y + 50);
      bandGrad.addColorStop(0, `${color1}20`);
      bandGrad.addColorStop(0.5, `${color2}12`);
      bandGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, y, 512, 50);
    }

    // Surface detail spots
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = Math.random() * 40 + 6;
      const g2 = ctx.createRadialGradient(x, y, 0, x, y, r);
      g2.addColorStop(0, `${color1}40`);
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Polar ice caps
    const polarGrad = ctx.createRadialGradient(256, 0, 0, 256, 0, 80);
    polarGrad.addColorStop(0, 'rgba(200,230,255,0.3)');
    polarGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = polarGrad;
    ctx.fillRect(0, 0, 512, 80);

    return new THREE.CanvasTexture(canvas);
  }, [color1, color2]);

  const ringTexture = useMemo(() => {
    if (!ringColor) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, 'transparent');
    grad.addColorStop(0.05, `${ringColor}30`);
    grad.addColorStop(0.15, `${ringColor}70`);
    grad.addColorStop(0.25, `${ringColor}50`);
    grad.addColorStop(0.35, `${ringColor}90`);
    grad.addColorStop(0.45, `${ringColor}40`);
    grad.addColorStop(0.55, `${ringColor}80`);
    grad.addColorStop(0.65, `${ringColor}50`);
    grad.addColorStop(0.75, `${ringColor}70`);
    grad.addColorStop(0.85, `${ringColor}30`);
    grad.addColorStop(0.95, `${ringColor}20`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1);
    return new THREE.CanvasTexture(canvas);
  }, [ringColor]);

  const cloudTexture = useMemo(() => {
    if (!cloudColor) return null;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = Math.random() * 40 + 15;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `${cloudColor}25`);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return new THREE.CanvasTexture(canvas);
  }, [cloudColor]);

  return (
    <group position={position}>
      {/* Main planet */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          map={gradientTexture}
          roughness={0.6}
          metalness={0.12}
          emissive={new THREE.Color(color1)}
          emissiveIntensity={hovered ? emissiveIntensity * 2.5 : emissiveIntensity}
        />
      </mesh>

      {/* Cloud layer */}
      {cloudColor && (
        <mesh ref={cloudRef}>
          <sphereGeometry args={[radius * 1.03, 32, 32]} />
          <meshStandardMaterial
            map={cloudTexture}
            transparent
            opacity={0.35}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Atmosphere glow */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[radius * 1.07, 32, 32]} />
        <meshStandardMaterial
          color={color1}
          transparent
          opacity={hovered ? 0.12 : 0.07}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Outer atmosphere haze */}
      <mesh>
        <sphereGeometry args={[radius * 1.14, 32, 32]} />
        <meshStandardMaterial
          color={color1}
          transparent
          opacity={0.025}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Ring system */}
      {ringColor && (
        <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0.3]}>
          <ringGeometry args={[radius * 1.4, radius * 2.2, 128]} />
          <meshStandardMaterial
            map={ringTexture}
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Hover label */}
      {hovered && name && (
        <Html distanceFactor={10} position={[0, radius + 0.5, 0]}>
          <div
            style={{
              padding: '4px 10px',
              background: 'rgba(2,4,8,0.85)',
              border: '1px solid rgba(6,182,212,0.4)',
              borderRadius: '6px',
              color: '#06b6d4',
              fontSize: '0.6rem',
              fontFamily: "'Orbitron', monospace",
              letterSpacing: '0.15em',
              whiteSpace: 'nowrap',
              backdropFilter: 'blur(8px)',
            }}
          >
            {name}
          </div>
        </Html>
      )}
    </group>
  );
}

function OrbitingPlanet({ orbitRadius, orbitSpeed, orbitTilt = 0, ...planetProps }) {
  const groupRef = useRef();
  const startAngle = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime * orbitSpeed + startAngle;
      groupRef.current.position.x = Math.cos(t) * orbitRadius;
      groupRef.current.position.z = Math.sin(t) * orbitRadius;
      groupRef.current.position.y = Math.sin(t * 0.5) * orbitTilt;
    }
  });

  return (
    <group ref={groupRef}>
      <GalaxyPlanet position={[0, 0, 0]} {...planetProps} />
    </group>
  );
}

function OrbitPath({ radius, opacity = 0.1, tilt = 0 }) {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle * 0.5) * tilt, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius, tilt]);

  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#7c3aed" transparent opacity={opacity} />
    </line>
  );
}

function NebulaCloud({ position, color, scale = 1 }) {
  const meshRef = useRef();
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, `${color}60`);
    grad.addColorStop(0.4, `${color}25`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }, [color]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.0003;
      meshRef.current.material.opacity = 0.12 + Math.sin(state.clock.elapsedTime * 0.3) * 0.04;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <planeGeometry args={[8 * scale, 8 * scale]} />
      <meshBasicMaterial map={texture} transparent opacity={0.12} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  );
}

function AsteroidBelt({ count = 150, radius = 5.5 }) {
  const { positions } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const r = radius + (Math.random() - 0.5) * 1.2;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    return { positions: pos };
  }, [count, radius]);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);

  const beltRef = useRef();
  useFrame(() => {
    if (beltRef.current) beltRef.current.rotation.y += 0.0004;
  });

  return (
    <points ref={beltRef} geometry={geo}>
      <pointsMaterial color="#c4b5fd" size={0.055} transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

function GalaxyParticles({ count = 2000 }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      [0.5, 0.35, 1.0],   // purple
      [0.15, 0.7, 0.85],  // cyan
      [0.9, 0.9, 1.0],    // white
      [0.6, 0.4, 1.0],    // violet
    ];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.5) * 32 + 6;
      const spread = (Math.random() - 0.5) * (1 - r / 42) * 3.5;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = spread;
      pos[i * 3 + 2] = Math.sin(angle) * r;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c[0];
      colors[i * 3 + 1] = c[1];
      colors[i * 3 + 2] = c[2];
    }
    return { pos, colors };
  }, [count]);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(positions.colors, 3));
    return g;
  }, [positions]);

  const ref = useRef();
  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.00018;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial vertexColors size={0.065} transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

function CentralSun() {
  const meshRef = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
    if (glowRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 1.5) * 0.05 + 1;
      glowRef.current.scale.setScalar(pulse);
    }
  });

  const sunTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, '#fff7ed');
    g.addColorStop(0.2, '#fbbf24');
    g.addColorStop(0.5, '#f97316');
    g.addColorStop(0.8, '#dc2626');
    g.addColorStop(1, '#7c2d12');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    // Solar flares
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = Math.random() * 20 + 5;
      const fg = ctx.createRadialGradient(x, y, 0, x, y, r);
      fg.addColorStop(0, 'rgba(255,255,200,0.5)');
      fg.addColorStop(1, 'transparent');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial
          map={sunTexture}
          emissive={new THREE.Color('#f97316')}
          emissiveIntensity={0.8}
          roughness={1}
          metalness={0}
        />
      </mesh>
      {/* Corona glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshStandardMaterial
          color="#fbbf24"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshStandardMaterial
          color="#f97316"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
      {/* Sun light */}
      <pointLight intensity={3} color="#fbbf24" distance={30} />
    </group>
  );
}

export default function PlanetScene() {
  return (
    <Canvas
      camera={{ position: [0, 4, 14], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[-12, 8, 8]} intensity={2.2} color="#7c3aed" />
      <pointLight position={[12, -5, -8]} intensity={1.8} color="#06b6d4" />
      <pointLight position={[0, 12, 0]} intensity={1.0} color="#ffffff" />

      <Stars radius={100} depth={60} count={5000} factor={3} saturation={0.7} fade speed={0.3} />
      <GalaxyParticles count={1800} />

      {/* Central sun */}
      <CentralSun />

      {/* Main planet — purple gas giant with rings */}
      <GalaxyPlanet
        position={[0, 0, 0]}
        radius={2.2}
        color1="#7c3aed"
        color2="#1e1b4b"
        speed={0.003}
        ringColor="#a78bfa"
        emissiveIntensity={0.1}
        name="AETHON PRIME"
        cloudColor="#c4b5fd"
      />

      {/* Orbiting planets */}
      <OrbitingPlanet
        orbitRadius={5.5}
        orbitSpeed={0.18}
        orbitTilt={0.2}
        radius={0.9}
        color1="#0e7490"
        color2="#164e63"
        speed={0.006}
        emissiveIntensity={0.09}
        name="CYAN WORLD"
        cloudColor="#67e8f9"
      />

      <OrbitingPlanet
        orbitRadius={7.2}
        orbitSpeed={0.12}
        orbitTilt={0.3}
        radius={0.65}
        color1="#be185d"
        color2="#4c0519"
        speed={0.009}
        emissiveIntensity={0.14}
        name="RED DWARF"
      />

      <OrbitingPlanet
        orbitRadius={9.0}
        orbitSpeed={0.08}
        orbitTilt={0.15}
        radius={0.5}
        color1="#d97706"
        color2="#78350f"
        speed={0.007}
        emissiveIntensity={0.07}
        name="AMBER ROCK"
      />

      <OrbitingPlanet
        orbitRadius={10.8}
        orbitSpeed={0.055}
        orbitTilt={0.4}
        radius={0.4}
        color1="#10b981"
        color2="#064e3b"
        speed={0.011}
        emissiveIntensity={0.1}
        name="VERDANT"
      />

      {/* Orbit paths */}
      <OrbitPath radius={5.5} opacity={0.12} tilt={0.2} />
      <OrbitPath radius={7.2} opacity={0.09} tilt={0.3} />
      <OrbitPath radius={9.0} opacity={0.07} tilt={0.15} />
      <OrbitPath radius={10.8} opacity={0.05} tilt={0.4} />

      {/* Nebula clouds */}
      <NebulaCloud position={[-8, 3, -5]} color="#7c3aed" scale={1.5} />
      <NebulaCloud position={[10, -2, -8]} color="#06b6d4" scale={1.2} />
      <NebulaCloud position={[0, 6, -10]} color="#a78bfa" scale={2} />

      {/* Asteroid belt */}
      <AsteroidBelt count={180} radius={6.3} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 1.6}
        minPolarAngle={Math.PI / 3}
      />
    </Canvas>
  );
}
