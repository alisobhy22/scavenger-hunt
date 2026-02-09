"use client";

import { useState } from "react";

interface HintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const hints = [
  {
    level: 1,
    title: "Level 1 — Starting Point",
    text: "Every good spy starts by viewing the source. Right-click this page and select 'View Page Source'. Look for comments left behind by the development team.",
  },
  {
    level: 2,
    title: "Level 2 — Console & Storage",
    text: "The source code mentions setting a value in localStorage. Open your browser's Developer Tools (F12), go to the Console, and follow the instructions from the HTML comment. After refreshing, the console will guide you to CSS variables.",
  },
  {
    level: 3,
    title: "Level 3 — Decoding & APIs",
    text: "The CSS variable --quantum-seed contains a Base64-encoded string. Decode it (try atob() in the console) to find an API endpoint. Visit that endpoint in your browser, then check the Response Headers in the Network tab — not just the body.",
  },
];

export default function HintModal({ isOpen, onClose }: HintModalProps) {
  const [revealedLevel, setRevealedLevel] = useState(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg bg-[#0D0D0D] border border-[#4FC3F7]/30 rounded-2xl p-8 shadow-2xl shadow-[#4FC3F7]/10">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-3 h-3 bg-[#4FC3F7] rounded-full animate-pulse" />
          <h2 className="text-xl font-bold text-white font-mono">
            J.A.R.V.I.S. HINT PROTOCOL
          </h2>
        </div>

        <p className="text-gray-400 text-sm mb-6">
          Revealing classified intelligence. Each level provides progressively more specific guidance.
        </p>

        <div className="space-y-4">
          {hints.map((hint) => (
            <div
              key={hint.level}
              className={`p-4 rounded-xl border transition-all ${
                hint.level <= revealedLevel
                  ? "border-[#4FC3F7]/30 bg-[#4FC3F7]/5"
                  : "border-gray-800 bg-gray-900/50 opacity-50"
              }`}
            >
              <h3 className="text-sm font-semibold text-[#4FC3F7] mb-2 font-mono">
                {hint.title}
              </h3>
              {hint.level <= revealedLevel ? (
                <p className="text-gray-300 text-sm leading-relaxed">
                  {hint.text}
                </p>
              ) : (
                <p className="text-gray-600 text-sm italic">
                  [CLASSIFIED — Reveal previous level first]
                </p>
              )}
            </div>
          ))}
        </div>

        {revealedLevel < 3 && (
          <button
            onClick={() => setRevealedLevel((prev) => Math.min(prev + 1, 3))}
            className="mt-6 w-full py-3 text-sm font-medium text-[#4FC3F7] border border-[#4FC3F7]/30 rounded-xl hover:bg-[#4FC3F7]/10 transition-all font-mono"
          >
            NEED MORE HELP? → REVEAL LEVEL {revealedLevel + 1}
          </button>
        )}

        <p className="text-gray-600 text-xs mt-4 text-center font-mono">
          SECURITY CLEARANCE: PROGRESSIVE DISCLOSURE PROTOCOL
        </p>
      </div>
    </div>
  );
}
