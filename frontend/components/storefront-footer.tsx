"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./language-provider";

export function StorefrontFooter() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  const links = [
    ["/products", ar ? "مجموعة العطور" : "The collection"],
    ["/categories", ar ? "التصنيفات" : "Categories"],
    ["/favorites", ar ? "المفضلة" : "Favorites"],
    ["/account", ar ? "حسابي" : "My account"],
    ["/about", ar ? "حكاية VELORA" : "Our story"],
    ["/contact", ar ? "تواصل معنا" : "Contact"],
    ["/faq", ar ? "الأسئلة الشائعة" : "FAQ"],
    ["/policies/privacy", ar ? "الخصوصية" : "Privacy"],
    ["/policies/terms", ar ? "الشروط" : "Terms"],
    ["/policies/returns", ar ? "الاستبدال والاسترجاع" : "Returns"],
    ["/policies/shipping", ar ? "الشحن والتوصيل" : "Shipping"],
    ["/policies/cancellation", ar ? "إلغاء الطلب" : "Cancellation"],
  ];

  return (
    <footer className="border-t border-[#c5a46d]/25 bg-[#17130f] text-[#f5f1e9]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 text-center sm:px-8 lg:px-12 lg:py-12">
        <div className="grid justify-items-center gap-9 md:grid-cols-2 md:items-start md:gap-12">
          <div className="flex w-full flex-col items-center">
            <p className="velora-wordmark text-2xl font-semibold">VELORA</p>
            <p className="mt-2 text-[9px] uppercase tracking-[.25em] text-[#c5a46d]">
              Perfume House
            </p>
            <p className="mx-auto mt-4 max-w-sm text-xs leading-7 text-white/55">
              {ar
                ? "عطور تختصر الحكاية، وتترك أثراً لا يشبه سواه."
                : "Fragrances that tell a story and leave a signature of their own."}
            </p>

            <div className="mt-7 flex flex-col items-center">
              <h2 className="text-sm font-bold text-[#e5d3b2]">
                {ar ? "تواصل معنا" : "Contact us"}
              </h2>
              <a
                href="mailto:velora.as247@gmail.com"
                className="mt-3 flex w-fit items-center justify-center gap-2 text-xs text-white/75 transition hover:text-[#d8bd91]"
                dir="ltr"
              >
                <Mail size={15} />
                <span>velora.as247@gmail.com</span>
                <ArrowUpRight size={12} />
              </a>
              <a
                href="tel:0570707247"
                className="mt-3 flex w-fit items-center justify-center gap-2 text-xs text-white/75 transition hover:text-[#d8bd91]"
                dir="ltr"
              >
                <Phone size={15} />
                <span>0570707247</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <nav
            aria-label={ar ? "روابط المتجر" : "Store links"}
            className="grid w-full grid-cols-2 justify-items-center gap-x-6 gap-y-4 self-center text-xs sm:grid-cols-3"
          >
            {links.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="text-white/60 transition hover:text-[#d8bd91]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-9 flex flex-col items-center gap-5 border-t border-white/10 pt-5 text-[10px] text-white/45 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10">
          <div className="text-center">
            <span className="block text-white/70">
              {ar
                ? "النشاط التجاري: تجارة العطور"
                : "Business activity: Perfume trading"}
            </span>
            <span className="mt-1 block">
              © {new Date().getFullYear()} VELORA.{" "}
              {ar ? "جميع الحقوق محفوظة." : "All rights reserved."}
            </span>
          </div>

          <div
            className="flex flex-col items-center gap-2"
            dir="rtl"
          >
            <Image
              src="/images/logovel.svg"
              alt={
                ar
                  ? "شعار وزارة الداخلية السعودية"
                  : "Saudi Ministry of Interior emblem"
              }
              width={68}
              height={48}
              className="h-10 w-[68px] object-contain"
            />
            <div className="text-center">
              <span className="block text-[10px] text-white/55">
                {ar ? "رقم السجل التجاري" : "Commercial registration"}
              </span>
              <span
                className="mt-1 block text-xs font-semibold tracking-wider text-[#e5d3b2]"
                dir="ltr"
              >
                7055568252
              </span>
            </div>
          </div>

          <span className="uppercase tracking-[.2em]">
            A scent. A signature.
          </span>
        </div>
      </div>
    </footer>
  );
}
