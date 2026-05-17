"use client";

import { Suspense, useRef } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import FloatingShirt from "./FloatingShirt";
import Particles from "./Particles";

function SceneContent() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const shirtConfigs = [
    { position: [0, 0.3, 0] as [number, number, number], imageUrl: "/shirts/shirt1/52f305dc-99d0-45d4-bf98-564d1ec28a44.png", scale: 0.85, rotationSpeed: 0.25 },
    { position: [-2.8, -0.4, -2] as [number, number, number], imageUrl: "/shirts/shirt2/shirt2front.png", scale: 0.55, rotationSpeed: 0.2 },
    { position: [2.8, 0.7, -1.5] as [number, number, number], imageUrl: "/shirts/shirt3/ChatGPT Image May 17, 2026, 04_22_42 PM.png", scale: 0.6, rotationSpeed: 0.22 },
    { position: [-1.5, 1.5, -3] as [number, number, number], imageUrl: "/shirts/shirt5/ChatGPT Image May 17, 2026, 04_28_21 PM.png", scale: 0.45, rotationSpeed: 0.3 },
    { position: [1.8, -1.2, -2.5] as [number, number, number], imageUrl: "/shirts/shirt6/shirt3.png", scale: 0.5, rotationSpeed: 0.28 },
  ];

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = pointer.x * 0.03;
    groupRef.current.rotation.x = pointer.y * 0.02;
  });

  return (
    <group ref={groupRef}>
      {shirtConfigs.map((config, index) => (
        <FloatingShirt
          key={index}
          position={config.position}
          imageUrl={config.imageUrl}
          scale={config.scale}
          rotationSpeed={config.rotationSpeed}
        />
      ))}

      <Particles count={60} spread={10} size={0.015} opacity={0.35} />

      {/* Bright luxury lighting */}
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight position={[5, 5, 5]} intensity={1.0} color="#ffeedd" />
      <directionalLight position={[-3, 3, -2]} intensity={0.5} color="#e6eeff" />
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{
          fov: 45,
          position: [0, 0, 7],
          near: 0.1,
          far: 50,
        }}
        style={{ background: "transparent" }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "low-power",
        }}
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={["#fefefe", 8, 18]} />
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
