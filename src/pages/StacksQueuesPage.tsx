import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  SQ_CATEGORIES,
  SQ_CONCEPTS,
  type SQCategory,
} from '../data/stacksQueuesData';
import { FAMOUS_SQ_PROBLEMS } from '../data/stacksQueuesProblemsData';
import { SQDiagram } from '../components/theory/StacksQueuesVisuals';
import { CodeBlock } from '../components/code/CodeBlock';

type ImplLang = 'cpp' | 'java' | 'python' | 'javascript';

const LANG_LABELS: Record<ImplLang, string> = {
  cpp: 'C++17',
  java: 'Java',
  python: 'Python',
  javascript: 'JavaScript',
};

const DIFF_BADGE: Record<string, string> = {
  Easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  Medium: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  Hard: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
};

export const StacksQueuesPage: React.FC = () => {
  const [activeCat, setActiveCat] = useState<'all' | SQCategory>('all');
  const [query, setQuery] = useState('');
  const [globalLang, setGlobalLang] = useState<ImplLang>('cpp');
  const [cardLangs, setCardLangs] = useState<Record<string, ImplLang>>({});

  useEffect(() => {
    document.title = 'Stacks & Queues Complete Mastery — DSA MASTERY';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const q = query.trim().toLowerCase();

  const filteredConcepts = SQ_CONCEPTS.filter((c) => {
    if (activeCat === 'problems') return false;
    const catOk = activeCat === 'all' || c.category === activeCat;
    const qOk =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.detailedExplanation.toLowerCase().includes(q);
    return catOk && qOk;
  });

  const filteredProblems = FAMOUS_SQ_PROBLEMS.filter((p) => {
    if (activeCat !== 'all' && activeCat !== 'problems') return false;
    return (
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.pattern.toLowerCase().includes(q) ||
      p.problemStatement.toLowerCase().includes(q)
    );
  });

  const handleGlobalLangChange = (lang: ImplLang) => {
    setGlobalLang(lang);
    setCardLangs({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Layers className="h-4 w-4" />
              <span>Stacks &amp; Queues</span>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Core Topics (6)
              </div>
              {SQ_CONCEPTS.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  onClick={() => setActiveCat('all')}
                  className="block truncate rounded-lg px-2 py-1 text-xs text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-950/60"
                >
                  {c.title}
                </a>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Famous Problems ({FAMOUS_SQ_PROBLEMS.length})
              </div>
              <div className="mt-1 max-h-[34vh] space-y-1 overflow-y-auto pr-1">
                {FAMOUS_SQ_PROBLEMS.map((p) => (
                  <a
                    key={p.id}
                    href={`#${p.id}`}
                    onClick={() => setActiveCat('all')}
                    className="block truncate rounded-lg px-2 py-1 text-xs text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-950/60"
                  >
                    {p.number}. {p.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="space-y-8 lg:col-span-9">
          {/* Header */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Complete Beginner-to-Interview Guide</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Stacks, Queues, Deques &amp; Monotonic Patterns
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              In-depth coverage of Stack (LIFO), Linear &amp; Circular Queue (FIFO), Deque, Stack-via-Queue, Queue-via-Stacks, Infix/Postfix Expression Parsing, Monotonic Stack &amp; Deque, real-world use cases, visual diagrams, and famous interview problems with step-by-step dry runs in <strong>C++17, Java, Python, and JavaScript</strong>.
            </p>

            {/* Filter & Language Controls */}
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {SQ_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCat(cat.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        activeCat === cat.id
                          ? 'bg-indigo-600 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-56">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search Histogram, LRU, Circular..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <Code2 className="h-3.5 w-3.5" /> Default Language:
                </span>
                {(Object.keys(LANG_LABELS) as ImplLang[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleGlobalLangChange(lang)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                      globalLang === lang
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {LANG_LABELS[lang]}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Core Concepts Sections */}
          {filteredConcepts.map((item) => {
            const activeLang = cardLangs[item.id] ?? globalLang;
            return (
              <article
                key={item.id}
                id={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {item.badge}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      Time: {item.timeComplexity}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      Space: {item.spaceComplexity}
                    </span>
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{item.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</p>
                </div>

                <div className="grid gap-4 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.detailedExplanation}
                    </p>
                    <div className="rounded-xl bg-amber-50/70 p-3 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                      <span className="font-bold">Real-World Analogy: </span>
                      {item.realWorldAnalogy}
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                    <SQDiagram kind={item.visualKind} />
                  </div>
                </div>

                {/* Operations & Use Cases */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Core Operations</div>
                    <div className="mt-2 space-y-2 text-xs">
                      {item.keyOperations.map((op) => (
                        <div key={op.op} className="rounded-lg bg-slate-50 p-2 dark:bg-slate-800/50">
                          <div className="flex items-center justify-between font-mono font-bold text-indigo-600 dark:text-indigo-400">
                            <span>{op.op}</span>
                            <span className="text-emerald-600 dark:text-emerald-400">{op.complexity}</span>
                          </div>
                          <div className="mt-0.5 text-slate-600 dark:text-slate-300">{op.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Real-World Use Cases</div>
                    <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {item.useCases.map((uc) => (
                        <li key={uc} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Dry Run */}
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-950 dark:bg-indigo-950/20">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Step-by-Step Dry Run
                  </div>
                  <div className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">{item.dryRun.input}</div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                    {item.dryRun.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div className="mt-2 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    Output: {item.dryRun.output}
                  </div>
                </div>

                {/* Multi-Language Implementation */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Sample Implementation
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(Object.keys(LANG_LABELS) as ImplLang[]).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setCardLangs((prev) => ({ ...prev, [item.id]: lang }))}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            activeLang === lang
                              ? 'bg-indigo-600 text-white'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {LANG_LABELS[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <CodeBlock
                    code={item.implementations[activeLang]}
                    language={activeLang}
                    title={`${item.title} — ${LANG_LABELS[activeLang]}`}
                  />
                </div>

                {/* Pitfalls */}
                <div className="rounded-xl bg-rose-50/70 p-3.5 text-xs dark:bg-rose-950/20">
                  <div className="flex items-center gap-1 font-bold text-rose-800 dark:text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5" /> Common Pitfalls
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                    {item.pitfalls.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}

          {/* Famous Stack & Queue Problems */}
          {filteredProblems.length > 0 && (
            <section className="space-y-5">
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900 dark:bg-indigo-950/20">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Famous Stack &amp; Queue Interview Problems (With Dry Runs &amp; Solutions)
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Master these classic problems to handle any Stack, Queue, Deque, or Monotonic pattern in coding interviews.
                </p>
              </div>

              {filteredProblems.map((prob) => {
                const activeLang = cardLangs[prob.id] ?? globalLang;
                return (
                  <article
                    key={prob.id}
                    id={prob.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-indigo-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                        {prob.number}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${DIFF_BADGE[prob.difficulty]}`}>
                        {prob.difficulty}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {prob.pattern}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {prob.timeComplexity} | Space {prob.spaceComplexity}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{prob.title}</h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{prob.problemStatement}</p>

                    <div className="grid gap-4 lg:grid-cols-12 items-center">
                      <div className="lg:col-span-7 rounded-xl bg-slate-50 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">Intuition: </span>
                        {prob.intuition}
                      </div>
                      <div className="lg:col-span-5 flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                        <SQDiagram kind={prob.visualKind} />
                      </div>
                    </div>

                    <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-950 dark:bg-indigo-950/20">
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                        Dry Run: <span className="font-mono">{prob.dryRun.input}</span>
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                        {prob.dryRun.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                      <div className="mt-2 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        Output: {prob.dryRun.output}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          Optimal Solution
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {(Object.keys(LANG_LABELS) as ImplLang[]).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() => setCardLangs((prev) => ({ ...prev, [prob.id]: lang }))}
                              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                                activeLang === lang
                                  ? 'bg-indigo-600 text-white'
                                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              {LANG_LABELS[lang]}
                            </button>
                          ))}
                        </div>
                      </div>
                      <CodeBlock
                        code={prob.implementations[activeLang]}
                        language={activeLang}
                        title={`${prob.title} — ${LANG_LABELS[activeLang]}`}
                      />
                    </div>

                    <div className="rounded-xl bg-emerald-50/70 p-3 text-xs text-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-200">
                      <span className="font-bold">Key Takeaway: </span>
                      {prob.keyTakeaway}
                    </div>
                  </article>
                );
              })}
            </section>
          )}

          {/* Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Practice Stack &amp; Queue problems in the interactive problem workspace!
            </div>
            <Link
              to="/learn/stack-queue"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Go to Stack &amp; Queue Practice <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
};
