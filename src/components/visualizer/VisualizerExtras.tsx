import React, { useEffect, useMemo, useState } from 'react';
import { Eraser, Flag, Pause, Play, RotateCcw, Shuffle, Trophy } from 'lucide-react';
import { generateSteps, type AlgoId } from '../../utils/visualizerGenerators';

/* -------------------------------------------------------------------------- */
/* 1. Interactive 2D Grid Pathfinding (BFS & A* Search)                       */
/* -------------------------------------------------------------------------- */
const ROWS = 9;
const COLS = 16;
const START: [number, number] = [4, 2];
const GOAL: [number, number] = [4, 13];

interface GridFrame {
  visited: string[];
  frontier: string[];
  path: string[];
  explanation: string;
}

function keyOf(r: number, c: number) {
  return `${r},${c}`;
}

function buildGridFrames(walls: Set<string>, mode: 'bfs' | 'astar'): GridFrame[] {
  const frames: GridFrame[] = [];
  const visited = new Set<string>();
  const parent = new Map<string, string>();
  const gScore = new Map<string, number>();

  const startKey = keyOf(START[0], START[1]);
  const goalKey = keyOf(GOAL[0], GOAL[1]);

  const queue: Array<{ r: number; c: number; f: number }> = [{ r: START[0], c: START[1], f: 0 }];
  gScore.set(startKey, 0);
  visited.add(startKey);

  frames.push({
    visited: [...visited],
    frontier: [startKey],
    path: [],
    explanation: `Start ${mode.toUpperCase()} from (${START[0]}, ${START[1]}) toward (${GOAL[0]}, ${GOAL[1]}).`,
  });

  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  let found = false;

  while (queue.length > 0 && frames.length < 220) {
    if (mode === 'astar') {
      queue.sort((a, b) => a.f - b.f);
    }
    const cur = queue.shift()!;
    const curKey = keyOf(cur.r, cur.c);

    if (curKey === goalKey) {
      found = true;
      break;
    }

    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      const nKey = keyOf(nr, nc);
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      if (walls.has(nKey) || visited.has(nKey)) continue;

      visited.add(nKey);
      parent.set(nKey, curKey);
      const g = (gScore.get(curKey) ?? 0) + 1;
      gScore.set(nKey, g);
      const h = mode === 'astar' ? Math.abs(nr - GOAL[0]) + Math.abs(nc - GOAL[1]) : 0;
      queue.push({ r: nr, c: nc, f: g + h });
    }

    frames.push({
      visited: [...visited],
      frontier: queue.map((q) => keyOf(q.r, q.c)),
      path: [],
      explanation: `Explored (${cur.r}, ${cur.c}) • Visited ${visited.size} cells.`,
    });
  }

  if (found) {
    const path: string[] = [];
    let cur: string | undefined = goalKey;
    while (cur) {
      path.unshift(cur);
      cur = parent.get(cur);
    }
    frames.push({
      visited: [...visited],
      frontier: [],
      path,
      explanation: `Shortest path found! Length = ${path.length - 1} steps (visited ${visited.size} cells).`,
    });
  } else {
    frames.push({
      visited: [...visited],
      frontier: [],
      path: [],
      explanation: 'Target unreachable — blocked by walls!',
    });
  }

  return frames;
}

const DEFAULT_WALLS = new Set([
  '1,6', '2,6', '3,6', '4,6', '5,6', '6,6',
  '2,10', '3,10', '4,10', '5,10', '6,10', '7,10',
]);

