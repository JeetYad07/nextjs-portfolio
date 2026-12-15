import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto flex max-w-4xl flex-wrap justify-between gap-3 px-5 py-6 text-sm text-muted">
        <p>
          Built with Next.js, TypeScript and Tailwind CSS.{" "}
          <a
            href={`${site.links.github}/nextjs-portfolio`}
            className="underline hover:text-foreground"
          >
            Source
          </a>
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}

export function SocialLinks() {
  const links = [
    { href: site.links.github, label: "GitHub" },
    { href: site.links.linkedin, label: "LinkedIn" },
    { href: site.links.email && `mailto:${site.links.email}`, label: "Email" },
    { href: site.links.resume, label: "Résumé" },
  ].filter((l) => l.href);

  return (
    <ul className="flex flex-wrap gap-4 text-sm">
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} className="underline underline-offset-4 hover:text-accent" rel="me">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
