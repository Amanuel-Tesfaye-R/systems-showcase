"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Truck,
  Store,
  Users,
  Send,
  MessageSquare,
  Gift,
  ShieldAlert,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Flame,
  CreditCard,
  PhoneCall,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Eye,
  Plus,
  Menu,
  Search,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { cn, formatETB } from "@/lib/utils";

type Period = "all" | "year" | "month" | "week" | "today";
type IgabiaView = "dashboard" | "orders" | "prepayments" | "fleet" | "products" | "fraud";

interface NavItem {
  label: string;
  view?: IgabiaView;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: { label: string; view: IgabiaView }[];
}

const NAV_SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", view: "dashboard", icon: LayoutDashboard }],
  },
  {
    title: "Order Management",
    items: [
      {
        label: "Orders",
        icon: ShoppingBag,
        children: [
          { label: "All Orders", view: "orders" },
          { label: "Pending Orders", view: "orders" },
          { label: "Out for Delivery", view: "orders" },
          { label: "Pre-Payment Verification", view: "prepayments" },
        ],
      },
      {
        label: "Delivery Fleet",
        icon: Truck,
        children: [
          { label: "Deliverymen List", view: "fleet" },
          { label: "Withdraw Requests", view: "fleet" },
        ],
      },
    ],
  },
  {
    title: "Product Catalog",
    items: [
      {
        label: "In-House Products",
        icon: Package,
        children: [
          { label: "Product List", view: "products" },
          { label: "Bulk Import", view: "products" },
        ],
      },
    ],
  },
  {
    title: "Marketing & Growth",
    items: [
      {
        label: "Promotions",
        icon: Flame,
        children: [
          { label: "Flash Deals", view: "dashboard" },
          { label: "Coupons", view: "dashboard" },
        ],
      },
      { label: "Spin the Wheel", view: "dashboard", icon: Gift },
      {
        label: "Telegram Hub",
        icon: Send,
        children: [{ label: "Telegram Funnel", view: "dashboard" }],
      },
      {
        label: "SMS Marketing",
        icon: MessageSquare,
        children: [{ label: "Bulk SMS", view: "dashboard" }],
      },
    ],
  },
  {
    title: "Users & Security",
    items: [
      { label: "Vendors", view: "orders", icon: Store },
      { label: "Customers", view: "orders", icon: Users },
      { label: "Salesmen", view: "fleet", icon: PhoneCall },
      { label: "Fraud & Device Intelligence", view: "fraud", icon: ShieldAlert },
    ],
  },
  {
    title: "Financials & Reports",
    items: [
      { label: "Reports", view: "prepayments", icon: BarChart3 },
      { label: "Business Settings", view: "dashboard", icon: Settings },
    ],
  },
];

const STATUS_DOT_CLASSES: Record<string, string> = {
  pending: "bg-amber-500",
  confirmed: "bg-blue-500",
  processing: "bg-indigo-500",
  out_for_delivery: "bg-purple-500",
  delivered: "bg-emerald-500",
  paid: "bg-emerald-500",
  cancelled: "bg-rose-500",
  unpaid: "bg-amber-500",
  verified: "bg-emerald-500",
  warning: "bg-amber-500",
  critical: "bg-rose-500",
};

function StatusBadge({ status, label }: { status: string; label?: string }) {
  const dotClass = STATUS_DOT_CLASSES[status] || STATUS_DOT_CLASSES.pending;
  const displayLabel =
    label || status.charAt(0).toUpperCase() + status.slice(1).replace(/_/g, " ");
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E0DA] bg-white px-2.5 py-0.5 text-xs font-medium text-[#1A1615]">
      <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotClass)} />
      {displayLabel}
    </span>
  );
}

