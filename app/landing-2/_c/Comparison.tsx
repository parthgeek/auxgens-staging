"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

type Mode = "frag" | "unified";

/* diagram geometry (viewBox 560 x 460, org node at the centre) */
const CX = 280;
const CY = 230;
const RING = 158;

const nodes = [
  { frag: "MSSP", uni: "24/7 SOC", fx: 96, fy: 84 },
  { frag: "Pen-test firm", uni: "VAPT", fx: 452, fy: 70 },
  { frag: "GRC consultant", uni: "GRC", fx: 476, fy: 262 },
  { frag: "Privacy counsel", uni: "Privacy · DPO", fx: 400, fy: 404 },
  { frag: "Staffing agency", uni: "Engineering", fx: 136, fy: 396 },
  { frag: "SIEM tool", uni: "Virtual CISO", fx: 70, fy: 236 },
].map((n, i) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return { ...n, ux: Math.round(CX + Math.cos(a) * RING), uy: Math.round(CY + Math.sin(a) * RING) };
});

/* vendor-to-vendor handoffs, only drawn in the fragmented state */
const handoffs: [number, number][] = [
  [0, 2],
  [1, 4],
  [5, 3],
  [0, 1],
  [2, 4],
];

const rows = [
  { r: "24/7 monitoring & response", f: "MSSP", fc: "Alerts forwarded by email", u: "Auxgens SOC", uc: "Triage and containment" },
  { r: "Penetration testing", f: "Pen-test firm", fc: "Point-in-time, once a year", u: "Auxgens VAPT", uc: "On your release cycle" },
  { r: "Audit evidence", f: "GRC consultant", fc: "Gathered before each audit", u: "Auxgens GRC", uc: "Mapped continuously" },
  { r: "Privacy & DPO", f: "Privacy counsel", fc: "Separate engagement", u: "DPO as a Service", uc: "Same programme" },
  { r: "Board reporting", f: "Internal, ad hoc", fc: "Assembled by hand", u: "Virtual CISO", uc: "Quarterly risk pack" },
  { r: "Secure engineering", f: "Staffing agency", fc: "No security context", u: "Auxgens engineers", uc: "Secure SDLC built in" },
];

const metrics = [
  { k: "Contracts", f: "6+", u: "1" },
  { k: "Dashboards", f: "6", u: "1" },
  { k: "Teams per incident", f: "Several", u: "One" },
  { k: "Audit evidence", f: "Manual", u: "Continuous" },
];

const spring = { type: "spring" as const, stiffness: 70, damping: 16, mass: 0.9 };

