"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PiCheckBold } from "react-icons/pi";
import { EASE_OUT } from "../ui";

/** Variant D: a collage of live product cards — posture, detections, compliance. */

const events = [
  { t: "SQL injection blocked", m: "/login", s: "blocked" },
  { t: "Impossible-travel sign-in", m: "finance-admin", s: "contained" },
  { t: "Cloud drift fixed", m: "s3-billing", s: "fixed" },
  { t: "Phishing link quarantined", m: "m365", s: "quarantined" },
  { t: "Beacon traffic isolated", m: "mbp-114", s: "isolated" },
  { t: "Admin MFA enforced", m: "okta", s: "fixed" },
];

const bars = [
  { n: "ISO 27001", v: 92 },
  { n: "SOC 2", v: 88 },
  { n: "GDPR", v: 81 },
  { n: "DPDP", v: 74 },
];

const R = 44;
const C = Math.round(2 * Math.PI * R * 100) / 100;

export default function LiveConsole() {
  const [tick, setTick] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const ctl = animate(0, 92, { duration: 1.8, delay: 0.4, ease: EASE_OUT, onUpdate: (v) => setScore(Math.round(v)) });
    const t = setInterval(() => setTick((n) => n + 1), 1900);
    return () => {
      ctl.stop();
      clearInterval(t);
    };
  }, []);

  const rows = [0, 1, 2, 3].map((k) => {
    const n = tick - k;
    const e = events[((n % events.length) + events.length) % events.length];
    return { key: n, ...e };
  });
  const toast = Math.floor(tick / 3);

  return (
    <div className="hx-console" role="img" aria-label="Illustrative console: security posture 92 of 100, a live detection feed and compliance readiness by framework">
      <motion.div className="hx-card hx-posture" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }}>
        <p className="hx-k">Security posture</p>
        <div className="hx-posture-row">
          <svg viewBox="0 0 110 110" className="hx-ring" aria-hidden="true">
            <circle cx="55" cy="55" r={R} className="hx-ring-bg" />
            <motion.circle
              cx="55"
              cy="55"
              r={R}
              className="hx-ring-fg"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              animate={{ strokeDashoffset: Math.round(C * 0.08 * 100) / 100 }}
              transition={{ duration: 1.8, delay: 0.4, ease: EASE_OUT }}
            />
          </svg>
          <div>
            <p className="hx-score">
              {score}
              <small>/100</small>
            </p>
            <span className="hx-pill">▲ +6 this quarter</span>
          </div>
        </div>
        <svg viewBox="0 0 220 44" className="hx-spark" aria-hidden="true" preserveAspectRatio="none">
          <motion.path
            d="M0 36 L20 32 L40 34 L60 26 L80 28 L100 20 L120 23 L140 15 L160 17 L180 9 L200 11 L220 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.6, ease: EASE_OUT }}
          />
        </svg>
      </motion.div>

      <motion.div className="hx-card hx-feed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45, ease: EASE_OUT }}>
        <div className="hx-card-head">
          <p className="hx-k">Live detections</p>
          <span className="hx-live">live</span>
        </div>
        <ul>
          <AnimatePresence initial={false}>
            {rows.map((r) => (
              <motion.li
                key={r.key}
                layout
                initial={{ opacity: 0, y: -12, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                <span className="hx-feed-row">
                  <i aria-hidden="true" />
                  <span className="hx-feed-t">
                    {r.t} <code>{r.m}</code>
                  </span>
                  <span className="hx-feed-s">{r.s}</span>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </motion.div>

      <motion.div className="hx-card hx-comp" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6, ease: EASE_OUT }}>
        <p className="hx-k">Compliance readiness</p>
        <ul>
          {bars.map((b, i) => (
            <li key={b.n}>
              <span>{b.n}</span>
              <span className="hx-bar">
                <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: b.v / 100 }} transition={{ duration: 1.3, delay: 0.8 + i * 0.1, ease: EASE_OUT }} />
              </span>
              <b>{b.v}%</b>
            </li>
          ))}
        </ul>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={toast}
          className="hx-toast"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <span className="hx-toast-ico">
            <PiCheckBold />
          </span>
          <span>
            <strong>Threat contained</strong>
            <small>{events[(toast * 2 + 1) % events.length].t}</small>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
