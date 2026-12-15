"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpLeft, ArrowDown, Sparkles, ShieldCheck, Gift, Flower2 } from "lucide-react";
import { StorefrontHeader } from "../components/storefront-header";
import { useLanguage } from "../components/language-provider";

const API = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");
type Category = { id:string; name:string; nameAr?:string|null; slug:string; description?:string|null; descriptionAr?:string|null; imageUrl?:string|null };
type Product = { id:string; name:string; nameAr?:string|null; slug:string; imageUrl?:string|null; basePrice:number; currency:string; stockQuantity:number; category?:{name:string;nameAr?:string|null}|null };
type ProductResponse = { items:Product[] };
type Banner = { id:string; title:string; titleAr?:string|null; subtitle?:string|null; subtitleAr?:string|null; imageUrl?:string|null; mobileImageUrl?:string|null; linkUrl?:string|null };

export default function HomePage(){
 const {language}=useLanguage(); const ar=language==="ar";
 const [categories,setCategories]=useState<Category[]>([]); const [featured,setFeatured]=useState<Product[]>([]);
 const [banners,setBanners]=useState<Banner[]>([]); const [requestErrors,setRequestErrors]=useState<string[]>([]);
 useEffect(()=>{
  const controller=new AbortController();
  if(!API){
   setRequestErrors(["API base URL: NEXT_PUBLIC_API_BASE_URL is empty"]);
   console.error("[VELORA storefront] API base URL is missing");
   return()=>controller.abort();
  }
  const load=async <T,>(label:string,url:string,apply:(data:T)=>void)=>{
   try{
    const response=await fetch(url,{signal:controller.signal,cache:"no-store"});
    if(!response.ok)throw new Error(`HTTP ${response.status} ${response.statusText}`.trim());
    const data=await response.json() as T;
    if(!controller.signal.aborted)apply(data);
   }catch(error){
    if(controller.signal.aborted)return;
    const detail=error instanceof Error?error.message:String(error);
    console.error(`[VELORA storefront] ${label} request failed`,{url,error});
    setRequestErrors(current=>[...current,`${label}: ${detail}`]);
   }
  };
  setRequestErrors([]);
  void Promise.all([
   load<Category[]>("categories",API+"/api/v1/categories",data=>setCategories(data)),
   load<ProductResponse>("products",API+"/api/v1/products?sort=featured&page=1&pageSize=8",data=>setFeatured(data.items||[])),
   load<Banner[]>("banners",API+"/api/v1/storefront/banners",data=>setBanners(data||[])),
  ]);
  return()=>controller.abort();
 },[]);
 const text=(en:string,arText:string)=>ar?arText:en;
 return <main id="top" className="overflow-hidden bg-[#fbf9f5] text-[#17130f]">
  <div className="bg-[#17130f] px-4 py-2.5 text-center text-[9px] font-medium tracking-[.2em] text-[#d8bd91] sm:text-[10px]">{text("A considered collection of fine fragrances","مجموعة مختارة من العطور الراقية")}</div>
  <StorefrontHeader/>
  {requestErrors.length>0&&<div role="alert" className="mx-auto mt-4 max-w-[1440px] px-5 text-sm text-[#9a4b3b]"><p>{text("Some storefront data could not be loaded:","تعذر تحميل بعض بيانات المتجر:")}</p><ul className="mt-1 list-inside list-disc">{requestErrors.map((error,index)=><li key={index}>{error}</li>)}</ul></div>}
  {banners[0]&&<section className="relative mx-auto mt-5 max-w-[1440px] overflow-hidden rounded-2xl bg-[#17130f] text-white">
   {banners[0].imageUrl&&<picture><source media="(max-width:640px)" srcSet={banners[0].mobileImageUrl||banners[0].imageUrl}/><img src={banners[0].imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55"/></picture>}
   <a href={banners[0].linkUrl||"/products"} className="relative z-10 flex min-h-[150px] flex-col justify-center gap-2 px-7 py-8 sm:min-h-[190px] sm:px-12"><h2 className="max-w-3xl text-2xl font-medium sm:text-4xl">{ar?banners[0].titleAr||banners[0].title:banners[0].title}</h2>{(banners[0].subtitle||banners[0].subtitleAr)&&<p className="max-w-2xl text-sm text-white/75">{ar?banners[0].subtitleAr||banners[0].subtitle:banners[0].subtitle}</p>}</a>
  </section>}
  <section className="velora-hero relative mx-auto flex min-h-[660px] max-w-[1440px] items-center overflow-hidden px-6 py-16 text-[#f5f1e9] sm:px-10 lg:min-h-[730px] lg:px-16">
   <div className="absolute inset-0" aria-hidden="true">
    <img src="/images/velora-hero.webp" alt="" fetchPriority="high" className="h-full w-full object-cover object-center"/>
    <div className="absolute inset-0 bg-gradient-to-r from-[#11100f]/95 via-[#11100f]/75 to-[#11100f]/15"/>
    <div className="absolute inset-0 bg-gradient-to-t from-[#11100f]/55 via-transparent to-[#11100f]/20"/>
   </div>
   <div className="relative z-10 max-w-[680px]">
    <div className="mb-7 inline-flex items-center gap-3 text-[9px] uppercase tracking-[.32em] text-[#d8bd91]"><span className="h-px w-9 bg-[#c5a46d]"/>{text("THE ART OF FRAGRANCE","فن العطر")}</div>
    <h1 className="max-w-[700px] text-[clamp(3.6rem,8.5vw,7.7rem)] font-light leading-[.98] tracking-[-.065em]">{ar?<>لكل عطر<br/>حكاية، ولكل<br/><span className="text-[#d8bd91]">حضور.</span></>:<>A scent.<br/>A story.<br/><span className="text-[#d8bd91]">A signature.</span></>}</h1>
    <p className="mt-8 max-w-[390px] text-sm leading-8 text-white/60">{text("Discover a curated world of expressive notes, timeless compositions and fragrances that feel unmistakably yours.","اكتشف عالماً منتقى من النفحات المتناغمة والتركيبات الخالدة والعطور التي تعبّر عن حضورك.")}</p>
    <div className="mt-9 flex flex-wrap items-center gap-5">
     <Link href="/products" className="inline-flex items-center gap-4 border border-[#c5a46d] bg-[#c5a46d] px-6 py-4 text-[10px] font-semibold tracking-[.16em] text-[#17130f] transition hover:bg-[#e0c99f]">{text("EXPLORE THE COLLECTION","اكتشف المجموعة")} <ArrowUpLeft size={15}/></Link>
     <Link href="/categories" className="text-[10px] font-medium tracking-[.16em] text-white/70 hover:text-[#d8bd91]">{text("BROWSE CATEGORIES","تصفح التصنيفات")}</Link>
    </div>
   </div>
   <div className="absolute bottom-7 left-8 hidden items-center gap-3 text-[9px] tracking-[.2em] text-white/35 lg:flex"><ArrowDown size={13}/>{text("DISCOVER THE HOUSE","اكتشف عالم VELORA")}</div>
  </section>
  <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto max-w-[1440px]">
   <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[9px] font-semibold tracking-[.28em] text-[#9b7843]">{text("FIND YOUR NOTES / 01","اكتشف نفحاتك / 01")}</p><h2 className="mt-4 text-4xl font-light tracking-[-.06em] sm:text-6xl">{text("Explore by collection","تسوق حسب المجموعة")}</h2></div><p className="max-w-[300px] text-xs leading-7 text-[#8a8175]">{text("From warm oriental depth to fresh modern blends, find the fragrance family that speaks to you.","من عمق العطور الشرقية إلى الانتعاش العصري، اكتشف العائلة العطرية الأقرب إليك.")}</p></div>
   <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{categories.length?categories.slice(0,8).map((item,i)=><Link key={item.id} href={"/categories/"+item.slug} className="velora-category-card group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[1.5rem] p-6 sm:min-h-[390px]"><span className="relative z-10 text-[9px] tracking-[.2em] text-[#9b7843]">{String(i+1).padStart(2,"0")} / VELORA</span><div className="velora-category-art pointer-events-none absolute inset-x-3 top-5 flex h-[62%] items-center justify-center overflow-hidden rounded-[1.2rem]"><span className="absolute text-[110px] font-light text-[#c5a46d]/10">{(ar?item.nameAr||item.name:item.name).slice(0,1)}</span><img src={item.imageUrl||"/images/categories/"+item.slug+".webp"} alt={ar?item.nameAr||item.name:item.name} loading="lazy" onError={event=>{event.currentTarget.style.display="none";}} className="relative z-[1] h-[94%] w-[82%] object-contain drop-shadow-[0_18px_24px_rgba(24,18,10,.22)] transition duration-700 ease-out group-hover:scale-[1.07]"/></div><div className="velora-category-copy relative z-10 mt-auto max-w-[88%] rounded-xl px-4 py-4"><h3 className="text-[1.35rem] font-semibold leading-tight tracking-[-.035em] text-[#302719] sm:text-2xl">{ar?item.nameAr||item.name:item.name}</h3><p className="mt-2 line-clamp-3 text-[11px] leading-[1.8] text-[#665b4c] sm:text-xs">{ar?item.descriptionAr||item.description||"":item.description||""}</p></div><span className="absolute bottom-6 left-6 text-[#9b7843] transition group-hover:-translate-x-1"><ArrowUpLeft size={19}/></span></Link>):<>{[[text("For Her","نسائي"),"01"],[text("For Him","رجالي"),"02"],[text("Unisex","يونيسكس"),"03"],[text("Oriental","شرقي"),"04"]].map(([label,n])=><Link key={n} href="/categories" className="velora-category-card flex min-h-[220px] flex-col justify-between p-6"><span className="text-[9px] tracking-[.2em] text-[#9b7843]">{n} / VELORA</span><span className="text-3xl font-light">{label}</span><span className="text-[9px] tracking-[.18em] text-[#8a8175]">{text("DISCOVER","اكتشف")}</span></Link>)}</>}
   </div>
  </div></section>
  <section className="bg-[#f1ece3] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="mx-auto max-w-[1440px]">
   <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[9px] font-semibold tracking-[.28em] text-[#9b7843]">{text("THE EDIT / 02","مختاراتنا / 02")}</p><h2 className="mt-4 text-4xl font-light tracking-[-.06em] sm:text-6xl">{text("Selected for you","اختيارات VELORA")}</h2></div><Link href="/products" className="text-[10px] font-semibold tracking-[.18em] text-[#8a6840]">{text("VIEW ALL FRAGRANCES","عرض جميع العطور")} ↗</Link></div>
   {featured.length?<div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{featured.map(p=><Link key={p.id} href={"/products/"+p.slug} className="group bg-[#fbf9f5]"><div className="velora-product-placeholder relative aspect-[4/5] overflow-hidden">{p.imageUrl?<img src={p.imageUrl} alt={ar?p.nameAr||p.name:p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>:<div className="absolute inset-0 flex items-center justify-center"><div className="velora-bottle scale-[.42]"/></div>}</div><div className="p-4"><p className="text-[8px] tracking-[.18em] text-[#9b7843]">{p.category?(ar?p.category.nameAr||p.category.name:p.category.name):"VELORA"}</p><h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-medium">{ar?p.nameAr||p.name:p.name}</h3><p className="mt-3 text-sm font-semibold">{new Intl.NumberFormat(ar?"ar":"en",{style:"currency",currency:p.currency}).format(p.basePrice)}</p><p className="mt-1 text-[9px] text-[#8a8175]">{p.stockQuantity>0?text("Available","متوفر"):text("Out of stock","غير متوفر")}</p></div></Link>)}</div>:<p className="mt-8 bg-[#fbf9f5] p-8 text-center text-sm text-[#8a8175]">{text("Featured fragrances will appear here once products are published in the VELORA admin.","ستظهر العطور المميزة هنا بعد إضافتها ونشرها من لوحة إدارة VELORA.")}</p>}
  </div></section>
  <section id="story" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="mx-auto grid max-w-[1440px] overflow-hidden bg-[#17130f] text-[#f5f1e9] lg:grid-cols-[1.15fr_.85fr]"><div className="p-8 sm:p-12 lg:p-16"><p className="text-[9px] tracking-[.28em] text-[#c5a46d]">{text("THE VELORA POINT OF VIEW","رؤية VELORA")}</p><h2 className="mt-6 max-w-[620px] text-4xl font-light leading-[1.12] tracking-[-.05em] sm:text-6xl">{text("Not simply worn. Remembered.","ليس مجرد عطر ترتديه، بل أثر يبقى.")}</h2><p className="mt-7 max-w-[440px] text-xs leading-8 text-white/55">{text("We believe fragrance is a personal language. VELORA brings together expressive compositions and thoughtful discoveries for every mood, moment and memory.","نؤمن أن العطر لغة شخصية. تجمع VELORA تركيبات عطرية مميزة واكتشافات منتقاة لكل مزاج ولحظة وذكرى.")}</p><Link href="/products" className="mt-9 inline-flex items-center gap-3 border border-[#c5a46d] px-6 py-4 text-[9px] tracking-[.2em] text-[#e8d6b5] hover:bg-[#c5a46d] hover:text-[#17130f]">{text("FIND YOUR SIGNATURE","اعثر على عطرك المميز")} <ArrowUpLeft size={14}/></Link></div>
   <div className="grid min-h-[300px] grid-cols-2 bg-[#e9dfce] text-[#33291d]">
    <div className="flex flex-col justify-center border-b border-l border-[#33291d]/10 p-6 sm:p-8"><Flower2 size={21} strokeWidth={1.3}/><p className="mt-4 text-xs font-medium">{text("Expressive notes","نفحات تعبّر عنك")}</p><span className="mt-2 text-[8px] tracking-[.2em] text-[#9b7843]">VELORA / 01</span></div>
    <div className="flex flex-col justify-center border-b border-l border-[#33291d]/10 p-6 sm:p-8"><Sparkles size={21} strokeWidth={1.3}/><p className="mt-4 text-xs font-medium">{text("Distinctive blends","تركيبات متفردة")}</p><span className="mt-2 text-[8px] tracking-[.2em] text-[#9b7843]">VELORA / 02</span></div>
    <div className="flex flex-col justify-center border-l border-[#33291d]/10 p-6 sm:p-8"><Gift size={21} strokeWidth={1.3}/><p className="mt-4 text-xs font-medium">{text("Thoughtful gifting","هدايا مختارة")}</p><span className="mt-2 text-[8px] tracking-[.2em] text-[#9b7843]">VELORA / 03</span></div>
    <div className="flex flex-col justify-center border-l border-[#33291d]/10 p-6 sm:p-8"><ShieldCheck size={21} strokeWidth={1.3}/><p className="mt-4 text-xs font-medium">{text("A considered choice","اختيار بعناية")}</p><span className="mt-2 text-[8px] tracking-[.2em] text-[#9b7843]">VELORA / 04</span></div>
   </div>
  </div></section>
 </main>;
}
