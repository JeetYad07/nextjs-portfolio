import { render, screen } from "@testing-library/react";
import { RepoTable } from "@/components/RepoTable";
import type { Project } from "@/lib/projects";

const project: Project = {
  slug: "window-11-ui",
  name: "Window 11 UI",
  description: "Windows 11 desktop in the browser.",
  repoUrl: "https://github.com/me/Window-11_UI",
  liveUrl: null,
  language: "TypeScript",
  stars: 12,
  forks: 1,
  topics: [],
  updatedAt: "2026-01-15T00:00:00Z",
};

describe("<RepoTable />", () => {
  it("links each repo name to its detail page", () => {
    render(<RepoTable projects={[project]} caption="Repos" />);
    expect(screen.getByRole("link", { name: "Window 11 UI" })).toHaveAttribute(
      "href",
      "/projects/window-11-ui",
    );
  });

  it("shows language, stars and a machine-readable date", () => {
    render(<RepoTable projects={[project]} caption="Repos" />);
    expect(screen.getByRole("table", { name: "Repos" })).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("Jan 2026")).toHaveAttribute("datetime", "2026-01-15T00:00:00Z");
  });

  it("says None when GitHub reports no language", () => {
    render(<RepoTable projects={[{ ...project, language: null }]} caption="Repos" />);
    expect(screen.getByText("None")).toBeInTheDocument();
  });
});
