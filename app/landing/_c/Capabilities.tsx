"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import {
  PiArrowUpRightLight,
  PiBrainLight,
  PiCodeLight,
  PiEyeLight,
  PiIdentificationBadgeLight,
  PiListChecksLight,
  PiLockKeyLight,
  PiUsersThreeLight,
  PiUserCircleGearLight,
} from "react-icons/pi";
import { EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

/* ── mini visuals ─────────────────────────────────── */

function Radar() {
  return (
    <div className="ax-radar" aria-hidden="true">
      <span className="ax-radar-sweep" />
      {[0.28, 0.52, 0.76, 1].map((s) => (
        <i key={s} style={{ transform: `scale(${s})` }} />
      ))}
      <b style={{ top: "28%", left: "62%" }} />
      <b style={{ top: "64%", left: "30%", animationDelay: "1.2s" }} />
      <b style={{ top: "44%", left: "78%", animationDelay: "2.1s" }} className="is-threat" />
      <span className="ax-radar-x" />
      <span className="ax-radar-y" />
    </div>
  );
}

function AgentGraph() {
  const nodes = [
    [40, 60], [120, 30], [120, 95], [200, 62], [280, 30], [280, 95],
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]];
  return (
    <svg viewBox="0 0 320 125" className="ax-graph" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <g key={i}>
          <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
          <circle r="2.5" className="ax-graph-pkt">
            <animateMotion
              dur={`${2.4 + (i % 3) * 0.5}s`}
              repeatCount="indefinite"
              begin={`${i * 0.35}s`}
              path={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`}
            />
          </circle>
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 3 ? 13 : 8} className={i === 3 ? "ax-graph-hub" : "ax-graph-node"} />
        </g>
      ))}
      <text x="200" y="66" textAnchor="middle" className="ax-graph-ai">AI</text>
    </svg>
  );
}

function Code() {
  const lines = [
    ["k", "pipeline", "p", " secure-sdlc {"],
    ["c", "  sast", "p", "      → pass"],
    ["c", "  dependency-scan", "p", " → pass"],
    ["c", "  owasp-top-10", "p", "   → 0 findings"],
    ["c", "  secrets-check", "p", "  → clean"],
    ["k", "  deploy", "p", "        → prod ✓"],
    ["p", "}", "p", ""],
  ];
  return (
    <div className="ax-code" aria-hidden="true">
      {lines.map((l, i) => (
        <motion.div
          key={i}
          className="ax-code-line"
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.12, ease: EASE_OUT }}
        >
          <span className="ax-code-n">{String(i + 1).padStart(2, "0")}</span>
          <span className={`ax-code-${l[0]}`}>{l[1]}</span>
          <span className={`ax-code-${l[2]}`}>{l[3]}</span>
        </motion.div>
      ))}
    </div>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="ax-mini-checks" aria-hidden="true">
      {items.map((it, i) => (
        <motion.li
          key={it}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: EASE_OUT }}
        >
          <i>✓</i>
          {it}
        </motion.li>
      ))}
    </ul>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="ax-chips" aria-hidden="true">
      {items.map((c) => (
        <span key={c}>{c}</span>
      ))}
    </div>
  );
}

/* ── data ─────────────────────────────────────────── */

type Card = {
  id: string;
  cls: string;
  icon: typeof PiEyeLight;
  eyebrow: string;
  title: string;
  body: string;
  visual: ReactNode;
  dark?: boolean;
};

const cards: Card[] = [
  {
    id: "soc-as-a-service",
    cls: "ax-b-soc",
    icon: PiEyeLight,
    eyebrow: "Managed Security Operations",
    title: "SOC as a Service",
    body: "Automation-led monitoring, AI/ML-assisted detection, alert correlation and SOAR-style response — with analyst oversight, around the clock, without expanding headcount.",
    visual: <Radar />,
    dark: true,
  },
  {
    id: "forward-deployed-engineering",
    cls: "ax-b-fde",
    icon: PiBrainLight,
    eyebrow: "AI as a Service",
    title: "Forward Deployed AI Engineers",
    body: "Engineers embedded with your teams to turn AI ideas into governed copilots, agents and automations — connected to approved data, measured on outcomes.",
    visual: <AgentGraph />,
  },
  {
    id: "vciso",
    cls: "ax-b-vciso",
    icon: PiUserCircleGearLight,
    eyebrow: "Leadership",
    title: "Virtual CISO",
    body: "Executive-level security leadership on demand — strategy, board reporting and programme ownership.",
    visual: <Chips items={["Board reporting", "Risk strategy", "IR leadership"]} />,
  },
  {
    id: "grc",
    cls: "ax-b-grc",
    icon: PiListChecksLight,
    eyebrow: "GRC Services",
    title: "Governance, Risk & Compliance",
    body: "Build, operate and manage an information-risk office with a framework that measures every control.",
    visual: <Checklist items={["Gap assessment", "Risk register", "Control remediation"]} />,
  },
  {
    id: "cybersecurity",
    cls: "ax-b-cyber",
    icon: PiLockKeyLight,
    eyebrow: "MSSP · DPO",
    title: "Cyber Security & Data Privacy",
    body: "Managed security, threat intelligence and a dedicated DPO — visibility across network, endpoint and cloud.",
    visual: <Chips items={["Threat hunting", "DPO as a Service", "Article 30 register"]} />,
  },
  {
    id: "gdpr",
    cls: "ax-b-privacy",
    icon: PiIdentificationBadgeLight,
    eyebrow: "Data Privacy",
    title: "Privacy compliance, end to end",
    body: "Data mapping, rights workflows, processor reviews and ongoing audits across the regimes that govern your customers.",
    visual: <Chips items={["GDPR", "CCPA", "FERPA", "DPDP Act", "HIPAA"]} />,
  },
  {
    id: "app-dev",
    cls: "ax-b-app",
    icon: PiCodeLight,
    eyebrow: "Development Services",
    title: "Secure application development",
    body: "Web and mobile products built with security woven into every sprint, review and deployment pipeline — not bolted on at the end.",
    visual: <Code />,
    dark: true,
  },
  {
    id: "staff-aug",
    cls: "ax-b-staff",
    icon: PiUsersThreeLight,
    eyebrow: "Talent & Delivery",
    title: "Staff augmentation & project management",
    body: "Certified security, compliance and technology professionals on demand — with project managers who keep scope, schedule and budget honest.",
    visual: <Chips items={["CISSP", "CISM", "CISA", "PMO governance"]} />,
  },
];

export default function Capabilities() {
  return (
    <section className="ax-section ax-caps" id="capabilities">
      <div className="ax-wrap">
        <div className="ax-section-head">
          <div>
            <div className="ax-section-meta">
              <span className="ax-index">03</span>
              <Eyebrow>Capabilities</Eyebrow>
            </div>
            <h2 className="ax-h2">
              <Lines
                lines={[
                  <>Everything a security</>,
                  <>
                    programme <em>needs.</em>
                  </>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.15} className="ax-section-aside">
            <p className="ax-lead">
              From the SOC to the boardroom to the codebase — one partner, senior practitioners, no
              vendor lock-in.
            </p>
            <a href="/services" className="ax-textlink">
              All services <PiArrowUpRightLight aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="ax-bento">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                href={`/services#${c.id}`}
                key={c.id}
                className={`ax-bezel ax-bento-card ${c.cls} ${c.dark ? "is-dark" : ""}`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 1, delay: (i % 3) * 0.08, ease: EASE_OUT }}
              >
                <div className="ax-bezel-core">
                  <div className="ax-bento-top">
                    <span className="ax-bento-ico" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="ax-bento-eyebrow">{c.eyebrow}</span>
                    <span className="ax-bento-go" aria-hidden="true">
                      <PiArrowUpRightLight />
                    </span>
                  </div>
                  <div className="ax-bento-visual">{c.visual}</div>
                  <div className="ax-bento-copy">
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
