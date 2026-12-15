"use client";

import { adminFetch, getAdminSession } from "../../lib/admin-session";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "../../components/language-provider";
import { ProductEditor } from "../../components/admin/product-editor";
import { SaudiRiyalPrice } from "../../components/saudi-riyal-price";
import { Check, LockKeyhole, Pencil, Plus, RefreshCw, Search, Trash2 } from "lucide-react";

type Category = { id: string; name: string; nameAr?: string | null; slug: string; isActive: boolean };
type Product = {
  id: string; name: string; nameAr?: string | null; slug: string; sku: string;
  description: string; descriptionAr?: string | null; imageUrl?: string | null;
  basePrice: number; currency: string; stockQuantity: number; isFeatured: boolean;
  isPublished: boolean; categoryId?: string | null; categoryName?: string | null; galleryImageUrls?: string[]; variants?: { name: string; nameAr?: string | null; sku: string; price: number; stockQuantity: number; isActive: boolean }[];
};
type Draft = Omit<Product, "id" | "categoryName"> & { galleryImageUrlsText: string; variantsText: string };
const API = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");
const emptyDraft: Draft = { name: "", nameAr: "", slug: "", sku: "", description: "", descriptionAr: "", imageUrl: "", basePrice: 0, currency: "SAR", stockQuantity: 0, isFeatured: false, isPublished: false, categoryId: "", galleryImageUrlsText: "", variantsText: "" };

