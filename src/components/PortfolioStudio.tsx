"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Check } from "lucide-react";
import type { PortfolioContent, ProfileLensId, ProjectItem } from "@/data";
import { copyTextToClipboard } from "@/lib/clipboard";
import { Header } from "./Header";
import { HeroWorkbench } from "./HeroWorkbench";
import { ExperienceSection } from "./ExperienceSection";
import { ArchitectureExplorer } from "./ArchitectureExplorer";
import { ProjectsSection } from "./ProjectsSection";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { SkillsSection } from "./SkillsSection";
import { EducationSection } from "./EducationSection";
import { ContactFooter } from "./ContactFooter";
import { CommandPalette } from "./CommandPalette";

interface PortfolioStudioProps {
  content: PortfolioContent;
}

function orderByIds<T extends { id: string }>(items: T[], order: string[]): T[] {
  const rank = new Map(order.map((id, idx) => [id, idx]));
  return [...items].sort((a, b) => {
    const ra = rank.get(a.id) ?? Number.MAX_SAFE_INTEGER;
    const rb = rank.get(b.id) ?? Number.MAX_SAFE_INTEGER;
    return ra - rb;
  });
}

export function PortfolioStudio({ content }: PortfolioStudioProps) {
  const [activeLensId, setActiveLensId] = useState<ProfileLensId>("general");
  const [activeDiagramId, setActiveDiagramId] = useState<string>(
    content.lenses[0].defaultArchitectureId
  );
  const [selectedNodeByDiagram, setSelectedNodeByDiagram] = useState<
    Record<string, string>
  >({});
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastState, setToastState] = useState<{
    message: string;
    ok: boolean;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const activeLens = useMemo(
    () =>
      content.lenses.find((lens) => lens.id === activeLensId) ??
      content.lenses[0],
    [content.lenses, activeLensId]
  );

  const orderedAchievements = useMemo(
    () =>
      orderByIds(
        content.experience.eafit.achievements,
        activeLens.achievementOrder
      ),
    [content.experience.eafit.achievements, activeLens.achievementOrder]
  );

  const orderedProjects = useMemo(
    () => orderByIds(content.projects.items, activeLens.projectOrder),
    [content.projects.items, activeLens.projectOrder]
  );

  const orderedSkillCategories = useMemo(
    () => orderByIds(content.skills.categories, activeLens.skillCategoryOrder),
    [content.skills.categories, activeLens.skillCategoryOrder]
  );

  const featuredProject = useMemo(
    () =>
      content.projects.items.find(
        (project) => project.id === activeLens.featuredProjectId
      ) ?? orderedProjects[0],
    [content.projects.items, activeLens.featuredProjectId, orderedProjects]
  );

  const heroDiagram = useMemo(
    () =>
      content.architecture.diagrams.find(
        (diagram) => diagram.id === activeLens.defaultArchitectureId
      ) ?? content.architecture.diagrams[0],
    [content.architecture.diagrams, activeLens.defaultArchitectureId]
  );

  const handleSelectNode = useCallback((diagramId: string, nodeId: string) => {
    setSelectedNodeByDiagram((prev) => ({
      ...prev,
      [diagramId]: nodeId,
    }));
  }, []);

  const heroActiveNodeId =
    selectedNodeByDiagram[heroDiagram.id] ?? heroDiagram.nodes[0].id;

  const explorerDiagram = useMemo(
    () =>
      content.architecture.diagrams.find((d) => d.id === activeDiagramId) ??
      content.architecture.diagrams[0],
    [content.architecture.diagrams, activeDiagramId]
  );

  const explorerActiveNodeId =
    selectedNodeByDiagram[explorerDiagram.id] ?? explorerDiagram.nodes[0].id;

  const handleSelectLens = useCallback(
    (lensId: ProfileLensId) => {
      setActiveLensId(lensId);
      const nextLens = content.lenses.find((l) => l.id === lensId);
      if (nextLens) {
        setActiveDiagramId(nextLens.defaultArchitectureId);
      }
    },
    [content.lenses]
  );

  const handleNavigateSection = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (!target) return;
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    });
  }, []);

  const handleCopyEmailFromPalette = useCallback(async () => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    const ok = await copyTextToClipboard(content.identity.email);
    setToastState({
      message: ok
        ? `${content.contact.copiedEmailLabel}: ${content.identity.email}`
        : content.contact.copyFailedLabel,
      ok,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToastState(null);
      toastTimerRef.current = null;
    }, 2800);
  }, [content.contact.copiedEmailLabel, content.contact.copyFailedLabel, content.identity.email]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setDrawerProject(null);
        setMobileMenuOpen(false);
        setCommandPaletteOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  return (
    <div data-lens={activeLensId}>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm-step focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Ir al contenido principal
      </a>

      <Header
        brandName={content.identity.brandName}
        nav={content.nav}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuOpenChange={setMobileMenuOpen}
        onOpenCommandPalette={() => {
          setDrawerProject(null);
          setMobileMenuOpen(false);
          setCommandPaletteOpen(true);
        }}
      />

      <main id="contenido-principal">
        <HeroWorkbench
          identity={{
            fullName: content.identity.fullName,
            location: content.identity.location,
            photoSrc: content.identity.photoSrc,
            photoAlt: content.identity.photoAlt,
          }}
          lenses={content.lenses}
          activeLens={activeLens}
          activeDiagram={heroDiagram}
          activeNodeId={heroActiveNodeId}
          featuredProject={featuredProject}
          onSelectLens={handleSelectLens}
          onSelectNode={handleSelectNode}
          onOpenProject={setDrawerProject}
          onInspectFullArchitecture={() => {
            setActiveDiagramId(heroDiagram.id);
            handleNavigateSection("arquitectura");
          }}
        />

        <ExperienceSection
          experience={content.experience}
          orderedAchievements={orderedAchievements}
          activeLens={activeLens}
        />

        <ProjectsSection
          projectsContent={content.projects}
          orderedProjects={orderedProjects}
          activeLens={activeLens}
          onOpenProject={setDrawerProject}
        />

        <ArchitectureExplorer
          architecture={content.architecture}
          activeDiagramId={activeDiagramId}
          activeNodeId={explorerActiveNodeId}
          onSelectDiagram={setActiveDiagramId}
          onSelectNode={handleSelectNode}
        />

        <SkillsSection
          skills={content.skills}
          orderedCategories={orderedSkillCategories}
          activeLens={activeLens}
        />

        <EducationSection education={content.education} />
      </main>

      <ContactFooter
        identity={content.identity}
        contact={content.contact}
        cvDocuments={content.cvDocuments}
        activeLens={activeLens}
      />

      <CaseStudyDrawer
        project={drawerProject}
        labels={content.projects.drawerLabels}
        onClose={() => setDrawerProject(null)}
      />

      {commandPaletteOpen && (
        <CommandPalette
          isOpen={commandPaletteOpen}
          content={content}
          activeLensId={activeLensId}
          onClose={() => setCommandPaletteOpen(false)}
          onSelectLens={handleSelectLens}
          onOpenProject={(project) => setDrawerProject(project)}
          onNavigateSection={handleNavigateSection}
          onCopyEmail={handleCopyEmailFromPalette}
        />
      )}

      {toastState && (
        <div
          role="status"
          aria-live="polite"
          className="animate-panel-enter fixed right-4 bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2.5 text-sm-step font-medium text-[var(--ink-primary)] shadow-lg sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-md"
        >
          {toastState.ok ? (
            <Check
              className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
          )}
          <span className="min-w-0 break-words">{toastState.message}</span>
        </div>
      )}
    </div>
  );
}
