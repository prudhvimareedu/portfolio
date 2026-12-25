import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePrefersReducedMotion, useTheme } from '../../hooks';
import { ErrorBoundary } from '../ErrorBoundary';
import { AvatarModelSlot } from './AvatarModelSlot';
import { WebGLFallback } from './WebGLFallback';

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Genuinely 360-degree rotatable abstract orbital sculpture & light-particle constellation.
 * Supports smooth pointer drag rotation (passed via `dragState` ref) with inertia damping.
 */
function OrbitalSculpture({ isDark, dragState, model3dUrl }) {
  const clusterRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const shardARef = useRef(null);
  const shardBRef = useRef(null);
  const shardCRef = useRef(null);
  const pointsRef = useRef(null);

  const palette = useMemo(
    () =>
      isDark
        ? {
            core: '#8b5cf6',
            wire: '#22d3ee',
            ringA: '#60a5fa',
            ringB: '#c084fc',
            particles: '#a5f3fc',
            shardPurple: '#a78bfa',
            shardCyan: '#22d3ee',
            shardBlue: '#60a5fa',
            particleOpacity: 0.72,
            wireOpacity: 0.28,
          }
        : {
            core: '#7c3aed',
            wire: '#0891b2',
            ringA: '#2563eb',
            ringB: '#7c3aed',
            particles: '#4f46e5',
            shardPurple: '#7c3aed',
            shardCyan: '#0891b2',
            shardBlue: '#2563eb',
            particleOpacity: 0.48,
            wireOpacity: 0.24,
          },
    [isDark],
  );

  const particleGeometry = useMemo(() => {
    const rand = createSeededRandom(2026);
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.6 + rand() * 5.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 0.8;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useEffect(() => () => particleGeometry.dispose(), [particleGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const drag = dragState.current;

    // Gentle auto-spin combined with true 360-degree user drag inertia
    if (!drag.dragging) {
      drag.velX *= Math.pow(0.92, dt * 60);
      drag.velY *= Math.pow(0.92, dt * 60);
      drag.rotY += dt * 0.14;
    }
    drag.rotY += drag.velX;
    drag.rotX += drag.velY;

    if (clusterRef.current) {
      const mouseBiasX = state.pointer.y * 0.16;
      const mouseBiasY = state.pointer.x * 0.24;
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        drag.rotX + mouseBiasX,
        dt * 5,
      );
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        drag.rotY + mouseBiasY,
        dt * 5,
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.15;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.22;
      innerRingRef.current.rotation.y = Math.cos(t * 0.35) * 0.2;
    }
    if (shardARef.current) {
      shardARef.current.position.y = 1.65 + Math.sin(t * 1.1) * 0.18;
      shardARef.current.rotation.x += dt * 0.4;
      shardARef.current.rotation.y += dt * 0.3;
    }
    if (shardBRef.current) {
      shardBRef.current.position.y = -1.35 + Math.cos(t * 0.95) * 0.2;
      shardBRef.current.rotation.z += dt * 0.35;
      shardBRef.current.rotation.x -= dt * 0.25;
    }
    if (shardCRef.current) {
      shardCRef.current.position.x = -2.3 + Math.sin(t * 0.7) * 0.14;
      shardCRef.current.rotation.y -= dt * 0.32;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= dt * 0.032;
      pointsRef.current.rotation.x = Math.sin(t * 0.12) * 0.06;
    }
  });

  return (
    <group position={[1.95, 0.05, -0.4]}>
      <group ref={clusterRef}>
        {model3dUrl ? (
          <AvatarModelSlot modelUrl={model3dUrl} />
        ) : (
          <>
            {/* Outer geodesic lattice — genuinely rotatable 360° */}
            <mesh>
              <icosahedronGeometry args={[2.15, 1]} />
              <meshStandardMaterial
                color={palette.core}
                emissive={palette.core}
                emissiveIntensity={isDark ? 0.32 : 0.08}
                wireframe
                transparent
                opacity={palette.wireOpacity}
                roughness={0.35}
                metalness={0.6}
              />
            </mesh>

            {/* Primary tilted torus halo */}
            <mesh ref={outerRingRef} rotation={[Math.PI * 0.38, 0.25, 0]}>
              <torusGeometry args={[2.85, 0.017, 12, 140]} />
              <meshBasicMaterial color={palette.ringA} transparent opacity={isDark ? 0.48 : 0.34} />
            </mesh>

            {/* Secondary counter-rotating ring */}
            <mesh ref={innerRingRef} rotation={[Math.PI * 0.56, -0.42, 0.2]}>
              <torusGeometry args={[2.45, 0.014, 12, 120]} />
              <meshBasicMaterial color={palette.ringB} transparent opacity={isDark ? 0.44 : 0.3} />
            </mesh>

            {/* Subtle floating geometric tech shards */}
            <mesh ref={shardARef} position={[2.2, 1.65, 0.6]}>
              <octahedronGeometry args={[0.22, 0]} />
              <meshPhysicalMaterial
                color={palette.shardCyan}
                emissive={palette.shardCyan}
                emissiveIntensity={isDark ? 0.35 : 0.12}
                roughness={0.18}
                metalness={0.4}
                transparent
                opacity={0.78}
              />
            </mesh>

            <mesh ref={shardBRef} position={[1.9, -1.35, 0.9]}>
              <dodecahedronGeometry args={[0.19, 0]} />
              <meshPhysicalMaterial
                color={palette.shardPurple}
                emissive={palette.shardPurple}
                emissiveIntensity={isDark ? 0.35 : 0.1}
                roughness={0.22}
                metalness={0.45}
                transparent
                opacity={0.72}
              />
            </mesh>

            <mesh ref={shardCRef} position={[-2.3, 0.65, 0.8]}>
              <boxGeometry args={[0.24, 0.24, 0.24]} />
              <meshStandardMaterial
                color={palette.shardBlue}
                wireframe
                transparent
                opacity={0.62}
              />
            </mesh>
          </>
        )}
      </group>

      {/* Ambient light-particle field */}
      <points ref={pointsRef} geometry={particleGeometry}>
        <pointsMaterial
          color={palette.particles}
          size={0.044}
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

export default function HeroScene({ dragStateRef, model3dUrl = null }) {
  const { isDark } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [supported, setSupported] = useState(true);
  const internalDrag = useRef({ dragging: false, rotX: 0.12, rotY: 0, velX: 0, velY: 0 });
  const activeDragRef = dragStateRef || internalDrag;

  useEffect(() => {
    setSupported(canUseWebGL());
  }, []);

  if (reducedMotion || !supported) {
    return <WebGLFallback />;
  }

  return (
    <ErrorBoundary fallback={<WebGLFallback />}>
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-85 lg:opacity-100"
        aria-hidden="true"
      >
        <Canvas
          camera={{ position: [0, 0, 7.6], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault();
              setSupported(false);
            });
          }}
        >
          <ambientLight intensity={isDark ? 0.65 : 0.92} />
          <pointLight position={[5, 4, 6]} intensity={isDark ? 1.5 : 0.9} color="#8b5cf6" />
          <pointLight position={[-4, -3, 5]} intensity={isDark ? 1.2 : 0.72} color="#06b6d4" />
          <OrbitalSculpture isDark={isDark} dragState={activeDragRef} model3dUrl={model3dUrl} />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
