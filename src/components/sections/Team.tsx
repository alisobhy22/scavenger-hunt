"use client";

import QuantumBadge from "@/components/puzzle/QuantumBadge";

const team = [
  {
    name: "Tony Stark",
    role: "CEO & Lead Engineer",
    bio: "Genius, billionaire, playboy, philanthropist. Creator of the Iron Man suit.",
    verified: true,
  },
  {
    name: "Pepper Potts",
    role: "COO",
    bio: "The one who actually keeps Stark Industries running. Expert in operations and crisis management.",
    verified: true,
  },
  {
    name: "Dr. Bruce Banner",
    role: "Head of Research",
    bio: "World-renowned physicist with a bit of an anger management problem.",
    verified: false,
  },
  {
    name: "James Rhodes",
    role: "VP of Defense Systems",
    bio: "Military liaison and War Machine pilot. Keeps Tony grounded — literally.",
    verified: true,
  },
];

export default function Team() {
  return (
    <section id="roster" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F9A825]/10 border border-[#F9A825]/20 rounded-full mb-4">
            <span className="text-xs font-mono text-[#F9A825]">PERSONNEL FILES</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Security Clearance <span className="gradient-text">Roster</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-4">
            Earth&apos;s mightiest heroes, assembled under one roof to defend
            the future.
          </p>
          <p className="text-[#F9A825] italic max-w-xl mx-auto">
            &ldquo;Those &apos;Verified&apos; badges aren&apos;t just for show. Look closer.&rdquo;
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-[#1A1A2E] rounded-2xl p-6 border border-[#4FC3F7]/10 hover:border-[#4FC3F7]/30 hover:shadow-lg hover:shadow-[#4FC3F7]/5 transition-all"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#B71C1C] to-[#F9A825] flex items-center justify-center text-white text-2xl font-bold">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <h3 className="font-semibold text-white">{member.name}</h3>
                  {member.verified && <QuantumBadge />}
                </div>
                <p className="text-[#FFD54F] text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-500 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
