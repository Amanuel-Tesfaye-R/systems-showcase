"use client";

import React, { useState } from "react";
import { Globe, Leaf, Flame, ShoppingBag } from "lucide-react";
import {
  FAFRESH_LOCALE_LABELS,
  FAFRESH_UI_STRINGS,
  SYNTHETIC_FAFRESH_MENU,
  type MenuLocale,
} from "@/data/systems";
import { cn, formatETB } from "@/lib/utils";

export function FafreshSandbox() {
  const [locale, setLocale] = useState<MenuLocale>("en");
  const [portions, setPortions] = useState<Record<string, "half" | "full">>({
    "ff-1": "full",
    "ff-2": "full",
    "ff-3": "full",
  });
  const [availability, setAvailability] = useState<Record<string, boolean>>({
    "ff-1": true,
    "ff-2": true,
    "ff-3": true,
  });
  const [cart, setCart] = useState<Record<string, number>>({});
  const [activeMacroId, setActiveMacroId] = useState<string>("ff-1");

  const ui = FAFRESH_UI_STRINGS[locale];
  const isRtl = locale === "ar";
  const selectedDish =
    SYNTHETIC_FAFRESH_MENU.find((d) => d.id === activeMacroId) ??
    SYNTHETIC_FAFRESH_MENU[0];

  function addItem(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  const cartTotal = SYNTHETIC_FAFRESH_MENU.reduce((sum, item) => {
    const qty = cart[item.id] ?? 0;
    if (!qty) return sum;
    const portion = portions[item.id] ?? "full";
    const price =
      portion === "half" && item.halfPrice !== null
        ? item.halfPrice
        : item.fullPrice;
    return sum + qty * price;
  }, 0);

  const cartItemsCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left: Mobile-Constrained QR Menu Simulator */}
      <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow gold-accent space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
          <div>
            <div className="text-sm font-semibold">Fafresh Cultural Kitchen</div>
            <div
              dir={isRtl ? "rtl" : "ltr"}
              className={cn(
                "text-xs text-[var(--muted-foreground)]",
                (locale === "am" || locale === "ti") && "font-ethiopic"
              )}
            >
              {ui.subtitle}
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <Globe className="h-3.5 w-3.5 text-[var(--muted-foreground)] mr-1" />
            {(Object.keys(FAFRESH_LOCALE_LABELS) as MenuLocale[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={cn(
                  "rounded-md px-2 py-1 text-[11px] font-medium border transition-colors",
                  locale === code
                    ? "bg-[#F15A38] text-white border-[#F15A38]"
                    : "bg-[var(--background)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]"
                )}
              >
                {FAFRESH_LOCALE_LABELS[code]}
              </button>
            ))}
          </div>
        </div>

        <div dir={isRtl ? "rtl" : "ltr"} className="space-y-3">
          {SYNTHETIC_FAFRESH_MENU.map((item) => {
            const avail = availability[item.id];
            const portion = portions[item.id] ?? "full";
            const activePrice =
              portion === "half" && item.halfPrice !== null
                ? item.halfPrice
                : item.fullPrice;

            return (
              <div
                key={item.id}
                onClick={() => setActiveMacroId(item.id)}
                className={cn(
                  "rounded-xl border p-3.5 transition-colors cursor-pointer",
                  activeMacroId === item.id
                    ? "border-[var(--primary)] bg-[var(--muted)]/40"
                    : "border-[var(--border)] bg-[var(--background)]",
                  !avail && "opacity-50"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={cn(
                          "text-sm font-semibold",
                          (locale === "am" || locale === "ti") && "font-ethiopic",
                          !avail && "line-through"
                        )}
                      >
                        {item.names[locale]}
                      </span>
                      {item.fasting && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 text-[10px] font-medium">
                          <Leaf className="h-2.5 w-2.5" />
                          {ui.fastingBadge}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--muted-foreground)]">
                      {item.category} • {item.calories} {ui.kcal}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-semibold tabular-nums">
                      {formatETB(activePrice)}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {item.halfPrice !== null && (
                      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-0.5 text-[11px]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPortions((p) => ({ ...p, [item.id]: "half" }));
                          }}
                          className={cn(
                            "rounded-md px-2 py-0.5 font-medium",
                            portion === "half"
                              ? "bg-[#1A1615] text-white dark:bg-[#F15A38]"
                              : "text-[var(--muted-foreground)]"
                          )}
                        >
                          {ui.half}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPortions((p) => ({ ...p, [item.id]: "full" }));
                          }}
                          className={cn(
                            "rounded-md px-2 py-0.5 font-medium",
                            portion === "full"
                              ? "bg-[#1A1615] text-white dark:bg-[#F15A38]"
                              : "text-[var(--muted-foreground)]"
                          )}
                        >
                          {ui.full}
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!avail}
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem(item.id);
                    }}
                    className="rounded-lg bg-[var(--primary)] hover:opacity-90 disabled:opacity-40 text-white px-3 py-1 text-xs font-medium transition-opacity"
                  >
                    + {ui.add} {cart[item.id] ? `(${cart[item.id]})` : ""}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Order Summary Strip */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--muted)]/60 px-3.5 py-2.5 flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 font-medium">
            <ShoppingBag className="h-3.5 w-3.5 text-[var(--primary)]" />
            Table Cart ({cartItemsCount} items)
          </span>
          <div className="flex items-center gap-3">
            <span className="font-mono font-semibold tabular-nums">
              {formatETB(cartTotal)}
            </span>
            {cartItemsCount > 0 && (
              <button
                type="button"
                onClick={() => setCart({})}
                className="text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] underline"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Right: Nutrition Macro Modal Preview + Kitchen Admin Switch */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-[var(--primary)]" />
              Nutrition Macro Inspector
            </span>
            <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
              {selectedDish.calories} kcal
            </span>
          </div>
          <div className="text-sm font-medium">{selectedDish.names.en}</div>
          <div className="space-y-2 text-xs">
            {[
              { label: "Protein", g: selectedDish.proteinG, max: 60, bar: "bg-emerald-500" },
              { label: "Carbs", g: selectedDish.carbsG, max: 80, bar: "bg-amber-500" },
              { label: "Fat", g: selectedDish.fatG, max: 50, bar: "bg-[#F15A38]" },
            ].map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>{m.label}</span>
                  <span>{m.g}g</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--muted)] overflow-hidden">
                  <div
                    className={cn("h-full rounded-full", m.bar)}
                    style={{ width: `${Math.min(100, Math.round((m.g / m.max) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 card-shadow space-y-3">
          <div className="text-xs font-semibold">Admin Availability Switches</div>
          <p className="text-[11px] text-[var(--muted-foreground)]">
            Toggle availability as kitchen admin to strike out sold-out dishes in real time.
          </p>
          <div className="space-y-2">
            {SYNTHETIC_FAFRESH_MENU.map((item) => (
              <label
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2 text-xs cursor-pointer hover:bg-[var(--muted)]/40"
              >
                <span>{item.names.en}</span>
                <input
                  type="checkbox"
                  checked={availability[item.id]}
                  onChange={() =>
                    setAvailability((prev) => ({
                      ...prev,
                      [item.id]: !prev[item.id],
                    }))
                  }
                  className="accent-[#F15A38] h-3.5 w-3.5"
                />
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
