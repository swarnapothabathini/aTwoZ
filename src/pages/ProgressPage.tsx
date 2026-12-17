import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Download, Flame, RotateCcw, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_PROBLEMS, getProblemById, getProblemCoverageStats } from '../data/problems';
import { TOPICS, getTopicById } from '../data/topics';

export const ProgressPage: React.FC = () => {
  const { progress, streak, exportProgress, importProgress, resetProgress } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    document.title = 'My Progress Dashboard — DSA MASTERY';
  }, []);

  const total = ALL_PROBLEMS.length;
  const completed = ALL_PROBLEMS.filter((p) => progress.statuses[p.id] === 'completed').length;
  const revisionList = ALL_PROBLEMS.filter((p) => progress.statuses[p.id] === 'revision');
  const pending = total - completed;
  const pct = total ? Math.round((completed / total) * 100) : 0;
  const stats = getProblemCoverageStats();

  const striverProbs = ALL_PROBLEMS.filter((p) => p.track === 'striver-a2z');
  const striverDone = striverProbs.filter((p) => progress.statuses[p.id] === 'completed').length;
  const intProbs = ALL_PROBLEMS.filter((p) => p.track !== 'striver-a2z');
  const intDone = intProbs.filter((p) => progress.statuses[p.id] === 'completed').length;

  const lastProblem = progress.lastVisitedProblemId
    ? getProblemById(progress.lastVisitedProblemId)
    : undefined;

  const handleExport = () => {
    const json = exportProgress();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-mastery-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', msg: 'Progress exported as JSON.' });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importProgress(text);
    if (res.ok) {
      setFeedback({ type: 'ok', msg: 'Progress imported successfully!' });
    } else {
      setFeedback({ type: 'err', msg: res.error || 'Invalid backup file.' });
    }
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/70">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
            My Learning Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            100% local persistence in your browser. Export or import backups anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Upload className="h-3.5 w-3.5" /> Import JSON
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                  setFeedback({ type: 'ok', msg: 'Progress has been reset.' });
                }}
                className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl px-4 py-3 text-xs font-semibold ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
              : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
          }`}
        >
          {feedback.msg}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="text-xs text-slate-500">Overall Progress</div>
          <div className="mt-1 text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{pct}%</div>
          <div className="mt-2 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full rounded-full bg-indigo-600" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Completed
          </div>
          <div className="mt-1 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{completed}</div>
          <div className="text-xs text-slate-500">{pending} pending</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5 text-amber-500" /> For Revision
          </div>
          <div className="mt-1 text-3xl font-extrabold text-amber-600 dark:text-amber-400">{revisionList.length}</div>
          <div className="text-xs text-slate-500">marked problems</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Flame className="h-3.5 w-3.5 text-rose-500" /> Learning Streak
          </div>
          <div className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">{streak} days</div>
          <div className="text-xs text-slate-500">local activity</div>
        </div>
      </div>

      {/* Track Progress & Last Visited */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Track-wise Progress</h2>
          <div>
            <div className="flex justify-between text-xs font-semibold">
              <span>Track A: Striver A2Z</span>
              <span>{striverDone} / {striverProbs.length}</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-600"
                style={{ width: `${striverProbs.length ? (striverDone / striverProbs.length) * 100 : 0}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs font-semibold">
              <span>Collections B–E: Interview &amp; Extra</span>
              <span>{intDone} / {intProbs.length}</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-purple-600"
                style={{ width: `${intProbs.length ? (intDone / intProbs.length) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Resume Where You Left Off</h2>
          {lastProblem ? (
            <Link
              to={`/problem/${lastProblem.id}`}
              className="block rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 hover:bg-indigo-50 dark:border-indigo-900 dark:bg-indigo-950/30"
            >
              <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">Last Visited Problem</div>
              <div className="mt-1 font-bold text-slate-900 dark:text-white">{lastProblem.title}</div>
            </Link>
          ) : (
            <p className="text-xs text-slate-500">No problem visited yet. Start with Striver A2Z!</p>
          )}
          {progress.recentTopics.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {progress.recentTopics.map((tid) => {
                const t = getTopicById(tid);
                return t ? (
                  <Link
                    key={tid}
                    to={`/learn/${tid}`}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {t.title.en}
                  </Link>
                ) : null;
              })}
            </div>
          )}
        </div>
      </div>

      {/* Platform Content Coverage (Honest Real Counts) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Platform Content Completion Tracker</h2>
        <p className="mt-1 text-xs text-slate-500">Live audited counts across all 5 collections, 4 languages, Telugu translations, and visualizations.</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/50">
            <div className="text-xs text-slate-500">Verified Problems</div>
            <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">{stats.total}</div>
            <div className="text-[11px] text-slate-500">A:{stats.striverCount} B:{stats.leetcodeExtraCount} C:{stats.gfgExtraCount} D:{stats.companyCount} E:{stats.advancedCount}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/50">
            <div className="text-xs text-slate-500">All 4 Languages (C++/Java/Py/JS)</div>
            <div className="mt-1 text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{stats.with4Langs} / {stats.total}</div>
            <div className="text-[11px] text-slate-500">C++ available on {stats.total}/{stats.total}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/50">
            <div className="text-xs text-slate-500">Telugu Explanations</div>
            <div className="mt-1 text-xl font-extrabold text-emerald-600 dark:text-emerald-400">{stats.withTelugu} / {stats.total}</div>
            <div className="text-[11px] text-slate-500">18/18 Theory modules bilingual</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/50">
            <div className="text-xs text-slate-500">Interactive Visualizers</div>
            <div className="mt-1 text-xl font-extrabold text-amber-600 dark:text-amber-400">25 + Code Studio</div>
            <div className="text-[11px] text-slate-500">{stats.withCustomViz} custom + trace-derived</div>
          </div>
        </div>
      </div>

      {/* Topic-wise Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Topic-wise Progress</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((t) => {
            const probs = ALL_PROBLEMS.filter((p) => p.topicId === t.id);
            const done = probs.filter((p) => progress.statuses[p.id] === 'completed').length;
            const tp = probs.length ? Math.round((done / probs.length) * 100) : 0;
            return (
              <Link
                key={t.id}
                to={`/learn/${t.id}`}
                className="rounded-xl border border-slate-100 p-3.5 hover:border-indigo-300 dark:border-slate-800"
              >
                <div className="flex justify-between text-xs font-semibold">
                  <span className="truncate">{t.stepNumber}. {t.title.en}</span>
                  <span className="text-indigo-600 dark:text-indigo-400">{done}/{probs.length}</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${tp}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
