export type SystemSlug =
  | "igabia"
  | "efms"
  | "bakery"
  | "nikisat"
  | "fafresh";

export interface SystemMeta {
  slug: SystemSlug;
  code: string;
  name: string;
  amharic?: string;
  domain: string;
  accent: "cobalt" | "navy" | "primary" | "gold" | "emerald";
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  metrics: { label: string; value: string; note: string }[];
  modules: string[];
  architectureFlow: { step: string; actor: string; detail: string }[];
  deploymentUrl?: string;
}

export const SYSTEMS: SystemMeta[] = [
  {
    slug: "igabia",
    code: "SYS-01",
    name: "Igabia (E-Gebeya ERP)",
    amharic: "ኢ-ገበያ አስተዳደር",
    domain: "Omnichannel Multi-Vendor ERP & Fleet Ops",
    accent: "cobalt",
    summary:
      "Multi-vendor marketplace operations engine unifying web storefront orders, Telegram funnel captures, Telebirr/CBE prepayment verification, fraud checks, and delivery rider dispatch.",
    problem:
      "Multi-vendor retail across Telegram, SMS, and web creates fragmented order intake, unverified bank transfer screenshots, and delayed driver dispatch without SLA visibility.",
    solution:
      "Built a unified Next.js App Router operations ledger backed by Supabase PostgreSQL with dedicated prepayment slip verification, fraud flagging, vendor settlement tracking, and SLA escalation queues.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase PostgreSQL",
      "Telegram Funnel",
      "Tailwind CSS v4",
    ],
    metrics: [
      { label: "Operational Modules", value: "20+", note: "Orders, Prepayments, Fraud, Vendors, Fleet" },
      { label: "Payment Channels", value: "Telebirr / CBE", note: "Slip & reference reconciliation" },
      { label: "Intake Channels", value: "Web + Telegram", note: "Unified order state machine" },
    ],
    modules: [
      "orders",
      "prepayments",
      "fraud-detection",
      "delivery-men",
      "vendors",
      "salesmen",
      "products",
      "categories",
      "promotions",
      "spin-wheel",
      "sms",
      "telegram",
      "reports",
    ],
    architectureFlow: [
      { step: "01", actor: "Web / Telegram Bot", detail: "Captures multi-vendor cart & creates pending order ledger row" },
      { step: "02", actor: "Prepayment Queue", detail: "Matches Telebirr or CBE transfer slip reference before unlocking stock" },
      { step: "03", actor: "Fraud Guard", detail: "Scores duplicate slips, velocity anomalies, and flagged phone patterns" },
      { step: "04", actor: "Fleet Dispatch", detail: "Assigns delivery rider with >12h warning and >24h SLA escalation" },
    ],
  },
  {
    slug: "efms",
    code: "SYS-02",
    name: "Trust Tech EFMS",
    domain: "Corporate Expenditure & Budget Governance",
    accent: "navy",
    summary:
      "Request-first corporate financial management platform enforcing strict 6-stage expenditure approvals, departmental budget caps, procurement tracking, and immutable audit trails.",
    problem:
      "Paper request slips and post-facto spreadsheets cause unauthorized spending, missing tax invoices, and painful quarterly financial audits.",
    solution:
      "Designed a request-first state machine in Next.js + Drizzle ORM + PostgreSQL where every purchase must clear departmental budget checks, PO issuance, tax receipt upload, and finance manager verification.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "RBAC & Audit Logs",
    ],
    metrics: [
      { label: "Approval Pipeline", value: "6 Stages", note: "Request to cryptographic seal" },
      { label: "Control Model", value: "RBAC + Caps", note: "Quarterly department budget locks" },
      { label: "Core Ledgers", value: "24+ Routes", note: "Banking, Assets, Tax Rates, Disputes" },
    ],
    modules: [
      "financial-requests",
      "approvals",
      "budget",
      "purchases",
      "expenses",
      "income",
      "banking",
      "accounting",
      "assets",
      "departments",
      "suppliers",
      "tax-rates",
      "disputes",
      "reports",
    ],
    architectureFlow: [
      { step: "01", actor: "Requester", detail: "Submits itemized request tagged to department & cost center" },
      { step: "02", actor: "Budget Engine", detail: "Validates remaining quarterly department cap before routing" },
      { step: "03", actor: "Dept Head & Procurement", detail: "Signs off request and generates locked Purchase Order" },
      { step: "04", actor: "Finance Audit", detail: "Verifies uploaded tax invoice, posts ledger entry, seals immutable log" },
    ],
    deploymentUrl: "https://enterprise-financial-managment-tt.vercel.app",
  },
  {
    slug: "bakery",
    code: "SYS-03",
    name: "Bakery Production ERP",
    amharic: "የዳቦ ምርት እና ስርጭት",
    domain: "Industrial Production & Van Route Logistics",
    accent: "primary",
    summary:
      "Warm-ledger production and delivery ERP built for commercial bread operations, combining touch-friendly oven batch scheduling, wholesale van route dispatch, driver cash settlement, and Asrat savings cycles.",
    problem:
      "High-volume early morning bakeries lose margin on unmeasured flour batches, missed wholesale drops, and end-of-shift driver cash discrepancies.",
    solution:
      "Built a cross-platform Next.js + Capacitor Android PWA tuned for standing kitchen terminals, geographic route grouping (Bole, CMC, Summit), driver return reconciliation, and employee Asrat savings tracking.",
    stack: [
      "Next.js 16",
      "Capacitor 8 (Android)",
      "TypeScript",
      "Supabase Realtime",
      "Tailwind CSS v4",
      "Noto Sans Ethiopic",
    ],
    metrics: [
      { label: "Runtime Targets", value: "Web + Android", note: "Capacitor PWA for floor & van use" },
      { label: "Operational Spine", value: "16 Modules", note: "Production, Delivery, Finance, Asrat" },
      { label: "Route Zones", value: "Zone-Grouped", note: "Wholesale dispatch & cash tally" },
    ],
    modules: [
      "production",
      "delivery",
      "orders",
      "cancelled-orders",
      "payments",
      "finance",
      "expenses",
      "savings",
      "hr",
      "suppliers",
      "assets",
      "business-intelligence",
    ],
    architectureFlow: [
      { step: "01", actor: "Kitchen Terminal", detail: "Scales dough recipes & tracks active deck-oven batch timers" },
      { step: "02", actor: "Dispatch Console", detail: "Groups wholesale orders into Bole, CMC, and Summit van manifests" },
      { step: "03", actor: "Driver App", detail: "Logs delivered crates, stale returns, and cash/credit collections" },
      { step: "04", actor: "Ledger & Asrat", detail: "Reconciles daily cash drawer & updates employee savings cycle" },
    ],
    deploymentUrl: "https://bakery-management-system-psi.vercel.app",
  },
  {
    slug: "nikisat",
    code: "SYS-04",
    name: "Nikisat Brand Management",
    domain: "Apparel Storefront, Drops & Margin Ledger",
    accent: "gold",
    summary:
      "Dual-surface apparel brand platform pairing a lookbook-driven consumer catalog and checkout flow with an internal admin ledger for seasonal drops, tags, orders, and unit-level finance.",
    problem:
      "Independent apparel brands struggle to connect limited seasonal drop releases and lookbook storytelling directly to stock tags, order fulfillment, and drop profitability.",
    solution:
      "Architected a unified Next.js + Supabase platform separating the public `(marketing)` storefront (`catalog`, `lookbook`, `checkout`) from a gated `admin/(dashboard)` covering drops, tags, orders, and finance.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "Lookbook Commerce",
    ],
    metrics: [
      { label: "Storefront Surfaces", value: "Catalog + Lookbook", note: "Drop-centric merchandising" },
      { label: "Admin Controls", value: "Drops, Tags, Finance", note: "Gated operational dashboard" },
      { label: "Design Ethos", value: "Editorial Ledger", note: "Clean product cards & checkout" },
    ],
    modules: [
      "(marketing)/catalog",
      "(marketing)/lookbook",
      "(marketing)/products",
      "(marketing)/checkout",
      "admin/drops",
      "admin/products",
      "admin/tags",
      "admin/orders",
      "admin/finance",
    ],
    architectureFlow: [
      { step: "01", actor: "Editorial Lookbook", detail: "Links campaign photography directly to taggable SKU variants" },
      { step: "02", actor: "Drop Scheduler", detail: "Controls live collection windows and limited-run inventory counts" },
      { step: "03", actor: "Checkout Pipeline", detail: "Validates size/variant stock and writes order ledger state" },
      { step: "04", actor: "Drop Finance", detail: "Aggregates revenue, COGS, and net margin per seasonal drop" },
    ],
    deploymentUrl: "https://nikisat-brand-management.vercel.app",
  },
  {
    slug: "fafresh",
    code: "SYS-05",
    name: "Fafresh Cultural Kitchen",
    amharic: "ፋፍሬሽ ባህላዊ ምግብ ቤት",
    domain: "6-Language QR Menu & Kitchen Admin",
    accent: "emerald",
    summary:
      "Mobile-first QR dining menu serving 57+ dishes across 6 languages (English, Amharic, Afaan Oromoo, Tigrinya, Chinese, Arabic) with half/full portion pricing, nutrition macros, and real-time admin control.",
    problem:
      "Paper menus break during fasting seasons, cannot serve international guests in native scripts, and create ordering friction around portion sizes and dietary nutrition.",
    solution:
      "Built a zero-friction mobile menu in Next.js + Prisma 7 + PostgreSQL + Supabase Storage with smart language fallback chains, sharp WebP image compression, nutrition macro modals, and instant item availability toggles.",
    stack: [
      "Next.js 16",
      "Prisma 7",
      "PostgreSQL",
      "Supabase Storage",
      "Sharp WebP",
      "6-Language i18n",
    ],
    metrics: [
      { label: "Supported Locales", value: "6 Languages", note: "EN, አማርኛ, OR, ትግርኛ, 中文, AR" },
      { label: "Catalog Depth", value: "57+ Dishes", note: "Fasting, Lunch/Dinner, Breakfast, Drinks" },
      { label: "Media Pipeline", value: "Sharp WebP", note: "Auto-compressed on admin upload" },
    ],
    modules: [
      "menu (QR mobile view)",
      "6-locale i18n engine",
      "half/full size pricing",
      "nutrition macro modal",
      "floating order builder",
      "admin/dashboard CRUD",
      "sharp WebP uploader",
    ],
    architectureFlow: [
      { step: "01", actor: "Table QR Scan", detail: "Opens mobile-constrained menu with instant category tabs" },
      { step: "02", actor: "i18n Resolver", detail: "Translates UI + dish labels with Tigrinya -> Amharic -> English fallback" },
      { step: "03", actor: "Cart & Nutrition", detail: "Supports Half/Full price toggles, macro inspection, and counter summary" },
      { step: "04", actor: "Kitchen Admin", detail: "Toggles 86'd dish availability & compresses new photos to WebP" },
    ],
    deploymentUrl: "https://fafreshculturalkitchenmenu.vercel.app",
  },
];

