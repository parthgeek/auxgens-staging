"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  PiCloudLight,
  PiCodeLight,
  PiDatabaseLight,
  PiFingerprintLight,
  PiGlobeLight,
  PiLaptopLight,
  PiShieldLight,
} from "react-icons/pi";
import { EASE_OUT } from "../ui";

/** Variant C: an asset graph. An attack runs Internet → Edge → Identity and is stopped there. */

const W = 600;
const H = 460;

type Node = { x: number; y: number; label: string; icon: IconType; tone?: "threat" | "guard" | "core" };
const N: Record<string, Node> = {
  internet: { x: 78, y: 230, label: "Internet", icon: PiGlobeLight, tone: "threat" },
  edge: { x: 200, y: 112, label: "Edge · WAF", icon: PiShieldLight },
  endpoint: { x: 200, y: 350, label: "Endpoints", icon: PiLaptopLight },
  identity: { x: 312, y: 230, label: "Identity · SSO", icon: PiFingerprintLight, tone: "guard" },
  cloud: { x: 430, y: 112, label: "Cloud", icon: PiCloudLight },
  app: { x: 430, y: 350, label: "Apps & APIs", icon: PiCodeLight },
  data: { x: 524, y: 230, label: "Customer data", icon: PiDatabaseLight, tone: "core" },
};

const edges: [string, string][] = [
  ["internet", "edge"],
  ["internet", "endpoint"],
  ["edge", "identity"],
  ["endpoint", "identity"],
  ["edge", "cloud"],
  ["identity", "cloud"],
  ["identity", "app"],
  ["endpoint", "app"],
  ["cloud", "data"],
  ["app", "data"],
];

const seg = (a: string, b: string) => `M${N[a].x} ${N[a].y} L${N[b].x} ${N[b].y}`;
const ATTACK = `M${N.internet.x} ${N.internet.y} L${N.edge.x} ${N.edge.y} L${N.identity.x} ${N.identity.y}`;
const flows = [
  `M${N.identity.x} ${N.identity.y} L${N.cloud.x} ${N.cloud.y} L${N.data.x} ${N.data.y}`,
  `M${N.identity.x} ${N.identity.y} L${N.app.x} ${N.app.y} L${N.data.x} ${N.data.y}`,
  `M${N.endpoint.x} ${N.endpoint.y} L${N.app.x} ${N.app.y} L${N.data.x} ${N.data.y}`,
];

const LOOP = "6s";
const pct = (v: number, of: number) => `${Math.round((v / of) * 10000) / 100}%`;

export default function AttackPath() {
  const id = N.identity;
  return (
    <div className="hx-graph" role="img" aria-label="Attack path from the internet through the edge to identity, blocked at identity; normal traffic keeps reaching customer data">
      <svg viewBox={`0 0 ${W} ${H}`} className="hx-graph-svg" aria-hidden="true">
        {edges.map(([a, b]) => (
          <path key={`${a}-${b}`} d={seg(a, b)} className="hx-edge" />
        ))}

        {/* legitimate traffic */}
        {flows.map((d, i) => (
          <g key={`f${i}`}>
            {[0, 1].map((n) => (
              <circle key={n} r="3.2" className="hx-flow">
                <animateMotion dur="3.2s" begin={`${i * 0.7 + n * 1.6}s`} repeatCount="indefinite" path={d} />
              </circle>
            ))}
          </g>
        ))}

        {/* attack: trail draws, packet travels, stopped at identity */}
        <path d={ATTACK} className="hx-attack-trail" pathLength={1}>
          <animate attributeName="stroke-dashoffset" values="1;0;0;0" keyTimes="0;0.42;0.86;1" dur={LOOP} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.04;0.86;1" dur={LOOP} repeatCount="indefinite" />
        </path>
        <circle r="5" className="hx-attack">
          <animateMotion dur={LOOP} repeatCount="indefinite" path={ATTACK} keyPoints="0;1;1" keyTimes="0;0.42;1" calcMode="linear" />
          <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.04;0.42;0.46;1" dur={LOOP} repeatCount="indefinite" />
        </circle>

        {/* guard ring + block burst at identity */}
        <circle cx={id.x} cy={id.y} r="44" className="hx-guard" />
        <circle cx={id.x} cy={id.y} r="0" className="hx-burst">
          <animate attributeName="r" values="0;0;58;58" keyTimes="0;0.42;0.62;1" dur={LOOP} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0;0.9;0;0" keyTimes="0;0.42;0.44;0.64;1" dur={LOOP} repeatCount="indefinite" />
        </circle>

        {/* blocked card */}
        <g className="hx-blocked" opacity="0">
          <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.44;0.5;0.88;1" dur={LOOP} repeatCount="indefinite" />
          <rect x={id.x - 92} y={id.y + 52} width="184" height="46" rx="12" />
          <circle cx={id.x - 70} cy={id.y + 75} r="9" className="hx-blocked-ico" />
          <path d={`M${id.x - 74} ${id.y + 75} l3 3 l6 -6`} className="hx-blocked-check" />
          <text x={id.x - 54} y={id.y + 71} className="hx-blocked-t">
            Blocked at identity
          </text>
          <text x={id.x - 54} y={id.y + 86} className="hx-blocked-s">
            impossible-travel sign-in
          </text>
        </g>
      </svg>

      {Object.entries(N).map(([k, n], i) => {
        const Icon = n.icon;
        return (
          <motion.div
            key={k}
            className={`hx-node ${n.tone ? `is-${n.tone}` : ""}`}
            style={{ left: pct(n.x, W), top: pct(n.y, H), x: "-50%", y: "-50%" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.07, ease: EASE_OUT }}
          >
            <span className="hx-node-ico">
              <Icon />
            </span>
            {n.label}
          </motion.div>
        );
      })}

      <div className="hx-legend" aria-hidden="true">
        <span>
          <i className="is-threat" /> attack path
        </span>
        <span>
          <i /> protected traffic
        </span>
      </div>
    </div>
  );
}
