import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { SocialLinks } from "@/components/SiteHeader";
import { getProjects } from "@/lib/github";
import { JsonLdScript, personJsonLd } from "@/lib/json-ld";
import { pickFeatured } from "@/lib/projects";
import { site } from "@/lib/site";

/**
 * Home: fully static. The featured projects come from the cached GitHub call,
 * so they are baked into the prerendered HTML and refreshed hourly (ISR).
 */
export default async function HomePage() {
  const featured = pickFeatured(await getProjects(), site.featuredRepos, 3);

  return (
    <>
      <JsonLdScript data={personJsonLd()} />

      <section id="about" className="pb-8 pt-16 sm:pt-24">
        <p className="text-sm font-medium text-accent">{site.role}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Hi, I&apos;m {site.name}.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{site.shortBio}</p>
        <div className="mt-6">
          <SocialLinks />
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="py-8">
        <h2 id="skills-heading" className="text-2xl font-semibold">
          Skills
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {site.skills.map((skill) => (
            <li key={skill} className="rounded-full border border-border px-3 py-1 text-sm">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" aria-labelledby="exp-heading" className="py-8">
        <h2 id="exp-heading" className="text-2xl font-semibold">
          Experience
        </h2>
        <ol className="mt-4 space-y-8">
          {site.experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="border-l-2 border-border pl-4">
              <h3 className="font-medium">
                {job.title} · {job.company}
              </h3>
              <p className="text-sm text-muted">
                {job.period} · {job.location}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="mt-3 flex flex-wrap gap-2 text-xs" aria-label={`Tech used at ${job.company}`}>
                {job.tech.map((t) => (
                  <li key={t} className="rounded-full bg-chip px-2.5 py-1">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="edu-heading" className="py-8">
        <h2 id="edu-heading" className="text-2xl font-semibold">
          Education
        </h2>
        <p className="mt-4 font-medium">{site.education.degree}</p>
        <p className="text-sm text-muted">
          {site.education.school} · {site.education.period}
        </p>
      </section>

      <section aria-labelledby="projects-heading" className="py-8">
        <div className="flex items-baseline justify-between">
          <h2 id="projects-heading" className="text-2xl font-semibold">
            Featured projects
          </h2>
          <Link href="/projects" className="text-sm text-accent hover:underline">
            All projects →
          </Link>
        </div>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