export default function AdminProductsPage() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const [key, setKey] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editing, setEditing] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [createOpen, setCreateOpen] = useState(false);

  const headers = useMemo(() => ({ "Content-Type": "application/json", "X-Admin-Key": key }), [key]);
  async function load() {
    setBusy(true); setError("");
    try {
      const [p, c] = await Promise.all([
        adminFetch(`${API}/api/v1/admin/products`, { headers: { "X-Admin-Key": key }, cache: "no-store" }),
        adminFetch(`${API}/api/v1/admin/categories`, { headers: { "X-Admin-Key": key }, cache: "no-store" }),
      ]);
      if (p.status === 401 || c.status === 401) throw new Error(ar ? "مفتاح الإدارة غير صحيح." : "Invalid admin key.");
      if (!p.ok || !c.ok) throw new Error(ar ? "تعذر الوصول إلى الإدارة. تحقق من إعداد مفتاح API." : "Admin API unavailable. Check the API key configuration.");
      setProducts(await p.json()); setCategories(await c.json()); setAuthenticated(true);
      sessionStorage.setItem("sport-store-admin-key", key);
    } catch (e) { setAuthenticated(false); setError(e instanceof Error ? e.message : "Request failed"); }
    finally { setBusy(false); }
  }
  useEffect(() => { const saved = getAdminSession(); if (saved) setKey(saved); }, []);
  useEffect(() => { if (key && !authenticated) void load(); }, [key]);

  function startEdit(product: Product) {
    setEditing(product.id); setCreateOpen(false);
    setDraft({ name: product.name, nameAr: product.nameAr || "", slug: product.slug, sku: product.sku,
      description: product.description, descriptionAr: product.descriptionAr || "", imageUrl: product.imageUrl || "",
      basePrice: product.basePrice, currency: product.currency, stockQuantity: product.stockQuantity,
      isFeatured: product.isFeatured, isPublished: product.isPublished, categoryId: product.categoryId || "", galleryImageUrlsText: (product.galleryImageUrls || []).join("\n"), variantsText: (product.variants || []).map(v => [v.name, v.nameAr || "", v.sku, v.price, v.stockQuantity].join(" | ")).join("\n") });
    setError(""); setNotice("");
  }
  function nextSku() {
    const numbers = products.map(product => Number(product.sku.match(/^VELORA-(\d+)$/i)?.[1] || 0));
    return `VELORA-${String(Math.max(0, ...numbers) + 1).padStart(3, "0")}`;
  }
  function startNew() { setEditing(null); setCreateOpen(false); setDraft({ ...emptyDraft, currency: "SAR", sku: nextSku() }); setError(""); setNotice(""); }
  function openNew() { startNew(); setCreateOpen(true); }
  function slugify(value: string) {
    return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function change<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft(current => {
      const next = { ...current, [field]: value };
      if (!editing && field === "name") {
        const previousAutoSlug = slugify(current.name);
        const slugWasGenerated = !current.slug || current.slug === previousAutoSlug || (!!previousAutoSlug && current.slug.startsWith(previousAutoSlug + "-"));
        if (slugWasGenerated) {
          const base = slugify(String(value)) || "velora-product";
          let candidate = base;
          let suffix = 2;
          while (products.some(product => product.slug.toLowerCase() === candidate.toLowerCase())) candidate = base + "-" + suffix++;
          next.slug = candidate;
        }
      }
      if (!editing) next.currency = "SAR";
      return next;
    });
  }
  async function save() {
    setBusy(true); setError(""); setNotice("");
    try {
      const url = editing ? `${API}/api/v1/admin/products/${editing}` : `${API}/api/v1/admin/products`;
      const response = await adminFetch(url, { method: editing ? "PUT" : "POST", headers, body: JSON.stringify({ ...draft, currency: "SAR", categoryId: draft.categoryId || null, galleryImageUrls: draft.galleryImageUrlsText.split("\n").map(x => x.trim()).filter(Boolean), variants: draft.variantsText.split("\n").map(line => line.split("|").map(x => x.trim())).filter(parts => parts.length >= 5 && parts[0] && parts[2]).map(parts => ({ name: parts[0], nameAr: parts[1] || null, sku: parts[2], price: Number(parts[3]), stockQuantity: Number(parts[4]), isActive: true })) }) });
      if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.message || (ar ? "تعذر حفظ المنتج." : "Could not save product.")); }
      setEditing(null); setCreateOpen(false); setDraft(emptyDraft); setError(""); await load(); setNotice(ar ? "تم حفظ المنتج." : "Product saved.");
    } catch (e) { setError(e instanceof Error ? e.message : "Save failed"); }
    finally { setBusy(false); }
  }
  async function remove(product: Product) {
    if (!window.confirm(ar ? `حذف المنتج «${product.nameAr || product.name}» نهائياً؟` : `Permanently delete “${product.name}”?`)) return;
    setBusy(true); setError("");
    try {
      const response = await adminFetch(`${API}/api/v1/admin/products/${product.id}`, { method: "DELETE", headers });
      if (!response.ok) throw new Error(ar ? "تعذر حذف المنتج." : "Could not delete product.");
      setProducts(current => current.filter(x => x.id !== product.id));
      if (editing === product.id) startNew();
    } catch (e) { setError(e instanceof Error ? e.message : "Delete failed"); }
    finally { setBusy(false); }
  }
  const filtered = products.filter(p => [p.name, p.nameAr, p.sku].some(v => (v || "").toLowerCase().includes(query.toLowerCase())));

  return <main className="min-h-screen bg-[#f1ece3] text-[#101010]"><div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-[10px] font-black uppercase tracking-[.22em] text-[#9b7843]">VELORA / ADMIN</p><h1 className="mt-3 text-4xl font-black tracking-[-.07em]">{ar ? "إدارة المنتجات" : "Product management"}</h1><p className="mt-2 text-sm text-black/50">{ar ? "إضافة المنتجات وتحديث الأسعار والمخزون وحالة النشر." : "Create products and manage pricing, inventory and publishing."}</p></div>{authenticated && <button onClick={openNew} className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#101010] px-5 text-xs font-bold text-white"><Plus size={16}/>{ar ? "منتج جديد" : "New product"}</button>}</div>
    {!authenticated && !getAdminSession() ? <section className="mx-auto mt-12 max-w-lg rounded-3xl border border-black/10 bg-white p-7 text-center shadow-sm"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c5a46d]"><LockKeyhole size={21}/></div><h2 className="mt-5 text-xl font-black">{ar ? "انتهت صلاحية جلسة الإدارة" : "Admin session unavailable"}</h2><p className="mt-2 text-sm leading-6 text-black/55">{ar ? "يرجى تسجيل الدخول مجدداً للوصول إلى إدارة المنتجات." : "Please sign in again to access product management."}</p><a href="/admin/login" className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-[#101010] px-6 text-xs font-bold text-white">{ar ? "الانتقال إلى تسجيل الدخول" : "Go to sign in"}</a></section>
    : <div className="mt-9 grid gap-7"><section className="min-w-0 rounded-3xl border border-black/10 bg-white p-5 sm:p-7"><div className="flex flex-col gap-3 sm:flex-row"><label className="flex h-11 flex-1 items-center gap-2 rounded-xl bg-[#f1ece3] px-3"><Search size={16} className="text-black/40"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={ar ? "بحث بالاسم أو SKU" : "Search name or SKU"} className="w-full bg-transparent text-sm outline-none"/></label><button onClick={load} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-black/10 px-4 text-xs font-bold"><RefreshCw size={14}/>{ar ? "تحديث" : "Refresh"}</button></div><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="border-b border-black/10 text-[10px] uppercase tracking-wider text-black/45"><tr><th className="py-3">{ar ? "المنتج" : "Product"}</th><th>{ar ? "السعر" : "Price"}</th><th>{ar ? "المخزون" : "Stock"}</th><th>{ar ? "الحالة" : "Status"}</th><th className="text-right">{ar ? "إجراءات" : "Actions"}</th></tr></thead><tbody>{filtered.map(p=><tr key={p.id} className="border-b border-black/5"><td className="py-4"><div className="flex min-w-[220px] items-center gap-3"><div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[#f1ece3]">{p.imageUrl ? <img src={p.imageUrl} alt={ar ? p.nameAr || p.name : p.name} className="h-full w-full object-cover" loading="lazy"/> : <div className="grid h-full place-items-center text-[9px] font-bold tracking-widest text-[#9b7843]">V</div>}</div><div className="min-w-0"><div className="truncate font-bold">{ar ? p.nameAr || p.name : p.name}</div><div className="mt-1 text-[10px] text-black/40">{p.sku} · {p.categoryName || "—"}</div></div></div></td><td className="font-semibold"><SaudiRiyalPrice value={p.basePrice} ar={ar}/></td><td>{p.stockQuantity}</td><td><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${p.isPublished ? "bg-[#c5a46d]/40" : "bg-black/5"}`}>{p.isPublished ? (ar ? "منشور" : "Published") : (ar ? "مسودة" : "Draft")}</span></td><td><div className="flex justify-end gap-2"><button onClick={()=>startEdit(p)} aria-label="Edit" className="rounded-lg border border-black/10 p-2"><Pencil size={14}/></button><button onClick={()=>remove(p)} aria-label="Delete" className="rounded-lg border border-red-200 p-2 text-red-600"><Trash2 size={14}/></button></div></td></tr>)}</tbody></table>{filtered.length===0 && <p className="py-12 text-center text-sm text-black/45">{ar ? "لا توجد منتجات." : "No products found."}</p>}</div></section></div>}
    {(editing || createOpen) && <ProductEditor
      ar={ar}
      editing={Boolean(editing)}
      draft={draft}
      categories={categories}
      busy={busy}
      error={error}
      onChange={change}
      onClose={startNew}
      onSave={save}
    />}
    {error && <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-white p-4 text-sm text-red-700">{error}</p>}{notice && <p role="status" className="mt-5 rounded-xl bg-[#c5a46d]/30 p-4 text-sm font-bold">{notice}</p>}
    <p className="mt-8 text-[11px] leading-6 text-black/45">{ar ? "الأمان: لا تُفعّل واجهة الإدارة قبل تعيين مفتاح عشوائي طويل (32 حرفاً على الأقل) في إعدادات خدمة API." : "Security: do not enable admin access until a long random key (at least 32 characters) is configured on the API service."}</p>
  </div></main>;
}

