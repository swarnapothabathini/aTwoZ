import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { generateSteps, type AlgoId } from '../utils/visualizerGenerators';

const ALGORITHMS: Array<{ id: AlgoId; label: string; group: string }> = [
  { id: 'array-ops', label: 'Array Operations', group: 'Arrays & Search' },
  { id: 'linear-search', label: 'Linear Search', group: 'Arrays & Search' },
  { id: 'binary-search', label: 'Binary Search', group: 'Arrays & Search' },
  { id: 'bubble-sort', label: 'Bubble Sort', group: 'Sorting' },
  { id: 'selection-sort', label: 'Selection Sort', group: 'Sorting' },
  { id: 'insertion-sort', label: 'Insertion Sort', group: 'Sorting' },
  { id: 'merge-sort', label: 'Merge Sort', group: 'Sorting' },
  { id: 'quick-sort', label: 'Quick Sort', group: 'Sorting' },
  { id: 'linked-list', label: 'Linked List Insert/Delete', group: 'Linear DS' },
  { id: 'stack', label: 'Stack (Push/Pop)', group: 'Linear DS' },
  { id: 'queue', label: 'Queue (Enqueue/Dequeue)', group: 'Linear DS' },
  { id: 'tree-traversal', label: 'Tree Traversals', group: 'Trees & Graphs' },
  { id: 'bst-ops', label: 'BST Search', group: 'Trees & Graphs' },
  { id: 'graph-bfs', label: 'Graph BFS', group: 'Trees & Graphs' },
  { id: 'graph-dfs', label: 'Graph DFS', group: 'Trees & Graphs' },
  { id: 'recursion', label: 'Recursion Call Stack', group: 'Recursion' },
  { id: 'doubly-linked-list', label: 'Doubly Linked List', group: 'Linear DS' },
  { id: 'circular-linked-list', label: 'Circular Linked List', group: 'Linear DS' },
  { id: 'avl-tree', label: 'AVL Tree Rotations', group: 'Trees & Graphs' },
  { id: 'segment-tree', label: 'Segment Tree', group: 'Trees & Graphs' },
  { id: 'shortest-path', label: 'Shortest Path (Dijkstra)', group: 'Trees & Graphs' },
  { id: 'backtracking', label: 'Backtracking (N-Queens)', group: 'Recursion' },
  { id: 'dp-table', label: 'DP Table (Tabulation)', group: 'DP & Greedy' },
  { id: 'greedy-activity', label: 'Greedy Activity Selection', group: 'DP & Greedy' },
  { id: 'trie-prefix', label: 'Trie (Prefix Tree)', group: 'Trees & Graphs' },
];

