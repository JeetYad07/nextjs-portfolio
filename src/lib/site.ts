/**
 * Everything personal lives here. Edit this file first.
 * Every page, the metadata, the sitemap, JSON-LD and the OG image read from it.
 */
export const site = {
  name: "Jeet Bahadur",
  jobTitle: "Senior Frontend Developer",
  role: "Senior Frontend Developer, React and TypeScript",
  /** The hero statement: what you do, for whom. */
  headline: "I build the data-heavy React interfaces that enterprise teams work in all day.",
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
  /** Adds "open to new roles" to the hero and contact text. Set to false to hide it. */
  openToWork: true,

  /**
   * The hero table. `metric` is the headline number behind `result` (percent
   * of manual work removed), used when sorting by Result; null sorts last.
   */
  built: [
    {
      id: "bidding",
      project: "Bidding Management Platform",
      company: "CGI",
      stack: "React, TypeScript, Node.js, Express",
      result: "1,000+ active users, about 90% less manual effort",
      metric: 90,
    },
    {
      id: "timesheet",
      project: "Timesheet Process Automation",
      company: "CGI",
      stack: "React, Node.js, TypeScript, SQL",
      result: "About 80% less manual processing, about 40% annual cost savings",
      metric: 80,
    },
    {
      id: "monitoring",
      project: "Monitoring automation",
      company: "CGI",
      stack: "Node.js, Grafana",
      result: "About 60% less manual intervention",
      metric: 60,
    },
    {
      id: "mercedes",
      project: "Enterprise apps for Mercedes-Benz",
      company: "MSG Global Solutions",
      stack: "React, TypeScript, Material UI",
      result: "Complex business workflows, forms and data-driven screens",
      metric: null,
    },
    {
      id: "tables",
      project: "Reusable data-table components",
      company: "MSG Global Solutions",
      stack: "Material React Table, TypeScript",
      result: "Sorting, column pinning, sticky headers, configurable columns",
      metric: null,
    },
    {
      id: "codegen",
      project: "AI-assisted code generation",
      company: "MSG Global Solutions",
      stack: "JSON Schema, TypeScript, ESLint, Jest",
      result: "Generated code is type-checked, linted and tested before review",
      metric: null,
    },
    {
      id: "calendar",
      project: "Corporate Calendar Dashboard",
      company: "CGI",
      stack: "React, TypeScript, Node.js, PostgreSQL, Material UI",
      result: "Streamlined operational workflows",
      metric: null,
    },
    {
      id: "portfolio",
      project: "This portfolio",
      company: "Personal",
      stack: "Next.js, TypeScript, Jest",
      result: "Lighthouse 100 for accessibility, best practices and SEO",
      metric: null,
    },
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
      title: "Engineering",
      skills: [
        "Component architecture",
        "State management",
        "SSR, SSG and ISR",
        "Technical SEO",
        "Core Web Vitals",
        "REST API integration",
        "Form architecture",
      ],
    },
    {
      title: "Testing",
      skills: ["Jest", "React Testing Library", "ESLint", "Prettier", "Chrome DevTools"],
    },
    {
      title: "Backend and DevOps",
      skills: ["Node.js", "Express", "PostgreSQL", "Docker", "Azure", "GitHub Actions", "CI/CD"],
    },
  ],

  /** Bullets here add what the table doesn't already say. */
  experience: [
    {
      company: "MSG Global Solutions",
      title: "Senior Frontend Developer",
      period: "Mar 2025 – Present",
      location: "Bengaluru, India",
      points: [
        "Build enterprise web applications for Mercedes-Benz in React, TypeScript and Material UI.",
        "Moved the frontend from class to function components, and split state logic, selectors, table configuration and styling into separate layers.",
        "Built shared workflows for validation, search and filtering, status-based actions, file upload and export, and user preferences.",
      ],
    },
    {
      company: "CGI",
      title: "Software Engineer",
      period: "Jun 2022 – Mar 2025",
      location: "Bengaluru, India",
      points: [
        "Built full-stack tools with React, TypeScript, Node.js and Express that replaced manual business processes.",
        "Designed reusable React components backed by Redux and REST APIs for complex, data-driven workflows.",
      ],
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
export type BuiltItem = (typeof site.built)[number];
