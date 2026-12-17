import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  HelpCircle,
  List,
  Save,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_PROBLEMS, getProblemById, getProblemsByTopic } from '../data/problems';
import { getTopicById } from '../data/topics';
import { UI_TEXT } from '../i18n/translations';
import { BiText } from '../components/common/BiText';
import { DifficultyBadge } from '../components/common/DifficultyBadge';
import { MultiLangCodeTabs } from '../components/code/MultiLangCodeTabs';
import { ProblemVisualizer } from '../components/visualizer/ProblemVisualizer';
import type { ApproachDetail, ProblemVisualization, TrackId } from '../types/dsa';

const TRACK_LABELS: Record<TrackId, string> = {
  'striver-a2z': 'Track A: Striver A2Z',
  'leetcode-extra': 'Track B: LeetCode Extra',
  'gfg-extra': 'Track C: GeeksforGeeks Extra',
  'company-interview': 'Track D: Company Interview',
  'advanced-challenges': 'Track E: Advanced Challenges',
};

const ApproachCard: React.FC<{
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  fileSlug: string;
  approach: ApproachDetail;
}> = ({ id, badge, badgeColor, title, fileSlug, approach }) => {
  const { language } = useApp();
  return (
    <section
      id={id}
      className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeColor}`}>
            {badge}
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Time: {approach.timeComplexity}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Space: {approach.spaceComplexity}
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {UI_TEXT.sections.intuition[language]}
          </h3>
          <p className="mt-1">
            <BiText text={approach.intuition} showFallbackBadge />
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {UI_TEXT.sections.logic[language]}
          </h3>
          <p className="mt-1">
            <BiText text={approach.logic} showFallbackBadge />
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {UI_TEXT.sections.algorithm[language]}
          </h3>
          <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-xs sm:text-sm">
            {approach.algorithm.map((step, i) => (
              <li key={i} className="font-mono text-slate-700 dark:text-slate-300">
                {step}
              </li>
            ))}
          </ol>
        </div>

        <MultiLangCodeTabs approach={approach} titlePrefix={badge} fileSlug={fileSlug} />

        {approach.limitations && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
            <span className="font-semibold">{UI_TEXT.sections.limitations[language]}: </span>
            <BiText text={approach.limitations} />
          </div>
        )}

        {approach.correctnessProof && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
            <span className="font-semibold">Why Correct / Optimal: </span>
            <BiText text={approach.correctnessProof} />
          </div>
        )}
      </div>
    </section>
  );
};

export const ProblemPage: React.FC = () => {
  const { problemId } = useParams<{ problemId: string }>();
  const navigate = useNavigate();
  const {
    language,
    progress,
    setProblemStatus,
    setProblemNote,
    toggleBookmark,
    recordProblemVisit,
  } = useApp();

  const problem = problemId ? getProblemById(problemId) : undefined;
  const topic = problem ? getTopicById(problem.topicId) : undefined;

  const [noteDraft, setNoteDraft] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [readPct, setReadPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setReadPct(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (problem) {
      recordProblemVisit(problem.id);
      setNoteDraft(progress.notes[problem.id] || '');
      document.title = `${problem.title} — DSA MASTERY`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [problem?.id]);

  const trackProblems = useMemo(() => {
    if (!problem) return [];
    return ALL_PROBLEMS.filter((p) => p.track === problem.track);
  }, [problem]);

  const topicProblems = useMemo(() => {
    if (!problem) return [];
    return getProblemsByTopic(problem.topicId, problem.track);
  }, [problem]);

  const effectiveViz: ProblemVisualization | null = useMemo(() => {
    if (!problem) return null;
    if (problem.visualization) return problem.visualization;
    return {
      type: 'array',
      title: `${problem.title} — Execution Trace`,
      defaultInput: problem.dryRun.input,
      steps: problem.dryRun.rows.map((row, idx) => {
        const vars: Record<string, string> = {};
        problem.dryRun.headers.forEach((h, i) => {
          vars[h] = row[i] ?? '';
        });
        return {
          line: idx + 1,
          variables: vars,
          explanation: problem.dryRun.headers.map((h, i) => `${h}: ${row[i] ?? ''}`).join(' | '),
        };
      }),
    };
  }, [problem]);

  if (!problem) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Problem Not Found</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The requested problem ID does not exist.
        </p>
        <Link
          to="/practice"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Browse All Problems
        </Link>
      </div>
    );
  }

  const currentIdx = trackProblems.findIndex((p) => p.id === problem.id);
  const prevProblem = currentIdx > 0 ? trackProblems[currentIdx - 1] : null;
  const nextProblem =
    currentIdx >= 0 && currentIdx < trackProblems.length - 1
      ? trackProblems[currentIdx + 1]
      : null;

  const status = progress.statuses[problem.id] || 'pending';
  const topicCompleted = topicProblems.filter(
    (p) => progress.statuses[p.id] === 'completed'
  ).length;
  const topicPct = topicProblems.length
    ? Math.round((topicCompleted / topicProblems.length) * 100)
    : 0;

  const handleSaveNote = () => {
    setProblemNote(problem.id, noteDraft);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 1800);
  };

  const tocItems = [
    { id: 'statement', label: UI_TEXT.sections.problemStatement[language] },
    { id: 'prerequisites', label: UI_TEXT.sections.prerequisites[language] },
    { id: 'brute', label: UI_TEXT.sections.bruteForce[language] },
    { id: 'better', label: UI_TEXT.sections.betterApproach[language] },
    { id: 'optimal', label: UI_TEXT.sections.optimalApproach[language] },
    { id: 'code-explain', label: UI_TEXT.sections.codeExplanation[language] },
    { id: 'dry-run', label: UI_TEXT.sections.dryRun[language] },
    { id: 'visualization', label: 'Interactive Visualization' },
    { id: 'complexity', label: UI_TEXT.sections.complexity[language] },
    { id: 'interview', label: UI_TEXT.sections.interviewPrep[language] },
    { id: 'notes-section', label: UI_TEXT.common.personalNotes[language] },
  ];

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      {/* Breadcrumb & Mobile Sidebar Toggle */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <span>/</span>
          <Link
            to={problem.track === 'striver-a2z' ? '/striver-a2z' : '/interview-prep'}
            className="hover:text-indigo-600"
          >
            {TRACK_LABELS[problem.track]}
          </Link>
          <span>/</span>
          <Link to={`/learn/${problem.topicId}`} className="hover:text-indigo-600">
            {topic ? topic.title[language] || topic.title.en : problem.topicId}
          </Link>
          <span>/</span>
          <span className="font-medium text-slate-800 dark:text-slate-200">{problem.title}</span>
        </div>

        <button
          type="button"
          onClick={() => setMobileSidebarOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium lg:hidden dark:border-slate-800 dark:bg-slate-900"
        >
          <List className="h-3.5 w-3.5" />
          Topic Problems
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Topic Problem List */}
        <aside
          className={`${
            mobileSidebarOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-3 xl:col-span-2`}
        >
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {topic?.title.en || problem.topicId}
              </span>
              <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                {topicCompleted}/{topicProblems.length}
              </span>
            </div>
            <div className="max-h-[65vh] space-y-1 overflow-y-auto pr-1">
              {topicProblems.map((p) => {
                const st = progress.statuses[p.id] || 'pending';
                const active = p.id === problem.id;
                return (
                  <Link
                    key={p.id}
                    to={`/problem/${p.id}`}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs transition ${
                      active
                        ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {st === 'completed' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    ) : st === 'revision' ? (
                      <Clock className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    ) : (
                      <Circle className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    )}
                    <span className="truncate">{p.title}</span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 border-t border-slate-100 pt-2.5 dark:border-slate-800">
              <Link
                to={`/learn/${problem.topicId}`}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {UI_TEXT.common.backToTopic[language]}
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="space-y-6 lg:col-span-9 xl:col-span-8">
          {/* A. Problem Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {problem.id}
              </span>
              <DifficultyBadge difficulty={problem.difficulty} />
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                {TRACK_LABELS[problem.track]}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {problem.source}
              </span>
              {problem.interviewBadge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-0.5 font-medium text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
                  <Sparkles className="h-3 w-3" />
                  {problem.interviewBadge}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {problem.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setProblemStatus(problem.id, status === 'completed' ? 'pending' : 'completed')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    status === 'completed'
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {status === 'completed' ? UI_TEXT.common.completed[language] : UI_TEXT.common.markCompleted[language]}
                </button>

                <button
                  type="button"
                  onClick={() => setProblemStatus(problem.id, status === 'revision' ? 'pending' : 'revision')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    status === 'revision'
                      ? 'bg-amber-500 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-amber-50 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  {UI_TEXT.common.markRevision[language]}
                </button>

                <button
                  type="button"
                  onClick={() => toggleBookmark(problem.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    progress.bookmarks?.includes(problem.id)
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Bookmark className="h-4 w-4" />
                  {progress.bookmarks?.includes(problem.id) ? 'Bookmarked' : 'Bookmark'}
                </button>
              </div>

              <a
                href={problem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300"
              >
                Practice on {problem.source}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* B. Problem Statement */}
          <section id="statement" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {UI_TEXT.sections.problemStatement[language]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <BiText text={problem.statement.summary} showFallbackBadge />
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/60">
                <div className="font-semibold text-slate-500 uppercase">Given</div>
                <div className="mt-1 text-slate-800 dark:text-slate-200">
                  <BiText text={problem.statement.given} />
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/60">
                <div className="font-semibold text-slate-500 uppercase">Find</div>
                <div className="mt-1 text-slate-800 dark:text-slate-200">
                  <BiText text={problem.statement.find} />
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {problem.statement.examples.map((ex, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="font-semibold text-slate-700 dark:text-slate-200">Example {idx + 1}</div>
                  <div className="mt-1.5 font-mono text-slate-800 dark:text-slate-200">
                    <div><span className="text-slate-500">Input:</span> {ex.input}</div>
                    <div><span className="text-slate-500">Output:</span> {ex.output}</div>
                  </div>
                  <div className="mt-1.5 text-slate-600 dark:text-slate-400">
                    <BiText text={ex.explanation} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {problem.statement.constraints.map((c, i) => (
                <span key={i} className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {c}
                </span>
              ))}
            </div>
          </section>

          {/* C. Prerequisites */}
          <section id="prerequisites" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {UI_TEXT.sections.prerequisites[language]}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {problem.prerequisites.map((tid) => {
                const t = getTopicById(tid);
                return (
                  <Link
                    key={tid}
                    to={`/learn/${tid}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {t ? t.title[language] || t.title.en : tid}
                  </Link>
                );
              })}
            </div>
          </section>

          {/* D. Brute Force */}
          <ApproachCard
            id="brute"
            badge="Brute Force"
            badgeColor="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            title={UI_TEXT.sections.bruteForce[language]}
            fileSlug={`${problem.id}-brute`}
            approach={problem.approaches.brute}
          />

          {/* E. Better Approach */}
          {problem.approaches.better ? (
            <ApproachCard
              id="better"
              badge="Better"
              badgeColor="bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
              title={UI_TEXT.sections.betterApproach[language]}
              fileSlug={`${problem.id}-better`}
              approach={problem.approaches.better}
            />
          ) : (
            <section id="better" className="scroll-mt-20 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {UI_TEXT.sections.betterApproach[language]}:{' '}
              </span>
              {problem.approaches.betterNote ? (
                <BiText text={problem.approaches.betterNote} />
              ) : (
                'No distinct intermediate approach; the optimal approach directly improves on brute force.'
              )}
            </section>
          )}

          {/* F. Optimal Approach */}
          <ApproachCard
            id="optimal"
            badge="Optimal"
            badgeColor="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
            title={UI_TEXT.sections.optimalApproach[language]}
            fileSlug={`${problem.id}-optimal`}
            approach={problem.approaches.optimal}
          />

          {/* G. Code Explanation */}
          <section id="code-explain" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {UI_TEXT.sections.codeExplanation[language]}
            </h2>
            <div className="mt-4 space-y-2.5">
              {problem.codeExplanation.map((item, i) => (
                <div key={i} className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
                  <code className="block text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {item.line}
                  </code>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <BiText text={item.explanation} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* H. Dry Run */}
          <section id="dry-run" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {UI_TEXT.sections.dryRun[language]}
            </h2>
            <p className="mt-1 font-mono text-xs text-slate-500">Input: {problem.dryRun.input}</p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <tr>
                    {problem.dryRun.headers.map((h, i) => (
                      <th key={i} className="px-3 py-2 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
                  {problem.dryRun.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 text-slate-700 dark:text-slate-300">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <BiText text={problem.dryRun.summary} />
            </p>
          </section>

          {/* H2. Interactive Solution Visualization */}
          {effectiveViz && (
            <section id="visualization" className="scroll-mt-20">
              <ProblemVisualizer viz={effectiveViz} />
            </section>
          )}

          {/* I. Complexity Analysis */}
          <section id="complexity" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {UI_TEXT.sections.complexity[language]}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <div className="text-xs font-semibold uppercase text-slate-500">Time Complexity</div>
                <div className="mt-1 font-mono text-lg font-bold text-indigo-600 dark:text-indigo-400">
                  {problem.complexity.time}
                </div>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <BiText text={problem.complexity.timeReason} />
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <div className="text-xs font-semibold uppercase text-slate-500">Auxiliary Space</div>
                <div className="mt-1 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  {problem.complexity.space}
                </div>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <BiText text={problem.complexity.spaceReason} />
                </p>
              </div>
            </div>
          </section>

          {/* J. Interview Prep & Related Problems */}
          <section id="interview" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {UI_TEXT.sections.interviewPrep[language]}
            </h2>
            <div className="mt-4 space-y-4 text-xs sm:text-sm">
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">Edge Cases</h3>
                <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                  {problem.interviewPrep.edgeCases.map((e, i) => (
                    <li key={i}><BiText text={e} /></li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">Common Mistakes</h3>
                <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                  {problem.interviewPrep.commonMistakes.map((e, i) => (
                    <li key={i}><BiText text={e} /></li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">Follow-up Questions</h3>
                <ul className="mt-1 list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                  {problem.interviewPrep.followUps.map((e, i) => (
                    <li key={i}><BiText text={e} /></li>
                  ))}
                </ul>
              </div>
              {problem.relatedProblemIds.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">Related Problems</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {problem.relatedProblemIds.map((rid) => {
                      const rp = getProblemById(rid);
                      return rp ? (
                        <Link
                          key={rid}
                          to={`/problem/${rid}`}
                          className="rounded-xl border border-indigo-200 bg-indigo-50/50 px-3 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300"
                        >
                          {rp.title}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>

          {problem.faqs && problem.faqs.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <HelpCircle className="h-5 w-5 text-indigo-500" /> FAQs
              </h2>
              <div className="mt-3 space-y-2.5">
                {problem.faqs.map((f, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-3.5 text-xs sm:text-sm dark:border-slate-800">
                    <div className="font-semibold text-slate-900 dark:text-white"><BiText text={f.q} /></div>
                    <p className="mt-1 text-slate-600 dark:text-slate-400"><BiText text={f.a} /></p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* K. Personal Notes & Prev/Next */}
          <section id="notes-section" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {UI_TEXT.common.personalNotes[language]}
              </h2>
              <button
                type="button"
                onClick={handleSaveNote}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Save className="h-3.5 w-3.5" />
                {noteSaved ? 'Saved!' : UI_TEXT.common.saveNotes[language]}
              </button>
            </div>
            <textarea
              rows={4}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write your intuition, mistakes to avoid, or revision notes here..."
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </section>

          <div className="flex items-center justify-between gap-3 pt-2">
            {prevProblem ? (
              <button
                type="button"
                onClick={() => navigate(`/problem/${prevProblem.id}`)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="truncate max-w-[160px]">{prevProblem.title}</span>
              </button>
            ) : (
              <div />
            )}
            {nextProblem && (
              <button
                type="button"
                onClick={() => navigate(`/problem/${nextProblem.id}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <span className="truncate max-w-[160px]">{nextProblem.title}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </main>

        {/* Right Sidebar: TOC & Topic Progress */}
        <aside className="hidden xl:block xl:col-span-2">
          <div className="sticky top-20 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                <span>Reading Progress</span>
                <span className="text-indigo-600 dark:text-indigo-400">{readPct}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${readPct}%` }} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Topic Progress
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400">
                  {topicPct}%
                </span>
                <span className="text-xs text-slate-500">
                  {topicCompleted}/{topicProblems.length} solved
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${topicPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                On This Page
              </div>
              <nav className="space-y-1">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-lg px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
