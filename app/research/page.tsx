"use client";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";
import { countryWorkRights } from "@/lib/countryWorkRights";

const sections = [
  ["36–38 fit", "fit"],
  ["Published IB and prerequisites", "ib"],
  ["Extra tests and selection", "test"],
  ["Teaching and course fit", "teaching"],
  ["Cost and ROI", "cost"],
  ["Scholarships", "aid"],
  ["Bachelor's career outcomes", "outcomes"],
] as const;

export default function ResearchPage() {
  const countries = Array.from(new Set(shortlistAssessment.map((item) => item.country))).sort();
  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen">
    <header className="border-b border-slate-200 bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Official-source research</p><h1 className="mt-1 text-2xl font-semibold">Shortlist reassessment</h1><p className="mt-1 max-w-4xl text-sm leading-6 text-slate-600">The 22 original universities were reassessed against the updated profile, and Ireland was evaluated alongside them. Scores around 36–38 are treated as a planning range, not an admission guarantee. Each record separates published facts from estimates and includes source links.</p></header>
    <div className="space-y-7 p-8">
      <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5"><h2 className="font-semibold text-slate-900">Current criteria</h2><p className="mt-2 text-sm leading-6 text-slate-700">IB target 36+; assess realistic fit at 36–38. Degree interests: Engineering (discipline still open), BSc Physics and Data Science. Compare full cost and ROI, work options after a bachelor's, IB-based application fit, extra tests, teaching and language, scholarships, admission selectivity and career paths.</p></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex items-center justify-between gap-3"><div><h2 className="font-semibold">Post-study work rules</h2><p className="mt-1 text-sm text-slate-500">Country-level policy snapshot checked 7 December 2026. These rules may change before graduation.</p></div><span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-800">Recheck near graduation</span></div><div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{countries.map((country) => { const policy = countryWorkRights.find((entry) => entry.country === country); return policy ? <article key={country} className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">{country}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{policy.summary}</p><p className="mt-2 text-xs leading-5 text-slate-500">{policy.caveat}</p><div className="mt-3 flex flex-wrap gap-3"><a href={policy.source} target="_blank" rel="noreferrer" className="text-xs font-medium text-blue-700 hover:underline">Official immigration source</a>{policy.extraSource && <a href={policy.extraSource} target="_blank" rel="noreferrer" className="text-xs font-medium text-blue-700 hover:underline">More official details</a>}</div></article> : null; })}</div></section>
      <section className="space-y-4">{shortlistAssessment.map((item) => <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div><Link href={"/universities/" + item.id} className="text-lg font-semibold text-slate-900 hover:text-blue-700">{item.university}</Link><p className="mt-1 text-sm text-slate-500">{item.country} · {item.degrees}</p></div><span className="max-w-md rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">{item.fit}</span></div><div className="mt-5 grid gap-4 md:grid-cols-2">{sections.map(([label, key]) => <div key={key} className="rounded-xl border border-slate-100 bg-slate-50 p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item[key]}</p></div>)}</div><div className="mt-4 border-t pt-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Official sources</p><div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">{item.sources.map((source) => <a key={source} href={source} target="_blank" rel="noreferrer" className="break-all text-xs font-medium text-blue-700 hover:underline">{source}</a>)}</div></div></article>)}</section>
    </div>
  </main></div>;
}