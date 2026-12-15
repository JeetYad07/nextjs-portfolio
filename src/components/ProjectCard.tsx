import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ArrowUpRightIcon, FolderIcon, StarIcon } from "./icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_12px_40px_-12px_var(--glow-1)]">
      <div className="flex items-center justify-between text-muted">
        <span className="grid size-10 place-items-center rounded-xl bg-chip text-accent">
          <FolderIcon />
        </span>
        <ArrowUpRightIcon className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight">
        <Link
          href={`/projects/${project.slug}`}
          prefetch={true}
          className="card-link focus:outline-none group-hover:text-accent"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-5 flex flex-wrap items-center gap-2 text-xs" aria-label="Project details">
        {project.language && (
          <li className="rounded-full bg-chip px-2.5 py-1 font-medium">{project.language}</li>
        )}
        {project.stars > 0 && (
          <li className="inline-flex items-center gap-1 rounded-full bg-chip px-2.5 py-1">
            <StarIcon className="size-3" /> {project.stars}
            <span className="sr-only"> stars</span>
          </li>
        )}
        {project.liveUrl && (
          <li className="rounded-full bg-chip px-2.5 py-1">Live demo</li>
        )}
      </ul>
    </article>
  );
}
