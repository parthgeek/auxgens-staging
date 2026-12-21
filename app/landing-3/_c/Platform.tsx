"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { useRef, useState, type ReactNode } from "react";
import {
  PiBriefcaseLight,
  PiListChecksLight,
  PiShieldCheckLight,
  PiTargetLight,
} from "react-icons/pi";
import { EASE_OUT, Eyebrow, Lines, Reveal } from "./ui";

/* ── shared bits ─────────────────────────────────── */

function Kpi({ k, v, unit, note, tone = "mute" }: { k: string; v: ReactNode; unit?: string; note: string; tone?: "mute" | "green" | "amber" | "red" }) {
  return (
    <div className="ax-kpi">
      <span className="ax-kpi-k">{k}</span>
      <strong>
        {v}
        {unit && <small>{unit}</small>}
      </strong>
      <span className={`ax-kpi-n ax-tone-${tone}`}>{note}</span>
    </div>
  );
}

function Card({ title, aside, children, className = "" }: { title: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`ax-dcard ${className}`}>
      <div className="ax-dcard-head">
        <strong>{title}</strong>
        {aside}
      </div>
      {children}
    </div>
  );
}

function Bars({ rows }: { rows: { n: string; v: number }[] }) {
  return (
    <ul className="ax-dbars">
      {rows.map((r, i) => (
        <li key={r.n}>
          <span>{r.n}</span>
          <span className="ax-dbar">
            <motion.i
              initial={{ scaleX: 0 }}
              animate={{ scaleX: r.v / 100 }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.08, ease: EASE_OUT }}
            />
          </span>
          <b>{r.v}%</b>
        </li>
      ))}
    </ul>
  );
}

function Feed({ rows }: { rows: { t: string; m?: string; s: string; tone?: string }[] }) {
  return (
    <ul className="ax-dfeed">
      {rows.map((r, i) => (
        <motion.li
          key={r.t}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: EASE_OUT }}
        >
          <i className={`ax-tone-bg-${r.tone ?? "green"}`} aria-hidden="true" />
          <span>
            {r.t} {r.m && <code>{r.m}</code>}
          </span>
          <small>{r.s}</small>
        </motion.li>
      ))}
    </ul>
  );
}

const chart = [22, 26, 24, 31, 29, 36, 34, 41, 38, 45, 43, 50, 47, 55];

