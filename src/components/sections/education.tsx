"use client";

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { education } from "@/lib/site-data";

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic Foundation"
        description="Computer Science engineering fundamentals that underpin everything I build."
      />

      <div className="mx-auto max-w-3xl">
        <Reveal>
          <motion.article
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-8 backdrop-blur-xl transition-colors hover:border-cyan-300/35 sm:p-10"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)]" />
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/20 blur-3xl"
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(140deg,#2563eb,#7c3aed_50%,#06b6d4)] shadow-[0_18px_50px_-18px_rgba(59,130,246,0.9)]">
                <GraduationCap size={28} className="text-white" strokeWidth={1.8} />
              </span>

              <div className="min-w-0">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-[15px] font-medium text-cyan-300">
                  {education.field}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-muted">
                  <span className="inline-flex items-center gap-2">
                    <School size={15} className="text-purple-400" />
                    {education.institution}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap size={15} className="text-blue-400" />
                    {/* Editable: add the graduation year in src/lib/site-data.ts */}
                    {education.graduationYear || (
                      <span className="italic opacity-80">
                        Graduation year — add in site-data.ts
                      </span>
                    )}
                  </span>
                </div>

                {education.details ? (
                  <p className="mt-5 text-[14px] leading-relaxed text-slate-300">
                    {education.details}
                  </p>
                ) : null}
              </div>
            </div>
          </motion.article>
        </Reveal>
      </div>
    </Section>
  );
}

export default Education;
