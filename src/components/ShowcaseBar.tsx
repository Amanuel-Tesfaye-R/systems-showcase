"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const SYSTEM_LINKS = [
  { slug: "igabia", label: "Igabia" },
  { slug: "efms", label: "EFMS" },
  { slug: "bakery", label: "Bakery" },
  { slug: "nikisat", label: "Nikisat" },
  { slug: "fafresh", label: "Fafresh" },
];

export function ShowcaseBar({ activeSlug }: { activeSlug: string }) {
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 right-4 z-[80] flex items-center gap-2 rounded-full border border-white/15 bg-[#141211]/95 px-3.5 py-2 text-xs font-medium text-white shadow-xl backdrop-blur hover:bg-[#141211] transition-colors cursor-pointer"
      >
        <Lock className="h-3 w-3 text-[#F15A38]" />
        <span>Showcase Switcher</span>
        <ChevronUp className="h-3.5 w-3.5 text-white/60" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-[80] max-w-[calc(100vw-2rem)] rounded-full border border-white/15 bg-[#141211]/95 px-2.5 py-1.5 text-white shadow-2xl backdrop-blur flex items-center gap-1.5 overflow-x-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors"
      >
        <ArrowLeft className="h-3 w-3" />
        <span>Index</span>
      </Link>

      <div className="h-3.5 w-px bg-white/15 shrink-0" />

      <div className="flex items-center gap-1">
        {SYSTEM_LINKS.map((item) => {
          const active = item.slug === activeSlug;
          return (
            <Link
              key={item.slug}
              href={`/systems/${item.slug}`}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors",
                active
                  ? "bg-[#F15A38] text-white font-semibold"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setMinimized(true)}
        aria-label="Minimize switcher"
        className="rounded-full p-1 text-white/50 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
      >
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
