"use client";

import { useState } from "react";
import Blocks from "./Blocks";
import { Button, Eyebrow, Lines, Reveal } from "./ui";

/* CTA colour candidates. The switcher is a temporary preview control for choosing one. */
const options = [
  { id: "purple", name: "Purple" },
  { id: "white", name: "White" },
];

export default function FinalCTA() {
  const [v, setV] = useState("purple");
  return (
    <section className="ax-cta" id="contact">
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

      <div className={`ax-cta-blocks is-${v}`}>
        <Blocks />
        <div className="ax-cta-pick" role="group" aria-label="Preview block colour">
          {options.map((o, n) => (
            <button key={o.id} type="button" aria-pressed={v === o.id} onClick={() => setV(o.id)}>
              Option {n + 1} · {o.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
