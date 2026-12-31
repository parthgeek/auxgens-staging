"use client";

import { motion, useReducedMotion } from "framer-motion";
import { makeIso } from "./iso";
import { EASE_OUT } from "./ui";

/**
 * Hero illustration: the Auxgens platform as an isometric core, with six
 * service modules feeding signals into it and threats stopped at the
 * shield perimeter.
 */

const W = 1100;
const H = 640;
const { P, box, ring, line } = makeIso(W / 2, 330);

const modules = [
  { k: "SOC 24/7", sub: "Detect · respond", a: 205, h: 34 },
  { k: "GRC", sub: "ISO · SOC 2 · NIST", a: 250, h: 22 },
  { k: "VAPT", sub: "Web · API · cloud", a: 298, h: 40 },
  { k: "Privacy", sub: "GDPR · DPDP · CCPA", a: 25, h: 26 },
  { k: "Virtual CISO", sub: "Board · roadmap", a: 70, h: 30 },
  { k: "AI Engineering", sub: "Agents · copilots", a: 118, h: 24 },
];

const R = 250;
const SHIELD = 175;

const sat = modules.map((m) => {
  const rad = (m.a * Math.PI) / 180;
  const cx = Math.round(Math.cos(rad) * R);
  const cy = Math.round(Math.sin(rad) * R);
  const s = 52;
  const inner = Math.round(SHIELD * 0.62);
  const toCore = line(P(cx, cy, 0), P(Math.round(Math.cos(rad) * inner), Math.round(Math.sin(rad) * inner), 0));
  const label = P(cx, cy, m.h + 40);
  return { ...m, cx, cy, faces: box(cx - s / 2, cy - s / 2, 0, s, s, m.h), toCore, label };
});

const threats = [
  { from: P(560, -260, 0), at: P(Math.round(Math.cos(-0.45) * SHIELD), Math.round(Math.sin(-0.45) * SHIELD), 0), delay: 0.4 },
  { from: P(-200, 560, 0), at: P(Math.round(Math.cos(1.95) * SHIELD), Math.round(Math.sin(1.95) * SHIELD), 0), delay: 2.1 },
  { from: P(-560, -120, 0), at: P(Math.round(Math.cos(3.35) * SHIELD), Math.round(Math.sin(3.35) * SHIELD), 0), delay: 3.6 },
];

const core = [
  { f: box(-92, -92, 0, 184, 184, 16), cls: "c0" },
  { f: box(-68, -68, 16, 136, 136, 18), cls: "c1" },
  { f: box(-44, -44, 34, 88, 88, 24), cls: "c2" },
];
const logoAt = P(0, 0, 58);

/* half the pill width: 13px mono caps are 8.6 wide each, plus the dot and padding */
const tagHalf = (k: string) => Math.round(k.length * 4.3 + 17.5);

// floor grid
const GRID: string[] = [];
for (let i = -6; i <= 6; i++) {
  GRID.push(line(P(i * 70, -420, 0), P(i * 70, 420, 0)));
  GRID.push(line(P(-420, i * 70, 0), P(420, i * 70, 0)));
}

