"use client";

import Link from "next/link";

const navItems = [
  { href: "#intel", label: "Intel" },
  { href: "#roster", label: "Roster" },
  { href: "#terminal", label: "Terminal" },
];

export default function Navigation() {
  return (
    <nav className="flex items-center gap-8">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm font-medium text-gray-400 hover:text-[#4FC3F7] transition-colors font-mono"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
