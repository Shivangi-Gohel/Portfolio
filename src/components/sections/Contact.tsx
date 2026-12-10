"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "../icons";
import { LocalTime } from "../LocalTime";
import { Container, Em, MaskLines, Reveal, cn, ease } from "../ui";

const topics = ["Internship", "Full-time role", "Project", "Something else"] as const;

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="group/field flex flex-col">
      <label htmlFor={id} className="label text-on-ink-muted transition-colors group-focus-within/field:text-accent">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState<(typeof topics)[number]>("Internship");

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // No backend needed: opens the visitor's mail app with the message filled in.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`${topic} — from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const input =
    "w-full border-b border-on-ink-line bg-transparent pb-3 pt-2 text-lg text-on-ink outline-none transition-colors placeholder:text-on-ink-muted/50 focus:border-accent";

  const channels = [
    { label: "GitHub", value: `@${profile.githubUsername}`, href: profile.github, icon: <GitHubIcon className="size-5" /> },
    ...(profile.linkedin
      ? [{ label: "LinkedIn", value: "Connect with me", href: profile.linkedin, icon: <LinkedInIcon className="size-5" /> }]
      : []),
    { label: "Resume", value: "Download PDF", href: profile.resume, download: "Shivangi-Gohel-Resume.pdf", icon: <FileText className="size-5" strokeWidth={1.75} /> },
  ];

  return (
    <section id="contact" className="bg-ink pb-16 pt-24 text-on-ink sm:pt-32 lg:pt-40">
      <Container>
        <Reveal>
          <p className="label mb-8 flex items-center gap-3 text-on-ink-muted">
            <span className="inline-block h-px w-8 bg-accent" />
            Contact
          </p>
        </Reveal>

        {/* headline + availability */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 className="font-display text-[clamp(3rem,9.5vw,9rem)] font-semibold leading-[0.88] tracking-[-0.05em] lg:col-span-8">
            <MaskLines lines={[<span key="l1">Let&apos;s build</span>, <Em key="t">something.</Em>]} />
          </h2>

          <Reveal delay={0.15} className="lg:col-span-4">
            <div className="rounded-[24px] border border-on-ink-line p-6 sm:p-7">
              <p className="flex items-center gap-2.5 text-sm font-medium">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
                </span>
                {profile.openToWork ? "Open to opportunities" : "Not looking right now"}
              </p>
              <p className="mt-4 text-on-ink-muted">Internships and full-time roles in full-stack development.</p>
              <div className="mt-6 flex items-center justify-between border-t border-on-ink-line pt-4 text-sm">
                <span className="text-on-ink-muted">{profile.location}</span>
                <LocalTime className="font-mono text-xs tracking-wide" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* email row */}
        <Reveal delay={0.1} className="mt-16 sm:mt-20">
          <div className="group relative flex flex-col gap-4 overflow-hidden border-y border-on-ink-line py-7 sm:flex-row sm:items-center sm:justify-between sm:py-9">
            <span
              aria-hidden
              className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:hidden"
            />
            <a
              href={`mailto:${profile.email}`}
              className="relative flex min-w-0 items-center gap-4 font-display text-[clamp(1.35rem,4.4vw,3.5rem)] font-medium tracking-tight transition-colors duration-500 group-hover:text-white sm:pl-2"
            >
              <span className="label hidden shrink-0 text-on-ink-muted transition-colors duration-500 group-hover:text-white/80 md:inline">
                Email
              </span>
              <span className="break-all">{profile.email}</span>
            </a>
            <div className="relative flex shrink-0 items-center gap-3 sm:pr-2">
              <button
                onClick={copy}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 rounded-full border border-on-ink-line px-4 py-2 text-sm text-on-ink-muted transition-colors duration-500 hover:text-on-ink group-hover:border-white/40 group-hover:text-white"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span key="c" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease }} className="inline-flex items-center gap-2">
                      <Check className="size-4" /> Copied
                    </motion.span>
                  ) : (
                    <motion.span key="u" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2, ease }} className="inline-flex items-center gap-2">
                      <Copy className="size-4" /> Copy
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Write an email"
                className="grid size-12 place-items-center rounded-full bg-accent text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-accent sm:size-14"
              >
                <ArrowUpRight className="size-5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* channels + form */}
        <div className="mt-16 grid gap-16 sm:mt-20 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="label mb-4 text-on-ink-muted">Elsewhere</p>
            <ul>
              {channels.map((c) => (
                <li key={c.label} className="border-b border-on-ink-line first:border-t">
                  <a
                    href={c.href}
                    download={"download" in c ? c.download : undefined}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 py-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-on-ink-line text-on-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      {c.icon}
                    </span>
                    <span className="flex-1">
                      <span className="block text-lg font-medium text-on-ink">{c.label}</span>
                      <span className="block text-sm text-on-ink-muted">{c.value}</span>
                    </span>
                    <ArrowUpRight className="size-5 text-on-ink-muted transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <form onSubmit={onSubmit} className="rounded-[28px] bg-on-ink/[0.04] p-6 ring-1 ring-on-ink-line sm:p-10">
              <fieldset>
                <legend className="label mb-4 text-on-ink-muted">I&apos;m reaching out about</legend>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={topic === t}
                      onClick={() => setTopic(t)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                        topic === t
                          ? "border-accent bg-accent text-white"
                          : "border-on-ink-line text-on-ink-muted hover:border-on-ink hover:text-on-ink",
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <Field id="c-name" label="Name">
                  <input id="c-name" name="name" required autoComplete="name" placeholder="Your name" className={input} />
                </Field>
                <Field id="c-email" label="Email">
                  <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={input} />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="c-message" label="Message">
                    <textarea
                      id="c-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell me about the role or the project…"
                      className={`${input} resize-none`}
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-sm text-on-ink-muted">Opens your email app with this message ready to send.</p>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 self-start rounded-full bg-accent py-3 pl-7 pr-3 font-medium text-white transition-colors hover:bg-on-ink hover:text-ink sm:self-auto"
                >
                  Send message
                  <span className="grid size-9 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-4" />
                  </span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
