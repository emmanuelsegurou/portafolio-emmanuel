"use client";

import { useRef } from "react";
import { ShieldCheck, Wrench } from "lucide-react";
import type { ArchitectureDiagram, PortfolioContent } from "@/data";
import { BlueprintSchematic } from "./BlueprintSchematic";

interface ArchitectureExplorerProps {
  architecture: PortfolioContent["architecture"];
  activeDiagramId: string;
  activeNodeId: string;
  onSelectDiagram: (diagramId: string) => void;
  onSelectNode: (diagramId: string, nodeId: string) => void;
}

export function ArchitectureExplorer({
  architecture,
  activeDiagramId,
  activeNodeId,
  onSelectDiagram,
  onSelectNode,
}: ArchitectureExplorerProps) {
  const activeDiagram: ArchitectureDiagram =
    architecture.diagrams.find((d) => d.id === activeDiagramId) ??
    architecture.diagrams[0];

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleDiagramTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = architecture.diagrams.length;
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      onSelectDiagram(architecture.diagrams[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeNode =
    activeDiagram.nodes.find((n) => n.id === activeNodeId) ??
    activeDiagram.nodes[0];

  return (
    <section
      id="arquitectura"
      className="border-b border-[var(--border-hairline)] bg-[var(--surface-band)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5">
          <div className="max-w-2xl">
            <h2 className="text-heading-step text-[var(--ink-primary)]">
              {architecture.heading}
            </h2>
            <p className="mt-2 max-w-[62ch] text-body-step text-[var(--ink-secondary)]">
              {architecture.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar arquitectura interactiva"
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-1"
          >
            {architecture.diagrams.map((diagram, index) => {
              const isSelected = diagram.id === activeDiagram.id;
              return (
                <button
                  key={diagram.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`arch-tab-${diagram.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="arch-diagram-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectDiagram(diagram.id)}
                  onKeyDown={(event) => handleDiagramTabKeyDown(event, index)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm-step font-medium transition-[background-color,color] duration-150 ease-out ${
                    isSelected
                      ? "bg-[var(--surface-subtle)] text-[var(--accent-primary)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {diagram.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="arch-diagram-panel"
          role="tabpanel"
          aria-labelledby={`arch-tab-${activeDiagram.id}`}
          key={activeDiagram.id}
          className="animate-panel-enter mt-8 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-elevated)]"
        >
          <div className="border-b border-[var(--border-hairline)] px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
              <h3 className="font-display text-body-step font-bold text-[var(--ink-primary)]">
                {activeDiagram.title}
              </h3>
              <span className="text-sm-step text-[var(--ink-muted)]">
                {activeDiagram.scopeNote}
              </span>
            </div>
            <p className="mt-2 max-w-[65ch] text-body-step text-[var(--ink-secondary)]">
              {activeDiagram.summary}
            </p>
          </div>

          <BlueprintSchematic
            diagram={activeDiagram}
            activeNodeId={activeNode.id}
            onSelectNode={(nodeId) => onSelectNode(activeDiagram.id, nodeId)}
            ariaLabel={`Nodos de arquitectura: ${activeDiagram.title}`}
          />

          <div
            key={activeNode.id}
            className="animate-panel-enter grid gap-6 border-t border-[var(--border-hairline)] px-6 py-6 sm:px-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <p className="text-sm-step font-semibold text-[var(--accent-primary)]">
                {activeNode.layer}
              </p>
              <h4 className="mt-1 font-display text-body-step font-bold text-[var(--ink-primary)]">
                {activeNode.title}
              </h4>
              <p className="mt-2 text-body-step text-[var(--ink-secondary)]">
                {activeNode.summary}
              </p>
              <p className="mt-3 text-mono-tech text-[var(--ink-muted)]">
                {architecture.techLabel}: {activeNode.technologies.join(" · ")}
              </p>
            </div>

            <div className="grid gap-6 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-2 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <div className="flex items-center gap-2 text-sm-step font-semibold text-[var(--ink-primary)]">
                  <Wrench
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{architecture.decisionLabel}</span>
                </div>
                <p className="mt-2 text-body-step text-[var(--ink-secondary)]">
                  {activeNode.engineeringDecision}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm-step font-semibold text-[var(--ink-primary)]">
                  <ShieldCheck
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{architecture.safeguardLabel}</span>
                </div>
                <p className="mt-2 text-body-step text-[var(--ink-secondary)]">
                  {activeNode.safeguard}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-6 py-4 sm:px-8">
            <p className="text-sm-step font-medium text-[var(--ink-secondary)] tabular-nums">
              Resultado logrado: {activeDiagram.outcome}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
