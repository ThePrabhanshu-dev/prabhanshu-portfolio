"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { experiences } from "@/lib/site-data";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Professional Experience"
        title="Career Journey"
        description="Roles across quality assurance, junior .NET development and government platform delivery."
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Timeline spine */}
        <div
          aria-hidden="true"
          className="absolute left-[19px] top-2 bottom-2 w-px bg-[linear-gradient(180deg,transparent,rgba(59,130,246,0.7),rgba(139,92,246,0.7),rgba(34,211,238,0.5),transparent)] md:left-1/2 md:-translate-x-1/2"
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
                    className="absolute left-2.5 top-7 grid h-6 w-6 place-items-center rounded-full border border-blue-400/50 bg-[#0b0f1e] md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(34,211,238,0.8)]" />
                  </span>

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 240, damping: 20 }}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.075),rgba(255,255,255,0.02))] p-6 backdrop-blur-xl transition-colors hover:border-cyan-300/35"
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)]" />

                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold text-white">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-blue-400/25 bg-blue-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
                        {exp.company}
                      </span>
                    </div>

                    <div className="mb-3.5 flex flex-wrap items-center gap-4 text-[12.5px] text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase size={13} className="text-cyan-400" />
                        {/* Editable: add dates in src/lib/site-data.ts */}
                        {exp.period || (
                          <span className="italic opacity-80">Add dates in site-data.ts</span>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} className="text-purple-400" />
                        {exp.location}
                      </span>
                    </div>

                    <p className="mb-4 text-[14px] leading-relaxed text-slate-300">
                      {exp.summary}
                    </p>

                    <ul className="mb-5 space-y-2">
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted"
                        >
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-blue-400 to-cyan-300" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>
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
