import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Code2, Compass, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TOPICS } from '../../data/topics';
import { ALL_PROBLEMS } from '../../data/problems';
import { GLOBAL_MODULE_ENTRIES } from '../../data/globalSearchIndex';
import { UI_TEXT } from '../../i18n/translations';
import { DifficultyBadge } from '../common/DifficultyBadge';

export const GlobalSearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, language } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const { matchedTopics, matchedModules, matchedProblems } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedTopics: TOPICS.slice(0, 3),
        matchedModules: GLOBAL_MODULE_ENTRIES.slice(0, 4),
        matchedProblems: ALL_PROBLEMS.slice(0, 5),
      };
    }
    const topics = TOPICS.filter(
      (t) =>
        t.title.en.toLowerCase().includes(q) ||
        (t.title.te && t.title.te.toLowerCase().includes(q)) ||
        t.id.toLowerCase().includes(q) ||
        t.keySubtopics.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 4);

    const modules = GLOBAL_MODULE_ENTRIES.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.module.toLowerCase().includes(q) ||
        m.keywords.toLowerCase().includes(q)
    ).slice(0, 6);

    const problems = ALL_PROBLEMS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.topicId.toLowerCase().includes(q) ||
        p.difficulty.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        (p.companies && p.companies.some((c) => c.toLowerCase().includes(q)))
    ).slice(0, 8);

    return { matchedTopics: topics, matchedModules: modules, matchedProblems: problems };
  }, [query]);

  if (!searchOpen) return null;

  const go = (path: string) => {
    setSearchOpen(false);
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 backdrop-blur-xs"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_TEXT.common.searchPlaceholder[language]}
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
          {matchedModules.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Mastery Modules &amp; Core CS (DBMS / OS)
              </div>
              <div className="space-y-1">
                {matchedModules.map((m) => (
                  <button
                    key={m.path + m.title}
                    type="button"
                    onClick={() => go(m.path)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-slate-100 dark:hover:bg-slate-800/80"
                  >
                    <div className="flex items-center gap-2.5">
                      <Compass className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span className="font-medium text-slate-800 dark:text-slate-100">
                        {m.title}
                      </span>
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {m.module}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedTopics.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Theory & Topics
              </div>
              <div className="space-y-1">
                {matchedTopics.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => go(`/learn/${t.id}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-slate-100 dark:hover:bg-slate-800/80"
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="h-4 w-4 text-indigo-500" />
                      <span className="font-medium text-slate-800 dark:text-slate-100">
                        Step {t.stepNumber}: {t.title[language] || t.title.en}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">Theory</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedProblems.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Problems
              </div>
              <div className="space-y-1">
                {matchedProblems.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => go(`/problem/${p.id}`)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition hover:bg-slate-100 dark:hover:bg-slate-800/80"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Code2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      <div className="min-w-0">
                        <div className="truncate font-medium text-slate-800 dark:text-slate-100">
                          {p.title}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="font-mono">{p.id}</span>
                          <span>•</span>
                          <span>{p.track === 'striver-a2z' ? 'Striver A2Z' : 'Interview Prep'}</span>
                        </div>
                      </div>
                    </div>
                    <DifficultyBadge difficulty={p.difficulty} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedModules.length === 0 && matchedTopics.length === 0 && matchedProblems.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-500">
              No matching topics or problems found for &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
