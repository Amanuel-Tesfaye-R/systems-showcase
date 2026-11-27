"use client";

import React, { useState } from "react";
import { Flame, Truck, Users, Minus, Plus } from "lucide-react";
import {
  SYNTHETIC_BAKERY_BATCHES,
  SYNTHETIC_VAN_ROUTES,
  type SyntheticBatch,
} from "@/data/systems";
import { cn, formatETB } from "@/lib/utils";

export function BakerySandbox() {
  const [batches, setBatches] = useState<SyntheticBatch[]>(SYNTHETIC_BAKERY_BATCHES);
  const [scaleMultiplier, setScaleMultiplier] = useState(1);

  function cycleStatus(id: string) {
    const order: SyntheticBatch["status"][] = ["Baking", "Cooling", "Dispatched"];
    setBatches((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const next = order[(order.indexOf(b.status) + 1) % order.length];
        return {
          ...b,
          status: next,
          remainingMin: next === "Baking" ? 18 : 0,
        };
      })
    );
  }

  return (
    <div className="space-y-5">
      {/* Kitchen Terminal Recipe Scaler + Batch Schedule */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow gold-accent space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold flex items-center gap-2">
              <Flame className="h-4 w-4 text-[var(--primary)]" />
              Touch-First Kitchen Batch Terminal
            </h3>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
              Scale flour weight across active ovens or tap batch status to advance floor state.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--muted)]/60 p-1">
            <button
              type="button"
              onClick={() => setScaleMultiplier((m) => Math.max(0.5, m - 0.5))}
              className="rounded-md bg-[var(--card)] border border-[var(--border)] p-1.5 hover:bg-[var(--muted)]"
              aria-label="Decrease batch scale"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="px-2 font-mono text-xs font-semibold tabular-nums">
              {scaleMultiplier.toFixed(1)}x Scale
            </span>
            <button
              type="button"
              onClick={() => setScaleMultiplier((m) => Math.min(3, m + 0.5))}
              className="rounded-md bg-[var(--card)] border border-[var(--border)] p-1.5 hover:bg-[var(--muted)]"
              aria-label="Increase batch scale"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {batches.map((batch) => (
            <div
              key={batch.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--muted-foreground)]">
                  <span>{batch.id}</span>
                  <span>{batch.oven}</span>
                </div>
                <div className="mt-1.5 text-sm font-semibold">{batch.product}</div>
                <div className="font-ethiopic text-xs text-[var(--muted-foreground)]">
                  {batch.amharic}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-[var(--border)]">
                <div>
                  <div className="text-[10px] font-mono text-[var(--muted-foreground)]">
                    Flour Input
                  </div>
                  <div className="font-mono font-semibold tabular-nums">
                    {Math.round(batch.flourKg * scaleMultiplier)} kg
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[var(--muted-foreground)]">
                    Tray Output
                  </div>
                  <div className="font-mono font-semibold tabular-nums">
                    {Math.round(batch.trays * scaleMultiplier)} trays
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => cycleStatus(batch.id)}
                className={cn(
                  "w-full rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                  batch.status === "Baking"
                    ? "bg-[#F15A38] text-white"
                    : batch.status === "Cooling"
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                    : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                )}
              >
                {batch.status}
                {batch.remainingMin > 0 ? ` (${batch.remainingMin}m left)` : " • Tap to cycle"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Van Route Dispatch + Asrat Savings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--card)] card-shadow overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between">
            <span className="text-sm font-semibold flex items-center gap-2">
              <Truck className="h-4 w-4 text-[var(--primary)]" />
              Wholesale Van Route Dispatch
            </span>
            <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
              Addis Zones
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="table-header-bg border-b border-[var(--border)] font-mono text-[11px] uppercase text-[var(--muted-foreground)]">
                <tr>
                  <th className="px-4 py-2.5">Route Zone</th>
                  <th className="px-4 py-2.5">Driver</th>
                  <th className="px-4 py-2.5 text-right">Crates</th>
                  <th className="px-4 py-2.5 text-right">Returns</th>
                  <th className="px-4 py-2.5 text-right">Cash Tally</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {SYNTHETIC_VAN_ROUTES.map((r) => (
                  <tr key={r.route} className="table-row-hover">
                    <td className="px-4 py-2.5 font-medium">{r.route}</td>
                    <td className="px-4 py-2.5 text-[var(--muted-foreground)]">{r.driver}</td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">{r.crates}</td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums">{r.returns}</td>
                    <td className="px-4 py-2.5 text-right font-mono font-semibold tabular-nums">
                      {formatETB(r.collectedEtb)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Users className="h-4 w-4 text-[var(--primary)]" />
              Asrat Savings Cycle
            </div>
            <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
              Payroll-integrated employee community savings ledger tracking cycle contributions and payout order.
            </p>
          </div>
          <div className="rounded-lg bg-[var(--muted)]/60 border border-[var(--border)] p-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Active Members</span>
              <span className="font-mono font-semibold">18 Staff</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Cycle Pool (Demo)</span>
              <span className="font-mono font-semibold">{formatETB(54000)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Next Payout Slot</span>
              <span className="font-mono text-[var(--primary)] font-semibold">Cycle #07</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
