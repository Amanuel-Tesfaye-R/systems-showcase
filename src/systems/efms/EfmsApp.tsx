"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Wallet,
  ArrowUpFromLine,
  FileText,
  CheckCircle,
  PieChart,
  Building2,
  FolderKanban,
  Truck,
  BarChart3,
  TrendingUp,
  Users,
  Shield,
  ScrollText,
  ChevronLeft,
  ChevronDown,
  DollarSign,
  PiggyBank,
  AlertCircle,
  Clock,
  ExternalLink,
  Calendar,
  Menu,
  Moon,
  Sun,
  Bell,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cn, formatETB } from "@/lib/utils";

type Timeframe = "today" | "this_week" | "this_month" | "this_quarter" | "this_year";
type EfmsSection = "dashboard" | "requests" | "approvals" | "budgets";

const TIMEFRAME_LABELS: Record<Timeframe, string> = {
  today: "Today",
  this_week: "This Week",
  this_month: "This Month",
  this_quarter: "This Quarter",
  this_year: "This Year",
};

const TIMEFRAME_DATA: Record<
  Timeframe,
  {
    totalIncome: number;
    totalExpenses: number;
    prevIncome: number;
    prevExpense: number;
    totalBudget: number;
    actualSpend: number;
    pendingApprovals: number;
    activeProjects: number;
  }
> = {
  today: {
    totalIncome: 185000,
    totalExpenses: 72000,
    prevIncome: 164000,
    prevExpense: 81000,
    totalBudget: 4500000,
    actualSpend: 2890000,
    pendingApprovals: 4,
    activeProjects: 9,
  },
  this_week: {
    totalIncome: 820000,
    totalExpenses: 410000,
    prevIncome: 745000,
    prevExpense: 430000,
    totalBudget: 4500000,
    actualSpend: 2890000,
    pendingApprovals: 4,
    activeProjects: 9,
  },
  this_month: {
    totalIncome: 2450000,
    totalExpenses: 1420000,
    prevIncome: 2180000,
    prevExpense: 1510000,
    totalBudget: 4500000,
    actualSpend: 2890000,
    pendingApprovals: 4,
    activeProjects: 9,
  },
  this_quarter: {
    totalIncome: 6840000,
    totalExpenses: 4120000,
    prevIncome: 6200000,
    prevExpense: 3980000,
    totalBudget: 4500000,
    actualSpend: 2890000,
    pendingApprovals: 4,
    activeProjects: 9,
  },
  this_year: {
    totalIncome: 18450000,
    totalExpenses: 11240000,
    prevIncome: 15900000,
    prevExpense: 10850000,
    totalBudget: 4500000,
    actualSpend: 2890000,
    pendingApprovals: 4,
    activeProjects: 9,
  },
};

const INCOME_OUTCOME_DATA = [
  { month: "Jan", income: 1420000, outcome: 980000 },
  { month: "Feb", income: 1580000, outcome: 1020000 },
  { month: "Mar", income: 1710000, outcome: 1140000 },
  { month: "Apr", income: 1620000, outcome: 1090000 },
  { month: "May", income: 1890000, outcome: 1180000 },
  { month: "Jun", income: 2140000, outcome: 1320000 },
];

const BUDGET_VS_ACTUAL = [
  { department: "Engineering", budget: 1400000, actual: 940000 },
  { department: "Operations", budget: 1100000, actual: 860000 },
  { department: "Procurement", budget: 1200000, actual: 780000 },
  { department: "Marketing", budget: 800000, actual: 310000 },
];

const TOP_SPENDING = [
  { department: "Logistics", amount: 920000 },
  { department: "Cloud Ops", amount: 640000 },
  { department: "Facilities", amount: 520000 },
  { department: "Travel", amount: 310000 },
];

const EXPENSE_BY_CATEGORY = [
  { category: "Payroll", amount: 880000 },
  { category: "Hardware", amount: 640000 },
  { category: "Cloud", amount: 490000 },
  { category: "Fleet", amount: 720000 },
  { category: "Admin", amount: 340000 },
];