/* -------------------------------------------------------------------------- */
/* 100% SYNTHETIC SANDBOX DATA FOR INTERACTIVE DEMONSTRATION ONLY             */
/* -------------------------------------------------------------------------- */

export interface SyntheticOrder {
  id: string;
  vendor: string;
  channel: "Telegram Bot" | "Web Store";
  paymentRef: string;
  method: "Telebirr" | "CBE";
  amountEtb: number;
  slipStatus: "Verified" | "Pending Check" | "Flagged Duplicate";
  slaHours: number;
  zone: string;
}

export const SYNTHETIC_IGABIA_ORDERS: SyntheticOrder[] = [
  {
    id: "EG-9410",
    vendor: "Merkato Textile Hub",
    channel: "Telegram Bot",
    paymentRef: "TB-88412-X",
    method: "Telebirr",
    amountEtb: 4850,
    slipStatus: "Verified",
    slaHours: 3,
    zone: "Bole",
  },
  {
    id: "EG-9411",
    vendor: "Addis Roast & Spice",
    channel: "Web Store",
    paymentRef: "CBE-10944-M",
    method: "CBE",
    amountEtb: 2300,
    slipStatus: "Pending Check",
    slaHours: 14,
    zone: "Kazanchis",
  },
  {
    id: "EG-9412",
    vendor: "Piassa Electronics",
    channel: "Telegram Bot",
    paymentRef: "TB-88390-R",
    method: "Telebirr",
    amountEtb: 14900,
    slipStatus: "Flagged Duplicate",
    slaHours: 26,
    zone: "Piassa",
  },
  {
    id: "EG-9413",
    vendor: "Bole Homeware Co.",
    channel: "Web Store",
    paymentRef: "CBE-10951-A",
    method: "CBE",
    amountEtb: 6150,
    slipStatus: "Verified",
    slaHours: 5,
    zone: "CMC",
  },
];

