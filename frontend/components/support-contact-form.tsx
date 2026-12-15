"use client";
import { useState } from "react";
import Link from "next/link";
import { customerRequest, getCustomerToken } from "../lib/customer-session";
import type { FormEvent } from "react";
import { useLanguage } from "./language-provider";
import { CheckCircle2, Loader2, Send } from "lucide-react";
const API=(process.env.NEXT_PUBLIC_API_BASE_URL||"").replace(/\/$/,"");
export function SupportContactForm(){
 const{language}=useLanguage();const ar=language==="ar";
 const [form,setForm]=useState({name:"",email:"",phone:"",orderNumber:"",subject:"",message:""});
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [sent,setSent]=useState(false);
 const update=(key:keyof typeof form,value:string)=>setForm(old=>({...old,[key]:value}));
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");setSent(false);
  try{
   if(getCustomerToken()){
    await customerRequest("/api/v1/account/support/messages",{method:"POST",body:JSON.stringify({phone:form.phone,orderNumber:form.orderNumber,subject:form.subject,message:form.message})});
   }else{
    const response=await fetch(API+"/api/v1/support/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    if(!response.ok){const body=await response.json().catch(()=>({}));throw new Error(body.message||"Unable to send your message.");}
   }
   setSent(true);setForm({name:"",email:"",phone:"",orderNumber:"",subject:"",message:""});
  }catch(err){setError(err instanceof Error?err.message:(ar?"تعذر إرسال الرسالة.":"Unable to send message."));}finally{setBusy(false);}
 }
 const field="mt-2 h-12 w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none transition focus:border-[#c5a46d]";
 return <form onSubmit={submit} className="mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
  <div className="grid gap-5 sm:grid-cols-2">
   <label className="text-xs font-bold">{ar?"الاسم الكامل":"Full name"}<input required minLength={2} maxLength={180} value={form.name} onChange={e=>update("name",e.target.value)} className={field}/></label>
   <label className="text-xs font-bold">{ar?"البريد الإلكتروني":"Email address"}<input required type="email" maxLength={254} value={form.email} onChange={e=>update("email",e.target.value)} className={field}/></label>
   <label className="text-xs font-bold">{ar?"رقم الجوال (اختياري)":"Mobile (optional)"}<input type="tel" maxLength={40} value={form.phone} onChange={e=>update("phone",e.target.value)} className={field}/></label>
   <label className="text-xs font-bold">{ar?"رقم الطلب (اختياري)":"Order number (optional)"}<input maxLength={40} value={form.orderNumber} onChange={e=>update("orderNumber",e.target.value)} className={field}/></label>
  </div>
  <label className="mt-5 block text-xs font-bold">{ar?"موضوع الرسالة":"Subject"}<input required minLength={3} maxLength={160} value={form.subject} onChange={e=>update("subject",e.target.value)} className={field}/></label>
  <label className="mt-5 block text-xs font-bold">{ar?"تفاصيل الرسالة":"Message"}<textarea required minLength={10} maxLength={5000} rows={6} value={form.message} onChange={e=>update("message",e.target.value)} className="mt-2 w-full rounded-xl border border-black/10 bg-white p-4 text-sm leading-7 outline-none focus:border-[#c5a46d]"/></label>
  <p className="mt-3 text-[11px] leading-6 text-black/45">{ar?"بإرسال الرسالة، سيتم استخدام بياناتك للرد على طلب الدعم ومعالجته وفق سياسة الخصوصية.":"By sending this message, your details will be used to handle your support request under our Privacy Policy."}</p>
  {error&&<p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
  {sent&&<p role="status" className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-700"><CheckCircle2 size={17}/>{ar?"تم استلام رسالتك بنجاح.":"Your message has been received."}{getCustomerToken()&&<> <Link className="underline" href="/account/support">{ar?"عرض طلبات الدعم":"View support requests"}</Link></>}</p>}
  <button disabled={busy} className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-[#17130f] px-7 text-xs font-bold text-[#c5a46d] disabled:opacity-50">{busy?<Loader2 size={16} className="animate-spin"/>:<Send size={16} />}{ar?"إرسال إلى فريق الدعم":"Send to support"}</button>
 </form>;
}
