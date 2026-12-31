"use client";

import { motion } from "framer-motion";
import {
  PiBrowserLight,
  PiCloudLight,
  PiCreditCardLight,
  PiEnvelopeSimpleLight,
  PiFingerprintLight,
  PiHandshakeLight,
  PiHeadsetLight,
  PiLaptopLight,
  PiUsersLight,
} from "react-icons/pi";
import { EASE_OUT } from "./ui";

/* One labelled animation per method stage, all drawn on a 360 × 300 canvas. */

const r1 = (n: number) => Math.round(n * 10) / 10;
const fade = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5, delay, ease: EASE_OUT },
});
const loop = (duration: number, times: number[], delay = 0) => ({ duration, times, delay, repeat: Infinity, ease: "easeInOut" as const });

function Tick({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 3.6} ${y} l2.6 2.7 l4.8 -5.4`} className="mv-tick" />;
}

/* ── 1 · Assess: a sweep discovers each asset group and marks what is covered or exposed ── */

const SWEEP = 5;
const assets = [
  { k: "Cloud", I: PiCloudLight },
  { k: "Laptops", I: PiLaptopLight },
  { k: "Vendors", I: PiHandshakeLight, gap: true },
  { k: "Payments", I: PiCreditCardLight },
  { k: "Web apps", I: PiBrowserLight },
  { k: "HR data", I: PiUsersLight, gap: true },
  { k: "Identity", I: PiFingerprintLight },
  { k: "Email", I: PiEnvelopeSimpleLight, gap: true },
].map((a, i) => {
  const t = (i / 8) * Math.PI * 2;
  return { ...a, x: r1(180 + Math.sin(t) * 132), y: r1(132 - Math.cos(t) * 100), at: 0.1 + (i / 8) * SWEEP };
});

function Assess() {
  return (
    <svg viewBox="0 0 360 300">
      <clipPath id="mvSweep">
        <ellipse cx="180" cy="132" rx="132" ry="100" />
      </clipPath>
      {[1, 0.66, 0.36].map((s) => (
        <ellipse key={s} cx="180" cy="132" rx={132 * s} ry={100 * s} className="mv-orbit" />
      ))}
      <g clipPath="url(#mvSweep)">
        <g>
          {/* native rotate keeps the pivot exactly on the shield */}
          <animateTransform attributeName="transform" type="rotate" from="0 180 132" to="360 180 132" dur={`${SWEEP}s`} repeatCount="indefinite" />
          <path d="M180 132 L180 -20 A152 152 0 0 0 72.5 24.5 Z" className="mv-sweep" />
          <line x1="180" y1="132" x2="180" y2="-20" className="mv-beam" />
        </g>
      </g>
      <image href="/auxgens-logo-transparent.png" x="146" y="98" width="68" height="68" />
      {assets.map(({ k, I, gap, x, y, at }) => (
        <g key={k}>
          <rect x={x - 19} y={y - 19} width="38" height="38" rx="11" className="mv-tile" />
          <motion.rect x={x - 19} y={y - 19} width="38" height="38" rx="11" className={gap ? "mv-tile-gap" : "mv-tile-ok"} {...fade(at)} />
          <I x={x - 10} y={y - 10} size={20} className="mv-ico" />
          <text x={x} y={y + 31} textAnchor="middle" className="mv-label">
            {k}
          </text>
          <motion.g {...fade(at + 0.15)}>
            <circle cx={x + 18} cy={y - 18} r="8" className={gap ? "mv-badge-gap" : "mv-badge-ok"} />
            {gap ? (
              <text x={x + 18} y={y - 14.2} textAnchor="middle" className="mv-bang">
                !
              </text>
            ) : (
              <Tick x={x + 17} y={y - 18} />
            )}
          </motion.g>
        </g>
      ))}
      <motion.text x="180" y="293" textAnchor="middle" className="mv-note" {...fade(SWEEP + 0.3)}>
        8 asset groups mapped · 3 gaps found
      </motion.text>
    </svg>
  );
}

/* ── 2 · Architect: control layers settle into one design ── */

function Architect() {
  const layers = ["Data", "Applications", "Identity", "Governance"];
  return (
    <svg viewBox="0 0 360 300">
      {layers.map((t, n) => {
        const y = 226 - n * 52;
        return (
          <motion.g key={t} initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: n * 0.3, ease: EASE_OUT }}>
            <path d={`M128 ${y - 38} L232 ${y} L128 ${y + 38} L24 ${y} Z`} className={n === 3 ? "mv-layer is-top" : "mv-layer"} />
            <line x1="232" y1={y} x2="254" y2={y} className="mv-lead" />
            <text x="260" y={y + 4} className="mv-text">
              {t}
            </text>
          </motion.g>
        );
      })}
      {/* one policy change flowing through every layer */}
      <motion.circle
        r="4.5"
        cx="128"
        className="mv-dot"
        initial={{ cy: 70, opacity: 0 }}
        animate={{ cy: [70, 226], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.6, delay: 1.8, repeat: Infinity, repeatDelay: 0.6, ease: "easeInOut" }}
      />
    </svg>
  );
}

/* ── 3 · Implement: safeguards switch on in priority order ── */

function Implement() {
  const rows = ["Multi-factor login", "Endpoint protection", "Data encryption", "Tested backups", "Security training"];
  return (
    <svg viewBox="0 0 360 300">
      {rows.map((t, n) => {
        const y = 20 + n * 53;
        const at = 0.6 + n * 0.55;
        return (
          <g key={t}>
            <rect x="30" y={y} width="300" height="43" rx="12" className="mv-tile" />
            <motion.rect x="30" y={y} width="300" height="43" rx="12" className="mv-tile-ok" {...fade(at)} />
            <text x="50" y={y + 26} className="mv-text">
              {t}
            </text>
            <rect x="272" y={y + 11} width="40" height="21" rx="10.5" className="mv-track" />
            <motion.rect x="272" y={y + 11} width="40" height="21" rx="10.5" className="mv-track-on" {...fade(at)} />
            <motion.circle cy={y + 21.5} r="7.5" className="mv-knob" initial={{ cx: 282.5 }} animate={{ cx: 301.5 }} transition={{ duration: 0.35, delay: at, ease: EASE_OUT }} />
          </g>
        );
      })}
    </svg>
  );
}

/* ── 4 · Operate: many signals in, one real incident out ── */

function Operate() {
  const sources = ["Endpoint", "Identity", "Network", "Cloud"];
  return (
    <svg viewBox="0 0 360 300">
      {sources.map((t, n) => {
        const y = 48 + n * 60;
        const d = `M84 ${y} C130 ${y} 130 138 166 138`;
        return (
          <g key={t}>
            <path d={d} className="mv-wire" />
            {[0, 1, 2].map((q) => (
              <circle key={q} r="3" className="mv-signal">
                <animateMotion dur="2.4s" begin={`${n * 0.23 + q * 0.8}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
            <rect x="8" y={y - 15} width="76" height="30" rx="9" className="mv-tile" />
            <text x="46" y={y + 4} textAnchor="middle" className="mv-label">
              {t}
            </text>
          </g>
        );
      })}
      <path d="M214 138 L284 138" className="mv-wire" />
      <motion.circle r="5" cy="138" className="mv-alert" initial={{ cx: 214, opacity: 0 }} animate={{ cx: [214, 284], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.5, delay: 1.6, repeat: Infinity, repeatDelay: 1.7, ease: "easeInOut" }} />
      <motion.circle cx="190" cy="138" className="mv-pulse" initial={{ r: 26, opacity: 0.6 }} animate={{ r: [26, 44], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
      <circle cx="190" cy="138" r="26" className="mv-hub" />
      <image href="/auxgens-logo-transparent.png" x="160" y="108" width="60" height="60" />
      <text x="190" y="190" textAnchor="middle" className="mv-label">
        Triage
      </text>
      <rect x="284" y="114" width="48" height="48" rx="14" className="mv-tile-ok" />
      <PiHeadsetLight x={296} y={126} size={24} className="mv-ico" />
      <text x="308" y="190" textAnchor="middle" className="mv-label">
        Analyst
      </text>
      <text x="180" y="290" textAnchor="middle" className="mv-note">
        Noise filtered · real threats escalated
      </text>
    </svg>
  );
}

