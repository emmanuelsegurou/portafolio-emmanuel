import type { PortfolioContent, ProfileLensConfig, SkillCategory } from "@/data";

interface SkillsSectionProps {
  skills: PortfolioContent["skills"];
  orderedCategories: SkillCategory[];
  activeLens: ProfileLensConfig;
}

export function SkillsSection({
  skills,
  orderedCategories,
  activeLens,
}: SkillsSectionProps) {
  return (
    <section
      id="stack"
      className="border-b border-[var(--border-hairline)] bg-[var(--surface-canvas)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-heading-step text-[var(--ink-primary)]">
            {skills.heading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-body-step text-[var(--ink-secondary)]">
            {skills.intro}
          </p>
        </div>

        <div
          key={`skills-${activeLens.id}`}
          className="animate-panel-enter mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]"
        >
          {orderedCategories.map((category, index) => {
            const isPrimary = index === 0;
            return (
              <div
                key={category.id}
                className={`grid gap-4 py-6 lg:grid-cols-12 lg:gap-10 ${
                  isPrimary
                    ? "border-l-2 border-l-[var(--accent-primary)] pl-5"
                    : "border-l-2 border-l-transparent pl-5"
                }`}
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-body-step font-bold text-[var(--ink-primary)]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-sm-step text-[var(--ink-muted)]">
                    {category.description}
                  </p>
                </div>

                <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:col-span-8">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-body-step text-[var(--ink-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