export const EFMS_STAGES = [
  { key: "RequestSubmitted", label: "Request Submitted", actor: "Operations Analyst" },
  { key: "DeptApproved", label: "Department Approved", actor: "Department Head" },
  { key: "PurchaseOrderIssued", label: "PO Issued", actor: "Procurement Lead" },
  { key: "ReceiptAttached", label: "Tax Invoice Attached", actor: "Vendor / Buyer" },
  { key: "FinanceVerified", label: "Finance Verified", actor: "Finance Manager" },
  { key: "Completed", label: "Cryptographic Seal", actor: "Immutable Audit Log" },
] as const;

export const SYNTHETIC_DEPARTMENT_BUDGETS = [
  { dept: "Logistics & Fleet", allocated: 450000, spent: 312000, pending: 48000 },
  { dept: "Cloud & Infrastructure", allocated: 280000, spent: 195000, pending: 22000 },
  { dept: "Procurement & Stock", allocated: 620000, spent: 518000, pending: 64000 },
];

export interface SyntheticBatch {
  id: string;
  product: string;
  amharic: string;
  trays: number;
  flourKg: number;
  oven: string;
  status: "Baking" | "Cooling" | "Dispatched";
  remainingMin: number;
}

export const SYNTHETIC_BAKERY_BATCHES: SyntheticBatch[] = [
  { id: "B-041", product: "Standard White Loaf (200g)", amharic: "ነጭ ዳቦ", trays: 48, flourKg: 120, oven: "Deck Oven A", status: "Baking", remainingMin: 14 },
  { id: "B-042", product: "Whole Wheat Sandwich", amharic: "ሙሉ ስንዴ", trays: 28, flourKg: 75, oven: "Deck Oven B", status: "Cooling", remainingMin: 0 },
  { id: "B-043", product: "Sweet Tea Buns (Pack 12)", amharic: "ጣፋጭ ባን", trays: 36, flourKg: 60, oven: "Rotary Rack 1", status: "Dispatched", remainingMin: 0 },
];