/* ── 5 · Respond: isolate the infected host, clean it, reconnect it ── */

const T = 7;
const hosts = Array.from({ length: 6 }, (_, i) => {
  const t = (i / 6) * Math.PI * 2 + Math.PI / 6;
  return [r1(180 + Math.cos(t) * 112), r1(122 + Math.sin(t) * 88)];
});

function Respond() {
  const steps = [
    { k: "Contain", on: [0.12, 0.38] },
    { k: "Remove", on: [0.38, 0.62] },
    { k: "Restore", on: [0.62, 0.94] },
  ];
  return (
    <svg viewBox="0 0 360 300">
      {hosts.map(([x, y], i) => (
        <g key={i}>
          <motion.line x1="180" y1="122" x2={x} y2={y} className="mv-link" animate={{ opacity: [1, 1, 0.12, 0.12, 1, 1] }} transition={loop(T, [0, 0.1, 0.18, 0.62, 0.72, 1])} />
          <rect x={x - 18} y={y - 18} width="36" height="36" rx="11" className="mv-tile-ok" />
          <PiLaptopLight x={x - 10} y={y - 10} size={20} className="mv-ico" />
        </g>
      ))}
      <motion.circle cx="180" cy="122" className="mv-shield" initial={{ r: 62, opacity: 0 }} animate={{ r: [62, 62, 36, 36, 62, 62], opacity: [0, 0, 1, 1, 0, 0] }} transition={loop(T, [0, 0.08, 0.2, 0.62, 0.74, 1])} />
      <rect x="156" y="98" width="48" height="48" rx="14" className="mv-hub" />
      <motion.rect x="156" y="98" width="48" height="48" rx="14" className="mv-infected" animate={{ opacity: [1, 1, 0, 0, 1] }} transition={loop(T, [0, 0.4, 0.58, 0.96, 1])} />
      <PiLaptopLight x={167} y={109} size={26} className="mv-ico" />
      {steps.map((s, n) => (
        <g key={s.k}>
          <rect x={33 + n * 101} y="252" width="92" height="32" rx="16" className="mv-tile" />
          <motion.rect
            x={33 + n * 101}
            y="252"
            width="92"
            height="32"
            rx="16"
            className="mv-tile-ok"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
            transition={loop(T, [0, s.on[0] - 0.03, s.on[0], s.on[1] - 0.03, s.on[1], 1])}
          />
          <text x={79 + n * 101} y="272.5" textAnchor="middle" className="mv-text">
            {s.k}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ── 6 · Assure: evidence collected, then fed back into the next cycle ── */

function Assure() {
  const rows = ["Access review", "Backup restore test", "Supplier check", "Incident drill"];
  return (
    <svg viewBox="0 0 360 300">
      {rows.map((t, n) => {
        const y = 18 + n * 55;
        const at = 0.3 + n * 0.45;
        return (
          <motion.g key={t} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: at, ease: EASE_OUT }}>
            <rect x="30" y={y} width="300" height="45" rx="12" className="mv-tile" />
            <circle cx="54" cy={y + 22.5} r="10" className="mv-badge-ok" />
            <Tick x={53} y={y + 22.5} />
            <text x="76" y={y + 27} className="mv-text">
              {t}
            </text>
            <motion.text x="314" y={y + 26.5} textAnchor="end" className="mv-label mv-lime" {...fade(at + 0.4)}>
              Evidence filed
            </motion.text>
          </motion.g>
        );
      })}
      <motion.g {...fade(2.4)}>
        <rect x="30" y="246" width="300" height="6" rx="3" className="mv-track" />
        <motion.rect x="30" y="246" height="6" rx="3" className="mv-track-on" initial={{ width: 0 }} animate={{ width: 300 }} transition={{ duration: 1.2, delay: 2.5, ease: EASE_OUT }} />
        <text x="180" y="280" textAnchor="middle" className="mv-note">
          Findings feed the next assessment
        </text>
      </motion.g>
    </svg>
  );
}

const visuals = [Assess, Architect, Implement, Operate, Respond, Assure];

export default function MethodVisual({ i }: { i: number }) {
  const V = visuals[i];
  return <V />;
}
