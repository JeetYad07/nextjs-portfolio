import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition hover:border-accent">
      <h3 className="text-lg font-semibold">
        <Link
          href={`/projects/${project.slug}`}
          prefetch={true}
          className="after:absolute focus:outline-none group-hover:text-accent"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2 text-xs" aria-label="Project details">
        {project.language && (
          <li className="rounded-full bg-chip px-2.5 py-1">{project.language}</li>
        )}
        {project.stars > 0 && (
          <li className="rounded-full bg-chip px-2.5 py-1">
            <span aria-hidden="true">★</span> {project.stars}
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
