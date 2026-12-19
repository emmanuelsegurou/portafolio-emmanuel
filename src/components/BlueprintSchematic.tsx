"use client";

import { Fragment } from "react";
import type { ArchitectureDiagram } from "@/data";

interface BlueprintSchematicProps {
  diagram: ArchitectureDiagram;
  activeNodeId: string;
  onSelectNode: (nodeId: string) => void;
  ariaLabel: string;
  compact?: boolean;
}

export function BlueprintSchematic({
  diagram,
  activeNodeId,
  onSelectNode,
  ariaLabel,
  compact = false,
}: BlueprintSchematicProps) {
  const activeIndex = Math.max(
    0,
    diagram.nodes.findIndex((node) => node.id === activeNodeId)
  );

  return (
    <div
      className={`blueprint-grid-bg relative overflow-hidden ${
        compact ? "px-4 py-4 sm:px-6 sm:py-5" : "px-5 py-6 sm:px-7 sm:py-7"
      }`}
    >
      <div
        role="list"
        aria-label={ariaLabel}
        className="relative flex flex-col items-stretch lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch"
      >
        {diagram.nodes.map((node, index) => {
          const isSelected = node.id === activeNodeId;
          const isReached = index <= activeIndex;
          const isConnectorActive = index < activeIndex;
          const isLast = index === diagram.nodes.length - 1;
          const stepNumber = String(index + 1).padStart(2, "0");

          return (
            <Fragment key={node.id}>
              <div role="listitem" className="flex min-w-0">
                <button
                  type="button"
                  onClick={() => onSelectNode(node.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex w-full min-w-0 flex-col justify-between rounded-xl border text-left transition-[background-color,border-color] duration-150 ease-out ${
                    compact ? "px-3.5 py-3" : "px-4 py-4"
                  } ${
                    isSelected
                      ? "border-[var(--accent-primary)] bg-[var(--surface-tint)]"
                      : "border-[var(--border-strong)] bg-[var(--surface-elevated)] hover:border-[var(--accent-primary)]"
                  }`}
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className={`hidden h-2 w-2 rounded-full border lg:absolute lg:top-1/2 lg:-left-[5px] lg:block lg:-translate-y-1/2 ${
                        isReached
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]"
                          : "border-[var(--border-strong)] bg-[var(--surface-elevated)]"
                      }`}
                    />
                  )}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`hidden h-2 w-2 rounded-full border lg:absolute lg:top-1/2 lg:-right-[5px] lg:block lg:-translate-y-1/2 ${
                        isConnectorActive || isSelected
                          ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]"
                          : "border-[var(--border-strong)] bg-[var(--surface-elevated)]"
                      }`}
                    />
                  )}

                  <div className="flex min-w-0 items-center justify-between gap-2 lg:flex-col lg:items-start lg:gap-0.5">
                    <span
                      className={`shrink-0 text-mono-tech font-semibold tabular-nums ${
                        isSelected
                          ? "text-[var(--accent-primary)]"
                          : "text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      {stepNumber}
                    </span>
                    <span className="text-sm-step text-[var(--ink-muted)]">
                      {node.layer}
                    </span>
                  </div>

                  <span className="mt-2 block font-display text-body-step font-semibold leading-snug text-[var(--ink-primary)]">
                    {node.title}
                  </span>
                </button>
              </div>

              {!isLast && (
                <>
                  <div
                    aria-hidden="true"
                    className="hidden shrink-0 flex-col items-center justify-center px-1.5 lg:flex xl:px-2"
                  >
                    <svg
                      viewBox="0 0 56 24"
                      className="h-6 w-11 overflow-visible xl:w-14"
                      fill="none"
                    >
                      <line
                        x1="2"
                        y1="12"
                        x2="46"
                        y2="12"
                        stroke={
                          isConnectorActive
                            ? "var(--accent-primary)"
                            : "var(--border-strong)"
                        }
                        strokeWidth={isConnectorActive ? "2" : "1.5"}
                        strokeDasharray={isConnectorActive ? undefined : "4 3"}
                      />
                      <path
                        d="M43 7.5L51 12L43 16.5"
                        stroke={
                          isConnectorActive
                            ? "var(--accent-primary)"
                            : "var(--border-strong)"
                        }
                        strokeWidth={isConnectorActive ? "2" : "1.5"}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {node.protocol && (
                      <span className="mt-0.5 text-center text-sm-step whitespace-nowrap text-[var(--ink-muted)]">
                        {node.protocol}
                      </span>
                    )}
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center gap-2 py-1 lg:hidden"
                  >
                    <svg
                      viewBox="0 0 20 26"
                      className="h-6 w-5 shrink-0"
                      fill="none"
                    >
                      <line
                        x1="10"
                        y1="1"
                        x2="10"
                        y2="19"
                        stroke={
                          isConnectorActive
                            ? "var(--accent-primary)"
                            : "var(--border-strong)"
                        }
                        strokeWidth={isConnectorActive ? "2" : "1.5"}
                        strokeDasharray={isConnectorActive ? undefined : "3 3"}
                      />
                      <path
                        d="M6 16.5L10 22.5L14 16.5"
                        stroke={
                          isConnectorActive
                            ? "var(--accent-primary)"
                            : "var(--border-strong)"
                        }
                        strokeWidth={isConnectorActive ? "2" : "1.5"}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {node.protocol && (
                      <span className="text-sm-step text-[var(--ink-muted)]">
                        {node.protocol}
                      </span>
                    )}
                  </div>
                </>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
