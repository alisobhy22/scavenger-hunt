"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";

interface HelmetSceneProps {
  solved?: boolean;
}

function Particles({ count, solved }: { count: number; solved?: boolean }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 2;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color={solved ? "#10b981" : "#4FC3F7"}
        transparent
        opacity={0.3}
        sizeAttenuation
      />
    </points>
  );
}

function HelmetGeometry({ solved }: { solved?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const eyeLeftRef = useRef<THREE.Mesh>(null);
  const eyeRightRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const redMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#8B0000",
        metalness: 0.9,
        roughness: 0.2,
      }),
    []
  );

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#F9A825",
        metalness: 0.9,
        roughness: 0.3,
      }),
    []
  );

  const eyeColor = solved ? "#10b981" : "#4FC3F7";

  useFrame((state) => {
    if (!groupRef.current) return;

    // Slow auto-rotation
    groupRef.current.rotation.y += 0.003;

    // Mouse tracking with lerp
    const targetX = pointer.y * 0.3;
    const targetY = pointer.x * 0.5;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.02
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      groupRef.current.rotation.y + targetY * 0.01,
      0.02
    );

    // Eye glow pulsing
    const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
    if (eyeLeftRef.current) {
      (eyeLeftRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
    }
    if (eyeRightRef.current) {
      (eyeRightRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main dome - top of helmet */}
      <mesh material={redMaterial} position={[0, 0.3, 0]}>
        <sphereGeometry args={[1, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>

      {/* Face plate */}
      <mesh material={redMaterial} position={[0, -0.2, 0.15]}>
        <boxGeometry args={[1.4, 0.9, 1.2]} />
      </mesh>

      {/* Chin / jaw */}
      <mesh material={goldMaterial} position={[0, -0.7, 0.3]}>
        <boxGeometry args={[1.0, 0.3, 0.8]} />
      </mesh>

      {/* Forehead accent */}
      <mesh material={goldMaterial} position={[0, 0.45, 0.6]}>
        <boxGeometry args={[0.6, 0.15, 0.5]} />
      </mesh>

      {/* Side panels */}
      <mesh material={goldMaterial} position={[-0.75, 0.0, 0.1]}>
        <boxGeometry args={[0.1, 0.6, 0.8]} />
      </mesh>
      <mesh material={goldMaterial} position={[0.75, 0.0, 0.1]}>
        <boxGeometry args={[0.1, 0.6, 0.8]} />
      </mesh>

      {/* Left eye */}
      <mesh ref={eyeLeftRef} position={[-0.3, 0.0, 0.85]}>
        <planeGeometry args={[0.35, 0.15]} />
        <meshStandardMaterial
          color={eyeColor}
          emissive={eyeColor}
          emissiveIntensity={1}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Right eye */}
      <mesh ref={eyeRightRef} position={[0.3, 0.0, 0.85]}>
        <planeGeometry args={[0.35, 0.15]} />
        <meshStandardMaterial
          color={eyeColor}
          emissive={eyeColor}
          emissiveIntensity={1}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Nose ridge */}
      <mesh material={goldMaterial} position={[0, -0.1, 0.8]}>
        <boxGeometry args={[0.08, 0.4, 0.15]} />
      </mesh>
    </group>
  );
}

export default function HelmetScene({ solved = false }: HelmetSceneProps) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const particleCount = isMobile ? 50 : 200;

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      {/* Arc-blue rim light */}
      <pointLight position={[-3, 0, 3]} color="#4FC3F7" intensity={2} distance={8} />
      {/* Gold underlight */}
      <pointLight position={[0, -3, 2]} color="#F9A825" intensity={1} distance={6} />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <HelmetGeometry solved={solved} />
      </Float>

      <Particles count={particleCount} solved={solved} />

      <Environment preset="city" />
    </>
  );
}
