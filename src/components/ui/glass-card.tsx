"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Adds the animated conic gradient ring on hover */
  glow?: boolean;
  /** Adds the top glossy sheen highlight */
  sheen?: boolean;
  /** Depth translate on hover (px) */
  lift?: number;
} & Omit<HTMLMotionProps<"div">, "children">;

export function GlassCard({
  children,
  className = "",
  glow = false,
  sheen = false,
  lift = 0,
  ...rest
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={lift ? { y: -lift } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={[
        "relative overflow-hidden rounded-3xl glass",
        sheen ? "glossy-sheen" : "",
        glow ? "glow-border" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export default GlassCard;
