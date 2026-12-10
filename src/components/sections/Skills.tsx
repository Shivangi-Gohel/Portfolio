"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skillGroups, skillUsage, techCount } from "@/data/portfolio";
import { Container, Em, MaskLines, Reveal, cn, ease } from "../ui";
import { SkillIcon } from "../SkillIcon";

export function Skills() {
  const [active, setActive] = useState<string | null>(null);
  const usage = active ? skillUsage(active) : [];

  return (
    <section id="skills" className="bg-paper-2 py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          {/* intro + live readout */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="label mb-6 flex items-center gap-3 text-muted">
                  <span className="inline-block h-px w-8 bg-accent" />
                  Skills
                </p>
              </Reveal>
              <h2 className="font-display text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
                <MaskLines lines={[<span key="l1">The</span>, <Em key="t">toolkit.</Em>]} />
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-muted">
                  {techCount}+ languages, frameworks and tools I use to take an idea from schema to shipped UI.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-10 min-h-[132px] rounded-[20px] border border-line bg-paper p-6">
                  <AnimatePresence mode="wait">
                    {active ? (
                      <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease }}>
                        <p className="flex items-center gap-3 font-display text-2xl font-semibold tracking-tight">
                          <SkillIcon skill={active} active className="size-6" />
                          {active}
                        </p>
                        <p className="mt-2 text-sm text-muted">
                          {usage.length ? (
                            <>
                              Used in <span className="text-ink">{usage.join(", ")}</span>
                            </>
                          ) : (
                            "Part of my wider toolkit: coursework, practice and side projects."
                          )}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-muted">
                        <span className="label text-ink">Tip</span>
                        <br />
                        Hover or tap any skill to see where I&apos;ve used it.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>
          </div>

          {/* skill rows */}
          <div className="lg:col-span-8">
            {skillGroups.map((g, gi) => (
              <Reveal key={g.title} delay={gi * 0.04} className="grid gap-4 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[150px_1fr] sm:gap-8 lg:first:pt-2">
                <p className="label pt-2 text-muted">{g.title}</p>
                <div className="flex flex-wrap gap-x-1 gap-y-1">
                  {g.items.map((s) => (
                    <button
                      key={s}
                      onMouseEnter={() => setActive(s)}
                      onFocus={() => setActive(s)}
                      onClick={() => setActive(s)}
                      className={cn(
                        "group inline-flex items-center gap-[0.38em] rounded-full py-1.5 pl-3 pr-4 font-display text-2xl font-medium tracking-tight transition-[color,background-color,opacity] duration-300 sm:text-[1.7rem]",
                        active === s ? "bg-ink text-paper" : "hover:bg-paper",
                        active && active !== s && skillUsage(active).length > 0 && !skillUsage(s).some((u) => skillUsage(active).includes(u)) && "opacity-40",
                      )}
                    >
                      <SkillIcon skill={s} active={active === s} className="size-[0.78em]" />
                      {s}
                    </button>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
