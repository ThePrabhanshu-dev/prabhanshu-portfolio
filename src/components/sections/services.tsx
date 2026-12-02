"use client";

import { motion } from "framer-motion";
import {
  Bug,
  Code2,
  Database,
  Globe,
  Layers,
  Plug,
  Server,
  Wrench,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/site-data";

const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  server: Server,
  code: Code2,
  api: Plug,
  database: Database,
  layers: Layers,
  plug: Plug,
  wrench: Wrench,
  workflow: Workflow,
  bug: Bug,
};

export function Services() {
  return (
    <Section id="services" className="bg-[var(--paper-card)]">
      <SectionHeading
        eyebrow="Services"
        title="How I Can Help"
        description="End-to-end .NET delivery — from first design conversation through deployment and long-term maintenance."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] ?? Code2;
          return (
            <Reveal key={service.id} delay={(i % 5) * 0.06}>
              <motion.article
                whileHover={{ y: -6, rotate: (i % 2 === 0 ? -1 : 1) * 0.6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)] p-5 transition-colors duration-300 hover:border-[var(--ink)] hover:bg-[var(--paper-card)] hover:shadow-[var(--shadow-card)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: service.accent }}
                />

                <span
                  className="relative mb-4 grid h-11 w-11 place-items-center rounded-xl border border-[var(--rule-soft)] bg-[var(--paper-card)] transition-transform duration-500 group-hover:scale-110"
                  style={{ color: service.accent }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </span>

                <h3 className="relative mb-2 font-display text-[14.5px] font-bold leading-snug text-[var(--ink)]">
                  {service.title}
                </h3>
                <p className="relative flex-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  {service.description}
                </p>

                <span
                  aria-hidden="true"
                  className="relative mt-4 h-1 w-8 rounded-full bg-[var(--lilac)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default Services;