"use client";

import React, { useState } from "react";
import { Layers, Plus, Minus } from "lucide-react";
import { SYNTHETIC_NIKISAT_DROPS } from "@/data/systems";
import { cn, formatETB } from "@/lib/utils";

export function NikisatSandbox() {
  const [items, setItems] = useState(SYNTHETIC_NIKISAT_DROPS);
  const [dropFilter, setDropFilter] = useState<string>("All");

  const drops = ["All", ...Array.from(new Set(items.map((i) => i.drop)))];
  const visible =
    dropFilter === "All" ? items : items.filter((i) => i.drop === dropFilter);

  function adjustStock(sku: string, delta: number) {
    setItems((prev) =>
      prev.map((item) =>
        item.sku === sku
          ? { ...item, stock: Math.max(0, item.stock + delta) }
          : item
      )
    );
  }

  const totalUnits = visible.reduce((sum, i) => sum + i.stock, 0);
  const estValue = visible.reduce((sum, i) => sum + i.stock * i.priceEtb, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
            Active Drop Units
          </div>
          <div className="mt-1.5 text-2xl font-semibold tabular-nums">
            {totalUnits}
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
            Inventory Retail Value
          </div>
          <div className="mt-1.5 text-2xl font-semibold tabular-nums">
            {formatETB(estValue)}
          </div>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
            Surface Sync
          </div>
          <div className="mt-1.5 text-sm font-medium text-[var(--foreground)]">
            Lookbook &rarr; Checkout &rarr; Finance
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {drops.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDropFilter(d)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors",
                dropFilter === d
                  ? "bg-[#1A1615] dark:bg-[#D4AF37] text-white dark:text-[#1A1615] border-transparent"
                  : "bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]"
              )}
            >
              {d}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
          Admin Drop &amp; Margin Controller
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visible.map((item) => (
          <div
            key={item.sku}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow gold-accent flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--muted-foreground)]">
                <span>{item.sku}</span>
                <span className="rounded-md bg-[var(--muted)] px-2 py-0.5 text-[10px] font-semibold">
                  {item.tag}
                </span>
              </div>
              <h4 className="mt-2 text-sm font-semibold">{item.title}</h4>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)] flex items-center gap-1">
                <Layers className="h-3 w-3" />
                {item.drop}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-[var(--border)] text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--muted-foreground)]">Unit Price</span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatETB(item.priceEtb)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted-foreground)]">Gross Margin</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  {item.marginPct}%
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[var(--muted-foreground)]">Drop Stock</span>
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustStock(item.sku, -1)}
                    className="rounded border border-[var(--border)] p-1 hover:bg-[var(--muted)]"
                    aria-label="Decrease stock"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-8 text-center font-mono font-semibold tabular-nums">
                    {item.stock}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustStock(item.sku, 1)}
                    className="rounded border border-[var(--border)] p-1 hover:bg-[var(--muted)]"
                    aria-label="Increase stock"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
