"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Transmission received. Welcome to the encrypted briefing channel, Agent.");
    setEmail("");
  };

  return (
    <section id="contact" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#B71C1C] to-[#7B1010] px-8 py-16 sm:px-16 sm:py-24">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#F9A825]/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#F9A825]/10 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full mb-6">
              <span className="text-xs font-mono text-white/80">ENCRYPTED CHANNEL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Secure Transmission
            </h2>
            <p className="text-lg text-red-100 mb-8">
              Whether you&apos;ve cracked the code or you&apos;re still searching —
              subscribe to receive encrypted mission briefings, puzzle updates,
              and early access to Phase 2: CSS Battle.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="agent@shield.gov"
                required
                className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FFD54F]/50"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-[#FFD54F] text-[#0D0D0D] font-medium rounded-full hover:bg-[#F9A825] transition-colors shadow-lg"
              >
                Transmit
              </button>
            </form>

            <p className="text-red-200 text-sm mt-4 font-mono">
              All transmissions AES-256 encrypted. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
