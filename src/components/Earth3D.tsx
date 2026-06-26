"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

function Globe() {
  const globeRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = elapsed * 0.1;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = -elapsed * 0.05;
    }
  });

  const dotCount = 350;
  const positions = new Float32Array(dotCount * 3);
  for (let i = 0; i < dotCount; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 1.6;
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  return (
    <group ref={globeRef}>
      {/* Inner solid sphere with deep indigo shine */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          color="#060c1e"
          roughness={0.7}
          metalness={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Wireframe network globe */}
      <mesh>
        <sphereGeometry args={[1.53, 16, 16]} />
        <meshStandardMaterial
          color="#4F7CFF"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Network points (continents/nodes) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={dotCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#4F7CFF"
          size={0.05}
          transparent
          opacity={0.8}
          sizeAttenuation={true}
        />
      </points>
    </group>
  );
}

export default function Earth3D() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-transparent">
        <div className="relative w-48 h-48 rounded-full border border-primary/20 bg-zinc-950 flex items-center justify-center animate-pulse shadow-[0_0_50px_rgba(79,124,255,0.1)]">
          <div className="w-36 h-36 rounded-full border border-primary/40 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-zinc-900 border border-primary flex items-center justify-center">
              <span className="font-mono text-xs text-primary font-bold">GLOBE</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[300px]">
      <Canvas camera={{ position: [0, 0, 4], fof: 45 } as any} eventSource={undefined} eventPrefix="client">
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#4F7CFF" />
        <directionalLight position={[-5, 5, 2]} intensity={0.5} />
        <Float speed={1.2} floatIntensity={0.25} rotationIntensity={0.15}>
          <Globe />
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
