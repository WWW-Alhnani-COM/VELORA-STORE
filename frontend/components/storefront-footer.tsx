"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {useLanguage} from "./language-provider";
export function StorefrontFooter(){
 const{language}=useLanguage();const ar=language==="ar";const pathname=usePathname();
 if(pathname.startsWith("/admin"))return null;
 const links=[["/products",ar?"مجموعة العطور":"The collection"],["/categories",ar?"التصنيفات":"Categories"],["/favorites",ar?"المفضلة":"Favorites"],["/account",ar?"حسابي":"My account"],["/about",ar?"حكاية VELORA":"Our story"],["/contact",ar?"تواصل معنا":"Contact"],["/faq",ar?"الأسئلة الشائعة":"FAQ"],["/policies/privacy",ar?"الخصوصية":"Privacy"],["/policies/terms",ar?"الشروط":"Terms"],["/policies/returns",ar?"الاستبدال والاسترجاع":"Returns"],["/policies/shipping",ar?"الشحن والتوصيل":"Shipping"],["/policies/cancellation",ar?"إلغاء الطلب":"Cancellation"]];
 return <footer className="border-t border-[#c5a46d]/25 bg-[#17130f] text-[#f5f1e9]"><div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12"><div className="flex flex-col justify-between gap-8 md:flex-row"><div><p className="velora-wordmark text-2xl font-semibold">VELORA</p><p className="mt-2 text-[9px] uppercase tracking-[.25em] text-[#c5a46d]">Perfume House</p><p className="mt-4 max-w-xs text-xs leading-7 text-white/50">{ar?"عطور تختصر الحكاية، وتترك أثراً لا يشبه سواه.":"Fragrances that tell a story and leave a signature of their own."}</p></div><nav className="grid grid-cols-2 gap-x-8 gap-y-4 text-xs sm:grid-cols-3">{links.map(([href,label])=><Link key={href} href={href} className="text-white/60 hover:text-[#d8bd91]">{label}</Link>)}</nav></div><div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 text-[10px] text-white/40 sm:flex-row"><span>© {new Date().getFullYear()} VELORA. {ar?"جميع الحقوق محفوظة.":"All rights reserved."}</span><span className="uppercase tracking-[.2em]">A scent. A signature.</span></div></div></footer>;
}