function Diagram({ mode }: { mode: Mode }) {
  const u = mode === "unified";
  return (
    <svg
      viewBox="0 0 560 460"
      className={`ax-topo ${u ? "is-unified" : ""}`}
      role="img"
      aria-label={u ? "One Auxgens programme around your organisation" : "Six separate vendors, each connected to your organisation and to each other"}
    >
      <motion.circle
        cx={CX}
        cy={CY}
        r={RING}
        className="ax-topo-ring"
        initial={false}
        animate={{ opacity: u ? 1 : 0, scale: u ? 1 : 0.85 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />
      <motion.circle cx={CX} cy={CY} r={RING} className="ax-topo-ring-dash" initial={false} animate={{ opacity: u ? 1 : 0 }} transition={{ duration: 0.9 }} />

      {handoffs.map(([a, b], i) => (
        <motion.line
          key={`h${i}`}
          className="ax-topo-handoff"
          x1={nodes[a].fx}
          y1={nodes[a].fy}
          x2={nodes[b].fx}
          y2={nodes[b].fy}
          initial={false}
          animate={{ opacity: u ? 0 : 1 }}
          transition={{ duration: 0.5, delay: u ? 0 : 0.5 }}
        />
      ))}

      {nodes.map((n, i) => (
        <motion.line
          key={`s${i}`}
          className={u ? "ax-topo-spoke is-on" : "ax-topo-spoke"}
          x1={CX}
          y1={CY}
          initial={false}
          animate={{ x2: u ? n.ux : n.fx, y2: u ? n.uy : n.fy }}
          transition={{ ...spring, delay: i * 0.04 }}
        />
      ))}

      <g className="ax-topo-org">
        <circle cx={CX} cy={CY} r="48" />
        <text x={CX} y={CY - 3} textAnchor="middle">
          Your
        </text>
        <text x={CX} y={CY + 13} textAnchor="middle">
          organisation
        </text>
      </g>

      {nodes.map((n, i) => {
        const label = u ? n.uni : n.frag;
        const w = Math.round(label.length * 7.2 + 38);
        return (
          <motion.g
            key={n.frag}
            className={u ? "ax-topo-node is-on" : `ax-topo-node is-v${i}`}
            initial={false}
            animate={{ x: u ? n.ux : n.fx, y: u ? n.uy : n.fy }}
            transition={{ ...spring, delay: i * 0.04 }}
          >
            <motion.rect y="-16" height="32" rx="16" initial={false} animate={{ x: -w / 2, width: w }} transition={{ duration: 0.4, ease: EASE_OUT }} />
            <motion.circle cy="0" r="4" initial={false} animate={{ cx: -w / 2 + 15 }} transition={{ duration: 0.4, ease: EASE_OUT }} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.text key={label} x="7" y="4.5" textAnchor="middle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {label}
              </motion.text>
            </AnimatePresence>
          </motion.g>
        );
      })}

      <motion.g className="ax-topo-badge" initial={false} animate={{ opacity: u ? 1 : 0 }} transition={{ duration: 0.6, delay: u ? 0.5 : 0 }}>
        <rect x={CX - 66} y={CY - RING - 13} width="132" height="26" rx="13" />
        <text x={CX} y={CY - RING + 4} textAnchor="middle">
          auxgens programme
        </text>
      </motion.g>
    </svg>
  );
}

export default function Comparison() {
  const [mode, setMode] = useState<Mode>("frag");
  const touched = useRef(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px" });

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => {
      if (!touched.current) setMode("unified");
    }, 2200);
    return () => clearTimeout(t);
  }, [inView]);

  const pick = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };
  const u = mode === "unified";

  return (
    <section className="ax-section ax-compare" id="why">
      <div className="ax-wrap">
        <div className="ax-center-head">
          <Reveal y={14}>
            <Eyebrow>Why one partner</Eyebrow>
          </Reveal>
          <h2 className="ax-h2">
            <Lines
              lines={[
                <>Six vendors leave gaps.</>,
                <>
                  One programme <span className="ax-grad">closes them.</span>
                </>,
              ]}
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="ax-lead">
              Most teams stitch security together from a monitoring vendor, a pen-test firm, a GRC consultant and
              privacy counsel. Every handoff between them is a place where an alert, a finding or a piece of
              evidence gets lost.
            </p>
          </Reveal>
        </div>

        <Reveal y={40}>
          <div className={`ax-xcmp ${u ? "is-unified" : ""}`} ref={ref}>
            <div className="ax-xcmp-top">
              <div className="ax-switch" role="tablist" aria-label="Compare operating models">
                <motion.span
                  className="ax-switch-thumb"
                  initial={false}
                  animate={{ x: u ? "100%" : "0%" }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                />
                <button role="tab" aria-selected={!u} className={!u ? "is-on" : ""} onClick={() => pick("frag")}>
                  Fragmented stack
                </button>
                <button role="tab" aria-selected={u} className={u ? "is-on" : ""} onClick={() => pick("unified")}>
                  With Auxgens
                </button>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={mode}
                  className="ax-xcmp-caption"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  {u ? "One accountable team, one roadmap, one set of evidence." : "Separate contracts, separate dashboards, handoffs everywhere."}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="ax-xcmp-body">
              <div className="ax-xcmp-diagram">
                <Diagram mode={mode} />
              </div>

              <div className="ax-ledger">
                <div className="ax-ledger-head">
                  <span>Responsibility</span>
                  <span>Who owns it</span>
                </div>
                <ul>
                  {rows.map((r, i) => (
                    <li key={r.r}>
                      <span className="ax-ledger-r">
                        <b>{String(i + 1).padStart(2, "0")}</b>
                        {r.r}
                      </span>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={mode}
                          className="ax-ledger-o"
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.35, delay: i * 0.05, ease: EASE_OUT }}
                        >
                          <strong className={u ? "is-uni" : ""}>{u ? r.u : r.f}</strong>
                          <small>{u ? r.uc : r.fc}</small>
                        </motion.span>
                      </AnimatePresence>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ax-xmetrics">
              {metrics.map((m) => (
                <div key={m.k} className="ax-xmetric">
                  <span>{m.k}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.strong
                      key={mode}
                      className={u ? "is-uni" : ""}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.35, ease: EASE_OUT }}
                    >
                      {u ? m.u : m.f}
                    </motion.strong>
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
