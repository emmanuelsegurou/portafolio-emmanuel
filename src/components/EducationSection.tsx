import type { PortfolioContent } from "@/data";

interface EducationSectionProps {
  education: PortfolioContent["education"];
}

export function EducationSection({ education }: EducationSectionProps) {
  const { degree, complementary, languages } = education;

  return (
    <section
      id="formacion"
      className="border-b border-[var(--border-hairline)] bg-[var(--surface-band)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-heading-step text-[var(--ink-primary)]">
            {education.heading}
          </h2>
          <p className="mt-2 max-w-[62ch] text-body-step text-[var(--ink-secondary)]">
            {education.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-10 border-t border-[var(--border-hairline)] pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <article className="border-l-2 border-[var(--accent-primary)] pl-5">
              <p className="text-sm-step font-semibold text-[var(--accent-primary)] tabular-nums">
                {degree.period}
              </p>
              <h3 className="mt-1 font-display text-body-step font-bold text-[var(--ink-primary)]">
                {degree.title}
              </h3>
              <p className="mt-1 text-body-step font-medium text-[var(--ink-secondary)]">
                {degree.institution}
              </p>
              <p className="mt-3 max-w-[60ch] text-body-step text-[var(--ink-muted)] tabular-nums">
                {degree.details}
              </p>
            </article>

            <div className="mt-10 border-t border-[var(--border-hairline)] pt-8">
              <h3 className="font-display text-body-step font-bold text-[var(--ink-primary)]">
                {education.languagesHeading}
              </h3>
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="text-body-step font-semibold text-[var(--ink-primary)]">
                    {languages.spanishLabel}: {languages.spanishLevel}
                  </dt>
                </div>
                <div>
                  <dt className="text-body-step font-semibold text-[var(--ink-primary)]">
                    {languages.englishLabel}: {languages.englishLevel}
                  </dt>
                  <dd className="mt-1 text-body-step text-[var(--ink-secondary)] tabular-nums">
                    {languages.englishDetail}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-body-step font-bold text-[var(--ink-primary)]">
              {education.complementaryHeading}
            </h3>

            <div className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
              {complementary.map((item) => (
                <article
                  key={item.id}
                  className={`py-6 first:pt-5 last:pb-0 ${
                    item.highlight
                      ? "border-l-2 border-l-[var(--accent-primary)] bg-[var(--surface-tint)] px-5"
                      : "border-l-2 border-l-transparent pl-5"
                  }`}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h4 className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                      {item.institution}
                    </h4>
                    <span className="shrink-0 text-sm-step font-medium text-[var(--ink-muted)] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-body-step font-medium text-[var(--accent-primary)]">
                    {item.title}
                  </p>
                  <p className="mt-2 max-w-[62ch] text-body-step text-[var(--ink-secondary)]">
                    {item.details}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
