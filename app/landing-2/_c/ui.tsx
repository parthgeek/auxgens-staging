"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { PiArrowUpRightLight } from "react-icons/pi";

export const EASE = [0.32, 0.72, 0, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const rise: Variants = {
  hidden: { opacity: 0, y: 48, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: EASE_OUT },
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 48,
  as = "div",
  mount = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "p" | "span" | "li";
  mount?: boolean;
}) {
  const Tag = motion[as];
  const trigger = mount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "-8% 0px" } };
  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: { opacity: 0, y, filter: "blur(10px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 1.05, delay, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </Tag>
  );
}

export function Stagger({
  children,
  className,
  gap = 0.08,
  delay = 0,
  mount = false,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  mount?: boolean;
}) {
  const trigger = mount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "-8% 0px" } };
  return (
    <motion.div
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

/** Mask-reveal headline: each line slides up from an invisible box. */
export function Lines({
  lines,
  delay = 0,
  mount = false,
}: {
  lines: ReactNode[];
  delay?: number;
  mount?: boolean;
}) {
  const trigger = mount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "-10% 0px" } };
  return (
    <motion.span
      className="ax-lines"
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: delay } } }}
    >
      {lines.map((line, i) => (
        <span className="ax-line" key={i}>
          <motion.span
            className="ax-line-in"
            variants={{
              hidden: { y: "112%", rotate: 2 },
              show: { y: "0%", rotate: 0, transition: { duration: 1.15, ease: EASE_OUT } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span className={`ax-eyebrow ax-eyebrow-${tone}`}>
      <span className="ax-eyebrow-dot" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Button({
  href,
  children,
  variant = "lime",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "lime" | "ink" | "ghost" | "ghost-dark";
  className?: string;
}) {
  return (
    <a href={href} className={`ax-btn ax-btn-${variant} ${className}`}>
      <span className="ax-btn-label">{children}</span>
      <span className="ax-btn-chip" aria-hidden="true">
        <PiArrowUpRightLight />
      </span>
    </a>
  );
}
