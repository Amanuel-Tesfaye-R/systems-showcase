"use client";

import React, { useState, useMemo } from "react";
import { Globe, ShoppingBag, X, Plus, Minus, Flame, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Locale = "en" | "am" | "or" | "ti" | "zh" | "ar";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  am: "አማርኛ",
  or: "Afaan Oromoo",
  ti: "ትግርኛ",
  zh: "中文",
  ar: "العربية",
};

const TRANSLATIONS: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    all: string;
    half: string;
    full: string;
    special: string;
    add: string;
    cartTitle: string;
    added: string;
    clear: string;
    total: string;
  }
> = {
  en: {
    title: "Our Menu",
    subtitle: "Explore our authentic cultural dishes made with fresh ingredients and traditional recipes",
    all: "All",
    half: "Half",
    full: "Full",
    special: "Our Special",
    add: "Add",
    cartTitle: "Your Order",
    added: "added to order",
    clear: "Clear",
    total: "Total",
  },
  am: {
    title: "የእኛ ምናሌ",
    subtitle: "በትኩስ ግብዓቶች እና በባህላዊ የምግብ አሰራር የተዘጋጁ ጣፋጭ ምግቦችን ይመልከቱ",
    all: "ሁሉም",
    half: "ግማሽ",
    full: "ሙሉ",
    special: "ልዩ ምግብ",
    add: "ጨምር",
    cartTitle: "የእርስዎ ትዕዛዝ",
    added: "ወደ ትዕዛዝ ታክሏል",
    clear: "አጽዳ",
    total: "ጠቅላላ",
  },
  or: {
    title: "Meenuu Keenya",
    subtitle: "Nyaata aadaa qulqulluu fi qophaa'ina aadaatiin hojjetame daawwadhaa",
    all: "Hunda",
    half: "Walakkaa",
    full: "Guutuu",
    special: "Addaa Keenya",
    add: "Ida'i",
    cartTitle: "Ajaja Keessan",
    added: "ajajatti dabalameera",
    clear: "Haqi",
    total: "Ida'ama",
  },
  ti: {
    title: "ዝርዝር ምግብና",
    subtitle: "ብሓድሽ እታውታትን ብባህላዊ ኣሰራርሓን ዝተዳለዉ ምግብታት ርኣዩ",
    all: "ኩሉ",
    half: "ፍርቂ",
    full: "ምሉእ",
    special: "ፍሉይ ምግቢ",
    add: "ወስኽ",
    cartTitle: "ትእዛዝኩም",
    added: "ናብ ትእዛዝ ተወሲኹ",
    clear: "ኣጽሪ",
    total: "ጠቅላላ",
  },
  zh: {
    title: "精选菜单",
    subtitle: "采用新鲜食材和传统食谱烹制的正宗文化美食",
    all: "全部",
    half: "半份",
    full: "整份",
    special: "招牌推荐",
    add: "加入",
    cartTitle: "您的点单",
    added: "已加入点单",
    clear: "清空",
    total: "总计",
  },
  ar: {
    title: "قائمتنا",
    subtitle: "استكشف أطباقنا الثقافية الأصيلة المحضرة بمكونات طازجة ووصفات تقليدية",
    all: "الكل",
    half: "نصف",
    full: "كامل",
    special: "طبقنا الخاص",
    add: "إضافة",
    cartTitle: "طلبك",
    added: "تمت الإضافة إلى الطلب",
    clear: "مسح",
    total: "المجموع",
  },
};

const CATEGORIES = [
  { slug: "lunch-dinner", label: { en: "Lunch & Dinner", am: "ምሳ እና እራት", or: "Laaqana & Irbaata", ti: "ምሳሕን ድራርን", zh: "午晚餐", ar: "الغداء والعشاء" } },
  { slug: "fasting", label: { en: "Fasting", am: "የጾም ምግቦች", or: "Nyaata Soomaa", ti: "ምግቢ ጾም", zh: "素食", ar: "صيامي" } },
  { slug: "breakfast", label: { en: "Breakfast", am: "ቁርስ", or: "Ciree", ti: "ቁርሲ", zh: "早餐", ar: "الفطور" } },
  { slug: "drinks", label: { en: "Drinks", am: "መጠጦች", or: "Dhugaatii", ti: "መስተታት", zh: "饮品", ar: "المشروبات" } },
];

