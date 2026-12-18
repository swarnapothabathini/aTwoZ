import React, { useState } from 'react';
import type { ComplexityClassItem } from '../../data/timeComplexityData';

/* -------------------------------------------------------------------------- */
/* 1. Master Big-O Growth Rate Comparison Chart (SVG)                         */
/* -------------------------------------------------------------------------- */
export const MasterComplexityChart: React.FC = () => {
  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 680 340"
        className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
        role="img"
        aria-label="Big-O Time Complexity Growth Comparison Chart"
      >
        {/* Background performance zones */}
        <rect x="65" y="25" width="585" height="90" className="fill-rose-500/8 dark:fill-rose-500/10" />
        <rect x="65" y="115" width="585" height="75" className="fill-amber-500/8 dark:fill-amber-500/10" />
        <rect x="65" y="190" width="585" height="105" className="fill-emerald-500/8 dark:fill-emerald-500/10" />

        {/* Zone labels */}
        <text x="640" y="42" textAnchor="end" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">
          HORRIBLE / TLE ZONE
        </text>
        <text x="640" y="132" textAnchor="end" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">
          FAIR / CAUTION ZONE
        </text>
        <text x="640" y="285" textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">
          EXCELLENT / FAST ZONE
        </text>

        {/* Grid lines */}
        {[70, 125, 180, 235].map((y) => (
          <line
            key={y}
            x1="65"
            y1={y}
            x2="650"
            y2={y}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeDasharray="4 4"
          />
        ))}
        {[160, 260, 360, 460, 560].map((x) => (
          <line
            key={x}
            x1={x}
            y1="25"
            x2={x}
            y2="295"
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeDasharray="4 4"
          />
        ))}

        {/* Axes */}
        <line x1="65" y1="25" x2="65" y2="295" className="stroke-slate-500" strokeWidth="2" />
        <line x1="65" y1="295" x2="650" y2="295" className="stroke-slate-500" strokeWidth="2" />
        <text x="360" y="325" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-xs font-semibold">
          Input Size (n) →
        </text>
        <text
          x="22"
          y="160"
          textAnchor="middle"
          transform="rotate(-90 22 160)"
          className="fill-slate-600 dark:fill-slate-300 text-xs font-semibold"
        >
          Operations / Time →
        </text>

        {/* Curves */}
        {/* O(1) */}
        <path d="M 65 282 L 620 282" fill="none" className="stroke-emerald-500" strokeWidth="2.8" />
        <text x="624" y="285" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">O(1)</text>

        {/* O(log n) */}
        <path d="M 65 292 Q 160 258, 620 248" fill="none" className="stroke-teal-500" strokeWidth="2.8" />
        <text x="624" y="251" className="fill-teal-600 dark:fill-teal-400 text-[11px] font-bold">O(log n)</text>

        {/* O(sqrt(n)) */}
        <path d="M 65 294 Q 210 232, 620 212" fill="none" className="stroke-cyan-500" strokeWidth="2.5" strokeDasharray="6 3" />
        <text x="624" y="215" className="fill-cyan-600 dark:fill-cyan-400 text-[11px] font-bold">O(√n)</text>

        {/* O(n) */}
        <path d="M 65 295 L 540 165" fill="none" className="stroke-sky-500" strokeWidth="2.8" />
        <text x="545" y="168" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold">O(n)</text>

        {/* O(n log n) */}
        <path d="M 65 295 Q 290 225, 455 100" fill="none" className="stroke-indigo-500" strokeWidth="2.8" />
        <text x="460" y="102" className="fill-indigo-600 dark:fill-indigo-400 text-[11px] font-bold">O(n log n)</text>

        {/* O(n^2) */}
        <path d="M 65 295 Q 225 250, 295 30" fill="none" className="stroke-amber-500" strokeWidth="2.8" />
        <text x="302" y="40" className="fill-amber-600 dark:fill-amber-400 text-[11px] font-bold">O(n²)</text>

        {/* O(2^n) */}
        <path d="M 65 295 Q 160 275, 195 30" fill="none" className="stroke-rose-500" strokeWidth="2.8" />
        <text x="200" y="40" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-bold">O(2ⁿ)</text>

        {/* O(n!) */}
        <path d="M 65 295 Q 115 280, 132 30" fill="none" className="stroke-purple-600" strokeWidth="2.8" />
        <text x="136" y="40" className="fill-purple-600 dark:fill-purple-400 text-[11px] font-bold">O(n!)</text>
      </svg>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Asymptotic Notations (O, Ω, Θ) Visual Diagram                           */
/* -------------------------------------------------------------------------- */
export const AsymptoticBoundsDiagram: React.FC = () => {
  return (
    <svg
      viewBox="0 0 660 200"
      className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
      role="img"
      aria-label="Big-O, Big-Omega, and Big-Theta asymptotic bounds"
    >
      {/* Panel 1: Big-O */}
      <g transform="translate(15, 12)">
        <rect width="195" height="176" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" />
        <text x="97" y="22" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold">
          Big-O: f(n) = O(g(n))
        </text>
        <line x1="25" y1="150" x2="175" y2="150" className="stroke-slate-400" strokeWidth="1.5" />
        <line x1="25" y1="40" x2="25" y2="150" className="stroke-slate-400" strokeWidth="1.5" />
        <path d="M 25 135 Q 80 70, 170 48" fill="none" className="stroke-rose-500" strokeWidth="2" strokeDasharray="4 2" />
        <path d="M 25 110 Q 90 125, 170 72" fill="none" className="stroke-indigo-500" strokeWidth="2.2" />
        <line x1="68" y1="40" x2="68" y2="150" className="stroke-slate-400" strokeDasharray="3 3" />
        <text x="68" y="164" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">n₀</text>
        <text x="150" y="45" className="fill-rose-500 text-[10px] font-bold">c·g(n)</text>
        <text x="150" y="88" className="fill-indigo-500 text-[10px] font-bold">f(n)</text>
      </g>

      {/* Panel 2: Big-Omega */}
      <g transform="translate(232, 12)">
        <rect width="195" height="176" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" />
        <text x="97" y="22" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-bold">
          Big-Omega: f(n) = Ω(g(n))
        </text>
        <line x1="25" y1="150" x2="175" y2="150" className="stroke-slate-400" strokeWidth="1.5" />
        <line x1="25" y1="40" x2="25" y2="150" className="stroke-slate-400" strokeWidth="1.5" />
        <path d="M 25 130 Q 85 95, 170 50" fill="none" className="stroke-indigo-500" strokeWidth="2.2" />
        <path d="M 25 110 Q 95 130, 170 92" fill="none" className="stroke-emerald-500" strokeWidth="2" strokeDasharray="4 2" />
        <line x1="65" y1="40" x2="65" y2="150" className="stroke-slate-400" strokeDasharray="3 3" />
        <text x="65" y="164" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">n₀</text>
        <text x="150" y="46" className="fill-indigo-500 text-[10px] font-bold">f(n)</text>
        <text x="145" y="106" className="fill-emerald-500 text-[10px] font-bold">c·g(n)</text>
      </g>

      {/* Panel 3: Big-Theta */}
      <g transform="translate(450, 12)">
        <rect width="195" height="176" rx="10" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" />
        <text x="97" y="22" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-xs font-bold">
          Big-Theta: f(n) = Θ(g(n))
        </text>
        <line x1="25" y1="150" x2="175" y2="150" className="stroke-slate-400" strokeWidth="1.5" />
        <line x1="25" y1="40" x2="25" y2="150" className="stroke-slate-400" strokeWidth="1.5" />
        <path d="M 25 130 Q 85 75, 170 46" fill="none" className="stroke-rose-500" strokeWidth="1.8" strokeDasharray="4 2" />
        <path d="M 25 122 Q 90 100, 170 68" fill="none" className="stroke-indigo-500" strokeWidth="2.2" />
        <path d="M 25 112 Q 95 128, 170 92" fill="none" className="stroke-emerald-500" strokeWidth="1.8" strokeDasharray="4 2" />
        <line x1="65" y1="40" x2="65" y2="150" className="stroke-slate-400" strokeDasharray="3 3" />
        <text x="65" y="164" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">n₀</text>
        <text x="143" y="42" className="fill-rose-500 text-[9px] font-bold">c₂·g(n)</text>
        <text x="150" y="64" className="fill-indigo-500 text-[10px] font-bold">f(n)</text>
        <text x="143" y="106" className="fill-emerald-500 text-[9px] font-bold">c₁·g(n)</text>
      </g>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Per-Complexity Mini Visual SVG                                          */
/* -------------------------------------------------------------------------- */
export const ComplexityMiniDiagram: React.FC<{ kind: ComplexityClassItem['visualKind'] }> = ({ kind }) => {
  switch (kind) {
    case 'constant':
    case 'ackermann':
      return (
        <svg viewBox="0 0 320 90" className="w-full max-w-xs" role="img" aria-label="Constant O(1) direct access">
          {[14, 28, 42, 56, 70].map((v, i) => (
            <g key={v}>
              <rect
                x={20 + i * 56}
                y={36}
                width={48}
                height={34}
                rx={6}
                className={i === 3 ? 'fill-emerald-500/20 stroke-emerald-500' : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'}
                strokeWidth={2}
              />
              <text x={44 + i * 56} y={58} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">
                {v}
              </text>
            </g>
          ))}
          <path d="M 160 12 L 212 32" className="stroke-emerald-500" strokeWidth={2} fill="none" />
          <text x={156} y={14} textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">
            {kind === 'ackermann' ? 'α(n) ≤ 4 hops!' : 'Direct Jump arr[3] (1 step)'}
          </text>
        </svg>
      );

    case 'logarithmic':
    case 'loglog':
      return (
        <svg viewBox="0 0 320 95" className="w-full max-w-xs" role="img" aria-label="Logarithmic halving diagram">
          <rect x={15} y={12} width={290} height={18} rx={4} className="fill-teal-500/20 stroke-teal-500" />
          <text x={160} y={24} textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[10px] font-mono">n = 16</text>
          <rect x={15} y={38} width={142} height={18} rx={4} className="fill-teal-500/30 stroke-teal-500" />
          <text x={86} y={50} textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[10px] font-mono">n/2 = 8</text>
          <rect x={15} y={64} width={68} height={18} rx={4} className="fill-teal-500/45 stroke-teal-500" />
          <text x={49} y={76} textAnchor="middle" className="fill-teal-800 dark:fill-teal-200 text-[10px] font-mono">n/4 = 4</text>
          <text x={175} y={76} className="fill-slate-500 text-[10px] font-semibold">
            {kind === 'loglog' ? 'Shrinks n → √n per step' : 'Halves search space each step'}
          </text>
        </svg>
      );

    case 'sqrt':
    case 'nsqrtn':
      return (
        <svg viewBox="0 0 320 90" className="w-full max-w-xs" role="img" aria-label="Square root blocks diagram">
          {[0, 1, 2, 3].map((b) => (
            <g key={b}>
              <rect
                x={18 + b * 72}
                y={26}
                width={62}
                height={38}
                rx={6}
                className={b === 1 || b === 2 ? 'fill-cyan-500/20 stroke-cyan-500' : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'}
                strokeWidth={1.8}
              />
              <text x={49 + b * 72} y={49} textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[10px] font-mono">
                Block √n
              </text>
            </g>
          ))}
          <text x={160} y={80} textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-400 text-[10px] font-semibold">
            √n blocks × √n size = n total elements
          </text>
        </svg>
      );

    case 'linear':
    case 'nloglogn':
      return (
        <svg viewBox="0 0 320 85" className="w-full max-w-xs" role="img" aria-label="Linear scan diagram">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x={16 + i * 48} y={24} width={40} height={30} rx={5} className="fill-sky-500/20 stroke-sky-500" strokeWidth={1.5} />
              <text x={36 + i * 48} y={43} textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">
                i={i}
              </text>
            </g>
          ))}
          <line x1="25" y1="68" x2="290" y2="68" className="stroke-sky-500" strokeWidth={2} />
          <text x="160" y="80" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[10px] font-semibold">
            Single pass left → right (n steps)
          </text>
        </svg>
      );

    case 'linearithmic':
      return (
        <svg viewBox="0 0 320 95" className="w-full max-w-xs" role="img" aria-label="O(n log n) divide and merge tree">
          <rect x={100} y={8} width={120} height={18} rx={4} className="fill-indigo-500/25 stroke-indigo-500" />
          <text x={160} y={20} textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-mono">n (Level 0)</text>
          <rect x={45} y={36} width={90} height={18} rx={4} className="fill-indigo-500/25 stroke-indigo-500" />
          <text x={90} y={48} textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-mono">n/2</text>
          <rect x={185} y={36} width={90} height={18} rx={4} className="fill-indigo-500/25 stroke-indigo-500" />
          <text x={230} y={48} textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-mono">n/2</text>
          {[28, 95, 165, 232].map((x, idx) => (
            <rect key={idx} x={x} y={64} width={56} height={16} rx={4} className="fill-indigo-500/25 stroke-indigo-500" />
          ))}
          <text x={160} y={91} textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
            log₂(n) levels × O(n) work per level
          </text>
        </svg>
      );

    case 'quadratic':
    case 'cubic':
    case 'polynomial':
      return (
        <svg viewBox="0 0 320 95" className="w-full max-w-xs" role="img" aria-label="Quadratic n x n grid">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={85 + c * 22}
                y={8 + r * 18}
                width={18}
                height={14}
                rx={2}
                className={c >= r ? 'fill-amber-500/35 stroke-amber-500' : 'fill-amber-500/15 stroke-amber-400'}
              />
            ))
          )}
          <text x={185} y={45} className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">
            {kind === 'cubic' ? 'n × n × n cube' : kind === 'polynomial' ? 'nᵏ hypercube' : 'n × n pairs'}
          </text>
          <text x={160} y={91} textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
            Nested loops multiply dimensions
          </text>
        </svg>
      );

    case 'exponential':
    case 'kexp':
    case 'factorial':
    default:
      return (
        <svg viewBox="0 0 320 95" className="w-full max-w-xs" role="img" aria-label="Exponential branching tree">
          <circle cx={160} cy={16} r={9} className="fill-rose-500/30 stroke-rose-500" strokeWidth={1.8} />
          <line x1={154} y1={23} x2={96} y2={42} className="stroke-rose-400" strokeWidth={1.5} />
          <line x1={166} y1={23} x2={224} y2={42} className="stroke-rose-400" strokeWidth={1.5} />
          <circle cx={92} cy={46} r={8} className="fill-rose-500/30 stroke-rose-500" strokeWidth={1.8} />
          <circle cx={228} cy={46} r={8} className="fill-rose-500/30 stroke-rose-500" strokeWidth={1.8} />
          {[56, 128, 192, 264].map((x, idx) => (
            <g key={x}>
              <line x1={idx < 2 ? 92 : 228} y1={54} x2={x} y2={70} className="stroke-rose-400" strokeWidth={1.4} />
              <circle cx={x} cy={74} r={7} className="fill-rose-500/30 stroke-rose-500" strokeWidth={1.5} />
            </g>
          ))}
          <text x={160} y={92} textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-semibold">
            {kind === 'factorial' ? 'n! permutations (n, n-1, n-2...)' : 'Branching explodes at every depth'}
          </text>
        </svg>
      );
  }
};

