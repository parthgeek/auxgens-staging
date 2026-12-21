import localFont from "next/font/local";

/*
 * Self-hosted Cormorant Garamond and Outfit (latin subset, OFL licensed) for the root layout.
 * Bundled from the repo instead of next/font/google so Vercel builds don't depend on
 * Google Fonts responses at build time (see landing-fonts.ts).
 */

export const cormorant = localFont({
  src: [
    { path: "./CormorantGaramond-latin.woff2", weight: "300 600", style: "normal" },
    { path: "./CormorantGaramond-Italic-latin.woff2", weight: "300 600", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const outfit = localFont({
  src: "./Outfit-latin.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-outfit",
  display: "swap",
});
