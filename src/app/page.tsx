import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { SocialLinks } from "@/components/SiteHeader";
import { ArrowRightIcon } from "@/components/icons";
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
      <Hero />
      <Highlights />

      <Section id="experience" index="01" title="Experience">
        <ol className="relative space-y-10 border-l border-border pl-8">
          {site.experience.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[41px] top-1.5 grid size-5 place-items-center rounded-full border-4 border-background ${
                  i === 0 ? "bg-gradient-accent" : "bg-border"
                }`}
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.title} <span className="text-accent">@ {job.company}</span>
                </h3>
                <p className="shrink-0 font-mono text-xs text-muted">{job.period}</p>
              </div>
              <p className="mt-0.5 text-sm text-muted">{job.location}</p>
              <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Tech used at ${job.company}`}>
                {job.tech.map((t) => (
                  <li key={t} className="rounded-full border border-border bg-chip px-3 py-1 text-xs font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" index="02" title="Skills">
        <div className="grid gap-4 sm:grid-cols-2">
          {site.skillGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-semibold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-lg bg-chip px-3 py-1.5 text-sm">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        index="03"
        title="Featured projects"
        action={
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent"
          >
            All projects
            <ArrowRightIcon className="size-4 transition group-hover:translate-x-0.5" />
          </Link>
        }
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" index="04" title="Education">
        <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold">{site.education.degree}</h3>
            <p className="mt-1 text-sm text-muted">{site.education.school}</p>
          </div>
          <p className="font-mono text-xs text-muted">{site.education.period}</p>
        </div>
      </Section>

      <Contact />
    </>
  );
}

function Hero() {
  return (
    <section id="about" className="pb-12 pt-20 sm:pt-28">
      {site.openToWork && (
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to new roles · {site.location}
        </p>
      )}
      <h1 className="mt-6 text-5xl font-bold tracking-tighter sm:text-7xl">
        <span className="text-gradient">{site.name}</span>
      </h1>
      <p className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">
        {site.jobTitle} building fast, accessible React &amp; Next.js apps.
      </p>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{site.shortBio}</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/#projects"
          className="bg-gradient-accent group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_var(--glow-1)] transition hover:-translate-y-0.5"
        >
          View my work
          <ArrowRightIcon className="size-4 transition group-hover:translate-x-0.5" />
        </Link>
        <SocialLinks />
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section aria-label="Highlights" className="pb-8">
      <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card backdrop-blur lg:grid-cols-4">
        {site.highlights.map((h, i) => (
          <div
            key={h.label}
            className={`flex flex-col-reverse gap-1 p-6 ${i % 2 === 1 ? "border-l border-border" : ""} ${
              i >= 2 ? "border-t border-border lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="text-sm text-muted">{h.label}</dt>
            <dd className="text-gradient text-3xl font-bold tracking-tight sm:text-4xl">{h.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <section aria-labelledby="contact-heading" className="pt-24">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 text-center sm:p-12">
        <div
          aria-hidden="true"
          className="hero-backdrop pointer-events-none absolute inset-0 -z-10 opacity-80"
        />
        <h2 id="contact-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s build something <span className="text-gradient">great</span>.
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          {site.openToWork
            ? "I'm looking for frontend roles working with React, Next.js and TypeScript. The fastest way to reach me is LinkedIn."
            : "Have a question or an interesting project? The fastest way to reach me is LinkedIn."}
        </p>
        <div className="mt-8 flex justify-center">
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

function Section({
  id,
  index,
  title,
  action,
  children,
}: {
  id: string;
  index: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="pt-24">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest text-accent">
            {index} /
          </p>
          <h2 id={`${id}-heading`} className="mt-2 text-3xl font-bold tracking-tight">
            {title}
          </h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
