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

  const facts = [
    { label: "Language", value: project.language ?? "None" },
    { label: "Stars", value: String(project.stars) },
    { label: "Forks", value: String(project.forks) },
    {
      label: "Last updated",
      value: (
        <time dateTime={project.updatedAt}>{dateFormat.format(new Date(project.updatedAt))}</time>
      ),
    },
    ...(project.topics.length > 0 ? [{ label: "Topics", value: project.topics.join(", ") }] : []),
  ];

  return (
    <article className="max-w-[68ch] pt-14 sm:pt-20">
      <JsonLdScript data={projectJsonLd(project)} />

      <nav aria-label="Breadcrumb">
        <Link href="/projects" className="text-graphite underline hover:text-ink">
          All repositories
        </Link>
      </nav>

      <h1 className="type-display mt-6 text-[clamp(2.5rem,7vw,4.5rem)]">{project.name}</h1>
      <p className="mt-6 text-xl leading-relaxed">{project.description}</p>

      <dl className="type-data mt-10 grid grid-cols-[9rem_1fr] border-t border-rule text-[15px]">
        {facts.map((fact) => (
          <div key={fact.label} className="contents">
            <dt className="border-b border-rule py-3 text-graphite">{fact.label}</dt>
            <dd className="border-b border-rule py-3">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg">
        <li>
          <a href={project.repoUrl} className="font-medium text-ultramarine underline hover:text-ink">
            View the code on GitHub
          </a>
        </li>
        {project.liveUrl && (
          <li>
            <a href={project.liveUrl} className="font-medium text-ultramarine underline hover:text-ink">
              Open the live demo
            </a>
          </li>
        )}
      </ul>
    </article>
  );
}
