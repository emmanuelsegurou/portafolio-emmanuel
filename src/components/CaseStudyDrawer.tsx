"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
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
  const [selection, setSelection] = useState<{
    projectId: string;
    index: number;
  }>({ projectId: "", index: 0 });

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

  const gallery =
    project.gallery && project.gallery.length > 0 ? project.gallery : null;
  const activeIndex =
    gallery && selection.projectId === project.id
      ? Math.min(selection.index, gallery.length - 1)
      : 0;
  const activeItem = gallery ? gallery[activeIndex] : null;
  const displaySrc = activeItem ? activeItem.src : project.imageSrc;
  const displayAlt = activeItem ? activeItem.alt : project.imageAlt;
  const displayCaption = activeItem
    ? `${activeItem.caption} (${activeIndex + 1}/${gallery!.length})`
    : `${project.imageKindLabel} · ${project.highlightMetric}`;

  const goToSlide = (nextIndex: number) => {
    if (!gallery) return;
    const wrapped = (nextIndex + gallery.length) % gallery.length;
    setSelection({ projectId: project.id, index: wrapped });
  };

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
                  src={displaySrc}
                  alt={displayAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className={`object-cover ${
                    project.imagePosition === "center" && !activeItem
                      ? "object-center"
                      : "object-top"
                  }`}
                />
                {gallery && gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => goToSlide(activeIndex - 1)}
                      aria-label="Captura anterior"
                      className="absolute left-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]/90 text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlide(activeIndex + 1)}
                      aria-label="Siguiente captura"
                      className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]/90 text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
              <figcaption className="border-t border-[var(--border-hairline)] px-4 py-2 text-sm-step text-[var(--ink-muted)]">
                {displayCaption}
              </figcaption>
              {gallery && gallery.length > 1 && (
                <div
                  className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-4 py-3"
                  role="tablist"
                  aria-label="Capturas del proyecto"
                >
                  {gallery.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.src}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() =>
                          setSelection({ projectId: project.id, index: idx })
                        }
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                          isActive
                            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]"
                            : "border-[var(--border-strong)] bg-[var(--surface-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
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
