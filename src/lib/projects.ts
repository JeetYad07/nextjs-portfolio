/**
 * Pure, framework-free helpers for project data.
 * Kept separate from the fetching code so they are easy to unit test.
 */

/** The subset of the GitHub REST API repo object we use. */
export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  repoUrl: string;
  liveUrl: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: string;
}

/** URL-safe slug: "Window-11_UI" -> "window-11-ui". */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Turns "Window-11_UI" into "Window 11 UI" for display. */
export function prettifyName(name: string): string {
  return name.replace(/[-_]+/g, " ").trim();
}

export function toProject(repo: GitHubRepo): Project {
  const homepage = repo.homepage?.trim();
  return {
    slug: slugify(repo.name),
    name: prettifyName(repo.name),
    description: repo.description?.trim() || "No description yet.",
    repoUrl: repo.html_url,
    liveUrl: homepage ? (homepage.startsWith("http") ? homepage : `https://${homepage}`) : null,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    topics: repo.topics ?? [],
    updatedAt: repo.pushed_at,
  };
}

/** Drops forks and archived repos, then sorts by stars and recent activity. */
export function selectProjects(repos: GitHubRepo[]): Project[] {
  return repos
    .filter((r) => !r.fork && !r.archived)
    .map(toProject)
    .sort(
      (a, b) =>
        b.stars - a.stars || Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
    );
}

/** Case-insensitive search over name, description, language and topics. */
export function searchProjects(projects: Project[], query: string): Project[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return projects;
  return projects.filter((p) => {
    const haystack = [p.name, p.description, p.language ?? "", ...p.topics]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
}

/** Featured names first (in the given order), then the rest, capped at `limit`. */
export function pickFeatured(
  projects: Project[],
  featuredNames: readonly string[],
  limit = 3,
): Project[] {
  const wanted = featuredNames.map(slugify);
  const featured = wanted
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
  const rest = projects.filter((p) => !featured.includes(p));
  return [...featured, ...rest].slice(0, limit);
}
