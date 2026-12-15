"use client";

import { adminFetch, getAdminSession } from "../../../lib/admin-session";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useLanguage } from "../../../components/language-provider";
import { Bell, Send, RefreshCw } from "lucide-react";

const API = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");
type Notice = { id: string; customerEmail?: string | null; title: string; titleAr?: string | null; message: string; messageAr?: string | null; type: string; isRead: boolean; createdAt: string };

export default function AdminNotificationsPage() {
  const { language } = useLanguage(); const ar = language === "ar";
  const [rows, setRows] = useState<Notice[]>([]);
  const [title, setTitle] = useState(""); const [titleAr, setTitleAr] = useState("");
  const [message, setMessage] = useState(""); const [messageAr, setMessageAr] = useState("");
  const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  async function load() {
    const token = getAdminSession();
    if (!token) return;
    setBusy(true); setError("");
    try {
      const response = await adminFetch(`${API}/api/v1/admin/notifications?take=200`, { headers: { "X-Admin-Key": token }, cache: "no-store" });
      if (!response.ok) throw new Error(ar ? "تعذر تحميل الإشعارات." : "Unable to load notifications.");
      setRows(await response.json());
    } catch (e) { setError(e instanceof Error ? e.message : "Request failed"); }
    finally { setBusy(false); }
  }
  useEffect(() => { void load(); }, []);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = getAdminSession();
    if (!token) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await adminFetch(`${API}/api/v1/admin/notifications/broadcast`, {
        method: "POST", headers: { "Content-Type": "application/json", "X-Admin-Key": token },
        body: JSON.stringify({ title, titleAr: titleAr || null, message, messageAr: messageAr || null, type: "Announcement" })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || (ar ? "تعذر إرسال الإشعار." : "Unable to send notification."));
      setNotice(ar ? `تم إرسال الإشعار إلى ${data.sent} عميل.` : `Notification sent to ${data.sent} customers.`);
      setTitle(""); setTitleAr(""); setMessage(""); setMessageAr(""); setBroadcastOpen(false); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Send failed"); }
    finally { setBusy(false); }
  }
  return <main className="min-h-screen bg-[#f1ece3] px-5 py-8 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-black uppercase tracking-[.2em] text-[#9b7843]">VELORA / NOTIFICATIONS</p><h1 className="mt-3 text-3xl font-black">{ar ? "مركز الإشعارات" : "Notification center"}</h1><button onClick={() => setBroadcastOpen(true)} className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-[#101010] px-5 text-xs font-bold text-white">{ar ? "إشعار جديد" : "New notification"}</button><p className="mt-2 text-sm text-black/50">{ar ? "إرسال إشعارات محفوظة في قاعدة البيانات إلى حسابات العملاء." : "Send notifications persisted in PostgreSQL to customer accounts."}</p></div><button onClick={() => void load()} className="flex h-10 items-center gap-2 rounded-xl border border-black/10 bg-white px-3 text-xs font-bold"><RefreshCw size={15}/>{ar ? "تحديث" : "Refresh"}</button></div>
      {broadcastOpen && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4" onClick={() => setBroadcastOpen(false)}><form onClick={e => e.stopPropagation()} onSubmit={send} className="max-h-[90vh] w-full max-w-3xl overflow-y-auto grid gap-4 rounded-3xl border border-black/10 bg-white p-5 sm:grid-cols-2 sm:p-7">
        <div className="sm:col-span-2 flex items-center justify-between"><h2 className="text-lg font-black">{ar ? "إرسال إشعار لجميع العملاء" : "Broadcast to all customers"}</h2><button type="button" onClick={() => setBroadcastOpen(false)} aria-label={ar ? "إغلاق" : "Close"} className="rounded-lg px-3 py-1 text-2xl leading-none text-black/50 hover:bg-black/5">×</button></div>
        <label className="text-xs font-bold">{ar ? "العنوان بالإنجليزية" : "Title (English)"}<input required maxLength={200} value={title} onChange={e => setTitle(e.target.value)} className="mt-2 h-11 w-full rounded-xl border border-black/10 px-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold">{ar ? "العنوان بالعربية" : "Title (Arabic)"}<input maxLength={200} value={titleAr} onChange={e => setTitleAr(e.target.value)} className="mt-2 h-11 w-full rounded-xl border border-black/10 px-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold">{ar ? "الرسالة بالإنجليزية" : "Message (English)"}<textarea required maxLength={2000} rows={4} value={message} onChange={e => setMessage(e.target.value)} className="mt-2 w-full rounded-xl border border-black/10 p-3 text-sm font-normal"/></label>
        <label className="text-xs font-bold">{ar ? "الرسالة بالعربية" : "Message (Arabic)"}<textarea maxLength={2000} rows={4} value={messageAr} onChange={e => setMessageAr(e.target.value)} className="mt-2 w-full rounded-xl border border-black/10 p-3 text-sm font-normal"/></label>
        <button disabled={busy || !title.trim() || !message.trim()} className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#101010] text-xs font-black text-white disabled:opacity-40 sm:col-span-2"><Send size={15}/>{ar ? "إرسال وحفظ الإشعار" : "Send and save notification"}</button>
      </form></div>}
      {notice && <p role="status" className="mt-4 rounded-xl bg-[#c5a46d]/30 p-3 text-sm font-bold">{notice}</p>}
      {error && <p role="alert" className="mt-4 rounded-xl bg-white p-3 text-sm text-red-600">{error}</p>}
      <section className="mt-7 rounded-3xl border border-black/10 bg-white p-5 sm:p-7"><div className="flex items-center gap-2"><Bell size={18}/><h2 className="font-black">{ar ? "سجل الإشعارات" : "Notification history"}</h2><span className="ms-auto text-xs text-black/45">{rows.length}</span></div>
        <div className="mt-4 divide-y divide-black/5">{rows.map(row => <article key={row.id} className="py-4"><div className="flex flex-wrap items-center gap-2"><b className="text-sm">{ar ? row.titleAr || row.title : row.title}</b><span className="rounded-full bg-[#c5a46d]/30 px-2 py-1 text-[10px] font-bold">{row.type}</span><span className="ms-auto text-[10px] text-black/40">{new Date(row.createdAt).toLocaleString(ar ? "ar" : "en")}</span></div><p className="mt-2 text-sm leading-6 text-black/60">{ar ? row.messageAr || row.message : row.message}</p><p className="mt-1 text-[10px] text-black/35">{row.customerEmail || (ar ? "إشعار عام" : "General notification")} · {row.isRead ? (ar ? "مقروء" : "Read") : (ar ? "غير مقروء" : "Unread")}</p></article>)}
        {rows.length === 0 && <p className="py-10 text-center text-sm text-black/40">{ar ? "لا توجد إشعارات محفوظة بعد." : "No notifications saved yet."}</p>}</div>
      </section>
    </div>
  </main>;
}
