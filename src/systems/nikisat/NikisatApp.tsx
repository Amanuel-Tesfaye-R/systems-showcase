"use client";

import React, { useState, useId } from "react";
import { ShoppingBag, X, Plus, Minus, Moon, Sun, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

function TattooPattern({
  className,
  variant = "cross",
}: {
  className?: string;
  variant?: "cross" | "cross-large" | "diamond" | "corner" | "border" | "neckline-full" | "headband";
}) {
  const id = useId();

  if (variant === "cross") {
    return (
      <svg viewBox="0 0 100 140" fill="none" className={className} aria-hidden="true">
        <line x1="50" y1="5" x2="50" y2="135" stroke="currentColor" strokeWidth="2" />
        <line x1="15" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="2" />
        <line x1="30" y1="25" x2="70" y2="25" stroke="currentColor" strokeWidth="1.5" />
        <line x1="25" y1="75" x2="75" y2="75" stroke="currentColor" strokeWidth="1.5" />
        <line x1="50" y1="50" x2="25" y2="25" stroke="currentColor" strokeWidth="1.5" />
        <line x1="50" y1="50" x2="75" y2="25" stroke="currentColor" strokeWidth="1.5" />
        <line x1="50" y1="50" x2="25" y2="75" stroke="currentColor" strokeWidth="1.5" />
        <line x1="50" y1="50" x2="75" y2="75" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === "cross-large") {
    return (
      <svg viewBox="0 0 200 280" fill="none" className={className} aria-hidden="true">
        <line x1="100" y1="10" x2="100" y2="270" stroke="currentColor" strokeWidth="3" />
        <line x1="30" y1="100" x2="170" y2="100" stroke="currentColor" strokeWidth="3" />
        <line x1="60" y1="50" x2="140" y2="50" stroke="currentColor" strokeWidth="2" />
        <line x1="50" y1="150" x2="150" y2="150" stroke="currentColor" strokeWidth="2" />
        <line x1="100" y1="100" x2="50" y2="50" stroke="currentColor" strokeWidth="2" />
        <line x1="100" y1="100" x2="150" y2="50" stroke="currentColor" strokeWidth="2" />
        <line x1="100" y1="100" x2="50" y2="150" stroke="currentColor" strokeWidth="2" />
        <line x1="100" y1="100" x2="150" y2="150" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="16" r="6" stroke="currentColor" strokeWidth="2" />
        <circle cx="30" cy="100" r="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="170" cy="100" r="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="260" r="6" stroke="currentColor" strokeWidth="2" />
        <rect x="92" y="92" width="16" height="16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === "corner") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <path d="M10 110 L10 10 L110 10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M22 95 L22 22 L95 22" stroke="currentColor" strokeWidth="1" />
        <path d="M10 10 L35 35" stroke="currentColor" strokeWidth="1" />
        <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === "diamond") {
    return (
      <svg viewBox="0 0 60 60" fill="none" className={className} aria-hidden="true">
        <path d="M30 6 L54 30 L30 54 L6 30 Z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="30" cy="30" r="3" fill="currentColor" />
      </svg>
    );
  }

  if (variant === "headband" || variant === "neckline-full" || variant === "border") {
    return (
      <svg className={className} aria-hidden="true">
        <defs>
          <pattern id={id} width="20" height="24" patternUnits="userSpaceOnUse">
            <line x1="0" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="1.2" />
            <line x1="2" y1="12" x2="8" y2="12" stroke="currentColor" strokeWidth="1.2" />
            <line x1="12" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1.2" />
            <path d="M10 15 L14 19 L10 23 L6 19 Z" stroke="currentColor" strokeWidth="1" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    );
  }

  return null;
}

const NIKISAT_PRODUCTS = [
  {
    id: "1",
    title: "Signature Robe, Ivory",
    price: 3200,
    compareAtPrice: 3800,
    image: "/images/models/Adobe Express - file.png",
    category: "outerwear",
    status: "active" as const,
    tag: "New Drop",
  },
  {
    id: "2",
    title: "Textile Shirt, Ochre",
    price: 1800,
    compareAtPrice: null,
    image: "/images/models/Untitled - July 30, 2026 at 20.14.40 (1).png",
    category: "tops",
    status: "sold-out" as const,
    tag: "Archive",
  },
  {
    id: "3",
    title: "Structured Field Jacket",
    price: 2950,
    compareAtPrice: null,
    image: "/images/models/Untitled - July 30, 2026 at 20.17.14.png",
    category: "outerwear",
    status: "active" as const,
    tag: "Special Edition",
  },
  {
    id: "4",
    title: "Habesha Woven Overshirt",
    price: 2400,
    compareAtPrice: 2700,
    image: "/images/models/Untitled - July 30, 2026 at 20.18.39.png",
    category: "tops",
    status: "active" as const,
    tag: "Best Seller",
  },
  {
    id: "5",
    title: "Monolith Tailored Coat",
    price: 4100,
    compareAtPrice: null,
    image: "/images/models/Untitled - July 30, 2026 at 20.19.52.png",
    category: "outerwear",
    status: "active" as const,
    tag: "Limited",
  },
  {
    id: "6",
    title: "Addis Concrete Drape",
    price: 2650,
    compareAtPrice: null,
    image: "/images/models/Untitled - July 30, 2026 at 20.22.03.png",
    category: "dresses",
    status: "active" as const,
    tag: "New Drop",
  },
];

export function NikisatApp() {
  const [dark, setDark] = useState(false);
  const [mode, setMode] = useState<"storefront" | "admin">("storefront");
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({ "1": 1 });

  const totalItems = Object.values(cart).reduce((s, n) => s + n, 0);
  const subtotal = NIKISAT_PRODUCTS.reduce(
    (sum, p) => sum + (cart[p.id] ?? 0) * p.price,
    0
  );

  return (
    <div className={cn("theme-nikisat min-h-screen font-sans transition-colors", dark && "dark")}>
      {/* Brand Top Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--nk-border)] bg-[var(--nk-base)]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMode("storefront")}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <img
                src={dark ? "/images/nikisat-logo-white.jpg" : "/images/nikisat-brand-logo.jpg"}
                alt="Nikisat"
                className="h-8 w-auto object-contain"
              />
            </button>
            <nav className="hidden md:flex items-center gap-5 text-xs uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={() => setMode("storefront")}
                className={cn(
                  "cursor-pointer",
                  mode === "storefront" ? "font-bold underline underline-offset-4" : "opacity-65 hover:opacity-100"
                )}
              >
                Catalog
              </button>
              <button
                type="button"
                onClick={() => setMode("storefront")}
                className="opacity-65 hover:opacity-100 cursor-pointer"
              >
                Lookbook
              </button>
              <button
                type="button"
                onClick={() => setMode("admin")}
                className={cn(
                  "inline-flex items-center gap-1.5 cursor-pointer",
                  mode === "admin" ? "font-bold underline underline-offset-4" : "opacity-65 hover:opacity-100"
                )}
              >
                <Shield className="h-3 w-3" />
                Admin Panel
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMode(mode === "storefront" ? "admin" : "storefront")}
              className="md:hidden border border-[var(--nk-border)] px-2.5 py-1 text-[11px] uppercase tracking-widest cursor-pointer"
            >
              {mode === "storefront" ? "Admin" : "Store"}
            </button>

            <button
              type="button"
              onClick={() => setDark(!dark)}
              className="border border-[var(--nk-border)] p-2 hover:opacity-75 cursor-pointer"
              aria-label="Toggle Nikisat theme"
            >
              {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 border border-[var(--nk-border)] px-3 py-1.5 text-xs uppercase tracking-widest cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag ({totalItems})</span>
            </button>
          </div>
        </div>
      </header>

      {mode === "admin" ? (
        /* Real Nikisat Admin Dashboard */
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          <div className="border-b border-[var(--nk-border)] pb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-xs text-[var(--nk-ink-secondary)] mt-1">
                Welcome to the Nikisat admin panel.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMode("storefront")}
              className="border border-[var(--nk-border)] px-4 py-2 text-xs uppercase tracking-widest hover:bg-[var(--nk-ink)] hover:text-[var(--nk-base)] transition-colors cursor-pointer"
            >
              View Storefront
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Total products", value: String(NIKISAT_PRODUCTS.length) },
              {
                label: "Active products",
                value: String(NIKISAT_PRODUCTS.filter((p) => p.status === "active").length),
              },
              {
                label: "Sold out",
                value: String(NIKISAT_PRODUCTS.filter((p) => p.status === "sold-out").length),
              },
              { label: "Tags", value: "4" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="relative border border-[var(--nk-border)] bg-[var(--nk-base)] p-5"
              >
                <div className="pointer-events-none absolute left-0 top-0 w-full opacity-20">
                  <TattooPattern variant="headband" className="h-3 w-full" />
                </div>
                <p className="text-xs uppercase tracking-widest text-[var(--nk-ink-tertiary)]">
                  {stat.label}
                </p>
                <p className="mt-2 text-2xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border border-[var(--nk-border)]">
              <div className="border-b border-[var(--nk-border)] px-5 py-3 text-xs uppercase tracking-widest font-semibold">
                Top category
              </div>
              <div className="p-5 text-sm font-medium">
                Outerwear <span className="text-[var(--nk-ink-tertiary)]">(3 products)</span>
              </div>
            </div>
            <div className="border border-[var(--nk-border)]">
              <div className="border-b border-[var(--nk-border)] px-5 py-3 text-xs uppercase tracking-widest font-semibold">
                Total catalog value
              </div>
              <div className="p-5 text-sm font-medium">
                ${NIKISAT_PRODUCTS.reduce((s, p) => s + p.price, 0).toLocaleString()} USD
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* Real Nikisat Editorial Storefront */
        <>
          <section className="relative overflow-hidden px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-20">
            <div className="pointer-events-none absolute -left-4 top-20 float-1 hidden sm:block opacity-10">
              <TattooPattern variant="cross" className="h-10 w-8" />
            </div>
            <div className="pointer-events-none absolute right-6 top-36 float-2 hidden sm:block opacity-10">
              <TattooPattern variant="diamond" className="h-8 w-8" />
            </div>
            <div className="pointer-events-none absolute left-3 top-6 opacity-15">
              <TattooPattern variant="corner" className="h-24 w-24" />
            </div>
            <div className="pointer-events-none absolute right-3 top-6 opacity-15 scale-x-[-1]">
              <TattooPattern variant="corner" className="h-24 w-24" />
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 w-full opacity-15">
              <TattooPattern variant="neckline-full" className="h-6 w-full" />
            </div>

            <div className="relative mx-auto max-w-7xl flex flex-col lg:flex-row items-center gap-8">
              <div className="hidden lg:flex w-[30%] justify-start animate-nk-slide-left">
                <img
                  src="/images/models/Adobe Express - file.png"
                  alt="Nikisat Model Left"
                  className="h-auto max-h-[520px] w-full object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                />
              </div>

              <div className="w-full lg:w-[40%] text-center animate-nk-fade-in">
                <div className="mx-auto mb-5 max-w-[420px]">
                  <img
                    src={dark ? "/images/nikisat-logo-white.jpg" : "/images/nikisat-brand-logo.jpg"}
                    alt="Nikisat"
                    className="h-auto w-full mx-auto"
                  />
                </div>
                <p className="font-ethiopic text-xl tracking-[0.25em] text-[var(--nk-ink-tertiary)] uppercase">
                  ንቅሳት
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[var(--nk-ink-secondary)]">
                  We stamp identity on work
                </p>
                <div className="mt-7 flex justify-center opacity-25">
                  <TattooPattern variant="cross-large" className="h-20 w-16" />
                </div>
              </div>

              <div className="hidden lg:flex w-[30%] justify-end animate-nk-slide-right">
                <img
                  src="/images/models/Untitled - July 30, 2026 at 20.22.03.png"
                  alt="Nikisat Model Right"
                  className="h-auto max-h-[520px] w-full object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                />
              </div>
            </div>
          </section>

          {/* Collection Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
            <div className="flex items-end justify-between border-b border-[var(--nk-border)] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--nk-ink-tertiary)]">
                  Curated Collection
                </p>
                <h2 className="text-xl font-bold tracking-tight mt-1">New Drops &amp; Editions</h2>
              </div>
              <span className="text-xs font-mono text-[var(--nk-ink-secondary)]">
                {NIKISAT_PRODUCTS.length} Pieces
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {NIKISAT_PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="group border border-[var(--nk-border)] bg-[var(--nk-surface)] flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/5] bg-[var(--nk-elevated)] overflow-hidden flex items-center justify-center p-4">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 border border-[var(--nk-border)] bg-[var(--nk-base)] px-2 py-0.5 text-[10px] uppercase tracking-widest">
                      {product.status === "sold-out" ? "Sold Out" : product.tag}
                    </span>
                  </div>

                  <div className="p-4 border-t border-[var(--nk-border)] flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-medium">{product.title}</h3>
                      <div className="mt-1 flex items-center gap-2 text-xs font-mono">
                        <span>${product.price.toLocaleString()}</span>
                        {product.compareAtPrice && (
                          <span className="line-through text-[var(--nk-ink-tertiary)]">
                            ${product.compareAtPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={product.status === "sold-out"}
                      onClick={() => {
                        setCart((p) => ({ ...p, [product.id]: (p[product.id] ?? 0) + 1 }));
                        setCartOpen(true);
                      }}
                      className="border border-[var(--nk-border)] px-3 py-1.5 text-[11px] uppercase tracking-widest hover:bg-[var(--nk-ink)] hover:text-[var(--nk-base)] disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      {product.status === "sold-out" ? "Archived" : "Add"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="relative z-10 w-full max-w-sm bg-[var(--nk-base)] border-l border-[var(--nk-border)] h-full p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--nk-border)] pb-3">
                <span className="text-xs uppercase tracking-widest font-bold">
                  Shopping Bag ({totalItems})
                </span>
                <button type="button" onClick={() => setCartOpen(false)}>
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                {NIKISAT_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 border-b border-[var(--nk-border)] pb-3 text-xs"
                  >
                    <div>
                      <div className="font-medium">{p.title}</div>
                      <div className="font-mono text-[var(--nk-ink-secondary)]">
                        ${p.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCart((c) => ({ ...c, [p.id]: Math.max(0, (c[p.id] ?? 0) - 1) }))
                        }
                        className="border border-[var(--nk-border)] p-1"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono">{cart[p.id]}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }))
                        }
                        className="border border-[var(--nk-border)] p-1"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--nk-border)] pt-4 space-y-3">
              <div className="flex justify-between text-sm font-mono">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()} USD</span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-full bg-[var(--nk-ink)] text-[var(--nk-base)] py-3 text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer"
              >
                Checkout Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
