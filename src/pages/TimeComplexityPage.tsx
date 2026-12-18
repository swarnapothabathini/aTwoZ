import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  Clock,
  Cpu,
  GitBranch,
  Layers,
  Search,
  TrendingUp,
} from 'lucide-react';
import {
  AMORTIZED_EXAMPLES,
  ASYMPTOTIC_NOTATIONS,
  CALCULATION_RULES,
  COMMON_PITFALLS,
  COMPLEXITY_CLASSES,
  CONSTRAINTS_GUIDE,
  MULTI_VAR_COMPLEXITIES,
  RECURRENCE_METHODS,
} from '../data/timeComplexityData';
import {
  AmortizedResizeDiagram,
  AsymptoticBoundsDiagram,
  ComplexityMiniDiagram,
  MasterComplexityChart,
  OneSecondCalculator,
  RecursionTreeDiagram,
} from '../components/theory/TimeComplexityVisuals';
import { CodeBlock } from '../components/code/CodeBlock';

const BADGE_STYLES: Record<string, string> = {
  emerald: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  teal: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
  sky: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
  indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
  amber: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  orange: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
  rose: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
  purple: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
};

const SECTIONS = [
  { id: 'overview', label: '1. Growth Chart' },
  { id: 'notations', label: '2. Asymptotic Notations' },
  { id: 'rules', label: '3. Calculation Rules' },
  { id: 'classes', label: '4. All 15 Complexities' },
  { id: 'constraints', label: '5. 1-Sec Rule & Constraints' },
  { id: 'recurrence', label: '6. Recurrences & Master Theorem' },
  { id: 'amortized', label: '7. Amortized Analysis' },
  { id: 'multivar', label: '8. Multi-Variable & Graphs' },
  { id: 'pitfalls', label: '9. Common Pitfalls' },
];

