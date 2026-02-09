"use client";

import { useEffect } from "react";

export default function ConsoleHint() {
  useEffect(() => {
    const debugMode = localStorage.getItem("debug");

    if (debugMode === "quantum") {
      console.log(
        "%c[J.A.R.V.I.S.] Debug mode activated. Impressive work, Agent.",
        "color: #4FC3F7; font-weight: bold; font-size: 14px;"
      );
      console.log(
        "%c[J.A.R.V.I.S.] I've left a trail in the CSS variables. Look for --quantum-seed in the :root styles.",
        "color: #4FC3F7; font-size: 13px;"
      );
      console.log(
        "%cHint: In the Elements tab, click on <html>, then look at the Styles panel for CSS variables starting with --",
        "color: #888; font-size: 12px;"
      );

      // Dispatch clue event
      localStorage.setItem("stark-clue-2", "true");
      window.dispatchEvent(
        new CustomEvent("stark-clue-found", { detail: { clue: 2 } })
      );
    } else {
      console.log(
        "%c[J.A.R.V.I.S.] Secure channel established. Welcome to Stark Industries, Agent.",
        "color: #4FC3F7; font-weight: bold; font-size: 16px;"
      );
      console.log(
        "%c[J.A.R.V.I.S.] I monitor all activity on this system. If you're looking for clues, start with the page source code...",
        "color: #10b981; font-size: 13px;"
      );
    }
  }, []);

  return null;
}
