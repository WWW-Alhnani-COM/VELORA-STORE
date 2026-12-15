"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowUpLeft,Menu,X,Languages,ShoppingBag,UserRound} from "lucide-react";
import {useLanguage} from "./language-provider";
export function StorefrontHeader(){
 const[open,setOpen]=useState(false);const[categories,setCategories]=useState<{id:string;slug:string;name:string;nameAr?:string|null}[]>([]);
 const[store,setStore]=useState<{storeName?:string;storeNameAr?:string;logoUrl?:string|null}|null>(null);const{language,toggleLanguage}=useLanguage();
 useEffect(()=>{const api=(process.env.NEXT_PUBLIC_API_BASE_URL||"").replace(/\/$/,"");if(!api)return;
 fetch(api+"/api/v1/categories",{cache:"no-store"}).then(r=>r.ok?r.json():[]).then(setCategories).catch(()=>undefined);
 fetch(api+"/api/v1/storefront/config",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(setStore).catch(()=>undefined);
 },[]);
 const ar=language==="ar";const links=[{href:"/products",label:ar?"مجموعة العطور":"The collection"},...categories.slice(0,3).map(c=>({href:"/categories/"+c.slug,label:ar?c.nameAr||c.name:c.name})),{href:"/categories",label:ar?"التصنيفات":"Categories"},{href:"/#story",label:ar?"حكاية VELORA":"Our story"}];
 return <header className="sticky top-0 z-50 border-b border-[#211d17]/10 bg-[#fbf9f5]/95 backdrop-blur-xl"><div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
 <Link href="/" aria-label="VELORA home" className="group inline-flex items-center gap-3">{store?.logoUrl?<img src={store.logoUrl} alt="VELORA" className="max-h-10 max-w-[140px] object-contain"/>:<span className="velora-wordmark text-[20px] font-semibold">VELORA</span>}<span className="hidden h-7 w-px bg-[#c5a46d]/60 sm:block"/><span className="hidden text-[9px] uppercase tracking-[.2em] text-[#8a8175] sm:block">{ar?"دار العطور":"PERFUME HOUSE"}</span></Link>
 <nav aria-label={ar?"التنقل الرئيسي":"Main navigation"} className="hidden items-center gap-7 md:flex">{links.map(l=><Link key={l.href} href={l.href} className="text-[12px] font-medium text-[#655d52] hover:text-[#9b7843]">{l.label}</Link>)}</nav>
 <div className="flex items-center gap-2"><Link href="/cart" aria-label={ar?"سلة التسوق":"Shopping cart"} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#211d17]/15"><ShoppingBag size={17}/></Link><Link href="/account" aria-label={ar?"حسابي":"My account"} className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#211d17]/15 sm:inline-flex"><UserRound size={17}/></Link><button onClick={toggleLanguage} aria-label={ar?"Switch to English":"التغيير إلى العربية"} className="inline-flex h-10 items-center gap-2 rounded-full border border-[#211d17]/15 px-3 text-[11px] font-semibold"><Languages size={15}/>{ar?"EN":"العربية"}</button><Link href="/categories" className="hidden items-center justify-center gap-2 rounded-full bg-[#17130f] px-5 py-3 text-center text-[11px] font-semibold text-[#f5f1e9] sm:inline-flex"><span style={{color:"#D8BD91"}}>{ar?"تسوق العطور":"Shop fragrances"}</span><ArrowUpLeft size={14}/></Link><button onClick={()=>setOpen(v=>!v)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#211d17]/15 md:hidden">{open?<X size={19}/>:<Menu size={19}/>}</button></div>
 </div>{open&&<nav id="mobile-navigation" className="border-t border-[#211d17]/10 bg-[#fbf9f5] px-5 py-5 md:hidden"><div className="mx-auto flex max-w-[1440px] flex-col gap-1">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-[#eee8dd]">{l.label}</Link>)}</div></nav>}</header>;
}
