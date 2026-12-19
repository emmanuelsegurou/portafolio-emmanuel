"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import type { PortfolioContent } from "@/data";

interface HeaderProps {
  brandName: string;
  nav: PortfolioContent["nav"];
  mobileMenuOpen: boolean;
  onMobileMenuOpenChange: (open: boolean) => void;
  onOpenCommandPalette: () => void;
}

export function Header({
  brandName,
  nav,
  mobileMenuOpen,
  onMobileMenuOpenChange,
  onOpenCommandPalette,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onMobileMenuOpenChange(false);
        mobileMenuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, onMobileMenuOpenChange]);

  const links = [
    { href: "#experiencia", label: nav.experience },
    { href: "#proyectos", label: nav.projects },
    { href: "#arquitectura", label: nav.architecture },
    { href: "#stack", label: nav.skills },
    { href: "#formacion", label: nav.education },
    { href: "#contacto", label: nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
        scrolled || mobileMenuOpen
          ? "border-b border-[var(--border-hairline)] bg-[#090d0f]/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display text-[1.25rem] font-bold tracking-[-0.035em] text-[var(--ink-primary)] whitespace-nowrap transition-colors duration-150 hover:text-[var(--accent-primary)]"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
          />
          <span>{brandName}</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 lg:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm-step font-medium text-[var(--ink-muted)] whitespace-nowrap transition-colors duration-150 hover:text-[var(--ink-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onMobileMenuOpenChange(false);
              onOpenCommandPalette();
            }}
            aria-label="Abrir paleta de comandos (Ctrl+K)"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)]/90 px-3 py-1.5 text-sm-step font-medium text-[var(--ink-secondary)] transition-[background-color,border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
          >
            <Search className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
            <span className="hidden sm:inline">{nav.commandTrigger}</span>
            <kbd className="hidden rounded border border-[var(--border-hairline)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-sm-step font-medium leading-none text-[var(--ink-muted)] tabular-nums sm:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            ref={mobileMenuButtonRef}
            type="button"
            onClick={() => onMobileMenuOpenChange(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)]/90 text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-primary)] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navegación móvil"
          className="border-t border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => onMobileMenuOpenChange(false)}
                  className="block rounded-md px-3 py-2 text-body-step font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
