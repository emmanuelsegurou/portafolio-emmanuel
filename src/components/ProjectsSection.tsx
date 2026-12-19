"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioContent, ProfileLensConfig, ProjectItem } from "@/data";

interface ProjectsSectionProps {
  projectsContent: PortfolioContent["projects"];
  orderedProjects: ProjectItem[];
  activeLens: ProfileLensConfig;
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  projectsContent,
  orderedProjects,
  activeLens,
  onOpenProject,
}: ProjectsSectionProps) {
  const coreProjects = orderedProjects.filter((p) => !p.isFreelance);
  const freelanceProjects = orderedProjects.filter((p) => p.isFreelance);

  const renderCard = (project: ProjectItem, isSpotlight = false) => {
    const primaryLink = project.links[0];
    const objectPos =
      project.imagePosition === "center" ? "object-center" : "object-top";

    return (
      <article
        key={project.id}
        className={`group overflow-hidden rounded-2xl border bg-[var(--surface-elevated)] transition-[border-color,transform] duration-200 ease-out hover:-translate-y-0.5 ${
          isSpotlight
            ? "border-[var(--accent-primary)]/45 md:col-span-2 md:grid md:grid-cols-12"
            : "flex flex-col border-[var(--border-hairline)] hover:border-[var(--border-strong)]"
        }`}
      >
        <button
          type="button"
          onClick={() => onOpenProject(project)}
          aria-label={`Abrir caso de estudio: ${project.name}`}
          className={`relative block w-full overflow-hidden bg-[var(--surface-subtle)] text-left ${
            isSpotlight
              ? "border-b border-[var(--border-hairline)] md:col-span-7 md:border-r md:border-b-0"
              : "border-b border-[var(--border-hairline)]"
          }`}
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              sizes={
                isSpotlight
                  ? "(max-width: 768px) 100vw, 680px"
                  : "(max-width: 768px) 100vw, 560px"
              }
              className={`object-cover ${objectPos} transition-transform duration-300 ease-out group-hover:scale-[1.02]`}
            />
          </div>
        </button>

        <div
          className={`flex flex-1 flex-col p-5 sm:p-6 ${
            isSpotlight ? "md:col-span-5 md:justify-center md:p-8" : ""
          }`}
        >
          <p className="text-sm-step text-[var(--ink-muted)]">
            {project.imageKindLabel} ·{" "}
            <span className="font-mono text-[var(--accent-primary)]">
              {project.highlightMetric}
            </span>
          </p>

          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="mt-2 text-left"
          >
            <h3 className="font-display text-body-step font-bold text-[var(--ink-primary)] transition-colors duration-150 group-hover:text-[var(--accent-primary)]">
              {project.name}
            </h3>
          </button>

          <p className="mt-2 text-body-step text-[var(--ink-secondary)]">
            {project.cardSummary}
          </p>

          <p className="mt-3 text-mono-tech text-[var(--ink-muted)]">
            {project.stack.slice(0, 4).join(" · ")}
          </p>

          <div className="mt-auto pt-5">
            <div className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                className="inline-flex items-center gap-1.5 text-sm-step font-semibold text-[var(--accent-primary)] transition-colors duration-150 hover:text-[var(--accent-strong)]"
              >
                <span>Ver historia</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {primaryLink && (
                <a
                  href={primaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm-step font-medium text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
                >
                  <span>{primaryLink.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="proyectos"
      className="border-b border-[var(--border-hairline)] bg-[var(--surface-canvas)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-heading-step text-[var(--ink-primary)]">
            {projectsContent.heading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-body-step text-[var(--ink-secondary)]">
            {projectsContent.intro}
          </p>
        </div>

        <div
          key={`core-${activeLens.id}`}
          className="animate-panel-enter mt-10 grid gap-6 md:grid-cols-2"
        >
          {coreProjects.map((project, index) => renderCard(project, index === 0))}
        </div>

        <div className="mt-14 border-t border-[var(--border-hairline)] pt-10">
          <h3 className="font-display text-body-step font-bold text-[var(--ink-primary)]">
            {projectsContent.freelanceGroupHeading}
          </h3>
          <div
            key={`freelance-${activeLens.id}`}
            className="animate-panel-enter mt-5 grid gap-6 md:grid-cols-2"
          >
            {freelanceProjects.map((project) => renderCard(project, false))}
          </div>
        </div>
      </div>
    </section>
  );
}
