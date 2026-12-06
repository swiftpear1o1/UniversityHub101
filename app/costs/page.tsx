"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";
import { countryWorkRights } from "@/lib/countryWorkRights";

export default function CostsPage() {
  const [country, setCountry] = useState("All countries");
  const countries = ["All countries", ...Array.from(new Set(shortlistAssessment.map((item) => item.country))).sort()];
  const rows = useMemo(() => shortlistAssessment.filter((item) => country === "All countries" || item.country === country), [country]);
  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen">
    <header className="border-b border-slate-200 bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Affordability and return on investment</p><h1 className="mt-1 text-2xl font-semibold">Cost and value comparison</h1><p className="mt-1 max-w-3xl text-sm text-slate-500">Use the course-specific cost notes below. Where a verified full annual or degree total is missing, the page says so rather than carrying forward an old estimate. Scholarships are not deducted before an award.</p></header>
    <div className="space-y-5 p-8"><section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-5"><p className="max-w-4xl text-sm leading-6 text-amber-900">A total-cost comparison needs the exact course, entry year, tuition, living costs, insurance, fees and any scholarship. Several universities have not published all 2027/28 figures yet, so do not treat incomplete totals as a ranking.</p><select value={country} onChange={(event) => setCountry(event.target.value)} className="rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm">{countries.map((item) => <option key={item}>{item}</option>)}</select></section>
      <section className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"><table className="w-full min-w-[1050px] text-left text-sm"><thead className="border-b bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">University</th><th className="px-3 py-3">Country</th><th className="px-3 py-3">Cost notes and confidence</th><th className="px-3 py-3">Scholarships</th><th className="px-3 py-3">Work-after-study rule</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map((item) => { const policy = countryWorkRights.find((entry) => entry.country === item.country); return <tr key={item.id} className="align-top"><td className="px-5 py-4 font-semibold"><Link href={"/universities/" + item.id} className="text-blue-700 hover:underline">{item.university}</Link><div className="mt-1 text-xs font-normal text-slate-500">{item.fit}</div></td><td className="px-3 py-4">{item.country}</td><td className="max-w-[380px] px-3 py-4 leading-6 text-slate-700">{item.cost}</td><td className="max-w-[300px] px-3 py-4 leading-6 text-slate-700">{item.aid}</td><td className="max-w-[330px] px-3 py-4 leading-6 text-slate-700">{policy?.summary || "Not assessed"}{policy && <div className="mt-1 text-xs text-slate-500">{policy.caveat}</div>}</td></tr>; })}</tbody></table></section>
      <p className="text-xs text-slate-500">Work rules are country-level snapshots checked {countryWorkRights[0].checked}. They may change before graduation; confirm official policy at the time you apply.</p>
    </div>
  </main></div>;
}