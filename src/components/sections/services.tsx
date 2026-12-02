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
    <Section id="services">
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
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-5 backdrop-blur-xl transition-colors duration-300 hover:border-white/20"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
                  style={{ background: service.accent }}
                />

                <span
                  className="relative mb-4 grid h-11 w-11 place-items-center rounded-xl border border-white/10 transition-transform duration-500 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(140deg, ${service.accent}33, transparent)`,
                    color: service.accent,
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </span>

                <h3 className="relative mb-2 text-[15px] font-semibold leading-snug text-white">
                  {service.title}
                </h3>
                <p className="relative flex-1 text-[13px] leading-relaxed text-muted">
                  {service.description}
                </p>

                <span
                  aria-hidden="true"
                  className="relative mt-4 h-px w-full bg-[linear-gradient(90deg,transparent,var(--accent-blue),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-70"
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
