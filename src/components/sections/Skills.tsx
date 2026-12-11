"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skillSections, skillUsage, techCount } from "@/data/portfolio";
import { Container, Em, MaskLines, Reveal, cn, ease } from "../ui";
import { SkillIcon, skillColor } from "../SkillIcon";

export function Skills() {
  const [active, setActive] = useState<string | null>(null);
  const usage = active ? skillUsage(active) : [];

  // When the active skill has a known history, fade cards that share none of it.
  const dimmed = (s: string) =>
    !!active && active !== s && usage.length > 0 && !skillUsage(s).some((u) => usage.includes(u));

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
                <div className="mt-10 hidden min-h-[132px] rounded-[20px] border border-line bg-paper p-6 lg:block">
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
                            "Part of my wider toolkit."
                          )}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-muted">
                        <span className="label text-ink">Tip</span>
                        <br />
                        Hover any card to see where I&apos;ve used it.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            </div>
          </div>

          {/* card grids */}
          <div className="space-y-14 lg:col-span-8 lg:pt-2" onMouseLeave={() => setActive(null)}>
            {skillSections.map((g) => (
              <div key={g.title}>
                <Reveal className="mb-5 flex items-center gap-4">
                  <h3 className="label text-ink">{g.title}</h3>
                  <span className="h-px flex-1 bg-line" />
                  <span className="label tabular-nums text-muted">{String(g.items.length).padStart(2, "0")}</span>
                </Reveal>

                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                  {g.items.map((s, i) => (
                    <motion.li
                      key={s}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.6, ease, delay: (i % 12) * 0.03 }}
                    >
                      <SkillCard
                        skill={s}
                        active={active === s}
                        dimmed={dimmed(s)}
                        onActivate={() => setActive(s)}
                      />
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function SkillCard({ skill, active, dimmed, onActivate }: { skill: string; active: boolean; dimmed: boolean; onActivate: () => void }) {
  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      aria-pressed={active}
      style={{ "--brand": skillColor(skill) } as CSSProperties}
      className={cn(
        "group relative flex w-full items-center gap-2.5 overflow-hidden rounded-[12px] border bg-paper py-2 pl-2 pr-3 text-left outline-none",
        "transition-[transform,border-color,box-shadow,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-0.5 focus-visible:-translate-y-0.5",
        "hover:border-[color-mix(in_srgb,var(--brand)_45%,var(--line))] hover:shadow-[0_10px_24px_-16px_var(--brand)]",
        "focus-visible:border-[color-mix(in_srgb,var(--brand)_45%,var(--line))] focus-visible:shadow-[0_10px_24px_-16px_var(--brand)]",
        active
          ? "-translate-y-0.5 border-[color-mix(in_srgb,var(--brand)_45%,var(--line))] shadow-[0_10px_24px_-16px_var(--brand)]"
          : "border-line",
        dimmed && "opacity-45",
      )}
    >
      {/* soft brand glow from the logo side */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100",
          active && "opacity-100",
        )}
        style={{ background: "radial-gradient(60% 140% at 0% 50%, color-mix(in srgb, var(--brand) 12%, transparent), transparent 75%)" }}
      />

      {/* logo chip: every logo sits in the same square, so marks read at one size */}
      <span
        className={cn(
          "relative grid size-8 shrink-0 place-items-center rounded-[9px] bg-[color-mix(in_srgb,var(--brand)_9%,var(--paper-2))] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:scale-[1.08] group-hover:bg-[color-mix(in_srgb,var(--brand)_16%,var(--paper))]",
          active && "scale-[1.08] bg-[color-mix(in_srgb,var(--brand)_16%,var(--paper))]",
        )}
      >
        <SkillIcon skill={skill} active className="size-[18px]" />
      </span>

      <span className="relative min-w-0 truncate text-[13px] font-medium tracking-tight text-ink sm:text-sm">
        {skill}
      </span>
    </button>
  );
}
