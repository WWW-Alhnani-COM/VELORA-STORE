import type {Metadata} from "next";
import "@fontsource-variable/alexandria/wght.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "@fontsource-variable/inter/wght.css";
import {LanguageProvider} from "../components/language-provider";
import {StorefrontFooter} from "../components/storefront-footer";
import {MobileBottomNavigation} from "../components/mobile-bottom-navigation";
import "./globals.css";

const siteUrl="https://velora-storefront-bvrm.onrender.com";

export const metadata:Metadata={
 metadataBase:new URL(siteUrl),
 title:{default:"VELORA — Perfume House",template:"%s | VELORA"},
 description:"Discover a considered collection of fine fragrances at VELORA. Explore distinctive scents, timeless signatures and gifts in Arabic and English.",
 applicationName:"VELORA",
 keywords:["VELORA","perfume","fragrance","عطور","عطور فاخرة"],
 openGraph:{
  type:"website",
  siteName:"VELORA",
  title:"VELORA — بيت العطور",
  description:"اكتشف مجموعة VELORA المختارة من العطور الراقية والنفحات المميزة والهدايا.",
  locale:"ar",
  images:[{url:"/images/og-image-ar.jpg",width:1200,height:630,alt:"معاينة متجر VELORA للعطور"}]
 },
 twitter:{
  card:"summary_large_image",
  title:"VELORA — بيت العطور",
  description:"اكتشف مجموعة VELORA المختارة من العطور الراقية والنفحات المميزة والهدايا.",
  images:["/images/og-image-ar.jpg"]
 }
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="ar" dir="rtl" suppressHydrationWarning><body><LanguageProvider>{children}<div className="hidden lg:block"><StorefrontFooter/></div><MobileBottomNavigation/></LanguageProvider></body></html>;
}
