import { site } from "./site";
import type { Project } from "./projects";

type JsonLd = Record<string, unknown>;

/**
 * Serialises JSON-LD for a <script> tag. Escaping "<" stops a value such as
 * "</script>" in a repo description from breaking out of the tag (XSS).
 */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function personJsonLd(): JsonLd {
  const sameAs = [site.links.github, site.links.linkedin].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    description: site.shortBio,
    url: site.url,
    worksFor: { "@type": "Organization", name: site.experience[0].company },
    alumniOf: { "@type": "CollegeOrUniversity", name: site.education.school },
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
    sameAs,
    knowsAbout: site.skillGroups.flatMap((g) => g.skills),
  };
}

export function projectJsonLd(project: Project): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    codeRepository: project.repoUrl,
    programmingLanguage: project.language ?? undefined,
    url: `${site.url}/projects/${project.slug}`,
    dateModified: project.updatedAt,
    author: { "@type": "Person", name: site.name, url: site.url },
  };
}

export function JsonLdScript({ data }: { data: JsonLd }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