const MENU_ITEMS = [
  {
    id: "m1",
    category: "lunch-dinner",
    special: true,
    image: "/images/menu/doro-wat.jpeg",
    priceHalf: 550,
    priceFull: 920,
    names: {
      en: "Traditional Doro Wat",
      am: "ባህላዊ ዶሮ ወጥ",
      or: "Doro Wat Aadaa",
      ti: "ባህላዊ ጸብሒ ደርሆ",
      zh: "埃塞传统辣炖鸡",
      ar: "دورو وات تقليدي",
    },
    desc: "Slow-simmered spicy chicken stew with berbere, clarified spiced butter, and boiled egg served with injera.",
    nutrition: { calories: 720, protein: 48, carbs: 42, fats: 36, sodium: 690 },
  },
  {
    id: "m2",
    category: "fasting",
    special: true,
    image: "/images/menu/ethiopian-veggie.jpeg",
    priceHalf: 380,
    priceFull: 620,
    names: {
      en: "Beyaynetu Cultural Platter",
      am: "በያይነቱ ባህላዊ",
      or: "Beyaaynetuu Aadaa",
      ti: "በያይነቱ ባህላዊ",
      zh: "传统素食拼盘",
      ar: "طبق بياينيتو النباتي",
    },
    desc: "Colorful plant-based assortment of red lentils, split peas, collard greens, and spiced chickpea shiro.",
    nutrition: { calories: 540, protein: 22, carbs: 74, fats: 16, sodium: 420 },
  },
  {
    id: "m3",
    category: "lunch-dinner",
    special: false,
    image: "/images/menu/gored-gored.jpeg",
    priceHalf: 640,
    priceFull: 1050,
    names: {
      en: "Special Gored Gored",
      am: "ስፔሻል ጎረድ ጎረድ",
      or: "Gored Gored Addaa",
      ti: "ፍሉይ ጎረድ ጎረድ",
      zh: "香料嫩牛肉块",
      ar: "غوريد غوريد خاص",
    },
    desc: "Tender cubed prime beef tossed in warm spiced niter kibbeh and mitmita chili blend.",
    nutrition: { calories: 680, protein: 54, carbs: 14, fats: 42, sodium: 580 },
  },
  {
    id: "m4",
    category: "fasting",
    special: false,
    image: "/images/menu/fasting-keshet.jpeg",
    priceHalf: 340,
    priceFull: 540,
    names: {
      en: "Fasting Keshet Special",
      am: "የጾም ቀሽት",
      or: "Qashatii Soomaa",
      ti: "ናይ ጾም ቀሽት",
      zh: "特色素食烩菜",
      ar: "كيشيت صيامي",
    },
    desc: "Sautéed seasonal greens, roasted flaxseed dressing, and house-made fasting injera.",
    nutrition: { calories: 460, protein: 18, carbs: 62, fats: 14, sodium: 390 },
  },
  {
    id: "m5",
    category: "breakfast",
    special: false,
    image: "/images/menu/ethiopian-breakfast.jpeg",
    priceHalf: null,
    priceFull: 340,
    names: {
      en: "Spiced Chechebsa",
      am: "ጨጨብሳ",
      or: "Caccabsaa",
      ti: "ጨጨብሳ",
      zh: "香料烤饼碎",
      ar: "شيشيبسا متبلة",
    },
    desc: "Pan-seared shredded flatbread glazed in berbere spiced butter with honey drizzle.",
    nutrition: { calories: 490, protein: 12, carbs: 66, fats: 19, sodium: 340 },
  },
  {
    id: "m6",
    category: "drinks",
    special: true,
    image: "/images/menu/coffee-ceremony.jpeg",
    priceHalf: null,
    priceFull: 180,
    names: {
      en: "Traditional Buna Ceremony",
      am: "ባህላዊ ቡና",
      or: "Buna Aadaa",
      ti: "ባህላዊ ቡን",
      zh: "埃塞传统咖啡仪式",
      ar: "قهوة إثيوبية تقليدية",
    },
    desc: "Freshly roasted single-origin Ethiopian Arabica brewed in a clay jebena with aromatic rue.",
    nutrition: { calories: 15, protein: 0, carbs: 3, fats: 0, sodium: 5 },
  },
];

