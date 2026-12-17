import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getProblemById } from '../data/problems';

export const NotesPage: React.FC = () => {
  const { progress, setProblemNote } = useApp();

  useEffect(() => {
    document.title = 'My Notes — DSA MASTERY';
  }, []);

  const entries = Object.entries(progress.notes).filter(([, v]) => v.trim().length > 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Personal Study Notes</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          All notes saved on individual problem pages appear here for quick revision.
        </p>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <FileText className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            You haven&rsquo;t saved any problem notes yet. Open any problem and write notes in the &ldquo;Personal Notes&rdquo; section.
          </p>
          <Link
            to="/practice"
            className="mt-4 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Explore Problems
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map(([pid, note]) => {
            const prob = getProblemById(pid);
            return (
              <div key={pid} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center justify-between gap-3">
                  <Link
                    to={`/problem/${pid}`}
                    className="font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {prob ? prob.title : pid}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setProblemNote(pid, '')}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300">{note}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
