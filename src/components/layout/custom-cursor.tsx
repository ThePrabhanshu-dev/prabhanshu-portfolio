"use client";

import { useEffect, useRef, useState } from "react";

type CursorVariant = "default" | "ring" | "badge" | "star";

const VARIANT_ATTR = "data-cursor";

/**
 * Custom animated cursor (desktop only). Variants are driven by the
 * `data-cursor` attribute on any element:
 *   data-cursor="ring"   -> expanding outline ring (links)
 *   data-cursor="badge"  -> labelled pill (CTAs, data-cursor-label="View")
 *   data-cursor="star"   -> playful star (photos / collage frames)
 * Falls back to the native cursor on touch devices and when the user
 * prefers reduced motion.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("custom-cursor-active");

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let targetX = ringX;
    let targetY = ringY;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      const dot = dotRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;

      const marked = t.closest(`[${VARIANT_ATTR}]`) as HTMLElement | null;
      if (marked) {
        const attr = marked.getAttribute(VARIANT_ATTR);
        const next: CursorVariant =
          attr === "ring" || attr === "badge" || attr === "star" ? attr : "default";
        setVariant(next);
        setLabel(marked.getAttribute("data-cursor-label") ?? "");
        ringRef.current?.classList.add("is-active");
        return;
      }

      const interactive = t.closest(
        'a, button, input, textarea, select, [role="button"]'
      );
      if (interactive) {
        setVariant("ring");
        setLabel("");
        ringRef.current?.classList.add("is-active");
      } else {
        setVariant("default");
        setLabel("");
        ringRef.current?.classList.remove("is-active");
      }
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Dot / badge / star layer follows the pointer exactly */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center"
      >
        {variant === "default" ? (
          <span
            className={`block h-2 w-2 rounded-full bg-[var(--ink)] transition-opacity duration-200 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : null}

        {variant === "badge" ? (
          <span
            className={`rounded-full bg-[var(--forest)] px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--paper)] shadow-[var(--shadow-badge)] transition-opacity duration-200 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          >
            {label || "View"}
          </span>
        ) : null}

        {variant === "star" ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`h-7 w-7 fill-[var(--lilac-deep)] transition-opacity duration-200 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          >
            <path d="M12 1.5l2.9 6.6 7.1.6-5.4 4.6 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 8.7l7.1-.6L12 1.5z" />
          </svg>
        ) : null}
      </div>

      {/* Trailing ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[199] h-9 w-9 rounded-full border border-[var(--ink)]/45 transition-[width,height,background-color,border-color,opacity] duration-200"
        style={{ opacity: visible ? 1 : 0 }}
      />
    </>
  );
}

export default CustomCursor;