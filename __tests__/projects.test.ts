import {
  pickFeatured,
  prettifyName,
  searchProjects,
  selectProjects,
  slugify,
  toProject,
  type GitHubRepo,
} from "@/lib/projects";

const repo = (overrides: Partial<GitHubRepo> = {}): GitHubRepo => ({
  name: "my-repo",
  description: "A repo",
  html_url: "https://github.com/me/my-repo",
  homepage: null,
  language: "TypeScript",
  stargazers_count: 0,
  forks_count: 0,
  topics: [],
  fork: false,
  archived: false,
  pushed_at: "2026-01-01T00:00:00Z",
  ...overrides,
});

describe("slugify / prettifyName", () => {
  it("creates URL-safe slugs", () => {
    expect(slugify("Window-11_UI")).toBe("window-11-ui");
    expect(slugify("  Hello  World!! ")).toBe("hello-world");
  });

  it("makes repo names readable", () => {
    expect(prettifyName("Window-11_UI")).toBe("Window 11 UI");
  });
});

describe("toProject", () => {
  it("normalises the GitHub API shape", () => {
    const p = toProject(repo({ name: "Cool_App", homepage: "cool.dev", description: null }));
    expect(p).toMatchObject({
      slug: "cool-app",
      name: "Cool App",
      description: "No description yet.",
      liveUrl: "https://cool.dev",
    });
  });

  it("treats an empty homepage as no live URL", () => {
    expect(toProject(repo({ homepage: "  " })).liveUrl).toBeNull();
  });
});

describe("selectProjects", () => {
  it("drops forks and archived repos and sorts by stars, then recency", () => {
    const result = selectProjects([
      repo({ name: "old", pushed_at: "2020-01-01T00:00:00Z" }),
      repo({ name: "forked", fork: true, stargazers_count: 99 }),
      repo({ name: "archived", archived: true }),
      repo({ name: "starred", stargazers_count: 5 }),
      repo({ name: "recent", pushed_at: "2026-06-01T00:00:00Z" }),
    ]);
    expect(result.map((p) => p.slug)).toEqual(["starred", "recent", "old"]);
  });
});

describe("searchProjects", () => {
  const projects = selectProjects([
    repo({ name: "nextjs-portfolio", language: "TypeScript", topics: ["seo"] }),
    repo({ name: "Window-11_UI", language: "CSS", description: "Desktop UI clone" }),
  ]);

  it("returns everything for an empty query", () => {
    expect(searchProjects(projects, "   ")).toHaveLength(2);
  });

  it("matches name, language, description and topics case-insensitively", () => {
    expect(searchProjects(projects, "SEO").map((p) => p.slug)).toEqual(["nextjs-portfolio"]);
    expect(searchProjects(projects, "css desktop").map((p) => p.slug)).toEqual(["window-11-ui"]);
    expect(searchProjects(projects, "python")).toEqual([]);
  });
});

describe("pickFeatured", () => {
  const projects = selectProjects(
    ["a", "b", "c", "d"].map((name, i) => repo({ name, stargazers_count: 10 - i })),
  );

  it("puts featured repos first, in the given order, then fills up", () => {
    expect(pickFeatured(projects, ["D", "missing", "c"], 3).map((p) => p.slug)).toEqual([
      "d",
      "c",
      "a",
    ]);
  });
});
