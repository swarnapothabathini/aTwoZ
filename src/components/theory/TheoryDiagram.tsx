import React from 'react';
import type { VisualType } from '../../types/dsa';

export const TheoryDiagram: React.FC<{ type: VisualType }> = ({ type }) => {
  switch (type) {
    case 'array':
    case 'basics':
    case 'sorting':
    case 'binary-search':
    case 'sliding-window':
      return (
        <svg viewBox="0 0 600 130" className="w-full max-w-xl mx-auto" role="img" aria-label="Array memory layout">
          {[10, 24, 35, 42, 58, 71].map((val, idx) => {
            const x = 40 + idx * 86;
            const highlight =
              (type === 'binary-search' && idx === 2) ||
              (type === 'sliding-window' && idx >= 1 && idx <= 3);
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={28}
                  width={80}
                  height={50}
                  rx={8}
                  className={
                    highlight
                      ? 'fill-indigo-100 stroke-indigo-500 dark:fill-indigo-950 dark:stroke-indigo-400'
                      : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'
                  }
                  strokeWidth={2}
                />
                <text
                  x={x + 40}
                  y={58}
                  textAnchor="middle"
                  className="fill-slate-800 dark:fill-slate-100 text-sm font-bold"
                >
                  {val}
                </text>
                <text
                  x={x + 40}
                  y={98}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                >
                  idx {idx}
                </text>
              </g>
            );
          })}
          <text x={300} y={16} textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-semibold">
            {type === 'binary-search'
              ? 'mid = 2 (Split Search Space in Half)'
              : type === 'sliding-window'
                ? 'Active Window [left=1 .. right=3]'
                : 'Contiguous Memory Locations (O(1) Index Access)'}
          </text>
        </svg>
      );

    case 'linked-list':
      return (
        <svg viewBox="0 0 600 120" className="w-full max-w-xl mx-auto" role="img" aria-label="Linked List nodes">
          {[12, 25, 37].map((val, idx) => {
            const x = 35 + idx * 170;
            return (
              <g key={idx}>
                <rect x={x} y={35} width={70} height={42} rx={6} className="fill-indigo-100 stroke-indigo-500 dark:fill-indigo-950 dark:stroke-indigo-400" strokeWidth={2} />
                <rect x={x + 70} y={35} width={40} height={42} rx={6} className="fill-slate-100 stroke-indigo-500 dark:fill-slate-800 dark:stroke-indigo-400" strokeWidth={2} />
                <text x={x + 35} y={61} textAnchor="middle" className="fill-slate-900 dark:fill-white text-sm font-bold">{val}</text>
                <text x={x + 90} y={60} textAnchor="middle" className="fill-slate-500 text-[10px]">next</text>
                <line x1={x + 110} y1={56} x2={x + 162} y2={56} className="stroke-indigo-500" strokeWidth={2} markerEnd="url(#arrow)" />
              </g>
            );
          })}
          <text x={555} y={61} textAnchor="middle" className="fill-rose-500 text-xs font-mono font-bold">NULL</text>
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" className="fill-indigo-500" />
            </marker>
          </defs>
        </svg>
      );

    case 'stack-queue':
      return (
        <svg viewBox="0 0 600 140" className="w-full max-w-xl mx-auto" role="img" aria-label="Stack LIFO and Queue FIFO">
          {/* Stack */}
          <text x={130} y={18} textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold">STACK (LIFO)</text>
          <path d="M75,30 L75,125 L185,125 L185,30" fill="none" className="stroke-slate-400" strokeWidth={2} />
          {[30, 20, 10].map((v, i) => (
            <g key={v}>
              <rect x={85} y={38 + i * 28} width={90} height={24} rx={5} className={i === 0 ? 'fill-indigo-500' : 'fill-slate-200 dark:fill-slate-700'} />
              <text x={130} y={54 + i * 28} textAnchor="middle" className={`text-xs font-bold ${i === 0 ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}>
                {v} {i === 0 ? '(Top)' : ''}
              </text>
            </g>
          ))}
          {/* Queue */}
          <text x={430} y={18} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-bold">QUEUE (FIFO)</text>
          <line x1={300} y1={52} x2={560} y2={52} className="stroke-slate-400" strokeWidth={2} />
          <line x1={300} y1={102} x2={560} y2={102} className="stroke-slate-400" strokeWidth={2} />
          {[10, 20, 30].map((v, i) => (
            <g key={v}>
              <rect x={315 + i * 78} y={60} width={68} height={34} rx={6} className={i === 0 ? 'fill-emerald-500' : 'fill-slate-200 dark:fill-slate-700'} />
              <text x={349 + i * 78} y={82} textAnchor="middle" className={`text-xs font-bold ${i === 0 ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}>{v}</text>
            </g>
          ))}
          <text x={349} y={120} textAnchor="middle" className="fill-emerald-600 text-[11px]">Front (Pop)</text>
          <text x={505} y={120} textAnchor="middle" className="fill-slate-500 text-[11px]">Rear (Push)</text>
        </svg>
      );

    case 'tree':
    case 'bst':
    case 'heap':
    case 'trie':
      return (
        <svg viewBox="0 0 600 170" className="w-full max-w-xl mx-auto" role="img" aria-label="Tree hierarchy">
          <line x1={300} y1={32} x2={190} y2={85} className="stroke-slate-400" strokeWidth={2} />
          <line x1={300} y1={32} x2={410} y2={85} className="stroke-slate-400" strokeWidth={2} />
          <line x1={190} y1={85} x2={130} y2={140} className="stroke-slate-400" strokeWidth={2} />
          <line x1={190} y1={85} x2={250} y2={140} className="stroke-slate-400" strokeWidth={2} />
          <line x1={410} y1={85} x2={350} y2={140} className="stroke-slate-400" strokeWidth={2} />
          <line x1={410} y1={85} x2={470} y2={140} className="stroke-slate-400" strokeWidth={2} />
          {[
            { x: 300, y: 32, label: type === 'bst' ? '8' : type === 'heap' ? '50' : '1', root: true },
            { x: 190, y: 85, label: type === 'bst' ? '3' : type === 'heap' ? '30' : '2' },
            { x: 410, y: 85, label: type === 'bst' ? '10' : type === 'heap' ? '40' : '3' },
            { x: 130, y: 140, label: type === 'bst' ? '1' : type === 'heap' ? '10' : '4' },
            { x: 250, y: 140, label: type === 'bst' ? '6' : type === 'heap' ? '20' : '5' },
            { x: 350, y: 140, label: type === 'bst' ? '9' : type === 'heap' ? '15' : '6' },
            { x: 470, y: 140, label: type === 'bst' ? '14' : type === 'heap' ? '25' : '7' },
          ].map((n, i) => (
            <g key={i}>
              <circle
                cx={n.x}
                cy={n.y}
                r={18}
                className={
                  n.root
                    ? 'fill-indigo-600 stroke-indigo-400'
                    : 'fill-white stroke-indigo-500 dark:fill-slate-800 dark:stroke-indigo-400'
                }
                strokeWidth={2}
              />
              <text
                x={n.x}
                y={n.y + 5}
                textAnchor="middle"
                className={`text-xs font-bold ${n.root ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'graph':
      return (
        <svg viewBox="0 0 600 160" className="w-full max-w-xl mx-auto" role="img" aria-label="Graph nodes and edges">
          <line x1={150} y1={80} x2={260} y2={35} className="stroke-slate-400" strokeWidth={2} />
          <line x1={150} y1={80} x2={260} y2={125} className="stroke-slate-400" strokeWidth={2} />
          <line x1={260} y1={35} x2={380} y2={35} className="stroke-slate-400" strokeWidth={2} />
          <line x1={260} y1={125} x2={380} y2={125} className="stroke-slate-400" strokeWidth={2} />
          <line x1={380} y1={35} x2={460} y2={80} className="stroke-slate-400" strokeWidth={2} />
          <line x1={380} y1={125} x2={460} y2={80} className="stroke-slate-400" strokeWidth={2} />
          <line x1={260} y1={35} x2={260} y2={125} className="stroke-indigo-400" strokeWidth={2} strokeDasharray="4" />
          {[
            { x: 150, y: 80, label: '0' },
            { x: 260, y: 35, label: '1' },
            { x: 260, y: 125, label: '2' },
            { x: 380, y: 35, label: '3' },
            { x: 380, y: 125, label: '4' },
            { x: 460, y: 80, label: '5' },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r={18} className="fill-indigo-600 stroke-indigo-300" strokeWidth={2} />
              <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-white text-xs font-bold">{n.label}</text>
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 600 120" className="w-full max-w-xl mx-auto" role="img" aria-label="Algorithm flow">
          {['Input State', 'Core Logic / Transition', 'Optimal Output'].map((step, i) => {
            const x = 40 + i * 190;
            return (
              <g key={step}>
                <rect x={x} y={35} width={150} height={46} rx={10} className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950/60 dark:stroke-indigo-400" strokeWidth={2} />
                <text x={x + 75} y={63} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-semibold">{step}</text>
                {i < 2 && <line x1={x + 152} y1={58} x2={x + 188} y2={58} className="stroke-indigo-500" strokeWidth={2} />}
              </g>
            );
          })}
        </svg>
      );
  }
};
