"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy, Download, ExternalLink, Mail, MapPin } from "lucide-react";
import type { CvDocument, PortfolioContent, ProfileLensConfig } from "@/data";
import { copyTextToClipboard } from "@/lib/clipboard";

interface ContactFooterProps {
  identity: PortfolioContent["identity"];
  contact: PortfolioContent["contact"];
  cvDocuments: CvDocument[];
  activeLens: ProfileLensConfig;
}

export function ContactFooter({
  identity,
  contact,
  cvDocuments,
  activeLens,
}: ContactFooterProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    const ok = await copyTextToClipboard(identity.email);
    setCopyStatus(ok ? "copied" : "failed");
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
      resetTimerRef.current = null;
    }, 2600);
  };

  return (
    <footer
      id="contacto"
      className="bg-[var(--surface-canvas)] pt-16 pb-12 text-[var(--ink-primary)] sm:pt-20 sm:pb-14"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <Image
                src={identity.photoSrc}
                alt={identity.photoAlt}
                width={80}
                height={80}
                className="h-20 w-20 shrink-0 rounded-2xl border border-[var(--border-strong)] object-cover object-center"
              />
              <div>
                <h2 className="text-heading-step text-[var(--ink-primary)]">
                  {contact.heading}
                </h2>
                <p className="mt-1 text-sm-step text-[var(--ink-muted)]">
                  {identity.fullName}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-[50ch] text-body-step text-[var(--ink-secondary)]">
              {contact.intro}
            </p>

            <div className="mt-7 space-y-4 border-t border-[var(--border-hairline)] pt-6">
              <div className="flex items-center gap-3 text-body-step text-[var(--ink-secondary)]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{identity.location}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${identity.email}`}
                  className="inline-flex items-center gap-3 text-body-step font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{identity.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1.5 text-sm-step font-medium text-[var(--ink-secondary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]"
                >
                  {copyStatus === "copied" ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{contact.copiedEmailLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contact.copyEmailLabel}</span>
                    </>
                  )}
                </button>
              </div>
              {copyStatus === "failed" && (
                <p role="status" className="text-sm-step text-[var(--ink-muted)]">
                  {contact.copyFailedLabel}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                <a
                  href={identity.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-body-step font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  <span>{identity.linkedinDisplay}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={identity.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-body-step font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--accent-primary)]"
                >
                  <span>{identity.githubDisplay}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-body-step font-bold text-[var(--ink-primary)]">
              {contact.cvMatrixHeading}
            </h3>
            <p className="mt-1.5 max-w-[56ch] text-body-step text-[var(--ink-secondary)]">
              {contact.cvMatrixIntro}
            </p>

            <div className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {cvDocuments.map((doc) => {
                const isRecommended = doc.href === activeLens.cvHref;
                return (
                  <div
                    key={doc.id}
                    className={`flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between ${
                      isRecommended
                        ? "border-l-2 border-l-[var(--accent-primary)] bg-[var(--surface-tint)] px-4"
                        : "border-l-2 border-l-transparent pl-4"
                    }`}
                  >
                    <div>
                      <p className="font-display text-body-step font-semibold text-[var(--ink-primary)]">
                        {doc.label}
                      </p>
                      <p className="mt-0.5 text-sm-step text-[var(--ink-muted)]">
                        {doc.focusSummary}
                      </p>
                    </div>

                    <a
                      href={doc.href}
                      download={doc.filename}
                      className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm-step font-semibold transition-[background-color,border-color,color,opacity] duration-150 ${
                        isRecommended
                          ? "bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                          : "border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{contact.downloadLabel}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm-step font-medium text-[var(--ink-primary)]">
            {identity.fullName}
          </p>
          <p className="text-sm-step text-[var(--ink-muted)]">
            {contact.footerNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
