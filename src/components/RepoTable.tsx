import Link from "next/link";
import type { Project } from "@/lib/projects";

const dateFormat = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" });

/** GitHub repos as a table: the same visual language as the hero table. */
export function RepoTable({ projects, caption }: { projects: Project[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-md border border-rule bg-surface">
      <table className="data-table type-data min-w-[640px] text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className="pinned w-[26%]">
              Repository
            </th>
            <th scope="col">Description</th>
            <th scope="col" className="w-[12%]">
              Language
            </th>
            <th scope="col" className="w-[8%] text-right">
              Stars
            </th>
            <th scope="col" className="w-[12%] text-right">
              Updated
            </th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.slug}>
              <th scope="row" className="pinned font-semibold">
                <Link
                  href={`/projects/${project.slug}`}
                  prefetch={true}
                  className="text-ultramarine underline decoration-transparent hover:decoration-current"
                >
                  {project.name}
                </Link>
              </th>
              <td>{project.description}</td>
              <td className="text-graphite">{project.language ?? "None"}</td>
              <td className="text-right">{project.stars}</td>
              <td className="text-right text-graphite">
                <time dateTime={project.updatedAt}>{dateFormat.format(new Date(project.updatedAt))}</time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
