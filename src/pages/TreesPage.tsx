import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  GitFork,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  TREE_CATEGORIES,
  TREE_COMPARISON_MATRIX,
  TREE_TOPICS_PART_1,
  type TreeCategory,
} from '../data/treesData';
import { TREE_TOPICS_PART_2 } from '../data/treesDataPart2';
import { TreeDiagram } from '../components/theory/TreesVisuals';
import { CodeBlock } from '../components/code/CodeBlock';

type ImplLang = 'cpp' | 'java' | 'python' | 'javascript';

const LANG_LABELS: Record<ImplLang, string> = {
  cpp: 'C++17',
  java: 'Java',
  python: 'Python',
  javascript: 'JavaScript',
};

const ALL_TREE_TOPICS = [...TREE_TOPICS_PART_1, ...TREE_TOPICS_PART_2];

export const TreesPage: React.FC = () => {
  const [activeCat, setActiveCat] = useState<'all' | TreeCategory>('all');
  const [query, setQuery] = useState('');
  const [globalLang, setGlobalLang] = useState<ImplLang>('cpp');
  const [cardLangs, setCardLangs] = useState<Record<string, ImplLang>>({});

  useEffect(() => {
    document.title = 'Complete Trees & Advanced Trees Guide — DSA MASTERY';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filtered = ALL_TREE_TOPICS.filter((item) => {
    const matchCat = activeCat === 'all' || item.category === activeCat;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q);
    return matchCat && matchQuery;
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
              <GitFork className="h-4 w-4" />
              <span>Trees Mastery (14 Topics)</span>
            </div>
            <a
              href="#tree-matrix"
              className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/60"
            >
              Tree Comparison Matrix
            </a>
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                All Tree Structures
              </div>
              <div className="mt-2 max-h-[60vh] space-y-1 overflow-y-auto pr-1">
                {ALL_TREE_TOPICS.map((t) => (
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
              <span>Complete Tree Data Structures Reference</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Trees &amp; Advanced Tree Data Structures
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every tree data structure explained in full depth: formal definition, key concepts, visual SVG diagram, language-agnostic pseudocode, and complete implementations in{' '}
              <strong>C++17, Java, Python, and JavaScript</strong>.
            </p>

            {/* Controls: Category Filter, Search, Global Language Switcher */}
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {TREE_CATEGORIES.map((cat) => (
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
                    placeholder="Search AVL, Trie, Segment..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <Code2 className="h-3.5 w-3.5" /> Default Implementation Language:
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

          {/* Master Tree Comparison Matrix */}
          <section id="tree-matrix" className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Tree Data Structures Comparison Matrix
              </h2>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2.5">Tree Structure</th>
                    <th className="px-3 py-2.5">Search / Query</th>
                    <th className="px-3 py-2.5">Insert / Update</th>
                    <th className="px-3 py-2.5">Delete</th>
                    <th className="px-3 py-2.5">Balanced?</th>
                    <th className="px-3 py-2.5">Primary Use Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {TREE_COMPARISON_MATRIX.map((row) => (
                    <tr key={row.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-semibold text-slate-900 dark:text-white">{row.name}</td>
                      <td className="px-3 py-2 font-mono text-indigo-600 dark:text-indigo-400">{row.search}</td>
                      <td className="px-3 py-2 font-mono text-emerald-600 dark:text-emerald-400">{row.insert}</td>
                      <td className="px-3 py-2 font-mono text-slate-600 dark:text-slate-300">{row.delete}</td>
                      <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.balanced}</td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{row.useCase}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Detailed Cards for Every Tree */}
          {filtered.map((item) => {
            const activeLang = cardLangs[item.id] ?? globalLang;
            return (
              <article
                key={item.id}
                id={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                {/* Title & Badges */}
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

                {/* Definition + SVG Visual */}
                <div className="grid gap-4 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <div className="rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                      <span className="font-bold text-slate-900 dark:text-white">Definition: </span>
                      {item.definition}
                    </div>
                    <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Key Concepts &amp; Properties
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                        {item.keyConcepts.map((kc) => (
                          <li key={kc} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            <span>{kc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                    <TreeDiagram kind={item.visualKind} />
                  </div>
                </div>

                {/* Pseudocode */}
                <div className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Pseudocode
                  </div>
                  <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800">
                    {item.pseudocode}
                  </pre>
                </div>

                {/* Multi-Language Implementation Tabs */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Implementation in Different Languages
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

                {/* Applications & Pitfalls */}
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl bg-emerald-50/70 p-3.5 dark:bg-emerald-950/20">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300">Real-World Applications</div>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                      {item.applications.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-rose-50/70 p-3.5 dark:bg-rose-950/20">
                    <div className="flex items-center gap-1 font-bold text-rose-800 dark:text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5" /> Common Pitfalls
                    </div>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                      {item.pitfalls.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Footer CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Practice Binary Tree, BST, Heap &amp; Trie problems next!
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/learn/trees"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Binary Tree Theory &amp; Problems
              </Link>
              <Link
                to="/learn/bst"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                BST Theory &amp; Problems <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