const PENDING_APPROVALS = [
  { title: "Server Rack Upgrade PO", requester: "Infrastructure Lead", amount: 245000, status: "pending" },
  { title: "Q4 Fleet Maintenance", requester: "Logistics Ops", amount: 128500, status: "in_review" },
  { title: "Annual Audit Retainer", requester: "Finance Controller", amount: 95000, status: "pending" },
];

function EfmsKpiCard({
  label,
  value,
  icon: Icon,
  sub,
  trend,
  trendValue,
  trendInverted,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  sub?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  trendInverted?: boolean;
}) {
  return (
    <div className="cruip-card relative overflow-hidden">
      <div className="cruip-noise" />
      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider">
              {label}
            </p>
            <p className="mt-1 text-2xl font-bold text-[var(--foreground)] tracking-tight">
              {value}
            </p>
            {sub && (
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">{sub}</p>
            )}
            {trend && trendValue && (
              <p className="mt-0.5 text-xs font-medium text-[var(--foreground)]">
                <span
                  className={cn(
                    "inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle",
                    !trendInverted && trend === "up" && "bg-emerald-500",
                    !trendInverted && trend === "down" && "bg-red-500",
                    trendInverted && trend === "up" && "bg-red-500",
                    trendInverted && trend === "down" && "bg-emerald-500",
                    trend === "neutral" && "bg-slate-400"
                  )}
                />
                {trendValue}
              </p>
            )}
          </div>
          <div className="shrink-0 rounded-lg gold-icon-bg p-2.5">
            <Icon className="h-4 w-4 text-[#D4AF37]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function EfmsApp() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [timeframe, setTimeframe] = useState<Timeframe>("this_year");
  const [section, setSection] = useState<EfmsSection>("dashboard");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    "Requests & Approvals": true,
  });

  const metrics = TIMEFRAME_DATA[timeframe];
  const netCashFlow = metrics.totalIncome - metrics.totalExpenses;
  const utilPct = Math.round((metrics.actualSpend / metrics.totalBudget) * 100);
  const incomeDelta = Math.round(
    ((metrics.totalIncome - metrics.prevIncome) / metrics.prevIncome) * 1000
  ) / 10;
  const expenseDelta = Math.round(
    ((metrics.totalExpenses - metrics.prevExpense) / metrics.prevExpense) * 1000
  ) / 10;

  return (
    <div className={cn("theme-efms min-h-screen flex bg-[var(--background)] text-[var(--foreground)]", dark && "dark")}>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Trust Navy Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#0B1F3A] text-white flex flex-col border-r border-[#1E3A5F] transition-all duration-200 shrink-0",
          collapsed ? "w-16" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className={cn("h-16 flex items-center border-b border-white/10 px-4", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <img src="/trust1logo.png" alt="Trust Tech EFMS" className="h-8 w-auto object-contain" />
              <div className="min-w-0">
                <div className="text-sm font-bold tracking-tight truncate">Trust Tech EFMS</div>
                <div className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-wider">
                  Finance Suite
                </div>
              </div>
            </div>
          )}
          {collapsed && <img src="/icon-trust.png" alt="EFMS" className="h-7 w-7 object-contain" />}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-md text-white/60 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-1">
          {[
            { label: "Dashboard", key: "dashboard" as EfmsSection, icon: LayoutDashboard },
            { label: "Financial Requests", key: "requests" as EfmsSection, icon: FileText },
            { label: "Approvals Inbox", key: "approvals" as EfmsSection, icon: CheckCircle },
            { label: "Budget Governance", key: "budgets" as EfmsSection, icon: PieChart },
          ].map((item) => {
            const Icon = item.icon;
            const active = section === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setSection(item.key);
                  setMobileOpen(false);
                }}
                className={cn(
                  "group relative w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all cursor-pointer",
                  active
                    ? "bg-white/10 text-white font-medium shadow-[inset_3px_0_0_0_#D4AF37]"
                    : "text-white/70 hover:bg-white/5 hover:text-white",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-[#D4AF37]" : "text-white/50")} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}

          {!collapsed && (
            <div className="pt-3 mt-3 border-t border-white/10 space-y-1">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((p) => ({
                    ...p,
                    "Requests & Approvals": !p["Requests & Approvals"],
                  }))
                }
                className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-medium text-white/50 hover:text-white cursor-pointer"
              >
                <span>Core Ledgers</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform",
                    openGroups["Requests & Approvals"] && "rotate-180"
                  )}
                />
              </button>
              {openGroups["Requests & Approvals"] &&
                [
                  { label: "Income Ledger", icon: Wallet },
                  { label: "Expenses", icon: ArrowUpFromLine },
                  { label: "Departments", icon: Building2 },
                  { label: "Projects", icon: FolderKanban },
                  { label: "Vendors & Suppliers", icon: Truck },
                  { label: "Reports & Trial Balance", icon: BarChart3 },
                  { label: "Roles & Permissions", icon: Shield },
                  { label: "Audit Logs", icon: ScrollText },
                ].map((sub) => {
                  const SubIcon = sub.icon;
                  return (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => setSection("dashboard")}
                      className="w-full flex items-center gap-3 rounded-lg px-3 py-1.5 text-xs text-white/60 hover:text-white hover:bg-white/5 cursor-pointer"
                    >
                      <SubIcon className="h-3.5 w-3.5 text-white/40" />
                      <span className="truncate">{sub.label}</span>
                    </button>
                  );
                })}
            </div>
          )}
        </nav>

        <div className="border-t border-white/10 p-3 flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center text-xs font-bold shrink-0">
            FM
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-xs font-semibold truncate">Finance Manager</div>
              <div className="text-[10px] text-white/50 truncate">RBAC Demo Role</div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-[var(--border)] bg-[var(--card)]/90 backdrop-blur px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[var(--border)]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                {section === "dashboard" && "Dashboard"}
                {section === "requests" && "Financial Requests"}
                {section === "approvals" && "Approvals Inbox"}
                {section === "budgets" && "Budget Governance"}
              </h1>
              <p className="text-xs text-[var(--muted-foreground)] hidden sm:block">
                Real-time financial overview of your organization.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark(!dark)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--muted)] cursor-pointer"
            >
              {dark ? <Sun className="h-3.5 w-3.5 text-[#D4AF37]" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{dark ? "Light" : "Navy Dark"}</span>
            </button>
            <button
              type="button"
              onClick={() => setSection("approvals")}
              className="relative p-2 rounded-lg border border-[var(--border)] hover:bg-[var(--muted)] cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center">
                {metrics.pendingApprovals}
              </span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Global Timeframe Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <Calendar className="h-4 w-4 text-[var(--muted-foreground)]" />
            <div className="flex flex-wrap items-center gap-1 bg-[var(--muted)] rounded-lg p-1">
              {(Object.keys(TIMEFRAME_LABELS) as Timeframe[]).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer",
                    timeframe === tf
                      ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  )}
                >
                  {TIMEFRAME_LABELS[tf]}
                </button>
              ))}
            </div>
          </div>

          {/* Top 4 KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <EfmsKpiCard
              label="Total Income"
              value={formatETB(metrics.totalIncome)}
              icon={DollarSign}
              trend={incomeDelta >= 0 ? "up" : "down"}
              trendValue={`${incomeDelta >= 0 ? "+" : ""}${incomeDelta}% vs prior`}
            />
            <EfmsKpiCard
              label="Total Expenses"
              value={formatETB(metrics.totalExpenses)}
              icon={ArrowUpFromLine}
              trend={expenseDelta >= 0 ? "up" : "down"}
              trendValue={`${expenseDelta >= 0 ? "+" : ""}${expenseDelta}% vs prior`}
              trendInverted
            />
            <EfmsKpiCard
              label="Net Cash Flow"
              value={`+${formatETB(netCashFlow)}`}
              icon={PiggyBank}
              trend="up"
              trendValue="Healthy surplus"
            />
            <EfmsKpiCard
              label="Budget Utilization"
              value={`${utilPct}%`}
              icon={AlertCircle}
              trend="down"
              trendValue="Under quarterly cap"
            />
          </div>

          {/* Pending Approvals Strip */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 card-shadow space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Pending Approval Queue</h2>
              <button
                type="button"
                onClick={() => setSection("approvals")}
                className="text-xs text-[var(--muted-foreground)] hover:text-[#D4AF37] inline-flex items-center gap-1 cursor-pointer"
              >
                View All <ExternalLink className="h-3 w-3" />
              </button>
            </div>
            <div className="flex gap-6 flex-wrap items-center">
              {PENDING_APPROVALS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 border-r border-[var(--border)] pr-6 last:border-r-0 last:pr-0"
                >
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {item.requester} - {formatETB(item.amount)}
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#9A7B16] dark:text-[#D4AF37]">
                    {item.status.replace("_", " ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Full Width Area Chart */}
          <div className="cruip-card p-5">
            <div className="cruip-noise" />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">Income vs Outcome</h2>
                <span className="text-xs font-mono text-[var(--muted-foreground)]">
                  Monthly Cash Flow (ETB)
                </span>
              </div>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={INCOME_OUTCOME_DATA} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="efmsIncome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.03} />
                      </linearGradient>
                      <linearGradient id="efmsOutcome" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1E4E79" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#1E4E79" stopOpacity={0.03} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray="4 4" stroke="var(--border)" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                      tickFormatter={(v) => `${(Number(v) / 1000000).toFixed(1)}M`}
                    />
                    <Tooltip
                      formatter={(v) => formatETB(Number(v))}
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        borderColor: "var(--border)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Area dataKey="income" name="Income" type="natural" fill="url(#efmsIncome)" stroke="#D4AF37" strokeWidth={2.5} />
                    <Area dataKey="outcome" name="Outcome" type="natural" fill="url(#efmsOutcome)" stroke="#1E4E79" strokeWidth={2.5} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 3-Column Analytics Row */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="cruip-card p-5">
              <div className="cruip-noise" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-sm font-semibold">Budget vs Actual</h3>
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BUDGET_VS_ACTUAL} layout="vertical" margin={{ left: -8 }}>
                      <XAxis type="number" hide />
                      <YAxis
                        dataKey="department"
                        type="category"
                        tickLine={false}
                        axisLine={false}
                        width={85}
                        tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                      />
                      <Tooltip formatter={(v) => formatETB(Number(v))} />
                      <Bar dataKey="budget" name="Budget" stackId="a" fill="#1E4E79" />
                      <Bar dataKey="actual" name="Actual" stackId="a" fill="#D4AF37" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="cruip-card p-5">
              <div className="cruip-noise" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-sm font-semibold">Top Spending</h3>
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={TOP_SPENDING}>
                      <CartesianGrid vertical={false} stroke="var(--border)" />
                      <XAxis dataKey="department" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                      <Tooltip formatter={(v) => formatETB(Number(v))} />
                      <Area dataKey="amount" name="Spend" type="natural" fill="#D4AF37" fillOpacity={0.35} stroke="#D4AF37" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="cruip-card p-5">
              <div className="cruip-noise" />
              <div className="relative z-10 space-y-3">
                <h3 className="text-sm font-semibold">Expense by Category</h3>
                <div className="h-[220px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={EXPENSE_BY_CATEGORY}>
                      <PolarGrid stroke="var(--border)" />
                      <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                      <Tooltip formatter={(v) => formatETB(Number(v))} />
                      <Radar dataKey="amount" name="Spending" fill="#D4AF37" fillOpacity={0.55} stroke="#D4AF37" />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 4 KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <EfmsKpiCard label="Pending Approvals" value={String(metrics.pendingApprovals)} icon={Clock} sub="Require sign-off" />
            <EfmsKpiCard label="Total Income MTD" value={formatETB(metrics.totalIncome)} icon={Wallet} />
            <EfmsKpiCard label="Total Expenses MTD" value={formatETB(metrics.totalExpenses)} icon={TrendingUp} />
            <EfmsKpiCard label="Active Departments" value={String(metrics.activeProjects)} icon={Building2} sub={`${metrics.activeProjects} active projects`} />
          </div>
        </main>
      </div>
    </div>
  );
}
