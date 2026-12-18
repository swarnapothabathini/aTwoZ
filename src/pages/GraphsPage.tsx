import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Network,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  GRAPH_ALGORITHM_MATRIX,
  GRAPH_CATEGORIES,
  GRAPH_TOPICS,
  type GraphCategory,
} from '../data/graphsData';
import { GraphDiagram } from '../components/theory/GraphsVisuals';
import { CodeBlock } from '../components/code/CodeBlock';

export const GraphsPage: React.FC = () => {
  const [activeCat, setActiveCat] = useState<'all' | GraphCategory>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = 'Graphs & Advanced Graphs Mastery — DSA MASTERY';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filtered = GRAPH_TOPICS.filter((item) => {
    const matchCat = activeCat === 'all' || item.category === activeCat;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.intuition.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Network className="h-4 w-4" />
              <span>Graphs &amp; Advanced</span>
            </div>
            <div className="space-y-1">
              <a
                href="#matrix"
                className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/60"
              >
                Algorithm Cheat Sheet
              </a>
              <a
                href="#kruskal-vs-prim"
                className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/60"
              >
                Kruskal vs Prim’s MST
              </a>
            </div>
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                All Subtopics &amp; Algorithms
              </div>
              <div className="mt-2 max-h-[58vh] space-y-1 overflow-y-auto pr-1">
                {GRAPH_TOPICS.map((t) => (
                  <a
                    key={t.id}
                    href={`#${t.id}`}
                    onClick={() => setActiveCat('all')}
                    className="block truncate rounded-lg px-2.5 py-1.5 text-xs text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-300"
                  >
                    {t.title}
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
              <span>Complete Graph Theory &amp; Algorithms Playbook</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Graphs &amp; Advanced Graphs Mastery
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Deep-dive sections for every graph subtopic and algorithm—from Adjacency Lists, BFS/DFS, 0-1 BFS, Bipartite, and Topological Sort to Shortest Paths (Dijkstra, Bellman-Ford, Floyd-Warshall), Minimum Spanning Trees (Kruskal, Prim, DSU), and Advanced Graphs (Tarjan Bridges &amp; Articulation Points, Kosaraju SCC, Hierholzer Eulerian Path, and Edmonds-Karp Max Flow).
            </p>

            {/* Filter Tabs & Search */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {GRAPH_CATEGORIES.map((cat) => (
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
                  placeholder="Search algorithm..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </section>

          {/* Master Algorithm Comparison Matrix */}
          <section id="matrix" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Master Graph Algorithms Cheat Sheet
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2.5">Algorithm</th>
                    <th className="px-3 py-2.5">Time</th>
                    <th className="px-3 py-2.5">Space</th>
                    <th className="px-3 py-2.5">Neg Weights?</th>
                    <th className="px-3 py-2.5">Best Use Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {GRAPH_ALGORITHM_MATRIX.map((row) => (
                    <tr key={row.algorithm} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-semibold text-slate-900 dark:text-white">{row.algorithm}</td>
                      <td className="px-3 py-2 font-mono font-bold text-indigo-600 dark:text-indigo-400">{row.time}</td>
                      <td className="px-3 py-2 font-mono text-slate-600 dark:text-slate-300">{row.space}</td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.negativeWeights}</td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{row.useCase}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Kruskal vs Prim Comparison */}
          <section id="kruskal-vs-prim" className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 space-y-3 dark:border-emerald-900/60 dark:bg-emerald-950/20">
            <div className="flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Kruskal’s vs Prim’s MST — Which Should You Pick?
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 text-xs sm:text-sm">
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-bold text-indigo-600 dark:text-indigo-400">Kruskal’s Algorithm — O(E log E)</div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
                  <li>Works on an <strong>Edge List</strong> + <strong>DSU</strong>.</li>
                  <li>Best for <strong>sparse graphs</strong> (E ≈ V) or when edges are already given as a list.</li>
                  <li>Can naturally build a Minimum Spanning Forest on disconnected graphs.</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-bold text-emerald-600 dark:text-emerald-400">Prim’s Algorithm — O((V + E) log V)</div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
                  <li>Works on an <strong>Adjacency List</strong> + <strong>Min-Heap</strong>.</li>
                  <li>Best for <strong>dense graphs</strong> (E ≈ V²); O(V²) array version beats Kruskal on complete graphs.</li>
                  <li>Grows a single connected tree from a chosen starting vertex.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Detailed Subtopic & Algorithm Cards */}
          {filtered.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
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
              </div>

              {/* Intuition + SVG Diagram */}
              <div className="grid gap-4 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.intuition}</p>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Key Rules &amp; Invariants</div>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {item.keyRules.map((rule) => (
                        <li key={rule} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="lg:col-span-5 flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <GraphDiagram kind={item.visualKind} />
                </div>
              </div>

              {/* Step-by-step Dry Run */}
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 dark:border-indigo-950 dark:bg-indigo-950/20">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Step-by-Step Dry Run
                </div>
                <div className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                  Input: {item.dryRun.input}
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                  {item.dryRun.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="mt-2 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Output: {item.dryRun.output}
                </div>
              </div>

              {/* Complete C++17 Implementation */}
              <CodeBlock code={item.code} title={item.codeTitle} />

              {/* Common Pitfalls */}
              <div className="rounded-xl bg-rose-50/70 p-3.5 dark:bg-rose-950/20">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Common Pitfalls</span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                  {item.pitfalls.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          {/* Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Want to practice Graph problems or visualize BFS/DFS/Dijkstra live?
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/visualizer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Open Visualizer
              </Link>
              <Link
                to="/learn/graphs"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Graph Theory &amp; Practice Problems <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
