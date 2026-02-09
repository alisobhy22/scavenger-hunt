"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const CORRECT_CODE = "3847";

const wrongQuips = [
  "I'm afraid that's not the correct sequence, Agent.",
  "Negative. The code is derived from the page itself.",
  "Access denied. Mr. Stark hid the answer in layers.",
  "Incorrect. Perhaps revisit the Intelligence Files.",
  "That's not it. Some elements cast shadows in the DOM.",
];

export default function Terminal() {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [attempts, setAttempts] = useState(0);
  const [status, setStatus] = useState<"idle" | "checking" | "denied" | "granted">("idle");
  const [jarvisMessage, setJarvisMessage] = useState("Awaiting access code input...");
  const [showBattle, setShowBattle] = useState(false);
  const [correctSequence, setCorrectSequence] = useState<boolean[]>([false, false, false, false]);
  const [shaking, setShaking] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Check if already solved
  useEffect(() => {
    if (localStorage.getItem("stark-access-granted") === "true") {
      setStatus("granted");
      setDigits(["3", "8", "4", "7"]);
      setCorrectSequence([true, true, true, true]);
      setJarvisMessage("Access previously granted. Welcome back, Agent.");
      setShowBattle(true);
    }
  }, []);

  const handleDenied = useCallback((newAttempts: number) => {
    setStatus("denied");
    setShaking(true);
    setTimeout(() => setShaking(false), 500);

    if (newAttempts >= 10) {
      setJarvisMessage(
        "The Verified badges on the Security Roster contain data hidden inside their Shadow DOM."
      );
    } else if (newAttempts >= 5) {
      setJarvisMessage(
        "The Intelligence Files section contains strategic guidance."
      );
    } else {
      setJarvisMessage(wrongQuips[(newAttempts - 1) % wrongQuips.length]);
    }

    setTimeout(() => {
      setStatus("idle");
      setDigits(["", "", "", ""]);
      inputRefs.current[0]?.focus();
    }, 1500);
  }, []);

  const handleGranted = useCallback(() => {
    setStatus("granted");

    // Sequentially light digits green
    const delays = [0, 150, 300, 450];
    delays.forEach((delay, i) => {
      setTimeout(() => {
        setCorrectSequence((prev) => {
          const updated = [...prev];
          updated[i] = true;
          return updated;
        });
      }, delay);
    });

    setTimeout(() => {
      setJarvisMessage("ACCESS GRANTED");
    }, 600);

    setTimeout(() => {
      setJarvisMessage(
        "Excellent work, Agent. Mr. Stark would be impressed. All suit protocols are now unlocked. Proceed to Phase 2: CSS Battle."
      );
      // Call the timing sequence function
      window.initTimingSequence?.(3847);
      localStorage.setItem("stark-access-granted", "true");
      setShowBattle(true);
    }, 1800);
  }, []);

  const checkCode = useCallback(
    (newDigits: string[]) => {
      const code = newDigits.join("");
      if (code.length !== 4) return;

      setStatus("checking");
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      setTimeout(() => {
        if (code === CORRECT_CODE) {
          handleGranted();
        } else {
          handleDenied(newAttempts);
        }
      }, 500);
    },
    [attempts, handleGranted, handleDenied]
  );

  const handleDigitChange = (index: number, value: string) => {
    if (status === "granted" || status === "checking") return;

    // Only allow single digits
    const digit = value.replace(/\D/g, "").slice(-1);
    const newDigits = [...digits];
    newDigits[index] = digit;
    setDigits(newDigits);

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-check when all 4 digits entered
    if (digit && index === 3 && newDigits.every((d) => d !== "")) {
      checkCode(newDigits);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (status === "granted" || status === "checking") return;

    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "Enter") {
      if (digits.every((d) => d !== "")) {
        checkCode(digits);
      }
    }
  };

  const cssBattleUrl = process.env.NEXT_PUBLIC_CSS_BATTLE_URL || "#";

  return (
    <section id="terminal" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Access <span className="gradient-text">Terminal</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Enter the 4-digit security code to unlock Stark Industries protocols.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
          {/* CRT Terminal */}
          <div
            className={`crt-screen relative bg-[#0a0a1a] border border-[#4FC3F7]/20 rounded-2xl p-8 sm:p-12 ${
              shaking ? "terminal-shake" : ""
            }`}
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-8">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 text-xs font-mono text-gray-600">
                STARK INDUSTRIES SECURITY TERMINAL v2.1
              </span>
            </div>

            {/* J.A.R.V.I.S. message */}
            <div className="mb-8 p-4 bg-[#4FC3F7]/5 border border-[#4FC3F7]/10 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    status === "granted"
                      ? "bg-green-400"
                      : status === "denied"
                      ? "bg-red-400"
                      : "bg-[#4FC3F7] animate-pulse"
                  }`}
                />
                <span className="text-xs font-mono text-[#4FC3F7]/70">
                  J.A.R.V.I.S.
                </span>
              </div>
              <p
                className={`font-mono text-sm leading-relaxed ${
                  status === "granted"
                    ? "text-green-400"
                    : status === "denied"
                    ? "text-red-400"
                    : "text-gray-300"
                }`}
              >
                {jarvisMessage}
              </p>
            </div>

            {/* Digit inputs */}
            <div className="flex justify-center gap-4 mb-8">
              {digits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  disabled={status === "granted" || status === "checking"}
                  className={`digit-input ${
                    correctSequence[i]
                      ? "correct"
                      : status === "denied"
                      ? "denied"
                      : ""
                  }`}
                />
              ))}
            </div>

            {/* Attempt counter */}
            <div className="text-center">
              {status !== "granted" && (
                <p className="text-xs font-mono text-gray-600">
                  ATTEMPTS: {attempts} | STATUS:{" "}
                  <span
                    className={
                      status === "denied"
                        ? "text-red-400"
                        : status === "checking"
                        ? "text-yellow-400"
                        : "text-gray-500"
                    }
                  >
                    {status === "checking"
                      ? "VERIFYING..."
                      : status === "denied"
                      ? "DENIED"
                      : "AWAITING INPUT"}
                  </span>
                </p>
              )}
            </div>

            {/* CSS Battle button on success */}
            {showBattle && (
              <div className="mt-8 text-center animate-[fade-in-up_0.5s_ease-out]">
                <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-xl">
                  <p className="text-green-400 font-mono text-xs">
                    ALL SUIT PROTOCOLS UNLOCKED — PHASE 2 AVAILABLE
                  </p>
                </div>
                <a
                  href={cssBattleUrl}
                  className="repulsor-btn inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-[#B71C1C] to-[#F9A825] rounded-full hover:from-[#E53935] hover:to-[#FFD54F] transition-all shadow-lg hover:shadow-xl"
                >
                  PROCEED TO CSS BATTLE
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
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
