import type { Metadata } from "next";
import { geist, geistMono, instrument } from "../_fonts/landing-fonts";
import "./landing.css";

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
