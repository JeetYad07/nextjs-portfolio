import Link from "next/link";
import { site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#work", label: "Work", mobile: true },
  { href: "/#experience", label: "Experience", mobile: false },
  { href: "/projects", label: "Projects", mobile: true },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="whitespace-nowrap font-semibold hover:text-ultramarine">
          {site.name}
        </Link>
        <div className="flex items-center gap-1 sm:gap-4">
          <nav aria-label="Main">
            <ul className="flex items-center gap-4 text-[15px] sm:gap-6">
              {nav.map((item) => (
                <li key={item.href} className={item.mobile ? undefined : "hidden sm:block"}>
                  <Link href={item.href} className="text-graphite hover:text-ink">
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
    <footer className="mx-auto mt-32 w-full max-w-6xl px-5 pb-12 text-sm text-graphite sm:px-8">
      <p>
        Built with Next.js and TypeScript. The{" "}
        <a href={`${site.links.github}/nextjs-portfolio`} className="underline hover:text-ink">
          source is on GitHub
        </a>
        .
      </p>
    </footer>
  );
}

/** Plain text links: LinkedIn first, since that's where recruiters reply. */
export function ContactLinks() {
  const links = [
    { href: site.links.linkedin, label: "LinkedIn" },
    { href: site.links.github, label: "GitHub" },
    { href: site.links.email && `mailto:${site.links.email}`, label: "Email" },
    { href: site.links.resume, label: "Résumé" },
  ].filter((l) => l.href);

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} rel="me" className="font-medium text-ultramarine underline hover:text-ink">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
