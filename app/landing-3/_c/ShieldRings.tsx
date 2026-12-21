"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PiCrosshairSimpleLight, PiScalesLight, PiVaultLight } from "react-icons/pi";
import { EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

const pillars = [
  {
    key: "grc",
    icon: PiScalesLight,
    title: "Governance, Risk & Compliance",
    ring: "Governance · Risk · Compliance",
    body: "Frameworks, policies and oversight that align security to business risk and regulatory demand — so leadership, auditors and engineers move in sync.",
    items: ["ISO 27001 implementation", "Managed GRC", "Virtual CISO", "BCP / DR consulting", "SOX-404", "Third-party assessment"],
    r: [236, 300],
  },
  {
    key: "cyber",
    icon: PiCrosshairSimpleLight,
    title: "Cyber Security",
    ring: "Cyber Security · Detect · Respond",
    body: "Proactive detection and response. A 24/7 SOC, threat hunting and penetration testing close vulnerabilities before adversaries find them.",
    items: ["24/7 SOC & MSSP", "SOAR & alert correlation", "Threat hunting", "VAPT", "Incident response", "Threat intelligence"],
    r: [166, 228],
  },
  {
    key: "info",
    icon: PiVaultLight,
    title: "Information Security",
    ring: "Information · Data · Privacy",
    body: "Data-centric protection across the full lifecycle — classification, encryption, access control and privacy, so sensitive information stays where it belongs.",
    items: ["Data classification", "Encryption & access control", "DPO as a Service", "GDPR · CCPA · DPDP", "DPIA & DSAR guidance", "Secure SDLC"],
    r: [100, 158],
  },
];

const CX = 320;
const r2 = (n: number) => Math.round(n * 100) / 100;

function arc(r: number) {
  return `M ${CX - r} ${CX} A ${r} ${r} 0 1 1 ${CX + r} ${CX}`;
}

export default function ShieldRings() {
  const [active, setActive] = useState(0);
  const [locked, setLocked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (locked || !inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % pillars.length), 4200);
    return () => clearInterval(id);
  }, [locked, inView]);

  const pick = (i: number) => {
    setLocked(true);
    setActive(i);
  };

  const p = pillars[active];

  return (
    <section className="ax-section ax-rings" id="platform">
      <div className="ax-wrap ax-rings-grid" ref={ref}>
        <div className="ax-rings-copy">
          <div className="ax-section-meta">
            <span className="ax-index">02</span>
            <Eyebrow>The integrated shield</Eyebrow>
          </div>
          <h2 className="ax-h2">
            <Lines
              lines={[
                <>Three pillars.</>,
                <>
                  One integrated <em>shield.</em>
                </>,
              ]}
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="ax-lead">
              Governance, cyber security and information protection — delivered as one programme, so nothing
              falls between the gaps of separate vendors.
            </p>
          </Reveal>

          <div className="ax-pillar-tabs" role="tablist" aria-label="Pillars">
            {pillars.map((pl, i) => {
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
                  {on && !locked && (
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
          <svg viewBox="0 0 640 640" role="img" aria-label="Three concentric rings: governance, cyber security, information security, protecting your business at the core">
            <defs>
              <radialGradient id="axCore" cx="50%" cy="45%" r="60%">
                <stop offset="0%" stopColor="#222220" />
                <stop offset="100%" stopColor="#111110" />
              </radialGradient>
              {pillars.map((pl) => {
                const mid = (pl.r[0] + pl.r[1]) / 2;
                return <path key={pl.key} id={`axArc-${pl.key}`} d={arc(mid - 4)} fill="none" />;
              })}
            </defs>

            {/* outer tick ring */}
            <g className="ax-ticks">
              {Array.from({ length: 120 }).map((_, i) => {
                const a = (i / 120) * Math.PI * 2;
                const r1 = 312;
                const rr = i % 5 === 0 ? 300 : 306;
                return (
                  <line
                    key={i}
                    x1={r2(CX + Math.cos(a) * r1)}
                    y1={r2(CX + Math.sin(a) * r1)}
                    x2={r2(CX + Math.cos(a) * rr)}
                    y2={r2(CX + Math.sin(a) * rr)}
                  />
                );
              })}
            </g>

            {pillars.map((pl, i) => {
              const on = i === active;
              const mid = (pl.r[0] + pl.r[1]) / 2;
              const thick = pl.r[1] - pl.r[0];
              return (
                <g
                  key={pl.key}
                  className={`ax-ring ${on ? "is-on" : ""}`}
                  onMouseEnter={() => pick(i)}
                  onClick={() => pick(i)}
                >
                  <circle cx={CX} cy={CX} r={mid} strokeWidth={thick} className="ax-ring-band" />
                  <circle cx={CX} cy={CX} r={pl.r[1]} className="ax-ring-edge" />
                  <text className="ax-ring-label">
                    <textPath href={`#axArc-${pl.key}`} startOffset="50%" textAnchor="middle">
                      {pl.ring}
                    </textPath>
                  </text>
                  {pl.items.map((_, k) => {
                    const a = Math.PI * 0.18 + (k / pl.items.length) * Math.PI * 0.64;
                    return (
                      <circle
                        key={k}
                        className="ax-ring-node"
                        cx={r2(CX + Math.cos(a) * mid)}
                        cy={r2(CX + Math.sin(a) * mid)}
                        r={on ? 4.5 : 3}
                      />
                    );
                  })}
                </g>
              );
            })}

            <motion.circle
              cx={CX}
              cy={CX}
              r={(p.r[0] + p.r[1]) / 2}
              className="ax-ring-orbit"
              animate={{ r: (p.r[0] + p.r[1]) / 2, rotate: 360 }}
              transition={{ r: { duration: 0.8, ease: EASE_OUT }, rotate: { duration: 40, repeat: Infinity, ease: "linear" } }}
              style={{ originX: "50%", originY: "50%" }}
            />

            <circle cx={CX} cy={CX} r={88} fill="url(#axCore)" />
            <circle cx={CX} cy={CX} r={88} className="ax-core-edge" />
            <image href="/auxgens-logo-transparent.png" x={CX - 62} y={CX - 70} width={124} height={124} />
            <text x={CX} y={CX + 52} textAnchor="middle" className="ax-core-label">
              YOUR BUSINESS
            </text>
          </svg>
        </Reveal>
      </div>
    </section>
  );
}
