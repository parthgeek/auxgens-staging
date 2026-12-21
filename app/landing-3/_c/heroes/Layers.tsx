"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { EASE_OUT } from "../ui";

/** Variant B: the security programme as a stack of glass layers, scanned bottom to top. */

const GAP = 58;
const plates = [
  { k: "Data", s: "DLP · encryption" },
  { k: "Cloud", s: "Posture · drift" },
  { k: "Network", s: "NDR · segmentation" },
  { k: "Identity", s: "SSO · MFA · PAM" },
  { k: "Endpoint", s: "EDR · hardening" },
];

export default function Layers() {
  return (
    <div className="hx-layers" role="img" aria-label="Five security layers, data to endpoint, under one Auxgens SOC layer, scanned continuously">
      <div className="hx-layers-scene">
        <div className="hx-stack">
          {plates.map((p, i) => (
            <motion.div
              key={p.k}
              className="hx-plate"
              style={{ "--i": i } as CSSProperties}
              initial={{ z: i * GAP + 180, opacity: 0 }}
              animate={{ z: i * GAP, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.3 + i * 0.1, ease: EASE_OUT }}
            >
              <span className="hx-plate-label">
                <b>{p.k}</b>
                <small>{p.s}</small>
              </span>
            </motion.div>
          ))}
          <motion.div
            className="hx-plate is-top"
            style={{ "--i": plates.length } as CSSProperties}
            initial={{ z: plates.length * GAP + 260, opacity: 0 }}
            animate={{ z: plates.length * GAP + 60, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.85, ease: EASE_OUT }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/auxgens-logo-transparent.png" alt="" className="hx-plate-logo" aria-hidden="true" />
            <span className="hx-plate-label">
              <b>Auxgens SOC</b>
              <small>24/7 · every layer</small>
            </span>
          </motion.div>
          <div className="hx-scan" aria-hidden="true" />
        </div>
      </div>

      <motion.div className="hx-chip hx-chip-a" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8, ease: EASE_OUT }}>
        <i className="hx-dot" aria-hidden="true" />
        <span>
          <strong>Scanning layers</strong>
          <small>continuous, bottom to top</small>
        </span>
      </motion.div>
      <motion.div className="hx-chip hx-chip-b" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.8, ease: EASE_OUT }}>
        <span className="hx-chip-num">0</span>
        <span>
          <strong>Open criticals</strong>
          <small>across all layers</small>
        </span>
      </motion.div>
    </div>
  );
}
