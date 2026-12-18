import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./landing.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--ax-font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--ax-font-mono",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--ax-font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Auxgens — Cybersecurity, Compliance & AI Engineering",
  description:
    "Auxgens is a global cybersecurity partner. 24/7 SOC, GRC, virtual CISO, privacy compliance and forward-deployed AI engineering across Asia, EMEA and the United States.",
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`ax ${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      {children}
    </div>
  );
}
