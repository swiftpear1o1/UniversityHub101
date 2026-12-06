"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpenCheck, BriefcaseBusiness, ClipboardList, GraduationCap, MapPin } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { universities } from "@/lib/universities";
import { shortlistAssessment } from "@/lib/shortlistAssessment";

const APPLICATION_KEY = "universityhub-applications";

function loadApps(): { universityId: string; status: string }[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(APPLICATION_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function Home() {
  const [applications, setApplications] = useState<{ universityId: string; status: string }[]>([]);
  useEffect(() => {
    const refresh = () => setApplications(loadApps());
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("universityhub-applications-changed", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("universityhub-applications-changed", refresh);
    };
  }, []);

  const countries = Array.from(new Set(shortlistAssessment.map((item) => item.country))).sort();
  const interests = [
    { name: "Engineering", count: shortlistAssessment.filter((item) => /engineering/i.test(item.degrees)).length },
    { name: "BSc Physics", count: shortlistAssessment.filter((item) => /physics/i.test(item.degrees)).length },
    { name: "Data Science", count: shortlistAssessment.filter((item) => /data science/i.test(item.degrees)).length },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <main className="ml-64 min-h-screen">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div><p className="text-sm text-slate-500">University shortlist</p><h1 className="text-xl font-semibold">Planning dashboard</h1></div>
          <div className="rounded-full bg-blue-50 px-3 py-2 text-sm text-blue-700">IB target: 36+</div>
        </header>
        <div className="space-y-8 p-8">
          <section>
            <p className="mb-1 text-sm font-medium text-blue-600">Updated applicant profile</p>
            <h2 className="text-3xl font-semibold tracking-tight">Choose a degree and country with the full picture.</h2>
            <p className="mt-2 max-w-3xl text-slate-600">This shortlist assesses realistic fit around 36–38 IB points across Engineering, BSc Physics and Data Science. Requirements, extra tests, teaching, cost, scholarships, careers and current work-after-study rules are shown with their limits and sources.</p>
          </section>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Metric icon={<GraduationCap size={19} />} label="Universities assessed" value={shortlistAssessment.length} detail="Each record has a course-fit assessment" />
            <Metric icon={<MapPin size={19} />} label="Countries" value={countries.length} detail={countries.join(" · ")} />
            <Metric icon={<BookOpenCheck size={19} />} label="Degree interests" value={interests.length} detail="Engineering · BSc Physics · Data Science" />
            <Metric icon={<ClipboardList size={19} />} label="In your application tracker" value={applications.length} detail="Saved locally in this browser" />
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4"><div><h3 className="font-semibold">Degree paths in the shortlist</h3><p className="mt-1 text-sm text-slate-500">Counts can overlap when a university offers more than one path.</p></div><Link href="/universities" className="text-sm font-medium text-blue-600">Open shortlist <ArrowUpRight className="inline" size={15} /></Link></div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">{interests.map((item) => <div key={item.name} className="rounded-xl bg-slate-50 p-4"><p className="text-sm font-medium text-slate-700">{item.name}</p><p className="mt-2 text-2xl font-semibold">{item.count}</p><p className="mt-1 text-xs text-slate-500">universities with a matching route</p></div>)}</div>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <BriefcaseBusiness className="text-blue-700" size={20} />
              <h3 className="mt-3 font-semibold">How to use the fit labels</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">A published IB offer is an entry requirement, not an offer prediction. A 36–38 score can be below a course's typical offer, and meeting an offer does not guarantee admission. Check the subject grades and selection steps in the official links.</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-medium"><Link href="/research" className="text-blue-700 hover:underline">Read the research</Link><Link href="/compare" className="text-blue-700 hover:underline">Compare choices</Link></div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between"><div><h3 className="font-semibold">Coverage by country</h3><p className="mt-1 text-sm text-slate-500">Current shortlist coverage across all six requested countries.</p></div><Link href="/costs" className="text-sm font-medium text-blue-600">Review costs <ArrowUpRight className="inline" size={15} /></Link></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{countries.map((country) => <div key={country} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"><span className="text-sm font-medium text-slate-700">{country}</span><span className="text-sm text-slate-500">{shortlistAssessment.filter((item) => item.country === country).length} universities</span></div>)}</div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold">Application tracker</h3>
            <p className="mt-1 text-sm text-slate-500">Your saved applications remain available as you compare the updated shortlist.</p>
            <div className="mt-4 flex flex-wrap gap-3"><Link href="/tracker" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Open tracker</Link><Link href="/deadlines" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">View deadlines</Link></div>
          </section>
        </div>
      </main>
    </div>
  );
}

function Metric({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: number; detail: string }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-5 flex items-center justify-between"><span className="text-sm font-medium text-slate-500">{label}</span><span className="text-blue-600">{icon}</span></div><div className="text-3xl font-semibold">{value}</div><div className="mt-1 text-xs text-slate-400">{detail}</div></div>;
}