const DEMO_ORDERS = [
  {
    id: "EG-10492",
    customer: "Sample Customer A",
    phone: "+251900000101",
    store: "E-Gebeya Official Store",
    itemsCount: 2,
    total: 5347.5,
    paymentMethod: "Telebirr",
    paymentStatus: "paid",
    status: "processing",
    lateLevel: "warning",
    date: "12 mins ago",
  },
  {
    id: "EG-10491",
    customer: "Sample Customer B",
    phone: "+251900000102",
    store: "Addis Sports",
    itemsCount: 1,
    total: 2029.75,
    paymentMethod: "CBE Birr",
    paymentStatus: "paid",
    status: "out_for_delivery",
    lateLevel: "none",
    date: "45 mins ago",
  },
  {
    id: "EG-10490",
    customer: "Sample Customer C",
    phone: "+251900000103",
    store: "Bole Trendz",
    itemsCount: 1,
    total: 3715.0,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "unpaid",
    status: "pending",
    lateLevel: "critical",
    date: "3 hours ago",
  },
  {
    id: "EG-10489",
    customer: "Sample Customer D",
    phone: "+251900000104",
    store: "E-Gebeya Official Store",
    itemsCount: 3,
    total: 7890.0,
    paymentMethod: "Telebirr",
    paymentStatus: "paid",
    status: "confirmed",
    lateLevel: "none",
    date: "5 hours ago",
  },
];

const PERIOD_STATS: Record<
  Period,
  {
    totalRevenue: number;
    totalOrders: number;
    pendingOrders: number;
    activeCustomers: number;
    partnerStores: number;
    deliveredOrders: number;
    activeCatalog: number;
    lowStockCount: number;
    lateOrdersCount: number;
  }
> = {
  all: {
    totalRevenue: 4829400,
    totalOrders: 15420,
    pendingOrders: 38,
    activeCustomers: 6840,
    partnerStores: 42,
    deliveredOrders: 14910,
    activeCatalog: 1280,
    lowStockCount: 14,
    lateOrdersCount: 4,
  },
  year: {
    totalRevenue: 2914000,
    totalOrders: 8410,
    pendingOrders: 38,
    activeCustomers: 4120,
    partnerStores: 42,
    deliveredOrders: 8190,
    activeCatalog: 1280,
    lowStockCount: 14,
    lateOrdersCount: 4,
  },
  month: {
    totalRevenue: 418500,
    totalOrders: 942,
    pendingOrders: 24,
    activeCustomers: 615,
    partnerStores: 39,
    deliveredOrders: 890,
    activeCatalog: 1280,
    lowStockCount: 14,
    lateOrdersCount: 3,
  },
  week: {
    totalRevenue: 112400,
    totalOrders: 248,
    pendingOrders: 19,
    activeCustomers: 184,
    partnerStores: 31,
    deliveredOrders: 221,
    activeCatalog: 1280,
    lowStockCount: 14,
    lateOrdersCount: 2,
  },
  today: {
    totalRevenue: 24750.5,
    totalOrders: 46,
    pendingOrders: 11,
    activeCustomers: 39,
    partnerStores: 18,
    deliveredOrders: 31,
    activeCatalog: 1280,
    lowStockCount: 14,
    lateOrdersCount: 1,
  },
};

