import type { VerifiedRequirement } from "@/lib/verifiedRequirements";

export function VerifiedRequirementsCard({ verified }: { verified: VerifiedRequirement }) {
  const rows = [
    ["Published IB / entry detail", verified.ibRequirement],
    ["HL subject requirements", verified.hlRequirements],
    ["Teaching / language fit", verified.english],
    ["Extra tests / selection", verified.entrance],
    ["Application deadline", verified.deadline],
    ["Course cost note", verified.tuition],
    ["Career outcomes", verified.internship],
    ["Scholarships", verified.scholarships],
  ].filter(([, value]) => value);
  return <section className="mb-6 rounded-2xl border border-blue-100 bg-blue-50 p-6">
    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <div><p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Official-source research</p><h2 className="mt-1 text-lg font-semibold text-slate-900">Admissions and course notes</h2><p className="mt-1 max-w-3xl text-xs leading-5 text-slate-600">{verified.status} These notes are not an offer prediction; costs and outcomes may be estimates or incomplete where the note says so.</p></div>
      <a href={verified.source} target="_blank" rel="noreferrer" className="text-sm font-medium text-blue-700 hover:underline">Open official source</a>
    </div>
    <div className="mt-5 grid gap-4 md:grid-cols-2">{rows.map(([label, value]) => <div key={label} className="rounded-xl border border-blue-100 bg-white/80 p-4"><p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p><p className="mt-1 text-sm leading-6 text-slate-700">{value}</p></div>)}</div>
  </section>;
}