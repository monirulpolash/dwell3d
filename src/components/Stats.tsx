import { siteConfig } from "../data/site";

export function Stats() {
  const { eyebrow, items } = siteConfig.statsSection;

  return (
    <section
      id="practice"
      aria-labelledby="practice-heading"
      className="border-b border-rule bg-canvas py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <p id="practice-heading" className="eyebrow text-accent">
          {eyebrow}
        </p>

        <div className="mt-8 grid divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-8 sm:px-6 lg:py-10 ${
                index === 0 ? "sm:pl-0" : ""
              } ${index === items.length - 1 ? "sm:pr-0" : ""}`}
            >
              <p className="font-serif text-4xl font-light tracking-[-0.02em] text-ink md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-xs font-medium tracking-[0.15em] text-ink uppercase">
                {stat.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
