import { personJsonLd, projectJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { toProject } from "@/lib/projects";
import { site } from "@/lib/site";

describe("JSON-LD", () => {
  it("escapes < so data can't close the <script> tag", () => {
    const out = serializeJsonLd({ description: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).description).toBe("</script><script>alert(1)</script>");
  });

  it("describes the site owner as a schema.org Person", () => {
    const data = personJsonLd();
    expect(data).toMatchObject({ "@type": "Person", name: site.name, url: site.url });
    expect(data.sameAs).toContain(site.links.github);
  });

  it("describes a project as SoftwareSourceCode", () => {
    const project = toProject({
      name: "demo",
      description: "Demo",
      html_url: "https://github.com/me/demo",
      homepage: null,
      language: "TypeScript",
      stargazers_count: 1,
      forks_count: 0,
      fork: false,
      archived: false,
      pushed_at: "2026-01-01T00:00:00Z",
    });
    expect(projectJsonLd(project)).toMatchObject({
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/me/demo",
      url: `${site.url}/projects/demo`,
    });
  });
});
