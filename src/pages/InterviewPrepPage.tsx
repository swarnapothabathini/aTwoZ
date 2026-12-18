import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, Code2, Search, Sparkles, Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_PROBLEMS } from '../data/problems';
import { DifficultyBadge } from '../components/common/DifficultyBadge';
import { CodeBlock } from '../components/code/CodeBlock';
import {
  STL_CATEGORIES,
  STL_COMPLEXITY_TABLE,
  STL_ITEMS,
  type StlCategory,
} from '../data/stlCheatSheetData';
import {
  JAVA_COL_CATEGORIES,
  JAVA_COL_ITEMS,
  JAVA_COMPLEXITY_TABLE,
  type JavaColCategory,
} from '../data/javaCollectionsData';
import {
  DSA_PATTERNS_FULL,
  PATTERN_CATEGORIES,
  type PatternCategory,
} from '../data/dsaPatternsData';
import type { TrackId } from '../types/dsa';

const COLLECTION_TABS: Array<{ id: TrackId; label: string }> = [
  { id: 'company-interview', label: 'Company Interview (D)' },
  { id: 'leetcode-extra', label: 'LeetCode Extra (B)' },
  { id: 'gfg-extra', label: 'GeeksforGeeks Extra (C)' },
  { id: 'advanced-challenges', label: 'Advanced Challenges (E)' },
];

