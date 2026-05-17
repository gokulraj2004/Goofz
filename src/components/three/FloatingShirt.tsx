"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree, useLoader } from "@react-three/fiber";
import * as THREE from "three";

interface FloatingShirtProps {
  position?: [number, number, number];
  rotationSpeed?: number;
  imageUrl?: string;
  scale?: number;
}

export default function FloatingShirt({
  position = [0, 0, 0],
  rotationSpeed = 0.3,
  imageUrl = "/shirts/shirt1.png",
  scale = 1,
}: FloatingShirtProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  // Load the shirt image as a texture
  const texture = useLoader(THREE.TextureLoader, imageUrl);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
  }, [texture]);

  // Curved plane (4:5 aspect ratio) for the shirt image
  const shirtGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1.6, 2, 12, 12);
    const posAttr = geo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      // Subtle curvature so it doesn't look flat
      posAttr.setZ(i, Math.sin(x * 0.8) * 0.06 + Math.cos(y * 0.5) * 0.04);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // Floating oscillation
    groupRef.current.position.y = position[1] + Math.sin(time * 0.6 + position[0]) * 0.12;
    // Slow rotation
    groupRef.current.rotation.y += rotationSpeed * 0.003;
    groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.03;
    // Subtle mouse parallax
    groupRef.current.position.x = position[0] + pointer.x * 0.05;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh geometry={shirtGeometry}>
        <meshStandardMaterial
          map={texture}
          roughness={0.7}
          metalness={0.05}
          transparent
          alphaTest={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
