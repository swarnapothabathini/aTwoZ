import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { OS_ROADMAP_TOPICS, OS_SECTIONS } from '../data/osData';
import { OS_SECTIONS_PART_2 } from '../data/osDataPart2';
import { OS_SECTIONS_PART_3 } from '../data/osDataPart3';
import { OsDiagram } from '../components/theory/OsVisuals';
import { CodeBlock } from '../components/code/CodeBlock';

const ALL_OS_SECTIONS = [...OS_SECTIONS, ...OS_SECTIONS_PART_2, ...OS_SECTIONS_PART_3];

export const OsPage: React.FC = () => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Operating Systems (OS) — Core CS Module — DSA MASTERY';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filtered = ALL_OS_SECTIONS.filter((sec) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      sec.title.toLowerCase().includes(q) ||
      sec.subtitle.toLowerCase().includes(q) ||
      sec.overview.toLowerCase().includes(q) ||
      sec.keyConcepts.some(
        (k) => k.title.toLowerCase().includes(q) || k.detail.toLowerCase().includes(q)
      )
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky Core CS: OS Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Cpu className="h-4 w-4" />
              <span>Core CS: Operating Systems</span>
            </div>

            <nav aria-label="OS sections navigation" className="space-y-1">
              {OS_ROADMAP_TOPICS.map((t) =>
                t.active ? (
                  <a
                    key={t.id}
                    href={`#${t.id}`}
                    className="flex items-center gap-2 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                  >
                    <span className="font-mono text-[10px] font-bold">{t.number}</span>
                    <span className="truncate">{t.title}</span>
                  </a>
                ) : (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs text-slate-400 dark:text-slate-600"
                    title="Upcoming OS section"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="font-mono text-[10px]">{t.number}</span>
                      <span className="truncate">{t.title}</span>
                    </div>
                  </div>
                )
              )}
            </nav>

            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Core CS Modules
              </div>
              <div className="mt-2 space-y-1">
                <Link
                  to="/database"
                  className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                >
                  <Database className="h-3.5 w-3.5" />
                  <span>Database Systems (DBMS)</span>
                </Link>
                <Link
                  to="/cn"
                  className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-sky-700 hover:bg-sky-50 dark:text-sky-400 dark:hover:bg-sky-950/50"
                >
                  <span>→ Computer Networks (CN)</span>
                </Link>
                <Link
                  to="/time-complexity"
                  className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  → Time Complexity Analysis
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="space-y-8 lg:col-span-9">
          {/* Core CS Header with Module Switcher */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  <Layers className="h-3.5 w-3.5" />
                  Core CS Module
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Operating Systems (OS)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">
                  OS Module
                </span>
                <Link
                  to="/database"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  Database (DBMS)
                </Link>
                <Link
                  to="/cn"
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  Networks (CN)
                </Link>
              </div>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Operating Systems (OS) — Interview Mastery
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Complete 10-section Operating Systems curriculum covering Dual-Mode &amp; System Calls, Processes &amp; Threads, CPU Scheduling, Synchronization &amp; Mutex/Semaphores, Deadlocks &amp; Banker’s Algorithm, Paging &amp; TLB, Virtual Memory &amp; Page Replacement, File Systems &amp; RAID, IPC &amp; epoll, and Linux Internals.
            </p>

            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {ALL_OS_SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950/60"
                  >
                    {s.number}. {s.badge}
                  </a>
                ))}
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Deadlock, Paging, Mutex, epoll..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </section>

          {/* Active OS Sections */}
          {filtered.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-indigo-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    {sec.number}
                  </span>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {sec.badge}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{sec.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{sec.subtitle}</p>
              </div>

              {/* Overview + Dual-Mode SVG */}
              <div className="grid gap-4 lg:grid-cols-12 items-center">
                <p className="lg:col-span-7 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {sec.overview}
                </p>
                <div className="lg:col-span-5 flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <OsDiagram kind={sec.visualKind} />
                </div>
              </div>

              {/* Key Concepts */}
              <div className="grid gap-3 sm:grid-cols-2">
                {sec.keyConcepts.map((kc) => (
                  <div
                    key={kc.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{kc.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{kc.detail}</p>
                  </div>
                ))}
              </div>

              {/* Kernel Architectures Diagram (Section 01 only) */}
              {sec.id === 'os-intro' && (
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Kernel Architectures Visual Comparison
                  </div>
                  <OsDiagram kind="kernel-architectures" />
                </div>
              )}

              {/* Comparison Table */}
              {sec.comparisonTable && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-800">
                      <tr>
                        {sec.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-3 py-2.5 font-bold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {sec.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3 py-2 ${
                                cIdx === 0 ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Step-by-Step Syscall Lifecycle */}
              {sec.stepByStepFlow && (
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-950 dark:bg-indigo-950/20">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    {sec.stepByStepFlow.title}
                  </div>
                  <ol className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {sec.stepByStepFlow.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* POSIX C/C++ Example */}
              <CodeBlock code={sec.code} language={sec.codeLanguage} title={sec.codeTitle} />

              {/* Interview Notes & Pitfalls */}
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-xl bg-emerald-50/70 p-3.5 dark:bg-emerald-950/20">
                  <div className="flex items-center gap-1 font-bold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Key Interview Notes
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                    {sec.interviewNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-rose-50/70 p-3.5 dark:bg-rose-950/20">
                  <div className="flex items-center gap-1 font-bold text-rose-800 dark:text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5" /> Common Pitfalls
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                    {sec.pitfalls.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}

          {/* Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Explore the companion Core CS: Database Systems (DBMS) module!
            </div>
            <Link
              to="/database"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Open Database (DBMS) Module <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
};
