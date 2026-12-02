"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/tech-icon";
import { skillGroups } from "@/lib/site-data";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills & Technologies"
        title="The Stack I Build With"
        description="A practical toolkit spanning front-end craft, back-end engineering, data management and enterprise integration."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 0.06}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-6 backdrop-blur-xl transition-colors hover:border-white/20"
            >
              {/* Accent glow */}
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                style={{ background: group.accent }}
              />
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)]" />

              <div className="relative mb-5 flex items-center gap-3">
                <span
                  className="h-8 w-1 rounded-full"
                  style={{ background: group.accent }}
                />
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <span className="ml-auto rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                  {group.skills.length}
                </span>
              </div>

              <ul className="relative grid grid-cols-2 gap-2.5">
                {group.skills.map((skill, si) => (
                  <motion.li
                    key={skill.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: 0.05 * si, duration: 0.45 }}
                    className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.045] px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.09]"
                  >
                    <TechIcon
                      name={skill.icon}
                      color={skill.color}
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="text-[12.5px] font-medium leading-tight text-slate-200">
                      {skill.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Skills;
