import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
];

const initials = site.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2);

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span
            aria-hidden="true"
            className="bg-gradient-accent grid size-8 place-items-center rounded-lg text-sm font-bold text-white"
          >
            {initials}
          </span>
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <nav aria-label="Main">
            <ul className="flex items-center text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-2.5 py-1.5 text-muted transition hover:bg-chip hover:text-foreground sm:px-3"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.name} · Built with Next.js, TypeScript & Tailwind CSS ·{" "}
          <a
            href={`${site.links.github}/nextjs-portfolio`}
            className="underline underline-offset-4 hover:text-foreground"
          >
            Source
          </a>
        </p>
        <SocialLinks variant="icons" />
      </div>
    </footer>
  );
}

function socialLinks() {
  return [
    { href: site.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: site.links.github, label: "GitHub", Icon: GitHubIcon },
    { href: site.links.email && `mailto:${site.links.email}`, label: "Email", Icon: MailIcon },
    { href: site.links.resume, label: "Résumé", Icon: ArrowUpRightIcon },
  ].filter((l) => l.href);
}

/** "buttons" for the hero/contact, "icons" for the footer. */
export function SocialLinks({ variant = "buttons" }: { variant?: "buttons" | "icons" }) {
  const links = socialLinks();

  if (variant === "icons") {
    return (
      <ul className="flex gap-2">
        {links.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              rel="me"
              className="grid size-9 place-items-center rounded-full border border-border text-muted transition hover:border-accent hover:text-foreground"
            >
              <Icon />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            rel="me"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent"
          >
            <Icon />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
