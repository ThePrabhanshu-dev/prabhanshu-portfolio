import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--lime-ink)]">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--lime-ink)] opacity-70" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  /** Word(s) inside the title rendered in the lilac accent colour */
  accent?: string;
  description?: string;
  align?: "center" | "left";
}) {
  const heading = accent ? (
    <>
      {title.split(accent)[0]}
      <span className="relative inline-block">
        <span className="relative z-10">{accent}</span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-1 z-0 h-[38%] rounded-sm bg-[var(--lilac)]"
        />
      </span>
      {title.split(accent)[1] ?? ""}
    </>
  ) : (
    title
  );

  return (
    <div
      className={[
        "mb-14 flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
      ].join(" ")}
    >
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display-lg max-w-4xl">{heading}</h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={[
              "max-w-2xl text-[15px] leading-relaxed text-[var(--ink-muted)] sm:text-base",
              align === "center" ? "mx-auto" : "",
            ].join(" ")}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export default SectionHeading;