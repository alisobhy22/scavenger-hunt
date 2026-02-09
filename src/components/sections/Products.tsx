"use client";

import { ReactNode } from "react";

interface Product {
  name: string;
  description: ReactNode;
  icon: ReactNode;
  features: string[];
  classification: string;
}

const products: Product[] = [
  {
    name: "Arc Reactor Core",
    description: (
      <>
        The Arc Reactor&apos;s energy signature has been{" "}
        <span className="text-[#4FC3F7]">
          encoded into the very CSS of this page
        </span>
        . Its quantum frequency is stored{" "}
        <span className="text-[#4FC3F7]">where variables live</span> — invisible
        to the naked eye, but readable by those who know where to look.
      </>
    ),
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
    features: ["CSS Variable Encoding", "Base64 Frequency Layer", "Hidden in Plain Sight"],
    classification: "ENERGY DIVISION",
  },
  {
    name: "J.A.R.V.I.S. Neural Net",
    description: (
      <>
        J.A.R.V.I.S.{" "}
        <span className="text-[#4FC3F7]">
          monitors all system activity, including this console
        </span>
        . Debug logs are suppressed in production, but certain localStorage
        flags can re-enable them. The AI leaves breadcrumbs for those clever
        enough to find them.
      </>
    ),
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    features: ["Console Monitoring", "Debug Flag System", "Breadcrumb Protocol"],
    classification: "AI DIVISION",
  },
  {
    name: "Veronica Defense Grid",
    description: (
      <>
        The orbital defense grid communicates via encrypted API channels. When
        querying Stark endpoints, always{" "}
        <span className="text-[#4FC3F7]">
          check the headers, not just the body
        </span>
        . The most critical intel is often hidden in the response metadata.
      </>
    ),
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    features: ["API Header Intel", "Response Metadata", "Network Tab Recon"],
    classification: "DEFENSE DIVISION",
  },
];

export default function Products() {
  return (
    <section id="intel" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full mb-4">
            <span className="text-xs font-mono text-red-400">CLASSIFICATION: TOP SECRET</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Classified <span className="gradient-text">Intelligence Files</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Each dossier contains strategic intelligence about Stark&apos;s security
            infrastructure. Read carefully — the clues are hidden in the details.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="hud-corners group p-8 bg-[#1A1A2E] rounded-2xl border border-[#4FC3F7]/10 hover:border-[#4FC3F7]/40 hover:shadow-xl hover:shadow-[#4FC3F7]/5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#B71C1C] to-[#F9A825] text-white group-hover:scale-110 transition-transform">
                  {product.icon}
                </div>
                <span className="text-[10px] font-mono text-gray-600 border border-gray-800 px-2 py-1 rounded">
                  {product.classification}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {product.name}
              </h3>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {product.description}
              </p>

              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-gray-500"
                  >
                    <svg
                      className="w-4 h-4 text-[#4FC3F7]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
