"use client";

import { Canvas } from "@react-three/fiber";
import HelmetScene from "./HelmetScene";

interface HelmetCanvasProps {
  solved?: boolean;
}

export default function HelmetCanvas({ solved = false }: HelmetCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <HelmetScene solved={solved} />
    </Canvas>
  );
}
