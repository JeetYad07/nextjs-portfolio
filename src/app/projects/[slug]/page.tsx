import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/github";
import { JsonLdScript, projectJsonLd } from "@/lib/json-ld";

/**
 * Project detail page.
 *
 * - generateStaticParams prerenders every project known at build time (SSG).
 * - A repo created after the build is rendered on its first visit and then
 *   cached, like ISR's "fallback: blocking". `params` is awaited outside any
 *   <Suspense> so that first render produces a complete, cacheable page.
 * - generateMetadata gives each page its own title, description, canonical
 *   URL and Open Graph tags.
 */
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };

  const description = `${project.description}${
    project.language ? ` Built with ${project.language}.` : ""
  }`;
  return {
    title: project.name,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: project.name,
      description,
      modifiedTime: project.updatedAt,
    },
    twitter: { title: project.name, description },
  };
}

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <article className="py-12">
      <JsonLdScript data={projectJsonLd(project)} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/projects" className="hover:text-foreground">
          ← All projects
        </Link>
      </nav>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">{project.name}</h1>
      <p className="mt-3 text-lg text-muted">{project.description}</p>

      <dl className="mt-8 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-muted">Language</dt>
          <dd className="font-medium">{project.language ?? "N/A"}</dd>
        </div>
        <div>
          <dt className="text-muted">Stars</dt>
          <dd className="font-medium">{project.stars}</dd>
        </div>
        <div>
          <dt className="text-muted">Forks</dt>
          <dd className="font-medium">{project.forks}</dd>
        </div>
        <div>
          <dt className="text-muted">Last updated</dt>
          <dd className="font-medium">
            <time dateTime={project.updatedAt}>
              {dateFormat.format(new Date(project.updatedAt))}
            </time>
          </dd>
        </div>
      </dl>

      {project.topics.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
          {project.topics.map((topic) => (
            <li key={topic} className="rounded-full bg-chip px-3 py-1 text-xs">
              {topic}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={project.repoUrl}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          View code on GitHub
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:border-accent"
          >
            Live demo
          </a>
        )}
      </div>
    </article>
  );
}
