import type { GitHubRepo } from "./projects";

/**
 * Used only when the GitHub API can't be reached (offline builds, rate limits).
 * Update the descriptions here AND on GitHub (repo "About" box) so they match.
 */
export const fallbackRepos: GitHubRepo[] = [
  {
    name: "nextjs-portfolio",
    description:
      "This site: Next.js App Router + TypeScript portfolio with SEO metadata, JSON-LD, sitemap, ISR and tests.",
    html_url: "https://github.com/JeetYad07/nextjs-portfolio",
    homepage: null,
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["nextjs", "typescript", "seo", "react"],
    fork: false,
    archived: false,
    pushed_at: "2026-12-15T00:00:00Z",
  },
  {
    name: "Window-11_UI",
    description: "A Windows 11 desktop UI recreated in the browser.",
    html_url: "https://github.com/JeetYad07/Window-11_UI",
    homepage: null,
    language: "CSS",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["ui", "frontend"],
    fork: false,
    archived: false,
    pushed_at: "2024-01-01T00:00:00Z",
  },
  {
    name: "Myportfolio",
    description: "My earlier portfolio site, built with HTML and CSS.",
    html_url: "https://github.com/JeetYad07/Myportfolio",
    homepage: null,
    language: "CSS",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["portfolio"],
    fork: false,
    archived: false,
    pushed_at: "2023-06-01T00:00:00Z",
  },
  {
    name: "WebDevelopment",
    description: "Web development practice projects.",
    html_url: "https://github.com/JeetYad07/WebDevelopment",
    homepage: null,
    language: "HTML",
    stargazers_count: 0,
    forks_count: 0,
    topics: [],
    fork: false,
    archived: false,
    pushed_at: "2023-01-01T00:00:00Z",
  },
];
