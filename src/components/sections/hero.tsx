"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icon";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { TypingText } from "@/components/ui/typing-text";
import { siteConfig } from "@/lib/site-data";

const TYPING_ROLES = [...siteConfig.roles];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.12 * i, ease: [0.22, 0.9, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="paper-grain relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 sm:pt-36"
    >
      {/* Soft editorial washes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-[26rem] w-[26rem] rounded-full bg-[var(--lilac)] opacity-45 blur-[90px]" />
        <div className="absolute -right-24 top-1/3 h-[22rem] w-[22rem] rounded-full bg-[var(--lime)] opacity-45 blur-[90px]" />
        <div className="absolute bottom-0 left-1/3 h-[18rem] w-[18rem] rounded-full bg-[var(--forest)] opacity-[0.06] blur-[80px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        {/* ---------------- Copy ---------------- */}
        <div className="relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--rule)] bg-[var(--paper-card)] px-4 py-2"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2e9e5b] opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2e9e5b]" />
            </span>
            <span className="text-[12px] font-semibold tracking-wide text-[var(--ink)]">
              {siteConfig.availability.status}
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mb-2 script-text text-[2rem] leading-none sm:text-[2.6rem]"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="display-xl mb-6"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mb-6 flex items-center gap-2.5 text-[15px] font-medium text-[var(--ink-dim)] sm:text-lg"
          >
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--lilac-deep)]" />
            <span>
              <TypingText words={TYPING_ROLES} />
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mb-6 max-w-xl font-display text-[1.35rem] font-medium leading-[1.25] text-[var(--ink)] sm:text-[1.75rem]"
          >
            Building powerful digital experiences{" "}
            <span className="relative inline-block">
              <span className="relative z-10">through code.</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 z-0 h-[38%] rounded-sm bg-[var(--lilac)]"
              />
            </span>
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mb-9 max-w-xl text-[15px] leading-relaxed text-[var(--ink-muted)] sm:text-[16px]"
          >
            {siteConfig.longDescription}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={6}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#contact"
              variant="lilac"
              icon={<span aria-hidden="true">✦</span>}
            >
              Let&apos;s chat
            </MagneticButton>

            <MagneticButton
              href="#projects"
              variant="primary"
              icon={<ArrowDown size={16} />}
            >
              Explore my work
            </MagneticButton>

            <MagneticButton
              href={siteConfig.resumeUrl}
              variant="outline"
              icon={<Download size={16} />}
              ariaLabel="Download resume PDF"
            >
              Resume
            </MagneticButton>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-[var(--ink)]"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-[var(--rule)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-[var(--ink)]"
            >
              <LinkedinIcon size={17} />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={7}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-[var(--ink-muted)]"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-[var(--forest-soft)]" />
              {siteConfig.location}
            </span>
            <span className="hidden h-4 w-px bg-[var(--rule)] sm:block" />
            <span>{siteConfig.availability.detail}</span>
          </motion.div>
        </div>

        {/* ---------------- Collage ---------------- */}
        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 0.9, 0.3, 1] }}
            className="relative aspect-[4/4.4]"
          >
            {/* Portrait frame */}
            <motion.figure
              data-cursor="star"
              animate={{ y: [0, -12, 0], rotate: [-3, -1.5, -3] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="paper-frame absolute left-[4%] top-[2%] z-20 w-[54%] overflow-hidden"
            >
              <div className="relative aspect-[4/4.6] bg-[var(--paper-tint)]">
                <div className="absolute inset-0 grid-bg opacity-60" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,var(--lilac)_0%,transparent_62%)] opacity-80"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center">
                  <span className="font-display text-[3.4rem] font-extrabold leading-none tracking-tight text-[var(--forest)]">
                    PS
                  </span>
                  <span className="script-text text-xl leading-tight">
                    Prabhu
                  </span>
                  <span className="mt-1 rounded-full bg-[var(--forest)] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--paper)]">
                    .NET Developer
                  </span>
                </div>
                {/* tape */}
                <span className="absolute -left-3 top-4 h-6 w-16 -rotate-[18deg] bg-[var(--lime)]/80" />
              </div>
              <figcaption className="border-t border-[var(--rule-soft)] bg-[var(--paper-frame)] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                Developer · India
              </figcaption>
            </motion.figure>

            {/* Code frame */}
            <motion.figure
              data-cursor="star"
              animate={{ y: [0, 10, 0], rotate: [2.5, 4, 2.5] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="paper-frame absolute right-[1%] top-[16%] z-10 w-[52%] overflow-hidden"
            >
              <div className="flex items-center gap-1.5 border-b border-[var(--rule-soft)] bg-[var(--paper-tint)] px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[9px] text-[var(--ink-muted)]">
                  Program.cs
                </span>
              </div>
              <pre className="overflow-hidden bg-[var(--paper-frame)] px-4 py-3 font-mono text-[10px] leading-[1.7] text-[var(--ink-dim)]">
                <code>
                  <span className="text-[var(--lilac-deep)]">public</span>{" "}
                  <span className="text-[var(--forest-soft)]">IActionResult</span>{" "}
                  <span className="text-[var(--lilac-deep)]">Build</span>()
                  {"\n"}{"{"}
                  {"\n"}  <span className="text-[var(--ink-muted)]">{"// enterprise ready"}</span>
                  {"\n"}  <span className="text-[var(--lilac-deep)]">return</span>{" "}
                  <span className="text-[var(--forest-soft)]">Ok</span>(data);
                  {"\n"}{"}"}
                </code>
              </pre>
            </motion.figure>

            {/* Stats frame */}
            <motion.figure
              data-cursor="star"
              animate={{ y: [0, -9, 0], rotate: [-2, -3.5, -2] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="paper-frame absolute bottom-[10%] left-[8%] z-30 w-[46%] overflow-hidden"
            >
              <div className="bg-[var(--forest)] px-5 py-4 text-[var(--paper)]">
                <p className="font-display text-[2rem] font-extrabold leading-none">
                  3<span className="text-[var(--lilac)]">+</span>
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] opacity-70">
                  Years building
                </p>
              </div>
            </motion.figure>

            {/* Stack frame */}
            <motion.figure
              data-cursor="star"
              animate={{ y: [0, 11, 0], rotate: [3, 1.5, 3] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
              className="paper-frame absolute bottom-0 right-[6%] z-20 w-[44%] overflow-hidden"
            >
              <div className="bg-[var(--lime)] px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--lime-ink)]">
                  Stack
                </p>
                <p className="mt-1 font-display text-[13px] font-bold leading-snug text-[var(--lime-ink)]">
                  C# · ASP.NET Core
                  <br />
                  SQL Server · REST
                </p>
              </div>
            </motion.figure>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--ink-muted)] transition hover:text-[var(--ink)] md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="grid h-9 w-5 place-items-start rounded-full border border-[var(--rule)] p-1">
          <span className="h-1.5 w-1 animate-scroll-hint rounded-full bg-[var(--ink)]" />
        </span>
      </motion.a>
    </section>
  );
}

export default Hero;