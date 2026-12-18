import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, HelpCircle, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TOPICS, getTopicById } from '../data/topics';
import { getTheoryByTopicId } from '../content/theory';
import { getProblemsByTopic } from '../data/problems';
import { TECHNICAL_GLOSSARY } from '../i18n/translations';
import { BiText } from '../components/common/BiText';
import { CodeBlock } from '../components/code/CodeBlock';
import { TheoryDiagram } from '../components/theory/TheoryDiagram';
import { DifficultyBadge } from '../components/common/DifficultyBadge';

export const LearnPage: React.FC = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const { language, recordTopicVisit, progress } = useApp();

  const activeTopicId = topicId || 'basics';
  const topic = getTopicById(activeTopicId);
  const theory = getTheoryByTopicId(activeTopicId);
  const topicProblems = getProblemsByTopic(activeTopicId);

  useEffect(() => {
    if (topic) {
      recordTopicVisit(topic.id);
      document.title = `${topic.title.en} Theory — DSA MASTERY`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [topic?.id]);

  if (!topic || !theory) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Topic Not Found</h1>
        <Link to="/learn/basics" className="mt-4 inline-block text-indigo-600 underline">
          Go to Step 1: Basics
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar: All 18 Topics */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              18 Theory Modules
            </div>
            <div className="max-h-[75vh] space-y-1 overflow-y-auto pr-1">
              {TOPICS.map((t) => {
                const active = t.id === topic.id;
                return (
                  <Link
                    key={t.id}
                    to={`/learn/${t.id}`}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs transition ${
                      active
                        ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {t.stepNumber}
                    </span>
                    <span className="truncate">{t.title[language] || t.title.en}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Theory Content */}
        <main className="space-y-6 lg:col-span-9">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-indigo-50 px-3 py-1 font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                Step {topic.stepNumber} of 18
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                ~{topic.estimatedHours} Hours
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {topic.title[language] || topic.title.en}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <BiText text={theory.introduction} showFallbackBadge />
            </p>
          </div>

          {/* Definition, Why Needed, Analogy */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Definition
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <BiText text={theory.definition} />
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Why Do We Need It?
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <BiText text={theory.whyNeeded} />
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Real-World Analogy
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <BiText text={theory.realWorldAnalogy} />
              </p>
            </div>
          </div>

          {/* How It Works, Internal Working, Memory */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              How It Works &amp; Memory Representation
            </h2>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">How It Works: </span>
                <BiText text={theory.howItWorks} />
              </div>
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Internal Working: </span>
                <BiText text={theory.internalWorking} />
              </div>
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Memory Representation: </span>
                <BiText text={theory.memoryRepresentation} />
              </div>
            </div>

            {/* Visual Diagram */}
            <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <TheoryDiagram type={theory.visualType} />
            </div>
            {topic.id === 'graphs' && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5 dark:border-indigo-900 dark:bg-indigo-950/30">
                <span className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                  Explore detailed sections &amp; SVG diagrams for Kruskal, Prim, Dijkstra, Bellman-Ford, Tarjan Bridges, Kosaraju SCC &amp; Max Flow.
                </span>
                <Link
                  to="/graphs"
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Open Graphs &amp; Advanced Graphs Guide →
                </Link>
              </div>
            )}
            {(topic.id === 'trees' || topic.id === 'bst' || topic.id === 'heaps' || topic.id === 'tries') && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-900 dark:bg-emerald-950/30">
                <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Explore all 14 Tree Data Structures (BT, BST, AVL, Red-Black, Heap, Trie, Segment Tree, Fenwick, B-Tree, Splay, Treap, KD-Tree) in C++, Java, Python &amp; JS.
                </span>
                <Link
                  to="/trees"
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Open Complete Trees Guide →
                </Link>
              </div>
            )}
            {topic.id === 'stack-queue' && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5 dark:border-indigo-900 dark:bg-indigo-950/30">
                <span className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                  Explore full Stack, Circular Queue, Deque, Expression Parsing, Monotonic Stack &amp; Famous Interview Problems with SVG diagrams.
                </span>
                <Link
                  to="/stacks-queues"
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  Open Stacks &amp; Queues Mastery →
                </Link>
              </div>
            )}
          </section>

          {/* Terminology */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Important Terminology</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {theory.terminology.map((item) => (
                <div key={item.term} className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/50">
                  <div className="font-semibold text-sm text-indigo-600 dark:text-indigo-400">{item.term}</div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    <BiText text={item.meaning} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* C++ Syntax & Implementation */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              C++ Syntax &amp; Core Implementation
            </h2>
            <CodeBlock code={theory.cppSyntax} title="Quick C++ Syntax" />
            <CodeBlock code={theory.basicImplementation.code} title={theory.basicImplementation.title} />
            <p className="text-sm text-slate-700 dark:text-slate-300">
              <BiText text={theory.basicImplementation.explanation} />
            </p>
          </section>

          {/* Step-by-Step Examples & Subtopic Deep Dives */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Step-by-Step Examples &amp; Deep Dives
            </h2>
            {theory.stepByStepExamples.map((ex, i) => (
              <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="font-semibold text-sm text-slate-900 dark:text-white">
                  <BiText text={ex.title} />
                </div>
                <div className="mt-1 font-mono text-xs text-slate-500">Input: {ex.input}</div>
                <ul className="mt-2 list-disc pl-5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {ex.steps.map((s, idx) => (
                    <li key={idx}><BiText text={s} /></li>
                  ))}
                </ul>
                <div className="mt-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Output: {ex.output}
                </div>
              </div>
            ))}

            {theory.subtopicDeepDives.map((d, i) => (
              <div key={i} className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-950 dark:bg-indigo-950/20">
                <h3 className="font-bold text-sm text-indigo-900 dark:text-indigo-200">
                  <BiText text={d.title} />
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <BiText text={d.content} />
                </p>
              </div>
            ))}
          </section>

          {/* Complexity, Pros/Cons, Mistakes, FAQs */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Time &amp; Space Complexity
              </h2>
              <Link
                to="/time-complexity"
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-950"
              >
                Full O(1)–O(n!) Visual Guide →
              </Link>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2">Operation</th>
                    <th className="px-3 py-2">Best</th>
                    <th className="px-3 py-2">Average</th>
                    <th className="px-3 py-2">Worst</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
                  {theory.timeComplexity.map((row) => (
                    <tr key={row.operation}>
                      <td className="px-3 py-2 font-sans font-medium">{row.operation}</td>
                      <td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">{row.best}</td>
                      <td className="px-3 py-2 text-amber-600 dark:text-amber-400">{row.average}</td>
                      <td className="px-3 py-2 text-rose-600 dark:text-rose-400">{row.worst}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <span className="font-semibold">Space Complexity: </span>
              <BiText text={theory.spaceComplexity} />
            </p>

            <div className="grid gap-4 sm:grid-cols-2 text-xs sm:text-sm">
              <div className="rounded-xl bg-emerald-50/70 p-4 dark:bg-emerald-950/20">
                <h3 className="font-bold text-emerald-800 dark:text-emerald-300">Advantages &amp; Applications</h3>
                <ul className="mt-2 list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  {theory.advantages.map((a, i) => <li key={i}><BiText text={a} /></li>)}
                  {theory.applications.map((a, i) => <li key={`app-${i}`}><BiText text={a} /></li>)}
                </ul>
              </div>
              <div className="rounded-xl bg-rose-50/70 p-4 dark:bg-rose-950/20">
                <h3 className="font-bold text-rose-800 dark:text-rose-300">Disadvantages &amp; Common Mistakes</h3>
                <ul className="mt-2 list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  {theory.disadvantages.map((d, i) => <li key={i}><BiText text={d} /></li>)}
                  {theory.commonMistakes.map((m, i) => <li key={`m-${i}`}><BiText text={m} /></li>)}
                </ul>
              </div>
            </div>

            {theory.faqs.length > 0 && (
              <div className="space-y-2 pt-2">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <HelpCircle className="h-4 w-4 text-indigo-500" /> Frequently Asked Questions
                </h3>
                {theory.faqs.map((f, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-3.5 text-xs sm:text-sm dark:border-slate-800">
                    <div className="font-semibold text-slate-900 dark:text-white"><BiText text={f.q} /></div>
                    <p className="mt-1 text-slate-600 dark:text-slate-400"><BiText text={f.a} /></p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Practice Questions for This Topic */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Code2 className="h-5 w-5 text-indigo-500" /> Practice Problems for {topic.title.en}
              </h2>
              <Link to="/striver-a2z" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                Full A2Z Sheet →
              </Link>
            </div>
            <div className="mt-4 space-y-2">
              {topicProblems.map((p) => {
                const done = progress.statuses[p.id] === 'completed';
                return (
                  <Link
                    key={p.id}
                    to={`/problem/${p.id}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 transition hover:border-indigo-300 hover:bg-indigo-50/30 dark:border-slate-800 dark:hover:border-indigo-800"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className={`h-4 w-4 ${done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-700'}`} />
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">{p.title}</div>
                        <div className="text-[11px] text-slate-500">
                          {p.track === 'striver-a2z' ? 'Striver A2Z' : 'Interview Prep'} • {p.subtopic}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <DifficultyBadge difficulty={p.difficulty} />
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Bilingual Technical Glossary */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <Layers className="h-5 w-5 text-indigo-500" /> Bilingual DSA Terminology Glossary (EN / తెలుగు)
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {TECHNICAL_GLOSSARY.map((g) => (
                <div key={g.term} className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/50">
                  <div className="font-bold text-indigo-600 dark:text-indigo-400">{g.term}</div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    {language === 'te' ? g.te : g.en}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
