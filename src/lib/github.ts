import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { site } from "./site";
import { selectProjects, type GitHubRepo, type Project } from "./projects";
import { fallbackRepos } from "./fallback-repos";

export const REPOS_CACHE_TAG = "github-repos";

/**
 * Fetches public repos from the GitHub REST API.
 *
 * Rendering strategy: this is the "ISR" part of the site. `'use cache'` with
 * `cacheLife('hours')` puts the result in the prerendered static HTML at build
 * time; Next.js then serves it from cache and refreshes it in the background
 * about once an hour (stale-while-revalidate). POST /api/revalidate refreshes
 * it on demand via the `github-repos` tag.
 *
 * If GitHub is unreachable or rate-limited, it falls back to a bundled list so
 * the build and the site never break.
 */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(REPOS_CACHE_TAG);

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // Optional: raises the rate limit from 60 to 5,000 requests/hour.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${site.githubUser}/repos?per_page=100&sort=pushed`,
      { headers, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) throw new Error(`GitHub API responded ${res.status}`);
    const repos = (await res.json()) as GitHubRepo[];
    const projects = selectProjects(repos);
    return projects.length > 0 ? projects : selectProjects(fallbackRepos);
  } catch (error) {
    console.warn("[github] using fallback repos:", (error as Error).message);
    return selectProjects(fallbackRepos);
  }
}

export async function getProject(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}