export function FafreshApp() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sizes, setSizes] = useState<Record<string, "half" | "full">>({});
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartDrawer, setCartDrawer] = useState(false);
  const [toastItem, setToastItem] = useState<string | null>(null);
  const [nutritionModal, setNutritionModal] = useState<(typeof MENU_ITEMS)[0] | null>(null);

  const ui = TRANSLATIONS[locale];
  const isRtl = locale === "ar";

  const filtered = useMemo(() => {
    if (activeCategory === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((i) => i.category === activeCategory);
  }, [activeCategory]);

  function addToCart(item: (typeof MENU_ITEMS)[0]) {
    const size = sizes[item.id] ?? (item.priceFull ? "full" : "half");
    const key = `${item.id}:${size}`;
    setCart((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
    setToastItem(item.names[locale]);
    setTimeout(() => setToastItem(null), 1800);
  }

  const cartEntries = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]) => {
      const [id, size] = key.split(":");
      const item = MENU_ITEMS.find((m) => m.id === id)!;
      const price =
        size === "half" && item.priceHalf ? item.priceHalf : item.priceFull ?? item.priceHalf ?? 0;
      return { key, item, size, qty, price };
    });

  const cartCount = cartEntries.reduce((s, e) => s + e.qty, 0);
  const cartTotal = cartEntries.reduce((s, e) => s + e.qty * e.price, 0);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={cn(
        "min-h-screen bg-[#f9fafb] text-[#171717] flex flex-col font-sans",
        (locale === "am" || locale === "ti") && "font-ethiopic"
      )}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#e5e7eb] bg-white/95 backdrop-blur">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/images/logo.svg" alt="Fafresh" className="h-8 w-8" />
            <span className="font-bold text-sm tracking-tight">Fafresh</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-[#52823e]" />
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="rounded-lg border border-[#e5e7eb] bg-white px-2 py-1 text-xs font-medium focus:outline-none focus:border-[#52823e]"
            >
              {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
                <option key={code} value={code}>
                  {LOCALE_LABELS[code]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden bg-white border-b border-[#e5e7eb]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#52823e]/10 via-[#52823e]/5 to-transparent" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(82,130,62,0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative px-4 py-9 max-w-lg mx-auto text-center">
          <div className="mb-4 flex flex-col items-center gap-2.5">
            <img src="/images/logo.svg" alt="Fafresh Cultural Kitchen" className="h-16 w-16" />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#171717]">Fafresh</h1>
              <p className="text-sm font-medium tracking-wide text-[#52823e]">Cultural Kitchen</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-[#171717]">{ui.title}</h2>
          <p className="mt-2 text-sm text-[#6b7280] max-w-sm mx-auto">{ui.subtitle}</p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur border-b border-[#e5e7eb]">
        <div className="max-w-lg mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
              activeCategory === "all"
                ? "bg-[#52823e] text-white"
                : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb]"
            )}
          >
            {ui.all}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
                activeCategory === cat.slug
                  ? "bg-[#52823e] text-white"
                  : "bg-[#f3f4f6] text-[#4b5563] hover:bg-[#e5e7eb]"
              )}
            >
              {cat.label[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <main className="flex-1 max-w-lg w-full mx-auto px-4 py-5 pb-28 space-y-3.5">
        {filtered.map((item) => {
          const hasBoth = item.priceHalf !== null && item.priceFull !== null;
          const size = sizes[item.id] ?? (item.priceFull ? "full" : "half");
          const activePrice =
            hasBoth && size === "half" ? item.priceHalf! : item.priceFull ?? item.priceHalf ?? 0;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[#e5e7eb] bg-white p-3.5 shadow-xs flex gap-3.5"
            >
              <button
                type="button"
                onClick={() => setNutritionModal(item)}
                className="w-24 h-24 rounded-xl overflow-hidden bg-[#f3f4f6] shrink-0 relative group cursor-pointer"
                title="View nutrition macros"
              >
                <img
                  src={item.image}
                  alt={item.names[locale]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[9px] text-white font-mono">
                  {item.nutrition.calories} kcal
                </span>
              </button>

              <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#171717] leading-snug">
                      {item.names[locale]}
                    </h3>
                    <span className="text-sm font-bold font-mono text-[#52823e] shrink-0">
                      {activePrice} ETB
                    </span>
                  </div>
                  {item.special && (
                    <span className="inline-block mt-1 rounded-full bg-[#52823e]/10 px-2 py-0.5 text-[10px] font-semibold text-[#52823e]">
                      {ui.special}
                    </span>
                  )}
                  <p className="mt-1 text-xs text-[#6b7280] line-clamp-2">{item.desc}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1.5">
                    {hasBoth && (["half", "full"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSizes((p) => ({ ...p, [item.id]: s }))}
                        className={cn(
                          "rounded-lg border px-2 py-0.5 text-[11px] font-semibold cursor-pointer",
                          size === s
                            ? "border-[#52823e] bg-[#52823e] text-white"
                            : "border-[#e5e7eb] text-[#6b7280]"
                        )}
                      >
                        {ui[s]}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="rounded-lg bg-[#171717] hover:bg-[#52823e] text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    + {ui.add}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* Toast */}
      {toastItem && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#171717] px-4 py-2 text-xs text-white shadow-lg flex items-center gap-2">
          <Check className="h-3.5 w-3.5 text-[#52823e]" />
          <span>
            {toastItem} {ui.added}
          </span>
        </div>
      )}

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <button
          type="button"
          onClick={() => setCartDrawer(true)}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 rounded-full bg-[#52823e] hover:bg-[#436b32] text-white px-5 py-3 shadow-xl flex items-center gap-3 text-xs font-bold cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>
            {ui.cartTitle} ({cartCount})
          </span>
          <span className="font-mono">{cartTotal} ETB</span>
        </button>
      )}

      {/* Nutrition Modal */}
      {nutritionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Flame className="h-4 w-4 text-[#52823e]" />
                <span>{nutritionModal.names[locale]}</span>
              </div>
              <button type="button" onClick={() => setNutritionModal(null)}>
                <X className="h-4 w-4 text-[#6b7280]" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              {[
                { label: "Calories", val: `${nutritionModal.nutrition.calories} kcal`, pct: 72 },
                { label: "Protein", val: `${nutritionModal.nutrition.protein} g`, pct: 68 },
                { label: "Carbs", val: `${nutritionModal.nutrition.carbs} g`, pct: 55 },
                { label: "Fats", val: `${nutritionModal.nutrition.fats} g`, pct: 48 },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between font-mono">
                    <span>{row.label}</span>
                    <span className="font-semibold">{row.val}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#f3f4f6] overflow-hidden">
                    <div className="h-full bg-[#52823e] rounded-full" style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {cartDrawer && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-3">
              <h3 className="font-bold text-sm">{ui.cartTitle}</h3>
              <button type="button" onClick={() => setCartDrawer(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cartEntries.map((entry) => (
                <div key={entry.key} className="flex items-center justify-between text-xs">
                  <div>
                    <div className="font-semibold">
                      {entry.item.names[locale]} ({entry.size})
                    </div>
                    <div className="font-mono text-[#6b7280]">{entry.price} ETB</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCart((c) => ({ ...c, [entry.key]: Math.max(0, entry.qty - 1) }))
                      }
                      className="rounded border p-1"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="font-mono">{entry.qty}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setCart((c) => ({ ...c, [entry.key]: entry.qty + 1 }))
                      }
                      className="rounded border p-1"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-[#e5e7eb] pt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setCart({});
                  setCartDrawer(false);
                }}
                className="text-xs text-[#6b7280] hover:underline"
              >
                {ui.clear}
              </button>
              <div className="font-mono font-bold text-sm text-[#52823e]">
                {ui.total}: {cartTotal} ETB
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