export default function IsoPlatform() {
  const reduce = useReducedMotion();
  return (
    <div className="ax-iso">
      <svg viewBox="150 40 800 560" role="img" aria-label="Auxgens platform: six security services feeding one integrated core, with threats stopped at the perimeter">
        <defs>
          <radialGradient id="axIsoFade" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="70%" stopColor="#fff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="axIsoMask">
            <rect width={W} height={H} fill="url(#axIsoFade)" />
          </mask>
          <linearGradient id="axCoreTop" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#2f7a3f" />
            <stop offset="100%" stopColor="#174a27" />
          </linearGradient>
        </defs>

        <g mask="url(#axIsoMask)" className="ax-iso-grid">
          {GRID.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>

        {/* shield perimeter */}
        <path d={ring(SHIELD)} className="ax-iso-shield" />
        <path d={ring(SHIELD)} className="ax-iso-shield-dash" />
        <path d={ring(SHIELD + 26)} className="ax-iso-shield-outer" />

        {/* signal paths + packets */}
        {sat.map((s, i) => (
          <g key={`p-${s.k}`}>
            <path d={s.toCore} className="ax-iso-path" />
            {!reduce &&
              [0, 1].map((n) => (
                <circle key={n} r="3.2" className="ax-iso-pkt">
                  <animateMotion dur="2.8s" begin={`${i * 0.45 + n * 1.4}s`} repeatCount="indefinite" path={s.toCore} />
                </circle>
              ))}
          </g>
        ))}

        {/* threats stopped at the shield */}
        {!reduce &&
          threats.map((t, i) => {
            const d = line(t.from, t.at);
            return (
              <g key={`t-${i}`}>
                <path d={d} className="ax-iso-threat-trail" />
                <circle r="3.6" className="ax-iso-threat">
                  <animateMotion dur="5s" begin={`${t.delay}s`} repeatCount="indefinite" path={d} keyPoints="0;1;1" keyTimes="0;0.55;1" calcMode="linear" />
                  <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.55;0.6;1" dur="5s" begin={`${t.delay}s`} repeatCount="indefinite" />
                </circle>
                <ellipse cx={t.at[0]} cy={t.at[1]} rx="0" ry="0" className="ax-iso-hit">
                  <animate attributeName="rx" values="0;0;26;26" keyTimes="0;0.55;0.8;1" dur="5s" begin={`${t.delay}s`} repeatCount="indefinite" />
                  <animate attributeName="ry" values="0;0;13;13" keyTimes="0;0.55;0.8;1" dur="5s" begin={`${t.delay}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;0.55;0.6;0.82;1" dur="5s" begin={`${t.delay}s`} repeatCount="indefinite" />
                </ellipse>
              </g>
            );
          })}

        {/* modules (back-to-front so overlaps read correctly) */}
        {[...sat]
          .sort((a, b) => a.cx + a.cy - (b.cx + b.cy))
          .map((s, i) => (
            <motion.g
              key={s.k}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 + i * 0.08, ease: EASE_OUT }}
            >
              <polygon points={s.faces.left} className="ax-iso-m-l" />
              <polygon points={s.faces.right} className="ax-iso-m-r" />
              <polygon points={s.faces.top} className="ax-iso-m-t" />
              <g transform={`translate(${s.label[0]} ${s.label[1]})`} className="ax-iso-tag">
                <g className="ax-iso-tag-in">
                  <rect x={-tagHalf(s.k)} y="-15" width={tagHalf(s.k) * 2} height="26" rx="13" />
                  <circle cx={13 - tagHalf(s.k)} cy="-2" r="3" />
                  <text x={23 - tagHalf(s.k)} y="2.5">
                    {s.k}
                  </text>
                </g>
              </g>
            </motion.g>
          ))}

        {/* core */}
        <motion.g
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE_OUT }}
        >
          {core.map(({ f, cls }) => (
            <g key={cls} className={`ax-iso-core ax-iso-${cls}`}>
              <polygon points={f.left} className="l" />
              <polygon points={f.right} className="r" />
              <polygon points={f.top} className="t" />
            </g>
          ))}
          <motion.g
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
          >
            <image href="/auxgens-logo-transparent.png" x={logoAt[0] - 70} y={logoAt[1] - 112} width="140" height="140" />
          </motion.g>
        </motion.g>
      </svg>

      {/* floating status cards */}
      <motion.div
        className="ax-iso-card ax-iso-card-a"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3, ease: EASE_OUT }}
      >
        <span className="ax-iso-card-ico">✓</span>
        <span>
          <strong>Threat contained</strong>
          <small>Credential stuffing · SSO</small>
        </span>
      </motion.div>
      <motion.div
        className="ax-iso-card ax-iso-card-b"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5, ease: EASE_OUT }}
      >
        <span className="ax-iso-card-k">ISO 27001</span>
        <span className="ax-iso-card-bar">
          <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 0.92 }} transition={{ duration: 1.6, delay: 1.8, ease: EASE_OUT }} />
        </span>
        <small>92% audit-ready</small>
      </motion.div>
      <motion.div
        className="ax-iso-card ax-iso-card-c"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.7, ease: EASE_OUT }}
      >
        <span className="ax-live-dot" aria-hidden="true" />
        <span>
          <strong>24/7 SOC</strong>
          <small>All layers monitored</small>
        </span>
      </motion.div>
    </div>
  );
}
