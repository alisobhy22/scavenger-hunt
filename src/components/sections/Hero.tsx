"use client";

import { useState } from "react";
import IronManHelmet from "@/components/three/IronManHelmet";
import JarvisTypewriter from "@/components/ui/JarvisTypewriter";
import HintModal from "@/components/ui/HintModal";

const briefingLines = [
  "> INITIALIZING SECURE CHANNEL...",
  "> ENCRYPTION: AES-256 | STATUS: ACTIVE",
  "",
  "Good evening. I am J.A.R.V.I.S.",
  "",
  "Mr. Stark's servers have been locked down following",
  "a Level 5 security breach. All suit protocols and",
  "Avengers Initiative files are behind an emergency",
  "access code.",
  "",
  "Your mission: Find the 4-digit access code",
  "hidden within this website.",
  "",
  "Seven clues. One code. Zero hand-holding.",
  "You'll need your browser's developer tools",
  "and the instincts of a spy.",
  "",
  "> MISSION STATUS: ACTIVE",
  "> DIFFICULTY: S.H.I.E.L.D. LEVEL 7",
];

export default function Hero() {
  const [hintOpen, setHintOpen] = useState(false);
  const [briefingDone, setBriefingDone] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0D0D0D]">
      {/* HUD Grid Background */}
      <div className="absolute inset-0 hud-grid" />

      {/* Scan line animation */}
      <div className="hud-scanline" />

      {/* Background glow accents */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#B71C1C]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#F9A825]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4FC3F7]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left column: 3D Helmet */}
          <div className="order-2 md:order-1">
            <IronManHelmet solved={false} />
          </div>

          {/* Right column: Briefing */}
          <div className="order-1 md:order-2">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#4FC3F7]/10 rounded-full border border-[#4FC3F7]/20 mb-6">
              <span className="w-2 h-2 bg-[#4FC3F7] rounded-full animate-pulse" />
              <span className="text-sm text-[#4FC3F7] font-mono">
                SECURE CHANNEL — ENCRYPTED
              </span>
            </div>

            {/* Typewriter briefing */}
            <div className="bg-[#0a0a1a]/80 border border-[#4FC3F7]/10 rounded-2xl p-6 sm:p-8 mb-8">
              <JarvisTypewriter
                lines={briefingLines}
                speed={25}
                lineDelay={300}
                onComplete={() => setBriefingDone(true)}
              />
            </div>

            {/* Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-opacity duration-500 ${
                briefingDone ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <a
                href="#intel"
                className="repulsor-btn inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-[#B71C1C] to-[#F9A825] rounded-full hover:from-[#E53935] hover:to-[#FFD54F] transition-all shadow-lg hover:shadow-xl"
              >
                Begin Mission
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
              <button
                onClick={() => setHintOpen(true)}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-[#4FC3F7] bg-transparent rounded-full border border-[#4FC3F7]/40 hover:border-[#4FC3F7] hover:bg-[#4FC3F7]/5 transition-all"
              >
                I need a hint
              </button>
            </div>

            {/* Mission params */}
            <div
              className={`mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 transition-opacity duration-500 ${
                briefingDone ? "opacity-100" : "opacity-0"
              }`}
            >
              {[
                { label: "CLUES", value: "7" },
                { label: "DIFFICULTY", value: "ADVANCED" },
                { label: "TOOLS", value: "DEVTOOLS" },
                { label: "TIME", value: "15-30 MIN" },
              ].map((param) => (
                <div
                  key={param.label}
                  className="text-center p-3 bg-[#4FC3F7]/5 border border-[#4FC3F7]/10 rounded-xl"
                >
                  <div className="text-xs font-mono text-gray-500 mb-1">
                    {param.label}
                  </div>
                  <div className="text-sm font-bold text-[#4FC3F7] font-mono">
                    {param.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <HintModal isOpen={hintOpen} onClose={() => setHintOpen(false)} />
    </section>
  );
}
