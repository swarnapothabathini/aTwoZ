import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  FastForward,
  Layers,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Terminal,
} from 'lucide-react';
import { traceCode, type TraceEvent, type TracerLang } from '../utils/codeTracer';

const PRESETS: Record<TracerLang, Array<{ name: string; code: string }>> = {
  cpp: [
    {
      name: 'Kadane / Max Element',
      code: `vector<int> arr = {2, 5, 1, 8, 3};
int maxi = arr[0];
for (int i = 1; i < arr.size(); i++) {
  if (arr[i] > maxi) {
    maxi = arr[i];
  }
}
cout << maxi;`,
    },
    {
      name: 'Bubble Sort',
      code: `vector<int> arr = {38, 19, 45, 12, 8};
int n = arr.size();
for (int i = 0; i < n - 1; i++) {
  for (int j = 0; j < n - i - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      swap(arr[j], arr[j + 1]);
    }
  }
}`,
    },
    {
      name: 'Binary Search',
      code: `vector<int> arr = {3, 8, 12, 17, 23, 31, 42};
int target = 23;
int lo = 0;
int hi = arr.size() - 1;
int ans = -1;
while (lo <= hi) {
  int mid = Math.floor((lo + hi) / 2);
  if (arr[mid] == target) {
    ans = mid;
    lo = hi + 1;
  } else {
    if (arr[mid] < target) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
}
cout << ans;`,
    },
    {
      name: 'Recursion (Fibonacci)',
      code: `int fib(int n) {
  if (n <= 1) {
    return n;
  }
  return fib(n - 1) + fib(n - 2);
}

int ans = fib(4);
cout << ans;`,
    },
    {
      name: '2D DP Grid (Unique Paths)',
      code: `vector<vector<int>> dp(3, vector<int>(4, 1));
for (int r = 1; r < 3; r++) {
  for (int c = 1; c < 4; c++) {
    dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
  }
}
cout << dp[2][3];`,
    },
    {
      name: 'Stack & HashMap',
      code: `vector<int> arr = {4, 2, 4, 7, 2};
stack<int> st;
unordered_map<int, int> freq;
for (int i = 0; i < arr.size(); i++) {
  int x = arr[i];
  freq[x]++;
  st.push(x);
}
cout << st.top();`,
    },
  ],
  java: [
    {
      name: 'Prefix Sum Array',
      code: `int[] arr = {2, 4, 1, 5, 3};
int sum = 0;
for (int i = 0; i < arr.length; i++) {
  sum += arr[i];
  arr[i] = sum;
}
System.out.println(sum);`,
    },
    {
      name: '2D DP Grid (Java)',
      code: `int[][] dp = new int[3][3];
for (int i = 0; i < 3; i++) {
  dp[i][0] = 1;
  dp[0][i] = 1;
}
for (int r = 1; r < 3; r++) {
  for (int c = 1; c < 3; c++) {
    dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
  }
}
System.out.println(dp[2][2]);`,
    },
  ],
  python: [
    {
      name: 'Find Maximum',
      code: `arr = [4, 11, 2, 19, 7]
maxi = arr[0]
for i in range(1, len(arr)):
  if arr[i] > maxi:
    maxi = arr[i]
print(maxi)`,
    },
    {
      name: 'Recursion (Factorial)',
      code: `def fact(n):
  if n <= 1:
    return 1
  return n * fact(n - 1)

ans = fact(5)
print(ans)`,
    },
  ],
  javascript: [
    {
      name: 'Two Pointers Sum',
      code: `let arr = [1, 3, 5, 8, 12];
let target = 11;
let l = 0;
let r = arr.length - 1;
let found = 0;
while (l < r) {
  let s = arr[l] + arr[r];
  if (s == target) {
    found = 1;
    l = r;
  } else {
    if (s < target) {
      l++;
    } else {
      r--;
    }
  }
}
console.log(found);`,
    },
  ],
};

