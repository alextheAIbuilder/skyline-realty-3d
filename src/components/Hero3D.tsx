"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function CityBuildings() {
  const group = useRef<THREE.Group>(null);

  const buildings = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 20; i++) {
      const w = 0.3 + Math.random() * 0.4;
      const h = 0.5 + Math.random() * 2.5;
      const d = 0.3 + Math.random() * 0.4;
      arr.push({
        w, h, d,
        x: (Math.random() - 0.5) * 6,
        z: (Math.random() - 0.5) * 4 - 1,
        color: Math.random() > 0.3 ? "#1e3a5f" : "#0ea5e9",
        emissive: Math.random() > 0.5,
      });
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.3;
    }
  });

  return (
    <group ref={group} position={[0, -1, 0]}>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#0a1628" metalness={0.5} roughness={0.8} />
      </mesh>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial
            color={b.color}
            metalness={0.6}
            roughness={0.3}
            emissive={b.emissive ? "#0ea5e9" : "#000"}
            emissiveIntensity={b.emissive ? 0.15 : 0}
          />
        </mesh>
      ))}
      {/* Featured building */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.6, 3, 0.6]} />
        <meshStandardMaterial color="#0ea5e9" metalness={0.7} roughness={0.2} emissive="#0ea5e9" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [0, 2, 6], fov: 45 }}>
        <ambientLight intensity={0.15} />
        <directionalLight position={[5, 8, 5]} intensity={0.8} color="#fff" />
        <pointLight position={[-3, 4, 3]} intensity={0.6} color="#0ea5e9" />
        <fog attach="fog" args={["#0c1a2e", 5, 15]} />
        <CityBuildings />
      </Canvas>
    </div>
  );
}
