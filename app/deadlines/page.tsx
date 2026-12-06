import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";
import { VERIFIED_REQUIREMENTS } from "@/lib/verifiedRequirements";

function normalize(value: string) { return value.toLowerCase().replace(/[^a-z0-9]/g, ""); }
export default function DeadlinesPage() {
  const rows = shortlistAssessment.map((item) => {
    const verified = VERIFIED_REQUIREMENTS.find((entry) => normalize(entry.university) === normalize(item.university));
    return { ...item, deadline: verified?.deadline, source: verified?.source || item.sources[0] };
  });
  const confirmed = rows.filter((item) => item.deadline).length;
  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen"><header className="border-b bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Application planning</p><h1 className="mt-1 text-2xl font-semibold">Application dates</h1><p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">Only dates explicitly verified in the current research are shown as confirmed. For all other courses, open the official source and check the 2027 entry cycle before setting a personal reminder.</p></header><div className="space-y-5 p-8">
    <section className="grid gap-4 md:grid-cols-3"><Metric label="Universities in shortlist" value={rows.length} /><Metric label="Dates verified" value={confirmed} /><Metric label="Need official date check" value={rows.length - confirmed} /></section>
    <section className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"><table className="w-full min-w-[900px] text-left text-sm"><thead className="border-b bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">University</th><th className="px-4 py-3">Country</th><th className="px-4 py-3">Degree paths</th><th className="px-4 py-3">2027 date</th><th className="px-4 py-3">Official source</th></tr></thead><tbody className="divide-y divide-slate-100">{rows.map((item) => <tr key={item.id}><td className="px-5 py-4 font-semibold"><Link href={"/universities/" + item.id} className="text-blue-700 hover:underline">{item.university}</Link></td><td className="px-4 py-4">{item.country}</td><td className="max-w-[300px] px-4 py-4 text-slate-600">{item.degrees}</td><td className="px-4 py-4">{item.deadline || <span className="text-amber-700">Not confirmed in this research pass</span>}</td><td className="px-4 py-4"><a href={item.source} target="_blank" rel="noreferrer" className="font-medium text-blue-700 hover:underline">Check official page</a></td></tr>)}</tbody></table></section>
  </div></main></div>;
}
function Metric({ label, value }: { label: string; value: number }) { return <div className="rounded-2xl border bg-white p-5"><p className="text-xs uppercase tracking-wide text-slate-400">{label}</p><p className="mt-2 text-3xl font-semibold">{value}</p></div>; }