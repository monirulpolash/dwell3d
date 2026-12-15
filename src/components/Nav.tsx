import { useEffect, useState } from "react";
import { siteConfig } from "../data/site";

interface NavProps {
  isScrolled: boolean;
}

export function Nav({ isScrolled }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isScrolled || menuOpen
          ? "border-b border-rule bg-canvas"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          onClick={closeMenu}
          className="group flex items-baseline gap-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="font-serif text-xl tracking-[0.14em] uppercase">
            {siteConfig.brand.wordmark}
          </span>
          <span className="hidden text-[0.68rem] tracking-[0.22em] text-ink-muted uppercase sm:inline">
            {siteConfig.brand.location}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.16em] text-ink-muted uppercase transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.nav.ctaHref}
            className="border border-ink px-4 py-2 text-[0.7rem] font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:bg-ink hover:text-canvas"
          >
            {siteConfig.nav.ctaLabel}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center gap-2 border border-rule bg-canvas px-3 py-2 text-[0.7rem] font-medium tracking-[0.18em] text-ink uppercase md:hidden"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className="flex flex-col gap-1" aria-hidden="true">
            <span
              className={`block h-px w-4 bg-ink transition-transform duration-200 ${
                menuOpen ? "translate-y-[2.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-ink transition-transform duration-200 ${
                menuOpen ? "-translate-y-[2.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-rule bg-canvas px-6 py-8 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-rule">
            {siteConfig.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="py-4 font-serif text-2xl text-ink transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 border-t border-rule pt-6">
            <a
              href={siteConfig.nav.ctaHref}
              onClick={closeMenu}
              className="block w-full border border-ink bg-ink py-3.5 text-center text-xs font-medium tracking-[0.18em] text-canvas uppercase"
            >
              {siteConfig.nav.ctaLabel}
            </a>
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              {siteConfig.brand.tagline}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
