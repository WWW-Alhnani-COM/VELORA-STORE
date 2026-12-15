"use client";

import Link from "next/link";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {House,Grid2X2,ShoppingBag,ClipboardList,UserRound} from "lucide-react";
import {useLanguage} from "./language-provider";
import {cartCount} from "../lib/cart";

export function MobileBottomNavigation(){
 const pathname=usePathname();
 const {language}=useLanguage();
 const ar=language==="ar";
 const [count,setCount]=useState(0);

 useEffect(()=>{
  const refresh=()=>setCount(cartCount());
  refresh();
  window.addEventListener("velora-cart-updated",refresh);
  window.addEventListener("storage",refresh);
  return()=>{
   window.removeEventListener("velora-cart-updated",refresh);
   window.removeEventListener("storage",refresh);
  };
 },[]);

 if(pathname.startsWith("/admin"))return null;

 const items=[
  {href:"/",label:ar?"الرئيسية":"Home",icon:House,active:pathname==="/",center:false},
  {href:"/categories",label:ar?"التصنيفات":"Categories",icon:Grid2X2,active:pathname==="/categories"||pathname.startsWith("/categories/"),center:false},
  {href:"/cart",label:ar?"السلة":"Cart",icon:ShoppingBag,active:pathname==="/cart"||pathname==="/checkout",center:true},
  {href:"/account/orders",label:ar?"طلباتي":"Orders",icon:ClipboardList,active:pathname==="/account/orders"||pathname.startsWith("/account/orders/"),center:false},
  {href:"/account",label:ar?"حسابي":"Account",icon:UserRound,active:pathname==="/account"||pathname.startsWith("/account/"),center:false}
 ];

 return <nav aria-label={ar?"التنقل السفلي":"Bottom navigation"} className="velora-mobile-bottom-nav" dir={ar?"rtl":"ltr"}>
  {items.map(item=>{
   const Icon=item.icon;
   return <Link key={item.href} href={item.href} aria-label={item.label} aria-current={item.active?"page":undefined} className={`velora-mobile-bottom-item ${item.center?"velora-mobile-bottom-center":""} ${item.active?"is-active":""}`}>
    <span className="velora-mobile-bottom-icon-wrap">
     <Icon aria-hidden="true" size={item.center?25:22} strokeWidth={item.active?2.35:1.9}/>
     {item.center&&count>0&&<span className="velora-mobile-cart-count">{count>99?"99+":count}</span>}
    </span>
    <span className="velora-mobile-bottom-label">{item.label}</span>
   </Link>;
  })}
 </nav>;
}