/* -------------------------------------------------------------------------- */
/* 4. Recursion Tree Diagram for T(n) = 2T(n/2) + cn                          */
/* -------------------------------------------------------------------------- */
export const RecursionTreeDiagram: React.FC = () => (
  <svg
    viewBox="0 0 640 210"
    className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    role="img"
    aria-label="Recursion tree for Merge Sort T(n) = 2T(n/2) + cn"
  >
    <text x="20" y="22" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold">
      Recursion Tree: T(n) = 2T(n/2) + cn
    </text>

    {/* Level 0 */}
    <rect x="200" y="34" width="90" height="26" rx="6" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.8" />
    <text x="245" y="51" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-mono font-bold">cn</text>
    <text x="590" y="51" textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-mono">Level 0: cn</text>

    {/* Level 1 */}
    <line x1="225" y1="60" x2="155" y2="86" className="stroke-slate-400" strokeWidth="1.5" />
    <line x1="265" y1="60" x2="335" y2="86" className="stroke-slate-400" strokeWidth="1.5" />
    <rect x="115" y="86" width="80" height="24" rx="6" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.6" />
    <text x="155" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-mono">cn/2</text>
    <rect x="295" y="86" width="80" height="24" rx="6" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.6" />
    <text x="335" y="102" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-mono">cn/2</text>
    <text x="590" y="102" textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-mono">Level 1: 2(cn/2) = cn</text>

    {/* Level 2 */}
    <line x1="140" y1="110" x2="95" y2="136" className="stroke-slate-400" strokeWidth="1.3" />
    <line x1="170" y1="110" x2="205" y2="136" className="stroke-slate-400" strokeWidth="1.3" />
    <line x1="320" y1="110" x2="285" y2="136" className="stroke-slate-400" strokeWidth="1.3" />
    <line x1="350" y1="110" x2="395" y2="136" className="stroke-slate-400" strokeWidth="1.3" />
    {[65, 175, 255, 365].map((x) => (
      <g key={x}>
        <rect x={x} y={136} width={60} height={22} rx={5} className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.5" />
        <text x={x + 30} y={151} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-mono">cn/4</text>
      </g>
    ))}
    <text x="590" y="151" textAnchor="end" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-mono">Level 2: 4(cn/4) = cn</text>

    {/* Total */}
    <line x1="20" y1="172" x2="620" y2="172" className="stroke-slate-200 dark:stroke-slate-800" />
    <text x="320" y="194" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold">
      Height = log₂(n) levels × cn work per level = Θ(n log n)
    </text>
  </svg>
);

