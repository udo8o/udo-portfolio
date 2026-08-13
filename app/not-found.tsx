import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
        404
      </span>
      <h1 className="mt-4 font-display text-3xl font-normal italic text-gallery">
        There&rsquo;s nothing in this room.
      </h1>
      <Link
        href="/"
        className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-wall-label underline decoration-hairline underline-offset-8 transition-colors hover:text-gallery"
      >
        Back to the entrance
      </Link>
    </div>
  );
}
