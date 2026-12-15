"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowDown, ArrowLeft, ArrowRight, Sparkles, ShieldCheck, Gift, Flower2 } from "lucide-react";
import { StorefrontHeader } from "../components/storefront-header";
import { useLanguage } from "../components/language-provider";
import { SaudiRiyalPrice } from "../components/saudi-riyal-price";

const API = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");
type Category = { id:string; name:string; nameAr?:string|null; slug:string; description?:string|null; descriptionAr?:string|null; imageUrl?:string|null };
type Product = { id:string; name:string; nameAr?:string|null; slug:string; imageUrl?:string|null; basePrice:number; price?:number; offerPrice?:number|null; offerDiscountValue?:number|null; currency:string; stockQuantity:number; totalSold?:number; category?:{name:string;nameAr?:string|null}|null };
type ProductResponse = { items:Product[] };
type Banner = { id:string; title:string; titleAr?:string|null; subtitle?:string|null; subtitleAr?:string|null; imageUrl?:string|null; mobileImageUrl?:string|null; linkUrl?:string|null };

export default function HomePage(){
 const {language}=useLanguage(); const ar=language==="ar";
 const [categories,setCategories]=useState<Category[]>([]); const [featured,setFeatured]=useState<Product[]>([]); const [bestSelling,setBestSelling]=useState<Product[]>([]); const [offers,setOffers]=useState<Product[]>([]);
 const [banners,setBanners]=useState<Banner[]>([]); const [requestErrors,setRequestErrors]=useState<string[]>([]);
 const collectionsRef=useRef<HTMLElement|null>(null);
 const collectionTrackRef=useRef<HTMLDivElement|null>(null);
 const collectionCardsRef=useRef<(HTMLAnchorElement|null)[]>([]);
 const [collectionsVisible,setCollectionsVisible]=useState(false);
 const [activeCollectionIndex,setActiveCollectionIndex]=useState(0);
 const collectionCount=categories.length?Math.min(categories.length,8):4;

 useEffect(()=>{
  const section=collectionsRef.current;
  if(!section)return;
  if(!("IntersectionObserver" in window)){setCollectionsVisible(true);return;}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){setCollectionsVisible(true);observer.disconnect();}
  },{threshold:0.12,rootMargin:"0px 0px -5% 0px"});
  observer.observe(section);
  return()=>observer.disconnect();
 },[]);
 const updateCollectionPosition=()=>{
  const track=collectionTrackRef.current;
  if(!track)return;
  const bounds=track.getBoundingClientRect();
  const visible=collectionCardsRef.current
   .map((card,index)=>({card,index}))
   .filter(({card})=>card&&card.getBoundingClientRect().right>bounds.left+8&&card.getBoundingClientRect().left<bounds.right-8);
  if(visible.length){
   const startEdge=ar?bounds.right:bounds.left;
   visible.sort((a,b)=>Math.abs((ar?a.card!.getBoundingClientRect().right:a.card!.getBoundingClientRect().left)-startEdge)-Math.abs((ar?b.card!.getBoundingClientRect().right:b.card!.getBoundingClientRect().left)-startEdge));
   setActiveCollectionIndex(visible[0].index);
  }

 };
 const moveCollection=(step:number)=>{
  const next=Math.max(0,Math.min(collectionCount-1,activeCollectionIndex+step));
  collectionCardsRef.current[next]?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"});
  setActiveCollectionIndex(next);
 };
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
   load<Product[]>("featured products",API+"/api/v1/storefront/featured-products",data=>setFeatured(data||[])),
   load<Product[]>("best sellers",API+"/api/v1/storefront/best-sellers",data=>setBestSelling(data||[])),
   load<Product[]>("offers",API+"/api/v1/storefront/offers",data=>setOffers(data||[])),
   load<Banner[]>("banners",API+"/api/v1/storefront/banners",data=>setBanners(data||[])),
  ]);
  return()=>controller.abort();
 },[]);
 const text=(en:string,arText:string)=>ar?arText:en;
 const renderShelf=(items:Product[],eyebrow:string,title:string,emptyMessage:string,showSold=false)=>(
  <section className="bg-[#f1ece3] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
   <div className="mx-auto max-w-[1440px]">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
     <div><p className="text-[9px] font-semibold tracking-[.28em] text-[#9b7843]">{eyebrow}</p><h2 className="mt-3 text-3xl font-light tracking-[-.06em] sm:text-5xl">{title}</h2></div>
     <Link href="/products" className="text-[10px] font-semibold tracking-[.16em] text-[#8a6840]">{text("VIEW ALL FRAGRANCES","عرض جميع العطور")} ↗</Link>
    </div>
    {items.length?<div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
     {items.slice(0,8).map((p,index)=>{const currentPrice=p.price??p.offerPrice??p.basePrice;const discounted=currentPrice<p.basePrice;return <Link key={p.id} href={"/products/"+p.slug} className="velora-product-card group relative isolate flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[1.35rem] sm:min-h-[350px]">
      <div className="absolute inset-0">{p.imageUrl?<img src={p.imageUrl} alt={ar?p.nameAr||p.name:p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/>:<div className="velora-product-placeholder flex h-full w-full items-center justify-center"><div className="velora-bottle scale-[.42]"/></div>}</div>
      <span className="velora-category-overlay absolute inset-0" aria-hidden="true"/>
      <span className="relative z-10 self-start px-3 pt-3 text-[9px] font-bold tracking-[.16em] text-white drop-shadow-md">{showSold&&p.totalSold?(p.totalSold+" "+text("SOLD","مباع")):discounted?text("SPECIAL OFFER","عرض خاص"):(String(index+1).padStart(2,"0")+" / VELORA")}</span>
      <div className="relative z-10 mt-auto p-3 text-white sm:p-5"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/80 drop-shadow-md">{p.category?(ar?p.category.nameAr||p.category.name:p.category.name):"VELORA"}</p><h3 className="mt-2 line-clamp-2 min-h-10 text-xs font-extrabold leading-snug drop-shadow-md sm:text-sm">{ar?p.nameAr||p.name:p.name}</h3>
       <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1"><p className="text-sm font-black drop-shadow-md"><SaudiRiyalPrice value={currentPrice} ar={ar} iconClassName="brightness-0 invert"/></p>{discounted&&<p className="text-[10px] text-white/65 line-through"><SaudiRiyalPrice value={p.basePrice} ar={ar} iconClassName="brightness-0 invert"/></p>}</div>
      </div></Link>;})}
    </div>:<p className="mt-7 bg-[#fbf9f5] p-7 text-center text-sm text-[#8a8175]">{emptyMessage}</p>}
   </div>
  </section>
 );
 return <main id="top" className="overflow-x-clip bg-[#fbf9f5] text-[#17130f]">
  <div className="bg-[#17130f] px-4 py-2.5 text-center text-[9px] font-medium tracking-[.2em] text-[#d8bd91] sm:text-[10px]">{text("A considered collection of fine fragrances","مجموعة مختارة من العطور الراقية")}</div>
  <StorefrontHeader/>
  {requestErrors.length>0&&<div role="alert" className="mx-auto mt-4 max-w-[1440px] px-5 text-sm text-[#9a4b3b]"><p>{text("Some storefront data could not be loaded:","تعذر تحميل بعض بيانات المتجر:")}</p><ul className="mt-1 list-inside list-disc">{requestErrors.map((error,index)=><li key={index}>{error}</li>)}</ul></div>}
  {banners[0]&&<section className="relative mx-auto mt-5 max-w-[1440px] overflow-hidden rounded-2xl bg-[#17130f] text-white">
   {banners[0].imageUrl&&<picture><source media="(max-width:640px)" srcSet={banners[0].mobileImageUrl||banners[0].imageUrl}/><img src={banners[0].imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55"/></picture>}
   <a href={banners[0].linkUrl||"/products"} className="relative z-10 flex min-h-[150px] flex-col justify-center gap-2 px-7 py-8 sm:min-h-[190px] sm:px-12"><h2 className="max-w-3xl text-2xl font-medium sm:text-4xl">{ar?banners[0].titleAr||banners[0].title:banners[0].title}</h2>{(banners[0].subtitle||banners[0].subtitleAr)&&<p className="max-w-2xl text-sm text-white/75">{ar?banners[0].subtitleAr||banners[0].subtitle:banners[0].subtitle}</p>}</a>
  </section>}
  <section className="velora-hero relative mx-auto flex min-h-[580px] max-w-[1440px] items-center overflow-hidden px-5 py-14 text-[#f5f1e9] sm:min-h-[640px] sm:px-8 sm:py-16 lg:min-h-[700px] lg:px-16">
   <div className="absolute inset-0" aria-hidden="true">
    <img src="/images/velora-hero.webp" alt="" fetchPriority="high" className="h-full w-full object-cover object-center"/>
    <div className="absolute inset-0 bg-gradient-to-r from-[#11100f]/95 via-[#11100f]/75 to-[#11100f]/15"/>
    <div className="absolute inset-0 bg-gradient-to-t from-[#11100f]/55 via-transparent to-[#11100f]/20"/>
   </div>
   <div className="relative z-10 w-full max-w-[650px]">
    <div className="mb-5 inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.24em] text-[#d8bd91] sm:mb-7 sm:tracking-[.32em]"><span className="h-px w-9 bg-[#c5a46d]"/>{text("THE ART OF FRAGRANCE","فن العطر")}</div>
    <h1 className="max-w-[620px] text-[clamp(2.55rem,6.4vw,5.65rem)] font-semibold leading-[1.16] tracking-[-.045em] sm:leading-[1.12]">{ar?<>لكل عطر<br/>حكاية، ولكل<br/><span className="text-[#d8bd91]">حضور</span></>:<>A scent<br/>A story<br/><span className="text-[#d8bd91]">A signature</span></>}</h1>
    <p className="mt-5 max-w-[min(100%,420px)] text-[clamp(.82rem,1.15vw,.95rem)] font-medium leading-7 text-white/75 sm:mt-7 sm:leading-8">{text("Discover a curated world of expressive notes, timeless compositions and fragrances that feel unmistakably yours.","اكتشف عالماً منتقى من النفحات المتناغمة والتركيبات الخالدة والعطور التي تعبّر عن حضورك.")}</p>
    <div className="mt-7 flex w-full max-w-[420px] flex-col items-stretch gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
     <Link href="/products" className="inline-flex w-full items-center justify-center gap-3 border border-[#c5a46d] bg-[#c5a46d] px-5 py-3.5 text-center text-[10px] font-bold tracking-[.12em] text-[#17130f] transition hover:bg-[#e0c99f] sm:w-auto sm:gap-4 sm:px-6 sm:py-4 sm:tracking-[.16em]">{text("EXPLORE THE COLLECTION","اكتشف المجموعة")} <ArrowUpLeft size={15}/></Link>
     <Link href="/categories" className="inline-flex w-full items-center justify-center py-3 text-center text-[10px] font-semibold tracking-[.12em] text-white/85 hover:text-[#d8bd91] sm:w-auto sm:py-2 sm:tracking-[.16em]">{text("BROWSE CATEGORIES","تصفح التصنيفات")}</Link>
    </div>
   </div>
   <div className="absolute bottom-7 left-8 hidden items-center gap-3 text-[9px] tracking-[.2em] text-white/35 lg:flex"><ArrowDown size={13}/>{text("DISCOVER THE HOUSE","اكتشف عالم VELORA")}</div>
  </section>
  <section ref={collectionsRef} data-revealed={collectionsVisible} className="velora-collections-section px-5 pt-6 pb-0 sm:px-8 sm:pt-8 lg:px-12 lg:py-28"><div className="mx-auto max-w-[1440px]">
   <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div className="velora-collection-heading"><p className="hidden text-[9px] font-semibold tracking-[.28em] text-[#9b7843] lg:block">{text("FIND YOUR NOTES / 01","اكتشف نفحاتك / 01")}</p><h2 className="mt-0 text-2xl font-light tracking-[-.06em] sm:text-3xl lg:mt-4 lg:text-6xl">{text("Explore by collection","تسوق حسب المجموعة")}</h2></div><p className="hidden max-w-[300px] text-xs leading-7 text-[#8a8175] lg:block">{text("From warm oriental depth to fresh modern blends, find the fragrance family that speaks to you.","من عمق العطور الشرقية إلى الانتعاش العصري، اكتشف العائلة العطرية الأقرب إليك.")}</p></div>
   <div className="velora-collection-carousel relative mt-4 sm:mt-5 lg:mt-7">
    <button type="button" onClick={()=>moveCollection(-1)} disabled={activeCollectionIndex===0} aria-label={text("Previous collection","المجموعة السابقة")} className="velora-collection-arrow velora-collection-arrow-prev absolute start-2 top-1/2 z-20 -translate-y-1/2 lg:hidden">{ar?<ArrowRight size={14}/>:<ArrowLeft size={14}/>}</button>
    <button type="button" onClick={()=>moveCollection(1)} disabled={activeCollectionIndex>=collectionCount-1} aria-label={text("Next collection","المجموعة التالية")} className="velora-collection-arrow velora-collection-arrow-next absolute end-2 top-1/2 z-20 -translate-y-1/2 lg:hidden">{ar?<ArrowLeft size={14}/>:<ArrowRight size={14}/>}</button>
    <div ref={collectionTrackRef} onScroll={updateCollectionPosition} className="velora-collection-track grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label={text("Shop by collection","تسوق حسب المجموعة")}>
    {categories.length?categories.slice(0,8).map((item,i)=><Link ref={node=>{collectionCardsRef.current[i]=node;}} key={item.id} href={"/categories/"+item.slug} style={{transitionDelay:collectionsVisible?`${Math.min(i,7)*65}ms`:"0ms"}} className="velora-category-card velora-collection-card group relative isolate flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[1.5rem] p-5 sm:min-h-[370px] sm:p-6"><img src={item.imageUrl||"/images/categories/"+item.slug+".webp"} alt={ar?item.nameAr||item.name:item.name} loading="lazy" onError={event=>{event.currentTarget.style.display="none";}} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><span className="velora-category-overlay absolute inset-0" aria-hidden="true"/><span className="relative z-10 self-start text-[10px] font-bold tracking-[.18em] text-white drop-shadow-md">{String(i+1).padStart(2,"0")} / VELORA</span><div className="relative z-10 mt-auto flex items-end justify-between gap-3 text-white"><div className="min-w-0"><h3 className="text-xl font-extrabold leading-tight drop-shadow-md sm:text-2xl">{ar?item.nameAr||item.name:item.name}</h3><p className="mt-2 line-clamp-2 text-[11px] font-bold leading-[1.8] text-white/90 drop-shadow-md sm:text-xs">{ar?item.descriptionAr||item.description||"":item.description||""}</p></div><span aria-hidden="true" className="velora-collection-link-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/65 bg-black/25 text-white transition group-hover:bg-[#c5a46d] group-hover:text-[#17130f]"><ArrowUpLeft size={18}/></span></div></Link>):<>{[[text("For Her","نسائي"),"01"],[text("For Him","رجالي"),"02"],[text("Unisex","يونيسكس"),"03"],[text("Oriental","شرقي"),"04"]].map(([label,n],i)=><Link key={n} ref={node=>{collectionCardsRef.current[i]=node;}} href="/categories" className="velora-category-card velora-collection-card flex min-h-[220px] flex-col justify-between p-6"><span className="text-[9px] tracking-[.2em] text-[#9b7843]">{n} / VELORA</span><span className="text-3xl font-light">{label}</span><span className="text-[9px] tracking-[.18em] text-[#8a8175]">{text("DISCOVER","اكتشف")}</span></Link>)}</>}
    </div>
   </div>
  </div></section>
  <section className="bg-[#f1ece3] px-5 pt-0 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:py-24"><div className="mx-auto max-w-[1440px]">
   <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[9px] font-semibold tracking-[.28em] text-[#9b7843]">{text("FEATURED / 02","المنتجات المميزة / 02")}</p><h2 className="mt-4 text-4xl font-light tracking-[-.06em] sm:text-6xl">{text("Featured fragrances","العطور المميزة")}</h2></div><Link href="/products" className="text-[10px] font-semibold tracking-[.18em] text-[#8a6840]">{text("VIEW ALL FRAGRANCES","عرض جميع العطور")} ↗</Link></div>
   {featured.length?<div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{featured.map((p,index)=><Link key={p.id} href={"/products/"+p.slug} className="velora-product-card group relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[1.5rem] sm:min-h-[370px]"><div className="absolute inset-0">{p.imageUrl?<img src={p.imageUrl} alt={ar?p.nameAr||p.name:p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/>:<div className="velora-product-placeholder flex h-full w-full items-center justify-center"><div className="velora-bottle scale-[.42]"/></div>}</div><span className="velora-category-overlay absolute inset-0" aria-hidden="true"/><span className="relative z-10 self-start px-4 pt-4 text-[9px] font-bold tracking-[.16em] text-white drop-shadow-md sm:px-5 sm:pt-5">{String(index+1).padStart(2,"0")} / VELORA</span><div className="relative z-10 mt-auto p-4 text-white sm:p-5"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/80 drop-shadow-md">{p.category?(ar?p.category.nameAr||p.category.name:p.category.name):"VELORA"}</p><h3 className="mt-2 line-clamp-2 min-h-10 text-sm font-extrabold leading-snug drop-shadow-md">{ar?p.nameAr||p.name:p.name}</h3><div className="mt-3 flex items-center justify-between gap-2"><p className="text-sm font-black drop-shadow-md"><SaudiRiyalPrice value={p.price??p.basePrice} ar={ar} iconClassName="brightness-0 invert"/></p><p className="text-[9px] font-bold text-white/85 drop-shadow-md">{p.stockQuantity>0?text("Available","متوفر"):text("Out of stock","غير متوفر")}</p></div></div></Link>)}</div>:<p className="mt-8 bg-[#fbf9f5] p-8 text-center text-sm text-[#8a8175]">{text("Featured fragrances will appear here once products are published in the VELORA admin.","ستظهر العطور المميزة هنا بعد إضافتها ونشرها من لوحة إدارة VELORA.")}</p>}
  </div></section>
  {renderShelf(bestSelling,text("BEST SELLERS / 03","الأكثر مبيعاً / 03"),text("Most loved fragrances","العطور الأكثر مبيعاً"),text("Best sellers will appear here as orders are placed.","ستظهر المنتجات الأكثر مبيعاً هنا بعد تسجيل الطلبات."),true)}
  {renderShelf(offers,text("LIMITED OFFERS / 04","عروض VELORA / 04"),text("Offers worth discovering","عروض تستحق الاكتشاف"),text("Active product offers will appear here.","ستظهر العروض الفعالة هنا عند إضافتها من لوحة الإدارة."))}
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
