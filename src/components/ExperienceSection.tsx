import type { EafitAchievement, PortfolioContent, ProfileLensConfig } from "@/data";
import { EafitInteractiveLab } from "./EafitInteractiveLab";

interface ExperienceSectionProps {
  experience: PortfolioContent["experience"];
  orderedAchievements: EafitAchievement[];
  activeLens: ProfileLensConfig;
}

export function ExperienceSection({
  experience,
  orderedAchievements,
  activeLens,
}: ExperienceSectionProps) {
  const { eafit } = experience;

  return (
    <section
      id="experiencia"
      className="border-b border-[var(--border-hairline)] bg-[var(--surface-band)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-heading-step text-[var(--ink-primary)]">
              {eafit.organization}
            </h2>
            <p className="mt-1.5 text-body-step font-medium text-[var(--accent-primary)]">
              {eafit.role}
            </p>
            <p className="mt-2 max-w-[60ch] text-body-step text-[var(--ink-secondary)]">
              {experience.intro}
            </p>
          </div>

          <div className="text-sm-step text-[var(--ink-muted)] lg:text-right">
            <p className="font-medium text-[var(--ink-secondary)] tabular-nums">
              {eafit.period}
            </p>
            <p className="mt-0.5">{eafit.location}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div
            key={`eafit-${activeLens.id}`}
            className="animate-panel-enter divide-y divide-[var(--border-hairline)] lg:col-span-5"
          >
            {orderedAchievements.map((item, index) => {
              const isPrimaryForLens = index === 0;
              return (
                <article
                  key={item.id}
                  className={`py-5 first:pt-0 last:pb-0 ${
                    isPrimaryForLens
                      ? "border-l-2 border-l-[var(--accent-primary)] pl-4"
                      : "border-l-2 border-l-transparent pl-4"
                  }`}
                >
                  <p className="font-mono text-sm-step font-semibold text-[var(--accent-primary)] tabular-nums">
                    {item.metric}
                  </p>
                  <h3 className="mt-1 font-display text-body-step font-bold text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-body-step text-[var(--ink-secondary)]">
                    {item.summary}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <EafitInteractiveLab activeLensId={activeLens.id} />
            <p className="mt-4 text-sm-step text-[var(--ink-muted)]">
              {eafit.ndaNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
