/**
 * Everything personal lives here. Edit this file first.
 * Every page, the metadata, the sitemap, JSON-LD and the OG image read from it.
 */
export const site = {
  // TODO: confirm your display name
  name: "Jeet Yadav",
  role: "Frontend Engineer · React · Next.js · TypeScript",
  shortBio:
    "Frontend engineer with 4+ years of experience building fast, scalable web apps with React and TypeScript, now shipping SEO-friendly products with Next.js.",
  location: "India", // TODO: city, or "Remote"
  githubUser: "JeetYad07",
  // Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  links: {
    github: "https://github.com/JeetYad07",
    linkedin: "", // TODO: https://www.linkedin.com/in/your-handle
    email: "", // TODO: optional, e.g. "you@example.com"
    resume: "", // TODO: optional, e.g. "/resume.pdf" (put the file in /public)
  },
  skills: [
    "React",
    "Next.js (App Router)",
    "TypeScript",
    "JavaScript (ES2023)",
    "SSR / SSG / ISR",
    "REST & GraphQL APIs",
    "Tailwind CSS",
    "Jest & React Testing Library",
    "Web performance & Core Web Vitals",
    "Technical SEO",
    "Git & CI/CD",
  ],
  experience: [
    // TODO: replace with your real roles (newest first)
    {
      company: "Your current company",
      title: "Frontend Engineer",
      period: "2022 – Present",
      points: [
        "Built and maintained React + TypeScript features used by thousands of users.",
        "Improved page load and Core Web Vitals through code-splitting and caching.",
      ],
    },
    {
      company: "Previous company",
      title: "Frontend Developer",
      period: "2020 – 2022",
      points: ["Shipped reusable component libraries and integrated REST APIs."],
    },
  ],
  /** Repo names to show first on the home page (case-insensitive). Leave empty to use most-starred/most-recent. */
  featuredRepos: ["nextjs-portfolio", "Window-11_UI", "Myportfolio"],
} as const;

export type Site = typeof site;
