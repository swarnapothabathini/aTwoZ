import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  Flame,
  GitFork,
  Globe,
  Layers,
  Network,
  Sparkles,
  Target,
  Terminal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TOPICS, getTopicById } from '../data/topics';
import { ALL_PROBLEMS } from '../data/problems';
import { UI_TEXT } from '../i18n/translations';
import { DifficultyBadge } from '../components/common/DifficultyBadge';

const METHODOLOGY = [
  { step: 'Concept', desc: 'Beginner-friendly theory & real-world analogy' },
  { step: 'Understand', desc: 'Internal working & memory layout' },
  { step: 'Visualize', desc: 'Interactive step-by-step algorithm visualizers' },
  { step: 'Implement', desc: 'Clean C++17 code with line-by-line guide' },
  { step: 'Practice', desc: 'Striver A2Z Sheet & Track B problems' },
  { step: 'Optimize', desc: 'Brute → Better → Optimal progression' },
  { step: 'Interview', desc: 'Edge cases, dry runs & follow-ups' },
];

export const HomePage: React.FC = () => {
  const { language, progress, streak } = useApp();

  useEffect(() => {
    document.title = 'DSA MASTERY — Learn DSA from Zero. Build Logic. Become Interview Ready.';
  }, []);

  const totalTopics = TOPICS.length;
  const totalProblems = ALL_PROBLEMS.length;
  const completedCount = ALL_PROBLEMS.filter(
    (p) => progress.statuses[p.id] === 'completed'
  ).length;
  const progressPct = totalProblems
    ? Math.round((completedCount / totalProblems) * 100)
    : 0;

  const recentTopics = progress.recentTopics
    .map((id) => getTopicById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  // Recommended next topic: first topic with incomplete problems, or basics
  const recommendedTopic =
    TOPICS.find((t) => {
      const probs = ALL_PROBLEMS.filter((p) => p.topicId === t.id);
      return probs.some((p) => progress.statuses[p.id] !== 'completed');
    }) || TOPICS[0];

  const popularInterview = ALL_PROBLEMS.filter(
    (p) => p.track !== 'striver-a2z' || p.difficulty === 'Medium'
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-14">
      {/* Hero */}
      <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>English &amp; తెలుగు Bilingual C++ DSA Platform</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            {UI_TEXT.hero.heading[language]}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {UI_TEXT.hero.description[language]}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <BookOpen className="h-4 w-4" />
              {UI_TEXT.hero.startLearning[language]}
            </Link>
            <Link
              to="/striver-a2z"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Layers className="h-4 w-4 text-indigo-500" />
              {UI_TEXT.hero.exploreStriver[language]}
            </Link>
            <Link
              to="/practice"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Code2 className="h-4 w-4 text-emerald-500" />
              {UI_TEXT.hero.practiceProblems[language]}
            </Link>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-100 pt-8 sm:grid-cols-4 dark:border-slate-800">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Compass className="h-4 w-4 text-indigo-500" />
              {UI_TEXT.common.totalTopics[language]}
            </div>
            <div className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">{totalTopics}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Code2 className="h-4 w-4 text-sky-500" />
              {UI_TEXT.common.totalProblems[language]}
            </div>
            <div className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">{totalProblems}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              {UI_TEXT.common.completedProblems[language]}
            </div>
            <div className="mt-1.5 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{completedCount}</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Flame className="h-4 w-4 text-amber-500" />
              {UI_TEXT.common.learningProgress[language]}
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">{progressPct}%</span>
              <span className="text-xs text-slate-500">({streak}d streak)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended & Recent + Popular */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Target className="h-4 w-4" />
            Recommended Next Topic
          </div>
          <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
            Step {recommendedTopic.stepNumber}: {recommendedTopic.title[language] || recommendedTopic.title.en}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {recommendedTopic.shortDesc[language] || recommendedTopic.shortDesc.en}
          </p>
          <Link
            to={`/learn/${recommendedTopic.id}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Start Topic Theory <ArrowRight className="h-4 w-4" />
          </Link>

          {recentTopics.length > 0 && (
            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500">Recently Visited</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {recentTopics.map((t) => (
                  <Link
                    key={t.id}
                    to={`/learn/${t.id}`}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {t.title.en}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Popular Interview Questions
            </h2>
            <Link to="/interview-prep" className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              View Track B →
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {popularInterview.map((p) => (
              <Link
                key={p.id}
                to={`/problem/${p.id}`}
                className="group rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/30 dark:border-slate-800 dark:hover:border-indigo-800 dark:hover:bg-indigo-950/20"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-slate-400">{p.id}</span>
                  <DifficultyBadge difficulty={p.difficulty} />
                </div>
                <div className="mt-1.5 font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {p.title}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {p.tags.slice(0, 3).join(' • ')}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mastery Modules & Core CS Hub */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Deep-Dive Mastery Modules &amp; Core CS
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Dedicated interactive guides with SVG diagrams, multi-language code, and interview cheatsheets.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: '/time-complexity', title: 'Time Complexity', desc: 'All 15 classes O(1)–O(n!), Master Theorem & 1-Sec Simulator', badge: '15 Classes', icon: Clock, color: 'text-indigo-500' },
            { to: '/trees', title: 'Trees & Advanced Trees', desc: 'BT, BST, AVL, Red-Black, Heap, Trie, Segment, Fenwick, B+ Tree', badge: '14 Trees • 4 Langs', icon: GitFork, color: 'text-emerald-500' },
            { to: '/stacks-queues', title: 'Stacks & Queues', desc: 'LIFO, Circular Queue, Deque, Monotonic Patterns & 12 Problems', badge: '12 Problems', icon: Layers, color: 'text-sky-500' },
            { to: '/graphs', title: 'Graphs & Advanced Graphs', desc: 'BFS/DFS, Dijkstra, Bellman-Ford, Kruskal, Prim, Tarjan, Max Flow', badge: '15 Algorithms', icon: Network, color: 'text-amber-500' },
            { to: '/database', title: 'Core CS: Database (DBMS)', desc: 'Intro, ER, SQL Joins/Window, 1NF–BCNF, B+ Tree, ACID, MVCC, CAP', badge: '16 Sections', icon: Database, color: 'text-purple-500' },
            { to: '/os', title: 'Core CS: Operating Systems', desc: 'Dual-Mode, Syscalls, Scheduling, Mutex, Deadlocks, Paging, Linux', badge: '10 Sections', icon: Cpu, color: 'text-rose-500' },
            { to: '/cn', title: 'Core CS: Computer Networks', desc: 'OSI/TCP-IP, CIDR, TCP 3-Way, DNS, HTTP/3, TLS 1.3, LB & CDN', badge: '10 Sections', icon: Globe, color: 'text-cyan-500' },
            { to: '/interview-prep', title: 'STL, Java & 16 Patterns', desc: 'Complete C++ STL, Java Collections & 16 Coding Patterns Playbook', badge: 'Cheat Sheets', icon: Sparkles, color: 'text-teal-500' },
            { to: '/code-visualizer', title: 'Code Studio & Visualizer', desc: 'Breakpoints, Recursion Call Stack, 2D DP, Grid A* & Sorting Race', badge: 'Interactive', icon: Terminal, color: 'text-indigo-600' },
          ].map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.to}
                to={mod.to}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-800"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Icon className={`h-5 w-5 ${mod.color}`} />
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {mod.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Explore Module</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Learning Methodology */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              7-Step Mastery Methodology
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Concept → Understand → Visualize → Implement → Practice → Optimize → Interview
            </p>
          </div>
          <Link
            to="/visualizer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            <Cpu className="h-4 w-4" /> Open DSA Visualizer
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {METHODOLOGY.map((m, idx) => (
            <div key={m.step} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">0{idx + 1}</div>
              <div className="mt-1 font-bold text-slate-900 dark:text-white">{m.step}</div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visual 18-Step Roadmap */}
      <section>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Complete 18-Step DSA Roadmap
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Follow the verified Striver A2Z topic sequence from absolute basics to advanced algorithms.
            </p>
          </div>
          <Link to="/striver-a2z" className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Full Sheet →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => {
            const topicProbs = ALL_PROBLEMS.filter((p) => p.topicId === topic.id);
            const done = topicProbs.filter((p) => progress.statuses[p.id] === 'completed').length;
            return (
              <Link
                key={topic.id}
                to={`/learn/${topic.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-800"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      Step {topic.stepNumber}
                    </span>
                    <span className="text-xs text-slate-500">~{topic.estimatedHours}h</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {topic.title[language] || topic.title.en}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {topic.shortDesc[language] || topic.shortDesc.en}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <span className="text-slate-500">
                    {done}/{topicProbs.length} problems solved
                  </span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">Learn →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