export function IgabiaApp() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeView, setActiveView] = useState<IgabiaView>("dashboard");
  const [period, setPeriod] = useState<Period>("all");
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    Orders: true,
    "In-House Products": false,
    Reports: false,
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [slipStates, setSlipStates] = useState<Record<string, "verified" | "pending" | "flagged">>({
    "TB-88412-X": "verified",
    "CBE-10944-M": "pending",
    "TB-88390-R": "flagged",
  });

  const notifRef = useRef<HTMLDivElement>(null);
  const msgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (msgRef.current && !msgRef.current.contains(event.target as Node)) {
        setShowMessages(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const stats = PERIOD_STATS[period];

  const periodOptions: { value: Period; label: string; sub: string }[] = [
    { value: "all", label: "All Time", sub: "Lifetime recorded operations (Demo)" },
    { value: "year", label: "This Year", sub: "2026/27 annual performance" },
    { value: "month", label: "This Month", sub: "Current month overview" },
    { value: "week", label: "This Week", sub: "Current business week" },
    { value: "today", label: "Today", sub: "Today's live traffic" },
  ];

  const kpis = [
    {
      title: "Total Revenue",
      value: formatETB(stats.totalRevenue),
      subtext: `${stats.totalOrders.toLocaleString()} paid transactions`,
      icon: TrendingUp,
      iconColor: "text-[#2563EB] bg-[#2563EB]/10",
    },
    {
      title: "Active Orders",
      value: stats.totalOrders.toLocaleString(),
      subtext: `${stats.pendingOrders} pending action`,
      icon: ShoppingBag,
      iconColor: "text-blue-600 bg-blue-500/10",
    },
    {
      title: "Active Customers",
      value: stats.activeCustomers.toLocaleString(),
      subtext: "Mobile & Telegram users",
      icon: Users,
      iconColor: "text-emerald-600 bg-emerald-500/10",
    },
    {
      title: "Partner Stores",
      value: stats.partnerStores.toLocaleString(),
      subtext: "Verified merchant shops",
      icon: Store,
      iconColor: "text-purple-600 bg-purple-500/10",
    },
    {
      title: "Delivered",
      value: stats.deliveredOrders.toLocaleString(),
      subtext: "Fulfillment completed",
      icon: CheckCircle2,
      iconColor: "text-emerald-600 bg-emerald-500/10",
    },
    {
      title: "Active Catalog",
      value: stats.activeCatalog.toLocaleString(),
      subtext: `${stats.lowStockCount} low-stock items`,
      icon: Package,
      iconColor: "text-amber-600 bg-amber-500/10",
    },
  ];

  const topProducts = [
    {
      name: "The Essential Textured Chino Kaki Jeans",
      category: "Men's Fashion",
      revenue: formatETB(3479000),
      stock: 48,
    },
    {
      name: "Men's Washed Black Denim Baggy Jeans",
      category: "Denim & Pants",
      revenue: formatETB(3044200),
      stock: 22,
    },
    {
      name: "Home Match Jersey (2025/2026 Edition)",
      category: "Sports Jersey",
      revenue: formatETB(1572500),
      stock: 95,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF8] text-[#1A1615] flex flex-col font-sans">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Obsidian Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 z-50 bg-[#141211] text-white flex flex-col transition-all duration-300 ease-in-out border-r border-white/10 shadow-2xl",
          isCollapsed ? "lg:w-20" : "lg:w-64",
          sidebarOpen ? "w-64 translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div
          className={cn(
            "h-16 flex items-center border-b border-white/10 shrink-0 transition-all duration-300",
            isCollapsed ? "justify-center px-2" : "justify-between px-4"
          )}
        >
          {isCollapsed ? (
            <button
              type="button"
              onClick={() => setIsCollapsed(false)}
              className="flex items-center justify-center p-1.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              title="Expand Sidebar"
            >
              <img
                src="/e-gebeya-logo-mark.png"
                alt="E-Gebeya"
                className="h-7 w-auto object-contain drop-shadow-[0_2px_8px_rgba(37,99,235,0.4)]"
              />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setActiveView("dashboard")}
                className="flex items-center gap-3 min-w-0 group text-left cursor-pointer"
              >
                <img
                  src="/e-gebeya-logo-mark.png"
                  alt="E-Gebeya"
                  className="h-8 w-auto object-contain drop-shadow-[0_2px_10px_rgba(37,99,235,0.35)] group-hover:scale-105 transition-transform"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-black text-white tracking-wider flex items-center gap-1.5 leading-none">
                    E-GEBEYA
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#2563EB] text-white">
                      ERP
                    </span>
                  </span>
                  <span className="font-ethiopic text-[10px] text-white/50 font-medium tracking-wide mt-1">
                    ኢ-ገበያ አስተዳደር
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsCollapsed(true)}
                className="hidden lg:flex p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Collapse Sidebar"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-4">
          {NAV_SECTIONS.map((section, idx) => (
            <div key={idx}>
              {isCollapsed ? (
                <div className="my-2 border-t border-white/10" />
              ) : (
                <p className="text-[11px] font-semibold text-white/40 uppercase tracking-widest px-3 mb-2">
                  {section.title}
                </p>
              )}

              <ul className="space-y-1">
                {section.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  const hasChildren = item.children && item.children.length > 0;
                  const isSubmenuOpen = openMenus[item.label];
                  const active = item.view && activeView === item.view;

                  if (!hasChildren && item.view) {
                    return (
                      <li key={itemIdx}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveView(item.view!);
                            setSidebarOpen(false);
                          }}
                          className={cn(
                            "relative w-full flex items-center rounded-lg text-sm transition-all duration-200 cursor-pointer",
                            isCollapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2",
                            active
                              ? "bg-white/15 text-white font-medium shadow-xs"
                              : "text-white/60 hover:bg-white/8 hover:text-white/90"
                          )}
                        >
                          {active && (
                            <span
                              className={cn(
                                "absolute top-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]",
                                isCollapsed ? "left-1 h-3 w-1" : "-left-3 h-4 w-1"
                              )}
                            />
                          )}
                          <Icon
                            className={cn(
                              "w-4 h-4 shrink-0",
                              active ? "text-white" : "text-white/60"
                            )}
                          />
                          {!isCollapsed && (
                            <span className="flex-1 text-left truncate">
                              {item.label}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li key={itemIdx} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          if (isCollapsed) setIsCollapsed(false);
                          setOpenMenus((prev) => ({
                            ...prev,
                            [item.label]: !prev[item.label],
                          }));
                        }}
                        className={cn(
                          "w-full flex items-center rounded-lg text-sm text-white/60 hover:bg-white/8 hover:text-white/90 transition-all duration-200 cursor-pointer",
                          isCollapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2"
                        )}
                      >
                        <Icon className="w-4 h-4 text-white/60 shrink-0" />
                        {!isCollapsed && (
                          <>
                            <span className="flex-1 text-left truncate">
                              {item.label}
                            </span>
                            {isSubmenuOpen ? (
                              <ChevronDown className="w-3.5 h-3.5 text-white/40" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                            )}
                          </>
                        )}
                      </button>

                      {!isCollapsed && isSubmenuOpen && item.children && (
                        <div className="pl-9 pr-2 py-1 space-y-1 border-l border-white/10 ml-5">
                          {item.children.map((sub, subIdx) => (
                            <button
                              key={subIdx}
                              type="button"
                              onClick={() => {
                                setActiveView(sub.view);
                                setSidebarOpen(false);
                              }}
                              className={cn(
                                "block w-full text-left px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer",
                                activeView === sub.view
                                  ? "text-white font-semibold bg-white/10"
                                  : "text-white/50 hover:text-white hover:bg-white/5"
                              )}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div
          className={cn(
            "border-t border-white/10 bg-[#0E0D0C]",
            isCollapsed ? "p-2.5 flex justify-center" : "p-3.5"
          )}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center font-bold text-[#2563EB] text-xs shrink-0">
              OP
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  Operations Admin
                </p>
                <p className="text-[10px] text-white/50 truncate">
                  Synthetic Sandbox Mode
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div
        className={cn(
          "flex flex-col flex-1 transition-all duration-300 ease-in-out",
          isCollapsed ? "lg:pl-20" : "lg:pl-64"
        )}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-xs border-b border-[#E8E0DA] flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg text-[#786B65] hover:bg-[#F5EFEB] lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex p-2 rounded-lg text-[#786B65] hover:bg-[#F5EFEB] cursor-pointer"
              title="Toggle sidebar"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>

            <div className="hidden sm:flex items-center gap-2 rounded-lg border border-[#E8E0DA] bg-[#FCFAF8] px-3 py-1.5 text-xs text-[#786B65] w-64">
              <Search className="w-3.5 h-3.5" />
              <span>Search orders, vendors, slips...</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications Popover */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowMessages(false);
                }}
                className="relative p-2 rounded-lg text-[#786B65] hover:bg-[#F5EFEB] cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#2563EB]" />
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[#E8E0DA] bg-white shadow-xl p-3 space-y-2 z-50">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Operational Alerts</span>
                    <button onClick={() => setShowNotifications(false)}>
                      <X className="w-3.5 h-3.5 text-[#786B65]" />
                    </button>
                  </div>
                  <div className="rounded-lg bg-[#FCFAF8] border border-[#E8E0DA] p-2.5 text-xs">
                    <div className="font-semibold">New Telebirr Order #EG-10495</div>
                    <div className="text-[11px] text-[#786B65] mt-0.5">
                      Sample order ETB 3,450 awaiting hub pickup
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#FCFAF8] border border-[#E8E0DA] p-2.5 text-xs">
                    <div className="font-semibold">SLA Warning (&gt;12h)</div>
                    <div className="text-[11px] text-[#786B65] mt-0.5">
                      #EG-10492 in Bole dispatch queue
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Messages Popover */}
            <div className="relative" ref={msgRef}>
              <button
                type="button"
                onClick={() => {
                  setShowMessages(!showMessages);
                  setShowNotifications(false);
                }}
                className="p-2 rounded-lg text-[#786B65] hover:bg-[#F5EFEB] cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              {showMessages && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[#E8E0DA] bg-white shadow-xl p-3 space-y-2 z-50">
                  <div className="text-xs font-bold">Fleet Dispatch Notes</div>
                  <div className="rounded-lg bg-[#FCFAF8] border border-[#E8E0DA] p-2.5 text-xs">
                    <div className="font-semibold">Driver Sample A</div>
                    <div className="text-[11px] text-[#786B65] mt-0.5">
                      Arrived at Bole pickup point for #EG-10492.
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-[#E8E0DA]">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center text-xs font-bold">
                DA
              </div>
              <div className="text-xs leading-tight">
                <div className="font-semibold">Demo Admin</div>
                <div className="text-[10px] text-[#786B65]">Super Administrator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#1A1615]">
                {activeView === "dashboard" && "Executive Operations Dashboard"}
                {activeView === "orders" && "Order Pipeline"}
                {activeView === "prepayments" && "Pre-Payment Slip Verification"}
                {activeView === "fleet" && "Delivery Fleet & Riders"}
                {activeView === "products" && "Product Catalog"}
                {activeView === "fraud" && "Fraud & Device Intelligence"}
              </h1>
              <p className="text-xs sm:text-sm text-[#786B65] mt-1">
                E-Gebeya marketplace live operations, multi-vendor pipeline, and delivery fleet.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveView("orders")}
                className="px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs transition-colors shadow-xs cursor-pointer"
              >
                Order Pipeline
              </button>
              <button
                type="button"
                onClick={() => setActiveView("prepayments")}
                className="flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#E8E0DA] bg-white hover:bg-[#F5EFEB] text-[#1A1615] font-semibold text-xs transition-colors shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Verify Slips</span>
              </button>
            </div>
          </div>

          {activeView === "prepayments" ? (
            <div className="rounded-xl bg-white border border-[#E8E0DA] p-6 card-shadow space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold">Telebirr &amp; CBE Slip Reconciliation</h3>
                  <p className="text-xs text-[#786B65]">
                    Verify mobile money references prior to unlocking merchant stock.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView("dashboard")}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Back to Dashboard
                </button>
              </div>
              <div className="divide-y divide-[#E8E0DA]">
                {[
                  { ref: "TB-88412-X", method: "Telebirr", order: "#EG-10492", amount: 5347.5 },
                  { ref: "CBE-10944-M", method: "CBE Birr", order: "#EG-10491", amount: 2029.75 },
                  { ref: "TB-88390-R", method: "Telebirr", order: "#EG-10490", amount: 3715.0 },
                ].map((row) => (
                  <div key={row.ref} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold font-mono">{row.ref}</div>
                      <div className="text-xs text-[#786B65]">
                        {row.method} • {row.order} • {formatETB(row.amount)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={slipStates[row.ref]} />
                      <button
                        type="button"
                        onClick={() =>
                          setSlipStates((p) => ({ ...p, [row.ref]: "verified" }))
                        }
                        className="rounded-md bg-emerald-600 text-white px-2.5 py-1 text-xs font-semibold cursor-pointer"
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Period Filter Bar */}
              <div className="flex items-center justify-between gap-4 p-1.5 rounded-xl bg-[#F5EFEB]/60 border border-[#E8E0DA] overflow-x-auto">
                <div className="flex gap-1">
                  {periodOptions.map((p) => {
                    const active = period === p.value;
                    return (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() => setPeriod(p.value)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                          active
                            ? "bg-white text-[#1A1615] shadow-xs border border-[#E8E0DA]"
                            : "text-[#786B65] hover:text-[#1A1615] hover:bg-white/40"
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
                <div className="hidden md:flex items-center gap-2 text-xs text-[#786B65] pr-3 font-medium">
                  <Clock className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>{periodOptions.find((p) => p.value === period)?.sub}</span>
                </div>
              </div>

              {/* Quick Launchpad Actions */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    label: "Manage Orders",
                    sub: `${stats.totalOrders.toLocaleString()} active records`,
                    icon: ShoppingBag,
                    color: "bg-blue-500/10 text-blue-600",
                    target: "orders" as IgabiaView,
                  },
                  {
                    label: "Pre-Payment Slips",
                    sub: "Telebirr & CBE",
                    icon: CreditCard,
                    color: "bg-emerald-500/10 text-emerald-600",
                    target: "prepayments" as IgabiaView,
                  },
                  {
                    label: "Product Catalog",
                    sub: `${stats.activeCatalog} items`,
                    icon: Package,
                    color: "bg-amber-500/10 text-amber-600",
                    target: "products" as IgabiaView,
                  },
                  {
                    label: "Delivery Fleet",
                    sub: "Active drivers",
                    icon: Truck,
                    color: "bg-purple-500/10 text-purple-600",
                    target: "fleet" as IgabiaView,
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.label}
                      type="button"
                      onClick={() => setActiveView(card.target)}
                      className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E8E0DA] bg-white hover:bg-[#F5EFEB]/40 hover:border-[#2563EB]/40 transition-all group card-shadow text-left cursor-pointer"
                    >
                      <div className={cn("rounded-lg p-2.5 group-hover:scale-105 transition-transform", card.color)}>
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div>
                        <span className="text-xs sm:text-sm font-bold text-[#1A1615] block">
                          {card.label}
                        </span>
                        <span className="text-[11px] text-[#786B65]">{card.sub}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Late Orders Alert Banner */}
              <div className="p-4 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] flex flex-col sm:flex-row sm:items-center justify-between gap-3 card-shadow">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#2563EB]/15 text-[#2563EB]">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#6D2815]">
                      Late Order Alert: {stats.lateOrdersCount} Order
                      {stats.lateOrdersCount === 1 ? "" : "s"} Require Operational Follow-up
                    </h4>
                    <p className="text-xs text-[#9C4B2E] mt-0.5">
                      Fulfillment delays monitored across Bole, Kazanchis, and Merkato corridors.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView("orders")}
                  className="self-start sm:self-auto text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Inspect Delayed <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Executive KPI Deck (6 Cards) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {kpis.map((kpi, idx) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#E8E0DA] bg-white p-4 flex flex-col justify-between card-shadow hover:border-[#2563EB]/30 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-semibold text-[#786B65] uppercase tracking-wider">
                            {kpi.title}
                          </span>
                          <div className={`rounded-md p-1 ${kpi.iconColor}`}>
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                        </div>
                        <p className="text-base sm:text-lg font-bold text-[#1A1615] tracking-tight">
                          {kpi.value}
                        </p>
                      </div>
                      <p className="text-[11px] text-[#786B65] mt-2 border-t border-[#E8E0DA]/60 pt-1.5 truncate">
                        {kpi.subtext}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Main 2-Column Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-xl bg-white border border-[#E8E0DA] card-shadow">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="text-base font-bold text-[#1A1615]">Recent Orders</h3>
                      <p className="text-xs text-[#786B65]">
                        Live orders with status tracking and late-delivery alerts
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveView("orders")}
                      className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center cursor-pointer"
                    >
                      View all <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E8E0DA] text-[#786B65] uppercase tracking-wider bg-[#F9F6F3]/50">
                          <th className="py-2.5 pl-3 font-semibold">Order</th>
                          <th className="py-2.5 font-semibold">Customer</th>
                          <th className="py-2.5 font-semibold">Store</th>
                          <th className="py-2.5 font-semibold">Total (ETB)</th>
                          <th className="py-2.5 font-semibold">Status</th>
                          <th className="py-2.5 pr-3 text-right font-semibold">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E8E0DA]/60">
                        {DEMO_ORDERS.map((ord, idx) => (
                          <tr key={idx} className="hover:bg-[#F9F6F3]/60 transition-colors">
                            <td className="py-3.5 pl-3">
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-1 h-7 rounded-full ${
                                    ord.lateLevel === "critical"
                                      ? "bg-rose-500"
                                      : ord.lateLevel === "warning"
                                      ? "bg-amber-500"
                                      : "bg-transparent"
                                  }`}
                                />
                                <div>
                                  <span className="font-bold text-[#1A1615] block">
                                    {ord.id}
                                  </span>
                                  <span className="text-[11px] text-[#786B65]">{ord.date}</span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5">
                              <span className="font-semibold text-[#1A1615] block">
                                {ord.customer}
                              </span>
                              <span className="text-[11px] text-[#786B65]">{ord.phone}</span>
                            </td>
                            <td className="py-3.5 text-[#786B65]">{ord.store}</td>
                            <td className="py-3.5">
                              <span className="font-bold text-[#1A1615] block">
                                {formatETB(ord.total)}
                              </span>
                              <span className="text-[10px] text-[#786B65] uppercase font-semibold">
                                {ord.paymentMethod}
                              </span>
                            </td>
                            <td className="py-3.5">
                              <StatusBadge status={ord.status} />
                            </td>
                            <td className="py-3.5 pr-3 text-right">
                              <button
                                type="button"
                                onClick={() => setActiveView("prepayments")}
                                className="p-1.5 rounded-lg text-[#786B65] hover:text-[#2563EB] hover:bg-[#F5EFEB] transition-colors inline-block cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div className="p-6 rounded-xl bg-white border border-[#E8E0DA] card-shadow space-y-4">
                    <h3 className="text-xs font-bold text-[#1A1615] uppercase tracking-wider">
                      Marketing &amp; Growth Channels
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl border border-[#E8E0DA] bg-[#FBF9F7] flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600">
                            <Send className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold">Telegram Funnel</h5>
                            <p className="text-[11px] text-[#786B65]">
                              2,410 bot conversions this week
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-blue-600" />
                      </div>

                      <div className="p-3.5 rounded-xl border border-[#E8E0DA] bg-[#FBF9F7] flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                            <MessageSquare className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold">SMS Campaigns</h5>
                            <p className="text-[11px] text-[#786B65]">
                              Ethio Telecom &amp; Safaricom
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#2563EB]" />
                      </div>

                      <div className="p-3.5 rounded-xl border border-[#E8E0DA] bg-[#FBF9F7] flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">
                            <Gift className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold">Spin the Wheel</h5>
                            <p className="text-[11px] text-[#786B65]">
                              Active engagement rewards
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-xl bg-white border border-[#E8E0DA] card-shadow space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-wider">
                        Top Products
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveView("products")}
                        className="text-xs text-[#2563EB] font-semibold hover:underline cursor-pointer"
                      >
                        View catalog
                      </button>
                    </div>
                    <div className="space-y-3">
                      {topProducts.map((p, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 pb-3 border-b border-[#E8E0DA]/60 last:border-none last:pb-0"
                        >
                          <div className="w-11 h-11 rounded-lg bg-[#F5EFEB] border border-[#E8E0DA] flex items-center justify-center shrink-0">
                            <Package className="w-4 h-4 text-[#786B65]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold truncate">{p.name}</h4>
                            <p className="text-[11px] text-[#786B65]">
                              {p.category} · {p.stock} in stock
                            </p>
                            <p className="text-xs font-semibold text-[#2563EB] mt-0.5">
                              {p.revenue}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
