"use client";

import { ArrowUpRight, Link2 } from "lucide-react";
import { GithubIcon } from "@/components/brand-icon";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import { projects } from "@/lib/site-data";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Selected Work"
        description="Government platforms, enterprise integrations and automation systems built in the .NET ecosystem."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.07}>
            <TiltCard max={7} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.075),rgba(255,255,255,0.02))] backdrop-blur-xl transition-colors duration-300 hover:border-white/20">
                {/* Generated preview artwork */}
                <div className="relative h-44 overflow-hidden">
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(5,7,15,0.85))]" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <span className="font-display text-base font-bold text-white">
                        {project.title
                          .split(" ")
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                      </span>
                    </div>
                  </div>

                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(110deg,#2563eb,#7c3aed,#06b6d4)] px-4 py-2 text-[13px] font-semibold text-white transition hover:opacity-90"
                      >
                        View Details <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-4 py-2 text-[13px] font-semibold text-muted"
                        title="Add a live URL in src/lib/site-data.ts"
                      >
                        <Link2 size={14} />
                        Link coming soon
                      </span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code on GitHub`}
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition hover:border-cyan-300/50 hover:text-white"
                      >
                        <GithubIcon size={15} />
                      </a>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 place-items-center rounded-full border border-dashed border-white/12 text-slate-600"
                        title="Repository is not public yet"
                      >
                        <GithubIcon size={15} />
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Projects;
