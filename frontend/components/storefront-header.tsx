"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowUpLeft,Menu,X,ShoppingBag,UserRound,ClipboardList,Bell} from "lucide-react";
import {useLanguage} from "./language-provider";
import {cartCount} from "../lib/cart";
import {customerRequest,getCustomerToken} from "../lib/customer-session";

type CustomerNotification={isRead:boolean};
export function StorefrontHeader(){
 const[open,setOpen]=useState(false);
 const[categories,setCategories]=useState<{id:string;slug:string;name:string;nameAr?:string|null}[]>([]);
 const[store,setStore]=useState<{storeName?:string;storeNameAr?:string;logoUrl?:string|null}|null>(null);
 const[count,setCount]=useState(0);
 const[unread,setUnread]=useState(0);
 const{language}=useLanguage();
 useEffect(()=>{
  const api=(process.env.NEXT_PUBLIC_API_BASE_URL||"").replace(/\/$/,"");
  if(api){
   fetch(api+"/api/v1/categories",{cache:"no-store"}).then(r=>r.ok?r.json():[]).then(setCategories).catch(()=>undefined);
   fetch(api+"/api/v1/storefront/config",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(setStore).catch(()=>undefined);
  }
  const refreshCart=()=>setCount(cartCount());
  refreshCart();window.addEventListener("velora-cart-updated",refreshCart);
  if(getCustomerToken())customerRequest<CustomerNotification[]>("/api/v1/account/notifications").then(rows=>setUnread(rows.filter(row=>!row.isRead).length)).catch(()=>undefined);
  return()=>window.removeEventListener("velora-cart-updated",refreshCart);
 },[]);
 const ar=language==="ar";
 const links=[{href:"/products",label:ar?"مجموعة العطور":"The collection"},...categories.slice(0,3).map(c=>({href:"/categories/"+c.slug,label:ar?c.nameAr||c.name:c.name})),{href:"/categories",label:ar?"التصنيفات":"Categories"},{href:"/#story",label:ar?"حكاية VELORA":"Our story"}];
 const iconLink="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#211d17]/15 text-[#30291f] transition hover:border-[#c5a46d]";
 return <header className="sticky top-0 z-50 border-b border-[#211d17]/10 bg-[#fbf9f5]/95 backdrop-blur-xl"><div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
  <Link href="/" aria-label="VELORA home" className="group inline-flex items-center gap-3">{store?.logoUrl?<img src={store.logoUrl} alt="VELORA" className="max-h-10 max-w-[140px] object-contain"/>:<span className="velora-wordmark text-[20px] font-semibold">VELORA</span>}<span className="hidden h-7 w-px bg-[#c5a46d]/60 sm:block"/><span className="hidden text-[9px] uppercase tracking-[.2em] text-[#8a8175] sm:block">{ar?"دار العطور":"PERFUME HOUSE"}</span></Link>
  <nav aria-label={ar?"التنقل الرئيسي":"Main navigation"} className="hidden items-center gap-7 md:flex">{links.map(l=><Link key={l.href} href={l.href} className="text-[12px] font-medium text-[#655d52] hover:text-[#9b7843]">{l.label}</Link>)}</nav>
  <div className="flex items-center gap-2">
   <Link href="/cart" aria-label={ar?"سلة التسوق":"Shopping cart"} className={iconLink}><ShoppingBag size={17}/>{count>0&&<span className="absolute -end-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#c5a46d] px-1 text-[9px] font-black text-[#17130f]">{count>99?"99+":count}</span>}</Link>
   <Link href="/account/orders" aria-label={ar?"طلباتي":"My orders"} className={iconLink}><ClipboardList size={17}/></Link>
   <Link href="/account/notifications" aria-label={ar?"الإشعارات":"Notifications"} className={iconLink}><Bell size={17}/>{unread>0&&<span className="absolute -end-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#fbf9f5] bg-[#a33d32]"/>}</Link>
   <Link href="/account" aria-label={ar?"حسابي":"My account"} className={iconLink}><UserRound size={17}/></Link>
   <Link href="/categories" className="relative hidden min-h-10 items-center justify-center rounded-full bg-[#17130f] px-6 py-3 text-center text-[11px] font-extrabold text-[#C5A46D] sm:inline-flex"><span>{ar?"تسوق العطور":"Shop fragrances"}</span><ArrowUpLeft className="absolute end-3" size={13}/></Link>
   <button onClick={()=>setOpen(v=>!v)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#211d17]/15 md:hidden">{open?<X size={19}/>:<Menu size={19}/>}</button>
  </div>
 </div>{open&&<nav id="mobile-navigation" className="border-t border-[#211d17]/10 bg-[#fbf9f5] px-5 py-5 md:hidden"><div className="mx-auto flex max-w-[1440px] flex-col gap-1">{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="rounded-xl px-3 py-3 text-sm hover:bg-[#eee8dd]">{l.label}</Link>)}<div className="mt-2 grid grid-cols-3 gap-2"><Link href="/account/orders" onClick={()=>setOpen(false)} className="rounded-xl bg-white px-2 py-3 text-center text-xs font-bold">{ar?"طلباتي":"Orders"}</Link><Link href="/account/notifications" onClick={()=>setOpen(false)} className="rounded-xl bg-white px-2 py-3 text-center text-xs font-bold">{ar?"الإشعارات":"Notifications"}</Link><Link href="/account" onClick={()=>setOpen(false)} className="rounded-xl bg-white px-2 py-3 text-center text-xs font-bold">{ar?"الحساب":"Account"}</Link></div><Link href="/categories" onClick={()=>setOpen(false)} className="mt-2 rounded-xl bg-[#17130f] px-3 py-3 text-center text-sm font-extrabold text-[#C5A46D]">{ar?"تسوق العطور":"Shop fragrances"}</Link></div></nav>}</header>;
}
