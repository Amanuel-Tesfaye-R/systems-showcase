"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { toEthiopian } from "ethiopian-date";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Crosshair,
  Wallet,
  Package,
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronDown,
  Receipt,
  Briefcase,
  Building2,
  Shield,
  Truck,
  Ban,
  PiggyBank,
  StickyNote,
  TrendingUp,
  Factory,
  ArrowRight,
  Clock,
  CheckCircle2,
  MapPin,
  Church,
  Menu,
  Moon,
  Sun,
  Globe,
} from "lucide-react";
import { cn, formatETB } from "@/lib/utils";

const ApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ETHIOPIAN_MONTHS = [
  "መስከረም",
  "ጥቅምት",
  "ኅዳር",
  "ታኅሣሥ",
  "ጥር",
  "የካቲት",
  "መጋቢት",
  "ሚያዝያ",
  "ግንቦት",
  "ሰኔ",
  "ሐምሌ",
  "ነሐሴ",
  "ጳጉሜ",
];

type Period = "all" | "year" | "month" | "week" | "today";
type BakeryView = "dashboard" | "orders" | "finance" | "delivery" | "savings";

const DEMO_BAKERY_ORDERS = [
  { id: "BK-4102", customer: "Bole Mini-Mart A", route: "Bole & Atlas", items: "White 200g x120", date: "Today", total: 14400, paid: true },
  { id: "BK-4101", customer: "CMC Cafe Hub", route: "CMC & Ayat", items: "Whole Wheat x80", date: "Today", total: 11200, paid: true },
  { id: "BK-4100", customer: "Summit Corner Shop", route: "Summit & Goro", items: "Tea Buns x60", date: "Yesterday", total: 7800, paid: false },
  { id: "BK-4099", customer: "Atlas Hotel Kitchen", route: "Bole & Atlas", items: "White 200g x200", date: "Yesterday", total: 24000, paid: true },
];

