"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertTriangle, Clock, ShieldAlert } from "lucide-react";
import { SYNTHETIC_IGABIA_ORDERS, type SyntheticOrder } from "@/data/systems";
import { cn, formatETB } from "@/lib/utils";

type FilterStatus = "All" | SyntheticOrder["slipStatus"];

export function IgabiaSandbox() {
  const [orders, setOrders] = useState<SyntheticOrder[]>(SYNTHETIC_IGABIA_ORDERS);
  const [filter, setFilter] = useState<FilterStatus>("All");

  const filtered =
    filter === "All" ? orders : orders.filter((o) => o.slipStatus === filter);

  function updateSlipStatus(id: string, status: SyntheticOrder["slipStatus"]) {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, slipStatus: status } : o))
    );
  }

  const verifiedCount = orders.filter((o) => o.slipStatus === "Verified").length;
  const slaAlerts = orders.filter((o) => o.slaHours >= 12).length;

  return (
    <div className="space-y-5">
      {/* Mini KPI strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
            Prepayment Slips Verified
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums">
              {verifiedCount} / {orders.length}
            </span>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              Telebirr + CBE
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
            SLA Escalation Queue
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums">{slaAlerts}</span>
            <span className="text-xs font-mono text-amber-600 dark:text-amber-400">
              &gt;12h dispatch window
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
            Channel Intake
          </div>
          <div className="mt-1.5 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums">2</span>
            <span className="text-xs font-mono text-[var(--cobalt)]">
              Telegram + Web
            </span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(["All", "Verified", "Pending Check", "Flagged Duplicate"] as FilterStatus[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors",
                  filter === tab
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]"
                )}
              >
                {tab}
              </button>
            )
          )}
        </div>
        <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
          Click action pills to test reconciliation transitions
        </span>
      </div>

      {/* Ledger Table */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] card-shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="table-header-bg border-b border-[var(--border)] font-mono text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Vendor &amp; Zone</th>
                <th className="px-4 py-3">Channel</th>
                <th className="px-4 py-3">Payment Ref</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3">SLA</th>
                <th className="px-4 py-3">Slip Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.map((order) => (
                <tr key={order.id} className="table-row-hover transition-colors">
                  <td className="px-4 py-3 font-mono font-semibold">{order.id}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-[var(--foreground)]">
                      {order.vendor}
                    </div>
                    <div className="text-[11px] text-[var(--muted-foreground)]">
                      {order.zone}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-md border border-[var(--border)] bg-[var(--muted)] px-2 py-0.5 text-[11px] font-medium">
                      {order.channel}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px]">
                    <div>{order.paymentRef}</div>
                    <div className="text-[var(--muted-foreground)]">{order.method}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums">
                    {formatETB(order.amountEtb)}
                  </td>
                  <td className="px-4 py-3 font-mono">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px]",
                        order.slaHours >= 24
                          ? "bg-red-500/10 text-red-600 dark:text-red-400"
                          : order.slaHours >= 12
                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          : "bg-[var(--muted)] text-[var(--muted-foreground)]"
                      )}
                    >
                      <Clock className="h-3 w-3" />
                      {order.slaHours}h
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                        order.slipStatus === "Verified"
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                          : order.slipStatus === "Pending Check"
                          ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                          : "bg-red-500/10 text-red-700 dark:text-red-400"
                      )}
                    >
                      {order.slipStatus === "Verified" && <CheckCircle2 className="h-3 w-3" />}
                      {order.slipStatus === "Pending Check" && <AlertTriangle className="h-3 w-3" />}
                      {order.slipStatus === "Flagged Duplicate" && <ShieldAlert className="h-3 w-3" />}
                      {order.slipStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      {order.slipStatus !== "Verified" && (
                        <button
                          type="button"
                          onClick={() => updateSlipStatus(order.id, "Verified")}
                          className="rounded-md bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 text-[11px] font-medium transition-colors"
                        >
                          Verify
                        </button>
                      )}
                      {order.slipStatus !== "Flagged Duplicate" && (
                        <button
                          type="button"
                          onClick={() => updateSlipStatus(order.id, "Flagged Duplicate")}
                          className="rounded-md border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--muted)] px-2.5 py-1 text-[11px] font-medium transition-colors"
                        >
                          Flag
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
