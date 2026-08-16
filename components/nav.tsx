"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstLink = menuRef.current?.querySelector("a");
    if (firstLink instanceof HTMLElement) {
      firstLink.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      buttonRef.current?.focus();
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-20 backdrop-blur-sm">
      <nav className="flex items-start justify-between gap-4 px-6 pt-6 md:px-12">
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

        <div className="hidden items-center gap-4 font-mono text-xs uppercase tracking-[0.14em] md:flex md:gap-8">
          {navItems.map(({ href, label }) => (
            <Link key={href} href={href} className="text-wall-label transition-colors hover:text-gallery">
              {label}
            </Link>
          ))}
        </div>

        <button
          ref={buttonRef}
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setIsOpen((open) => !open)}
          className="relative inline-flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          <span
            className={`absolute h-px w-5 bg-gallery transition-all duration-200 ${
              isOpen ? "translate-y-0 rotate-45" : "-translate-y-2"
            }`}
          />
          <span
            className={`absolute h-px w-5 bg-gallery transition-all duration-200 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-px w-5 bg-gallery transition-all duration-200 ${
              isOpen ? "translate-y-0 -rotate-45" : "translate-y-2"
            }`}
          />
        </button>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 bg-black/35"
            onClick={closeMenu}
          />

          <div
            ref={menuRef}
            id="mobile-nav-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute right-4 top-20 w-[min(76vw,280px)] border border-wall-label/10 bg-[#0D0B0A]/95 px-6 py-8 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-sm"
          >
            <div className="flex flex-col items-center gap-6 text-center">
              {navItems.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label transition-colors hover:text-gallery"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
