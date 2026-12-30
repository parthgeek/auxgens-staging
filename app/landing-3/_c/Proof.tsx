"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PiCheckLight } from "react-icons/pi";
import Flag from "./Flag";
import { EASE_OUT, Eyebrow, Lines, Reveal, Stagger, rise } from "./ui";

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE_OUT, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

const stats = [
  { n: <Count to={25} suffix="+" />, l: "Years of field experience across regulated industries" },
  { n: <>24/7</>, l: "Security operations coverage, every day of the year" },
  { n: <Count to={10} />, l: "Compliance frameworks delivered against" },
  { n: <Count to={3} />, l: "Regions served — Asia, EMEA and the United States" },
];

const why = [
  { t: "Outcome-driven engagements", d: "Scoped to measurable risk reduction — not open-ended retainers." },
  { t: "Certified practitioners", d: "CISSP, CISM and CISA professionals from banking, healthcare, government and technology." },
  { t: "Vendor-agnostic", d: "Best-of-breed tooling across RSA, Dell, Seceon and more — no lock-in." },
  { t: "Need-to-know by default", d: "Strict NDA, encrypted channels and ISO 27001 data handling on every engagement." },
];

const offices = [
  { city: "Bengaluru", flag: "in" as const, country: "India operations", tz: "Asia/Kolkata", addr: "Brigade Meadows, Udayapura, Bengaluru 560082" },
  { city: "Austin", flag: "us" as const, country: "United States operations", tz: "America/Chicago", addr: "Office 242, 1205 BMC Drive, Cedar Park, TX 78613" },
];

function Clock({ tz }: { tz: string }) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return <span className="ax-clock">{t}</span>;
}

export default function Proof() {
  return (
    <section className="ax-section ax-proof" id="about">
      <div className="ax-wrap">
        <Stagger className="ax-stats" gap={0.1}>
          {stats.map((s, i) => (
            <motion.div variants={rise} className="ax-stat" key={i}>
              <span className="ax-stat-n">{s.n}</span>
              <span className="ax-stat-l">{s.l}</span>
            </motion.div>
          ))}
        </Stagger>

        <div className="ax-why">
          <div>
            <div className="ax-section-meta">
              <span className="ax-index">06</span>
              <Eyebrow>Why Auxgens</Eyebrow>
            </div>
            <h2 className="ax-h2">
              <Lines
                lines={[
                  <>Security that</>,
                  <>
                    moves at <em>your pace.</em>
                  </>,
                ]}
              />
            </h2>
            <Reveal delay={0.1}>
              <p className="ax-lead">
                Senior practitioners from banking, healthcare, government and technology — combining deep
                regulatory expertise with hands-on threat response.
              </p>
            </Reveal>
          </div>
          <Stagger className="ax-why-list" gap={0.09}>
            {why.map((w) => (
              <motion.div variants={rise} className="ax-why-row" key={w.t}>
                <span className="ax-why-ico" aria-hidden="true">
                  <PiCheckLight />
                </span>
                <span>
                  <strong>{w.t}</strong>
                  <span>{w.d}</span>
                </span>
              </motion.div>
            ))}
          </Stagger>
        </div>

        <div className="ax-offices">
          {offices.map((o, i) => (
            <Reveal key={o.city} delay={i * 0.1} className="ax-bezel ax-office">
              <div className="ax-bezel-core">
                <div className="ax-office-top">
                  <span className="ax-mono">{o.country}</span>
                  <span className="ax-office-time">
                    <span className="ax-office-live">
                      <i aria-hidden="true" /> Local time <Clock tz={o.tz} />
                    </span>
                    <Flag code={o.flag} />
                  </span>
                </div>
                <h3>{o.city}</h3>
                <p>{o.addr}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
