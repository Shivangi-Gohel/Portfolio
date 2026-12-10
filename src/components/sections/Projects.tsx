"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { ProjectCover } from "../ProjectCover";
import { Container, Em, SectionIntro, ease } from "../ui";

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const [hover, setHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <Link href={`/projects/${project.slug}`} className="group block" aria-label={`${project.title} — view project details`}>
      <div
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="relative overflow-hidden rounded-[24px] md:cursor-none"
      >
        <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]">
          <ProjectCover project={project} className={wide ? "aspect-[4/3] md:aspect-[21/9] xl:aspect-[4/3]" : "aspect-[4/3]"} />
        </div>
        {project.featured && (
          <span className="label absolute bottom-5 left-5 rounded-full bg-ink px-3 py-1.5 text-[10px] text-paper">
            Hackathon project
          </span>
        )}
        {/* cursor-following label (desktop) */}
        <motion.span
          style={{ x: sx, y: sy }}
          animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.3, ease }}
          className="pointer-events-none absolute -left-14 -top-14 hidden size-28 place-items-center rounded-full bg-ink text-center text-xs font-medium text-paper md:grid"
        >
          View
          <br />
          project
        </motion.span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <p className="label text-muted">
            {project.kind} · {project.year}
          </p>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
          <p className="mt-3 max-w-xl text-muted">{project.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stackGroups
              .flatMap((g) => g.items)
              .slice(0, 5)
              .map((s) => (
                <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {s}
                </span>
              ))}
          </div>
        </div>
        <span className="hidden size-12 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:grid">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionIntro
          label="Selected work"
          title={[<span key="l1">Things I&apos;ve</span>, <Em key="b">built.</Em>]}
          aside={<p>Full-stack products with AI, payments and real-time analytics, plus a hackathon build with computer vision. Open any project for the full story.</p>}
        />

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-6">
          {projects.map((p) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className={p.featured ? "md:col-span-2 xl:col-span-1" : ""}
            >
              <ProjectCard project={p} wide={!!p.featured} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
