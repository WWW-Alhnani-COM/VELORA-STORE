"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {Menu,X,ShoppingBag,UserRound,ClipboardList,Bell,Heart,MapPin,Headset,Package,FileText,House,Info,Mail,HelpCircle,type LucideIcon} from "lucide-react";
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
 const pathname=usePathname();
 const ar=language==="ar";
 useEffect(()=>{
  setOpen(false);
 },[pathname]);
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
 const links:{href:string;label:string;icon:LucideIcon;count?:number}[]=[
  {href:"/",label:ar?"الرئيسية":"Home",icon:House},
  {href:"/products",label:ar?"مجموعة العطور":"The collection",icon:Package},
  ...categories.map(c=>({href:"/categories/"+c.slug,label:ar?c.nameAr||c.name:c.name,icon:Package})),
  {href:"/categories",label:ar?"جميع التصنيفات":"All categories",icon:Package},
  {href:"/favorites",label:ar?"المفضلة":"Favorites",icon:Heart},
  {href:"/cart",label:ar?"سلة التسوق":"Shopping cart",icon:ShoppingBag,count},
  {href:"/checkout",label:ar?"إتمام الطلب":"Checkout",icon:ClipboardList},
  {href:"/account",label:ar?"حسابي":"My account",icon:UserRound},
  {href:"/account/orders",label:ar?"طلباتي":"My orders",icon:ClipboardList},
  {href:"/account/addresses",label:ar?"عناويني":"My addresses",icon:MapPin},
  {href:"/account/notifications",label:ar?"الإشعارات":"Notifications",icon:Bell,count:unread},
  {href:"/account/support",label:ar?"الدعم الفني":"Support",icon:Headset},
  {href:"/about",label:ar?"حكاية VELORA":"Our story",icon:Info},
  {href:"/contact",label:ar?"تواصل معنا":"Contact us",icon:Mail},
  {href:"/faq",label:ar?"الأسئلة الشائعة":"FAQ",icon:HelpCircle},
  {href:"/policies/shipping",label:ar?"الشحن والتوصيل":"Shipping policy",icon:FileText},
  {href:"/policies/returns",label:ar?"الاستبدال والاسترجاع":"Returns policy",icon:FileText},
  {href:"/policies/cancellation",label:ar?"إلغاء الطلب":"Cancellation policy",icon:FileText},
  {href:"/policies/privacy",label:ar?"سياسة الخصوصية":"Privacy policy",icon:FileText},
  {href:"/policies/terms",label:ar?"الشروط والأحكام":"Terms and conditions",icon:FileText}
 ];
 return <header className="sticky top-0 z-50 border-b border-[#211d17]/10 bg-[#fbf9f5]/95 backdrop-blur-xl">
  <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
   <Link href="/" aria-label="VELORA home" className="group inline-flex items-center gap-3">{store?.logoUrl?<img src={store.logoUrl} alt="VELORA" className="max-h-10 max-w-[140px] object-contain"/>:<span className="velora-wordmark text-[20px] font-semibold">VELORA</span>}<span className="hidden h-7 w-px bg-[#c5a46d]/60 sm:block"/><span className="hidden text-[9px] uppercase tracking-[.2em] text-[#8a8175] sm:block">{ar?"دار العطور":"PERFUME HOUSE"}</span></Link>
   <button onClick={()=>setOpen(v=>!v)} aria-label={open?(ar?"إغلاق القائمة":"Close navigation"):(ar?"فتح قائمة التنقل":"Open navigation")} aria-expanded={open} aria-controls="storefront-navigation" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#211d17]/20 text-[#30291f] transition hover:border-[#c5a46d] hover:bg-[#eee8dd]">{open?<X size={20}/>:<Menu size={20}/>}</button>
  </div>
  {open&&<nav id="storefront-navigation" aria-label={ar?"جميع صفحات المتجر":"All store pages"} className="border-t border-[#211d17]/10 bg-[#fbf9f5] px-5 py-5 shadow-xl sm:px-8 lg:px-12">
   <div className="mx-auto max-w-[1440px]">
    <p className="mb-3 text-[10px] font-bold tracking-[.18em] text-[#9b7843]">{ar?"تصفح المتجر":"EXPLORE VELORA"}</p>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
     {links.map(l=>{const Icon=l.icon;return <Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className="flex min-h-12 items-center gap-2 rounded-xl border border-[#211d17]/[.07] bg-white/70 px-3 py-3 text-xs font-medium text-[#51483c] transition hover:border-[#c5a46d]/60 hover:bg-[#eee8dd]"><Icon size={15} className="shrink-0 text-[#9b7843]"/><span className="min-w-0 flex-1">{l.label}</span>{l.count!==undefined&&l.count>0&&<span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c5a46d] px-1 text-[10px] font-bold text-[#17130f]">{l.count>99?"99+":l.count}</span>}</Link>})}
    </div>
   </div>
  </nav>}
 </header>;
}
