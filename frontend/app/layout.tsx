import type {Metadata} from "next";
import {Alexandria, IBM_Plex_Sans_Arabic, Inter} from "next/font/google";
import {LanguageProvider} from "../components/language-provider";
import {StorefrontFooter} from "../components/storefront-footer";
import "./globals.css";

const arabicBody=IBM_Plex_Sans_Arabic({subsets:["arabic"],weight:["400","500","600","700"],variable:"--font-ibm-plex-arabic",display:"swap"});
const arabicDisplay=Alexandria({subsets:["arabic"],weight:["400","500","600","700","800"],variable:"--font-alexandria",display:"swap"});
const latin=Inter({subsets:["latin"],variable:"--font-inter",display:"swap"});

export const metadata:Metadata={
 title:{default:"VELORA — Perfume House",template:"%s | VELORA"},
 description:"Discover a considered collection of fine fragrances at VELORA. Explore distinctive scents, timeless signatures and gifts in Arabic and English.",
 applicationName:"VELORA",keywords:["VELORA","perfume","fragrance","عطور","عطور فاخرة"]
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="ar" dir="rtl" suppressHydrationWarning><body className={`${arabicBody.variable} ${arabicDisplay.variable} ${latin.variable}`}><LanguageProvider>{children}<StorefrontFooter/></LanguageProvider></body></html>;
}
