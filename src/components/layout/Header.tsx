"use client";

import Link from "next/link";
import QuantumLogo from "@/components/puzzle/QuantumLogo";
import Navigation from "./Navigation";
import MissionProgress from "./MissionProgress";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/90 backdrop-blur-md border-b border-[#4FC3F7]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center">
            <QuantumLogo className="h-10 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Navigation />
            <MissionProgress />
          </div>

          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <MissionProgress />
            </div>
            <a
              href="#terminal"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#B71C1C] to-[#F9A825] rounded-full hover:from-[#E53935] hover:to-[#FFD54F] transition-all shadow-md hover:shadow-lg font-mono"
            >
              ENTER ACCESS CODE
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
