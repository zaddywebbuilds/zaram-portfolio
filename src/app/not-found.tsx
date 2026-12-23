import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col justify-center px-5 py-20 md:px-8">
      <p className="label text-fg-faint">404</p>
      <h1 className="display mt-5 text-[clamp(2rem,6vw,4rem)] text-fg">
        That page was never built.
      </h1>
      <p className="measure mt-5 text-base leading-relaxed text-fg-dim">
        Everything that does exist is on the front page, and the source for most
        of it is public.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="label flex h-12 items-center bg-accent px-6 text-accent-ink transition-opacity duration-200 hover:opacity-85"
        >
          Back to the builds
        </Link>
      </div>
    </div>
  );
}
