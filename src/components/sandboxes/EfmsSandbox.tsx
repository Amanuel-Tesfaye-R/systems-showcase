"use client";

import React, { useState } from "react";
import { ArrowRight, RotateCcw, Check, Lock } from "lucide-react";
import { EFMS_STAGES, SYNTHETIC_DEPARTMENT_BUDGETS } from "@/data/systems";
import { cn, formatETB } from "@/lib/utils";

export function EfmsSandbox() {
  const [stageIndex, setStageIndex] = useState(2);

  const currentStage = EFMS_STAGES[stageIndex];
  const isSealed = stageIndex === EFMS_STAGES.length - 1;

  return (
    <div className="space-y-5">
      {/* Request-First State Machine Simulator */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow gold-accent space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#0B1F3A] text-white">
                REQ-2026-014
              </span>
              <span className="text-xs text-[var(--muted-foreground)] font-mono">
                Logistics &amp; Fleet • {formatETB(48000)}
              </span>
            </div>
            <h3 className="mt-1.5 text-base font-semibold">
              6-Stage Expenditure State Machine
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStageIndex(0)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--muted)] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              disabled={isSealed}
              onClick={() =>
                setStageIndex((prev) => Math.min(prev + 1, EFMS_STAGES.length - 1))
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors",
                isSealed
                  ? "bg-emerald-600/20 text-emerald-700 dark:text-emerald-400 cursor-default"
                  : "bg-[#0B1F3A] hover:bg-[#14325B] text-white"
              )}
            >
              {isSealed ? (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  Audit Sealed
                </>
              ) : (
                <>
                  Advance Stage
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Pipeline Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {EFMS_STAGES.map((stage, idx) => {
            const done = idx < stageIndex || (idx === stageIndex && isSealed);
            const active = idx === stageIndex && !isSealed;

            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => setStageIndex(idx)}
                className={cn(
                  "text-left rounded-lg border p-3 transition-colors",
                  done
                    ? "border-emerald-500/40 bg-emerald-500/5"
                    : active
                    ? "border-[#D4AF37] bg-[#D4AF37]/10"
                    : "border-[var(--border)] bg-[var(--background)] opacity-70 hover:opacity-100"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                    0{idx + 1}
                  </span>
                  {done && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                </div>
                <div className="mt-1.5 text-xs font-semibold leading-snug">
                  {stage.label}
                </div>
                <div className="mt-1 text-[10px] text-[var(--muted-foreground)]">
                  {stage.actor}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--muted)]/50 px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
          <span>
            Active Gate: <strong>{currentStage.label}</strong> ({currentStage.actor})
          </span>
          <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
            Rule: Request cannot jump straight to Finance without PO &amp; Tax Invoice
          </span>
        </div>
      </div>

      {/* Department Budget vs Actual Ledger */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Quarterly Department Budget Caps</h3>
          <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
            Q4 Synthetic Ledger
          </span>
        </div>
        <div className="space-y-3.5">
          {SYNTHETIC_DEPARTMENT_BUDGETS.map((row) => {
            const spentPct = Math.round((row.spent / row.allocated) * 100);
            const pendingPct = Math.round((row.pending / row.allocated) * 100);
            const remaining = row.allocated - row.spent - row.pending;

            return (
              <div key={row.dept} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium">{row.dept}</span>
                  <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                    Spent {formatETB(row.spent)} • Pending {formatETB(row.pending)} • Free{" "}
                    {formatETB(remaining)}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[var(--muted)] overflow-hidden flex">
                  <div
                    className="h-full bg-[#0B1F3A] dark:bg-[#3B82F6]"
                    style={{ width: `${spentPct}%` }}
                  />
                  <div
                    className="h-full bg-[#D4AF37]"
                    style={{ width: `${pendingPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
