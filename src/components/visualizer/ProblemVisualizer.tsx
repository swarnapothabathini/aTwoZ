import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward, Sparkles } from 'lucide-react';
import type { ProblemVisualization } from '../../types/dsa';

export const ProblemVisualizer: React.FC<{ viz: ProblemVisualization }> = ({ viz }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(850);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [viz.title]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= viz.steps.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => s + 1), speedMs);
    return () => clearTimeout(t);
  }, [playing, stepIdx, viz.steps.length, speedMs]);

  const step = viz.steps[Math.min(stepIdx, viz.steps.length - 1)];
  if (!step) return null;

  return (
    <div className="rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 dark:border-indigo-900/50 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-indigo-500" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{viz.title}</h3>
        </div>
        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Input: {viz.defaultInput}
        </span>
      </div>

      {/* Stage */}
      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950/60">
        {step.array && (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {step.array.map((val, idx) => {
              const isFound = step.found?.includes(idx);
              const isHi = step.highlight?.includes(idx);
              const ptrLabels = Object.entries(step.pointers || {})
                .filter(([, pIdx]) => pIdx === idx)
                .map(([name]) => name);

              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className="h-4 text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {ptrLabels.join(',')}
                  </div>
                  <div
                    className={`flex h-12 min-w-[48px] items-center justify-center rounded-xl border-2 px-3 font-mono text-sm font-bold transition-all ${
                      isFound
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : isHi
                          ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200'
                          : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {val}
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">[{idx}]</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Variables Watch */}
        {step.variables && Object.keys(step.variables).length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {Object.entries(step.variables).map(([k, v]) => (
              <div
                key={k}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                <span className="text-slate-500">{k} = </span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{String(v)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Step Explanation */}
      <div className="mt-3 rounded-xl bg-indigo-50/70 px-4 py-2.5 text-xs sm:text-sm font-medium text-indigo-950 dark:bg-indigo-950/30 dark:text-indigo-200">
        <span className="mr-2 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
          Step {stepIdx + 1}/{viz.steps.length} (Line {step.line}):
        </span>
        {step.explanation}
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx((s) => Math.max(0, s - 1)); }}
            disabled={stepIdx === 0}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
          >
            <SkipBack className="h-3.5 w-3.5" /> Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx((s) => Math.min(viz.steps.length - 1, s + 1)); }}
            disabled={stepIdx === viz.steps.length - 1}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
          >
            Next <SkipForward className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx(0); }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold dark:border-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500">Speed</span>
          <input
            type="range"
            min={250}
            max={1500}
            step={150}
            value={1750 - speedMs}
            onChange={(e) => setSpeedMs(1750 - Number(e.target.value))}
            className="accent-indigo-600"
          />
        </div>
      </div>
    </div>
  );
};
