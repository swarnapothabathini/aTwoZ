import React from 'react';
import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UI_TEXT } from '../../i18n/translations';

export const Footer: React.FC = () => {
  const { language } = useApp();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Code2 className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">DSA MASTERY</span>
            </div>
            <p className="mt-2 max-w-md text-xs text-slate-600 dark:text-slate-400">
              {UI_TEXT.tagline[language]}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            <Link to="/learn" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {UI_TEXT.nav.learn[language]}
            </Link>
            <Link to="/striver-a2z" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {UI_TEXT.nav.striver[language]}
            </Link>
            <Link to="/interview-prep" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {UI_TEXT.nav.interview[language]}
            </Link>
            <Link to="/visualizer" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {UI_TEXT.nav.visualizer[language]}
            </Link>
            <Link to="/progress" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {UI_TEXT.nav.progress[language]}
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-100 pt-6 text-[11px] text-slate-500 dark:border-slate-900 dark:text-slate-500 sm:flex-row">
          <p>
            Track A follows the publicly available Striver A2Z DSA Sheet sequence with attributed external practice links. All explanations, C++ implementations, and dry runs are independently authored.
          </p>
          <p className="shrink-0">100% Static • Offline-Ready • LocalStorage Progress</p>
        </div>
      </div>
    </footer>
  );
};
