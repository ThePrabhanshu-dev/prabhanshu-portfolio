"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Building2,
  Database,
  GitBranch,
  Workflow,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { siteConfig, stats } from "@/lib/site-data";

const pillars = [
  {
    icon: Building2,
    title: "Enterprise Web Systems",
    text: "Government platforms and business applications built on dependable .NET architecture.",
  },
  {
    icon: Database,
    title: "Data-Centric Design",
    text: "SQL Server schemas, stored procedures and reporting layers designed for real workloads.",
  },
  {
    icon: Workflow,
    title: "Integration & Automation",
    text: "SAP OData connectivity, REST APIs and scheduled jobs that remove manual processes.",
  },
  {
    icon: Braces,
    title: "Clean, Scalable Code",
    text: "Maintainable C# with attention to performance, security and long-term upkeep.",
  },
];

export function About() {
  return (
    <Section id="about" className="bg-[var(--paper-card)]">
      {/* Giant overlapping heading */}
      <div className="relative mb-16">
        <Reveal>
          <h2 className="display-xl">
            A little{" "}
            <span className="script-text relative z-10 ml-[0.06em] inline-block text-[1.25em] leading-[1.1] align-baseline">
              about me
            </span>
          </h2>
        </Reveal>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 right-2 hidden h-16 w-16 rotate-12 rounded-2xl bg-[var(--lime)] lg:block"
        />
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Illustration panel */}
        <Reveal className="relative">
          <div className="corner-bracket relative">
            <div className="paper-frame relative overflow-hidden p-8">
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--lilac)_0%,transparent_60%)] opacity-60"
              />

              {/* Developer illustration (CSS-only, no external asset) */}
              <div className="relative mx-auto flex max-w-sm flex-col items-center">
                <div className="relative mb-6 grid h-28 w-28 place-items-center rounded-[2rem] bg-[var(--forest)] shadow-[var(--shadow-frame)]">
                  <GitBranch size={44} className="text-[var(--lime)]" strokeWidth={1.5} />
                </div>

                <div className="w-full space-y-2.5">
                  {["C#  /  ASP.NET Core", "REST  /  OData", "SQL  /  Dapper"].map(
                    (line, i) => (
                      <motion.div
                        key={line}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
                        className="flex items-center gap-3 rounded-xl border border-[var(--rule-soft)] bg-[var(--paper-card)] px-4 py-2.5 font-mono text-[12px] text-[var(--ink-dim)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--lilac-deep)]" />
                        {line}
                      </motion.div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <p className="font-display text-[1.3rem] font-medium leading-[1.3] text-[var(--ink)] sm:text-[1.6rem]">
              {siteConfig.longDescription}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-5 text-[15px] leading-relaxed text-[var(--ink-muted)] sm:text-base">
              My work spans government website development and maintenance,
              enterprise applications, SAP integrations, reporting systems and
              automation tooling. I care about solutions that are maintainable
              long after delivery — clear structure, sensible data modelling and
              interfaces that feel effortless to use.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.07}>
                <div className="h-full rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)] p-5 transition hover:-translate-y-1 hover:border-[var(--ink)] hover:shadow-[var(--shadow-card)]">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-[var(--lilac)] text-[#141414]">
                    <p.icon size={18} strokeWidth={1.8} />
                  </span>
                  <h3 className="mb-1.5 font-display text-[15px] font-bold text-[var(--ink)]">
                    {p.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[var(--ink-muted)]">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.12 + i * 0.06}>
                <div className="corner-bracket rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)] px-4 py-5 text-center">
                  <p className="font-display text-[1.9rem] font-extrabold leading-none text-[var(--ink)] sm:text-[2.4rem]">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;