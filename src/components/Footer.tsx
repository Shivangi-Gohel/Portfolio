import Link from "next/link";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-ink text-on-ink">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 border-t border-on-ink-line py-8 text-sm text-on-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {profile.name}</p>
          <div className="flex gap-5 sm:justify-end">
            <a href={profile.github} target="_blank" className="link-u hover:text-on-ink">GitHub</a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" className="link-u hover:text-on-ink">LinkedIn</a>
            )}
            <Link href="/#home" className="link-u hover:text-on-ink">Back to top ↑</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
