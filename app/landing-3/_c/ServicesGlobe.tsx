"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive services globe, ported from auxgens.html.
 * Six service clusters (Monitor, Protect, Assess, Recover, Comply, Enable) sit 60° apart on an
 * emerald orb, linked by arcs with travelling packets. Hover a node for details, drag to spin.
 * The fixed "dock" scroll behaviour and the carousel card from the source page are left out;
 * the globe fills its container instead.
 */

type Cat = {
  id: string;
  title: string;
  tag: string;
  lon: number;
  lat: number;
  dark: string;
  nodes: [string, string, string][];
};

const CATS: Cat[] = [
  {
    id: "monitor", title: "Monitor", tag: "AI-powered visibility & threat detection", lon: 150, lat: 22, dark: "#04d681",
    nodes: [
      ["soc", "SOC 24/7", "Round-the-clock Security Operations Centre with AI/ML detection and automated alert triage."],
      ["siem", "SIEM", "Centralised log management and event correlation for real-time threat visibility."],
      ["soar", "SOAR", "Playbook-driven orchestration that automates containment and response."],
      ["edr", "EDR / XDR", "Endpoint and extended detection with unified telemetry across your estate."],
      ["ti", "Threat Intel", "Curated threat intelligence and IOCs that enrich every detection."],
      ["hunt", "Threat Hunting", "Proactive, hypothesis-led hunts for adversaries that evade automated tools."],
    ],
  },
  {
    id: "protect", title: "Protect", tag: "Adaptive defense & automated containment", lon: 90, lat: 6, dark: "#2ee6c9",
    nodes: [
      ["zt", "Zero Trust", "Never trust, always verify — continuous verification for every user, device and session."],
      ["iam", "IAM / PAM", "Authentication, access control and least privilege for users and administrators."],
      ["dlp", "DLP", "Data loss prevention that stops sensitive data leaving the organisation."],
      ["enc", "Encryption", "Encryption strategies for data at rest, in transit and in payments."],
      ["cloud", "Cloud Security", "Cloud security assessments and hardened configurations across AWS, Azure and GCP."],
      ["devsec", "DevSecOps", "Secure SDLC, API and backend hardening, and OWASP Top 10 remediation."],
    ],
  },
  {
    id: "assess", title: "Assess", tag: "Threat & risk intelligence", lon: 30, lat: 24, dark: "#9be04f",
    nodes: [
      ["vm", "Vulnerability Mgmt", "Continuous scanning with risk-based prioritisation and remediation tracking."],
      ["vapt", "VAPT", "Vulnerability assessment and penetration testing for apps, networks and cloud."],
      ["tm", "Threat Modelling", "Architecture reviews and threat models that design risk out early."],
      ["risk", "Risk Analytics", "Cyber risk analytics that translate technical exposure into business terms."],
    ],
  },
  {
    id: "recover", title: "Recover", tag: "Rapid response & cyber resilience", lon: -30, lat: 4, dark: "#6fe7ff",
    nodes: [
      ["ir", "Incident Response", "Rapid containment, eradication and recovery when a breach happens."],
      ["foren", "Forensics", "Forensic analytics to establish root cause, scope and evidence."],
      ["bcp", "BCP / DR", "Business continuity and disaster recovery planning for cyber resilience."],
    ],
  },
  {
    id: "comply", title: "Comply", tag: "Governance, risk & compliance", lon: -90, lat: 14, dark: "#9b7bff",
    nodes: [
      ["iso", "ISO 27001", "ISMS implementation and certification readiness for ISO/IEC 27001."],
      ["gdpr", "GDPR", "EU privacy compliance — data mapping, DPIAs, consent and breach notification."],
      ["ccpa", "CCPA", "California consumer privacy rights, disclosures and data-handling controls."],
      ["pci", "PCI-DSS", "Cardholder-data security controls and audit support."],
      ["sox", "SOX 404", "IT general controls and audit readiness for SOX 404."],
      ["ferpa", "FERPA", "Student data mapping, access reviews and disclosure workflows."],
      ["hipaa", "HIPAA", "Safeguards for protected health information."],
      ["nist", "NIST CSF", "Programme maturity mapped to the NIST Cybersecurity Framework."],
      ["soc2", "SOC 2 Type II", "Trust Services Criteria readiness and continuous control monitoring."],
      ["dpdp", "DPDP Act", "Compliance with India's Digital Personal Data Protection Act."],
    ],
  },
  {
    id: "enable", title: "Enable", tag: "People, AI & leadership", lon: -150, lat: 8, dark: "#d2c6ff",
    nodes: [
      ["vciso", "vCISO", "CISO-as-a-Service — security leadership and strategy on demand."],
      ["ai", "Forward Deployed AI", "Embedded AI engineers building copilots, agents, RAG and workflow automation."],
      ["culture", "Security Culture", "Awareness training, phishing simulations and leadership workshops."],
      ["staff", "Staff Augmentation", "On-demand security professionals with dedicated project management."],
      ["dpo", "DPO-as-a-Service", "Data Protection Officer services, policies, SOPs and audit readiness."],
    ],
  },
];

