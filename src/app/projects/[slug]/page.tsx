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
    <article className="pt-16 sm:pt-20">
      <JsonLdScript data={projectJsonLd(project)} />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/projects" className="hover:text-foreground">
          ← All projects
        </Link>
      </nav>

      <h1 className="text-gradient mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{project.name}</h1>
      <p className="mt-3 text-lg text-muted">{project.description}</p>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border text-sm sm:grid-cols-4">
        <div className="bg-card p-5">
          <dt className="text-muted">Language</dt>
          <dd className="mt-1 text-lg font-semibold">{project.language ?? "N/A"}</dd>
        </div>
        <div className="bg-card p-5">
          <dt className="text-muted">Stars</dt>
          <dd className="mt-1 text-lg font-semibold">{project.stars}</dd>
        </div>
        <div className="bg-card p-5">
          <dt className="text-muted">Forks</dt>
          <dd className="mt-1 text-lg font-semibold">{project.forks}</dd>
        </div>
        <div className="bg-card p-5">
          <dt className="text-muted">Last updated</dt>
          <dd className="mt-1 text-lg font-semibold">
            <time dateTime={project.updatedAt}>
              {dateFormat.format(new Date(project.updatedAt))}
            </time>
          </dd>
        </div>
      </dl>

      {project.topics.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
          {project.topics.map((topic) => (
            <li key={topic} className="rounded-full border border-border bg-chip px-3 py-1 text-xs font-medium">
              {topic}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={project.repoUrl}
          className="bg-gradient-accent rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
        >
          View code on GitHub
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent"
          >
            Live demo
          </a>
        )}
      </div>
    </article>
  );
}