export const CodeVisualizerPage: React.FC = () => {
  const [lang, setLang] = useState<TracerLang>('cpp');
  const [code, setCode] = useState(PRESETS.cpp[0].code);
  const [events, setEvents] = useState<TraceEvent[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(600);
  const [breakpoints, setBreakpoints] = useState<number[]>([]);

  useEffect(() => {
    document.title = 'My Code Visualizer Studio — DSA MASTERY';
    handleVisualize(PRESETS.cpp[0].code, 'cpp');
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= events.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => {
      const nextStep = stepIdx + 1;
      setStepIdx(nextStep);
      const ev = events[nextStep];
      if (ev && breakpoints.includes(ev.line)) {
        setPlaying(false);
      }
    }, speedMs);
    return () => clearTimeout(t);
  }, [playing, stepIdx, events, speedMs, breakpoints]);

  const handleVisualize = (src = code, l = lang) => {
    setPlaying(false);
    const res = traceCode(src, l);
    if (!res.ok) {
      setError(res.error || 'Unsupported syntax.');
      setEvents([]);
    } else {
      setError(null);
      setEvents(res.events);
      setStepIdx(0);
    }
  };

  const toggleBreakpoint = (lineNum: number) => {
    setBreakpoints((prev) =>
      prev.includes(lineNum) ? prev.filter((x) => x !== lineNum) : [...prev, lineNum]
    );
  };

  const runToBreakpoint = () => {
    if (events.length === 0) return;
    for (let i = stepIdx + 1; i < events.length; i++) {
      if (breakpoints.includes(events[i].line)) {
        setStepIdx(i);
        setPlaying(false);
        return;
      }
    }
    setStepIdx(events.length - 1);
    setPlaying(false);
  };

  const activeEvent = events[Math.min(stepIdx, Math.max(0, events.length - 1))];
  const codeLines = code.split('\n');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      {/* Header & Presets */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              Phase 1 IDE Tracer • Breakpoints • Recursion • 2D DP • Stack/Map
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              My Code Visualizer Studio
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Trace variables, 1D/2D arrays (DP grids), recursion call-stack frames, stacks, queues, and hash maps step-by-step locally without unsafe{' '}
              <code>eval()</code>. Click any line number on the right to toggle a breakpoint!
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {(['cpp', 'java', 'python', 'javascript'] as TracerLang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLang(l);
                setCode(PRESETS[l][0].code);
                setBreakpoints([]);
                handleVisualize(PRESETS[l][0].code, l);
              }}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold uppercase transition ${
                lang === l
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {l === 'cpp' ? 'C++' : l}
            </button>
          ))}
          <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />
          {PRESETS[lang].map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setCode(p.code);
                setBreakpoints([]);
                handleVisualize(p.code, lang);
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              Preset: {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Line-Numbered Code Editor */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Terminal className="h-4 w-4 text-indigo-500" /> Code Editor ({lang.toUpperCase()})
            </div>
            <button
              type="button"
              onClick={() => handleVisualize()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-700"
            >
              <Play className="h-3.5 w-3.5" /> Visualize Execution
            </button>
          </div>

          <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800">
            <div className="select-none border-r border-slate-800 bg-slate-900/80 px-2.5 py-4 text-right font-mono text-xs leading-relaxed text-slate-500">
              {codeLines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const target = e.currentTarget;
                  const start = target.selectionStart;
                  const end = target.selectionEnd;
                  const next = code.substring(0, start) + '  ' + code.substring(end);
                  setCode(next);
                  setTimeout(() => {
                    target.selectionStart = target.selectionEnd = start + 2;
                  }, 0);
                }
              }}
              rows={16}
              spellCheck={false}
              className="w-full resize-y bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 focus:outline-none"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Live Operation Telemetry */}
          {activeEvent && (
            <div className="grid grid-cols-4 gap-2 pt-1 text-center">
              {[
                ['Iterations', activeEvent.stats.iterations, 'text-indigo-600 dark:text-indigo-400'],
                ['Comparisons', activeEvent.stats.comparisons, 'text-amber-600 dark:text-amber-400'],
                ['Swaps', activeEvent.stats.swaps, 'text-rose-600 dark:text-rose-400'],
                ['Writes', activeEvent.stats.writes, 'text-emerald-600 dark:text-emerald-400'],
              ].map(([lbl, val, cls]) => (
                <div key={String(lbl)} className="rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className={`font-mono text-sm font-extrabold ${cls}`}>{val}</div>
                  <div className="text-[10px] font-semibold text-slate-500">{lbl}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Breakpoint Line Execution + Visual Memory State */}
        <div className="lg:col-span-7 space-y-5">
          {/* Line-by-line Highlight + Clickable Breakpoints */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Line-by-Line Execution (Click line # for Breakpoints)
              </span>
              {breakpoints.length > 0 && (
                <button
                  type="button"
                  onClick={runToBreakpoint}
                  className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-rose-700"
                >
                  <FastForward className="h-3 w-3" /> Run to Breakpoint
                </button>
              )}
            </div>
            <div className="max-h-60 overflow-y-auto rounded-xl bg-slate-950 p-3 font-mono text-xs">
              {codeLines.map((lineText, idx) => {
                const lineNum = idx + 1;
                const isActive = activeEvent?.line === lineNum;
                const hasBp = breakpoints.includes(lineNum);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleBreakpoint(lineNum)}
                    className={`flex cursor-pointer items-center gap-2 rounded px-2 py-0.5 transition ${
                      isActive
                        ? 'bg-amber-500/25 text-amber-200 font-bold'
                        : 'text-slate-300 hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="inline-flex w-4 justify-center">
                      {hasBp ? <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> : null}
                    </span>
                    <span className="w-6 text-right text-slate-500 select-none">{lineNum}</span>
                    <span className="whitespace-pre">{lineText || ' '}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual State: 1D Arrays, 2D Matrices, Call Stack, Stacks/Queues/Maps, Vars, Output */}
          {activeEvent && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
              {/* 1D Arrays */}
              {Object.entries(activeEvent.arrays).map(([arrName, arrVals]) => (
                <div key={arrName}>
                  <div className="text-xs font-bold text-slate-500 mb-2">
                    Array: <code className="text-indigo-600 dark:text-indigo-400">{arrName}</code>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {arrVals.map((val, i) => {
                      const hi = activeEvent.highlights.includes(i);
                      const isChanged =
                        activeEvent.changedCell?.name === arrName &&
                        activeEvent.changedCell.c === undefined &&
                        activeEvent.changedCell.r === i;
                      return (
                        <div key={i} className="flex flex-col items-center">
                          <div
                            className={`flex h-11 min-w-11 items-center justify-center rounded-xl border-2 px-2 font-mono text-sm font-bold transition ${
                              isChanged
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                : hi
                                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                                  : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                            }`}
                          >
                            {val}
                          </div>
                          <span className="mt-1 font-mono text-[10px] text-slate-400">[{i}]</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* 2D Matrices / DP Tables */}
              {Object.entries(activeEvent.matrices).map(([matName, mat]) => (
                <div key={matName}>
                  <div className="text-xs font-bold text-slate-500 mb-2">
                    2D Matrix / DP Table: <code className="text-indigo-600 dark:text-indigo-400">{matName}</code>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="border-collapse font-mono text-xs">
                      <tbody>
                        {mat.map((row, r) => (
                          <tr key={r}>
                            {row.map((cell, c) => {
                              const isChanged =
                                activeEvent.changedCell?.name === matName &&
                                activeEvent.changedCell.r === r &&
                                activeEvent.changedCell.c === c;
                              return (
                                <td
                                  key={c}
                                  className={`h-9 min-w-9 border px-2 text-center font-bold ${
                                    isChanged
                                      ? 'border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                      : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                                  }`}
                                >
                                  {cell}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              {/* Stacks, Queues & HashMaps */}
              {(Object.keys(activeEvent.stacks).length > 0 ||
                Object.keys(activeEvent.queues).length > 0 ||
                Object.keys(activeEvent.maps).length > 0) && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(activeEvent.stacks).map(([name, st]) => (
                    <div key={name} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                      <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1.5">Stack: {name}</div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                        {st.length === 0 ? <span className="text-slate-400">empty</span> : st.map((v, i) => (
                          <span key={i} className="rounded bg-indigo-50 px-2 py-0.5 font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{v}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {Object.entries(activeEvent.queues).map(([name, q]) => (
                    <div key={name} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                      <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1.5">Queue: {name}</div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                        {q.length === 0 ? <span className="text-slate-400">empty</span> : q.map((v, i) => (
                          <span key={i} className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">{v}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                  {Object.entries(activeEvent.maps).map(([name, mp]) => (
                    <div key={name} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                      <div className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-1.5">Map: {name}</div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                        {Object.keys(mp).length === 0 ? <span className="text-slate-400">empty</span> : Object.entries(mp).map(([k, v]) => (
                          <span key={k} className="rounded bg-amber-50 px-2 py-0.5 text-amber-800 dark:bg-amber-950 dark:text-amber-200">
                            {k}→<b>{v}</b>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Call Stack Frames (for Recursion) */}
              {activeEvent.callStack.length > 0 && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3 dark:border-indigo-900 dark:bg-indigo-950/20">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 mb-2">
                    <Layers className="h-3.5 w-3.5" /> Call Stack ({activeEvent.callStack.length} active frames)
                  </div>
                  <div className="space-y-1.5 font-mono text-xs">
                    {[...activeEvent.callStack].reverse().map((frame, i) => (
                      <div key={i} className="rounded-lg bg-white px-3 py-1.5 shadow-2xs dark:bg-slate-900">
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">{frame.fn}({frame.args})</span>
                        <span className="ml-2 text-slate-500">
                          locals: {JSON.stringify(frame.locals)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Variables & Console Output */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Variable Watch
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(activeEvent.vars).length === 0 ? (
                      <span className="text-xs text-slate-400">No scalar variables yet</span>
                    ) : (
                      Object.entries(activeEvent.vars).map(([k, v]) => {
                        const changed = activeEvent.changedVars.includes(k);
                        return (
                          <div
                            key={k}
                            className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${
                              changed
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                                : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                            }`}
                          >
                            <span className="text-slate-500">{k} = </span>
                            <span className="font-bold">{String(v)}</span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Console Output
                  </div>
                  <div className="min-h-12 rounded-xl bg-slate-950 p-3 font-mono text-xs text-emerald-400">
                    {activeEvent.output.length === 0
                      ? '// output appears here'
                      : activeEvent.output.join('\n')}
                  </div>
                </div>
              </div>

              {/* Explanation */}
              <div className="rounded-xl bg-indigo-50/80 px-4 py-2.5 text-xs font-medium text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
                Step {activeEvent.step} / {events.length}: {activeEvent.explanation}
              </div>

              {/* Timeline Scrubber Slider */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-slate-500">Timeline</span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(0, events.length - 1)}
                  value={stepIdx}
                  onChange={(e) => {
                    setPlaying(false);
                    setStepIdx(Number(e.target.value));
                  }}
                  className="w-full accent-indigo-600"
                />
              </div>

              {/* Playback Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx(0);
                    }}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                    aria-label="Reset"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx((s) => Math.max(0, s - 1));
                    }}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                    aria-label="Previous step"
                  >
                    <SkipBack className="h-4 w-4" />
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
                    onClick={() => {
                      setPlaying(false);
                      setStepIdx((s) => Math.min(events.length - 1, s + 1));
                    }}
                    className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                    aria-label="Next step"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Speed</span>
                  <input
                    type="range"
                    min={120}
                    max={1200}
                    step={80}
                    value={1320 - speedMs}
                    onChange={(e) => setSpeedMs(1320 - Number(e.target.value))}
                    className="w-24 accent-indigo-600"
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
