import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ConsoleHint from "@/components/puzzle/ConsoleHint";
import TimingSequence from "@/components/puzzle/TimingSequence";
import RedHerrings from "@/components/puzzle/RedHerrings";
import HtmlComment from "@/components/puzzle/HtmlComment";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stark Industries | Defending Tomorrow's Future",
  description: "Stark Industries — pioneering arc reactor technology, advanced AI defense systems, and next-generation protection for a safer world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <HtmlComment text="J.A.R.V.I.S. MAINTENANCE LOG: Debug mode available. Run localStorage.setItem('debug', 'quantum') in the console, then refresh the page." />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <ConsoleHint />
        <TimingSequence />
        <RedHerrings />
      </body>
    </html>
  );
}
