import { render, screen } from "@testing-library/react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/projects";

const project: Project = {
  slug: "window-11-ui",
  name: "Window 11 UI",
  description: "Windows 11 desktop in the browser.",
  repoUrl: "https://github.com/me/Window-11_UI",
  liveUrl: "https://example.com",
  language: "TypeScript",
  stars: 12,
  forks: 1,
  topics: [],
  updatedAt: "2026-01-01T00:00:00Z",
};

describe("<ProjectCard />", () => {
  it("links the title to the project's detail page", () => {
    render(<ProjectCard project={project} />);
    expect(screen.getByRole("heading", { name: "Window 11 UI" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Window 11 UI" })).toHaveAttribute(
      "href",
      "/projects/window-11-ui",
    );
  });

  it("shows language, stars and a live-demo badge", () => {
    render(<ProjectCard project={project} />);
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText(/12/)).toHaveTextContent("12 stars");
    expect(screen.getByText("Live demo")).toBeInTheDocument();
  });

  it("hides stars and live badge when there are none", () => {
    render(<ProjectCard project={{ ...project, stars: 0, liveUrl: null }} />);
    expect(screen.queryByText(/stars/)).not.toBeInTheDocument();
    expect(screen.queryByText("Live demo")).not.toBeInTheDocument();
  });
});
