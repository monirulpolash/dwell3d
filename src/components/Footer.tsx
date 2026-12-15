import { siteConfig } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canvas py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-10 border-b border-rule pb-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <a
              href="#top"
              className="font-serif text-xl tracking-[0.14em] text-ink uppercase"
            >
              {siteConfig.brand.wordmark}
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              {siteConfig.footer.summary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.68rem] tracking-[0.18em] text-ink-muted uppercase">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.68rem] tracking-[0.18em] text-ink-muted uppercase">
              Offices
            </p>
            <p className="mt-3 text-sm text-ink">{siteConfig.brand.location}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              {siteConfig.contactSection.address}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.footer.copyrightOwner}. All rights reserved.
          </p>
          <p>{siteConfig.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
