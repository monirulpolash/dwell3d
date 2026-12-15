import { siteConfig } from "../data/site";

export function Amenities() {
  const { eyebrow, title, intro, items } = siteConfig.amenitiesSection;

  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="border-b border-rule bg-canvas-elevated py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-accent">{eyebrow}</p>
            <h2
              id="amenities-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] font-light tracking-[-0.015em] text-ink sm:text-4xl md:text-5xl"
            >
              {title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted md:col-span-5 md:text-base">
            {intro}
          </p>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.number} className="border-t border-rule pt-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.16em] text-accent">
                  {item.number}
                </span>
                <span className="text-[0.68rem] tracking-[0.18em] text-ink-muted uppercase">
                  {item.category}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-normal text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
