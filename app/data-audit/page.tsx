import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";

export default function DataAudit() {
  const countries = Array.from(new Set(shortlistAssessment.map((item) => item.country))).sort();
  const paths = [
    { name: "Engineering", test: /engineering/i },
    { name: "BSc Physics", test: /physics/i },
    { name: "Data Science", test: /data science/i },
  ];
  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen"><header className="border-b border-slate-200 bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Shortlist coverage</p><h1 className="mt-1 text-2xl font-semibold">University and degree coverage</h1><p className="mt-1 text-sm text-slate-500">The current research set is rebuilt around the updated applicant criteria, including Ireland.</p></header><div className="space-y-6 p-8">
    <section className="grid gap-4 md:grid-cols-3"><Metric label="Assessed universities" value={shortlistAssessment.length} /><Metric label="Countries" value={countries.length} /><Metric label="Degree interests" value={paths.length} /></section>
    <section className="grid gap-6 lg:grid-cols-2"><div className="rounded-2xl border bg-white p-6 shadow-sm"><h2 className="font-semibold">Countries</h2><p className="mt-1 text-sm text-slate-500">Universities are reviewed against the same preferences, with local admission and work-rule differences.</p><div className="mt-4 space-y-2">{countries.map((country) => <div key={country} className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm"><span>{country}</span><span>{shortlistAssessment.filter((item) => item.country === country).length}</span></div>)}</div></div><div className="rounded-2xl border bg-white p-6 shadow-sm"><h2 className="font-semibold">Degree paths</h2><p className="mt-1 text-sm text-slate-500">Counts can overlap where a university offers multiple routes.</p><div className="mt-4 space-y-2">{paths.map((path) => <div key={path.name} className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm"><span>{path.name}</span><span>{shortlistAssessment.filter((item) => path.test.test(item.degrees)).length} universities</span></div>)}</div></div></section>
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="font-semibold">The reassessed shortlist</h2><p className="mt-1 text-sm text-slate-500">Every row includes fit at 36–38, IB and test information, teaching, cost, scholarships, outcomes and official links.</p><div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">{shortlistAssessment.map((item) => <Link key={item.id} href={"/universities/" + item.id} className="rounded-xl border border-slate-100 p-4 hover:border-blue-200 hover:bg-blue-50"><p className="font-semibold text-slate-800">{item.university}</p><p className="mt-1 text-xs text-slate-500">{item.country} · {item.fit}</p></Link>)}</div></section>
  </div></main></div>;
}
function Metric({ label, value }: { label: string; value: number }) { return <div className="rounded-2xl border bg-white p-5 shadow-sm"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-3xl font-semibold">{value}</p></div>; }