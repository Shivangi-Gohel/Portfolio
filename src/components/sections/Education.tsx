"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { achievements, education } from "@/data/portfolio";
import { Container, Em, Reveal, SectionIntro } from "../ui";

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section id="education" className="overflow-hidden py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionIntro
          label="Education & milestones"
          title={[<span key="l1">Learning by</span>, <Em key="d">doing.</Em>]}
          aside={<p>Studying for my B.Tech while working in industry, and building at hackathons like HackNUThon.</p>}
        />

        <div ref={ref} className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* degree card with large CGPA */}
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-on-ink sm:p-12">
              <p className="label text-on-ink-muted">{education.period}</p>
              <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-5xl">{education.degree}</h3>
              <p className="mt-2 text-lg text-on-ink-muted">{education.school}</p>

              <div className="mt-16 flex items-end justify-between gap-6 sm:mt-24">
                <p className="label max-w-[10rem] text-on-ink-muted">Cumulative grade point average</p>
                <motion.p style={{ y }} className="font-serif text-[clamp(6rem,18vw,12rem)] italic leading-[0.8] text-accent">
                  {education.cgpa}
                </motion.p>
              </div>
            </div>
          </Reveal>

          {/* milestones */}
          <div className="lg:col-span-5">
            <p className="label mb-2 text-muted">Milestones</p>
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08} className="group border-b border-line py-8">
                <p className="label text-muted">{a.date}</p>
                <p className="mt-3 font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
                  {a.title}
                </p>
                <p className="mt-2 text-muted">{a.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
