import Link from "next/link";
import type { ReactNode } from "react";
import { BuiltTable } from "@/components/BuiltTable";
import { RepoTable } from "@/components/RepoTable";
import { ContactLinks } from "@/components/SiteHeader";
import { getProjects } from "@/lib/github";
import { JsonLdScript, personJsonLd } from "@/lib/json-ld";
import { pickFeatured } from "@/lib/projects";
import { site } from "@/lib/site";

/**
 * Home: fully static. The repo list comes from the cached GitHub call, so it
 * is baked into the prerendered HTML and refreshed hourly (ISR). The hero
 * table is a client component, but its rows are static and server-rendered.
 */
export default async function HomePage() {
  const featured = pickFeatured(await getProjects(), site.featuredRepos, 3);
  const [first, ...rest] = site.name.split(" ");
  const current = site.experience[0];

  return (
    <>
      <JsonLdScript data={personJsonLd()} />

      <section className="pt-14 sm:pt-24">
        <h1 className="type-display text-[clamp(3.25rem,12vw,8.75rem)]">
          <span className="block">{first}</span>
          <span className="block">{rest.join(" ")}</span>
        </h1>
        <p className="mt-8 max-w-[26ch] text-2xl font-medium leading-snug sm:text-[2rem]">
          {site.headline}
        </p>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-graphite">
          {current.title} at {current.company} in {site.location.split(",")[0]}
          {site.openToWork ? ", open to new roles." : "."}
        </p>
        <div className="mt-6 text-lg">
          <ContactLinks />
        </div>
      </section>

      <section id="work" aria-labelledby="work-heading" className="mt-20">
        <h2 id="work-heading" className="mb-5 text-xl font-semibold">
          Things I&apos;ve built
        </h2>
        <BuiltTable rows={site.built} />
      </section>

      <Section id="experience" title="Experience">
        <ol className="space-y-10">
          {site.experience.map((job) => (
            <li key={`${job.company}-${job.period}`}>
              <h3 className="text-lg font-semibold">
                {job.title}, {job.company}
              </h3>
              <p className="mt-1 text-graphite">
                {job.period}, {job.location}
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-graphite">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[11rem_1fr]">
          {site.skillGroups.map((group) => (
            <div key={group.title} className="contents">
              <dt className="font-semibold">{group.title}</dt>
              <dd className="leading-relaxed text-graphite">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="github" title="On GitHub" wide>
        <RepoTable projects={featured} caption="Selected GitHub repositories" />
        <p className="mt-4">
          <Link href="/projects" className="font-medium text-ultramarine underline hover:text-ink">
            All repositories, with search
          </Link>
        </p>
      </Section>

      <Section id="education" title="Education">
        <p className="font-semibold">{site.education.degree}</p>
        <p className="mt-1 text-graphite">
          {site.education.school}, {site.education.period}
        </p>
      </Section>

      <Section id="contact" title="Contact">
        <p className="mb-4 max-w-[60ch] text-lg leading-relaxed">
          {site.openToWork
            ? "I'm looking for a frontend role working with React, Next.js and TypeScript. LinkedIn is the quickest way to reach me."
            : "LinkedIn is the quickest way to reach me."}
        </p>
        <div className="text-lg">
          <ContactLinks />
        </div>
      </Section>
    </>
  );
}

/** Label column on the left, content on the right; stacks on small screens. */
function Section({
  id,
  title,
  wide = false,
  children,
}: {
  id: string;
  title: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mt-24 grid gap-4 lg:grid-cols-[13rem_1fr] lg:gap-8"
    >
      <h2 id={`${id}-heading`} className="text-xl font-semibold">
        {title}
      </h2>
      <div className={wide ? "min-w-0" : "min-w-0 max-w-[68ch]"}>{children}</div>
    </section>
  );
}
