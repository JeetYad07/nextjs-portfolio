import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">That page doesn&apos;t exist, or the project was renamed.</p>
      <Link href="/" className="mt-6 inline-block text-accent hover:underline">
        Back to home
      </Link>
    </section>
  );
}
