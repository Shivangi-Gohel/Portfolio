import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";

/**
 * Project artwork. Uses `project.image` when provided; otherwise renders a
 * designed placeholder in the project's colours so cards never look empty.
 */
export function ProjectCover({
  project,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const { bg, fg } = project.cover;

  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden", className)} style={{ background: bg }}>
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={cn("@container relative overflow-hidden", className)} style={{ background: bg, color: fg }} aria-hidden>
      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `linear-gradient(${fg} 1px, transparent 1px), linear-gradient(90deg, ${fg} 1px, transparent 1px)`,
          backgroundSize: "8cqw 8cqw",
        }}
      />
      {/* abstract app window */}
      <div
        className="absolute -bottom-[3cqw] right-[6%] w-[58%] rounded-[2cqw] p-[2.2cqw] shadow-[0_2cqw_5cqw_-2cqw_rgba(0,0,0,0.25)] transition-transform duration-700 ease-out group-hover:-translate-y-[1.5cqw]"
        style={{ background: "#fbfaf7" }}
      >
        <div className="flex gap-[0.9cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-[1.4cqw] rounded-full" style={{ background: fg, opacity: 0.25 }} />
          ))}
        </div>
        <div className="mt-[2.4cqw] grid grid-cols-3 gap-[1.4cqw]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[7cqw] rounded-[1cqw]" style={{ background: bg, opacity: 0.9 - i * 0.2 }} />
          ))}
        </div>
        <div className="mt-[1.6cqw] flex h-[12cqw] items-end gap-[1cqw] rounded-[1cqw] p-[1.4cqw]" style={{ background: `${bg}66` }}>
          {[38, 62, 48, 80, 56, 92, 70].map((h, i) => (
            <span key={i} className="flex-1 rounded-t-[0.5cqw]" style={{ height: `${h}%`, background: fg, opacity: 0.75 }} />
          ))}
        </div>
      </div>
      {/* title */}
      <span className="absolute left-[6%] top-[7%] font-display text-[10.5cqw] font-semibold leading-none tracking-[-0.05em]">
        {project.title}
      </span>
      <span className="label absolute left-[6.4%] top-[calc(7%+13cqw)] text-[max(10px,1.5cqw)]" style={{ color: fg }}>
        {project.kind} · {project.year}
      </span>
    </div>
  );
}
