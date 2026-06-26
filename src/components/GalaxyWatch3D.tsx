"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PointMaterial } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

function WatchBody() {
  const watchRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (watchRef.current) {
      watchRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
      watchRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
    }
  });

  return (
    <group ref={watchRef} scale={1.2}>
      {/* Watch Case (Metallic Cylinder) */}
      <mesh castShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.4, 32]} />
        <meshStandardMaterial
          color="#151515"
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      {/* Bezel Ring */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.52, 1.52, 0.05, 32]} />
        <meshStandardMaterial
          color="#0f0f0f"
          metalness={0.9}
          roughness={0.3}
        />
      </mesh>

      {/* Screen (Black glossy glass disk) */}
      <mesh position={[0, 0.21, 0]}>
        <cylinderGeometry args={[1.35, 1.35, 0.02, 32]} />
        <meshStandardMaterial
          color="#050505"
          roughness={0.05}
          metalness={0.95}
        />
      </mesh>

      {/* Electric Blue Inner Glowing Ring on watch face */}
      <mesh position={[0, 0.22, 0]}>
        <ringGeometry args={[1.2, 1.3, 32]} />
        <meshBasicMaterial color="#4F7CFF" side={THREE.DoubleSide} />
      </mesh>

      {/* Digital Crown (Button) */}
      <mesh position={[1.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 0.15, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Side Button */}
      <mesh position={[1.45, 0, 0.5]} rotation={[0, 0.3, Math.PI / 2]}>
        <boxGeometry args={[0.08, 0.08, 0.25]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Watch Straps */}
      <mesh position={[0, -0.1, 2.1]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[1.1, 0.12, 2.2]} />
        <meshStandardMaterial color="#111111" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.1, -2.1]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[1.1, 0.12, 2.2]} />
        <meshStandardMaterial color="#111111" roughness={0.85} />
      </mesh>

      {/* Glowing Activity Indicators on Watch Face */}
      <mesh position={[0, 0.221, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.8, 0.9, 32, 1, 0, Math.PI * 1.6]} />
        <meshBasicMaterial color="#4F7CFF" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.221, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 3]}>
        <ringGeometry args={[0.6, 0.7, 32, 1, 0, Math.PI * 1.1]} />
        <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 350;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.01) * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.5}
      />
    </points>
  );
}

export default function GalaxyWatch3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-transparent">
        <div className="relative w-64 h-64 rounded-full border border-primary/20 bg-zinc-950 flex items-center justify-center animate-pulse shadow-[0_0_50px_rgba(79,124,255,0.15)]">
          <div className="w-48 h-48 rounded-full border border-primary/40 flex items-center justify-center">
            <div className="w-36 h-36 rounded-full bg-zinc-900 border border-primary flex items-center justify-center">
              <span className="font-mono text-xs text-primary font-bold">GALAXY WATCH</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px]">
      <Canvas camera={{ position: [0, 4, 6], fov: 40 }} eventSource={undefined} eventPrefix="client">
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[-5, 5, 2]} intensity={1} />
        <spotLight position={[0, 8, 0]} angle={0.3} penumbra={1} intensity={1} castShadow />
        
        <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.6}>
          <WatchBody />
        </Float>
        
        <Particles />
      </Canvas>
    </div>
  );
}