export const SYNTHETIC_VAN_ROUTES = [
  { route: "Zone 01 - Bole & Atlas", driver: "Sample Driver A", crates: 64, collectedEtb: 38400, returns: 2 },
  { route: "Zone 02 - CMC & Ayat", driver: "Sample Driver B", crates: 52, collectedEtb: 31200, returns: 0 },
  { route: "Zone 03 - Summit & Goro", driver: "Sample Driver C", crates: 40, collectedEtb: 23800, returns: 1 },
];

export const SYNTHETIC_NIKISAT_DROPS = [
  { sku: "NK-26-01", title: "Obsidian Heavyweight Tee", drop: "Drop 03: Addis Concrete", tag: "Essential", stock: 18, priceEtb: 2450, marginPct: 54 },
  { sku: "NK-26-02", title: "Terracotta Utility Overshirt", drop: "Drop 03: Addis Concrete", tag: "Outerwear", stock: 7, priceEtb: 5200, marginPct: 48 },
  { sku: "NK-26-03", title: "Raw Canvas Tote", drop: "Drop 02: Archive", tag: "Accessories", stock: 31, priceEtb: 1650, marginPct: 62 },
];

export type MenuLocale = "en" | "am" | "or" | "ti" | "zh" | "ar";

export const FAFRESH_LOCALE_LABELS: Record<MenuLocale, string> = {
  en: "English",
  am: "አማርኛ",
  or: "Afaan Oromoo",
  ti: "ትግርኛ",
  zh: "中文",
  ar: "العربية",
};