/* -------------------------------------------------------------------------- */
/* 5. Amortized Dynamic Array Doubling Diagram                                */
/* -------------------------------------------------------------------------- */
export const AmortizedResizeDiagram: React.FC = () => {
  const costs = [1, 2, 3, 1, 5, 1, 1, 1, 9, 1, 1, 1, 1, 1, 1, 1];
  return (
    <svg
      viewBox="0 0 640 165"
      className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
      role="img"
      aria-label="Amortized cost of vector push_back with 2x resizing"
    >
      <text x="20" y="20" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold">
        std::vector::push_back() Cost per Insertion (Capacity doubles at 1, 2, 4, 8...)
      </text>
      <line x1="35" y1="130" x2="610" y2="130" className="stroke-slate-400" strokeWidth="1.5" />
      {costs.map((c, idx) => {
        const h = c * 9;
        const x = 45 + idx * 35;
        const isSpike = c > 1;
        return (
          <g key={idx}>
            <rect
              x={x}
              y={130 - h}
              width={22}
              height={h}
              rx={3}
              className={isSpike ? 'fill-amber-500' : 'fill-emerald-500/80'}
            />
            <text x={x + 11} y={145} textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
              {idx + 1}
            </text>
            {isSpike && (
              <text x={x + 11} y={124 - h} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[9px] font-bold">
                {c}
              </text>
            )}
          </g>
        );
      })}
      {/* Average line ~3 */}
      <line x1="35" y1="103" x2="610" y2="103" className="stroke-indigo-500" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="605" y="96" textAnchor="end" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">
        Amortized Average ≤ 3 ops = O(1)
      </text>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Interactive 1-Second Rule & Operation Counter                           */
/* -------------------------------------------------------------------------- */
const PRESET_NS = [10, 20, 100, 1000, 10000, 100000, 1000000];
const ONE_SEC_OPS = 1e8;

function formatOps(val: number): string {
  if (!Number.isFinite(val) || val > 1e18) return '> 10¹⁸ (Cosmic)';
  if (val >= 1e9) return `${(val / 1e9).toFixed(2)} × 10⁹`;
  if (val >= 1e6) return `${(val / 1e6).toFixed(2)} × 10⁶`;
  return Math.round(val).toLocaleString();
}

export const OneSecondCalculator: React.FC = () => {
  const [n, setN] = useState<number>(1000);

  const rows = [
    { label: 'O(1)', ops: 1 },
    { label: 'O(log n)', ops: Math.max(1, Math.log2(n)) },
    { label: 'O(√n)', ops: Math.sqrt(n) },
    { label: 'O(n)', ops: n },
    { label: 'O(n log n)', ops: n * Math.max(1, Math.log2(n)) },
    { label: 'O(n √n)', ops: n * Math.sqrt(n) },
    { label: 'O(n²)', ops: n * n },
    { label: 'O(n³)', ops: n * n * n },
    { label: 'O(2ⁿ)', ops: n <= 60 ? Math.pow(2, n) : Infinity },
    {
      label: 'O(n!)',
      ops:
        n <= 20
          ? Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a * b, 1)
          : Infinity,
    },
  ];

  return (
    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 dark:border-indigo-900 dark:bg-indigo-950/20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Interactive 1-Second Rule Simulator (1 sec ≈ 10⁸ ops)
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Select an input size <code className="font-mono font-bold">n</code> to see which complexities pass (AC) or hit Time Limit Exceeded (TLE).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_NS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setN(val)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                n === val
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              n={val >= 1000 ? `${val / 1000}k` : val}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {rows.map((r) => {
          const passes = r.ops <= ONE_SEC_OPS;
          return (
            <div
              key={r.label}
              className={`rounded-xl border p-3 ${
                passes
                  ? 'border-emerald-200 bg-white dark:border-emerald-900/60 dark:bg-slate-900'
                  : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{r.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    passes
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  {passes ? 'AC ✓' : 'TLE ✗'}
                </span>
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                {formatOps(r.ops)} ops
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
