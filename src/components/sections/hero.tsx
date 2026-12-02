"use client";

import { motion } from "framer-motion";
import { Download, MapPin, Sparkles } from "lucide-react";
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
    transition: { duration: 0.7, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* ---------------- Copy ---------------- */}
        <div className="relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.75)]" />
            </span>
            <span className="text-[12px] font-semibold tracking-wide text-emerald-300">
              {siteConfig.availability.status}
            </span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mb-3 text-sm font-medium tracking-wide text-slate-400 sm:text-base"
          >
            Hi, I&apos;m{" "}
            <span className="font-semibold text-white">{siteConfig.name}</span>
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mb-5 flex items-center gap-2 text-lg font-medium text-slate-300 sm:text-xl"
          >
            <Sparkles size={18} className="text-cyan-300" />
            <span>
              <TypingText words={TYPING_ROLES} />
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mb-6 text-[2.6rem] font-bold leading-[1.06] sm:text-6xl lg:text-[4.2rem]"
          >
            Building Powerful{" "}
            <span className="text-gradient">Digital Experiences</span> Through Code.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mb-9 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]"
          >
            {siteConfig.longDescription}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#contact"
              icon={<Sparkles size={16} />}
            >
              Explore My Work
            </MagneticButton>

            <MagneticButton
              href={siteConfig.resumeUrl}
              variant="outline"
              icon={<Download size={16} />}
              ariaLabel="Download resume PDF"
            >
              Download Resume
            </MagneticButton>

            <MagneticButton
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              icon={<GithubIcon size={16} />}
              ariaLabel="View GitHub profile"
            >
              GitHub
            </MagneticButton>

            <MagneticButton
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              icon={<LinkedinIcon size={16} />}
              ariaLabel="View LinkedIn profile"
            >
              LinkedIn
            </MagneticButton>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={6}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-cyan-300" />
              {siteConfig.location}
            </span>
            <span className="hidden h-4 w-px bg-white/12 sm:block" />
            <span>{siteConfig.availability.detail}</span>
          </motion.div>
        </div>

        {/* ---------------- 3D Profile Panel ---------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: -18 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[420px] lg:max-w-none"
        >
          <div className="relative aspect-square">
            {/* Orbiting rings */}
            <div className="absolute inset-[6%] rounded-full border border-blue-400/20 animate-spin-slow" />
            <div className="absolute inset-[16%] rounded-full border border-purple-400/20 animate-spin-slow [animation-direction:reverse] [animation-duration:18s]" />
            <div className="absolute inset-[26%] rounded-full border border-cyan-400/25" />

            {/* Glow */}
            <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.28),transparent_65%)] blur-2xl" />

            {/* Glass avatar card */}
            <div className="absolute inset-[14%] overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.14),rgba(255,255,255,0.03))] shadow-[0_40px_90px_-30px_rgba(59,130,246,0.7)] backdrop-blur-2xl">
              <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),transparent)]" />
              <div className="relative flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="relative grid h-28 w-28 place-items-center rounded-full bg-[linear-gradient(140deg,#2563eb,#7c3aed_50%,#06b6d4)] shadow-[0_18px_50px_-16px_rgba(59,130,246,0.9)]">
                  <span className="font-display text-4xl font-bold text-white">
                    PS
                  </span>
                  <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/30" />
                </div>
                <div>
                  <p className="text-base font-semibold text-white">
                    {siteConfig.professionalName}
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">
                    {siteConfig.role}
                  </p>
                </div>
                <p className="max-w-[15rem] text-[11px] leading-relaxed text-slate-400">
                  {/* Replace this panel with a photograph by dropping an image
                      into /public and swapping the monogram block below. */}
                  Full-Stack .NET Developer building web apps, APIs and
                  enterprise integrations.
                </p>
              </div>
            </div>

            {/* Floating tech chips */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-[18%] rounded-2xl border border-white/12 bg-[#0b0f1e]/75 px-3.5 py-2 text-[11px] font-semibold text-cyan-300 backdrop-blur-xl"
            >
              ASP.NET Core
            </motion.div>
            <motion.div
              animate={{ y: [0, 13, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute bottom-[20%] right-0 rounded-2xl border border-white/12 bg-[#0b0f1e]/75 px-3.5 py-2 text-[11px] font-semibold text-purple-300 backdrop-blur-xl"
            >
              SQL Server
            </motion.div>
            <motion.div
              animate={{ y: [0, -11, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="absolute bottom-[6%] left-[14%] rounded-2xl border border-white/12 bg-[#0b0f1e]/75 px-3.5 py-2 text-[11px] font-semibold text-blue-300 backdrop-blur-xl"
            >
              REST APIs
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition hover:text-cyan-300 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="grid h-9 w-5 place-items-start rounded-full border border-white/15 p-1">
          <span className="h-1.5 w-1 rounded-full bg-cyan-300 animate-scroll-hint" />
        </span>
      </motion.a>
    </section>
  );
}

export default Hero;
