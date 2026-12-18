import React, { useEffect, useMemo, useState } from 'react';
import { Code2, Pause, Play, RotateCcw, Shuffle, SkipBack, SkipForward } from 'lucide-react';
import { generateSteps, type AlgoId } from '../utils/visualizerGenerators';
import { ALGO_META } from '../data/visualizerMeta';
import { AlgorithmRaceMode, GridPathfinder } from '../components/visualizer/VisualizerExtras';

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

const GROUPS = [
  'Arrays & Search',
  'Sorting',
  'Linear DS',
  'Trees & Graphs',
  'Recursion',
  'DP & Greedy',
  '2D Grid Pathfinding',
  'Sorting Race Mode',
] as const;

type GroupTab = (typeof GROUPS)[number];

export const VisualizerPage: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<GroupTab>('Arrays & Search');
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

  const groupAlgos = useMemo(
    () => ALGORITHMS.filter((a) => a.group === activeGroup),
    [activeGroup]
  );

  const handleGroupChange = (g: GroupTab) => {
    setActiveGroup(g);
    setPlaying(false);
    setStepIdx(0);
    const first = ALGORITHMS.find((a) => a.group === g);
    if (first) setAlgo(first.id);
  };

  const handleRandomize = () => {
    const rand = Array.from({ length: 8 }, () => Math.floor(Math.random() * 55) + 4);
    const t = rand[Math.floor(Math.random() * rand.length)];
    setArrayInput(rand.join(', '));
    setTargetInput(String(t));
    setAppliedArray(rand);
    setAppliedTarget(t);
    setStepIdx(0);
    setPlaying(false);
  };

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.code === 'ArrowLeft') {
        setPlaying(false);
        setStepIdx((s) => Math.max(0, s - 1));
      } else if (e.code === 'ArrowRight') {
        setPlaying(false);
        setStepIdx((s) => Math.min(frames.length - 1, s + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [frames.length]);

  const meta = ALGO_META[algo];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          Interactive DSA Visualizer
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Category-organized algorithm visualizer with Complexity &amp; Pseudocode panel, 2D Grid Pathfinding, and Side-by-Side Sorting Race Mode. Shortcuts: <kbd className="rounded border px-1 font-mono text-[11px]">Space</kbd> Play/Pause, <kbd className="rounded border px-1 font-mono text-[11px]">←</kbd>/<kbd className="rounded border px-1 font-mono text-[11px]">→</kbd> Step.
        </p>

        {/* Category Tabs */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => handleGroupChange(g)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                activeGroup === g
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Sub-Algorithms for Active Category */}
        {groupAlgos.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            {groupAlgos.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAlgo(a.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  algo === a.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        )}

        {groupAlgos.length > 0 && supportsCustomArray && (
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
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Shuffle className="h-3.5 w-3.5" /> Randomize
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

      {activeGroup === '2D Grid Pathfinding' ? (
        <GridPathfinder />
      ) : activeGroup === 'Sorting Race Mode' ? (
        <AlgorithmRaceMode />
      ) : (
      /* Stage + Complexity/Pseudocode Side Panel */
      <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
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

        {/* Timeline Scrubber */}
        <div className="mt-4 flex items-center gap-3">
          <span className="font-mono text-[11px] text-slate-500">Timeline</span>
          <input
            type="range"
            min={0}
            max={Math.max(0, frames.length - 1)}
            value={stepIdx}
            onChange={(e) => { setPlaying(false); setStepIdx(Number(e.target.value)); }}
            className="w-full accent-indigo-600"
          />
        </div>

        {/* Playback Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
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

      {/* Side Panel: Complexity & Pseudocode */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Code2 className="h-4 w-4" />
            <span>Complexity &amp; Pseudocode</span>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            <div className="rounded-xl bg-emerald-50/70 p-2.5 dark:bg-emerald-950/30">
              <div className="text-[10px] text-slate-500">Best Time</div>
              <div className="font-bold text-emerald-700 dark:text-emerald-300">{meta.best}</div>
            </div>
            <div className="rounded-xl bg-amber-50/70 p-2.5 dark:bg-amber-950/30">
              <div className="text-[10px] text-slate-500">Average Time</div>
              <div className="font-bold text-amber-700 dark:text-amber-300">{meta.avg}</div>
            </div>
            <div className="rounded-xl bg-rose-50/70 p-2.5 dark:bg-rose-950/30">
              <div className="text-[10px] text-slate-500">Worst Time</div>
              <div className="font-bold text-rose-700 dark:text-rose-300">{meta.worst}</div>
            </div>
            <div className="rounded-xl bg-indigo-50/70 p-2.5 dark:bg-indigo-950/30">
              <div className="text-[10px] text-slate-500">Space</div>
              <div className="font-bold text-indigo-700 dark:text-indigo-300">{meta.space}</div>
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Algorithm Pseudocode
            </div>
            <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-200">
              {meta.pseudocode.join('\n')}
            </pre>
          </div>
        </div>
      </aside>
      </div>
      )}
    </div>
  );
};
