"use client";

import { Check, Eye, Package, X } from "lucide-react";
import { ImageUploader } from "./image-uploader";
import { SaudiRiyalPrice } from "../saudi-riyal-price";

type Category = { id: string; name: string; nameAr?: string | null; slug: string; isActive: boolean };
type Draft = {
  name: string; nameAr?: string | null; slug: string; sku: string;
  description: string; descriptionAr?: string | null; imageUrl?: string | null;
  basePrice: number; currency: string; stockQuantity: number; isFeatured: boolean;
  isPublished: boolean; categoryId?: string | null; galleryImageUrlsText: string; variantsText: string;
};
type Props = {
  ar: boolean; editing: boolean; draft: Draft; categories: Category[]; busy: boolean; error: string;
  onChange: <K extends keyof Draft>(field: K, value: Draft[K]) => void;
  onClose: () => void; onSave: () => void;
};

export function ProductEditor({ ar, editing, draft, categories, busy, error, onChange, onClose, onSave }: Props) {
  const category = categories.find(item => item.id === draft.categoryId);
  const productName = ar ? draft.nameAr || draft.name || "اسم المنتج" : draft.name || "Product name";
  const productDescription = ar ? draft.descriptionAr || draft.description : draft.description;
  const money = (() => {
    try { return new Intl.NumberFormat(ar ? "ar" : "en", { style: "currency", currency: "SAR" }).format(Number(draft.basePrice) || 0); }
    catch { return `${Number(draft.basePrice) || 0} SAR`; }
  })();
  const variantsCount = draft.variantsText.split("\n").filter(line => line.split("|").length >= 5 && line.split("|")[0]?.trim()).length;

  return <div className="fixed bottom-0 start-0 end-0 top-[72px] z-20 flex min-w-0 flex-col border-s border-black/10 bg-[#f7f4ee] shadow-2xl lg:start-[258px]" role="dialog" aria-modal="true" aria-labelledby="product-editor-title">
    <div className="flex min-h-[76px] shrink-0 items-center justify-between border-b border-black/10 bg-white px-5 sm:px-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c5a46d]/20 text-[#9b7843]"><Package size={19}/></span>
        <div><p className="text-[9px] font-black uppercase tracking-[.2em] text-[#9b7843]">VELORA / PRODUCTS</p><h2 id="product-editor-title" className="mt-1 text-lg font-black">{editing ? (ar ? "تعديل المنتج" : "Edit product") : (ar ? "إضافة منتج جديد" : "Create new product")}</h2></div>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden rounded-full bg-[#f1ece3] px-3 py-2 text-[10px] font-bold text-black/55 sm:inline-flex">{ar ? "معاينة مباشرة" : "Live preview"}</span>
        <button type="button" onClick={onClose} aria-label={ar ? "إغلاق" : "Close"} className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white transition hover:bg-black/[.04]"><X size={17}/></button>
      </div>
    </div>

    <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden xl:grid-cols-[minmax(0,1.15fr)_minmax(360px,.85fr)]">
      <section className="min-h-0 overflow-y-auto px-4 py-5 sm:px-7 sm:py-7">
        <div className="mx-auto max-w-3xl">
          {error && <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">{error}</p>}
          <div className="mb-6"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#9b7843]">{ar ? "بيانات المنتج" : "PRODUCT DETAILS"}</p><h3 className="mt-2 text-2xl font-black tracking-tight">{ar ? "معلومات المنتج ومحتواه" : "Product information"}</h3><p className="mt-2 text-xs leading-6 text-black/45">{ar ? "تظهر التغييرات في المعاينة مباشرة قبل حفظ المنتج." : "Changes are reflected in the preview before you save."}</p></div>

          <div className="space-y-6">
            <section className="rounded-2xl border border-black/[.07] bg-white p-4 sm:p-5">
              <h4 className="mb-4 text-sm font-black">{ar ? "المعلومات الأساسية" : "Basic information"}</h4>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={ar ? "اسم المنتج بالإنجليزية *" : "Product name (English) *"} value={draft.name} onChange={v=>onChange("name",v)}/>
                <Field label={ar ? "اسم المنتج بالعربية" : "Product name (Arabic)"} value={draft.nameAr || ""} onChange={v=>onChange("nameAr",v)}/>
                <div><Field label="Slug *" value={draft.slug} onChange={v=>onChange("slug",v)}/><p className="mt-1 text-[10px] font-normal text-black/40">{ar ? "يُنشأ تلقائياً من اسم المنتج، ويمكنك تعديله." : "Generated from the product name; you can edit it."}</p></div>
                <div><Field label="SKU *" value={draft.sku} onChange={v=>onChange("sku",v)}/><p className="mt-1 text-[10px] font-normal text-black/40">{ar ? "رمز فريد يُنشأ تلقائياً لإدارة المنتج." : "A unique product code generated automatically."}</p></div>
                <div className="sm:col-span-2"><Field label={ar ? "الوصف بالإنجليزية *" : "Description (English) *"} value={draft.description} onChange={v=>onChange("description",v)} area/></div>
                <div className="sm:col-span-2"><Field label={ar ? "الوصف بالعربية" : "Description (Arabic)"} value={draft.descriptionAr || ""} onChange={v=>onChange("descriptionAr",v)} area/></div>
              </div>
            </section>

            <section className="rounded-2xl border border-black/[.07] bg-white p-4 sm:p-5">
              <h4 className="mb-4 text-sm font-black">{ar ? "صور المنتج" : "Product imagery"}</h4>
              <div className="space-y-4">
                <ImageUploader label={ar ? "الصورة الرئيسية للمنتج" : "Main product image"} folder="products" value={draft.imageUrl || ""} onChange={v=>onChange("imageUrl",String(v))}/>
                <ImageUploader label={ar ? "صور معرض المنتج (حتى 10 صور)" : "Product gallery (up to 10 images)"} folder="products" multiple maxFiles={10} value={draft.galleryImageUrlsText.split("\n").map(x=>x.trim()).filter(Boolean)} onChange={v=>onChange("galleryImageUrlsText",(Array.isArray(v)?v:[]).join("\n"))}/>
              </div>
            </section>

            <section className="rounded-2xl border border-black/[.07] bg-white p-4 sm:p-5">
              <h4 className="mb-4 text-sm font-black">{ar ? "السعر والمخزون" : "Pricing & inventory"}</h4>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={ar ? "السعر" : "Price"} type="number" value={String(draft.basePrice)} onChange={v=>onChange("basePrice",Number(v))}/>
                <div className="block text-xs font-bold">{ar ? "العملة" : "Currency"}<div className="mt-2 flex h-11 items-center justify-between rounded-xl border border-black/10 bg-[#f1ece3] px-3 text-sm"><span>{ar ? "الريال السعودي" : "Saudi Riyal"}</span><span className="text-[10px] font-bold text-black/45">SAR</span></div></div>
                <Field label={ar ? "الكمية المتاحة" : "Stock quantity"} type="number" value={String(draft.stockQuantity)} onChange={v=>onChange("stockQuantity",Number(v))}/>
                <label className="block text-xs font-bold">{ar ? "التصنيف" : "Category"}<select value={draft.categoryId || ""} onChange={e=>onChange("categoryId",e.target.value)} className="mt-2 h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-sm font-normal outline-none focus:border-[#9b7843]"><option value="">{ar ? "بدون تصنيف" : "Uncategorized"}</option>{categories.map(c=><option key={c.id} value={c.id}>{ar ? c.nameAr || c.name : c.name}</option>)}</select></label>
              </div>
            </section>

            <section className="rounded-2xl border border-black/[.07] bg-white p-4 sm:p-5">
              <h4 className="mb-2 text-sm font-black">{ar ? "خيارات المنتج" : "Product variants"}</h4>
              <p className="mb-3 text-[11px] leading-5 text-black/45">{ar ? "كل متغير في سطر: الاسم | الاسم العربي | SKU | السعر | المخزون" : "One variant per line: Name | Arabic name | SKU | Price | Stock"}</p>
              <Field label={ar ? "المتغيرات" : "Variants"} value={draft.variantsText} onChange={v=>onChange("variantsText",v)} area/>
            </section>

            <section className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-black/[.07] bg-white p-4 sm:p-5">
              <Toggle checked={draft.isFeatured} onChange={v=>onChange("isFeatured",v)} label={ar ? "منتج مميز" : "Featured product"}/>
              <Toggle checked={draft.isPublished} onChange={v=>onChange("isPublished",v)} label={ar ? "نشر المنتج في المتجر" : "Publish product"}/>
            </section>
          </div>
          <div className="mt-6 xl:hidden">
            <div className="mb-4"><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#9b7843]">{ar ? "معاينة المتجر" : "STOREFRONT PREVIEW"}</p><h3 className="mt-2 text-lg font-black">{ar ? "معاينة مباشرة للمنتج" : "Live product preview"}</h3></div>
            <div className="mx-auto max-w-[340px] overflow-hidden rounded-[1.5rem] bg-[#171513] shadow-lg">
              <div className="relative aspect-[4/5]">
                {draft.imageUrl ? <img src={draft.imageUrl} alt={productName} className="h-full w-full object-cover"/> : <div className="flex h-full flex-col items-center justify-center text-[#c5a46d]/65"><Package size={38}/><span className="mt-3 text-[10px] font-bold tracking-[.2em]">VELORA</span></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"/>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="text-[9px] font-bold tracking-wider text-[#f0d9ad]">{category ? (ar ? category.nameAr || category.name : category.name) : "VELORA"}</p><h4 className="mt-2 line-clamp-2 text-base font-extrabold">{productName}</h4><div className="mt-3 flex items-center justify-between"><span className="text-sm font-black"><SaudiRiyalPrice value={draft.basePrice} ar={ar}/></span><span className="text-[10px] font-bold">{draft.stockQuantity > 0 ? (ar ? "متوفر" : "In stock") : (ar ? "غير متوفر" : "Out of stock")}</span></div></div>
                {draft.isFeatured && <span className="absolute end-3 top-3 rounded-full border border-[#e4c895]/80 bg-black/40 px-3 py-1 text-[9px] font-extrabold text-[#f0d9ad]">{ar ? "مميز" : "FEATURED"}</span>}
              </div>
              <div className="bg-white p-4"><p className="line-clamp-3 text-xs leading-6 text-black/55">{productDescription || (ar ? "سيظهر وصف المنتج هنا..." : "Product description will appear here...")}</p><p className="mt-3 text-[10px] text-black/40">{ar ? "رمز المنتج" : "SKU"}: {draft.sku || "—"}</p></div>
            </div>
          </div>
        </div>
      </section>

      <aside className="hidden min-h-0 overflow-y-auto border-s border-black/10 bg-[#eee8dd] px-6 py-8 xl:block">
        <div className="mx-auto max-w-[430px]">
          <div className="mb-6 flex items-center justify-between"><div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#9b7843]">{ar ? "معاينة المتجر" : "STOREFRONT PREVIEW"}</p><h3 className="mt-2 text-xl font-black">{ar ? "كيف سيظهر المنتج؟" : "How it will look"}</h3></div><Eye size={19} className="text-[#9b7843]"/></div>
          <div className="rounded-[1.5rem] border border-black/10 bg-white p-3 shadow-sm">
            <div className="mb-3 flex items-center justify-between px-1"><span className="text-[9px] font-black tracking-[.16em] text-black/35">VELORA / 01</span><span className="text-[9px] font-bold text-black/35">{draft.isPublished ? (ar ? "منشور" : "PUBLISHED") : (ar ? "مسودة" : "DRAFT")}</span></div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.15rem] bg-[#171513]">
              {draft.imageUrl ? <img src={draft.imageUrl} alt={productName} className="h-full w-full object-cover"/> : <div className="flex h-full flex-col items-center justify-center text-[#c5a46d]/65"><Package size={42}/><span className="mt-3 text-[10px] font-bold tracking-[.2em]">VELORA</span><span className="mt-1 text-[9px] text-white/35">{ar ? "الصورة الرئيسية للمنتج" : "Product image"}</span></div>}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"/>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[9px] font-extrabold uppercase tracking-[.18em] text-white/80">VELORA</p>
                <p className="mt-1 text-[9px] font-bold tracking-wider text-[#f0d9ad]">{category ? (ar ? category.nameAr || category.name : category.name) : "VELORA"}</p>
                <h4 className="mt-2 line-clamp-2 min-h-10 text-base font-extrabold leading-snug">{productName}</h4>
                <div className="mt-3 flex items-center justify-between gap-2"><span className="text-sm font-black">{money}</span><span className="text-[10px] font-bold text-white/80">{draft.stockQuantity > 0 ? (ar ? "متوفر" : "In stock") : (ar ? "غير متوفر" : "Out of stock")}</span></div>
              </div>
              {draft.isFeatured && <span className="absolute end-3 top-3 rounded-full border border-[#e4c895]/80 bg-black/40 px-3 py-1 text-[9px] font-extrabold text-[#f0d9ad] backdrop-blur-sm">{ar ? "مميز" : "FEATURED"}</span>}
            </div>
            <div className="px-2 pb-2 pt-4"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9b7843]">{ar ? "وصف المنتج" : "PRODUCT DESCRIPTION"}</p><p className="mt-2 line-clamp-4 text-xs leading-6 text-black/55">{productDescription || (ar ? "سيظهر وصف المنتج هنا..." : "Product description will appear here...")}</p><div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3 text-[10px] text-black/40"><span>{ar ? "رمز المنتج" : "SKU"}: {draft.sku || "—"}</span><span>{variantsCount} {ar ? "متغيرات" : "variants"}</span></div></div>
          </div>
          <p className="mt-4 text-[10px] leading-5 text-black/40">{ar ? "هذه معاينة تقريبية لبطاقة المنتج في واجهة المتجر، وتتحدث تلقائياً مع كل تغيير." : "This is a live approximation of the storefront product card and updates as you edit."}</p>
        </div>
      </aside>

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-black/10 bg-white px-4 py-4 sm:px-7 xl:col-span-2">
        <p className="hidden text-[10px] text-black/40 sm:block">{ar ? "راجع المعاينة قبل حفظ التغييرات." : "Review the preview before saving."}</p>
        <div className="ms-auto flex w-full gap-2 sm:w-auto">
          <button type="button" onClick={onClose} className="h-11 flex-1 rounded-xl border border-black/10 px-5 text-xs font-bold sm:flex-none">{ar ? "إلغاء" : "Cancel"}</button>
          <button type="button" disabled={busy} onClick={onSave} className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#101010] px-6 text-xs font-bold text-white transition hover:bg-[#29251f] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"><Check size={15}/>{busy ? (ar ? "جارٍ الحفظ..." : "Saving...") : (ar ? "حفظ المنتج" : "Save product")}</button>
        </div>
      </div>
    </div>
  </div>;
}

function Field({ label, value, onChange, type = "text", area = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; area?: boolean }) {
  return <label className="block text-xs font-bold">{label}{area ? <textarea value={value} onChange={e=>onChange(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-black/10 bg-white p-3 text-sm font-normal outline-none transition focus:border-[#9b7843]"/> : <input type={type} value={value} onChange={e=>onChange(e.target.value)} className="mt-2 h-11 w-full rounded-xl border border-black/10 bg-white px-3 text-sm font-normal outline-none transition focus:border-[#9b7843]"/>}</label>;
}
function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return <label className="inline-flex items-center gap-2 text-xs font-semibold"><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)} className="h-4 w-4 accent-[#9b7843]"/>{label}</label>;
}
