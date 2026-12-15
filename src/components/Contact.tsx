import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "../data/site";

interface ContactProps {
  selectedProjectName: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export function Contact({ selectedProjectName }: ContactProps) {
  const {
    eyebrow,
    title,
    intro,
    email,
    phone,
    address,
    hours,
    formTitle,
    submitLabel,
    successTitle,
    successMessage,
  } = siteConfig.contactSection;

  const projectNames = siteConfig.projectsSection.items.map((item) => item.name);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    interest: selectedProjectName || projectNames[0] || "General Enquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProjectName) {
      setForm((prev) => ({ ...prev, interest: selectedProjectName }));
      setSubmitted(false);
    }
  }, [selectedProjectName]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      interest: projectNames[0] || "General Enquiry",
      message: "",
    });
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-rule bg-canvas-elevated py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left column: Advisory details */}
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent">{eyebrow}</p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] font-light tracking-[-0.015em] text-ink sm:text-4xl"
            >
              {title}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-muted md:text-base">
              {intro}
            </p>

            <dl className="mt-10 space-y-5 border-t border-rule pt-8 text-sm">
              <div>
                <dt className="text-[0.68rem] tracking-[0.18em] text-ink-muted uppercase">
                  Advisory Desk
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${email}`}
                    className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] tracking-[0.18em] text-ink-muted uppercase">
                  Telephone
                </dt>
                <dd className="mt-1 text-ink">{phone}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] tracking-[0.18em] text-ink-muted uppercase">
                  Gallery
                </dt>
                <dd className="mt-1 text-ink">{address}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] tracking-[0.18em] text-ink-muted uppercase">
                  Appointment Hours
                </dt>
                <dd className="mt-1 text-ink-muted">{hours}</dd>
              </div>
            </dl>
          </div>

          {/* Right column: Enquiry Form */}
          <div className="border border-rule bg-canvas p-6 sm:p-10 lg:col-span-7">
            <div className="border-b border-rule pb-4">
              <h3 className="font-serif text-2xl font-normal text-ink">
                {formTitle}
              </h3>
            </div>

            {submitted ? (
              <div className="py-10">
                <p className="eyebrow text-accent">Confirmation</p>
                <h4 className="mt-2 font-serif text-3xl font-light text-ink">
                  {successTitle}
                </h4>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
                  {successMessage}
                </p>
                <div className="mt-6 border-t border-rule pt-6 text-xs text-ink-muted">
                  Reference:{" "}
                  <span className="font-medium text-ink">{form.interest}</span> ·{" "}
                  <span>{form.email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 border border-ink px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:bg-ink hover:text-canvas"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-[0.7rem] font-medium tracking-[0.16em] text-ink-muted uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Layla Al Mansoor"
                      className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-[0.7rem] font-medium tracking-[0.16em] text-ink-muted uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="layla@example.com"
                      className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[0.7rem] font-medium tracking-[0.16em] text-ink-muted uppercase"
                    >
                      Telephone
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+971 50 000 0000"
                      className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-interest"
                      className="block text-[0.7rem] font-medium tracking-[0.16em] text-ink-muted uppercase"
                    >
                      Development of Interest
                    </label>
                    <select
                      id="enquiry-interest"
                      value={form.interest}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, interest: e.target.value }))
                      }
                      className="mt-2 w-full border-b border-rule bg-transparent py-2.5 text-sm text-ink focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {projectNames.map((name) => (
                        <option key={name} value={name} className="bg-canvas text-ink">
                          {name}
                        </option>
                      ))}
                      <option value="General Advisory" className="bg-canvas text-ink">
                        General Advisory
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[0.7rem] font-medium tracking-[0.16em] text-ink-muted uppercase"
                  >
                    Notes or Preferred Viewing Dates
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share preferred residence size, timeline, or private viewing window."
                    className="mt-2 w-full resize-none border-b border-rule bg-transparent py-2.5 text-sm text-ink placeholder:text-ink-muted/50 focus:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.7rem] text-ink-muted">
                    Client-side demonstration form; connect your CRM or endpoint in{" "}
                    <code className="font-mono text-ink">Contact.tsx</code>.
                  </p>
                  <button
                    type="submit"
                    className="border border-ink bg-ink px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-canvas uppercase transition-colors hover:border-accent hover:bg-accent"
                  >
                    {submitLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