export const FAFRESH_UI_STRINGS: Record<
  MenuLocale,
  { subtitle: string; fastingBadge: string; half: string; full: string; add: string; kcal: string }
> = {
  en: { subtitle: "Table QR Digital Menu", fastingBadge: "Fasting", half: "Half", full: "Full", add: "Add", kcal: "kcal" },
  am: { subtitle: "የጠረጴዛ ዲጂታል ሜኑ", fastingBadge: "የጾም", half: "ግማሽ", full: "ሙሉ", add: "ጨምር", kcal: "ካሎሪ" },
  or: { subtitle: "Meenuu Dijitaalaa", fastingBadge: "Sooma", half: "Walakkaa", full: "Guutuu", add: "Ida'i", kcal: "kcal" },
  ti: { subtitle: "ዲጂታል ሜኑ ጠረጴዛ", fastingBadge: "ጾም", half: "ፍርቂ", full: "ምሉእ", add: "ወስኽ", kcal: "ካሎሪ" },
  zh: { subtitle: "桌面扫码数字菜单", fastingBadge: "素食", half: "半份", full: "整份", add: "加入", kcal: "千卡" },
  ar: { subtitle: "القائمة الرقمية للطاولة", fastingBadge: "صيامي", half: "نصف", full: "كامل", add: "إضافة", kcal: "سعرة" },
};

export const SYNTHETIC_FAFRESH_MENU = [
  {
    id: "ff-1",
    category: "Lunch & Dinner",
    fasting: false,
    halfPrice: 480,
    fullPrice: 820,
    calories: 640,
    proteinG: 46,
    carbsG: 32,
    fatG: 34,
    available: true,
    names: {
      en: "Special Shekla Tibs",
      am: "ስፔሻል ሸክላ ጥብስ",
      or: "Tibsii Addaa",
      ti: "ስፔሻል ሸክላ ጥብሲ",
      zh: "埃塞俄比亚砂锅烤肉",
      ar: "تيبس فخار خاص",
    },
  },
  {
    id: "ff-2",
    category: "Fasting",
    fasting: true,
    halfPrice: 340,
    fullPrice: 560,
    calories: 510,
    proteinG: 21,
    carbsG: 68,
    fatG: 16,
    available: true,
    names: {
      en: "Beyaynetu Cultural Platter",
      am: "በያይነቱ ባህላዊ ምግብ",
      or: "Beyaaynetuu Aadaa",
      ti: "በያይነቱ ባህላዊ መግቢ",
      zh: "传统素食拼盘",
      ar: "طبق بياينيتو النباتي",
    },
  },
  {
    id: "ff-3",
    category: "Breakfast",
    fasting: true,
    halfPrice: null,
    fullPrice: 290,
    calories: 420,
    proteinG: 14,
    carbsG: 58,
    fatG: 14,
    available: true,
    names: {
      en: "Chechebsa with Spiced Berbere",
      am: "ጨጨብሳ በበርበሬ",
      or: "Caccabsaa",
      ti: "ጨጨብሳ ብበርበረ",
      zh: "香料烤饼碎",
      ar: "شيشيبسا بالتوابل",
    },
  },
];
