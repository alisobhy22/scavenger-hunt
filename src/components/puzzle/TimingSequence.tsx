"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    initTimingSequence?: (code: number) => void;
  }
}

export default function TimingSequence() {
  useEffect(() => {
    window.initTimingSequence = (code: number) => {
      if (code === 3847) {
        console.log(
          "%cNipun For President!",
          "color: #10b981; font-weight: bold; font-size: 24px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);"
        );
        console.log(
          "%c[J.A.R.V.I.S.] Congratulations, Agent! You've completed the Stark Industries security assessment.",
          "color: #FFD54F; font-size: 14px;"
        );
        console.log(
          "%c[J.A.R.V.I.S.] Now enter this code in the Security Terminal below to unlock Phase 2.",
          "color: #4FC3F7; font-size: 13px;"
        );

        // Dispatch clue event
        localStorage.setItem("stark-clue-7", "true");
        window.dispatchEvent(
          new CustomEvent("stark-clue-found", { detail: { clue: 7 } })
        );
      } else {
        console.log(
          "%c[J.A.R.V.I.S.] Invalid sequence code. Keep searching, Agent...",
          "color: #ef4444; font-size: 12px;"
        );
      }
    };

    return () => {
      delete window.initTimingSequence;
    };
  }, []);

  return null;
}