export const InterviewPrepPage: React.FC = () => {
  const { progress } = useApp();
  const [activeTab, setActiveTab] = useState<'problems' | 'patterns' | 'stl' | 'java'>('problems');
  const [collection, setCollection] = useState<'all' | TrackId>('all');
  const [stlCat, setStlCat] = useState<'all' | StlCategory>('all');
  const [stlQuery, setStlQuery] = useState('');
  const [javaCat, setJavaCat] = useState<'all' | JavaColCategory>('all');
  const [javaQuery, setJavaQuery] = useState('');
  const [patCat, setPatCat] = useState<'all' | PatternCategory>('all');
  const [patQuery, setPatQuery] = useState('');

  useEffect(() => {
    document.title = 'Interview Preparation & Collections B–E — DSA MASTERY';
  }, []);

  const extraProblems = ALL_PROBLEMS.filter((p) => {
    if (p.track === 'striver-a2z') return false;
    if (collection !== 'all' && p.track !== collection) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
          <Briefcase className="h-3.5 w-3.5" /> Collections B–E • Separate from Striver A2Z
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          Technical Interview Preparation
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Separate collections for Additional LeetCode, GeeksforGeeks, Company-Oriented Interview Questions, and Advanced Challenges, plus DSA Patterns &amp; C++ STL mastery.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: 'problems', label: 'Problem Collections (B–E)' },
            { id: 'patterns', label: 'Frequently Tested Patterns' },
            { id: 'stl', label: 'C++ STL Cheat Sheet' },
            { id: 'java', label: 'Java Collections Cheat Sheet' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'problems' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCollection('all')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                collection === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              All Collections ({ALL_PROBLEMS.filter((p) => p.track !== 'striver-a2z').length})
            </button>
            {COLLECTION_TABS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCollection(c.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  collection === c.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {extraProblems.map((p) => {
              const done = progress.statuses[p.id] === 'completed';
              return (
                <Link
                  key={p.id}
                  to={`/problem/${p.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-800"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
                        <Sparkles className="h-3 w-3" /> {p.interviewBadge || p.source}
                      </span>
                      <DifficultyBadge difficulty={p.difficulty} />
                    </div>
                    <h2 className="mt-3 flex items-center gap-2 text-lg font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {done && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                      {p.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                      {p.statement.summary.en}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                    <span className="text-slate-500">{p.tags.join(' • ')}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                      Study <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'patterns' && (
        <div className="space-y-5">
          {/* Pattern Filter & Search */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {PATTERN_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPatCat(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      patCat === cat.id
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={patQuery}
                  onChange={(e) => setPatQuery(e.target.value)}
                  placeholder="Search Sliding Window, DP, DSU..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {DSA_PATTERNS_FULL.filter((pat) => {
            const catOk = patCat === 'all' || pat.category === patCat;
            const q = patQuery.trim().toLowerCase();
            const qOk =
              !q ||
              pat.title.toLowerCase().includes(q) ||
              pat.topics.toLowerCase().includes(q) ||
              pat.intuition.toLowerCase().includes(q) ||
              pat.classicProblems.some((cp) => cp.toLowerCase().includes(q));
            return catOk && qOk;
          }).map((pat) => (
            <div key={pat.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-lg bg-indigo-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    {pat.number}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{pat.title}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <Code2 className="h-3 w-3" /> {pat.topics}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {pat.timeComplexity} | Space {pat.spaceComplexity}
                  </span>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-12">
                <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    When to Use (Trigger Signals)
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
                    {pat.triggerSignals.map((sig) => (
                      <li key={sig}>{sig}</li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-6 rounded-xl bg-slate-50 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                  <span className="font-bold text-slate-900 dark:text-white">Core Idea: </span>
                  {pat.intuition}
                </div>
              </div>

              <CodeBlock code={pat.templateCode} title={pat.templateTitle} />

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold text-slate-600 dark:text-slate-400">Must-Solve Problems:</span>
                {pat.classicProblems.map((cp) => (
                  <span
                    key={cp}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {cp}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'stl' && (
        <div className="space-y-5">
          {/* STL Filter & Search */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {STL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setStlCat(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      stlCat === cat.id
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={stlQuery}
                  onChange={(e) => setStlQuery(e.target.value)}
                  placeholder="Search stack, pair, iterator..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Quick Complexity Reference Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2">Container</th>
                    <th className="px-3 py-2">Access</th>
                    <th className="px-3 py-2">Insert (End)</th>
                    <th className="px-3 py-2">Insert (Mid)</th>
                    <th className="px-3 py-2">Search</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
                  {STL_COMPLEXITY_TABLE.map((r) => (
                    <tr key={r.container} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-bold text-indigo-600 dark:text-indigo-400">{r.container}</td>
                      <td className="px-3 py-2">{r.access}</td>
                      <td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">{r.insertEnd}</td>
                      <td className="px-3 py-2">{r.insertMid}</td>
                      <td className="px-3 py-2">{r.search}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* STL Container & Utility Cards */}
          {STL_ITEMS.filter((item) => {
            const catOk = stlCat === 'all' || item.category === stlCat;
            const q = stlQuery.trim().toLowerCase();
            const qOk =
              !q ||
              item.name.toLowerCase().includes(q) ||
              item.desc.toLowerCase().includes(q) ||
              item.header.toLowerCase().includes(q);
            return catOk && qOk;
          }).map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-indigo-500" />
                  <h3 className="font-bold text-slate-900 dark:text-white">{item.name}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.header}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {item.complexity}
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              <CodeBlock code={item.code} title={item.name} />
              <div className="rounded-xl bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                <span className="font-bold">Interview Tip: </span>
                {item.tip}
              </div>
            </div>
          ))}
        </div>
      )}
      {activeTab === 'java' && (
        <div className="space-y-5">
          {/* Java Filter & Search */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {JAVA_COL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setJavaCat(cat.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      javaCat === cat.id
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={javaQuery}
                  onChange={(e) => setJavaQuery(e.target.value)}
                  placeholder="Search HashMap, TreeSet, ArrayDeque..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Java Complexity Reference Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2">Collection</th>
                    <th className="px-3 py-2">Get / Peek</th>
                    <th className="px-3 py-2">Add / Offer / Put</th>
                    <th className="px-3 py-2">Remove / Poll</th>
                    <th className="px-3 py-2">Contains / Search</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
                  {JAVA_COMPLEXITY_TABLE.map((r) => (
                    <tr key={r.collection} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-bold text-indigo-600 dark:text-indigo-400">{r.collection}</td>
                      <td className="px-3 py-2">{r.getPeek}</td>
                      <td className="px-3 py-2 text-emerald-600 dark:text-emerald-400">{r.addOffer}</td>
                      <td className="px-3 py-2">{r.removePoll}</td>
                      <td className="px-3 py-2">{r.containsSearch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Java Collection Cards */}
          {JAVA_COL_ITEMS.filter((item) => {
            const catOk = javaCat === 'all' || item.category === javaCat;
            const q = javaQuery.trim().toLowerCase();
            const qOk =
              !q ||
              item.name.toLowerCase().includes(q) ||
              item.desc.toLowerCase().includes(q) ||
              item.methods.some((m) => m.method.toLowerCase().includes(q));
            return catOk && qOk;
          }).map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-indigo-500" />
                  <h3 className="font-bold text-slate-900 dark:text-white">{item.name}</h3>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.pkg}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {item.complexity}
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>

              {/* All Methods Reference */}
              <div className="grid gap-2 sm:grid-cols-2">
                {item.methods.map((m) => (
                  <div key={m.method} className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/40">
                    <div className="flex items-center justify-between gap-2 font-mono">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{m.method}</span>
                      <span className="shrink-0 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">{m.complexity}</span>
                    </div>
                    <div className="mt-1 text-slate-600 dark:text-slate-300">{m.desc}</div>
                  </div>
                ))}
              </div>

              <CodeBlock code={item.code} language="java" title={item.name} />
              <div className="rounded-xl bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                <span className="font-bold">Interview Tip: </span>
                {item.tip}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
