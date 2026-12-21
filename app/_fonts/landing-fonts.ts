import localFont from "next/font/local";

/*
 * Self-hosted copies of Geist, Geist Mono and Instrument Serif (latin subset, OFL licensed),
 * used by the /landing, /landing-2 and /landing-3 layouts.
 * next/font/google failed on Vercel builds for these families (Google returned font file URLs
 * without an extension, which crashes the Next 15.5 loader), so they are bundled from the repo.
 */

export const geist = localFont({
  src: "./Geist-latin.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--ax-font-sans",
  display: "swap",
});

export const geistMono = localFont({
  src: "./GeistMono-latin.woff2",
  weight: "400 500",
  style: "normal",
  variable: "--ax-font-mono",
  display: "swap",
});

export const instrument = localFont({
  src: [
    { path: "./InstrumentSerif-latin.woff2", weight: "400", style: "normal" },
    { path: "./InstrumentSerif-Italic-latin.woff2", weight: "400", style: "italic" },
  ],
  variable: "--ax-font-serif",
  display: "swap",
});