export const VisualizerPage: React.FC = () => {
  const [algo, setAlgo] = useState<AlgoId>('binary-search');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(750);
  const [arrayInput, setArrayInput] = useState('14, 7, 23, 42, 8, 19');
  const [targetInput, setTargetInput] = useState('23');
  const [appliedArray, setAppliedArray] = useState<number[] | undefined>(undefined);
  const [appliedTarget, setAppliedTarget] = useState<number>(23);

  useEffect(() => {
    document.title = 'Interactive DSA Visualizer — DSA MASTERY';
  }, []);

  const supportsCustomArray = [
    'array-ops',
    'linear-search',
    'binary-search',
    'bubble-sort',
    'selection-sort',
    'insertion-sort',
    'merge-sort',
    'quick-sort',
  ].includes(algo);
  const supportsTarget = algo === 'linear-search' || algo === 'binary-search';

  const frames = useMemo(
    () => generateSteps(algo, appliedTarget, appliedArray),
    [algo, appliedTarget, appliedArray]
  );

  const handleApplyCustom = () => {
    const parsed = arrayInput
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n))
      .slice(0, 12);
    if (parsed.length >= 2) setAppliedArray(parsed);
    const t = Number(targetInput.trim());
    if (Number.isFinite(t)) setAppliedTarget(t);
    setStepIdx(0);
    setPlaying(false);
  };
  const frame = frames[Math.min(stepIdx, frames.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algo]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStepIdx((s) => s + 1), speedMs);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, frames.length, speedMs]);

  const maxNum = useMemo(() => {
    const nums = frame.values.filter((v): v is number => typeof v === 'number');
    return Math.max(...nums, 1);
  }, [frame]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          Interactive DSA Visualizer
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Step through sorting, searching, linked lists, stacks, queues, trees, graphs, and recursion call stacks with Play, Pause, Next/Prev Step, and Speed controls.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {ALGORITHMS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setAlgo(a.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                algo === a.id
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>

        {supportsCustomArray && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <label className="text-xs font-semibold text-slate-500">Custom Array:</label>
            <input
              type="text"
              value={arrayInput}
              onChange={(e) => setArrayInput(e.target.value)}
              placeholder="e.g. 14, 7, 23, 42, 8"
              className="w-56 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            {supportsTarget && (
              <>
                <label className="text-xs font-semibold text-slate-500">Target:</label>
                <input
                  type="number"
                  value={targetInput}
                  onChange={(e) => setTargetInput(e.target.value)}
                  className="w-20 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </>
            )}
            <button
              type="button"
              onClick={handleApplyCustom}
              className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
            >
              Apply Input
            </button>
            {appliedArray && (
              <button
                type="button"
                onClick={() => { setAppliedArray(undefined); setStepIdx(0); setPlaying(false); }}
                className="text-xs text-slate-500 hover:underline"
              >
                Use Default
              </button>
            )}
          </div>
        )}
      </div>

      {/* Stage */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="min-h-[260px] flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/60">
          {frame.kind === 'bars' && (
            <div className="flex w-full max-w-2xl items-end justify-center gap-3 h-48">
              {frame.values.map((val, idx) => {
                const num = Number(val);
                const hPct = Math.max(18, Math.round((num / maxNum) * 100));
                const isFound = frame.foundIndex === idx;
                const isActive = frame.activeIndices.includes(idx);
                const isSorted = frame.sortedIndices?.includes(idx);
                const isRange = frame.secondaryIndices?.includes(idx);

                const barColor = isFound
                  ? 'bg-emerald-500'
                  : isActive
                    ? 'bg-amber-500'
                    : isSorted
                      ? 'bg-emerald-400/80'
                      : isRange
                        ? 'bg-indigo-500'
                        : 'bg-slate-400 dark:bg-slate-600';

                return (
                  <div key={idx} className="flex flex-1 flex-col items-center gap-1.5 max-w-[64px]">
                    <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-100">
                      {val}
                    </span>
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${barColor}`}
                      style={{ height: `${hPct}%` }}
                    />
                    <span className="font-mono text-[10px] text-slate-500">[{idx}]</span>
                  </div>
                );
              })}
            </div>
          )}

          {frame.kind === 'list' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {frame.values.map((val, idx) => (
                <React.Fragment key={idx}>
                  <div
                    className={`flex items-center rounded-xl border-2 px-4 py-2.5 font-mono text-sm font-bold transition ${
                      frame.activeIndices.includes(idx)
                        ? 'border-indigo-500 bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200'
                        : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {val}
                  </div>
                  <span className="font-bold text-indigo-500">→</span>
                </React.Fragment>
              ))}
              <span className="font-mono text-xs font-bold text-rose-500">NULL</span>
            </div>
          )}

          {(frame.kind === 'stack' || frame.kind === 'recursion') && (
            <div className="flex w-56 flex-col-reverse gap-2 rounded-b-2xl border-x-2 border-b-2 border-slate-400 p-3 min-h-[180px]">
              {frame.values.length === 0 && (
                <div className="m-auto text-xs text-slate-400">Empty</div>
              )}
              {frame.values.map((val, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg px-3 py-2 text-center font-mono text-xs font-bold transition ${
                    frame.foundIndex === idx
                      ? 'bg-emerald-500 text-white'
                      : frame.activeIndices.includes(idx)
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          )}

          {frame.kind === 'queue' && (
            <div className="flex items-center gap-2 rounded-xl border-y-2 border-slate-400 px-4 py-4 min-w-[280px] min-h-[80px]">
              {frame.values.length === 0 && (
                <div className="mx-auto text-xs text-slate-400">Empty Queue</div>
              )}
              {frame.values.map((val, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg px-4 py-2 font-mono text-sm font-bold ${
                    idx === 0
                      ? 'bg-emerald-500 text-white'
                      : frame.activeIndices.includes(idx)
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          )}

          {frame.kind === 'tree' && (
            <svg viewBox="0 0 560 190" className="w-full max-w-lg">
              {[
                [280, 32, 160, 88],
                [280, 32, 400, 88],
                [160, 88, 100, 148],
                [160, 88, 220, 148],
                [400, 88, 340, 148],
                [400, 88, 460, 148],
              ].map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-slate-400" strokeWidth={2} />
              ))}
              {[
                [280, 32],
                [160, 88],
                [400, 88],
                [100, 148],
                [220, 148],
                [340, 148],
                [460, 148],
              ].map(([cx, cy], idx) => {
                const isFound = frame.foundIndex === idx;
                const isActive = frame.activeIndices.includes(idx);
                const isDone = frame.sortedIndices?.includes(idx);
                return (
                  <g key={idx}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={20}
                      className={
                        isFound
                          ? 'fill-emerald-500 stroke-emerald-300'
                          : isActive
                            ? 'fill-amber-500 stroke-amber-300'
                            : isDone
                              ? 'fill-indigo-600 stroke-indigo-300'
                              : 'fill-white stroke-slate-400 dark:fill-slate-800'
                      }
                      strokeWidth={2}
                    />
                    <text
                      x={cx}
                      y={cy + 5}
                      textAnchor="middle"
                      className={`text-xs font-bold ${
                        isFound || isActive || isDone ? 'fill-white' : 'fill-slate-800 dark:fill-white'
                      }`}
                    >
                      {frame.values[idx]}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          {frame.kind === 'graph' && (
            <div className="space-y-2 text-center">
              <svg viewBox="0 0 540 160" className="w-full max-w-lg">
                {[
                  [120, 80, 220, 35],
                  [120, 80, 220, 125],
                  [220, 35, 340, 35],
                  [220, 125, 340, 125],
                  [340, 35, 430, 80],
                  [340, 125, 430, 80],
                ].map(([x1, y1, x2, y2], i) => (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-slate-400" strokeWidth={2} />
                ))}
                {[
                  [120, 80],
                  [220, 35],
                  [220, 125],
                  [340, 35],
                  [340, 125],
                  [430, 80],
                ].map(([cx, cy], idx) => {
                  const isActive = frame.activeIndices.includes(idx);
                  const isVisited = frame.sortedIndices?.includes(idx);
                  return (
                    <g key={idx}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={19}
                        className={
                          isActive
                            ? 'fill-amber-500 stroke-amber-300'
                            : isVisited
                              ? 'fill-emerald-600 stroke-emerald-300'
                              : 'fill-white stroke-slate-400 dark:fill-slate-800'
                        }
                        strokeWidth={2}
                      />
                      <text
                        x={cx}
                        y={cy + 5}
                        textAnchor="middle"
                        className={`text-xs font-bold ${
                          isActive || isVisited ? 'fill-white' : 'fill-slate-800 dark:fill-white'
                        }`}
                      >
                        {frame.values[idx]}
                      </text>
                    </g>
                  );
                })}
              </svg>
              {frame.extra && (
                <div className="inline-block rounded-lg bg-indigo-50 px-3 py-1 font-mono text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  {frame.extra}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Step Explanation */}
        <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-sm font-medium text-indigo-950 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-200">
          <span className="mr-2 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
            Step {stepIdx + 1}/{frames.length}:
          </span>
          {frame.explanation}
        </div>

        {/* Playback Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => { setPlaying(false); setStepIdx((s) => Math.max(0, s - 1)); }}
              disabled={stepIdx === 0}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
            >
              <SkipBack className="h-4 w-4" /> Prev
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => { setPlaying(false); setStepIdx((s) => Math.min(frames.length - 1, s + 1)); }}
              disabled={stepIdx === frames.length - 1}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
            >
              Next <SkipForward className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => { setPlaying(false); setStepIdx(0); }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
            >
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Speed:</span>
            <input
              type="range"
              min={200}
              max={1500}
              step={100}
              value={1700 - speedMs}
              onChange={(e) => setSpeedMs(1700 - Number(e.target.value))}
              className="accent-indigo-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
