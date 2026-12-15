import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/github";
import { searchProjects } from "@/lib/projects";

/**
 * Projects index.
 *
 * - The page shell (heading, search form) is static.
 * - The project list is cached (`'use cache'` in getProjects, ISR-style).
 * - Search reads `?q=` from the URL. That is request-time data, so the results
 *   render on the server per request (SSR) inside <Suspense>, while everything
 *   else stays static. Search works without JavaScript because it's a plain
 *   GET form.
 * - Metadata is static on purpose. Reading `searchParams` in generateMetadata
 *   would make it request-time, so Next.js would stream it after the <head>,
 *   where some crawlers miss it. The canonical URL points every `?q=` variant
 *   back to /projects, so search result pages don't count as duplicates.
 */
const description =
  "Open-source projects built with React, Next.js and TypeScript, pulled live from GitHub.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Projects", description },
  twitter: { title: "Projects", description },
};

export default function ProjectsPage(props: PageProps<"/projects">) {
  return (
    <section className="pt-16 sm:pt-20">
      <p className="font-mono text-xs font-medium tracking-widest text-accent">PROJECTS /</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
        Things I&apos;ve <span className="text-gradient">built</span>
      </h1>
      <p className="mt-2 text-muted">
        Pulled from the GitHub REST API and refreshed every hour.
      </p>

      <form action="/projects" role="search" className="mt-6 flex gap-2">
        <label htmlFor="q" className="sr-only">
          Search projects
        </label>
        <Suspense fallback={<SearchInput />}>
          <SearchInputWithValue searchParams={props.searchParams} />
        </Suspense>
        <button
          type="submit"
          className="bg-gradient-accent rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
        >
          Search
        </button>
      </form>

      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={props.searchParams} />
      </Suspense>
    </section>
  );
}

function SearchInput({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <input
      id="q"
      name="q"
      type="search"
      defaultValue={defaultValue}
      placeholder="Try: typescript, ui, react"
      className="w-full rounded-full border border-border bg-card px-5 py-2.5 text-sm outline-none backdrop-blur transition focus:border-accent focus:ring-4 focus:ring-accent/15"
    />
  );
}

async function SearchInputWithValue({
  searchParams,
}: Pick<PageProps<"/projects">, "searchParams">) {
  const { q } = await searchParams;
  return <SearchInput defaultValue={typeof q === "string" ? q : ""} />;
}

async function Results({ searchParams }: Pick<PageProps<"/projects">, "searchParams">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const projects = searchProjects(await getProjects(), query);

  return (
    <>
      <h2 className="sr-only">Results</h2>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {query
          ? `${projects.length} result${projects.length === 1 ? "" : "s"} for "${query}"`
          : `${projects.length} projects`}
      </p>
      {projects.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4">No projects match that search.</p>
      )}
    </>
  );
}

function ResultsSkeleton() {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2" aria-hidden="true">
      {Array.from({ length: 4 }, (_, i) => (
        <li key={i} className="h-52 animate-pulse rounded-2xl bg-chip" />
      ))}
    </ul>
  );
}
