import type { ReactNode } from "react";
import Reveal from "@/components/kit/Reveal";

interface TocItem {
  id: string;
  title: string;
}

interface LegalPageLayoutProps {
  category?: string;
  title: string;
  subtitle: string;
  effectiveDate?: string;
  tocItems?: TocItem[];
  children: ReactNode;
}

export default function LegalPageLayout({
  category = "Legal & Compliance",
  title,
  subtitle,
  effectiveDate = "December 2026",
  tocItems = [],
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="relative z-[45] pt-[clamp(6.5rem,14svh,9rem)] pb-[var(--section-space)] text-foreground">
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2.5rem,3.5vw,3.5rem)] gap-8">
        {/* Top Breadcrumbs / Back Link & Date */}
        <Reveal variant="fade">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-foreground/15 pb-6">
            <a
              href="/"
              className="btn-link gap-2 text-muted-foreground hover:text-foreground"
            >
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="size-4 shrink-0 rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 15L15 5M7 5h8v8" />
              </svg>
              <span>Back to Home</span>
            </a>
            <div className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Effective: <span className="text-foreground">{effectiveDate}</span>
            </div>
          </div>
        </Reveal>

        {/* Page Header */}
        <Reveal variant="up" delay={0.1}>
          <div className="space-y-4 border-b border-foreground/15 pb-8">
            <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)] text-accent font-semibold flex items-center gap-2">
              <span>Legal & Compliance</span>
              <span>/</span>
              <span className="text-foreground">{category}</span>
            </div>
            <h1 className="text-[length:var(--text-h1)] font-medium leading-[1.05] tracking-tight">
              {title}
            </h1>
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground max-w-3xl leading-relaxed">
              {subtitle}
            </p>

            {/* Entity Quick Reference Bar */}
            <div className="mt-8 pt-6 border-t border-foreground/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-[length:var(--text-label)]">
              <div className="kit-card p-3.5 border border-foreground/10">
                <span className="text-muted-foreground block mb-1 uppercase tracking-wider text-[0.6875rem]">Brand</span>
                <span className="font-semibold text-foreground">VELIXA</span>
              </div>
              <div className="kit-card p-3.5 border border-foreground/10">
                <span className="text-muted-foreground block mb-1 uppercase tracking-wider text-[0.6875rem]">Operating Entity</span>
                <span className="font-semibold text-foreground">ODEH LTD</span>
              </div>
              <div className="kit-card p-3.5 border border-foreground/10">
                <span className="text-muted-foreground block mb-1 uppercase tracking-wider text-[0.6875rem]">UK Company No.</span>
                <span className="font-semibold text-foreground">16244138</span>
              </div>
              <div className="kit-card p-3.5 border border-foreground/10">
                <span className="text-muted-foreground block mb-1 uppercase tracking-wider text-[0.6875rem]">Official Website</span>
                <a
                  href="https://velixaweb.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent hover:underline flex items-center gap-1.5"
                >
                  velixaweb.com
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 15L15 5M7 5h8v8" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Business Owner Approval Callout Banner */}
        <Reveal variant="up" delay={0.15}>
          <div className="kit-card p-4 md:p-5 border-l-2 border-accent border-r border-t border-b border-foreground/10 text-[length:var(--text-small)] leading-relaxed">
            <div className="flex items-start gap-3">
              <span className="font-mono text-accent font-bold uppercase shrink-0 pt-0.5 tracking-wider">[Owner Note]</span>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Editable Policy Draft:</strong> Tailored specifically for the VELIXA website design, development, hosting, and management agency business model ($850 USD initial setup + mandatory $90 USD/month recurring subscription). Placeholders such as <code className="text-accent font-mono bg-background/60 px-1.5 py-0.5 border border-border/40">[Insert Contact Email]</code> or <code className="text-accent font-mono bg-background/60 px-1.5 py-0.5 border border-border/40">[Insert Notice Period / Deadline]</code> are left for your review and final business-owner approval.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Main Content Layout with optional TOC sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
          {tocItems.length > 0 && (
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <Reveal variant="up" delay={0.2}>
                <div className="kit-card p-5 border border-foreground/10 space-y-4">
                  <h3 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold pb-3 border-b border-foreground/15 flex items-center justify-between">
                    <span>Table of Contents</span>
                    <span className="text-muted-foreground font-normal">({tocItems.length})</span>
                  </h3>
                  <nav className="space-y-1 font-mono text-[length:var(--text-small)]">
                    {tocItems.map((item, index) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="group flex items-start gap-2.5 py-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        <span className="text-accent/80 font-mono shrink-0">{String(index + 1).padStart(2, "0")}</span>
                        <span className="group-hover:translate-x-0.5 transition-transform duration-200">{item.title.replace(/^\d+\.\s*/, '')}</span>
                      </a>
                    ))}
                  </nav>
                </div>
              </Reveal>
            </aside>
          )}

          <main className={tocItems.length > 0 ? "lg:col-span-8 space-y-8" : "lg:col-span-12 space-y-8"}>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
