"use client";

export default function QuantumLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 50"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="quantumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4FC3F7" />
          <stop offset="100%" stopColor="#0288D1" />
        </linearGradient>
        <radialGradient id="arcCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4FC3F7" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#0288D1" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0288D1" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Arc Reactor - Outer Ring */}
      <circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke="url(#quantumGradient)"
        strokeWidth="2"
      />

      {/* Arc Reactor - Middle Ring */}
      <circle
        cx="25"
        cy="25"
        r="14"
        fill="none"
        stroke="url(#quantumGradient)"
        strokeWidth="1.5"
        opacity="0.7"
      />

      {/* Arc Reactor - Inner Ring */}
      <circle
        cx="25"
        cy="25"
        r="8"
        fill="none"
        stroke="url(#quantumGradient)"
        strokeWidth="1.5"
      />

      {/* Arc Reactor - Glowing Core */}
      <circle
        cx="25"
        cy="25"
        r="5"
        fill="url(#arcCoreGlow)"
      />

      {/* Radial Spokes */}
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 25 + 9 * Math.cos(rad);
        const y1 = 25 + 9 * Math.sin(rad);
        const x2 = 25 + 19 * Math.cos(rad);
        const y2 = 25 + 19 * Math.sin(rad);
        return (
          <line
            key={angle}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#4FC3F7"
            strokeWidth="1"
            opacity="0.5"
          />
        );
      })}

      {/* Company Name */}
      <text
        x="52"
        y="22"
        fontFamily="system-ui, sans-serif"
        fontSize="16"
        fontWeight="bold"
        fill="#ededed"
        letterSpacing="3"
      >
        STARK
      </text>
      <text
        x="52"
        y="38"
        fontFamily="system-ui, sans-serif"
        fontSize="9"
        fill="#4FC3F7"
        letterSpacing="5"
      >
        INDUSTRIES
      </text>

      {/* Hidden puzzle element - PRESERVE EXACTLY */}
      <text
        x="0"
        y="0"
        fill="none"
        data-hint="Each number is a letter... (65=A, 66=B, 67=C...) Decode this to find the secret code for window.initTimingSequence()"
        data-code="51 56 52 55"
        id="hidden-quantum-path"
      />
    </svg>
  );
}
