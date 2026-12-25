import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePrefersReducedMotion, useTheme } from '../../hooks';
import { ErrorBoundary } from '../ErrorBoundary';
import { WebGLFallback } from './WebGLFallback';

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function NeuralSculpture({ isDark }) {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const pointsRef = useRef(null);

  const palette = useMemo(
    () =>
      isDark
        ? {
            core: '#8b5cf6',
            wire: '#22d3ee',
            ringA: '#60a5fa',
            ringB: '#a78bfa',
            particles: '#67e8f9',
            particleOpacity: 0.72,
            wireOpacity: 0.34,
          }
        : {
            core: '#7c3aed',
            wire: '#0891b2',
            ringA: '#2563eb',
            ringB: '#7c3aed',
            particles: '#4f46e5',
            particleOpacity: 0.48,
            wireOpacity: 0.28,
          },
    [isDark],
  );

  const particlePositions = useMemo(() => {
    const rand = createSeededRandom(2026);
    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.4 + rand() * 3.1;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    return geometry;
  }, [particlePositions]);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.34;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, dt * 2.4);
      groupRef.current.rotation.y += dt * 0.14 + (targetY - groupRef.current.rotation.y * 0.15) * dt * 0.6;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.16;
      outerRingRef.current.rotation.x = Math.PI * 0.36 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.22;
      innerRingRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.3) * 0.15;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= dt * 0.04;
      pointsRef.current.rotation.x += dt * 0.02;
    }
  });

  return (
    <group position={[1.45, 0.15, 0]}>
      <group ref={groupRef}>
        {/* Wireframe geometric core */}
        <mesh>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color={palette.core}
            emissive={palette.core}
            emissiveIntensity={isDark ? 0.28 : 0.08}
            wireframe
            transparent
            opacity={palette.wireOpacity}
            roughness={0.35}
            metalness={0.6}
          />
        </mesh>

        {/* Inner translucent crystal core */}
        <mesh>
          <octahedronGeometry args={[0.92, 0]} />
          <meshPhysicalMaterial
            color={palette.wire}
            transparent
            opacity={isDark ? 0.16 : 0.12}
            roughness={0.18}
            metalness={0.3}
            clearcoat={0.8}
          />
        </mesh>

        {/* Orbital rings */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.35, 0.016, 12, 120]} />
          <meshBasicMaterial color={palette.ringA} transparent opacity={isDark ? 0.45 : 0.35} />
        </mesh>

        <mesh ref={innerRingRef} rotation={[Math.PI * 0.58, 0.4, 0]}>
          <torusGeometry args={[1.98, 0.014, 12, 96]} />
          <meshBasicMaterial color={palette.ringB} transparent opacity={isDark ? 0.4 : 0.3} />
        </mesh>
      </group>

      {/* Ambient floating node cloud */}
      <points ref={pointsRef} geometry={particleGeometry}>
        <pointsMaterial
          color={palette.particles}
          size={0.048}
          transparent
          opacity={palette.particleOpacity}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function canUseWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function HeroScene() {
  const { isDark } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(canUseWebGL());
  }, []);

  if (reducedMotion || !supported) {
    return <WebGLFallback />;
  }

  return (
    <ErrorBoundary fallback={<WebGLFallback />}>
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-80 lg:opacity-95"
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0, 0, 7.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              setSupported(false);
            });
          }}
        >
          <ambientLight intensity={isDark ? 0.65 : 0.9} />
          <pointLight position={[5, 4, 6]} intensity={isDark ? 1.4 : 0.9} color="#8b5cf6" />
          <pointLight position={[-4, -3, 5]} intensity={isDark ? 1.1 : 0.7} color="#06b6d4" />
          <NeuralSculpture isDark={isDark} />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
