import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Language, ProblemStatus, ProgressState, Theme } from '../types/dsa';

const THEME_KEY = 'dsa_mastery_theme';
const LANG_KEY = 'dsa_mastery_lang';
const PROGRESS_KEY = 'dsa_mastery_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  statuses: {},
  notes: {},
  bookmarks: [],
  recentTopics: [],
  lastVisitedProblemId: null,
  activityDates: [],
};

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_PROGRESS;
    return {
      statuses: typeof parsed.statuses === 'object' && parsed.statuses ? parsed.statuses : {},
      notes: typeof parsed.notes === 'object' && parsed.notes ? parsed.notes : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      recentTopics: Array.isArray(parsed.recentTopics) ? parsed.recentTopics : [],
      lastVisitedProblemId: typeof parsed.lastVisitedProblemId === 'string' ? parsed.lastVisitedProblemId : null,
      activityDates: Array.isArray(parsed.activityDates) ? parsed.activityDates : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  progress: ProgressState;
  setProblemStatus: (problemId: string, status: ProblemStatus) => void;
  setProblemNote: (problemId: string, note: string) => void;
  toggleBookmark: (problemId: string) => void;
  recordTopicVisit: (topicId: string) => void;
  recordProblemVisit: (problemId: string) => void;
  exportProgress: () => string;
  importProgress: (json: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
  streak: number;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'te' ? 'te' : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(LANG_KEY, lang);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addTodayActivity = (dates: string[]): string[] => {
    const today = todayISO();
    if (dates.includes(today)) return dates;
    return [...dates, today].slice(-365);
  };

  const setProblemStatus = useCallback((problemId: string, status: ProblemStatus) => {
    setProgress((prev) => {
      const nextStatuses = { ...prev.statuses };
      if (status === 'pending') {
        delete nextStatuses[problemId];
      } else {
        nextStatuses[problemId] = status;
      }
      return {
        ...prev,
        statuses: nextStatuses,
        activityDates: addTodayActivity(prev.activityDates),
      };
    });
  }, []);

  const setProblemNote = useCallback((problemId: string, note: string) => {
    setProgress((prev) => {
      const nextNotes = { ...prev.notes };
      if (!note.trim()) {
        delete nextNotes[problemId];
      } else {
        nextNotes[problemId] = note;
      }
      return {
        ...prev,
        notes: nextNotes,
        activityDates: addTodayActivity(prev.activityDates),
      };
    });
  }, []);

  const toggleBookmark = useCallback((problemId: string) => {
    setProgress((prev) => {
      const current = prev.bookmarks || [];
      const exists = current.includes(problemId);
      return {
        ...prev,
        bookmarks: exists ? current.filter((id) => id !== problemId) : [problemId, ...current],
      };
    });
  }, []);

  const recordTopicVisit = useCallback((topicId: string) => {
    setProgress((prev) => {
      const filtered = prev.recentTopics.filter((id) => id !== topicId);
      return {
        ...prev,
        recentTopics: [topicId, ...filtered].slice(0, 6),
        activityDates: addTodayActivity(prev.activityDates),
      };
    });
  }, []);

  const recordProblemVisit = useCallback((problemId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastVisitedProblemId: problemId,
      activityDates: addTodayActivity(prev.activityDates),
    }));
  }, []);

  const exportProgress = useCallback(() => {
    return JSON.stringify(
      {
        app: 'DSA MASTERY',
        version: 1,
        exportedAt: new Date().toISOString(),
        data: progress,
      },
      null,
      2
    );
  }, [progress]);

  const importProgress = useCallback((json: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(json);
      const data = parsed?.data ?? parsed;
      if (typeof data !== 'object' || data === null) {
        return { ok: false, error: 'Invalid JSON structure: expected an object.' };
      }
      if (typeof data.statuses !== 'object' || data.statuses === null || Array.isArray(data.statuses)) {
        return { ok: false, error: 'Invalid backup: "statuses" object is missing or malformed.' };
      }
      const validStatuses: Record<string, ProblemStatus> = {};
      for (const [k, v] of Object.entries(data.statuses)) {
        if (v === 'completed' || v === 'revision' || v === 'pending') {
          validStatuses[k] = v;
        }
      }
      const validNotes: Record<string, string> = {};
      if (typeof data.notes === 'object' && data.notes !== null) {
        for (const [k, v] of Object.entries(data.notes)) {
          if (typeof v === 'string') validNotes[k] = v;
        }
      }
      setProgress({
        statuses: validStatuses,
        notes: validNotes,
        bookmarks: Array.isArray(data.bookmarks)
          ? data.bookmarks.filter((x: unknown): x is string => typeof x === 'string')
          : [],
        recentTopics: Array.isArray(data.recentTopics)
          ? data.recentTopics.filter((x: unknown): x is string => typeof x === 'string').slice(0, 6)
          : [],
        lastVisitedProblemId: typeof data.lastVisitedProblemId === 'string' ? data.lastVisitedProblemId : null,
        activityDates: Array.isArray(data.activityDates)
          ? data.activityDates.filter((x: unknown): x is string => typeof x === 'string')
          : [],
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file. Please check the file format.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    localStorage.removeItem(PROGRESS_KEY);
  }, []);

  const streak = React.useMemo(() => {
    if (progress.activityDates.length === 0) return 0;
    const set = new Set(progress.activityDates);
    let count = 0;
    const cursor = new Date();
    // If no activity today, check if streak was active yesterday
    if (!set.has(cursor.toISOString().slice(0, 10))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (set.has(cursor.toISOString().slice(0, 10))) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }, [progress.activityDates]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        toggleTheme,
        progress,
        setProblemStatus,
        setProblemNote,
        toggleBookmark,
        recordTopicVisit,
        recordProblemVisit,
        exportProgress,
        importProgress,
        resetProgress,
        streak,
        searchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
