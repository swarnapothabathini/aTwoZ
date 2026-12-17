import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Clock, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_PROBLEMS } from '../data/problems';
import { TOPICS, getTopicById } from '../data/topics';
import { DifficultyBadge } from '../components/common/DifficultyBadge';
import type { Difficulty, ProblemStatus, TrackId } from '../types/dsa';

const DIFF_RANK: Record<Difficulty, number> = { Easy: 1, Medium: 2, Hard: 3 };

export const PracticePage: React.FC = () => {
  const { progress } = useApp();
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<'all' | Difficulty>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ProblemStatus | 'bookmarked'>('all');
  const [track, setTrack] = useState<'all' | TrackId>('all');
  const [topicId, setTopicId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'order' | 'difficulty' | 'alpha'>('order');

  useEffect(() => {
    document.title = 'Practice Problems — DSA MASTERY';
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL_PROBLEMS.filter((p) => {
      if (difficulty !== 'all' && p.difficulty !== difficulty) return false;
      if (track !== 'all' && p.track !== track) return false;
      if (topicId !== 'all' && p.topicId !== topicId) return false;
      const st = progress.statuses[p.id] || 'pending';
      if (statusFilter === 'bookmarked') {
        if (!progress.bookmarks?.includes(p.id)) return false;
      } else if (statusFilter !== 'all' && st !== statusFilter) {
        return false;
      }
      if (q) {
        const hit =
          p.title.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.topicId.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    if (sortBy === 'difficulty') {
      return [...list].sort((a, b) => DIFF_RANK[a.difficulty] - DIFF_RANK[b.difficulty]);
    }
    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [query, difficulty, statusFilter, track, topicId, sortBy, progress.statuses, progress.bookmarks]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          Practice Problem Explorer
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Filter and search across both Striver A2Z (Track A) and Interview Preparation (Track B) locally.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, ID, tag..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <select
            value={track}
            onChange={(e) => setTrack(e.target.value as typeof track)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All 5 Collections</option>
            <option value="striver-a2z">A: Striver A2Z</option>
            <option value="leetcode-extra">B: LeetCode Extra</option>
            <option value="gfg-extra">C: GeeksforGeeks Extra</option>
            <option value="company-interview">D: Company Interview</option>
            <option value="advanced-challenges">E: Advanced Challenges</option>
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as typeof difficulty)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="revision">Revision</option>
            <option value="bookmarked">Bookmarked</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="order">Sheet Order</option>
            <option value="difficulty">Difficulty</option>
            <option value="alpha">Alphabetical</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">All 18 Topics</option>
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                Step {t.stepNumber}: {t.title.en}
              </option>
            ))}
          </select>
          <span className="text-xs text-slate-500">Showing {filtered.length} problems</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 dark:border-slate-800 dark:bg-slate-900/70 dark:divide-slate-800">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No problems match the selected filters.
          </div>
        ) : (
          filtered.map((p) => {
            const st = progress.statuses[p.id] || 'pending';
            const topic = getTopicById(p.topicId);
            return (
              <Link
                key={p.id}
                to={`/problem/${p.id}`}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {st === 'completed' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : st === 'revision' ? (
                    <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-700" />
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {p.title}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      <span className="font-mono">{p.id}</span> • {topic?.title.en} • {p.source}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DifficultyBadge difficulty={p.difficulty} />
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};
