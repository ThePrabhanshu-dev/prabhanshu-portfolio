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
import { SectionHeading } from "@/components/ui/section-heading";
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
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="The Developer Behind the Code"
        description="A full-stack .NET engineer focused on turning complex business requirements into dependable, well-designed software."
      />

      <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Illustration panel */}
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-8 backdrop-blur-xl">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),transparent)]" />

            {/* Developer illustration (CSS-only, no external asset) */}
            <div className="relative mx-auto flex max-w-sm flex-col items-center">
              <div className="relative mb-6 grid h-32 w-32 place-items-center rounded-[2rem] bg-[linear-gradient(140deg,#2563eb,#7c3aed_50%,#06b6d4)] shadow-[0_24px_70px_-24px_rgba(59,130,246,0.9)]">
                <GitBranch size={46} className="text-white/90" strokeWidth={1.5} />
                <span className="absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/25" />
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
                      className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.04] px-4 py-2.5 font-mono text-[12px] text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      {line}
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <p className="text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {siteConfig.longDescription}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
              My work spans government website development and maintenance,
              enterprise applications, SAP integrations, reporting systems and
              automation tooling. I care about solutions that are maintainable
              long after delivery — clear structure, sensible data modelling and
              interfaces that feel effortless to use.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.07}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.035] p-5 transition-colors hover:border-cyan-300/35 hover:bg-white/[0.06]">
                  <p.icon size={20} className="mb-3 text-cyan-300" strokeWidth={1.7} />
                  <h3 className="mb-1.5 text-[15px] font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.12 + i * 0.06}>
                <div className="rounded-2xl border border-white/8 bg-white/[0.035] px-4 py-5 text-center">
                  <p className="text-2xl font-bold text-gradient sm:text-3xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">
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
