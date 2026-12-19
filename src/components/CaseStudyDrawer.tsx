"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, X } from "lucide-react";
import type { PortfolioContent, ProjectItem } from "@/data";
import { trapFocusInContainer } from "@/lib/focusTrap";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  labels: PortfolioContent["projects"]["drawerLabels"];
  onClose: () => void;
}

export function CaseStudyDrawer({
  project,
  labels,
  onClose,
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      trapFocusInContainer(dialogPanelRef.current, event);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogPanelRef}
        className="animate-drawer-enter flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5 sm:px-8">
          <div>
            <h2
              id="case-study-drawer-title"
              className="text-heading-step text-[var(--ink-primary)]"
            >
              {project.name}
            </h2>
            <p className="mt-1 text-sm-step font-medium text-[var(--accent-primary)]">
              {project.role}
            </p>
            <p className="mt-0.5 text-sm-step text-[var(--ink-muted)] tabular-nums">
              {project.category} · {project.period}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="space-y-8">
            <figure className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className={`object-cover ${
                    project.imagePosition === "center"
                      ? "object-center"
                      : "object-top"
                  }`}
                />
              </div>
              <figcaption className="border-t border-[var(--border-hairline)] px-4 py-2 text-sm-step text-[var(--ink-muted)]">
                {project.imageKindLabel} · {project.highlightMetric}
              </figcaption>
            </figure>

            <div>
              <h3 className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                {labels.context}
              </h3>
              <p className="mt-2 max-w-[65ch] text-body-step text-[var(--ink-secondary)]">
                {project.context}
              </p>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6">
              <h3 className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                {labels.contribution}
              </h3>
              <ul className="mt-3 list-disc space-y-2.5 pl-5 text-body-step text-[var(--ink-secondary)] marker:text-[var(--accent-primary)]">
                {project.contribution.map((item) => (
                  <li key={item} className="max-w-[62ch]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6">
              <h3 className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                {labels.stack}
              </h3>
              <p className="mt-2 text-body-step text-[var(--ink-secondary)]">
                {project.stack.join(" · ")}
              </p>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6">
              <h3 className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                {labels.result}
              </h3>
              <p className="mt-2 max-w-[65ch] text-body-step text-[var(--ink-secondary)]">
                {project.result}
              </p>
              {project.privacyOrAccessNote && (
                <p className="mt-3 border-l-2 border-[var(--border-strong)] pl-4 text-sm-step text-[var(--ink-muted)]">
                  {project.privacyOrAccessNote}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-6 py-4 sm:px-8">
          {project.links.length > 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm-step font-medium text-[var(--ink-muted)]">
                {labels.links}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-sm-step font-semibold text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm-step text-[var(--ink-muted)]">
              {labels.noExternalLink}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