export const GridPathfinder: React.FC = () => {
  const [walls, setWalls] = useState<Set<string>>(() => new Set(DEFAULT_WALLS));
  const [mode, setMode] = useState<'bfs' | 'astar'>('bfs');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const frames = useMemo(() => buildGridFrames(walls, mode), [walls, mode]);
  const frame = frames[Math.min(stepIdx, frames.length - 1)];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => s + 1), 90);
    return () => clearTimeout(t);
  }, [playing, stepIdx, frames.length]);

  const toggleWall = (r: number, c: number) => {
    const k = keyOf(r, c);
    if (k === keyOf(START[0], START[1]) || k === keyOf(GOAL[0], GOAL[1])) return;
    setPlaying(false);
    setStepIdx(0);
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const visitedSet = new Set(frame.visited);
  const frontierSet = new Set(frame.frontier);
  const pathSet = new Set(frame.path);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2D Grid Pathfinding (Click any cell to toggle walls!)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compare Breadth-First Search (uniform wave) vs A* Search (Manhattan heuristic).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(['bfs', 'astar'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => { setMode(m); setStepIdx(0); setPlaying(false); }}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold uppercase transition ${
                mode === m
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {m === 'bfs' ? 'BFS (Unweighted)' : 'A* (Heuristic)'}
            </button>
          ))}
          <button
            type="button"
            onClick={() => { setWalls(new Set()); setStepIdx(0); setPlaying(false); }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
          >
            <Eraser className="h-3.5 w-3.5" /> Clear Walls
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto flex justify-center rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(24px, 28px))` }}>
          {Array.from({ length: ROWS }).map((_, r) =>
            Array.from({ length: COLS }).map((__, c) => {
              const k = keyOf(r, c);
              const isStart = r === START[0] && c === START[1];
              const isGoal = r === GOAL[0] && c === GOAL[1];
              const isWall = walls.has(k);
              const isPath = pathSet.has(k);
              const isFront = frontierSet.has(k);
              const isVis = visitedSet.has(k);

              let cls = 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800';
              if (isStart) cls = 'bg-emerald-600 border-emerald-600 text-white';
              else if (isGoal) cls = 'bg-rose-600 border-rose-600 text-white';
              else if (isWall) cls = 'bg-slate-800 border-slate-800 dark:bg-slate-300';
              else if (isPath) cls = 'bg-amber-400 border-amber-500';
              else if (isFront) cls = 'bg-indigo-500 border-indigo-500';
              else if (isVis) cls = 'bg-sky-400/50 border-sky-400 dark:bg-sky-500/40';

              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => toggleWall(r, c)}
                  className={`h-7 w-7 rounded border text-[10px] font-bold transition ${cls}`}
                  title={`(${r}, ${c})`}
                >
                  {isStart ? 'S' : isGoal ? 'G' : ''}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Controls & Explanation */}
      <div className="rounded-xl bg-indigo-50/70 px-4 py-2.5 text-xs font-medium text-indigo-950 dark:bg-indigo-950/30 dark:text-indigo-200">
        Step {stepIdx + 1}/{frames.length}: {frame.explanation}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (stepIdx >= frames.length - 1) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {playing ? 'Pause' : 'Run Search'}
        </button>
        <button
          type="button"
          onClick={() => { setPlaying(false); setStepIdx(0); }}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
        <input
          type="range"
          min={0}
          max={Math.max(0, frames.length - 1)}
          value={stepIdx}
          onChange={(e) => { setPlaying(false); setStepIdx(Number(e.target.value)); }}
          className="ml-2 flex-1 min-w-[140px] accent-indigo-600"
        />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Side-by-Side Sorting Race Mode                                          */
/* -------------------------------------------------------------------------- */
const RACE_ALGOS: Array<{ id: AlgoId; label: string }> = [
  { id: 'bubble-sort', label: 'Bubble Sort O(N²)' },
  { id: 'selection-sort', label: 'Selection Sort O(N²)' },
  { id: 'insertion-sort', label: 'Insertion Sort O(N²)' },
  { id: 'merge-sort', label: 'Merge Sort O(N log N)' },
  { id: 'quick-sort', label: 'Quick Sort O(N log N)' },
];

export const AlgorithmRaceMode: React.FC = () => {
  const [leftAlgo, setLeftAlgo] = useState<AlgoId>('bubble-sort');
  const [rightAlgo, setRightAlgo] = useState<AlgoId>('merge-sort');
  const [seedArr, setSeedArr] = useState<number[]>([38, 19, 45, 12, 8, 27, 33, 15]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const leftFrames = useMemo(() => generateSteps(leftAlgo, 0, seedArr), [leftAlgo, seedArr]);
  const rightFrames = useMemo(() => generateSteps(rightAlgo, 0, seedArr), [rightAlgo, seedArr]);
  const maxSteps = Math.max(leftFrames.length, rightFrames.length);

  const leftFrame = leftFrames[Math.min(stepIdx, leftFrames.length - 1)];
  const rightFrame = rightFrames[Math.min(stepIdx, rightFrames.length - 1)];
  const maxVal = Math.max(...seedArr, 1);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= maxSteps - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => s + 1), 350);
    return () => clearTimeout(t);
  }, [playing, stepIdx, maxSteps]);

  const randomize = () => {
    setPlaying(false);
    setStepIdx(0);
    setSeedArr(Array.from({ length: 8 }, () => Math.floor(Math.random() * 45) + 5));
  };

  const renderBars = (frame: typeof leftFrame, totalSteps: number) => {
    const done = stepIdx >= totalSteps - 1;
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono font-semibold text-slate-500">
            Step {Math.min(stepIdx + 1, totalSteps)} / {totalSteps}
          </span>
          {done && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <Flag className="h-3 w-3" /> Finished!
            </span>
          )}
        </div>
        <div className="flex h-36 items-end justify-center gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          {frame.values.map((v, i) => {
            const h = Math.max(15, Math.round((Number(v) / maxVal) * 100));
            const active = frame.activeIndices.includes(i);
            const sorted = frame.sortedIndices?.includes(i) || done;
            return (
              <div key={i} className="flex flex-1 flex-col items-center gap-1 max-w-[40px]">
                <span className="font-mono text-[10px] font-bold">{v}</span>
                <div
                  className={`w-full rounded-t transition-all ${
                    active ? 'bg-amber-500' : sorted ? 'bg-emerald-500' : 'bg-indigo-500/70'
                  }`}
                  style={{ height: `${h}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const winner =
    leftFrames.length < rightFrames.length
      ? `${RACE_ALGOS.find((a) => a.id === leftAlgo)?.label} (${leftFrames.length} vs ${rightFrames.length} steps)`
      : rightFrames.length < leftFrames.length
        ? `${RACE_ALGOS.find((a) => a.id === rightAlgo)?.label} (${rightFrames.length} vs ${leftFrames.length} steps)`
        : 'Tie!';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Side-by-Side Sorting Race Mode
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Race two sorting algorithms on the exact same input array: <code className="font-mono">[{seedArr.join(', ')}]</code>
          </p>
        </div>
        <button
          type="button"
          onClick={randomize}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <Shuffle className="h-3.5 w-3.5" /> New Random Array
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <select
            value={leftAlgo}
            onChange={(e) => { setLeftAlgo(e.target.value as AlgoId); setStepIdx(0); setPlaying(false); }}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {RACE_ALGOS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
          </select>
          {renderBars(leftFrame, leftFrames.length)}
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <select
            value={rightAlgo}
            onChange={(e) => { setRightAlgo(e.target.value as AlgoId); setStepIdx(0); setPlaying(false); }}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            {RACE_ALGOS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
          </select>
          {renderBars(rightFrame, rightFrames.length)}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= maxSteps - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? 'Pause Race' : 'Start Race'}
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); setStepIdx(0); }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          <Trophy className="h-3.5 w-3.5 text-amber-500" />
          <span>Fastest: {winner}</span>
        </div>
      </div>
    </div>
  );
};
