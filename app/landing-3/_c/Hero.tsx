"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PiArrowLeft, PiArrowRight } from "react-icons/pi";
import IsoPlatform from "./IsoPlatform";
import Layers from "./heroes/Layers";
import ServicesGlobe from "./ServicesGlobe";
import { Button, EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

const SLIDE_MS = 8000;
const slides = [
  { id: "platform", name: "Security platform", C: IsoPlatform },
  { id: "layers", name: "Security layers", C: Layers },
  { id: "services", name: "Security services", C: ServicesGlobe },
];

/* slides travel the way the arrow points */
const slide = {
  enter: (dir: number) => ({ opacity: 0, x: 28 * dir }),
  show: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: -28 * dir }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const visualY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 80]), { stiffness: 60, damping: 24 });
  const [{ i, dir }, setSlide] = useState({ i: 0, dir: 1 });
  const [held, setHeld] = useState(false);
  const go = (d: 1 | -1) => setSlide((s) => ({ i: (s.i + d + slides.length) % slides.length, dir: d }));

  // rotate on a timer, but never while someone is pointing at or dragging the animation
  useEffect(() => {
    if (held || reduce) return;
    const t = setTimeout(() => go(1), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, held, reduce]);

  const { id, name, C: Visual } = slides[i];

  return (
    <section className="ax-hero ax-hero-merged" ref={ref} id="top">
      <div className="ax-hero-bg" aria-hidden="true">
        <div className="ax-hero-grid" />
      </div>

      <div className="ax-wrap ax-hero-split">
        <div className="ax-hero-copy">
          <Reveal mount delay={0.25} y={16}>
            <Eyebrow>Cybersecurity · GRC · AI Engineering</Eyebrow>
          </Reveal>

          <h1 className="ax-h1">
            <Lines
              mount
              delay={0.35}
              lines={[
                <>Securing today</>,
                <>
                  for a better <em>tomorrow.</em>
                </>,
              ]}
            />
          </h1>

          <Reveal mount delay={0.7} y={24}>
            <p className="ax-hero-lead">
              24/7 security operations, compliance and AI engineering for regulated organisations.
            </p>
          </Reveal>

          <Reveal mount delay={0.85} y={20} className="ax-hero-ctas">
            <Button href="/contact-us" variant="ink">
              Talk to a security lead
            </Button>
            <Button href="/questionnaire" variant="ghost">
              Free self-assessment
            </Button>
          </Reveal>
        </div>

        <motion.div
          className="ax-hero-visual"
          style={reduce ? undefined : { y: visualY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.2, ease: EASE_OUT }}
        >
          <div className="hx-carousel" role="group" aria-roledescription="carousel" aria-label="Auxgens overview">
            <div
              className="hx-stage"
              onPointerEnter={() => setHeld(true)}
              onPointerLeave={() => setHeld(false)}
              onPointerCancel={() => setHeld(false)}
            >
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={id}
                  className={`hx-slot hx-slot-${id}`}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="show"
                  exit="exit"
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                >
                  <Visual />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="hx-nav">
              <button type="button" className="hx-arrow" onClick={() => go(-1)} aria-label="Previous animation">
                <PiArrowLeft aria-hidden="true" />
              </button>
              <div className="hx-name">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: EASE_OUT }}>
                    {name}
                  </motion.span>
                </AnimatePresence>
              </div>
              <button type="button" className="hx-arrow" onClick={() => go(1)} aria-label="Next animation">
                <PiArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