function Area() {
  const W = 520;
  const H = 150;
  const max = 60;
  const pts = chart.map((v, i) => [4 + (i / (chart.length - 1)) * (W - 10), H - (v / max) * H]);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H + 4}`} className="ax-darea" preserveAspectRatio="none">
      <defs>
        <linearGradient id="axAreaFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2b8a3e" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2b8a3e" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="ax-darea-grid" />
      ))}
      <motion.path d={`${d} L${W} ${H} L0 ${H} Z`} fill="url(#axAreaFill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} />
      <motion.path d={d} className="ax-darea-line" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: EASE_OUT }} />
      <motion.circle cx={last[0]} cy={last[1]} r="4.5" className="ax-darea-dot" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.3 }} />
    </svg>
  );
}

/* ── module panels ───────────────────────────────── */

function SecurityPanel() {
  return (
    <>
      <div className="ax-dhero">
        <div>
          <span className="ax-kpi-k">Security posture</span>
          <p className="ax-dscore">
            92<small>/100</small> <span className="ax-chip ax-chip-green">▲ +6 this quarter</span>
          </p>
        </div>
        <div className="ax-dhero-chips">
          <span className="ax-chip ax-chip-green ax-chip-live">all layers monitored</span>
          <span className="ax-chip">last scan 2m ago</span>
        </div>
      </div>
      <div className="ax-kpis">
        <Kpi k="Alerts triaged · 24h" v="1,284" note="endpoint, identity, network, cloud" />
        <Kpi k="Threats contained" v="37" note="automated + analyst-led" tone="green" />
        <Kpi k="Cloud posture" v="47" unit="/50" note="misconfiguration checks passing" />
        <Kpi k="Open criticals" v="0" note="none outstanding" tone="green" />
      </div>
      <div className="ax-drow">
        <Card title="Threats over time" aside={<span className="ax-seg"><b>7d</b><span>30d</span></span>} className="ax-dcard-wide">
          <Area />
          <div className="ax-daxis">
            {["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </Card>
        <Card title="Operational feed" aside={<small className="ax-dmuted">Email · Slack · Teams</small>}>
          <Feed
            rows={[
              { t: "SQL injection blocked", m: "/login", s: "4m" },
              { t: "Impossible-travel sign-in", m: "finance-admin", s: "12m", tone: "amber" },
              { t: "Cloud drift fixed", m: "s3-billing", s: "1h" },
              { t: "Disk encryption enforced", m: "mbp-114", s: "2h" },
              { t: "Phishing link quarantined", m: "m365", s: "3h" },
              { t: "Admin MFA re-enrolled", m: "okta", s: "5h" },
              { t: "Weekly threat summary shared", m: "Slack", s: "today" },
            ]}
          />
        </Card>
      </div>
    </>
  );
}

function CompliancePanel() {
  return (
    <>
      <div className="ax-dhero">
        <div>
          <span className="ax-kpi-k">Compliance readiness</span>
          <p className="ax-dscore">
            88<small>%</small> <span className="ax-chip ax-chip-green">evidence live</span>
          </p>
        </div>
        <div className="ax-dhero-chips">
          <span className="ax-chip">ISO · SOC 2 · GDPR · HIPAA</span>
        </div>
      </div>
      <div className="ax-kpis">
        <Kpi k="Mapped controls" v="126" note="across ISO 27001, SOC 2, GDPR, HIPAA" />
        <Kpi k="Evidence ready" v="84" unit="%" note="pulled from live controls" tone="green" />
        <Kpi k="Auditor requests" v="3" note="2 already answered today" tone="amber" />
        <Kpi k="Policies approved" v="32" unit="/34" note="2 awaiting sign-off" />
      </div>
      <div className="ax-drow">
        <Card title="Framework readiness" aside={<small className="ax-dmuted">continuous mapping</small>} className="ax-dcard-wide">
          <Bars
            rows={[
              { n: "ISO 27001", v: 92 },
              { n: "SOC 2 Type II", v: 88 },
              { n: "GDPR", v: 81 },
              { n: "HIPAA", v: 78 },
              { n: "DPDP Act", v: 74 },
            ]}
          />
        </Card>
        <Card title="Evidence queue">
          <ul className="ax-dqueue">
            {[
              { t: "Cloud access logs", d: "Auto-mapped to ISO & SOC 2", s: "synced", tone: "green" },
              { t: "Endpoint encryption", d: "Live control, awaiting auditor note", s: "review", tone: "amber" },
              { t: "Vendor risk review", d: "2 approvals left before export", s: "pending", tone: "mute" },
              { t: "Quarterly access review", d: "Signed by control owners", s: "synced", tone: "green" },
            ].map((q) => (
              <li key={q.t}>
                <span>
                  <strong>{q.t}</strong>
                  <small>{q.d}</small>
                </span>
                <span className={`ax-chip ax-chip-${q.tone}`}>{q.s}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

function VaptPanel() {
  const steps = [
    { d: "Scope & recon", n: "Assets, auth paths and attack surface mapped", s: "done" },
    { d: "Web & API testing", n: "OWASP Top 10, business logic, auth", s: "done" },
    { d: "Fix validation", n: "Retesting remediated findings", s: "active" },
    { d: "Final report", n: "Executive summary + retest notes", s: "next" },
  ];
  return (
    <>
      <div className="ax-dhero">
        <div>
          <span className="ax-kpi-k">VAPT engagement</span>
          <p className="ax-dscore ax-dscore-text">
            In progress <span className="ax-chip ax-chip-amber">stage 3 of 4</span>
          </p>
        </div>
        <div className="ax-dhero-chips">
          <span className="ax-chip">web · api · mobile · cloud</span>
        </div>
      </div>
      <div className="ax-kpis">
        <Kpi k="Assets tested" v="14" note="web, api, mobile, infra" />
        <Kpi k="Criticals" v="0" note="none open" tone="green" />
        <Kpi k="High findings" v="2" note="both assigned to owners" tone="amber" />
        <Kpi k="Report status" v="Draft" note="retest included" />
      </div>
      <div className="ax-drow">
        <Card title="Testing timeline" className="ax-dcard-wide">
          <ol className="ax-dtimeline">
            {steps.map((s, i) => (
              <motion.li
                key={s.d}
                className={`is-${s.s}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: EASE_OUT }}
              >
                <i aria-hidden="true">{s.s === "done" ? "✓" : i + 1}</i>
                <span>
                  <strong>{s.d}</strong>
                  <small>{s.n}</small>
                </span>
                <span className={`ax-chip ax-chip-${s.s === "done" ? "green" : s.s === "active" ? "amber" : "mute"}`}>{s.s}</span>
              </motion.li>
            ))}
          </ol>
        </Card>
        <Card title="Findings snapshot">
          <ul className="ax-dqueue">
            {[
              { t: "Broken access control", d: "High · export API", s: "fixing", tone: "amber" },
              { t: "Login rate-limit bypass", d: "High · web app", s: "patched", tone: "green" },
              { t: "Weak TLS on staging", d: "Medium · edge", s: "tracked", tone: "mute" },
              { t: "Verbose error messages", d: "Low · API", s: "patched", tone: "green" },
            ].map((q) => (
              <li key={q.t}>
                <span>
                  <strong>{q.t}</strong>
                  <small>{q.d}</small>
                </span>
                <span className={`ax-chip ax-chip-${q.tone}`}>{q.s}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

function AdvisoryPanel() {
  const risks = [
    { t: "Third-party access sprawl", o: "IT", lvl: "high", tr: "↓" },
    { t: "Unpatched legacy application", o: "Eng", lvl: "high", tr: "↓" },
    { t: "Phishing exposure", o: "HR", lvl: "med", tr: "↓" },
    { t: "Cloud key rotation", o: "DevOps", lvl: "med", tr: "→" },
  ];
  return (
    <>
      <div className="ax-dhero">
        <div>
          <span className="ax-kpi-k">Board risk report · vCISO</span>
          <p className="ax-dscore">
            68<small>%</small> <span className="ax-chip ax-chip-green">roadmap delivered</span>
          </p>
        </div>
        <div className="ax-dhero-chips">
          <span className="ax-chip">quarterly board pack ready</span>
        </div>
      </div>
      <div className="ax-kpis">
        <Kpi k="Risks tracked" v="12" note="owned and scored" />
        <Kpi k="Reduced this quarter" v="5" note="moved to acceptable" tone="green" />
        <Kpi k="Policy exceptions" v="2" note="time-boxed, approved" tone="amber" />
        <Kpi k="Incident readiness" v="Tested" note="tabletop exercise complete" tone="green" />
      </div>
      <div className="ax-drow">
        <Card title="Top risks" aside={<small className="ax-dmuted">owner · trend</small>} className="ax-dcard-wide">
          <ul className="ax-drisks">
            {risks.map((r, i) => (
              <motion.li key={r.t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: EASE_OUT }}>
                <span className={`ax-risk ax-risk-${r.lvl}`}>{r.lvl === "high" ? "High" : "Medium"}</span>
                <strong>{r.t}</strong>
                <small>{r.o}</small>
                <b className={r.tr === "↓" ? "ax-tone-green" : "ax-tone-mute"}>{r.tr}</b>
              </motion.li>
            ))}
          </ul>
        </Card>
        <Card title="Security roadmap">
          <Bars
            rows={[
              { n: "MFA everywhere", v: 100 },
              { n: "EDR rollout", v: 85 },
              { n: "DLP policies", v: 60 },
              { n: "BCP / DR test", v: 40 },
            ]}
          />
        </Card>
      </div>
    </>
  );
}

/* ── shell ───────────────────────────────────────── */

const modules = [
  { id: "security", icon: PiShieldCheckLight, label: "Security operations", subs: ["Endpoint", "Identity", "Network", "Cloud"], tip: "1 impossible-travel sign-in awaiting analyst review.", Panel: SecurityPanel },
  { id: "compliance", icon: PiListChecksLight, label: "Compliance", subs: ["ISO 27001", "SOC 2", "GDPR", "HIPAA", "DPDP"], tip: "2 evidence items ready for the ISO auditor.", Panel: CompliancePanel },
  { id: "vapt", icon: PiTargetLight, label: "VAPT", subs: ["Web & API", "Mobile", "Cloud edge"], tip: "Fix validation running on 2 high findings.", Panel: VaptPanel },
  { id: "advisory", icon: PiBriefcaseLight, label: "Virtual CISO", subs: ["Risk register", "Roadmap", "Board pack"], tip: "Quarterly board pack ready for review.", Panel: AdvisoryPanel },
];

export default function Platform() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (window.innerWidth < 1024) return;
    setActive(Math.min(modules.length - 1, Math.max(0, Math.floor(v * modules.length * 0.999))));
  });

  const go = (i: number) => {
    setActive(i);
    const el = track.current;
    if (!el || window.innerWidth < 1024) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    const target = top + span * ((i + 0.5) / modules.length);
    if (lenis) lenis.scrollTo(target, { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  const M = modules[active];
  const Panel = M.Panel;

  return (
    <section className="ax-section ax-platform" id="platform">
      <div className="ax-wrap ax-center-head">
        <Reveal y={14}>
          <Eyebrow tone="dark">The platform</Eyebrow>
        </Reveal>
        <h2 className="ax-h2">
          <Lines
            lines={[
              <>Every layer of security.</>,
              <span className="ax-grad">One view.</span>,
            ]}
          />
        </h2>
        <Reveal delay={0.15}>
          <p className="ax-lead">
            Security operations, compliance, VAPT and vCISO reporting in one place — so leadership, auditors and
            engineers work from the same live picture.
          </p>
        </Reveal>
      </div>

      <div className="ax-platform-track" ref={track}>
        <div className="ax-platform-sticky">
          <div className="ax-wrap">
            <div className="ax-mtabs" role="tablist" aria-label="Dashboard modules">
              {modules.map((m, i) => (
                <button key={m.id} role="tab" aria-selected={i === active} className={i === active ? "is-on" : ""} onClick={() => go(i)}>
                  <m.icon aria-hidden="true" /> {m.label}
                </button>
              ))}
            </div>

            <div className="ax-dash">
              <div className="ax-dash-bar">
                <span className="ax-dots3" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ax-dash-title">
                  <AnimatePresence mode="wait">
                    <motion.span key={M.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
                      {M.label} dashboard
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="ax-chip ax-chip-green ax-chip-live">live</span>
              </div>

              <div className="ax-dash-body">
                <aside className="ax-dside">
                  <p className="ax-kpi-k">Workspace</p>
                  <div className="ax-dws">
                    <b>A</b>
                    <span>
                      auxgens
                      <small>your organisation</small>
                    </span>
                  </div>
                  <nav>
                    {modules.map((m, i) => (
                      <div key={m.id} className={`ax-dnav ${i === active ? "is-on" : ""}`}>
                        <button type="button" onClick={() => go(i)}>
                          <m.icon aria-hidden="true" />
                          {m.label}
                        </button>
                        <AnimatePresence initial={false}>
                          {i === active && (
                            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE_OUT }}>
                              {m.subs.map((s) => (
                                <li key={s}>{s}</li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </nav>
                  <div className="ax-dtip">
                    <span>Heads up</span>
                    <AnimatePresence mode="wait">
                      <motion.p key={M.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                        {M.tip}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <p className="ax-dver">
                    <i aria-hidden="true" /> auxgens · <b>LIVE</b>
                  </p>
                </aside>

                <div className="ax-dmain">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={M.id}
                      className="ax-dpanel"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                    >
                      <Panel />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="ax-dprogress" aria-hidden="true">
              {modules.map((m, i) => (
                <i key={m.id} className={i <= active ? "is-on" : ""} />
              ))}
              <span>Illustrative dashboard · representative of Auxgens engagement reporting</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
