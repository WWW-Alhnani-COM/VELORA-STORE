"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {House,Grid2X2,ShoppingBag,ClipboardList,Menu,X,MapPin,Bell,Heart,Headset,Info,Phone,HelpCircle,ShieldCheck,Truck,FileText,Globe,ChevronLeft,ChevronRight,UserRound} from "lucide-react";
import {useLanguage} from "./language-provider";
import {cartCount} from "../lib/cart";

type MoreLink={href:string;label:string;icon:typeof UserRound};
export function MobileBottomNavigation(){
 const pathname=usePathname();const {language,setLanguage}=useLanguage();const ar=language==="ar";
 const [count,setCount]=useState(0);const [moreOpen,setMoreOpen]=useState(false);
 useEffect(()=>{const refresh=()=>setCount(cartCount());refresh();window.addEventListener("velora-cart-updated",refresh);window.addEventListener("storage",refresh);return()=>{window.removeEventListener("velora-cart-updated",refresh);window.removeEventListener("storage",refresh)}},[]);
 useEffect(()=>{if(!moreOpen)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setMoreOpen(false)};document.addEventListener("keydown",key);const old=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.removeEventListener("keydown",key);document.body.style.overflow=old}},[moreOpen]);
 useEffect(()=>{setMoreOpen(false)},[pathname]);if(pathname.startsWith("/admin"))return null;
 const active=(href:string)=>href==="/" ? pathname==="/" : pathname===href||pathname.startsWith(href+"/");
 const moreActive=["/account","/account/addresses","/account/notifications","/account/support","/favorites","/about","/contact","/faq","/policies"].some(active);
 const tabs=[{href:"/",label:ar?"الرئيسية":"Home",icon:House,on:active("/")},{href:"/categories",label:ar?"التصنيفات":"Categories",icon:Grid2X2,on:active("/categories")},{href:"/cart",label:ar?"السلة":"Cart",icon:ShoppingBag,on:active("/cart")||active("/checkout"),center:true},{href:"/account/orders",label:ar?"طلباتي":"Orders",icon:ClipboardList,on:active("/account/orders")}];
 const groups:{title:string;links:MoreLink[]}[]=[
 {title:ar?"حسابي":"MY ACCOUNT",links:[{href:"/account",label:ar?"الملف الشخصي":"My account",icon:UserRound},{href:"/account/addresses",label:ar?"عناويني":"My addresses",icon:MapPin},{href:"/account/notifications",label:ar?"الإشعارات":"Notifications",icon:Bell},{href:"/favorites",label:ar?"المفضلة":"Wishlist",icon:Heart}]},
 {title:ar?"المساعدة والتواصل":"HELP & SUPPORT",links:[{href:"/account/support",label:ar?"طلبات الدعم":"Support requests",icon:Headset},{href:"/contact",label:ar?"تواصل معنا":"Contact us",icon:Phone},{href:"/faq",label:ar?"الأسئلة الشائعة":"FAQs",icon:HelpCircle}]},
 {title:ar?"عن VELORA والسياسات":"VELORA & POLICIES",links:[{href:"/about",label:ar?"عن VELORA":"About VELORA",icon:Info},{href:"/policies/shipping",label:ar?"الشحن والتوصيل":"Shipping & delivery",icon:Truck},{href:"/policies/returns",label:ar?"الاستبدال والاسترجاع":"Returns & exchanges",icon:ShieldCheck},{href:"/policies/privacy",label:ar?"الخصوصية":"Privacy policy",icon:FileText},{href:"/policies/terms",label:ar?"الشروط والأحكام":"Terms & conditions",icon:FileText}]}
 ];
 const Arrow=ar?ChevronLeft:ChevronRight;
 return <>
 <nav aria-label={ar?"التنقل السفلي":"Bottom navigation"} className="velora-mobile-bottom-nav" dir={ar?"rtl":"ltr"}>
 {tabs.map(item=>{const Icon=item.icon;return <Link key={item.href} href={item.href} aria-current={item.on?"page":undefined} className={`velora-mobile-bottom-item ${item.center?"velora-mobile-bottom-center":""} ${item.on?"is-active":""}`}><span className="velora-mobile-bottom-icon-wrap"><Icon size={item.center?25:22} strokeWidth={item.on?2.35:1.9}/>{item.center&&count>0&&<span className="velora-mobile-cart-count">{count>99?"99+":count}</span>}</span><span className="velora-mobile-bottom-label">{item.label}</span></Link>})}
 <button type="button" aria-expanded={moreOpen} onClick={()=>setMoreOpen(true)} className={`velora-mobile-bottom-item ${moreActive||moreOpen?"is-active":""}`}><span className="velora-mobile-bottom-icon-wrap"><Menu size={22}/></span><span className="velora-mobile-bottom-label">{ar?"المزيد":"More"}</span></button>
 </nav>
 {moreOpen&&<div className="velora-more-overlay" dir={ar?"rtl":"ltr"}><button type="button" className="velora-more-backdrop" aria-label={ar?"إغلاق":"Close"} onClick={()=>setMoreOpen(false)}/><section role="dialog" aria-modal="true" aria-labelledby="velora-more-title" className="velora-more-sheet"><div className="velora-more-grabber"/><header className="velora-more-header"><div><p className="velora-more-eyebrow">VELORA / DISCOVER</p><h2 id="velora-more-title">{ar?"المزيد":"More"}</h2><p>{ar?"كل ما تحتاجه في مكان واحد":"Everything you need, in one place"}</p></div><button type="button" onClick={()=>setMoreOpen(false)} className="velora-more-close" aria-label={ar?"إغلاق":"Close"}><X size={20}/></button></header><div className="velora-more-scroll">
 {groups.map(group=><section className="velora-more-group" key={group.title}><h3>{group.title}</h3><div className="velora-more-links">{group.links.map(link=>{const Icon=link.icon;return <Link key={link.href} href={link.href} onClick={()=>setMoreOpen(false)} className={`velora-more-link ${active(link.href)?"is-current":""}`}><span className="velora-more-link-icon"><Icon size={19}/></span><span className="velora-more-link-copy"><strong>{link.label}</strong></span><Arrow className="velora-more-arrow" size={17}/></Link>})}</div></section>)}
 <section className="velora-more-group"><h3>{ar?"التفضيلات":"PREFERENCES"}</h3><button type="button" className="velora-more-link" onClick={()=>setLanguage(ar?"en":"ar")}><span className="velora-more-link-icon"><Globe size={19}/></span><span className="velora-more-link-copy"><strong>{ar?"اللغة":"Language"}</strong></span><span className="velora-more-language-value">{ar?"EN":"عربي"}</span></button></section><footer className="velora-more-footer"><span className="velora-wordmark">VELORA</span><small>{ar?"العطور... بتفاصيلها":"Fragrance, thoughtfully curated"}</small></footer>
 </div></section></div>}
 </>;
}
