"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  ShoppingBag,
  ShieldCheck,
  ChefHat,
  Tag,
  UtensilsCrossed,
  Layers,
  Menu,
  X,
  Moon,
  Sun,
  Lock,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Overview Ledger", code: "ALL", icon: LayoutGrid },
  { href: "/systems/igabia", label: "Igabia (E-Gebeya)", code: "SYS-01", icon: ShoppingBag },
  { href: "/systems/efms", label: "Trust Tech EFMS", code: "SYS-02", icon: ShieldCheck },
  { href: "/systems/bakery", label: "Bakery Production", code: "SYS-03", icon: ChefHat },
  { href: "/systems/nikisat", label: "Nikisat Brand", code: "SYS-04", icon: Tag },
  { href: "/systems/fafresh", label: "Fafresh Menu", code: "SYS-05", icon: UtensilsCrossed },
  { href: "/architecture", label: "Shared Blueprint", code: "ARCH", icon: Layers },
];

export function LedgerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("ledger-theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      window.localStorage.setItem("ledger-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      window.localStorage.setItem("ledger-theme", "light");
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[var(--card)] border-r border-[var(--border)] px-3.5 py-5">
      <div className="space-y-6">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-2 group"
        >
          <div className="h-9 w-9 rounded-lg bg-[#1A1615] dark:bg-[#F15A38] text-white flex items-center justify-center font-mono text-xs font-bold tracking-tight shrink-0">
            AT
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold tracking-tight text-[var(--foreground)] truncate">
              Amanuel Tesfaye
            </div>
            <div className="text-[11px] font-mono text-[var(--muted-foreground)] truncate">
              Systems Ledger
            </div>
          </div>
        </Link>

        <div className="space-y-1">
          <div className="px-2.5 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-fg-2)]">
            Navigation
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] transition-colors",
                  active
                    ? "bg-[var(--muted)] text-[var(--foreground)] font-semibold border border-[var(--border)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]/50"
                )}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-[var(--primary)]" : "text-[var(--muted-fg-2)]"
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="font-mono text-[10px] text-[var(--muted-fg-2)] ml-2">
                  {item.code}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t border-[var(--border)]">
        <div className="rounded-lg bg-[var(--muted)]/70 border border-[var(--border)] p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--foreground)]">
            <Lock className="h-3.5 w-3.5 text-[var(--primary)]" />
            <span>Private Source Guard</span>
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--muted-foreground)]">
            Client repos stay private. Every view runs on synthetic demo data.
          </p>
        </div>

        <a
          href="https://github.com/Amanuel-Tesfaye-R"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--muted)]/60 transition-colors"
        >
          <span>github.com/Amanuel-Tesfaye-R</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex">
      {/* Desktop Rail */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-68 max-w-[82vw] h-full">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              className="absolute right-3 top-4 rounded-md p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-14 border-b border-[var(--border)] bg-[var(--card)]/90 backdrop-blur px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden rounded-lg border border-[var(--border)] p-1.5 text-[var(--foreground)] hover:bg-[var(--muted)]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--muted-foreground)] truncate">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
              <span className="truncate">
                Synthetic Sandbox • Production Source Private
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
            >
              {dark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--gold)]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--secondary)]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
