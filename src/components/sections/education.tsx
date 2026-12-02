"use client";

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { education } from "@/lib/site-data";

export function Education() {
  return (
    <Section id="education" className="bg-[var(--paper-card)]">
      <SectionHeading
        eyebrow="Education"
        title="Academic Foundation"
        description="Computer Science engineering fundamentals that underpin everything I build."
      />

      <div className="mx-auto max-w-3xl">
        <Reveal>
          <motion.article
            whileHover={{ y: -6, rotate: -0.5 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="paper-frame relative overflow-hidden p-8 transition-shadow hover:shadow-[var(--shadow-card-lift)] sm:p-10"
          >
            <span
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--lilac)] opacity-45 blur-3xl"
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[var(--forest)] text-[var(--lime)] shadow-[var(--shadow-frame)]">
                <GraduationCap size={28} strokeWidth={1.7} />
              </span>

              <div className="min-w-0">
                <h3 className="font-display text-xl font-extrabold leading-tight text-[var(--ink)] sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-[15px] font-semibold text-[var(--lilac-deep)]">
                  {education.field}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-2">
                    <School size={15} className="text-[var(--forest-soft)]" />
                    {education.institution}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <GraduationCap size={15} className="text-[var(--forest-soft)]" />
                    {/* Editable: add the graduation year in src/lib/site-data.ts */}
                    {education.graduationYear || (
                      <span className="italic">
                        Graduation year — add in site-data.ts
                      </span>
                    )}
                  </span>
                </div>

                {education.details ? (
                  <p className="mt-5 text-[14px] leading-relaxed text-[var(--ink-dim)]">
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