"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { experiences } from "@/lib/site-data";

export function Experience() {
  return (
    <Section id="experience" className="bg-[var(--paper-card)]">
      <SectionHeading
        eyebrow="Professional Experience"
        title="Career Journey"
        description="Roles across quality assurance, junior .NET development and government platform delivery."
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Spine */}
        <div
          aria-hidden="true"
          className="absolute left-[19px] top-2 bottom-2 w-px bg-[var(--rule)] md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-8">
          {experiences.map((exp, i) => (
            <li key={exp.id}>
              <Reveal delay={i * 0.08}>
                <div
                  className={[
                    "relative pl-14 md:pl-0",
                    i % 2 === 0
                      ? "md:mr-[calc(50%+2.5rem)]"
                      : "md:ml-[calc(50%+2.5rem)]",
                  ].join(" ")}
                >
                  {/* Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1.5 top-6 grid h-8 w-8 place-items-center rounded-full border border-[var(--ink)] bg-[var(--paper-card)] md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--lilac-deep)]" />
                  </span>

                  <motion.article
                    whileHover={{ y: -4, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
                    transition={{ type: "spring", stiffness: 240, damping: 20 }}
                    className="paper-frame relative overflow-hidden p-6 transition-shadow hover:shadow-[var(--shadow-card-lift)]"
                  >
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-[17px] font-bold text-[var(--ink)]">
                        {exp.role}
                      </h3>
                      <span className="rounded-full bg-[var(--lilac)] px-3 py-1 text-[11px] font-semibold text-[#141414]">
                        {exp.company}
                      </span>
                    </div>

                    <div className="mb-3.5 flex flex-wrap items-center gap-4 text-[12.5px] text-[var(--ink-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase size={13} className="text-[var(--forest-soft)]" />
                        {/* Editable: add dates in src/lib/site-data.ts */}
                        {exp.period || (
                          <span className="italic">Add dates in site-data.ts</span>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} className="text-[var(--forest-soft)]" />
                        {exp.location}
                      </span>
                    </div>

                    <p className="mb-4 text-[14px] leading-relaxed text-[var(--ink-dim)]">
                      {exp.summary}
                    </p>

                    <ul className="mb-5 space-y-2">
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--ink-muted)]"
                        >
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lime)] ring-1 ring-[var(--lime-ink)]" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-lg border border-[var(--rule-soft)] bg-[var(--paper-tint)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-dim)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default Experience;