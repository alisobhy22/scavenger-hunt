"use client";

import { useEffect, useRef } from "react";

// Clue 5: Shadow DOM Web Component with hidden data-q attributes
// Combines to: "timing-sequence-3847"

export default function QuantumBadge() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    // Only define the custom element once
    if (!customElements.get("quantum-badge")) {
      class QuantumBadgeElement extends HTMLElement {
        constructor() {
          super();
          const shadow = this.attachShadow({ mode: "open" });

          // Create the visible badge
          const wrapper = document.createElement("div");
          wrapper.innerHTML = `
            <style>
              .badge {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 4px 12px;
                background: linear-gradient(135deg, #B71C1C 0%, #F9A825 100%);
                border-radius: 9999px;
                font-size: 12px;
                font-weight: 600;
                color: white;
              }
              .checkmark {
                width: 14px;
                height: 14px;
              }
              /* Hidden spans with puzzle data */
              .hidden-data {
                position: absolute;
                width: 1px;
                height: 1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
              }
            </style>
            <div class="badge">
              <svg class="checkmark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Verified
            </div>
            <!-- Hidden data that spells out the next clue -->
            <span class="hidden-data" data-q="t">t</span>
            <span class="hidden-data" data-q="i">i</span>
            <span class="hidden-data" data-q="m">m</span>
            <span class="hidden-data" data-q="i">i</span>
            <span class="hidden-data" data-q="n">n</span>
            <span class="hidden-data" data-q="g">g</span>
            <span class="hidden-data" data-q="-">-</span>
            <span class="hidden-data" data-q="s">s</span>
            <span class="hidden-data" data-q="e">e</span>
            <span class="hidden-data" data-q="q">q</span>
            <span class="hidden-data" data-q="u">u</span>
            <span class="hidden-data" data-q="e">e</span>
            <span class="hidden-data" data-q="n">n</span>
            <span class="hidden-data" data-q="c">c</span>
            <span class="hidden-data" data-q="e">e</span>
            <span class="hidden-data" data-q="-">-</span>
            <span class="hidden-data" data-q="3">3</span>
            <span class="hidden-data" data-q="8">8</span>
            <span class="hidden-data" data-q="4">4</span>
            <span class="hidden-data" data-q="7">7</span>
          `;

          shadow.appendChild(wrapper);
        }
      }

      customElements.define("quantum-badge", QuantumBadgeElement);
    }

    // Create and append the custom element
    const badge = document.createElement("quantum-badge");
    containerRef.current.appendChild(badge);

    return () => {
      if (containerRef.current) {
        const existingBadge = containerRef.current.querySelector("quantum-badge");
        if (existingBadge) {
          containerRef.current.removeChild(existingBadge);
        }
      }
    };
  }, []);

  return <div ref={containerRef} className="inline-block" />;
}