export const TimeComplexityPage: React.FC = () => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Complete Time Complexity Guide — DSA MASTERY';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredClasses = COMPLEXITY_CLASSES.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.notation.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.commonAlgorithms.some((a) => a.toLowerCase().includes(q))
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Clock className="h-4 w-4" />
              <span>Time Complexity Guide</span>
            </div>
            <nav className="space-y-1">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300"
                >
                  {s.label}
                </a>
              ))}
            </nav>
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Quick Jump ({COMPLEXITY_CLASSES.length} Classes)
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {COMPLEXITY_CLASSES.map((c) => (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 hover:bg-indigo-100 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-950"
                  >
                    {c.notation}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="space-y-8 lg:col-span-9">
          {/* Hero Banner */}
          <section id="overview" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Complete Asymptotic Analysis Reference</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Time Complexity Mastery: From O(1) to O(n!)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Time complexity measures how the number of basic operations executed by an algorithm grows as the input size{' '}
              <code className="font-mono font-bold">n</code> increases. Instead of measuring wall-clock milliseconds (which depend on CPU speed, compiler, and OS load), we count operations asymptotically so algorithms can be compared fairly on any machine.
            </p>

            {/* Master Growth Chart */}
            <div className="mt-6">
              <h2 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                Big-O Growth Rate Comparison Chart
              </h2>
              <MasterComplexityChart />
            </div>

            {/* Best / Average / Worst summary */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">Best Case (Ω)</div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  Minimum operations needed on the most favorable input (e.g., target at index 0 in Linear Search → O(1)).
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
                <div className="text-xs font-bold uppercase text-amber-700 dark:text-amber-300">Average Case (Θ)</div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  Expected operations averaged over all possible random inputs (e.g., QuickSort → O(n log n)).
                </p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900/60 dark:bg-rose-950/20">
                <div className="text-xs font-bold uppercase text-rose-700 dark:text-rose-300">Worst Case (O)</div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  Maximum operations on the most adversarial input. Interviews &amp; judges primarily evaluate Worst Case!
                </p>
              </div>
            </div>
          </section>

          {/* 2. Asymptotic Notations */}
          <section id="notations" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2. Asymptotic Notations (O, Ω, Θ, o, ω)
            </h2>
            <AsymptoticBoundsDiagram />
            <div className="grid gap-3 sm:grid-cols-2">
              {ASYMPTOTIC_NOTATIONS.map((item) => (
                <div key={item.symbol} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-extrabold text-indigo-600 dark:text-indigo-400">
                      {item.symbol}
                    </span>
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {item.caseLabel}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white">{item.name}</div>
                  <div className="mt-1 rounded bg-white px-2 py-1 font-mono text-[11px] text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    {item.formalDef}
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{item.meaning}</p>
                  <p className="mt-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    Example: {item.example}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Calculation Rules */}
          <section id="rules" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              3. Six Golden Rules to Calculate Time Complexity
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CALCULATION_RULES.map((r) => (
                <div key={r.rule} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{r.rule}</div>
                  <div className="mt-1.5 rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {r.formula}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{r.explanation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. All 15 Time Complexity Classes */}
          <section id="classes" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  4. All {COMPLEXITY_CLASSES.length} Time Complexity Classes (With Diagrams &amp; Code)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Ordered from fastest to slowest (plus Inverse Ackermann at the end).
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter e.g. O(log n), Merge Sort..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            {filteredClasses.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`rounded-xl px-3 py-1 font-mono text-base font-extrabold ${BADGE_STYLES[item.badgeColor]}`}>
                      {item.notation}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.name}</h3>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Rating: <span className="font-semibold">{item.rating}</span> • Max n in 1s:{' '}
                        <span className="font-mono font-semibold">{item.maxN1Sec}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <p>{item.explanation}</p>
                    <div className="rounded-xl bg-amber-50/70 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                      <span className="font-bold">Real-World Analogy: </span>
                      {item.analogy}
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                    <ComplexityMiniDiagram kind={item.visualKind} />
                  </div>
                </div>

                {/* Operations table + Common Algorithms */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Common Algorithms &amp; Operations
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
                      {item.commonAlgorithms.map((alg) => (
                        <li key={alg}>{alg}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Approximate Operations by Input Size
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
                      <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800/60">
                        <span className="text-slate-500">n = 10: </span>
                        <span className="font-bold text-slate-900 dark:text-white">{item.sampleOps.n10}</span>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800/60">
                        <span className="text-slate-500">n = 100: </span>
                        <span className="font-bold text-slate-900 dark:text-white">{item.sampleOps.n100}</span>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800/60">
                        <span className="text-slate-500">n = 1k: </span>
                        <span className="font-bold text-slate-900 dark:text-white">{item.sampleOps.n1k}</span>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800/60">
                        <span className="text-slate-500">n = 100k: </span>
                        <span className="font-bold text-slate-900 dark:text-white">{item.sampleOps.n100k}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* C++ Sample Code */}
                <CodeBlock code={item.code} title={item.codeTitle} />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Why this complexity? </span>
                  {item.codeWalkthrough}
                </p>
              </article>
            ))}
          </section>

          {/* 5. 1-Second Rule & Constraints Cheat Sheet */}
          <section id="constraints" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                5. The 1-Second Rule &amp; Constraints Cheat Sheet
              </h2>
            </div>
            <OneSecondCalculator />
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2.5">Given Constraint (n)</th>
                    <th className="px-3 py-2.5">Max Operations</th>
                    <th className="px-3 py-2.5">Target Complexity</th>
                    <th className="px-3 py-2.5">Typical Algorithms</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {CONSTRAINTS_GUIDE.map((row) => (
                    <tr key={row.constraint} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-mono font-bold text-indigo-600 dark:text-indigo-400">{row.constraint}</td>
                      <td className="px-3 py-2 font-mono text-slate-600 dark:text-slate-300">{row.maxOps}</td>
                      <td className="px-3 py-2 font-mono font-bold text-emerald-600 dark:text-emerald-400">{row.targetComplexity}</td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.typicalAlgorithms}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Recursion & Recurrence Relations */}
          <section id="recurrence" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                6. Recursion, Recursion Trees &amp; Master Theorem
              </h2>
            </div>
            <RecursionTreeDiagram />
            {RECURRENCE_METHODS.map((sec) => (
              <div key={sec.title} className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{sec.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{sec.summary}</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {sec.cases.map((c) => (
                    <div key={c.name} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                      <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.name}</div>
                      <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">{c.condition}</div>
                      <div className="mt-1.5 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">{c.result}</div>
                      <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{c.example}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* 7. Amortized Time Complexity */}
          <section id="amortized" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                7. Amortized Time Complexity
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Amortized analysis averages the cost of an expensive operation over a sequence of cheap operations. Unlike average-case analysis (which assumes random inputs), amortized guarantees hold for <strong>any</strong> worst-case sequence of operations.
            </p>
            <AmortizedResizeDiagram />
            <div className="grid gap-3 sm:grid-cols-3">
              {AMORTIZED_EXAMPLES.map((ex) => (
                <div key={ex.title} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">{ex.title}</div>
                  <div className="mt-1 flex flex-wrap gap-1.5 text-[11px] font-mono">
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      {ex.amortized}
                    </span>
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                      {ex.worstSingle}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{ex.explanation}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Multi-Variable & Graph Complexities */}
          <section id="multivar" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                8. Multi-Variable, Graph &amp; Pseudo-Polynomial Complexities
              </h2>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2.5">Domain / Algorithm</th>
                    <th className="px-3 py-2.5">Complexity</th>
                    <th className="px-3 py-2.5">Explanation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {MULTI_VAR_COMPLEXITIES.map((row) => (
                    <tr key={row.domain}>
                      <td className="px-3 py-2 font-semibold text-slate-900 dark:text-white">{row.domain}</td>
                      <td className="px-3 py-2 font-mono font-bold text-indigo-600 dark:text-indigo-400">{row.complexity}</td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 9. Common Pitfalls */}
          <section id="pitfalls" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-rose-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                9. Common Time Complexity Pitfalls &amp; Interview Traps
              </h2>
            </div>
            {COMMON_PITFALLS.map((p) => (
              <div key={p.title} className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <div className="grid gap-3 lg:grid-cols-2">
                  <CodeBlock code={p.badCode} title="Slow / Trap (Avoid)" />
                  <CodeBlock code={p.goodCode} title="Fast / Optimal (Use This)" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">{p.why}</p>
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/30">
              <div className="flex items-center gap-2 text-sm font-semibold text-indigo-900 dark:text-indigo-200">
                <BookOpen className="h-4 w-4" />
                <span>Ready to apply Time Complexity to Step 1: Basics &amp; Sorting?</span>
              </div>
              <Link
                to="/learn/basics"
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Go to Step 1: Basics <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
