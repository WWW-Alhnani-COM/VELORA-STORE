"use client";
import {createContext,useContext,useEffect,useMemo,useState} from "react";
type Language="en"|"ar";type LanguageContextValue={language:Language;setLanguage:(language:Language)=>void;toggleLanguage:()=>void};
const LanguageContext=createContext<LanguageContextValue|null>(null);const LANGUAGE_KEY="velora-language";
export function LanguageProvider({children}:{children:React.ReactNode}){
 const[language,setLanguageState]=useState<Language>("ar");
 useEffect(()=>{
  const urlLanguage=new URLSearchParams(window.location.search).get("lang");
  const saved=window.localStorage.getItem(LANGUAGE_KEY)||window.localStorage.getItem("sport-store-language");
  const initial:Language=urlLanguage==="ar"||urlLanguage==="en"?urlLanguage:saved==="ar"||saved==="en"?saved:"ar";
  if(urlLanguage==="ar"||urlLanguage==="en")window.localStorage.setItem(LANGUAGE_KEY,urlLanguage);
  setLanguageState(initial);document.documentElement.lang=initial;document.documentElement.dir=initial==="ar"?"rtl":"ltr";
 },[]);
 const setLanguage=(next:Language)=>{setLanguageState(next);window.localStorage.setItem(LANGUAGE_KEY,next);document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr"};
 const value=useMemo(()=>({language,setLanguage,toggleLanguage:()=>setLanguage(language==="en"?"ar":"en")}),[language]);
 return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage(){const context=useContext(LanguageContext);if(!context)throw new Error("useLanguage must be used within LanguageProvider");return context}
