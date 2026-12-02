import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300 backdrop-blur-md">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.7)]" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  /** Word(s) inside the title rendered with the animated gradient */
  accent?: string;
  description?: string;
  align?: "center" | "left";
}) {
  const heading = accent ? (
    <>
      {title.split(accent)[0]}
      <span className="text-gradient">{accent}</span>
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
        <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl md:text-[2.75rem]">
          {heading}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={[
              "max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base",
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
