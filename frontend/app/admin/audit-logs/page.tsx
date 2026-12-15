"use client";

import { adminFetch, getAdminSession } from "../../../lib/admin-session";
import { useEffect, useState } from "react";
import { useLanguage } from "../../../components/language-provider";
import { History, RefreshCw } from "lucide-react";

const API = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");
type Audit = { id: string; actorEmail: string; action: string; httpMethod: string; path: string; statusCode: number; ipAddress?: string | null; createdAt: string };

function describeOperation(row: Audit, ar: boolean, names: Record<string,string>) {
 const parts=row.path.toLowerCase().split("/").filter(Boolean);
 const resource=parts.find(x=>["products","categories","coupons","banners","content","orders","inventory","settings","notifications","customers"].includes(x))||"";
 const namesByType:Record<string,[string,string]>={products:["منتج","product"],categories:["تصنيف","category"],coupons:["رمز خصم","discount coupon"],banners:["بنر","banner"],content:["صفحة محتوى","content page"],orders:["طلب","order"],inventory:["المخزون","inventory"],settings:["إعدادات المتجر","store settings"],notifications:["إشعار","notification"],customers:["بيانات عميل","customer details"]};
 const entity=namesByType[resource]||["بيانات المتجر","store information"];
 const method=row.httpMethod.toUpperCase();
 const verb=method==="POST"?(ar?"إضافة":"Added"):method==="DELETE"?(ar?"حذف":"Deleted"):(ar?"تحديث":"Updated");
 const id=parts[parts.length-1]||"";
 const itemName=names[id];
 const action=ar?verb+" "+entity[0]:verb+" "+entity[1];
 const detail=itemName?(ar?entity[0]+": "+itemName:entity[1]+": "+itemName):(ar?entity[0]+" ضمن المتجر":entity[1]+" in the store");
 return {action,item:itemName||entity[0],detail:ar?"تم تنفيذ إجراء على "+entity[0]:"An action was performed on this "+entity[1]};
}
function describeResult(code:number,ar:boolean){
 if(code>=200&&code<300)return ar?"تمت العملية بنجاح":"Completed successfully";
 if(code===401||code===403)return ar?"لا توجد صلاحية لتنفيذ العملية":"Permission denied";
 if(code===404)return ar?"العنصر المطلوب غير موجود":"Item not found";
 if(code>=500)return ar?"تعذر إكمال العملية بسبب خطأ في النظام":"System error";
 return ar?"لم تكتمل العملية":"Not completed";
}

export default function AdminAuditLogsPage() {
  const { language } = useLanguage(); const ar = language === "ar";
  const [rows, setRows] = useState<Audit[]>([]); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const [resourceNames, setResourceNames] = useState<Record<string,string>>({});
  async function load() {
    const token = getAdminSession();
    if (!token) return;
    setBusy(true); setError("");
    try {
      const [response, productsResponse] = await Promise.all([
        adminFetch(`${API}/api/v1/admin/audit-logs?take=300`, { headers: { "X-Admin-Key": token }, cache: "no-store" }),
        adminFetch(`${API}/api/v1/admin/products`, { headers: { "X-Admin-Key": token }, cache: "no-store" }).catch(() => null)
      ]);
      if (!response.ok) throw new Error(ar ? "تعذر تحميل سجل العمليات." : "Unable to load activity log.");
      setRows(await response.json());
      if (productsResponse?.ok) {
        const products = await productsResponse.json();
        setResourceNames(Object.fromEntries(products.map((item: {id:string;name:string;nameAr?:string}) => [item.id, ar ? item.nameAr || item.name : item.name])));
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Request failed"); }
    finally { setBusy(false); }
  }
  useEffect(() => { void load(); }, []);
  return <main className="min-h-screen bg-[#f1ece3] px-5 py-8 sm:px-8"><div className="mx-auto max-w-6xl">
    <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-[.2em] text-[#9b7843]">VELORA / AUDIT</p><h1 className="mt-3 text-3xl font-black">{ar ? "سجل العمليات" : "Activity log"}</h1><p className="mt-2 text-sm text-black/50">{ar ? "سجل محفوظ في قاعدة البيانات لكل عمليات التعديل التي تتم من لوحة الإدارة." : "Database-backed record of write operations performed through the admin API."}</p></div><button onClick={() => void load()} disabled={busy} className="flex h-10 items-center gap-2 rounded-xl border border-black/10 bg-white px-3 text-xs font-bold"><RefreshCw size={15}/>{ar ? "تحديث" : "Refresh"}</button></div>
    {error && <p role="alert" className="mt-4 rounded-xl bg-white p-3 text-sm text-red-600">{error}</p>}
    <section className="mt-7 overflow-x-auto rounded-3xl border border-black/10 bg-white p-5 sm:p-7"><div className="mb-4 flex items-center gap-2"><History size={18}/><h2 className="font-black">{ar ? "آخر العمليات" : "Recent activity"}</h2><span className="ms-auto text-xs text-black/45">{rows.length}</span></div>
      <table className="w-full min-w-[760px] text-left text-xs"><thead className="border-b border-black/10 text-black/45"><tr><th className="py-3">{ar ? "المستخدم" : "Actor"}</th><th>{ar ? "العملية" : "Operation"}</th><th>{ar ? "العنصر" : "Item"}</th><th>{ar ? "التفاصيل" : "Details"}</th><th>{ar ? "النتيجة" : "Result"}</th><th>{ar ? "التاريخ" : "Date"}</th></tr></thead><tbody>{rows.map(row => <tr key={row.id} className="border-b border-black/5"><td className="py-4 font-semibold">{row.actorEmail}</td><td>{describeOperation(row, ar, resourceNames).action}</td><td className="max-w-[180px] truncate font-semibold">{describeOperation(row, ar, resourceNames).item}</td><td className="max-w-[220px] truncate">{describeOperation(row, ar, resourceNames).detail}</td><td><span className={row.statusCode >= 400 ? "text-red-600" : "text-green-700"}>{describeResult(row.statusCode, ar)}</span></td><td>{new Date(row.createdAt).toLocaleString(ar ? "ar" : "en")}</td></tr>)}</tbody></table>
      {rows.length === 0 && <p className="py-10 text-center text-sm text-black/40">{ar ? "لا توجد عمليات مسجلة بعد." : "No activity recorded yet."}</p>}
    </section>
  </div></main>;
}
