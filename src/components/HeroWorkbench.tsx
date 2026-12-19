"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import type {
  ArchitectureDiagram,
  PortfolioContent,
  ProfileLensConfig,
  ProfileLensId,
  ProjectItem,
} from "@/data";
import { BlueprintSchematic } from "./BlueprintSchematic";

interface HeroWorkbenchProps {
  identity: Pick<
    PortfolioContent["identity"],
    "fullName" | "location" | "photoSrc" | "photoAlt"
  >;
  lenses: ProfileLensConfig[];
  activeLens: ProfileLensConfig;
  activeDiagram: ArchitectureDiagram;
  activeNodeId: string;
  featuredProject: ProjectItem;
  onSelectLens: (lensId: ProfileLensId) => void;
  onSelectNode: (diagramId: string, nodeId: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  onInspectFullArchitecture: () => void;
}

export function HeroWorkbench({
  identity,
  lenses,
  activeLens,
  activeDiagram,
  activeNodeId,
  featuredProject,
  onSelectLens,
  onSelectNode,
  onOpenProject,
  onInspectFullArchitecture,
}: HeroWorkbenchProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeNode =
    activeDiagram.nodes.find((node) => node.id === activeNodeId) ??
    activeDiagram.nodes[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % lenses.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + lenses.length) % lenses.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lenses.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      onSelectLens(lenses[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="inicio"
      className="studio-grid-bg relative border-b border-[var(--border-hairline)] pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <h1
            key={activeLens.id}
            className="animate-panel-enter max-w-5xl font-display text-[clamp(2.25rem,5.2vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--ink-primary)]"
          >
            {activeLens.heroHeadline}
          </h1>

          <div className="mt-5 flex max-w-2xl flex-col items-center gap-3.5 sm:flex-row sm:text-left">
            <Image
              src={identity.photoSrc}
              alt={identity.photoAlt}
              width={56}
              height={56}
              priority
              className="h-14 w-14 shrink-0 rounded-xl border border-[var(--border-strong)] object-cover object-center"
            />
            <div>
              <p className="text-body-step text-[var(--ink-secondary)]">
                {activeLens.heroSummary}
              </p>
              <p className="mt-0.5 text-sm-step text-[var(--ink-muted)]">
                {identity.fullName} · {identity.location}
              </p>
            </div>
          </div>

          <div className="mt-6 flex w-full flex-col items-center justify-center gap-3.5 lg:flex-row lg:flex-wrap">
            <div
              role="tablist"
              aria-label="Selector de lente por perfil"
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-1"
            >
              {lenses.map((lens, index) => {
                const isSelected = lens.id === activeLens.id;
                return (
                  <button
                    key={lens.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`lens-tab-${lens.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="hero-workbench-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => onSelectLens(lens.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`rounded-lg px-3.5 py-2 text-sm-step font-medium transition-[background-color,color] duration-150 ease-out ${
                      isSelected
                        ? "bg-[var(--surface-subtle)] text-[var(--accent-primary)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>

            <a
              href={activeLens.cvHref}
              download={activeLens.cvFilename}
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm-step font-semibold text-[var(--accent-ink)] transition-[background-color,transform] duration-150 ease-out hover:bg-[var(--accent-hover)] active:translate-y-px"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{activeLens.ctaLabel}</span>
            </a>
          </div>
        </div>

        <div
          id="hero-workbench-panel"
          role="tabpanel"
          aria-labelledby={`lens-tab-${activeLens.id}`}
          key={`blueprint-${activeLens.id}`}
          className="animate-panel-enter mt-8 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)]"
        >
          <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0">
              <p className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                {activeDiagram.title}
              </p>
              <p className="mt-0.5 text-sm-step text-[var(--ink-muted)]">
                {activeDiagram.scopeNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenProject(featuredProject)}
              className="inline-flex w-fit shrink-0 items-center gap-1.5 text-sm-step font-medium text-[var(--accent-primary)] transition-colors duration-150 hover:text-[var(--accent-strong)]"
            >
              <span>Proyecto recomendado: {featuredProject.name}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <BlueprintSchematic
            diagram={activeDiagram}
            activeNodeId={activeNode.id}
            onSelectNode={(nodeId) => onSelectNode(activeDiagram.id, nodeId)}
            ariaLabel={`Blueprint interactivo: ${activeDiagram.title}`}
            compact
          />

          <div
            key={activeNode.id}
            className="animate-panel-enter flex flex-col gap-3.5 border-t border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
          >
            <div className="min-w-0">
              <p className="text-body-step text-[var(--ink-secondary)]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  {activeNode.title}:
                </strong>{" "}
                {activeNode.summary}
              </p>
              <p className="mt-1 text-mono-tech text-[var(--ink-muted)]">
                {activeNode.technologies.join(" · ")}
              </p>
            </div>

            <button
              type="button"
              onClick={onInspectFullArchitecture}
              className="inline-flex w-fit shrink-0 items-center gap-1.5 text-sm-step font-semibold text-[var(--accent-primary)] transition-colors duration-150 hover:text-[var(--accent-strong)]"
            >
              <span>Ver paso a paso</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
