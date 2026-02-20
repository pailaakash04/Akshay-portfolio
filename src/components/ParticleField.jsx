import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

/* ── Animated Particles ── */
function Particles({ count = 500 }) {
  const mesh = useRef();
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00E5FF"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

/* ── Wireframe Icosahedron (Tech Sphere) ── */
function TechSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial
          color="#00E5FF"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[2.5, 0]} />
        <meshBasicMaterial
          color="#7B61FF"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>
    </Float>
  );
}

/* ── Orbiting Rings ── */
function OrbitalRings() {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) ring1.current.rotation.z = t * 0.3;
    if (ring2.current) ring2.current.rotation.z = t * -0.2;
    if (ring3.current) ring3.current.rotation.z = t * 0.15;
  });

  return (
    <>
      <mesh ref={ring1} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.5, 0.005, 16, 100]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.2} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2.5, Math.PI / 4, 0]}>
        <torusGeometry args={[4, 0.005, 16, 100]} />
        <meshBasicMaterial color="#7B61FF" transparent opacity={0.15} />
      </mesh>
      <mesh ref={ring3} rotation={[Math.PI / 5, -Math.PI / 3, 0]}>
        <torusGeometry args={[4.5, 0.004, 16, 100]} />
        <meshBasicMaterial color="#00FFFF" transparent opacity={0.1} />
      </mesh>
    </>
  );
}

/* ── Main Scene ── */
const ParticleField = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.1} />
        <pointLight position={[10, 10, 10]} intensity={0.3} color="#00E5FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.2} color="#7B61FF" />
        
        <Particles count={400} />
        <TechSphere />
        <OrbitalRings />
        <Stars
          radius={50}
          depth={50}
          count={1000}
          factor={2}
          saturation={0}
          fade
          speed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default ParticleField;
