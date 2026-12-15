import type {Metadata} from "next";
import {notFound} from "next/navigation";
import HomePage from "../../page";

type Locale="ar"|"en";
type PageProps={params:Promise<{locale:string}>};

const siteUrl="https://velora-storefront-bvrm.onrender.com";

export async function generateMetadata({params}:PageProps):Promise<Metadata>{
 const {locale}=await params;
 if(locale!=="ar"&&locale!=="en")return {};
 const isArabic:Locale=locale;
 const image=isArabic==="ar"?"/images/og-image-ar.jpg":"/images/og-image-en.jpg";
 const title=isArabic==="ar"?"VELORA — بيت العطور":"VELORA — Perfume House";
 const description=isArabic==="ar"
  ?"اكتشف مجموعة VELORA المختارة من العطور الراقية والنفحات المميزة والهدايا."
  :"Discover VELORA's curated collection of fine fragrances, distinctive scents and gifts.";
 const shareUrl=`${siteUrl}/?lang=${isArabic}`;
 return {
  title,
  description,
  alternates:{canonical:shareUrl},
  openGraph:{
   type:"website",
   url:shareUrl,
   siteName:"VELORA",
   title,
   description,
   locale:isArabic==="ar"?"ar":"en_US",
   images:[{url:`${siteUrl}${image}`,width:1200,height:630,alt:isArabic==="ar"?"معاينة متجر VELORA للعطور":"VELORA perfume house preview"}]
  },
  twitter:{
   card:"summary_large_image",
   title,
   description,
   images:[`${siteUrl}${image}`]
  }
 };
}

export default async function LocalizedSharePage({params}:PageProps){
 const {locale}=await params;
 if(locale!=="ar"&&locale!=="en")notFound();
 return <HomePage/>;
}
