import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, Code2, Sparkles, Terminal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_PROBLEMS } from '../data/problems';
import { DifficultyBadge } from '../components/common/DifficultyBadge';
import { CodeBlock } from '../components/code/CodeBlock';
import type { TrackId } from '../types/dsa';

const STL_GUIDE = [
  {
    name: 'vector<int> & sort',
    desc: 'Dynamic contiguous array with O(1) amortized push_back. Custom comparator sorting in O(n log n).',
    code: `vector<int> v = {5, 2, 9, 1};
sort(v.begin(), v.end(), greater<int>()); // Descending`,
  },
  {
    name: 'unordered_map vs map',
    desc: 'unordered_map gives O(1) average hash lookup; map uses a Red-Black Tree for O(log n) sorted keys.',
    code: `unordered_map<int, int> freq;
for (int x : arr) freq[x]++;`,
  },
  {
    name: 'priority_queue (Heap)',
    desc: 'Default is Max-Heap; pass greater<T> for Min-Heap. Essential for Top-K & Dijkstra.',
    code: `priority_queue<int, vector<int>, greater<int>> minH;`,
  },
  {
    name: 'set / unordered_set',
    desc: 'Stores unique keys. std::set supports lower_bound() in O(log n).',
    code: `set<int> s = {10, 20, 30};
auto it = s.lower_bound(15); // points to 20`,
  },
];

const DSA_PATTERNS = [
  { title: 'Two Pointers & Sliding Window', topics: 'Arrays, Strings', complexity: 'O(n) time, O(1) space' },
  { title: 'Binary Search on Answers', topics: 'Monotonic Optimization', complexity: 'O(n log R)' },
  { title: 'Fast & Slow Pointers', topics: 'Linked Lists, Cycles', complexity: 'O(n) time, O(1) space' },
  { title: 'Monotonic Stack / Deque', topics: 'Next Greater, Sliding Max', complexity: 'O(n) amortized' },
  { title: 'Top-K / Two Heaps', topics: 'Streams, Scheduling', complexity: 'O(n log k)' },
  { title: 'BFS / DFS / Topo Sort / DSU', topics: 'Graphs, Grids', complexity: 'O(V + E)' },
  { title: 'Pick/Not-Pick & State DP', topics: 'Recursion, Knapsack, LCS', complexity: 'O(states × transitions)' },
];

const COLLECTION_TABS: Array<{ id: TrackId; label: string }> = [
  { id: 'company-interview', label: 'Company Interview (D)' },
  { id: 'leetcode-extra', label: 'LeetCode Extra (B)' },
  { id: 'gfg-extra', label: 'GeeksforGeeks Extra (C)' },
  { id: 'advanced-challenges', label: 'Advanced Challenges (E)' },
];

export const InterviewPrepPage: React.FC = () => {
  const { progress } = useApp();
  const [activeTab, setActiveTab] = useState<'problems' | 'patterns' | 'stl'>('problems');
  const [collection, setCollection] = useState<'all' | TrackId>('all');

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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DSA_PATTERNS.map((pat) => (
            <div key={pat.title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                <Code2 className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">{pat.topics}</span>
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">{pat.title}</h3>
              <div className="mt-2 inline-block rounded-md bg-slate-100 px-2 py-1 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {pat.complexity}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'stl' && (
        <div className="space-y-4">
          {STL_GUIDE.map((item) => (
            <div key={item.name} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-indigo-500" />
                <h3 className="font-bold text-slate-900 dark:text-white">{item.name}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              <CodeBlock code={item.code} title={item.name} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
