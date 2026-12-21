import type { Metadata } from "next";
import { cormorant, outfit } from "./_fonts/site-fonts";
import "./globals.css";
import "./landing.css";
import "./pages.css";
import "./assistant.css";
import Assistant from "./components/Assistant";
import ScrollToTop from "./components/ScrollToTop";

export const metadata: Metadata = {
  title: "Auxgens — Securing Your Digital Future",
  description:
    "Auxgens is a global cybersecurity partner helping organisations protect data, systems, and trust across Asia, EMEA, and United States of America.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body>
        {children}
        <ScrollToTop />
        <Assistant />
      </body>
    </html>
  );
}