export function BakeryApp() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [calMode, setCalMode] = useState<"gregorian" | "ethiopian">("gregorian");
  const [period, setPeriod] = useState<Period>("month");
  const [view, setView] = useState<BakeryView>("dashboard");
  const [asratPaid, setAsratPaid] = useState(false);
  const [chartReady, setChartReady] = useState(false);
  const [biOpen, setBiOpen] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setChartReady(true), 40);
    return () => clearTimeout(t);
  }, []);

  const now = new Date();
  const [ethY, ethM, ethD] = toEthiopian(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate()
  );
  const ethMonthName = ETHIOPIAN_MONTHS[ethM - 1] || "";

  const periodOptions: { value: Period; label: string; sub: string }[] =
    calMode === "ethiopian"
      ? [
          { value: "all", label: "አጠቃላይ (All)", sub: "የሁሉም ጊዜያት መረጃዎች" },
          { value: "year", label: `${ethY} ዓ.ም. (Year)`, sub: `${ethY} የኢትዮጵያ በጀት ዓመት` },
          { value: "month", label: `${ethMonthName} (Month)`, sub: `${ethMonthName} ${ethY} ዓ.ም.` },
          { value: "week", label: "ይህ ሳምንት (Week)", sub: "የዚህ ሳምንት እንቅስቃሴ" },
          { value: "today", label: "ዛሬ (Today)", sub: `${ethMonthName} ${ethD}, ${ethY} ዓ.ም.` },
        ]
      : [
          { value: "all", label: "All Time", sub: "Lifetime recorded operations" },
          { value: "year", label: "This Year", sub: `${now.getFullYear()} annual performance` },
          { value: "month", label: "This Month", sub: "Monthly bakery ledger" },
          { value: "week", label: "This Week", sub: "Current production week" },
          { value: "today", label: "Today", sub: "Morning dispatch & oven tally" },
        ];

  const periodMultiplier =
    period === "all" ? 4.2 : period === "year" ? 2.6 : period === "month" ? 1 : period === "week" ? 0.28 : 0.08;

  const revenue = Math.round(684000 * periodMultiplier);
  const expense = Math.round(412000 * periodMultiplier);
  const netProfit = revenue - expense;
  const loaves = Math.round(38400 * periodMultiplier);

  const chartSeries = [
    { name: "Revenue (ETB)", data: [490000, 540000, 610000, 580000, 645000, 684000] },
    { name: "Expenses (ETB)", data: [315000, 340000, 372000, 360000, 395000, 412000] },
  ];

  const chartOptions: Record<string, unknown> = {
    chart: { fontFamily: "inherit", toolbar: { show: false }, zoom: { enabled: false } },
    foreColor: dark ? "#F5EFEB" : "#1A1615",
    colors: ["#F15A38", "#786B65"],
    stroke: { curve: "smooth", width: 2.5 },
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.05 },
    },
    xaxis: {
      categories:
        calMode === "ethiopian"
          ? ["ጥቅም", "ኅዳር", "ታኅሣ", "ጥር", "የካቲ", "መጋቢ"]
          : ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    },
    grid: { borderColor: dark ? "#2B2421" : "#E8E0DA", strokeDashArray: 4 },
    dataLabels: { enabled: false },
  };

  return (
    <div
      className={cn(
        "min-h-screen flex bg-[var(--background)] text-[var(--foreground)] font-sans",
        dark && "dark"
      )}
    >
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Bakery Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-50 h-screen bg-[var(--card)] border-r border-[var(--border)] flex flex-col transition-all duration-200 shrink-0",
          collapsed ? "w-16" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--border)]">
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <img src="/bakery-logo.png" alt="Bakery ERP" className="h-8 w-8 rounded-lg object-contain" />
              <div className="min-w-0">
                <div className="text-sm font-bold tracking-tight truncate">Bakery ERP</div>
                <div className="font-ethiopic text-[10px] text-[var(--muted-foreground)] truncate">
                  የዳቦ ምርት አስተዳደር
                </div>
              </div>
            </div>
          )}
          {collapsed && <img src="/bakery-logo.png" alt="Bakery" className="h-7 w-7 mx-auto object-contain" />}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-md text-[var(--muted-foreground)] hover:bg-[var(--muted)] cursor-pointer"
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-4">
          <div>
            {!collapsed && (
              <p className="px-3 mb-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-fg-2)]">
                Overview
              </p>
            )}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  setView("dashboard");
                  setMobileOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer",
                  view === "dashboard"
                    ? "bg-[#F15A38]/10 text-[#F15A38] font-semibold"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                )}
              >
                <LayoutDashboard className="h-4 w-4 shrink-0" />
                {!collapsed && <span>Dashboard</span>}
              </button>

              {!collapsed && (
                <div>
                  <button
                    type="button"
                    onClick={() => setBiOpen(!biOpen)}
                    className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[var(--muted-foreground)] hover:bg-[var(--muted)] cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <TrendingUp className="h-4 w-4" />
                      <span>Business Intelligence</span>
                    </span>
                    <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", biOpen && "rotate-180")} />
                  </button>
                  {biOpen && (
                    <div className="ml-6 pl-3 border-l border-[var(--border)] space-y-1 py-1">
                      {["Customer Activity", "Product Margins", "1-Van Logistics", "Cash & Credit"].map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setView("delivery")}
                          className="block w-full text-left px-2.5 py-1 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {[
                { label: "Finance", key: "finance" as BakeryView, icon: BarChart3 },
                { label: "Expenses", key: "finance" as BakeryView, icon: Receipt },
                { label: "Asrat Savings", key: "savings" as BakeryView, icon: PiggyBank },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setView(item.key)}
                    className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {!collapsed && (
            <div>
              <p className="px-3 mb-1.5 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-fg-2)]">
                Management &amp; Fleet
              </p>
              <div className="space-y-1">
                {[
                  { label: "Customers", icon: Users, key: "orders" as BakeryView },
                  { label: "Orders", icon: ShoppingCart, key: "orders" as BakeryView },
                  { label: "Cancelled", icon: Ban, key: "orders" as BakeryView },
                  { label: "Products", icon: Package, key: "dashboard" as BakeryView },
                  { label: "Suppliers", icon: Truck, key: "delivery" as BakeryView },
                  { label: "Coverage Zones", icon: Crosshair, key: "delivery" as BakeryView },
                  { label: "Payments", icon: Wallet, key: "finance" as BakeryView },
                  { label: "HR & Payroll", icon: Briefcase, key: "savings" as BakeryView },
                  { label: "Customer Notes", icon: StickyNote, key: "orders" as BakeryView },
                  { label: "Assets", icon: Building2, key: "finance" as BakeryView },
                  { label: "Users", icon: Shield, key: "dashboard" as BakeryView },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setView(item.key)}
                      className="w-full flex items-center gap-3 rounded-lg px-3 py-1.5 text-xs text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-[var(--border)] bg-[var(--card)]/95 backdrop-blur px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[var(--border)]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight">
                Production &amp; Route Ledger
              </h1>
              <p className="text-[11px] text-[var(--muted-foreground)] font-ethiopic">
                {calMode === "ethiopian"
                  ? `${ethMonthName} ${ethD}, ${ethY} ዓ.ም.`
                  : now.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setCalMode((m) => (m === "gregorian" ? "ethiopian" : "gregorian"))
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--muted)] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#F15A38]" />
              <span className="font-ethiopic">
                {calMode === "ethiopian" ? "ኢትዮጵያዊ (ET)" : "Gregorian"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDark(!dark)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-1.5 text-xs font-medium hover:bg-[var(--muted)] cursor-pointer"
            >
              {dark ? <Sun className="h-3.5 w-3.5 text-[#D4AF37]" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {/* Asrat Reminder Card */}
          {!asratPaid && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 card-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-600">
                    <Church className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold font-ethiopic">
                        Month-End Asrat Tithe ({ethMonthName} {ethY})
                      </p>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                        10% on Net Profit
                      </span>
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                      Net Profit: <strong className="text-[var(--foreground)]">{formatETB(netProfit)}</strong>{" "}
                      • Asrat due:{" "}
                      <strong className="text-emerald-600">{formatETB(Math.round(netProfit * 0.1))}</strong>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAsratPaid(true)}
                  className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirm &amp; Record Asrat
                </button>
              </div>
            </div>
          )}

          {/* Period Filter */}
          <div className="flex items-center justify-between gap-3 p-1.5 rounded-xl bg-[var(--muted)]/60 border border-[var(--border)] overflow-x-auto">
            <div className="flex gap-1">
              {periodOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPeriod(opt.value)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer font-ethiopic",
                    period === opt.value
                      ? "bg-[var(--card)] text-[var(--foreground)] shadow-xs border border-[var(--border)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] pr-3 font-ethiopic">
              <Clock className="h-3.5 w-3.5 text-[#F15A38]" />
              <span>{periodOptions.find((o) => o.value === period)?.sub}</span>
            </div>
          </div>

          {/* KPI Deck */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Bread Revenue", val: formatETB(revenue), sub: "Paid wholesale & counter", icon: Wallet },
              { label: "Operating Expenses", val: formatETB(expense), sub: "Flour, yeast, fuel, payroll", icon: Receipt },
              { label: "Net Operating Margin", val: formatETB(netProfit), sub: "Before CapEx allocation", icon: TrendingUp },
              { label: "Units Baked", val: `${loaves.toLocaleString()} Loaves`, sub: "3 active oven lines", icon: Factory },
            ].map((k) => {
              const Icon = k.icon;
              return (
                <div key={k.label} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow gold-accent">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--muted-foreground)]">{k.label}</span>
                    <div className="rounded-lg icon-bg p-2 text-[#F15A38]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-2 text-2xl font-bold tracking-tight tabular-nums">{k.val}</div>
                  <div className="mt-1 text-[11px] text-[var(--muted-foreground)]">{k.sub}</div>
                </div>
              );
            })}
          </div>

          {/* ApexCharts + Zone Coverage */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold">Cash Flow &amp; Production Trend</h3>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Real ApexCharts ledger visualization
                  </p>
                </div>
                <span className="text-xs font-mono text-[#F15A38]">6-Month View</span>
              </div>
              {chartReady ? (
                <ApexChart options={chartOptions} series={chartSeries} type="area" height={270} />
              ) : (
                <div className="h-[270px] rounded-lg bg-[var(--muted)] animate-pulse" />
              )}
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#F15A38]" />
                  <span>Van Route Coverage</span>
                </h3>
                <span className="text-[11px] font-mono text-[var(--muted-foreground)]">Addis Zones</span>
              </div>

              <div className="space-y-3">
                {[
                  { zone: "Bole & Atlas", stops: 18, crates: 64, cash: 38400 },
                  { zone: "CMC & Ayat", stops: 14, crates: 52, cash: 31200 },
                  { zone: "Summit & Goro", stops: 11, crates: 40, cash: 23800 },
                ].map((z) => (
                  <div key={z.zone} className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-xs space-y-1">
                    <div className="flex justify-between font-semibold">
                      <span>{z.zone}</span>
                      <span className="font-mono text-[#F15A38]">{formatETB(z.cash)}</span>
                    </div>
                    <div className="text-[11px] text-[var(--muted-foreground)] flex justify-between">
                      <span>{z.stops} shops • {z.crates} crates</span>
                      <span>1-Van Route</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Wholesale Orders */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] card-shadow overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[var(--border)] flex items-center justify-between">
              <h3 className="text-sm font-bold">Recent Wholesale Deliveries</h3>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F15A38]">
                Daily Route Log <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="table-header-bg border-b border-[var(--border)] font-mono text-[11px] uppercase text-[var(--muted-foreground)]">
                  <tr>
                    <th className="px-4 py-2.5">Order</th>
                    <th className="px-4 py-2.5">Shop</th>
                    <th className="px-4 py-2.5">Route</th>
                    <th className="px-4 py-2.5">Batch Items</th>
                    <th className="px-4 py-2.5 text-right">Total</th>
                    <th className="px-4 py-2.5">Payment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {DEMO_BAKERY_ORDERS.map((ord) => (
                    <tr key={ord.id} className="table-row-hover">
                      <td className="px-4 py-3 font-mono font-semibold">{ord.id}</td>
                      <td className="px-4 py-3 font-medium">{ord.customer}</td>
                      <td className="px-4 py-3 text-[var(--muted-foreground)]">{ord.route}</td>
                      <td className="px-4 py-3">{ord.items}</td>
                      <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums">
                        {formatETB(ord.total)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                            ord.paid
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                              : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                          )}
                        >
                          {ord.paid ? "Paid" : "Credit Tab"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
