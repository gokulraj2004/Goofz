"use client";

import { Suspense, useMemo } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function ShirtModel() {
  // Use shirt1 front and back for the 360° experience
  const frontTexture = useLoader(
    THREE.TextureLoader,
    "/shirts/shirt1/52f305dc-99d0-45d4-bf98-564d1ec28a44.png"
  );
  const backTexture = useLoader(
    THREE.TextureLoader,
    "/shirts/shirt1/backshirts.png"
  );

  useMemo(() => {
    frontTexture.colorSpace = THREE.SRGBColorSpace;
    backTexture.colorSpace = THREE.SRGBColorSpace;
    frontTexture.anisotropy = 8;
    backTexture.anisotropy = 8;
  }, [frontTexture, backTexture]);

  // Front half of cylinder
  const frontHalfGeo = useMemo(() => {
    return new THREE.CylinderGeometry(1.2, 1.1, 3, 32, 1, true, 0, Math.PI);
  }, []);

  // Back half of cylinder
  const backHalfGeo = useMemo(() => {
    return new THREE.CylinderGeometry(1.2, 1.1, 3, 32, 1, true, Math.PI, Math.PI);
  }, []);

  const frontMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: frontTexture,
      roughness: 0.6,
      metalness: 0.0,
      side: THREE.FrontSide,
      transparent: true,
      alphaTest: 0.05,
      envMapIntensity: 0.3,
    });
  }, [frontTexture]);

  const backMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      map: backTexture,
      roughness: 0.6,
      metalness: 0.0,
      side: THREE.FrontSide,
      transparent: true,
      alphaTest: 0.05,
      envMapIntensity: 0.3,
    });
  }, [backTexture]);

  return (
    <group position={[0, 0.1, 0]}>
      <mesh geometry={frontHalfGeo} material={frontMaterial} />
      <mesh geometry={backHalfGeo} material={backMaterial} />
    </group>
  );
}

interface ProductViewerProps {
  className?: string;
}

export default function ProductViewer({ className = "" }: ProductViewerProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{
          fov: 38,
          position: [0, 0, 5.5],
          near: 0.1,
          far: 30,
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "low-power",
        }}
        dpr={[1, 1.5]}
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #f7f7f7 100%)",
          borderRadius: "1rem",
        }}
      >
        {/* Brighter background */}
        <color attach="background" args={["#ffffff"]} />

        {/* Brighter studio lighting */}
        <ambientLight intensity={1.2} color="#ffffff" />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-4, 4, 3]} intensity={1.0} color="#f8f8ff" />
        <directionalLight position={[0, 3, -4]} intensity={0.6} color="#fffaf0" />
        <directionalLight position={[0, -2, 3]} intensity={0.4} color="#ffffff" />

        <Suspense fallback={null}>
          <ShirtModel />
        </Suspense>

        <ContactShadows
          position={[0, -1.6, 0]}
          opacity={0.2}
          scale={5}
          blur={2.5}
          far={3}
          resolution={128}
        />

        {/* Drag to rotate - auto-rotates when idle */}
        <OrbitControls
          autoRotate
          autoRotateSpeed={1.5}
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.8}
          dampingFactor={0.05}
          enableDamping
        />
      </Canvas>
    </div>
  );
}
