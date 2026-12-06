"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";
import { countryWorkRights } from "@/lib/countryWorkRights";

export default function ComparePage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const choices = useMemo(() => {
    const term = query.trim().toLowerCase();
    return shortlistAssessment.filter((item) => !selected.includes(item.id) && (!term || [item.university, item.country, item.degrees].join(" ").toLowerCase().includes(term))).slice(0, 12);
  }, [query, selected]);
  const compared = selected.map((id) => shortlistAssessment.find((item) => item.id === id)).filter((item): item is (typeof shortlistAssessment)[number] => item !== undefined);
  const add = (id: string) => { if (selected.length < 4 && !selected.includes(id)) setSelected((current) => [...current, id]); setQuery(""); };
  const remove = (id: string) => setSelected((current) => current.filter((item) => item !== id));

  const fields = [
    ["Degree options", (item: typeof shortlistAssessment[number]) => item.degrees],
    ["Fit at 36–38", (item: typeof shortlistAssessment[number]) => item.fit],
    ["Published IB and prerequisites", (item: typeof shortlistAssessment[number]) => item.ib],
    ["Extra tests / selection", (item: typeof shortlistAssessment[number]) => item.test],
    ["Teaching and course fit", (item: typeof shortlistAssessment[number]) => item.teaching],
    ["Tuition and total-cost confidence", (item: typeof shortlistAssessment[number]) => item.cost],
    ["Scholarships", (item: typeof shortlistAssessment[number]) => item.aid],
    ["Career outcomes and ROI", (item: typeof shortlistAssessment[number]) => item.outcomes],
    ["Post-study work rule", (item: typeof shortlistAssessment[number]) => countryWorkRights.find((policy) => policy.country === item.country)?.summary || "Not assessed"],
    ["Post-study work caveat", (item: typeof shortlistAssessment[number]) => countryWorkRights.find((policy) => policy.country === item.country)?.caveat || "Not assessed"],
  ] as const;

  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen">
    <header className="border-b border-slate-200 bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Decision workspace · 36+ IB target</p><h1 className="mt-1 text-2xl font-semibold text-slate-900">Compare universities</h1><p className="mt-1 max-w-3xl text-sm text-slate-500">Compare up to four choices on the priorities used for this shortlist. Costs and admission fit include explicit caveats where a clean comparison is not yet possible.</p></header>
    <div className="space-y-6 p-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"><div><h2 className="font-semibold text-slate-900">Add universities</h2><p className="text-sm text-slate-500">{selected.length}/4 selected</p></div><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by university, country or degree..." className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500 md:w-80" /></div>{query && choices.length > 0 && <div className="mt-3 grid gap-2 md:grid-cols-2">{choices.map((item) => <button key={item.id} onClick={() => add(item.id)} disabled={selected.length >= 4} className="rounded-xl border border-slate-200 p-3 text-left hover:border-blue-300 hover:bg-blue-50 disabled:opacity-50"><div className="font-medium text-slate-900">{item.university}</div><div className="text-xs text-slate-500">{item.country} · {item.degrees}</div></button>)}</div>}</section>
      {compared.length ? <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="overflow-x-auto"><table className="w-full min-w-[1100px] border-collapse text-sm"><thead><tr className="border-b border-slate-200 bg-slate-50"><th className="sticky left-0 z-10 w-52 bg-slate-50 px-4 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Priority</th>{compared.map((item) => <th key={item.id} className="min-w-[260px] px-4 py-4 text-left align-top"><div className="flex items-start justify-between gap-2"><div><Link href={"/universities/" + item.id} className="font-semibold text-slate-900 hover:text-blue-600">{item.university}</Link><div className="mt-1 text-xs text-slate-500">{item.country}</div></div><button onClick={() => remove(item.id)} className="text-xs text-slate-400 hover:text-red-600">Remove</button></div></th>)}</tr></thead><tbody>{fields.map(([label, value]) => <tr key={label} className="border-b border-slate-100 last:border-0"><th className="sticky left-0 z-10 bg-white px-4 py-4 text-left align-top font-medium text-slate-600">{label}</th>{compared.map((item) => <td key={item.id + label} className="px-4 py-4 align-top leading-6 text-slate-700">{value(item)}</td>)}</tr>)}</tbody><tfoot><tr className="border-t bg-slate-50"><th className="sticky left-0 bg-slate-50 px-4 py-4 text-left text-xs text-slate-500">Official links</th>{compared.map((item) => <td key={item.id} className="px-4 py-4"><div className="space-y-2">{item.sources.map((source) => <a key={source} href={source} target="_blank" rel="noreferrer" className="block break-all text-xs font-medium text-blue-700 hover:underline">Open source</a>)}{countryWorkRights.find((policy) => policy.country === item.country) && <a href={countryWorkRights.find((policy) => policy.country === item.country)?.source} target="_blank" rel="noreferrer" className="block text-xs font-medium text-blue-700 hover:underline">Work-rule source</a>}</div></td>)}</tr></tfoot></table></div></section> : <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center"><h2 className="font-semibold text-slate-900">Start a comparison</h2><p className="mt-1 text-sm text-slate-500">Search above and add up to four universities.</p></section>}
    </div>
  </main></div>;
}