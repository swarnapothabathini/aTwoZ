import React from 'react';
import type { SQVisualKind } from '../../data/stacksQueuesData';

export const SQDiagram: React.FC<{ kind: SQVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'stack-lifo':
      return (
        <svg viewBox="0 0 340 135" className="w-full max-w-sm" role="img" aria-label="Stack LIFO diagram">
          <path d="M 110 28 L 110 116 L 230 116 L 230 28" fill="none" className="stroke-slate-400" strokeWidth="2.5" />
          {[
            [42, '30 (Top)', true],
            [68, '20', false],
            [92, '10', false],
          ].map(([y, lbl, isTop]) => (
            <g key={String(lbl)}>
              <rect
                x="120"
                y={Number(y)}
                width="100"
                height="20"
                rx="4"
                className={isTop ? 'fill-indigo-600' : 'fill-slate-200 dark:fill-slate-700'}
              />
              <text
                x="170"
                y={Number(y) + 14}
                textAnchor="middle"
                className={`text-[10px] font-bold ${isTop ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}
              >
                {lbl}
              </text>
            </g>
          ))}
          <text x="65" y="45" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">push() →</text>
          <text x="275" y="45" textAnchor="middle" className="fill-rose-500 text-[10px] font-bold">→ pop()</text>
          <text x="170" y="130" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            LIFO: Last-In, First-Out at Top
          </text>
        </svg>
      );

    case 'circular-queue':
      return (
        <svg viewBox="0 0 340 130" className="w-full max-w-sm" role="img" aria-label="Circular Queue Ring Buffer">
          <circle cx="170" cy="60" r="44" fill="none" className="stroke-indigo-500/30" strokeWidth="18" />
          {[
            [170, 16, '40 (R)'],
            [214, 60, '10'],
            [170, 104, '20 (F)'],
            [126, 60, '30'],
          ].map(([x, y, lbl]) => (
            <g key={String(lbl)}>
              <circle cx={Number(x)} cy={Number(y)} r="14" className="fill-indigo-600" />
              <text x={Number(x)} y={Number(y) + 3} textAnchor="middle" className="fill-white text-[8.5px] font-bold">{lbl}</text>
            </g>
          ))}
          <text x="170" y="63" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[9px] font-mono font-bold">
            (i+1) % N
          </text>
        </svg>
      );

    case 'deque':
      return (
        <svg viewBox="0 0 340 115" className="w-full max-w-sm" role="img" aria-label="Double-Ended Queue">
          {[5, 10, 20, 35].map((v, i) => (
            <g key={v}>
              <rect x={75 + i * 48} y="38" width="44" height="32" rx="5" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.6" />
              <text x={97 + i * 48} y="58" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">{v}</text>
            </g>
          ))}
          <text x="38" y="48" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">push_front</text>
          <text x="38" y="64" textAnchor="middle" className="fill-rose-500 text-[9px] font-bold">pop_front</text>
          <text x="302" y="48" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">push_back</text>
          <text x="302" y="64" textAnchor="middle" className="fill-rose-500 text-[9px] font-bold">pop_back</text>
          <text x="170" y="96" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            O(1) insertion &amp; deletion at BOTH ends
          </text>
        </svg>
      );

    case 'queue-via-stacks':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Queue using two stacks">
          <rect x="30" y="25" width="85" height="70" rx="6" className="fill-sky-500/15 stroke-sky-500" />
          <text x="72" y="42" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10px] font-bold">inStack</text>
          <text x="72" y="62" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-xs font-mono">[1, 2, 3]</text>
          <text x="170" y="55" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">Pour →</text>
          <text x="170" y="70" textAnchor="middle" className="fill-slate-500 text-[8.5px]">(Reverses)</text>
          <rect x="225" y="25" width="85" height="70" rx="6" className="fill-emerald-500/15 stroke-emerald-500" />
          <text x="267" y="42" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">outStack</text>
          <text x="267" y="62" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-xs font-mono">[3, 2, 1]</text>
          <text x="170" y="112" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Oldest element (1) is now on top of outStack → O(1) amortized!
          </text>
        </svg>
      );

    case 'expressions':
      return (
        <svg viewBox="0 0 340 115" className="w-full max-w-sm" role="img" aria-label="Infix to Postfix conversion">
          <rect x="20" y="20" width="90" height="30" rx="6" className="fill-indigo-500/20 stroke-indigo-500" />
          <text x="65" y="39" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono font-bold">a + b * c</text>
          <text x="130" y="39" textAnchor="middle" className="fill-slate-500 text-xs font-bold">→</text>
          <rect x="150" y="20" width="75" height="30" rx="6" className="fill-amber-500/20 stroke-amber-500" />
          <text x="187" y="39" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">Op Stack</text>
          <text x="240" y="39" textAnchor="middle" className="fill-slate-500 text-xs font-bold">→</text>
          <rect x="255" y="20" width="70" height="30" rx="6" className="fill-emerald-600" />
          <text x="290" y="39" textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">abc*+</text>
          <text x="170" y="88" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Postfix needs zero parentheses &amp; evaluates in 1 O(N) pass
          </text>
        </svg>
      );

    case 'monotonic-stack':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Monotonic Stack Next Greater Element">
          {[
            [35, 36, '2'],
            [95, 22, '1'],
            [155, 64, '5'],
            [215, 42, '3'],
            [275, 76, '6'],
          ].map(([x, h, lbl]) => (
            <g key={String(lbl)}>
              <rect x={Number(x)} y={90 - Number(h)} width="32" height={Number(h)} rx="4" className="fill-indigo-500/30 stroke-indigo-500" />
              <text x={Number(x) + 16} y="106" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-bold">{lbl}</text>
            </g>
          ))}
          <path d="M 51 50 Q 105 12, 165 24" fill="none" className="stroke-emerald-500" strokeWidth="2" strokeDasharray="3 2" />
          <text x="112" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">NGE = 5</text>
        </svg>
      );

    case 'histogram':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Largest Rectangle in Histogram">
          {[
            [40, 24, false],
            [82, 12, false],
            [124, 60, true],
            [166, 72, true],
            [208, 24, false],
            [250, 36, false],
          ].map(([x, h, hi], i) => (
            <rect
              key={i}
              x={Number(x)}
              y={96 - Number(h)}
              width="38"
              height={Number(h)}
              className={hi ? 'fill-emerald-500/40 stroke-emerald-500' : 'fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-700'}
              strokeWidth="1.5"
            />
          ))}
          <rect x="124" y="36" width="80" height="60" fill="none" className="stroke-amber-500" strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="170" y="114" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[9.5px] font-bold">
            Max Area = 5 × 2 = 10
          </text>
        </svg>
      );

    case 'sliding-window-max':
      return (
        <svg viewBox="0 0 340 115" className="w-full max-w-sm" role="img" aria-label="Sliding Window Maximum Deque">
          {[1, 3, -1, -3, 5, 3].map((v, i) => (
            <g key={i}>
              <rect
                x={28 + i * 48}
                y="34"
                width="42"
                height="30"
                rx="5"
                className={i >= 1 && i <= 3 ? 'fill-indigo-500/25 stroke-indigo-500' : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'}
                strokeWidth="1.8"
              />
              <text x={49 + i * 48} y="53" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">{v}</text>
            </g>
          ))}
          <text x="140" y="22" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[9.5px] font-bold">
            Window k=3 → Deque Front = 3
          </text>
          <text x="170" y="92" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Pop expired from front; pop smaller from back → O(N)
          </text>
        </svg>
      );

    case 'min-stack':
    default:
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Min Stack pairs">
          {[
            [20, '(-3, min=-3)'],
            [48, '( 0, min=-2)'],
            [76, '(-2, min=-2)'],
          ].map(([y, txt], idx) => (
            <g key={String(txt)}>
              <rect x="85" y={Number(y)} width="170" height="22" rx="5" className={idx === 0 ? 'fill-emerald-600' : 'fill-slate-200 dark:fill-slate-800'} />
              <text x="170" y={Number(y) + 15} textAnchor="middle" className={`text-[10px] font-mono font-bold ${idx === 0 ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}>
                {txt}
              </text>
            </g>
          ))}
          <text x="170" y="112" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Each frame caches minSoFar → getMin() in O(1)
          </text>
        </svg>
      );
  }
};
