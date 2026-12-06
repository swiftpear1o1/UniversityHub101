import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";

export default function AnalyticsPage() {
  const countries = Array.from(new Set(shortlistAssessment.map((item) => item.country))).sort();
  const pathways = [
    { name: "Engineering", count: shortlistAssessment.filter((item) => /engineering/i.test(item.degrees)).length },
    { name: "BSc Physics", count: shortlistAssessment.filter((item) => /physics/i.test(item.degrees)).length },
    { name: "Data Science", count: shortlistAssessment.filter((item) => /data science/i.test(item.degrees)).length },
  ];
  const sourced = shortlistAssessment.filter((item) => item.sources.length > 0).length;
  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen"><header className="border-b border-slate-200 bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Shortlist coverage</p><h1 className="mt-1 text-2xl font-semibold">Assessment overview</h1><p className="mt-1 max-w-3xl text-sm text-slate-500">Counts describe coverage of the 36+ IB planning shortlist. They are not rankings, admission odds or job-outcome guarantees.</p></header><div className="space-y-6 p-8">
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"><Metric label="Universities assessed" value={shortlistAssessment.length} /><Metric label="Countries covered" value={countries.length} /><Metric label="Degree interests" value={pathways.length} /><Metric label="With source links" value={sourced} /></section>
    <section className="grid gap-6 lg:grid-cols-2"><div className="rounded-2xl border bg-white p-6 shadow-sm"><h2 className="font-semibold">Country coverage</h2><div className="mt-4 space-y-3">{countries.map((country) => <div key={country} className="flex justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm"><span>{country}</span><span className="font-medium">{shortlistAssessment.filter((item) => item.country === country).length}</span></div>)}</div></div><div className="rounded-2xl border bg-white p-6 shadow-sm"><h2 className="font-semibold">Degree-path coverage</h2><p className="mt-1 text-xs text-slate-500">A university can count in more than one path.</p><div className="mt-4 space-y-3">{pathways.map((path) => <div key={path.name} className="flex justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm"><span>{path.name}</span><span className="font-medium">{path.count} universities</span></div>)}</div></div></section>
    <section className="rounded-2xl border border-amber-100 bg-amber-50 p-6"><h2 className="font-semibold text-amber-950">Limits of the current dataset</h2><p className="mt-2 max-w-4xl text-sm leading-6 text-amber-900">The shortlist includes verified course facts where available, but published entry offers are not offer probabilities. Some course-year fees, living budgets, scholarships and graduate outcomes remain incomplete or course-specific. The site therefore does not calculate mixed-currency averages, acceptance odds or salary rankings.</p><Link href="/research" className="mt-4 inline-block text-sm font-medium text-blue-800 hover:underline">Read the source-linked assessments</Link></section>
  </div></main></div>;
}
function Metric({ label, value }: { label: string; value: number }) { return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div>; }