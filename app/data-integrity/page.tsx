import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { shortlistAssessment } from "@/lib/shortlistAssessment";
import { countryWorkRights } from "@/lib/countryWorkRights";

export default function DataIntegrityPage() {
  const required = ["degrees", "fit", "ib", "test", "teaching", "cost", "aid", "outcomes", "sources"] as const;
  const rows = shortlistAssessment.map((item) => {
    const missing = required.filter((key) => !String(item[key] ?? "").trim() || (key === "sources" && item.sources.length === 0));
    return { ...item, missing };
  });
  const complete = rows.filter((item) => item.missing.length === 0).length;
  const duplicateIds = shortlistAssessment.map((item) => item.id).filter((id, index, all) => all.indexOf(id) !== index);
  return <div className="min-h-screen bg-slate-50"><Sidebar /><main className="ml-64 min-h-screen"><header className="border-b border-slate-200 bg-white px-8 py-6"><p className="text-sm font-medium text-blue-600">Research quality control</p><h1 className="mt-1 text-2xl font-semibold">Assessment data integrity</h1><p className="mt-1 max-w-3xl text-sm text-slate-500">Checks whether each shortlisted university has the fields needed to compare the updated criteria. A completed row means the field has a note, not that every fact is final for 2027 entry.</p></header><div className="space-y-6 p-8">
    <section className="grid gap-4 md:grid-cols-4"><Metric label="Assessments" value={rows.length} /><Metric label="Fields covered" value={complete} /><Metric label="Needs completion" value={rows.length - complete} /><Metric label="Work-rule countries" value={countryWorkRights.length} /></section>
    {duplicateIds.length > 0 && <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">Duplicate university IDs: {duplicateIds.join(", ")}</div>}
    <section className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="font-semibold">Field coverage</h2><p className="mt-1 text-sm text-slate-500">Source links, entry fit, test requirements, course fit, cost, aid and outcomes.</p><table className="mt-4 w-full min-w-[900px] text-left text-sm"><thead className="border-b bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">University</th><th className="px-4 py-3">Country</th><th className="px-4 py-3">Covered</th><th className="px-4 py-3">Missing assessment fields</th></tr></thead><tbody className="divide-y">{rows.map((item) => <tr key={item.id}><td className="px-4 py-4"><Link href={"/universities/" + item.id} className="font-medium text-blue-700 hover:underline">{item.university}</Link></td><td className="px-4 py-4">{item.country}</td><td className="px-4 py-4">{required.length - item.missing.length}/{required.length}</td><td className="px-4 py-4 text-xs text-slate-500">{item.missing.length ? item.missing.join(", ") : "None"}</td></tr>)}</tbody></table></section>
  </div></main></div>;
}
function Metric({ label, value }: { label: string; value: number }) { return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs text-slate-500">{label}</p><p className="mt-2 text-3xl font-semibold">{value}</p></div>; }