"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Star, ArrowUpRight, X, Plus, Check } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { universities } from "@/lib/universities";
import { shortlistAssessment } from "@/lib/shortlistAssessment";

const FAV_KEY = "universityhub-favourites";
const APP_KEY = "universityhub-applications";
type Application = { id: string; universityId: string; status: string; offer: string; scholarship: string; visa: string; accommodation: string; finalDecision: string; notes: string };
function readApplications(): Application[] {
  if (typeof window === "undefined") return [];
  try { const value = JSON.parse(localStorage.getItem(APP_KEY) || "[]"); return Array.isArray(value) ? value : []; } catch { return []; }
}
const universityById = new Map(universities.map((item) => [item.id, item]));

export default function UniversitiesPage() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All countries");
  const [degree, setDegree] = useState("All interests");
  const [sort, setSort] = useState("University");
  const [favouritesOnly, setFavouritesOnly] = useState(false);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [apps, setApps] = useState<Application[]>([]);
  const countries = ["All countries", ...Array.from(new Set(shortlistAssessment.map((item) => item.country))).sort()];
  const interests = ["All interests", "Engineering", "BSc Physics", "Data Science"];

  useEffect(() => {
    try { setFavourites(JSON.parse(localStorage.getItem(FAV_KEY) || "[]")); setApps(readApplications()); } catch {}
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = shortlistAssessment.filter((item) => {
      const university = universityById.get(item.id);
      const text = [item.university, item.country, item.degrees, item.fit, item.ib, item.test, item.teaching, item.cost, item.aid].join(" ").toLowerCase();
      const matchesDegree = degree === "All interests" || (degree === "Engineering" ? /engineering/i.test(item.degrees) : degree === "BSc Physics" ? /physics/i.test(item.degrees) : /data science/i.test(item.degrees));
      return (!q || text.includes(q)) && (country === "All countries" || item.country === country) && matchesDegree && (!favouritesOnly || favourites.includes(item.id)) && Boolean(university);
    });
    return [...rows].sort((a, b) => sort === "University" ? a.university.localeCompare(b.university) : a.country.localeCompare(b.country));
  }, [query, country, degree, sort, favouritesOnly, favourites]);

  const toggleFavourite = (id: string) => setFavourites((current) => {
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    localStorage.setItem(FAV_KEY, JSON.stringify(next));
    return next;
  });
  const addApplication = (id: string) => {
    if (apps.some((item) => item.universityId === id)) return;
    const next = [...apps, { id: "app-" + id, universityId: id, status: "Shortlisted", offer: "Not started", scholarship: "Not started", visa: "Not started", accommodation: "Not started", finalDecision: "Not decided", notes: "" }];
    setApps(next);
    localStorage.setItem(APP_KEY, JSON.stringify(next));
  };
  const clear = () => { setQuery(""); setCountry("All countries"); setDegree("All interests"); setSort("University"); setFavouritesOnly(false); };

  return (
    <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen">
      <header className="border-b border-slate-200 bg-white px-8 py-6"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-medium text-blue-600">36+ IB shortlist · six countries</p><h1 className="mt-1 text-2xl font-semibold tracking-tight">Universities and degree paths</h1><p className="mt-1 max-w-3xl text-sm text-slate-500">Compare fit around 36–38, subject prerequisites, extra tests, cost, funding and outcomes. The fit label is an assessment, not an admission probability.</p></div><div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">{filtered.length} of {shortlistAssessment.length} assessed</div></div></header>
      <div className="space-y-5 p-8">
        <section className="grid gap-3 md:grid-cols-3"><Metric label="Assessed" value={shortlistAssessment.length} /><Metric label="Countries" value={countries.length - 1} /><Metric label="Degree interests" value={interests.length - 1} /></section>
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[1fr_190px_180px_150px]">
            <label className="relative block"><Search size={17} className="absolute left-3 top-3 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search university, country, degree, IB fit, tests or costs..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></label>
            <select value={country} onChange={(event) => setCountry(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">{countries.map((item) => <option key={item}>{item}</option>)}</select>
            <select value={degree} onChange={(event) => setDegree(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm">{interests.map((item) => <option key={item}>{item}</option>)}</select>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"><option>University</option><option>Country</option></select>
          </div>
          <div className="mt-3 flex flex-wrap gap-2"><button onClick={() => setFavouritesOnly((value) => !value)} className={"inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium " + (favouritesOnly ? "border-amber-200 bg-amber-50 text-amber-700" : "border-slate-200 text-slate-600")}><Star size={14} fill={favouritesOnly ? "currentColor" : "none"} /> Favourites only</button><button onClick={clear} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600"><X size={14} /> Clear filters</button><span className="ml-auto text-xs text-slate-400">Filters are saved only in this browser.</span></div>
        </section>
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="w-full min-w-[1250px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">University</th><th className="px-4 py-3">Country</th><th className="px-4 py-3">Degree options</th><th className="px-4 py-3">Fit at 36–38</th><th className="px-4 py-3">IB / subject detail</th><th className="px-4 py-3">Cost note</th><th className="px-4 py-3">Scholarship note</th><th className="px-4 py-3">Application</th><th className="px-4 py-3" /></tr></thead>
          <tbody className="divide-y divide-slate-100">{filtered.map((item) => { const tracked = apps.some((app) => app.universityId === item.id); return <tr key={item.id} className="align-top transition hover:bg-slate-50">
            <td className="px-5 py-4"><div className="flex items-center gap-3"><button onClick={() => toggleFavourite(item.id)} aria-label="Favourite" className={favourites.includes(item.id) ? "text-amber-500" : "text-slate-300 hover:text-amber-400"}><Star size={17} fill={favourites.includes(item.id) ? "currentColor" : "none"} /></button><Link href={"/universities/" + item.id} className="font-semibold text-slate-900 hover:text-blue-600">{item.university}</Link></div></td>
            <td className="px-4 py-4 text-slate-600">{item.country}</td><td className="max-w-[230px] px-4 py-4 text-slate-600">{item.degrees}</td><td className="max-w-[260px] px-4 py-4 font-medium text-slate-700">{item.fit}</td><td className="max-w-[340px] px-4 py-4 text-slate-600">{item.ib}</td><td className="max-w-[280px] px-4 py-4 text-slate-600">{item.cost}</td><td className="max-w-[260px] px-4 py-4 text-slate-600">{item.aid}</td>
            <td className="px-4 py-4">{tracked ? <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700"><Check size={14} /> Tracked</span> : <button onClick={() => addApplication(item.id)} className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700"><Plus size={13} /> Add</button>}</td>
            <td className="px-4 py-4"><Link href={"/universities/" + item.id} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50">Details <ArrowUpRight size={13} /></Link></td>
          </tr>; })}{!filtered.length && <tr><td colSpan={9} className="px-6 py-16 text-center text-sm text-slate-500">No universities match these filters.</td></tr>}</tbody>
        </table></div></section>
      </div>
    </main></div>
  );
}
function Metric({ label, value }: { label: string; value: number }) { return <div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 text-2xl font-semibold">{value}</p></div>; }