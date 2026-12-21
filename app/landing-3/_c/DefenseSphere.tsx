"use client";

import { useEffect, useRef } from "react";

/**
 * "Defense sphere": a rotating point-cloud core wrapped in a shield shell.
 * Threat particles stream in from deep space and are neutralised on contact
 * with the shell. Pure Canvas 2D — no WebGL dependency.
 */

type Threat = {
  dx: number;
  dy: number;
  dz: number;
  dist: number;
  speed: number;
  hit: number; // -1 while incoming, otherwise seconds since impact
};

const TAU = Math.PI * 2;

export default function DefenseSphere({
  density = 1100,
  threatRate = 1.4,
  className = "",
}: {
  density?: number;
  threatRate?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // fibonacci sphere
    const pts: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < density; i++) {
      const y = 1 - (i / (density - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push(Math.cos(t) * r, y, Math.sin(t) * r);
    }

    const SHELL = 1.34;
    const threats: Threat[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let spawnAcc = 0;
    let rot = 0.6;
    let tiltX = -0.28;
    let tiltTarget = -0.28;
    let yawOffset = 0;
    let yawTarget = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = () => {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * TAU;
      const s = Math.sqrt(1 - u * u);
      threats.push({
        dx: Math.cos(th) * s,
        dy: u * 0.75,
        dz: Math.sin(th) * s,
        dist: 3.6 + Math.random() * 1.2,
        speed: 0.9 + Math.random() * 0.7,
        hit: -1,
      });
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!reduce) {
        rot += dt * 0.12;
        spawnAcc += dt * threatRate;
        while (spawnAcc > 1) {
          spawn();
          spawnAcc -= 1;
        }
      }
      tiltX += (tiltTarget - tiltX) * 0.04;
      yawOffset += (yawTarget - yawOffset) * 0.04;

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const S = Math.min(w, h) * 0.245;
      const CAM = 4.2;

      const yaw = rot + yawOffset;
      const cy_ = Math.cos(yaw);
      const sy_ = Math.sin(yaw);
      const cx_ = Math.cos(tiltX);
      const sx_ = Math.sin(tiltX);

      const project = (x: number, y: number, z: number) => {
        // yaw (Y axis)
        const x1 = x * cy_ + z * sy_;
        const z1 = -x * sy_ + z * cy_;
        // tilt (X axis)
        const y2 = y * cx_ - z1 * sx_;
        const z2 = y * sx_ + z1 * cx_;
        const f = CAM / (CAM - z2);
        return { sx: cx + x1 * f * S, sy: cy - y2 * f * S, z: z2, f };
      };

      // ambient glow

      // shield shell
      const shellPx = S * SHELL * (CAM / CAM);
      ctx.beginPath();
      ctx.arc(cx, cy, shellPx * 1.03, 0, TAU);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // orbit rings with packets
      const orbits = [
        { r: 1.62, tilt: 1.15, spin: 0.35, phase: 0 },
        { r: 1.88, tilt: -0.55, spin: -0.22, phase: 2 },
      ];
      for (const o of orbits) {
        const ct = Math.cos(o.tilt);
        const st = Math.sin(o.tilt);
        ctx.lineWidth = 1;
        let prev: ReturnType<typeof project> | null = null;
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * TAU;
          const x = Math.cos(a) * o.r;
          const zz = Math.sin(a) * o.r;
          const p = project(x, -zz * st, zz * ct);
          if (prev) {
            const alpha = 0.05 + ((p.z + 2) / 4) * 0.16;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
            ctx.beginPath();
            ctx.moveTo(prev.sx, prev.sy);
            ctx.lineTo(p.sx, p.sy);
            ctx.stroke();
          }
          prev = p;
        }
        for (let k = 0; k < 3; k++) {
          const a = now / 1000 * o.spin + o.phase + (k * TAU) / 3;
          const x = Math.cos(a) * o.r;
          const zz = Math.sin(a) * o.r;
          const p = project(x, -zz * st, zz * ct);
          const alpha = 0.35 + ((p.z + 2) / 4) * 0.65;
          ctx.fillStyle = `rgba(141, 208, 99, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.2 * p.f, 0, TAU);
          ctx.fill();
        }
      }

      // core point cloud
      for (let i = 0; i < pts.length; i += 3) {
        const p = project(pts[i], pts[i + 1], pts[i + 2]);
        const depth = (p.z + 1) / 2; // 0 back .. 1 front
        const size = (0.6 + depth * 1.3) * p.f;
        const alpha = 0.08 + depth * depth * 0.85;
        // latitude banding gives the core a "scanned" texture
        const band = Math.abs(Math.sin(pts[i + 1] * 9 + now / 900)) > 0.93;
        ctx.fillStyle = band
          ? `rgba(143, 196, 111, ${Math.min(1, alpha + 0.2)})`
          : `rgba(236, 235, 230, ${alpha * 0.9})`;
        ctx.fillRect(p.sx - size / 2, p.sy - size / 2, size, size);
      }

      // threats
      for (let i = threats.length - 1; i >= 0; i--) {
        const t = threats[i];
        if (t.hit < 0) {
          t.dist -= t.speed * dt;
          if (t.dist <= SHELL) {
            t.dist = SHELL;
            t.hit = 0;
          }
          const tail = Math.min(t.dist + 0.55, 5);
          const a = project(t.dx * t.dist, t.dy * t.dist, t.dz * t.dist);
          const b = project(t.dx * tail, t.dy * tail, t.dz * tail);
          const grad = ctx.createLinearGradient(b.sx, b.sy, a.sx, a.sy);
          grad.addColorStop(0, "rgba(229, 84, 75, 0)");
          grad.addColorStop(1, "rgba(229, 84, 75, 0.85)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(b.sx, b.sy);
          ctx.lineTo(a.sx, a.sy);
          ctx.stroke();
          ctx.fillStyle = "rgba(240, 110, 100, 1)";
          ctx.beginPath();
          ctx.arc(a.sx, a.sy, 1.8, 0, TAU);
          ctx.fill();
        } else {
          t.hit += dt;
          const k = t.hit / 1.3;
          if (k >= 1) {
            threats.splice(i, 1);
            continue;
          }
          const p = project(t.dx * SHELL, t.dy * SHELL, t.dz * SHELL);
          const ease = 1 - Math.pow(1 - k, 3);
          // flash
          if (k < 0.25) {
            ctx.fillStyle = `rgba(255, 255, 255, ${(1 - k / 0.25) * 0.8})`;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, 3 + k * 14, 0, TAU);
            ctx.fill();
          }
          // ripple: neutralised (lime)
          ctx.strokeStyle = `rgba(143, 196, 111, ${(1 - ease) * 0.8})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(p.sx, p.sy, 4 + ease * 30, (4 + ease * 30) * 0.55, Math.atan2(p.sy - cy, p.sx - cx) + Math.PI / 2, 0, TAU);
          ctx.stroke();
        }
      }

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const onPointer = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      yawTarget = nx * 0.8;
      tiltTarget = -0.28 + ny * 0.5;
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) frame(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);

    resize();
    for (let i = 0; i < 4; i++) spawn();
    raf = requestAnimationFrame(frame);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [density, threatRate]);

  return <canvas ref={ref} className={`ax-sphere ${className}`} aria-hidden="true" />;
}
