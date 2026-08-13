interface QuoteProps {
  children: React.ReactNode;
  attribution?: string;
}

/**
 * Serves two roles with one component: an attributed testimonial
 * (About's Dr Soutter quote) and an unattributed pull-quote used
 * inline inside a project's MDX body. Same visual device either way.
 */
export function Quote({ children, attribution }: QuoteProps) {
  return (
    <figure className="my-10 border-l border-hairline py-2 pl-6">
      <blockquote className="font-display text-[1.15rem] italic leading-[1.5] text-gallery">
        &ldquo;{children}&rdquo;
      </blockquote>
      {attribution && (
        <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
          {attribution}
        </figcaption>
      )}
    </figure>
  );
}
