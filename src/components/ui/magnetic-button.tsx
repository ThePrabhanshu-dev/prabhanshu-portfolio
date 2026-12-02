"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline" | "lilac";
  className?: string;
  icon?: ReactNode;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
};

/** Button that subtly follows the cursor. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  icon,
  target,
  rel,
  ariaLabel,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.35 });

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.2);
    y.set(relY * 0.2);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 will-change-transform";

  const variants: Record<string, string> = {
    primary:
      "bg-[var(--forest)] text-[var(--paper)] shadow-[var(--shadow-pop)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-badge)]",
    lilac:
      "bg-[var(--lilac)] text-[#141414] shadow-[var(--shadow-pop)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-badge)]",
    outline:
      "border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] hover:-translate-y-0.5 hover:border-[var(--ink)]",
    ghost: "text-[var(--ink-dim)] hover:text-[var(--ink)]",
  };

  const inner = (
    <span className="relative z-10 flex items-center gap-2.5">
      {icon}
      {children}
    </span>
  );

  const cls = `${base} ${variants[variant]} ${className}`;

  const motionProps = {
    style: { x: sx, y: sy },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    whileTap: { scale: 0.97 },
  };

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={cls}
        {...motionProps}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cls}
      {...motionProps}
    >
      {inner}
    </motion.button>
  );
}

export default MagneticButton;