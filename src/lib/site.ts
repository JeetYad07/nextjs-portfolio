/**
 * Everything personal lives here. Edit this file first.
 * Every page, the metadata, the sitemap, JSON-LD and the OG image read from it.
 */
export const site = {
  name: "Jeet Bahadur",
  jobTitle: "Senior Frontend Developer",
  role: "Senior Frontend Developer · React · TypeScript · Next.js",
  shortBio:
    "Senior frontend developer with 4.5 years of experience building production web apps with React and TypeScript, currently delivering enterprise applications for Mercedes-Benz at MSG Global Solutions.",
  location: "Bengaluru, India",
  githubUser: "JeetYad07",
  // Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  links: {
    github: "https://github.com/JeetYad07",
    linkedin: "https://www.linkedin.com/in/jeet-b-yadav-41a073175/",
    email: "", // optional: shown publicly as a mailto link if set
    resume: "", // optional, e.g. "/resume.pdf" (put the file in /public)
  },
  /** Shows the "Open to new roles" badge in the hero. Set to false to hide it. */
  openToWork: true,
  highlights: [
    { value: "4.5+", label: "Years building with React & TypeScript" },
    { value: "1,000+", label: "Active users on a platform I built" },
    { value: "~90%", label: "Manual effort removed by that platform" },
    { value: "~40%", label: "Annual cost savings from automation" },
  ],
  skillGroups: [
    {
      title: "Frontend",
      skills: [
        "React",
        "TypeScript",
        "JavaScript (ES6+)",
        "Next.js (App Router)",
        "Redux",
        "Context API",
        "React Hook Form",
        "Material UI",
        "Material React Table",
        "Tailwind CSS",
      ],
    },
    {
      title: "Frontend engineering",
      skills: [
        "Component architecture",
        "State management",
        "SSR / SSG / ISR",
        "Technical SEO",
        "Core Web Vitals",
        "REST API integration",
        "Form architecture",
      ],
    },
    {
      title: "Testing & quality",
      skills: ["Jest", "React Testing Library", "ESLint", "Prettier", "Chrome DevTools"],
    },
    {
      title: "Backend & DevOps",
      skills: ["Node.js", "Express", "PostgreSQL", "Docker", "Azure", "GitHub Actions", "CI/CD"],
    },
  ],
  experience: [
    {
      company: "MSG Global Solutions",
      title: "Senior Frontend Developer",
      period: "Mar 2025 – Present",
      location: "Bengaluru, India",
      points: [
        "Build enterprise web applications for Mercedes-Benz with React, TypeScript and Material UI, delivering complex business workflows, forms and data-driven interfaces.",
        "Designed reusable data-intensive table components with Material React Table: sorting, column pinning, sticky headers and configurable columns for large datasets.",
        "Refactored the frontend from class to functional components and separated state logic, selectors, table configuration and styling to improve maintainability.",
        "Contributed to an AI-assisted code-generation platform, adding JSON Schema validation plus automated TypeScript, ESLint, Prettier and Jest checks on generated code.",
      ],
      tech: ["React", "TypeScript", "Material UI", "Material React Table", "REST APIs", "Jest"],
    },
    {
      company: "CGI",
      title: "Software Engineer",
      period: "Jun 2022 – Mar 2025",
      location: "Bengaluru, India",
      points: [
        "Built a full-stack Bidding Management Platform with React, TypeScript, Node.js and Express, used by 1,000+ active users and cutting manual effort by about 90%.",
        "Developed a Timesheet Process Automation tool that reduced manual processing by about 80% and contributed to roughly 40% annual cost savings.",
        "Built a Corporate Calendar Dashboard with React, TypeScript, Node.js, PostgreSQL and Material UI to streamline operational workflows.",
        "Created Node.js monitoring automation integrated with Grafana, reducing manual intervention by about 60%.",
      ],
      tech: ["React", "TypeScript", "Redux", "Node.js", "Express", "PostgreSQL"],
    },
  ],
  education: {
    school: "Dr. B.R. Ambedkar National Institute of Technology, Jalandhar",
    degree: "B.Tech, Chemical Engineering",
    period: "2018 – 2022",
  },
  /** Repo names to show first on the home page (case-insensitive). Leave empty to use most-starred/most-recent. */
  featuredRepos: ["nextjs-portfolio", "Window-11_UI", "Myportfolio"],
} as const;

export type Site = typeof site;
