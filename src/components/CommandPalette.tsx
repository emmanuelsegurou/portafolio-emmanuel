"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { PortfolioContent, ProfileLensId, ProjectItem } from "@/data";
import { trapFocusInContainer } from "@/lib/focusTrap";

interface CommandPaletteProps {
  isOpen: boolean;
  content: PortfolioContent;
  activeLensId: ProfileLensId;
  onClose: () => void;
  onSelectLens: (lensId: ProfileLensId) => void;
  onOpenProject: (project: ProjectItem) => void;
  onNavigateSection: (sectionId: string) => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  meta: string;
  keywords: string;
  kind: "lens" | "section" | "project" | "cv" | "action";
  restoresFocus?: boolean;
  onSelect: () => void;
}

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function CommandPalette({
  isOpen,
  content,
  activeLensId,
  onClose,
  onSelectLens,
  onOpenProject,
  onNavigateSection,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogPanelRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLDivElement | null>>([]);
  const shouldRestoreFocusRef = useRef(true);
  const keyboardNavRef = useRef(false);

  const items = useMemo<CommandItem[]>(() => {
    const groups = content.commandPalette.groups;

    const lensItems: CommandItem[] = content.lenses.map((lens) => ({
      id: `lens-${lens.id}`,
      group: groups.lenses,
      label: `Cambiar a vista: ${lens.label}`,
      meta: lens.id === activeLensId ? "Activo" : lens.shortLabel,
      keywords: `${lens.label} ${lens.workbenchTitle} perfil lente filtro`,
      kind: "lens",
      onSelect: () => {
        onSelectLens(lens.id);
        onClose();
      },
    }));

    const sectionItems: CommandItem[] = [
      { id: "experiencia", label: content.nav.experience, meta: "Universidad EAFIT" },
      { id: "arquitectura", label: content.nav.architecture, meta: "Paso a paso" },
      { id: "proyectos", label: content.nav.projects, meta: "Historias completas" },
      { id: "stack", label: content.nav.skills, meta: "Herramientas" },
      { id: "formacion", label: content.nav.education, meta: "SENA, Estud-IA, Platzi" },
      { id: "contacto", label: content.nav.contact, meta: "Correo, enlaces y hojas de vida" },
    ].map((sec) => ({
      id: `sec-${sec.id}`,
      group: groups.sections,
      label: sec.label,
      meta: sec.meta,
      keywords: `${sec.label} ${sec.meta} seccion ir`,
      kind: "section",
      restoresFocus: false,
      onSelect: () => {
        shouldRestoreFocusRef.current = false;
        onClose();
        onNavigateSection(sec.id);
      },
    }));

    const projectItems: CommandItem[] = content.projects.items.map((project) => ({
      id: `proj-${project.id}`,
      group: groups.projects,
      label: project.name,
      meta: project.category,
      keywords: `${project.name} ${project.category} ${project.stack.join(" ")}`,
      kind: "project",
      restoresFocus: false,
      onSelect: () => {
        shouldRestoreFocusRef.current = false;
        onClose();
        onOpenProject(project);
      },
    }));

    const cvItems: CommandItem[] = content.cvDocuments.map((doc) => ({
      id: `cv-${doc.id}`,
      group: groups.cvs,
      label: `Descargar ${doc.label}`,
      meta: doc.filename,
      keywords: `cv pdf descargar hoja de vida ${doc.label} ${doc.focusSummary}`,
      kind: "cv",
      onSelect: () => {
        const anchor = document.createElement("a");
        anchor.href = doc.href;
        anchor.download = doc.filename;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        onClose();
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: groups.actions,
        label: "Copiar correo electrónico",
        meta: content.identity.email,
        keywords: "correo email copiar contacto gmail",
        kind: "action",
        onSelect: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "action-github",
        group: groups.actions,
        label: "Abrir GitHub",
        meta: content.identity.githubDisplay,
        keywords: "github repositorios codigo",
        kind: "action",
        onSelect: () => {
          window.open(content.identity.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "action-linkedin",
        group: groups.actions,
        label: "Abrir LinkedIn",
        meta: content.identity.linkedinDisplay,
        keywords: "linkedin perfil red profesional",
        kind: "action",
        onSelect: () => {
          window.open(content.identity.linkedinUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [
      ...lensItems,
      ...cvItems,
      ...projectItems,
      ...sectionItems,
      ...actionItems,
    ];
  }, [
    content,
    activeLensId,
    onClose,
    onCopyEmail,
    onNavigateSection,
    onOpenProject,
    onSelectLens,
  ]);

  const filteredItems = useMemo(() => {
    const normalized = normalizeSearchText(query.trim());
    if (!normalized) return items;
    return items.filter(
      (item) =>
        normalizeSearchText(item.label).includes(normalized) ||
        normalizeSearchText(item.meta).includes(normalized) ||
        normalizeSearchText(item.keywords).includes(normalized)
    );
  }, [items, query]);

  const safeActiveIndex =
    filteredItems.length === 0
      ? 0
      : Math.min(activeIndex, filteredItems.length - 1);

  const activeItem = filteredItems[safeActiveIndex];

  useEffect(() => {
    if (!isOpen) return;

    shouldRestoreFocusRef.current = true;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      trapFocusInContainer(dialogPanelRef.current, event);
    };

    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", handleGlobalKeyDown);
      document.body.style.overflow = previousOverflow;
      if (
        shouldRestoreFocusRef.current &&
        previouslyFocused &&
        document.contains(previouslyFocused)
      ) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!keyboardNavRef.current) return;
    keyboardNavRef.current = false;
    optionRefs.current[safeActiveIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [safeActiveIndex]);

  if (!isOpen) return null;

  const grouped = filteredItems.reduce<
    Array<{
      group: string;
      entries: Array<{ item: CommandItem; flatIndex: number }>;
    }>
  >((acc, item, flatIndex) => {
    const existing = acc.find((g) => g.group === item.group);
    if (existing) {
      existing.entries.push({ item, flatIndex });
    } else {
      acc.push({ group: item.group, entries: [{ item, flatIndex }] });
    }
    return acc;
  }, []);

  const renderIcon = (kind: CommandItem["kind"]) => {
    switch (kind) {
      case "lens":
        return <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case "project":
        return <FolderKanban className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case "cv":
        return <Download className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case "action":
        return <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />;
      default:
        return <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Paleta de comandos"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogPanelRef}
        className="animate-panel-enter w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls="command-palette-listbox"
            aria-activedescendant={
              activeItem ? `cmd-option-${activeItem.id}` : undefined
            }
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                if (filteredItems.length > 0) {
                  keyboardNavRef.current = true;
                  setActiveIndex((prev) => (prev + 1) % filteredItems.length);
                }
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                if (filteredItems.length > 0) {
                  keyboardNavRef.current = true;
                  setActiveIndex(
                    (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
                  );
                }
              } else if (event.key === "Enter") {
                event.preventDefault();
                activeItem?.onSelect();
              }
            }}
            placeholder={content.commandPalette.placeholder}
            aria-label="Buscar comandos, proyectos o CVs"
            className="w-full bg-transparent text-body-step text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar paleta de comandos"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--ink-muted)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          id="command-palette-listbox"
          role="listbox"
          aria-label="Comandos disponibles"
          className="max-h-[60vh] overflow-y-auto p-2"
        >
          {grouped.length === 0 ? (
            <p className="px-4 py-8 text-center text-body-step text-[var(--ink-muted)]">
              {content.commandPalette.emptyState}
            </p>
          ) : (
            grouped.map((section, groupIdx) => {
              const groupHeadingId = `cmd-group-${groupIdx}`;
              return (
                <div
                  key={section.group}
                  role="group"
                  aria-labelledby={groupHeadingId}
                  className="mb-2 last:mb-0"
                >
                  <p
                    id={groupHeadingId}
                    className="px-3 py-1.5 text-sm-step font-semibold text-[var(--ink-muted)]"
                  >
                    {section.group}
                  </p>
                  <div>
                    {section.entries.map(({ item, flatIndex }) => {
                      const isHighlighted = flatIndex === safeActiveIndex;
                      return (
                        <div
                          key={item.id}
                          id={`cmd-option-${item.id}`}
                          ref={(el) => {
                            optionRefs.current[flatIndex] = el;
                          }}
                          role="option"
                          aria-selected={isHighlighted}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.onSelect}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-100 ${
                            isHighlighted
                              ? "bg-[var(--surface-tint)] text-[var(--accent-strong)]"
                              : "text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={
                                isHighlighted
                                  ? "text-[var(--accent-primary)]"
                                  : "text-[var(--ink-muted)]"
                              }
                            >
                              {item.id === "action-copy-email" ? (
                                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                              ) : (
                                renderIcon(item.kind)
                              )}
                            </span>
                            <span className="truncate text-sm-step font-medium">
                              {item.label}
                            </span>
                          </span>
                          <span className="hidden shrink-0 text-sm-step text-[var(--ink-muted)] sm:inline">
                            {item.meta}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-4 py-2.5 text-sm-step text-[var(--ink-muted)]">
          <span>Flechas para moverte · Enter para ejecutar</span>
          <span className="font-mono text-mono-tech">{content.commandPalette.closeHint}</span>
        </div>
      </div>
    </div>
  );
}
