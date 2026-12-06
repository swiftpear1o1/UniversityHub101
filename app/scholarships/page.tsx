"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";

const KEY = "universityhub-scholarship-tracking";
const statuses = ["Not started", "Researching", "Eligible", "Applied", "Awarded", "Not eligible"];
function load(): Record<string, string> { if (typeof window === "undefined") return {}; try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } }

export default function ScholarshipsPage() {
  const [tracking, setTracking] = useState<Record<string, string>>(load);
  const [country, setCountry] = useState("All countries");
  const [search, setSearch] = useState("");
  const countries = ["All countries", ...Array.from(new Set(shortlistAssessment.map((item) => item.country))).sort()];
  const rows = useMemo(() => shortlistAssessment.filter((item) => (!search || [item.university, item.country, item.aid].join(" ").toLowerCase().includes(search.toLowerCase())) && (country === "All countries" || item.country === country)), [search, country]);
  const update = (id: string, value: string) => { const next = { ...tracking, [id]: value }; setTracking(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const counts = statuses.map((status) => [status, rows.filter((item) => (tracking[item.id] || "Not started") === status).length] as const);
  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen">
    <header className="border-b bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Funding and affordability</p><h1 className="mt-1 text-2xl font-semibold">Scholarship research</h1><p className="mt-1 max-w-3xl text-sm text-slate-500">Scholarship notes come from the reassessment. Treat awards as competitive unless the official conditions say otherwise, and keep the base cost until you have an award.</p></header>
    <div className="space-y-5 p-8"><div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">{[["Opportunities assessed", rows.length], ...counts].map(([label, value]) => <div key={String(label)} className="rounded-2xl border bg-white p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div>)}</div>
      <section className="rounded-2xl border bg-white p-4"><div className="grid gap-3 md:grid-cols-[1fr_180px]"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search university, country or scholarship..." className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none" /><select value={country} onChange={(event) => setCountry(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">{countries.map((item) => <option key={item}>{item}</option>)}</select></div></section>
      <section className="grid gap-5 md:grid-cols-2">{rows.map((item) => <article key={item.id} className="rounded-2xl border bg-white p-6 shadow-sm"><div className="flex items-start justify-between gap-4"><div><Link href={"/universities/" + item.id} className="font-semibold text-blue-700 hover:underline">{item.university}</Link><p className="mt-1 text-xs text-slate-500">{item.country} · {item.degrees}</p></div><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">Research note</span></div><p className="mt-5 whitespace-pre-wrap text-sm leading-6 text-slate-600">{item.aid}</p><div className="mt-3 space-y-1">{item.sources.map((source) => <a key={source} href={source} target="_blank" rel="noreferrer" className="block break-all text-xs font-medium text-blue-700 hover:underline">Open official source</a>)}</div><div className="mt-5 flex items-center justify-between gap-3 border-t pt-4"><label className="text-xs font-medium text-slate-500">My status</label><select value={tracking[item.id] || "Not started"} onChange={(event) => update(item.id, event.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs">{statuses.map((status) => <option key={status}>{status}</option>)}</select></div></article>)}</section>
    </div>
  </main></div>;
}