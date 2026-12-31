"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PiClockCountdownLight, PiLockKeyLight, PiSealCheckLight } from "react-icons/pi";
import { EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

/* x, y: the principle's corner of the triangle */
const principles = [
  {
    key: "c",
    icon: PiLockKeyLight,
    title: "Confidentiality",
    body: "Only authorised people reach sensitive data. Classification, encryption and access control keep private information private.",
    items: ["Data classification", "Encryption & access control", "DPO as a Service", "GDPR · CCPA · DPDP", "DPIA & DSAR guidance"],
    x: 320,
    y: 100,
  },
  {
    key: "i",
    icon: PiSealCheckLight,
    title: "Integrity",
    body: "Data stays accurate and unchanged. Testing, monitoring and audited controls expose tampering before anyone relies on bad information.",
    items: ["VAPT", "Threat hunting", "SOAR & alert correlation", "Secure SDLC", "ISO 27001", "SOX-404"],
    x: 104,
    y: 474,
  },
  {
    key: "a",
    icon: PiClockCountdownLight,
    title: "Availability",
    body: "Systems are there when people need them. A 24/7 SOC, incident response and recovery planning keep operations running.",
    items: ["24/7 SOC & MSSP", "Incident response", "BCP / DR consulting", "Threat intelligence", "Third-party assessment"],
    x: 536,
    y: 474,
  },
];

/* centre of the triangle, and the circle through its three corners */
const CX = 320;
const CY = 349;
const R = 249;
const NODE = 88;

const sides = [
  [0, 1],
  [1, 2],
  [2, 0],
].map(([a, b]) => ({
  a,
  b,
  d: `M${principles[a].x} ${principles[a].y} L${principles[b].x} ${principles[b].y}`,
}));

/** The CIA triad: confidentiality, integrity and availability around the Auxgens shield. */
export default function CIATriad() {
  const [active, setActive] = useState(0);
  const [locked, setLocked] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (locked || !inView || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % principles.length), 4200);
    return () => clearInterval(id);
  }, [locked, inView, reduce]);

  const pick = (i: number) => {
    setLocked(true);
    setActive(i);
  };

  const p = principles[active];

  return (
    <section className="ax-section ax-rings" id="cia-triad">
      <div className="ax-wrap ax-rings-grid" ref={ref}>
        <div className="ax-rings-copy">
          <div className="ax-section-meta">
            <span className="ax-index">02</span>
            <Eyebrow>Our foundation</Eyebrow>
          </div>
          <h2 className="ax-h2">
            <Lines
              lines={[
                <>The CIA triad.</>,
                <>
                  Security at its <em>core.</em>
                </>,
              ]}
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="ax-lead">
              Confidentiality, integrity and availability. Every engagement, service and control we deliver protects
              at least one of them.
            </p>
          </Reveal>

          <div className="ax-pillar-tabs" role="tablist" aria-label="CIA triad">
            {principles.map((pl, i) => {
              const Icon = pl.icon;
              const on = i === active;
              return (
                <button
                  key={pl.key}
                  role="tab"
                  aria-selected={on}
                  className={`ax-pillar-tab ${on ? "is-on" : ""}`}
                  onClick={() => pick(i)}
                  onMouseEnter={() => pick(i)}
                >
                  <span className="ax-pillar-ico" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="ax-pillar-name">{pl.title}</span>
                  <span className="ax-pillar-num">0{i + 1}</span>
                  {on && !locked && !reduce && (
                    <motion.i
                      className="ax-pillar-progress"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 4.2, ease: "linear" }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={p.key}
              className="ax-pillar-detail"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
            >
              <p>{p.body}</p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className="ax-rings-visual" y={60}>
          <svg viewBox="0 0 640 610" role="img" aria-label="CIA triad: confidentiality, integrity and availability joined in a triangle around the Auxgens shield">
            <circle cx={CX} cy={CY} r={R} className="ax-triad-orbit" />
            <path d={`M${principles.map((c) => `${c.x} ${c.y}`).join(" L")} Z`} className="ax-triad-fill" />

            {sides.map((l, n) => (
              <g key={l.d}>
                <path d={l.d} className={`ax-triad-side ${l.a === active || l.b === active ? "is-on" : ""}`} />
                {!reduce && (
                  <circle r="5" className="ax-triad-pkt">
                    <animateMotion dur="3.6s" begin={`${n * 1.2}s`} repeatCount="indefinite" path={l.d} />
                  </circle>
                )}
              </g>
            ))}

            <circle cx={CX} cy={CY} r={78} className="ax-triad-core" />
            <image href="/auxgens-logo-transparent.png" x={CX - 100} y={CY - 100} width={200} height={200} />

            {principles.map((c, i) => {
              const Icon = c.icon;
              return (
                <g
                  key={c.key}
                  className={`ax-triad-node ${i === active ? "is-on" : ""}`}
                  onMouseEnter={() => pick(i)}
                  onClick={() => pick(i)}
                >
                  <circle cx={c.x} cy={c.y} r={NODE} />
                  <Icon x={c.x - 23} y={c.y - 46} size={46} aria-hidden="true" />
                  <text x={c.x} y={c.y + 30} textAnchor="middle">
                    {c.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
