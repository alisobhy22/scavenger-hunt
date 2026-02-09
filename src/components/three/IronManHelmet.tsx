"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Scene = dynamic(() => import("./HelmetCanvas"), { ssr: false });

interface IronManHelmetProps {
  solved?: boolean;
}

function Fallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        {/* Pulsing arc reactor SVG fallback */}
        <svg
          viewBox="0 0 100 100"
          className="w-32 h-32 arc-reactor-glow"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#4FC3F7"
            strokeWidth="2"
            opacity="0.5"
          />
          <circle
            cx="50"
            cy="50"
            r="28"
            fill="none"
            stroke="#4FC3F7"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <circle
            cx="50"
            cy="50"
            r="16"
            fill="none"
            stroke="#4FC3F7"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="8" fill="#4FC3F7" opacity="0.6" />
          {[0, 60, 120, 180, 240, 300].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <line
                key={angle}
                x1={50 + 18 * Math.cos(rad)}
                y1={50 + 18 * Math.sin(rad)}
                x2={50 + 38 * Math.cos(rad)}
                y2={50 + 38 * Math.sin(rad)}
                stroke="#4FC3F7"
                strokeWidth="1"
                opacity="0.5"
              />
            );
          })}
        </svg>
        <p className="text-[#4FC3F7]/50 text-xs font-mono text-center mt-4">
          INITIALIZING HOLOGRAM...
        </p>
      </div>
    </div>
  );
}

export default function IronManHelmet({ solved = false }: IronManHelmetProps) {
  return (
    <div className="w-full h-[300px] sm:h-[400px] md:h-[500px]">
      <Suspense fallback={<Fallback />}>
        <Scene solved={solved} />
      </Suspense>
    </div>
  );
}
