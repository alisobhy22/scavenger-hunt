"use client";

import { useState, useEffect } from "react";

const CLUE_COUNT = 7;

export default function MissionProgress() {
  const [foundClues, setFoundClues] = useState<boolean[]>(
    new Array(CLUE_COUNT).fill(false)
  );
  const [animatingClue, setAnimatingClue] = useState<number | null>(null);

  useEffect(() => {
    // Read from localStorage on mount
    const initial = new Array(CLUE_COUNT).fill(false);
    for (let i = 1; i <= CLUE_COUNT; i++) {
      if (localStorage.getItem(`stark-clue-${i}`) === "true") {
        initial[i - 1] = true;
      }
    }
    setFoundClues(initial);

    // Listen for clue-found events
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      const clueNum = detail?.clue;
      if (clueNum >= 1 && clueNum <= CLUE_COUNT) {
        setFoundClues((prev) => {
          const updated = [...prev];
          updated[clueNum - 1] = true;
          return updated;
        });
        setAnimatingClue(clueNum - 1);
        setTimeout(() => setAnimatingClue(null), 600);
      }
    };

    window.addEventListener("stark-clue-found", handler);
    return () => window.removeEventListener("stark-clue-found", handler);
  }, []);

  const found = foundClues.filter(Boolean).length;

  return (
    <div className="flex items-center gap-1.5" title={`${found}/${CLUE_COUNT} clues found`}>
      {foundClues.map((isFound, i) => (
        <div
          key={i}
          className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
            isFound
              ? "bg-[#4FC3F7] border-[#4FC3F7] shadow-[0_0_8px_rgba(79,195,247,0.6)]"
              : "bg-transparent border-gray-600"
          } ${animatingClue === i ? "progress-ping" : ""}`}
        />
      ))}
    </div>
  );
}
