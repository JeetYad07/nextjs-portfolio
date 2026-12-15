import type { Metadata } from "next";
import { Suspense } from "react";
import { RepoTable } from "@/components/RepoTable";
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
    <section className="pt-14 sm:pt-20">
      <h1 className="type-display text-[clamp(2.75rem,8vw,5.5rem)]">Repositories</h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-graphite">
        My public GitHub repositories, read from the GitHub REST API and refreshed every hour.
      </p>

      <form action="/projects" role="search" className="mt-8 flex max-w-xl gap-2">
        <label htmlFor="q" className="sr-only">
          Search repositories
        </label>
        <Suspense fallback={<SearchInput />}>
          <SearchInputWithValue searchParams={props.searchParams} />
        </Suspense>
        <button
          type="submit"
          className="rounded-md bg-ink px-5 py-2.5 font-medium text-paper hover:bg-ultramarine"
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
      placeholder="typescript, ui, react"
      className="w-full rounded-md border border-rule bg-surface px-4 py-2.5 placeholder:text-graphite focus:border-ultramarine focus:outline-none"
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
      <p className="mb-3 mt-8 text-graphite" aria-live="polite">
        {query
          ? `${projects.length} result${projects.length === 1 ? "" : "s"} for "${query}"`
          : `${projects.length} repositories`}
      </p>
      {projects.length > 0 ? (
        <RepoTable projects={projects} caption="GitHub repositories" />
      ) : (
        <p>No repositories match that search.</p>
      )}
    </>
  );
}

function ResultsSkeleton() {
  return <div className="mt-16 h-72 animate-pulse rounded-md bg-surface" aria-hidden="true" />;
}
