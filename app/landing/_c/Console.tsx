"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  PiBellSimpleLight,
  PiCubeLight,
  PiFingerprintLight,
  PiGaugeLight,
  PiGlobeHemisphereEastLight,
  PiSealCheckLight,
  PiShieldCheckeredLight,
} from "react-icons/pi";
import { EASE_OUT } from "./ui";

const events = [
  { sev: "crit", t: "Credential-stuffing burst on SSO", a: "Blocked", src: "Identity" },
  { sev: "high", t: "Phishing payload in finance mailbox", a: "Quarantined", src: "Email" },
  { sev: "med", t: "Public ACL on storage bucket", a: "Remediated", src: "Cloud" },
  { sev: "high", t: "Privilege escalation on build host", a: "Contained", src: "Endpoint" },
  { sev: "low", t: "Stale admin account detected", a: "Disabled", src: "Identity" },
  { sev: "med", t: "Outdated TLS on partner API", a: "Patched", src: "Network" },
  { sev: "crit", t: "Ransomware beacon to known C2", a: "Isolated", src: "Endpoint" },
];

const frameworks = [
  { n: "ISO 27001", v: 94 },
  { n: "SOC 2 Type II", v: 88 },
  { n: "GDPR", v: 91 },
  { n: "PCI-DSS", v: 83 },
  { n: "DPDP Act", v: 77 },
];

const spark = [12, 18, 14, 22, 19, 30, 26, 34, 28, 41, 33, 38, 29, 24, 31, 22, 18, 21, 15, 12, 16, 11, 9, 8];

function useCount(to: number, active: boolean, duration = 1.6) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    const c = animate(0, to, { duration, ease: EASE_OUT, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [active, to, duration]);
  return v;
}

function Spark() {
  const max = Math.max(...spark);
  const W = 300;
  const H = 86;
  const pts = spark.map((v, i) => [(i / (spark.length - 1)) * W, H - (v / max) * (H - 10) - 4]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="ax-spark" preserveAspectRatio="none">
      <defs>
        <linearGradient id="axSparkFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#8dd063" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8dd063" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#axSparkFill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.6 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="#8dd063"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: EASE_OUT }}
      />
    </svg>
  );
}

export default function Console() {
  const stage = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(stage, { once: true, margin: "-10% 0px" });
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  const score = useCount(92, inView);
  const resolved = useCount(1284, inView, 2.2);
  const [head, setHead] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setHead((h) => (h + 1) % events.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  const feed = Array.from({ length: 4 }, (_, i) => ({ ...events[(head + i) % events.length], key: head + i }));
  const R = 46;
  const C = 2 * Math.PI * R;

  return (
    <div className="ax-wrap ax-console-stage" ref={stage}>
      <motion.div className="ax-console-shell" style={reduce ? undefined : { rotateX, scale, y }}>
        <div className="ax-console">
          <div className="ax-console-bar">
            <span className="ax-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="ax-console-title">
              <PiShieldCheckeredLight aria-hidden="true" /> Auxgens · Security Operations
            </span>
            <span className="ax-console-tabs" aria-hidden="true">
              <b>Overview</b>
              <span>Detections</span>
              <span>Compliance</span>
              <span>Assets</span>
            </span>
            <span className="ax-live">
              <i aria-hidden="true" /> 24/7 SOC
            </span>
          </div>

          <div className="ax-console-body">
            <aside className="ax-console-rail" aria-hidden="true">
              <PiGaugeLight className="is-on" />
              <PiBellSimpleLight />
              <PiFingerprintLight />
              <PiCubeLight />
              <PiSealCheckLight />
              <PiGlobeHemisphereEastLight />
            </aside>

            <div className="ax-tile ax-tile-score">
              <p className="ax-tile-k">Security posture</p>
              <div className="ax-score">
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r={R} className="ax-score-track" />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r={R}
                    className="ax-score-val"
                    strokeDasharray={C}
                    initial={{ strokeDashoffset: C }}
                    animate={inView ? { strokeDashoffset: C * (1 - 0.92) } : undefined}
                    transition={{ duration: 1.8, ease: EASE_OUT }}
                  />
                </svg>
                <span>
                  <strong>{score}</strong>
                  <small>/100</small>
                </span>
              </div>
              <p className="ax-tile-foot">
                <i className="ax-up" aria-hidden="true">▲</i> Hardened across identity, cloud &amp; endpoint
              </p>
            </div>

            <div className="ax-tile ax-tile-chart">
              <div className="ax-tile-head">
                <p className="ax-tile-k">Detections · 24h</p>
                <p className="ax-tile-big">
                  {resolved.toLocaleString("en-US")}
                  <small> correlated · 0 open critical</small>
                </p>
              </div>
              <Spark />
              <div className="ax-axis" aria-hidden="true">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>now</span>
              </div>
            </div>

            <div className="ax-tile ax-tile-feed">
              <p className="ax-tile-k">Response feed</p>
              <ul>
                <AnimatePresence initial={false} mode="popLayout">
                  {feed.map((e) => (
                    <motion.li
                      key={e.key}
                      layout
                      initial={{ opacity: 0, y: -18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 18 }}
                      transition={{ duration: 0.6, ease: EASE_OUT }}
                    >
                      <span className={`ax-sev ax-sev-${e.sev}`}>{e.sev}</span>
                      <span className="ax-feed-t">
                        {e.t}
                        <small>{e.src}</small>
                      </span>
                      <span className="ax-feed-a">{e.a}</span>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <div className="ax-tile ax-tile-fw">
              <p className="ax-tile-k">Framework readiness</p>
              <ul>
                {frameworks.map((f, i) => (
                  <li key={f.n}>
                    <span>{f.n}</span>
                    <span className="ax-bar">
                      <motion.i
                        initial={{ scaleX: 0 }}
                        animate={inView ? { scaleX: f.v / 100 } : undefined}
                        transition={{ duration: 1.4, delay: 0.3 + i * 0.1, ease: EASE_OUT }}
                      />
                    </span>
                    <b>{f.v}%</b>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ax-tile ax-tile-regions">
              <p className="ax-tile-k">Coverage</p>
              <ul>
                {["Asia", "EMEA", "United States"].map((r) => (
                  <li key={r}>
                    <i aria-hidden="true" />
                    {r}
                    <b>Active</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
      <p className="ax-console-note">Illustrative interface · representative of Auxgens SOC reporting</p>
    </div>
  );
}
