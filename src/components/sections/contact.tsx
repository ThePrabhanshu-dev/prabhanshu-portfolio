"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icon";
import { useState } from "react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-data";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!emailRe.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (values.message.trim().length < 20)
    errors.message = "Please add a little more detail (20 characters minimum).";
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  function update(key: keyof FormState, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields and try again.");
      return;
    }

    const subject = values.subject.trim();
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`;
    const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;

    setStatus("sent");
    setMessage(
      "Your email client should now be open with the message pre-filled — press send there to deliver it."
    );
    setValues(initial);
  }

  const inputBase =
    "w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-[14px] text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-cyan-400/20";

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something"
        description="Have a project, a role, or an integration that needs a dependable .NET engineer? Send a message."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Form */}
        <Reveal>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.075),rgba(255,255,255,0.02))] p-6 backdrop-blur-xl sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)]" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  placeholder="Jane Doe"
                  className={`${inputBase} ${
                    errors.name ? "border-rose-400/60" : "border-white/10"
                  }`}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1.5 text-[12px] text-rose-300">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  placeholder="you@company.com"
                  className={`${inputBase} ${
                    errors.email ? "border-rose-400/60" : "border-white/10"
                  }`}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1.5 text-[12px] text-rose-300">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="subject"
                className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(e) => update("subject", e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                placeholder="Project enquiry — ASP.NET Core API"
                className={`${inputBase} ${
                  errors.subject ? "border-rose-400/60" : "border-white/10"
                }`}
              />
              {errors.subject ? (
                <p id="subject-error" className="mt-1.5 text-[12px] text-rose-300">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                placeholder="Tell me about your project, timeline and team."
                className={`${inputBase} resize-y ${
                  errors.message ? "border-rose-400/60" : "border-white/10"
                }`}
              />
              {errors.message ? (
                <p id="message-error" className="mt-1.5 text-[12px] text-rose-300">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="group relative mt-6 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[linear-gradient(110deg,#2563eb,#7c3aed,#06b6d4)] bg-[length:200%_100%] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_40px_-14px_rgba(59,130,246,0.9)] transition hover:bg-[position:100%_0] sm:w-auto"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
              <Send size={16} className="relative z-10" />
              <span className="relative z-10">Send Message</span>
            </motion.button>

            <p className="mt-3.5 text-[12px] leading-relaxed text-muted">
              No message is stored on this site. Submitting opens your own email
              client with the message ready to send.
            </p>

            {/* Status region */}
            <div aria-live="polite" className="mt-4 empty:mt-0">
              {status !== "idle" ? (
                <div
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[13px] ${
                    status === "sent"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                      : "border-rose-400/30 bg-rose-400/10 text-rose-200"
                  }`}
                >
                  {status === "sent" ? (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  ) : (
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rose-400" />
                  )}
                  <span>{message}</span>
                </div>
              ) : null}
            </div>
          </form>
        </Reveal>

        {/* Direct channels */}
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(140deg,rgba(59,130,246,0.18),rgba(139,92,246,0.12))] p-6 backdrop-blur-xl transition hover:border-cyan-300/40"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[linear-gradient(140deg,#2563eb,#7c3aed)] text-white shadow-[0_12px_30px_-12px_rgba(59,130,246,0.9)]">
                  <Mail size={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                    Email
                  </p>
                  <p className="truncate text-[15px] font-semibold text-white">
                    {siteConfig.email}
                  </p>
                </div>
              </div>
            </a>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  label: "GitHub",
                  href: siteConfig.github,
                  icon: <GithubIcon size={18} />,
                },
                {
                  label: "LinkedIn",
                  href: siteConfig.linkedin,
                  icon: <LinkedinIcon size={18} />,
                },
                {
                  label: "WhatsApp",
                  href: siteConfig.whatsapp,
                  icon: <MessageCircle size={18} />,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-white/[0.07]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-cyan-300 transition group-hover:scale-110">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="truncate text-[14px] font-medium text-white">
                      Connect with me
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-auto rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.07] p-5 backdrop-blur-xl">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <p className="text-[13.5px] font-semibold text-emerald-200">
                  {siteConfig.availability.status}
                </p>
              </div>
              <p className="mt-1.5 text-[13px] text-slate-300">
                {siteConfig.availability.detail}. Typical reply within one
                business day.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export default Contact;
