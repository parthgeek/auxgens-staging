"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import DefenseSphere from "./DefenseSphere";
import ServicesGlobe from "./ServicesGlobe";
import { Button, EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

/* CTA visual candidates. The switcher is a temporary preview control for choosing one. */
const options = [
  { id: "a", name: "Services globe" },
  { id: "b", name: "Defence sphere" },
];

const hud = [
  { label: "Monitor", cls: "ax-hud-a" },
  { label: "Protect", cls: "ax-hud-b" },
  { label: "Recover", cls: "ax-hud-c" },
];

export default function FinalCTA() {
  const [v, setV] = useState("a");

  useEffect(() => {
    const m = window.location.hash.match(/cta-([ab])/);
    if (m) setV(m[1]);
  }, []);
  const pick = (id: string) => {
    setV(id);
    window.history.replaceState(null, "", `#cta-${id}`);
  };

  return (
    <section className={`ax-cta ax-cta-v-${v}`} id="contact">
      <AnimatePresence mode="wait">
        {v === "a" ? (
          <motion.div
            key="a"
            className="ax-cta-sphere ax-cta-globe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ServicesGlobe />
          </motion.div>
        ) : (
          <motion.div
            key="b"
            className="ax-cta-sphere ax-cta-defence"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <DefenseSphere density={800} threatRate={2.2} />
            {hud.map((h, i) => (
              <motion.span
                key={h.label}
                className={`ax-hud ${h.cls}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: EASE_OUT }}
              >
                <i aria-hidden="true" />
                {String(i + 1).padStart(2, "0")} · {h.label}
              </motion.span>
            ))}
            <span className="ax-hud-caption">Shield simulation · threats neutralised at the perimeter</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="ax-wrap ax-cta-inner">
        <Reveal y={16}>
          <Eyebrow tone="dark">Talk to a security lead</Eyebrow>
        </Reveal>
        <h2 className="ax-h1 ax-cta-title">
          <Lines
            lines={[
              <>Your next breach attempt</>,
              <>
                won&rsquo;t wait for <em>Monday.</em>
              </>,
            ]}
          />
        </h2>
        <Reveal delay={0.2}>
          <p className="ax-hero-lead ax-cta-lead">
            Tell us where you think your exposure is. We&rsquo;ll tell you where it actually is — and how to
            close it. Our team responds within one business day.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="ax-hero-ctas ax-cta-ctas">
          <Button href="/contact-us#contact-form">Start the conversation</Button>
          <Button href="mailto:contact@auxgens.net" variant="ghost-dark">
            contact@auxgens.net
          </Button>
        </Reveal>
      </div>

      <div className="hx-switch ax-cta-switch" role="tablist" aria-label="Preview CTA visual">
        <span>CTA visual</span>
        {options.map((o) => (
          <button key={o.id} type="button" role="tab" aria-selected={v === o.id} className={v === o.id ? "is-on" : ""} onClick={() => pick(o.id)}>
            <b>{o.id.toUpperCase()}</b> {o.name}
          </button>
        ))}
      </div>
    </section>
  );
}
