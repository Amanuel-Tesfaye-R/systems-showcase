import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock, Layers, Server, Sparkles } from "lucide-react";
import { LedgerShell } from "@/components/shell/LedgerShell";
import { SYSTEMS, type SystemSlug } from "@/data/systems";
import { cn } from "@/lib/utils";

const ACCENT_BADGES: Record<string, string> = {
  cobalt: "bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20",
  navy: "bg-[#0B1F3A]/10 text-[#0B1F3A] dark:bg-[#3B82F6]/15 dark:text-[#93C5FD] border-[#0B1F3A]/20",
  primary: "bg-[#F15A38]/10 text-[#F15A38] border-[#F15A38]/20",
  gold: "bg-[#D4AF37]/15 text-[#9A7B16] dark:text-[#E5C65C] border-[#D4AF37]/30",
  emerald: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
};

const SYSTEM_LOGOS: Record<SystemSlug, { src: string; alt: string; darkBg?: boolean }> = {
  igabia: { src: "/e-gebeya-logo-mark.png", alt: "E-Gebeya ERP", darkBg: true },
  efms: { src: "/icon-trust.png", alt: "Trust Tech EFMS", darkBg: true },
  bakery: { src: "/bakery-logo.png", alt: "Bakery ERP" },
  nikisat: { src: "/images/nikisat-brand-logo.jpg", alt: "Nikisat Brand Management" },
  fafresh: { src: "/images/logo.svg", alt: "Fafresh Cultural Kitchen" },
};

export default function OverviewPage() {
  return (
    <LedgerShell>
      <div className="space-y-8 animate-fade-slide-up">
        {/* Hero Header Card */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 card-shadow gold-accent">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 text-[11px] font-mono text-[var(--muted-foreground)]">
                <Lock className="h-3 w-3 text-[var(--primary)]" />
                <span>Private Production Source • Live UI Showcase</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                Enterprise Systems Built Around Real Unit Economics
              </h1>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                Five production web and mobile platforms engineered for Ethiopian retail,
                corporate finance, commercial bakery logistics, apparel drops, and
                multilingual hospitality. Open any system below to explore its real
                production UI running on synthetic demo data while backend APIs and client
                databases remain private.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/systems/igabia"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1A1615] dark:bg-[#F15A38] px-4 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
              >
                <span>Open E-Gebeya UI</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/architecture"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
              >
                <Layers className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                <span>Shared Blueprint</span>
              </Link>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-[var(--border)] grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                Production Systems
              </div>
              <div className="mt-1 text-xl font-semibold tabular-nums">5 Live UIs</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                Core Stack
              </div>
              <div className="mt-1 text-xl font-semibold">Next.js 16 + TS</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                Data &amp; Auth
              </div>
              <div className="mt-1 text-xl font-semibold">Postgres / Supabase</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                Client Privacy
              </div>
              <div className="mt-1 text-xl font-semibold">100% Synthetic Data</div>
            </div>
          </div>
        </section>

        {/* Systems Index Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold tracking-tight flex items-center gap-2">
              <Server className="h-4 w-4 text-[var(--primary)]" />
              <span>Production UI Index</span>
            </h2>
            <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
              Select a system to enter its full-screen UI
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SYSTEMS.map((sys) => {
              const logo = SYSTEM_LOGOS[sys.slug];
              return (
                <div
                  key={sys.slug}
                  className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow flex flex-col justify-between gap-5 hover:border-[var(--input)] transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold",
                          ACCENT_BADGES[sys.accent]
                        )}
                      >
                        {sys.code} • {sys.domain}
                      </span>
                      <div
                        className={cn(
                          "h-9 w-9 rounded-lg border border-[var(--border)] flex items-center justify-center p-1.5 shrink-0",
                          logo.darkBg ? "bg-[#0B1F3A]" : "bg-white"
                        )}
                      >
                        <img src={logo.src} alt={logo.alt} className="h-full w-full object-contain" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold tracking-tight flex flex-wrap items-baseline gap-2">
                        <span>{sys.name}</span>
                        {sys.amharic && (
                          <span className="font-ethiopic text-sm font-normal text-[var(--muted-foreground)]">
                            {sys.amharic}
                          </span>
                        )}
                      </h3>
                      <p className="mt-1.5 text-xs text-[var(--muted-foreground)] leading-relaxed">
                        {sys.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {sys.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--muted)]/60 px-2 py-0.5 text-[11px] font-mono text-[var(--foreground)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                    <Link
                      href={`/systems/${sys.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] hover:underline"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Open Live Production UI</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {sys.deploymentUrl && (
                      <a
                        href={sys.deploymentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      >
                        <span>Production URL</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </LedgerShell>
  );
}
