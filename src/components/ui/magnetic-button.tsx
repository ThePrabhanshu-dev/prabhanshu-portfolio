"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "outline";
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
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.22);
    y.set(relY * 0.22);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 will-change-transform";

  const variants: Record<string, string> = {
    primary:
      "text-white shadow-[0_10px_40px_-12px_rgba(59,130,246,0.9)] bg-[linear-gradient(110deg,#2563eb,#7c3aed_45%,#06b6d4)] bg-[length:200%_100%] hover:bg-[position:100%_0] hover:shadow-[0_16px_50px_-12px_rgba(124,58,237,0.85)]",
    outline:
      "border border-white/15 bg-white/5 text-slate-100 backdrop-blur-md hover:border-cyan-300/50 hover:bg-white/10",
    ghost: "text-slate-300 hover:text-white",
  };

  const inner = (
    <>
      {variant === "primary" ? (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
      ) : null}
      <span className="relative z-10 flex items-center gap-2.5">
        {icon}
        {children}
      </span>
    </>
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
