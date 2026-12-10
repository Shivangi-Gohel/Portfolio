import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/portfolio";
import { GitHubIcon } from "@/components/icons";
import { ProjectCover } from "@/components/ProjectCover";
import { Container, Em, MaskLines, Reveal } from "@/components/ui";

// Every part of this page depends on the slug, and all pages are prebuilt by
// generateStaticParams, so let navigation wait for the page instead of
// streaming a skeleton for the whole thing.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 border-t border-line py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
      <Reveal className="lg:col-span-4">
        <p className="label flex items-center gap-3 text-muted">
          <span className="inline-block h-px w-8 bg-accent" />
          {label}
        </p>
      </Reveal>
      <div className="lg:col-span-8">{children}</div>
    </div>
  );
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const meta = [
    ["Role", project.role],
    ["Year", project.year],
    ["Type", project.kind],
    ["Stack", project.stackGroups.flatMap((g) => g.items).slice(0, 4).join(", ")],
  ];

  return (
    <main>
      {/* header */}
      <section className="pb-14 pt-28 lg:pb-20 lg:pt-36">
        <Container>
          <Reveal y={10}>
            <Link href="/#projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              All projects
            </Link>
          </Reveal>

          <p className="label mt-12 text-muted">
            {project.kind} · {project.year}
          </p>
          <h1 className="mt-5 font-display text-[clamp(3.5rem,13vw,11rem)] font-semibold leading-[0.88] tracking-[-0.05em]">
            <MaskLines animateOnMount delay={0.1} lines={[<span key="l1">{project.title}</span>]} />
          </h1>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal delay={0.3} className="lg:col-span-7">
              <p className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">{project.tagline}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    className="group inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-6 pr-3 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-white"
                  >
                    {project.liveLabel ?? "Live demo"}
                    <span className="grid size-8 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-ink">
                    <GitHubIcon className="size-4" /> Source code
                  </a>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.4} className="lg:col-span-4 lg:col-start-9">
              <dl>
                {meta.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[80px_1fr] gap-4 border-t border-line py-3 text-sm">
                    <dt className="text-muted">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* cover */}
      <Container>
        <Reveal y={40}>
          <ProjectCover project={project} priority sizes="100vw" className="aspect-[4/3] rounded-[28px] sm:aspect-[16/9]" />
        </Reveal>
      </Container>

      {/* body */}
      <section className="pb-24 pt-10 lg:pb-32 lg:pt-16">
        <Container>
          <Block label="Overview">
            <div className="space-y-6">
              {project.overview.map((p) => (
                <Reveal key={p}>
                  <p className="text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{p}</p>
                </Reveal>
              ))}
            </div>
          </Block>

          <Block label="The problem">
            <Reveal>
              <blockquote className="border-l-2 border-accent pl-6 font-serif text-3xl italic leading-snug sm:text-4xl">
                {project.problem}
              </blockquote>
            </Reveal>
          </Block>

          <Block label="How it works">
            <ol className="relative">
              {project.workflow.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.05}>
                  <li className={`relative grid gap-1 pl-10 sm:grid-cols-[200px_1fr] sm:gap-8 ${i < project.workflow.length - 1 ? "pb-9" : ""}`}>
                    {i < project.workflow.length - 1 && <span className="absolute bottom-0 left-[7px] top-6 w-px bg-line" />}
                    <span className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-accent bg-paper" />
                    <p className="font-display text-xl font-semibold tracking-tight">{step.title}</p>
                    <p className="text-muted">{step.detail}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </Block>

          <Block label="Key features">
            <div className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2">
              {project.features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 2) * 0.06} y={16} className="bg-paper">
                  <div className="h-full p-7 transition-colors duration-300 hover:bg-paper-2">
                    <span className="mb-5 block h-[3px] w-8 rounded-full bg-accent" />
                    <p className="font-display text-xl font-semibold tracking-tight">{f.title}</p>
                    <p className="mt-2 text-muted">{f.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Block>

          <Block label="Tech stack">
            {project.stackGroups.map((g) => (
              <Reveal key={g.label} className="grid gap-3 border-b border-line py-5 first:pt-0 sm:grid-cols-[160px_1fr]">
                <p className="label pt-1 text-muted">{g.label}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-full border border-line px-4 py-1.5 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </Block>

          <Block label="Challenges & learnings">
            <div className="grid gap-10 sm:grid-cols-2">
              {[
                ["Challenges", project.challenges],
                ["What I learned", project.learnings],
              ].map(([title, items]) => (
                <Reveal key={title as string}>
                  <p className="font-display text-2xl font-semibold tracking-tight">{title as string}</p>
                  <ul className="mt-5 space-y-4">
                    {(items as string[]).map((c) => (
                      <li key={c} className="flex gap-4 text-muted">
                        <span className="mt-[0.7em] h-0.5 w-3.5 shrink-0 bg-accent" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </Block>

          {project.gallery && project.gallery.length > 0 && (
            <Block label="Gallery">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((src, i) => (
                  <Reveal key={src} delay={(i % 2) * 0.06} className={i === 0 ? "sm:col-span-2" : ""}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-paper-2">
                      <Image src={src} alt={`${project.title} screenshot ${i + 1}`} fill sizes="(min-width: 640px) 66vw, 100vw" className="object-cover" />
                    </div>
                  </Reveal>
                ))}
              </div>
            </Block>
          )}
        </Container>
      </section>

      {/* next project */}
      <section className="bg-ink pb-16 pt-20 text-on-ink sm:pt-28">
        <Container>
          <Link href={`/projects/${next.slug}`} className="group grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="label text-on-ink-muted">Next project</p>
              <p className="mt-5 font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.045em] transition-transform duration-700 group-hover:translate-x-3">
                {next.title} <Em>→</Em>
              </p>
              <p className="mt-5 max-w-md text-on-ink-muted">{next.tagline}</p>
            </div>
            <div className="overflow-hidden rounded-[22px] md:col-span-5">
              <div className="transition-transform duration-700 group-hover:scale-105">
                <ProjectCover project={next} className="aspect-[4/3]" sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
            </div>
          </Link>
        </Container>
      </section>
    </main>
  );
}
