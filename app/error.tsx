"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
        Something went wrong
      </span>
      <h1 className="mt-4 font-display text-3xl font-normal italic text-gallery">
        The lights went out for a moment.
      </h1>
      <button
        onClick={reset}
        className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-wall-label underline decoration-hairline underline-offset-8 transition-colors hover:text-gallery"
      >
        Try again
      </button>
    </div>
  );
}
