import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// 3D Core Sphere with Inner Geometry & Nodes
const TechCore: React.FC = () => {
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const innerSphereRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y += delta * 0.25;
      outerSphereRef.current.rotation.x = Math.sin(t * 0.2) * 0.15;
    }
    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.y -= delta * 0.35;
      innerSphereRef.current.rotation.z += delta * 0.15;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.4;
      ring1Ref.current.rotation.y += delta * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y += delta * 0.5;
      ring2Ref.current.rotation.z += delta * 0.3;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.3;
      ring3Ref.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <group>
      {/* Outer Wireframe Icosahedron */}
      <mesh ref={outerSphereRef}>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshStandardMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.35}
          emissive="#7C3AED"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh ref={innerSphereRef}>
        <dodecahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial
          color="#00F5FF"
          wireframe
          transparent
          opacity={0.7}
          emissive="#00F5FF"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Orbiting Tech Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.8, 0.02, 16, 100]} />
        <meshStandardMaterial color="#00F5FF" emissive="#00F5FF" emissiveIntensity={0.9} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.2, 0.015, 16, 100]} />
        <meshStandardMaterial color="#C084FC" emissive="#A855F7" emissiveIntensity={0.8} />
      </mesh>

      <mesh ref={ring3Ref} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[2.5, 0.015, 16, 100]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
};

// Floating Swarm of Orbiting Nodes
const ParticleSwarm: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#00F5FF'),
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#38BDF8'),
      new THREE.Color('#A855F7')
    ];

    for (let i = 0; i < count; i++) {
      const radius = 2.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const chosenColor = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.12;
      pointsRef.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Error Boundary for Three.js
interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("ThreeJS Canvas Error:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Graceful CSS 3D fallback if WebGL is unavailable or user has reduced motion
export const FallbackTechVisual: React.FC = () => {
  return (
    <div className="relative w-72 h-72 sm:w-88 sm:h-88 mx-auto flex items-center justify-center">
      {/* Outer glowing pulsing orb */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-electric-purple/30 via-cyber-cyan/20 to-transparent blur-2xl animate-pulse" />
      
      {/* Rotating geometric rings */}
      <div className="absolute w-64 h-64 border border-cyber-cyan/30 rounded-full animate-[spin_15s_linear_infinite]" />
      <div className="absolute w-52 h-52 border border-dashed border-electric-violet/40 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
      <div className="absolute w-40 h-40 border-2 border-cyber-sky/20 rounded-full animate-[spin_10s_linear_infinite]" />
      
      {/* Center glowing core */}
      <div className="relative z-10 w-28 h-28 rounded-2xl bg-midnight-900/90 border border-cyber-cyan/50 backdrop-blur-md flex flex-col items-center justify-center p-3 shadow-[0_0_30px_rgba(0,245,255,0.3)]">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-cyan to-electric-purple flex items-center justify-center text-midnight-950 font-mono font-bold text-lg mb-1 shadow-md">
          &lt;/&gt;
        </div>
        <span className="text-[10px] uppercase font-mono tracking-widest text-cyber-cyan">SYSTEM CORE</span>
        <span className="text-[9px] text-slate-400 font-mono">READY</span>
      </div>

      {/* Orbiting tech tags */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-midnight-900/90 border border-cyber-cyan/40 text-[11px] font-mono text-cyber-cyan shadow-sm">
        Three.js
      </div>
      <div className="absolute top-1/2 -right-4 -translate-y-1/2 px-2.5 py-1 rounded-full bg-midnight-900/90 border border-electric-violet/40 text-[11px] font-mono text-purple-300 shadow-sm">
        Cloud & AI
      </div>
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-midnight-900/90 border border-cyber-sky/40 text-[11px] font-mono text-sky-300 shadow-sm">
        Full Stack
      </div>
      <div className="absolute top-1/2 -left-4 -translate-y-1/2 px-2.5 py-1 rounded-full bg-midnight-900/90 border border-rose-500/40 text-[11px] font-mono text-rose-300 shadow-sm">
        .NET & MAUI
      </div>
    </div>
  );
};

export const Interactive3DTech: React.FC = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    // Check reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
      }
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (prefersReducedMotion || !webglSupported) {
    return <FallbackTechVisual />;
  }

  return (
    <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] flex items-center justify-center">
      <ThreeErrorBoundary fallback={<FallbackTechVisual />}>
        <Canvas
          camera={{ position: [0, 0, 6.5], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="cursor-grab active:cursor-grabbing"
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} color="#00F5FF" />
          <pointLight position={[-10, -10, -5]} intensity={0.8} color="#8B5CF6" />

          <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
            <TechCore />
            <ParticleSwarm />
          </Float>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.8}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 3}
          />
        </Canvas>
      </ThreeErrorBoundary>

      {/* Overlay caption */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-midnight-950/70 border border-white/10 backdrop-blur-md text-[11px] font-mono text-slate-400 flex items-center gap-2 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
        Interactive 3D Sphere • Drag to Rotate
      </div>
    </div>
  );
};
