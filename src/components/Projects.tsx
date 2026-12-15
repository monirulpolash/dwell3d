import { siteConfig, type ProjectItem } from "../data/site";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const { eyebrow, title, intro, items } = siteConfig.projectsSection;

  return (
    <section
      id="developments"
      aria-labelledby="developments-heading"
      className="border-b border-rule bg-canvas py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 border-b border-rule pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-accent">{eyebrow}</p>
            <h2
              id="developments-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] font-light tracking-[-0.015em] text-ink sm:text-4xl md:text-5xl"
            >
              {title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted md:col-span-5 md:text-base">
            {intro}
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => (
            <article key={project.id} className="group">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {/* Architectural colour / tonal elevation block (zero external images) */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-rule transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-ink/40 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <div
                    className="h-full w-full"
                    style={{ background: project.imagePlaceholder }}
                  />

                  {/* Minimalist architectural elevation motif */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 border border-ink/10"
                  >
                    <div
                      className="absolute bottom-0 left-6 h-14 w-24 border-t border-r border-l border-ink/15"
                      style={{ backgroundColor: "rgba(251, 250, 247, 0.42)" }}
                    />
                    <div
                      className="absolute right-6 bottom-0 h-24 w-16 border-t border-r border-l border-ink/15"
                      style={{ backgroundColor: "rgba(251, 250, 247, 0.28)" }}
                    />
                    <div
                      className="absolute top-0 left-0 h-0.5 w-12"
                      style={{ backgroundColor: project.plateAccent }}
                    />
                  </div>

                  {/* Top metadata strip */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="font-mono text-[0.7rem] tracking-[0.14em] text-ink">
                      {project.code}
                    </span>
                    <span className="border border-ink/20 bg-canvas px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.16em] text-ink uppercase">
                      {project.status}
                    </span>
                  </div>

                  {/* Bottom typology strip */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3">
                    <span className="text-[0.68rem] tracking-[0.16em] text-ink-muted uppercase">
                      {project.typology}
                    </span>
                    <span className="text-[0.68rem] font-medium tracking-[0.16em] text-ink uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      View Dossier <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>

                {/* Editorial metadata */}
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-ink transition-colors group-hover:text-accent">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs tracking-[0.12em] text-ink-muted uppercase">
                      {project.location}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-ink-muted">
                  <span>{project.beds}</span>
                  <span className="font-medium text-ink">From {project.priceFrom}</span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
