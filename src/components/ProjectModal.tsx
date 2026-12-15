import { useEffect, useRef } from "react";
import type { ProjectItem } from "../data/site";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onEnquire: (projectName: string) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose, onEnquire }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const suppressReturnFocusRef = useRef(false);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    suppressReturnFocusRef.current = false;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const dialogEl = dialogRef.current;
        if (!dialogEl) return;

        const focusable = Array.from(
          dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => !el.hasAttribute("disabled") && el.getClientRects().length > 0);

        if (focusable.length === 0) {
          event.preventDefault();
          dialogEl.focus();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!dialogEl.contains(active)) {
          event.preventDefault();
          first.focus();
          return;
        }

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (!suppressReturnFocusRef.current) {
        previousFocusRef.current?.focus();
      }
      previousFocusRef.current = null;
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleEnquireClick = () => {
    suppressReturnFocusRef.current = true;
    onEnquire(project.name);
  };

  const specs = [
    { label: "Location", value: project.location },
    { label: "Status", value: project.status },
    { label: "Starting Price", value: project.priceFrom },
    { label: "Configuration", value: project.beds },
    { label: "Typical Area", value: project.area },
    { label: "Target Handover", value: project.completion },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 md:p-8"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-rule bg-canvas focus:outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top architectural swatch band */}
        <div
          className="relative h-44 w-full border-b border-rule sm:h-52"
          style={{ background: project.imagePlaceholder }}
        >
          <div className="flex h-full flex-col justify-between p-6 md:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.16em] text-ink">
                {project.code} · {project.typology.toUpperCase()}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close residence details"
                className="border border-ink/25 bg-canvas px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:border-ink hover:bg-ink hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div>
              <span className="inline-block border border-ink/20 bg-canvas px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.16em] text-ink uppercase">
                {project.status}
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-10">
          <div className="border-b border-rule pb-6">
            <p className="eyebrow text-accent">{project.architect}</p>
            <h3
              id="project-modal-title"
              className="mt-2 font-serif text-3xl font-light text-ink md:text-4xl"
            >
              {project.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted md:text-base">
              {project.summary}
            </p>
          </div>

          {/* Specification grid */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-rule py-6 sm:grid-cols-3">
            {specs.map((spec) => (
              <div key={spec.label}>
                <dt className="text-[0.68rem] tracking-[0.16em] text-ink-muted uppercase">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>

          {/* Architectural highlights */}
          <div className="border-b border-rule py-6">
            <h4 className="text-[0.7rem] font-medium tracking-[0.18em] text-ink uppercase">
              Architectural Highlights
            </h4>
            <ul className="mt-4 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Footer */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-ink-muted">
              Private floor plans and material boards available on request.
            </p>
            <button
              type="button"
              onClick={handleEnquireClick}
              className="border border-ink bg-ink px-6 py-3 text-xs font-medium tracking-[0.18em] text-canvas uppercase transition-colors hover:border-accent hover:bg-accent"
            >
              Enquire About This Residence
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