const XLINKS: [string, string][] = [
  ["siem", "ir"], ["soar", "ir"], ["soc", "foren"], ["ti", "tm"], ["edr", "vm"], ["siem", "risk"], ["hunt", "vapt"],
  ["dlp", "gdpr"], ["enc", "pci"], ["enc", "hipaa"], ["cloud", "soc2"], ["devsec", "vapt"], ["iam", "sox"], ["zt", "edr"],
  ["bcp", "iso"], ["risk", "nist"], ["vciso", "iso"], ["dpo", "gdpr"], ["dpo", "dpdp"], ["culture", "ferpa"], ["ai", "soar"],
  ["staff", "soc"], ["vciso", "risk"],
];

type V3 = [number, number, number];
type P = { x: number; y: number; z: number; vis: boolean };
type GNode = { id: string; name: string; desc: string; cat: Cat & { rgb: V3 }; v: V3; p: P; phase: number; links: GNode[] };

const D2R = Math.PI / 180;
const hex = (h: string): V3 => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)) as V3;
const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const vec = (lat: number, lon: number): V3 => {
  lat *= D2R;
  lon *= D2R;
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
};
const wrapDeg = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export default function ServicesGlobe() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current!;
    const canvas = canvasRef.current!;
    const tip = tipRef.current!;
    const cap = capRef.current!;
    const ctx = canvas.getContext("2d")!;

    /* --- graph --- */
    const cats = CATS.map((c) => ({ ...c, rgb: hex(c.dark) }));
    const nodes: GNode[] = [];
    const byId: Record<string, GNode> = {};
    cats.forEach((c, ci) => {
      c.nodes.forEach((n, j) => {
        const ang = j * 2.39996 + ci * 1.1;
        const dist = j ? 6 + 8.4 * Math.sqrt(j) : 0;
        const lat = c.lat + dist * Math.sin(ang);
        const lon = c.lon + (dist * Math.cos(ang)) / Math.cos(lat * D2R);
        const o: GNode = { id: n[0], name: n[1], desc: n[2], cat: c, v: vec(lat, lon), p: { x: 0, y: 0, z: 0, vis: false }, phase: Math.random(), links: [] };
        nodes.push(o);
        byId[o.id] = o;
      });
    });
    const pairs: [string, string][] = [];
    CATS.forEach((c) => c.nodes.slice(1).forEach((n) => pairs.push([c.nodes[0][0], n[0]])));
    pairs.push(...XLINKS);

    const SEG = 44;
    const edges = pairs.map(([a, b]) => {
      const A = byId[a];
      const B = byId[b];
      A.links.push(B);
      B.links.push(A);
      const dot = Math.max(-1, Math.min(1, A.v[0] * B.v[0] + A.v[1] * B.v[1] + A.v[2] * B.v[2]));
      const w = Math.acos(dot);
      const sw = Math.sin(w) || 1e-6;
      const lift = 0.03 + 0.22 * (w / Math.PI);
      const pts: V3[] = [];
      for (let i = 0; i <= SEG; i++) {
        const t = i / SEG;
        const k1 = Math.sin((1 - t) * w) / sw;
        const k2 = Math.sin(t * w) / sw;
        const h = 1 + lift * Math.sin(Math.PI * t);
        pts.push([(A.v[0] * k1 + B.v[0] * k2) * h, (A.v[1] * k1 + B.v[1] * k2) * h, (A.v[2] * k1 + B.v[2] * k2) * h]);
      }
      return { a: A, b: B, pts, proj: pts.map(() => ({ x: 0, y: 0, z: 0, vis: false })), speed: 0.09 + Math.random() * 0.08, offset: Math.random(), dir: Math.random() < 0.5 ? 1 : -1 };
    });

    const DOTS = 1500;
    const dots: V3[] = [];
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOTS; i++) {
      const y = 1 - (i / (DOTS - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = ga * i;
      dots.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }

    /* --- state --- */
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BASE = reduce ? 0.0006 : 0.0026;
    const TILT = 0.3;
    let rotY = -(CATS[0].lon + 22) * D2R;
    let tilt = TILT;
    let vel = BASE;
    let hovered: GNode | null = null;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let dVel = 0;
    let active = -1;
    let D = 600;
    let R = 200;
    let visible = true;

    const layout = () => {
      D = Math.max(240, box.clientWidth);
      R = D * 0.34;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = D * dpr;
      canvas.height = D * dpr;
      canvas.style.width = canvas.style.height = `${D}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(layout);
    ro.observe(box);
    layout();

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);

    const setActive = (i: number) => {
      if (i === active) return;
      active = i;
      const c = CATS[i];
      cap.style.setProperty("--c", c.dark);
      cap.innerHTML = `<small>${String(i + 1).padStart(2, "0")} / 06</small><b><i></i>${c.title}</b><span>${esc(c.tag)}</span>`;
    };

    const setHover = (n: GNode | null) => {
      if (hovered === n) return;
      hovered = n;
      if (!n) {
        tip.classList.remove("show");
        return;
      }
      tip.innerHTML = `<small style="color:${n.cat.dark}">${n.cat.title} · ${esc(n.cat.tag)}</small><h4>${esc(n.name)}</h4><p>${esc(n.desc)}</p><div class="lk">Connected to: <span>${n.links.map((l) => esc(l.name)).join(", ")}</span></div>`;
      tip.classList.add("show");
    };

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const k = r.width / D;
      return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, k };
    };
    const pick = (m: { x: number; y: number; k: number }) => {
      let best: GNode | null = null;
      let bd = (16 / m.k) ** 2;
      for (const n of nodes) {
        if (n.p.z < 0.05) continue;
        const dx = n.p.x - m.x;
        const dy = n.p.y - m.y;
        const d = dx * dx + dy * dy;
        if (d < bd) {
          bd = d;
          best = n;
        }
      }
      return best;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dVel = 0;
      canvas.classList.add("dragging");
      if (e.pointerType !== "mouse") setHover(pick(local(e)));
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dVel = dx * 0.005;
        rotY += dVel;
        tilt = Math.max(-0.8, Math.min(0.8, tilt + dy * 0.004));
        return;
      }
      if (e.target === canvas) {
        const n = pick(local(e));
        setHover(n);
        canvas.style.cursor = n ? "pointer" : "grab";
      } else if (hovered) setHover(null);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      vel = dVel;
      canvas.classList.remove("dragging");
    };
    canvas.addEventListener("pointerdown", onDown);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);

    /* --- projection --- */
    let cr = 1, sr = 0, ct = 1, st = 0;
    const proj = (v: V3, o: P) => {
      const x = v[0] * cr + v[2] * sr;
      const z1 = -v[0] * sr + v[2] * cr;
      const y = v[1] * ct - z1 * st;
      const z = v[1] * st + z1 * ct;
      o.x = D / 2 + x * R;
      o.y = D / 2 - y * R;
      o.z = z;
      o.vis = z > 0 || x * x + y * y > 1;
      return o;
    };
    const rr = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    let raf = 0;
    let last = performance.now();
    const t3: P = { x: 0, y: 0, z: 0, vis: false };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, now - last) / 16.667;
      last = now;
      if (!visible) return;
      const time = now / 1000;

      if (!dragging) {
        const target = hovered ? BASE * 0.2 : BASE;
        vel += (target - vel) * 0.03 * dt;
        rotY += vel * dt;
        tilt += (TILT - tilt) * 0.012 * dt;
      }
      cr = Math.cos(rotY);
      sr = Math.sin(rotY);
      ct = Math.cos(tilt);
      st = Math.sin(tilt);

      const front = wrapDeg(-rotY / D2R);
      let ai = 0;
      let bd = 1e9;
      CATS.forEach((c, i) => {
        const d = Math.abs(wrapDeg(c.lon - front));
        if (d < bd) {
          bd = d;
          ai = i;
        }
      });
      setActive(ai);
      const act = cats[ai];

      ctx.clearRect(0, 0, D, D);
      const c0 = D / 2;

      // atmosphere
      let g = ctx.createRadialGradient(c0, c0, R * 0.9, c0, c0, R * 1.42);
      g.addColorStop(0, "rgba(4,214,129,.2)");
      g.addColorStop(0.4, "rgba(21,171,126,.07)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, D, D);
      g = ctx.createRadialGradient(c0 - R * 0.4, c0 - R * 0.4, 0, c0 - R * 0.4, c0 - R * 0.4, R * 1.05);
      g.addColorStop(0, "rgba(139,92,246,.2)");
      g.addColorStop(0.6, "rgba(139,92,246,.06)");
      g.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, D, D);
      // body
      g = ctx.createRadialGradient(c0 - R * 0.35, c0 - R * 0.4, R * 0.1, c0, c0, R);
      g.addColorStop(0, "#0b3f30");
      g.addColorStop(0.6, "#04241c");
      g.addColorStop(1, "#061a12");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(c0, c0, R, 0, 7);
      ctx.fill();
      ctx.save();
      const rg = ctx.createLinearGradient(c0 - R, c0 - R, c0 + R, c0 + R);
      rg.addColorStop(0, "rgba(155,123,255,.75)");
      rg.addColorStop(0.5, "rgba(4,214,129,.55)");
      rg.addColorStop(1, "rgba(4,214,129,.55)");
      ctx.strokeStyle = rg;
      ctx.lineWidth = 1.3;
      ctx.shadowColor = "rgba(4,214,129,.9)";
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(c0, c0, R, 0, 7);
      ctx.stroke();
      ctx.restore();

      // surface dots
      for (let i = 0; i < DOTS; i++) {
        proj(dots[i], t3);
        if (t3.z <= 0) continue;
        const s2 = 0.6 + t3.z * 0.9;
        ctx.fillStyle = `rgba(159,225,190,${0.06 + t3.z * 0.36})`;
        ctx.fillRect(t3.x - s2 / 2, t3.y - s2 / 2, s2, s2);
      }

      for (const n of nodes) proj(n.v, n.p);

      // arcs + packets
      ctx.lineCap = "round";
      for (const e of edges) {
        for (let i = 0; i <= SEG; i++) proj(e.pts[i], e.proj[i]);
        const rel = !!hovered && (e.a === hovered || e.b === hovered);
        const dim = !!hovered && !rel;
        const inAct = e.a.cat === act || e.b.cat === act;
        const al = dim ? 0.05 : rel ? 0.95 : inAct ? 0.7 : 0.2;
        const ca = e.a.cat.rgb;
        const cb = e.b.cat.rgb;
        const A = e.proj[0];
        const B = e.proj[SEG];
        const lg = ctx.createLinearGradient(A.x, A.y, B.x, B.y);
        lg.addColorStop(0, rgba(ca, al));
        lg.addColorStop(1, rgba(cb, al));
        ctx.strokeStyle = lg;
        ctx.lineWidth = rel ? 2 : inAct && !hovered ? 1.3 : 1;
        if (rel) {
          ctx.shadowColor = rgba(ca, 0.9);
          ctx.shadowBlur = 12;
        }
        ctx.beginPath();
        let pen = false;
        for (let i = 0; i <= SEG; i++) {
          const p = e.proj[i];
          if (p.vis) {
            if (pen) ctx.lineTo(p.x, p.y);
            else ctx.moveTo(p.x, p.y);
            pen = true;
          } else pen = false;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
        if (dim || reduce) continue;
        const n = rel ? 3 : 1;
        const pa = rel ? 1 : inAct ? 0.95 : 0.45;
        for (let q = 0; q < n; q++) {
          let tt = (time * e.speed * (rel ? 2.2 : 1) + e.offset + q / n) % 1;
          if (e.dir < 0) tt = 1 - tt;
          for (let tr = 0; tr < 7; tr++) {
            const u = tt - tr * 0.012 * e.dir;
            if (u < 0 || u > 1) continue;
            const f = u * SEG;
            const i0 = Math.floor(f);
            const i1 = Math.min(SEG, i0 + 1);
            const fr = f - i0;
            const p0 = e.proj[i0];
            const p1 = e.proj[i1];
            if (!p0.vis || !p1.vis) continue;
            const x = p0.x + (p1.x - p0.x) * fr;
            const y = p0.y + (p1.y - p0.y) * fr;
            const a = (1 - tr / 7) * pa;
            const cc = [0, 1, 2].map((j) => Math.round(ca[j] + (cb[j] - ca[j]) * u));
            ctx.fillStyle = tr === 0 ? `rgba(255,255,255,${a})` : rgba(cc, a * 0.8);
            ctx.beginPath();
            ctx.arc(x, y, (tr ? 1.7 : 2.1) * (1 - tr / 9), 0, 7);
            ctx.fill();
          }
        }
      }

      // nodes + labels
      const relSet = hovered ? new Set<GNode>([hovered, ...hovered.links]) : null;
      const order = nodes.slice().sort((a, b) => a.p.z - b.p.z);
      for (const n of order) {
        if (n.p.z <= 0) continue;
        const c = n.cat.rgb;
        const isH = n === hovered;
        const rel = !!relSet && relSet.has(n);
        const inAct = n.cat === act;
        const base = relSet ? (rel ? 1 : 0.18) : inAct ? 1 : 0.5;
        const za = (0.35 + 0.65 * n.p.z) * base;
        if (!reduce) {
          const f = (time * 0.6 + n.phase) % 1;
          ctx.strokeStyle = rgba(c, (1 - f) * 0.7 * za);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(n.p.x, n.p.y, 4 + f * (isH ? 22 : inAct ? 14 : 9), 0, 7);
          ctx.stroke();
        }
        ctx.shadowColor = rgba(c, 1);
        ctx.shadowBlur = isH ? 24 : 12;
        ctx.fillStyle = rgba(c, za);
        ctx.beginPath();
        ctx.arc(n.p.x, n.p.y, isH ? 6.5 : inAct ? 4.6 : 3.6, 0, 7);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = `rgba(255,255,255,${0.9 * za})`;
        ctx.beginPath();
        ctx.arc(n.p.x, n.p.y, isH ? 2.6 : 1.6, 0, 7);
        ctx.fill();

        const showLbl = isH || rel || (!relSet && (inAct || n.p.z > 0.7));
        if (showLbl && n.p.z > 0.12 && D > 340) {
          ctx.font = `${isH ? 700 : 600} ${isH ? 12.5 : 11}px ui-monospace,"JetBrains Mono",Menlo,monospace`;
          const tw = ctx.measureText(n.name).width;
          // flip the label to the left of its node when it would run past the canvas edge
          const lx = n.p.x + 10 + tw + 14 > D - 2 ? n.p.x - 10 - (tw + 14) : n.p.x + 10;
          const ly = n.p.y - 10;
          const ph = isH ? 20 : 17;
          const la = Math.min(1, (n.p.z - 0.12) * 3) * (inAct || rel ? 1 : 0.55);
          ctx.fillStyle = `rgba(1,12,8,${0.8 * la})`;
          ctx.strokeStyle = rgba(c, (isH || inAct ? 0.9 : 0.4) * la);
          ctx.lineWidth = 1;
          rr(lx, ly - ph / 2, tw + 14, ph, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = `rgba(232,247,239,${la})`;
          ctx.textBaseline = "middle";
          ctx.fillText(n.name, lx + 7, ly + 0.5);
        }
      }

      if (hovered) {
        const tw = tip.offsetWidth;
        const th = tip.offsetHeight;
        let x = hovered.p.x + 18;
        let y = hovered.p.y + 18;
        if (x + tw > D) x = hovered.p.x - tw - 18;
        if (y + th > D) y = D - th - 4;
        tip.style.left = `${Math.max(4, x)}px`;
        tip.style.top = `${Math.max(4, y)}px`;
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div className="ax-sglobe" ref={boxRef} aria-label="Interactive globe of Auxgens security services">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="ax-sglobe-tip" ref={tipRef} role="tooltip" />
      <div className="ax-sglobe-cap" ref={capRef} aria-hidden="true" />
    </div>
  );
}
