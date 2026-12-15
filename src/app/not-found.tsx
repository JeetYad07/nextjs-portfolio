import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-[60ch] pt-20">
      <h1 className="type-display text-[clamp(2.75rem,8vw,5rem)]">Not found</h1>
      <p className="mt-6 text-lg text-graphite">
        That page doesn&apos;t exist, or the repository was renamed.
      </p>
      <p className="mt-6">
        <Link href="/" className="font-medium text-ultramarine underline hover:text-ink">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}
