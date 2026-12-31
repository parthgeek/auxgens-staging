"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE_OUT } from "./ui";

const links = [
  { href: "#platform", label: "CISOPrime" },
  { href: "#compliance", label: "Compliance" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#method", label: "Method" },
  { href: "/about-us", label: "Company" },
];

export function Mark({ size = 30 }: { size?: number }) {
  return (
    <span className="ax-mark" style={{ width: size, height: size }} aria-hidden="true">
      <img src="/auxgens-logo-transparent.png" alt="" />
    </span>
  );
}

/** Complete Auxgens logo: shield, wordmark (cut from the brand artwork) and tagline. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="ax-lockup" aria-hidden="true">
      <Mark size={size} />
      <span className="ax-lockup-text">
        <img src="/auxgens-wordmark.png" alt="" />
        <small>
          Securing today for
          <br />a better tomorrow
        </small>
      </span>
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setCompact(v > 40));

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="ax-announce">
        <span className="ax-announce-tag">New</span>
        Auxgens achieves ISO 27001 certification for IBSFINtech
        <a href="https://www.ibsfintech.com/" target="_blank" rel="noopener noreferrer">
          Read more →
        </a>
      </div>

      <motion.header
        className={`ax-nav ${compact ? "is-compact" : ""}`}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: EASE_OUT }}
      >
        <a href="/landing-3" className="ax-nav-brand" aria-label="Auxgens home">
          <Logo />
        </a>
        <nav className="ax-nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="/contact-us" className="ax-nav-cta">
          Talk to us
          <span aria-hidden="true">→</span>
        </a>
        <button
          type="button"
          className={`ax-burger ${open ? "is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="ax-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <nav aria-label="Mobile">
              {[...links, { href: "/contact-us", label: "Talk to us" }].map((l, i) => (
                <span className="ax-line" key={l.href}>
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, delay: 0.08 + i * 0.06, ease: EASE_OUT }}
                  >
                    <small>0{i + 1}</small>
                    {l.label}
                  </motion.a>
                </span>
              ))}
            </nav>
            <p className="ax-menu-foot">contact@auxgens.net · Bengaluru · Austin</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
