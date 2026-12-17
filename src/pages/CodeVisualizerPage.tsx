import React, { useEffect, useState } from 'react';
import { AlertCircle, Pause, Play, RotateCcw, SkipBack, SkipForward, Terminal } from 'lucide-react';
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
  ],
  javascript: [
    {
      name: 'Prefix Sum Loop',
      code: `let arr = [2, 4, 1, 5];
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}
console.log(sum);`,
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
  const [speedMs, setSpeedMs] = useState(650);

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
    const t = setTimeout(() => setStepIdx((s) => s + 1), speedMs);
    return () => clearTimeout(t);
  }, [playing, stepIdx, events.length, speedMs]);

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

  const activeEvent = events[Math.min(stepIdx, Math.max(0, events.length - 1))];
  const codeLines = code.split('\n');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              Safe Instrumented Execution Tracer
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              My Code Visualizer Studio
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Write or paste code using variables, 1D arrays/vectors, loops (<code className="font-mono">for</code>/<code className="font-mono">while</code>), conditionals (<code className="font-mono">if/else</code>), <code className="font-mono">swap</code>, and <code className="font-mono">cout/print</code> to inspect every execution step locally without unsafe <code className="font-mono">eval()</code>.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {(['cpp', 'python', 'javascript'] as TracerLang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  setLang(l);
                  setCode(PRESETS[l][0].code);
                  handleVisualize(PRESETS[l][0].code, l);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold uppercase transition ${
                  lang === l
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {l === 'cpp' ? 'C++' : l}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS[lang].map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setCode(p.code);
                handleVisualize(p.code, lang);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              Preset: {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: Code Editor */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Terminal className="h-4 w-4 text-indigo-500" /> Code Editor
            </span>
            <button
              type="button"
              onClick={() => handleVisualize()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Play className="h-3.5 w-3.5" /> Visualize Execution
            </button>
          </div>

          <textarea
            rows={12}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="w-full rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100 outline-none focus:border-indigo-500 dark:border-slate-800"
          />

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">Syntax / Tracer Notice</div>
                <div>{error}</div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Execution Visualization */}
        <div className="lg:col-span-7 space-y-4">
          {/* Active Line View */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Line-by-Line Execution
            </div>
            <div className="max-h-48 overflow-y-auto rounded-xl bg-slate-950 p-3 font-mono text-xs">
              {codeLines.map((ln, idx) => {
                const lineNum = idx + 1;
                const isActive = activeEvent?.line === lineNum;
                return (
                  <div
                    key={lineNum}
                    className={`flex gap-3 rounded px-2 py-0.5 ${
                      isActive ? 'bg-amber-500/25 text-amber-200 font-bold' : 'text-slate-400'
                    }`}
                  >
                    <span className="w-5 select-none text-right text-slate-600">{lineNum}</span>
                    <span className="whitespace-pre">{ln || ' '}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Arrays & Variables */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/70">
            {activeEvent && Object.entries(activeEvent.arrays).map(([name, arr]) => (
              <div key={name}>
                <div className="text-xs font-bold text-slate-500 mb-2">Array: <code className="text-indigo-600 dark:text-indigo-400">{name}</code></div>
                <div className="flex flex-wrap gap-2">
                  {arr.map((val, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div
                        className={`flex h-10 min-w-[42px] items-center justify-center rounded-lg border-2 px-2.5 font-mono text-xs font-bold ${
                          activeEvent.highlights.includes(idx)
                            ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                            : 'border-slate-300 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {val}
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">[{idx}]</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Variable Watch</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeEvent && Object.keys(activeEvent.vars).length > 0 ? (
                    Object.entries(activeEvent.vars).map(([k, v]) => (
                      <div key={k} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-800">
                        <span className="text-slate-500">{k} = </span>
                        <span className="font-bold text-indigo-600 dark:text-indigo-400">{String(v)}</span>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">No scalar variables yet</span>
                  )}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Console Output</div>
                <div className="mt-2 min-h-[44px] rounded-xl bg-slate-950 p-2.5 font-mono text-xs text-emerald-400">
                  {activeEvent && activeEvent.output.length > 0
                    ? activeEvent.output.join('\n')
                    : '// output appears here'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM: Execution Timeline */}
      {events.length > 0 && activeEvent && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="rounded-xl bg-indigo-50/70 px-4 py-2.5 text-xs sm:text-sm font-medium text-indigo-950 dark:bg-indigo-950/30 dark:text-indigo-200">
            <span className="mr-2 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
              Step {stepIdx + 1}/{events.length}:
            </span>
            {activeEvent.explanation}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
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
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => { setPlaying(false); setStepIdx((s) => Math.min(events.length - 1, s + 1)); }}
                disabled={stepIdx === events.length - 1}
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
                min={200}
                max={1400}
                step={100}
                value={1600 - speedMs}
                onChange={(e) => setSpeedMs(1600 - Number(e.target.value))}
                className="accent-indigo-600"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
