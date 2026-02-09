"use client";

import { useState, useEffect, useCallback } from "react";

interface JarvisTypewriterProps {
  lines: string[];
  speed?: number;
  lineDelay?: number;
  onComplete?: () => void;
  className?: string;
}

export default function JarvisTypewriter({
  lines,
  speed = 30,
  lineDelay = 400,
  onComplete,
  className = "",
}: JarvisTypewriterProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleComplete = useCallback(() => {
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      setIsComplete(true);
      handleComplete();
      return;
    }

    const currentLine = lines[currentLineIndex];

    if (currentCharIndex === 0 && currentLineIndex > 0) {
      const timeout = setTimeout(() => {
        setCurrentCharIndex(1);
      }, lineDelay);
      return () => clearTimeout(timeout);
    }

    if (currentCharIndex <= currentLine.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const updated = [...prev];
          updated[currentLineIndex] = currentLine.slice(0, currentCharIndex);
          return updated;
        });

        if (currentCharIndex === currentLine.length) {
          setCurrentLineIndex((prev) => prev + 1);
          setCurrentCharIndex(0);
        } else {
          setCurrentCharIndex((prev) => prev + 1);
        }
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, currentCharIndex, lines, speed, lineDelay, handleComplete]);

  // Initialize first line
  useEffect(() => {
    setDisplayedLines(new Array(lines.length).fill(""));
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsComplete(false);
  }, [lines]);

  return (
    <div className={`font-mono text-sm sm:text-base ${className}`}>
      {displayedLines.map((line, i) => (
        <div
          key={i}
          className={`min-h-[1.5em] ${
            line.startsWith(">")
              ? "text-[#4FC3F7]/70"
              : "text-gray-300"
          }`}
        >
          {line}
          {i === currentLineIndex && !isComplete && (
            <span className="typing-cursor" />
          )}
        </div>
      ))}
      {isComplete && (
        <span className="typing-cursor" />
      )}
    </div>
  );
}
