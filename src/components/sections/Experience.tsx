"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Container, Em, Reveal, SectionIntro, cn, ease } from "../ui";

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="bg-ink py-24 text-on-ink sm:py-32 lg:py-40">
      <Container>
        <SectionIntro
          inverted
          label="Experience"
          title={[<span key="l1">Where I&apos;ve</span>, <Em key="s">shipped code.</Em>]}
          aside={<p>Production work on business dashboards, a company website and a CRM backend.</p>}
        />

        <div className="border-t border-on-ink-line">
          {experience.map((job, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={job.company} delay={i * 0.08} className="border-b border-on-ink-line">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-8 text-left lg:grid-cols-12 lg:py-10"
                >
                  <span className="label order-2 col-span-1 text-on-ink-muted lg:order-none lg:col-span-3">
                    {job.period}
                    {job.current && <span className="ml-3 rounded-full bg-accent px-2 py-0.5 text-[10px] text-white">Now</span>}
                  </span>
                  <span className="order-1 col-span-1 font-display text-3xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-5xl lg:order-none lg:col-span-5">
                    {job.company}
                  </span>
                  <span className="order-3 col-span-2 text-on-ink-muted lg:order-none lg:col-span-3 lg:text-on-ink">
                    {job.role}
                  </span>
                  <span
                    className={cn(
                      "order-1 grid size-11 place-items-center justify-self-end rounded-full border border-on-ink-line transition-all duration-500 lg:order-none lg:col-span-1",
                      isOpen ? "rotate-45 border-accent bg-accent text-white" : "group-hover:border-on-ink",
                    )}
                  >
                    <Plus className="size-5" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-12 lg:grid-cols-12">
                        <div className="lg:col-span-3">
                          <p className="text-sm text-on-ink-muted">{job.location}</p>
                        </div>
                        <div className="lg:col-span-9">
                          <p className="max-w-2xl font-serif text-2xl italic leading-snug sm:text-3xl">{job.summary}</p>
                          <ul className="mt-8 grid gap-x-10 gap-y-5 lg:grid-cols-2">
                            {job.highlights.map((h) => (
                              <li key={h} className="flex gap-4 text-[15px] leading-relaxed text-on-ink/85">
                                <span className="mt-[0.6em] h-0.5 w-3.5 shrink-0 bg-accent" />
                                {h}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-8 flex flex-wrap gap-2">
                            {job.stack.map((s) => (
                              <span key={s} className="rounded-full border border-on-ink-line px-3 py-1 text-xs text-on-ink-muted">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
