"use client";

import { makeIso } from "./iso";
import { Button, Lines, Reveal } from "./ui";

const L = makeIso(120, 150);
const Rr = makeIso(120, 150);

function Stack({ iso, blocks }: { iso: ReturnType<typeof makeIso>; blocks: [number, number, number, number, number, number][] }) {
  return (
    <svg viewBox="0 0 240 220" className="ax-cta-stack" aria-hidden="true">
      {blocks.map((b, i) => {
        const f = iso.box(...b);
        return (
          <g key={i}>
            <polygon points={f.left} className="l" />
            <polygon points={f.right} className="r" />
            <polygon points={f.top} className="t" />
          </g>
        );
      })}
    </svg>
  );
}

export default function FinalCTA() {
  return (
    <section className="ax-cta-wrap" id="contact">
      <div className="ax-wrap">
        <div className="ax-cta">
          <div className="ax-cta-dots" aria-hidden="true" />
          <div className="ax-cta-art ax-cta-art-l">
            <Stack iso={L} blocks={[[-60, -60, 0, 120, 120, 14], [-40, -40, 14, 80, 80, 30], [-20, -20, 44, 40, 40, 36]]} />
          </div>
          <div className="ax-cta-art ax-cta-art-r">
            <Stack iso={Rr} blocks={[[-70, -30, 0, 60, 60, 46], [10, -30, 0, 60, 60, 24], [-30, 40, 0, 60, 50, 64]]} />
          </div>

          <Reveal y={12}>
            <span className="ax-pill-tag ax-pill-tag-dark">
              <i aria-hidden="true" /> Ready to get started?
            </span>
          </Reveal>
          <h2 className="ax-cta-title">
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
            <p className="ax-cta-lead">
              Tell us where you think your exposure is. We&rsquo;ll show you where it actually is — and how to close
              it. Our team responds within one business day.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="ax-cta-ctas">
            <Button href="/contact-us#contact-form" variant="lime">
              Book a consultation
            </Button>
            <Button href="mailto:contact@auxgens.net" variant="ghost-dark">
              contact@auxgens.net
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
