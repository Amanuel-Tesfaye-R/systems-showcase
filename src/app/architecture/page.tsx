import { LedgerShell } from "@/components/shell/LedgerShell";
import { Lock, Database, Smartphone, ShieldCheck } from "lucide-react";

const BLUEPRINT_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Why Source Repositories Stay Private",
    body: "Each platform in this ledger runs live commercial operations, payment slip reconciliation, or corporate financial approvals. Keeping client repositories private protects database schemas, business rules, and operational credentials while this showcase exposes UI ergonomics and state transitions on synthetic data.",
  },
  {
    icon: Database,
    title: "Relational Ledger Discipline",
    body: "All five systems anchor on PostgreSQL (via Supabase or Drizzle / Prisma) with strict state transitions: requests cannot skip approval gates, prepayment slips cannot unlock stock twice, and daily driver tallies tie back to batch output.",
  },
  {
    icon: Smartphone,
    title: "Local Context & Field Hardware",
    body: "Interfaces are built around real field constraints: flour-dusted kitchen touchscreens via Capacitor Android PWAs, Telebirr and CBE slip checks, Telegram ordering funnels, and Noto Sans Ethiopic typography across Amharic and Tigrinya.",
  },
  {
    icon: Lock,
    title: "Zero-Secret Public Boundary",
    body: "No production API routes, environment keys, customer records, or vendor identifiers are present in this repository. Every dashboard in this Next.js app operates strictly on local synthetic constants.",
  },
];

export default function ArchitecturePage() {
  return (
    <LedgerShell>
      <div className="space-y-6 animate-fade-slide-up">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 card-shadow gold-accent space-y-2">
          <div className="font-mono text-xs font-semibold text-[var(--primary)]">
            ARCH • SHARED ENGINEERING BLUEPRINT
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            How These Systems Are Architected Without Exposing Client Code
          </h1>
          <p className="text-sm text-[var(--muted-foreground)] max-w-3xl leading-relaxed">
            A consistent Next.js App Router, TypeScript, Tailwind CSS v4, and PostgreSQL
            foundation powers every system in the portfolio, adapted to the operational
            constraints of each business.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLUEPRINT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow space-y-2.5"
              >
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg icon-bg text-[var(--primary)]">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-semibold">{pillar.title}</h2>
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </LedgerShell>
  );
}
