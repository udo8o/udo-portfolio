import Link from "next/link";

/**
 * Server Component. The "solid after scrolling past the hero" feel
 * comes from a sticky position plus a backdrop blur that's always
 * present at a low opacity — no JS scroll listener required.
 */
export function Nav() {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-sm">
      <nav className="flex items-start justify-between gap-4 px-6 pt-10 md:px-12">
        <div>
          <Link
            href="/"
            className="text-[1.05rem] font-semibold tracking-[0.06em] text-gallery"
          >
            UDO
          </Link>
          <div className="mt-1 hidden font-mono text-xs uppercase tracking-[0.14em] text-wall-label sm:block">
            Immersive art · music · technology
          </div>
        </div>
        <div className="flex gap-4 font-mono text-xs uppercase tracking-[0.14em] sm:gap-8">
          <Link href="/about" className="text-wall-label transition-colors hover:text-gallery">
            About
          </Link>
          <Link href="/projects" className="text-wall-label transition-colors hover:text-gallery">
            Projects
          </Link>
          <Link href="/contact" className="text-wall-label transition-colors hover:text-gallery">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
