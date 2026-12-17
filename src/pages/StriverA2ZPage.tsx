import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ChevronDown, ChevronRight, Circle, Clock, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TOPICS } from '../data/topics';
import { STRIVER_PROBLEMS } from '../content/striver';
import { DifficultyBadge } from '../components/common/DifficultyBadge';

export const StriverA2ZPage: React.FC = () => {
  const { language, progress, setProblemStatus } = useApp();
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    TOPICS.slice(0, 4).forEach((t) => (init[t.id] = true));
    return init;
  });

  useEffect(() => {
    document.title = 'Striver A2Z DSA Sheet (Track A) — DSA MASTERY';
  }, []);

  const total = STRIVER_PROBLEMS.length;
  const completed = STRIVER_PROBLEMS.filter((p) => progress.statuses[p.id] === 'completed').length;
  const overallPct = total ? Math.round((completed / total) * 100) : 0;

  const toggle = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              Track A • Official 18-Step Hierarchy
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              Striver A2Z DSA Sheet
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Core verified problems organized in exact A2Z step order. Click any problem for its full Brute → Better → Optimal C++ learning page.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-slate-50 p-4 text-center sm:min-w-[180px] dark:bg-slate-800/60">
            <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">{overallPct}%</div>
            <div className="text-xs text-slate-500">{completed} / {total} Completed</div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div className="h-full bg-indigo-600 transition-all" style={{ width: `${overallPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {TOPICS.map((topic) => {
          const probs = STRIVER_PROBLEMS.filter((p) => p.topicId === topic.id).sort((a, b) => a.order - b.order);
          const done = probs.filter((p) => progress.statuses[p.id] === 'completed').length;
          const easy = probs.filter((p) => p.difficulty === 'Easy').length;
          const med = probs.filter((p) => p.difficulty === 'Medium').length;
          const hard = probs.filter((p) => p.difficulty === 'Hard').length;
          const pct = probs.length ? Math.round((done / probs.length) * 100) : 0;
          const isOpen = !!expanded[topic.id];

          return (
            <div key={topic.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70">
              <button
                type="button"
                onClick={() => toggle(topic.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {isOpen ? <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" /> : <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />}
                  <span className="rounded-lg bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    Step {topic.stepNumber}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-bold text-slate-900 dark:text-white">
                      {topic.title[language] || topic.title.en}
                    </div>
                    <div className="text-xs text-slate-500">
                      {probs.length} problems • {easy}E / {med}M / {hard}H
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <Link
                    to={`/learn/${topic.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-indigo-500" /> Theory
                  </Link>
                  <div className="w-24 text-right">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">{done}/{probs.length} ({pct}%)</div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 divide-y divide-slate-100 dark:border-slate-800 dark:divide-slate-800">
                  {probs.map((p) => {
                    const st = progress.statuses[p.id] || 'pending';
                    return (
                      <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                        <div className="flex items-center gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              setProblemStatus(p.id, st === 'completed' ? 'pending' : 'completed')
                            }
                            aria-label={`Toggle completion for ${p.title}`}
                            className="shrink-0"
                          >
                            {st === 'completed' ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            ) : st === 'revision' ? (
                              <Clock className="h-5 w-5 text-amber-500" />
                            ) : (
                              <Circle className="h-5 w-5 text-slate-300 hover:text-indigo-500 dark:text-slate-700" />
                            )}
                          </button>
                          <Link
                            to={`/problem/${p.id}`}
                            className="font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
                          >
                            {p.title}
                          </Link>
                        </div>

                        <div className="flex items-center gap-3">
                          <DifficultyBadge difficulty={p.difficulty} />
                          <a
                            href={p.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-600"
                            title={`Practice on ${p.source}`}
                          >
                            {p.source} <ExternalLink className="h-3 w-3" />
                          </a>
                          <Link
                            to={`/problem/${p.id}`}
                            className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                          >
                            Solve →
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
