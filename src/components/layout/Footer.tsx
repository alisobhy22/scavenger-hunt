"use client";

import QuantumLogo from "@/components/puzzle/QuantumLogo";

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-gray-300 border-t border-[#4FC3F7]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <QuantumLogo className="h-10 w-auto mb-4" />
            <p className="text-gray-400 max-w-md">
              Stark Industries Secure Assessment Platform. All interactions
              monitored by J.A.R.V.I.S.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <a href="#intel" className="hover:text-[#4FC3F7] transition-colors">
                  Mission Brief
                </a>
              </li>
              <li>
                <a href="#roster" className="hover:text-[#4FC3F7] transition-colors">
                  Security Roster
                </a>
              </li>
              <li>
                <a href="#terminal" className="hover:text-[#4FC3F7] transition-colors">
                  Access Terminal
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Protocol</h4>
            <ul className="space-y-2">
              <li>
                <a href="#contact" className="hover:text-[#4FC3F7] transition-colors">
                  Secure Transmission
                </a>
              </li>
              <li>
                <span className="text-gray-600 text-sm font-mono">
                  CLEARANCE: S.H.I.E.L.D. L7
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Stark Industries. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs font-mono mt-2 sm:mt-0">
            J.A.R.V.I.S. MONITORING ACTIVE
          </p>
        </div>
      </div>
    </footer>
  );
}
