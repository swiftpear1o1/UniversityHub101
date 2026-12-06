"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Heart, MapPin, Pencil, Save, X, ClipboardPlus, CheckCircle2 } from "lucide-react";
import type { University } from "@/lib/universities";
import { shortlistAssessment } from "@/lib/shortlistAssessment";
import { countryWorkRights } from "@/lib/countryWorkRights";

const STORAGE_KEY = "universityhub-university-edits";
const APPLICATION_KEY = "universityhub-applications";
const FAV_KEY = "universityhub-favourites";
const editableFields: (keyof University)[] = ["status","deadline","notes"];

type Application = { id:string; universityId:string; status:string; offer:string; scholarship:string; visa:string; accommodation:string; finalDecision:string; notes:string };
const blankApplication=(id:string):Application=>({id,universityId:id,status:"Shortlisted",offer:"Not started",scholarship:"Not started",visa:"Not started",accommodation:"Not started",finalDecision:"Not decided",notes:""});

export function UniversityProfileClient({ initial }: { initial: University }) {
 const [university,setUniversity]=useState(initial),[draft,setDraft]=useState(initial),[editing,setEditing]=useState(false),[saved,setSaved]=useState(false),[tracked,setTracked]=useState(false),[favourite,setFavourite]=useState(false);
 const assessment=shortlistAssessment.find(item=>item.id===initial.id);
 const workPolicy=countryWorkRights.find(item=>item.country===initial.country);
 useEffect(()=>{try{const raw=localStorage.getItem(STORAGE_KEY);if(raw){const edits=JSON.parse(raw);if(edits[initial.id]){const merged={...initial,...edits[initial.id]};setUniversity(merged);setDraft(merged)}}const apps:Application[]=JSON.parse(localStorage.getItem(APPLICATION_KEY)||"[]");setTracked(apps.some(a=>a.universityId===initial.id));const favs:string[]=JSON.parse(localStorage.getItem(FAV_KEY)||"[]");setFavourite(favs.includes(initial.id));}catch{}},[initial]);
 const addToTracker=()=>{try{const apps:Application[]=JSON.parse(localStorage.getItem(APPLICATION_KEY)||"[]");if(!apps.some(a=>a.universityId===university.id))localStorage.setItem(APPLICATION_KEY,JSON.stringify([...apps,blankApplication(university.id)]));setTracked(true);}catch{}};
 const toggleFavourite=()=>{try{const favs:string[]=JSON.parse(localStorage.getItem(FAV_KEY)||"[]");const next=favs.includes(university.id)?favs.filter(x=>x!==university.id):[...favs,university.id];localStorage.setItem(FAV_KEY,JSON.stringify(next));setFavourite(next.includes(university.id));}catch{}};
 const save=()=>{const edits=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");const patch:Partial<University>={};editableFields.forEach(k=>patch[k]=draft[k]);edits[initial.id]=patch;localStorage.setItem(STORAGE_KEY,JSON.stringify(edits));setUniversity({...university,...patch});setEditing(false);setSaved(true);setTimeout(()=>setSaved(false),2500)};
 const input=(key:keyof University,label:string,multi=false)=>editing?<label className="block py-2"><span className="mb-1 block text-xs font-medium text-slate-500">{label}</span>{multi?<textarea value={String(draft[key]??"")} onChange={e=>setDraft({...draft,[key]:e.target.value})} rows={3} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-blue-400"/>:<input value={String(draft[key]??"")} onChange={e=>setDraft({...draft,[key]:e.target.value})} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-blue-400"/>}</label>:null;
 return <div className="min-h-screen bg-slate-50"><header className="border-b border-slate-200 bg-white px-8 py-5"><Link href="/universities" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500"><ArrowLeft size={16}/> Back to universities</Link></header><main className="mx-auto max-w-7xl space-y-6 p-8">
 <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"><div className="flex flex-col justify-between gap-5 md:flex-row"><div><div className="flex items-center gap-2 text-sm text-slate-500"><MapPin size={15}/>{university.country}</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">{university.name}</h1><p className="mt-2 text-slate-500">{university.degree} · {university.major}</p></div><div className="flex flex-wrap items-start gap-2"><span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700">{assessment?.fit||"Assessment pending"}</span><button onClick={toggleFavourite} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium ${favourite?"border-amber-200 bg-amber-50 text-amber-700":"border-slate-200 text-slate-600"}`}><Heart size={15} fill={favourite?"currentColor":"none"}/>{favourite?"Shortlisted":"Shortlist"}</button>{tracked?<Link href="/tracker" className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700"><CheckCircle2 size={15}/>In applications</Link>:<button onClick={addToTracker} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white"><ClipboardPlus size={15}/>Add to applications</button>}{editing?<><button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white"><Save size={15}/>Save</button><button onClick={()=>{setDraft(university);setEditing(false)}} className="rounded-xl border border-slate-200 p-2"><X size={17}/></button></>:<button onClick={()=>setEditing(true)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium"><Pencil size={15}/>Edit record</button>}</div></div>{saved&&<p className="mt-4 text-sm font-medium text-emerald-600">Saved locally in this browser.</p>}</section>
 <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{[
 ["Fit at 36–38",assessment?.fit||"Assessment pending"],
 ["Degree interests",assessment?.degrees||"Not assessed"],
 ["IB and subject requirements",assessment?.ib||"Not assessed"],
 ["Extra tests / selection",assessment?.test||"Not assessed"]
 ].map(([label,value])=><div key={label} className="rounded-2xl border border-slate-200 bg-white p-5"><GraduationCap size={18} className="text-blue-600"/><p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p><p className="mt-1 text-sm font-semibold leading-6">{value}</p></div>)}</section>
 {editing?<div className="grid gap-6 lg:grid-cols-2"><EditorSection title="Your application plan">{input("status","Application status")}{input("deadline","Personal deadline")}{input("notes","Your notes",true)}</EditorSection></div>:<>
  <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
   <h2 className="text-lg font-semibold">How this fits your priorities</h2>
   <p className="mt-1 text-sm text-slate-500">The notes distinguish published course requirements from assessment and estimates.</p>
   <div className="mt-5 grid gap-4 md:grid-cols-2">{[
    ["Teaching and course fit",assessment?.teaching||"Not assessed"],
    ["Cost and total-cost confidence",assessment?.cost||"Not assessed"],
    ["Scholarships",assessment?.aid||"Not assessed"],
    ["Bachelor's career outcomes and ROI",assessment?.outcomes||"Not assessed"]
   ].map(([label,value])=><div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">{value}</p></div>)}</div>
   <div className="mt-5 border-t pt-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Official course and admissions sources</p><div className="mt-2 flex flex-wrap gap-3">{assessment?.sources.map(source=><a key={source} href={source} target="_blank" rel="noreferrer" className="break-all text-xs font-medium text-blue-700 hover:underline">Open source</a>)}</div></div>
  </section>
  {workPolicy&&<section className="rounded-2xl border border-blue-100 bg-blue-50 p-6"><h2 className="font-semibold">Work after a bachelor's · {workPolicy.country}</h2><p className="mt-2 text-sm leading-6 text-slate-700">{workPolicy.summary}</p><p className="mt-2 text-xs leading-5 text-slate-500">{workPolicy.caveat}</p><a href={workPolicy.source} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs font-medium text-blue-700 hover:underline">Official immigration source</a></section>}
  <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="font-semibold">Your application notes</h2><div className="mt-4 grid gap-4 sm:grid-cols-3"><p className="text-sm"><span className="block text-xs text-slate-400">Status</span><span className="font-medium">{university.status||"Not started"}</span></p><p className="text-sm"><span className="block text-xs text-slate-400">Your deadline</span><span className="font-medium">{university.deadline && !university.deadline.startsWith("Confirm the live") ? university.deadline : "Not recorded"}</span></p><p className="whitespace-pre-wrap text-sm sm:col-span-3"><span className="block text-xs text-slate-400">Notes</span><span className="font-medium">{university.notes||"Add your own notes with Edit record."}</span></p></div></section>
 </>}}
 </main></div>;
}
function EditorSection({title,children}:{title:string;children:React.ReactNode}){return <section className="rounded-2xl border border-blue-100 bg-white p-6"><h2 className="font-semibold">{title}</h2><div className="mt-3">{children}</div></section>}
function Info({title,icon,rows}:{title:string;icon:React.ReactNode;rows:[string,string][]}){return <section className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex items-center gap-2 font-semibold">{icon}{title}</div><div className="mt-5 divide-y divide-slate-100">{rows.map(([label,value])=><div key={label} className="flex items-start justify-between gap-6 py-3 text-sm"><span className="text-slate-500">{label}</span><span className="max-w-[65%] whitespace-pre-wrap text-right font-medium text-slate-900">{value||"—"}</span></div>)}</div></section>}
