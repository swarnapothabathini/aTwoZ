import React from 'react';
import type { TreeVisualKind } from '../../data/treesData';

export const TreeDiagram: React.FC<{ kind: TreeVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'fundamentals':
      return (
        <svg viewBox="0 0 340 135" className="w-full max-w-sm" role="img" aria-label="Tree terminology diagram">
          <line x1="170" y1="24" x2="105" y2="62" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="170" y1="24" x2="235" y2="62" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="62" x2="65" y2="104" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="62" x2="145" y2="104" className="stroke-slate-400" strokeWidth="1.8" />
          <circle cx="170" cy="24" r="13" className="fill-indigo-600" />
          <text x="170" y="28" textAnchor="middle" className="fill-white text-[10px] font-bold">Root</text>
          <text x="205" y="26" className="fill-indigo-600 dark:fill-indigo-400 text-[9px] font-bold">Depth 0</text>
          <circle cx="105" cy="62" r="12" className="fill-sky-500" />
          <text x="105" y="66" textAnchor="middle" className="fill-white text-[10px] font-bold">B</text>
          <circle cx="235" cy="62" r="12" className="fill-emerald-500" />
          <text x="235" y="66" textAnchor="middle" className="fill-white text-[10px] font-bold">C</text>
          <text x="275" y="65" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">Leaf</text>
          <circle cx="65" cy="104" r="12" className="fill-emerald-500" />
          <text x="65" y="108" textAnchor="middle" className="fill-white text-[10px] font-bold">D</text>
          <circle cx="145" cy="104" r="12" className="fill-emerald-500" />
          <text x="145" y="108" textAnchor="middle" className="fill-white text-[10px] font-bold">E</text>
          <text x="170" y="128" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            V = 5 nodes, E = 4 edges (Height = 2)
          </text>
        </svg>
      );

    case 'n-ary':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="N-ary Tree diagram">
          {[70, 135, 205, 270].map((x) => (
            <line key={x} x1="170" y1="24" x2={x} y2="70" className="stroke-slate-400" strokeWidth="1.6" />
          ))}
          <line x1="70" y1="70" x2="45" y2="104" className="stroke-slate-400" strokeWidth="1.5" />
          <line x1="70" y1="70" x2="95" y2="104" className="stroke-slate-400" strokeWidth="1.5" />
          <circle cx="170" cy="24" r="13" className="fill-indigo-600" />
          <text x="170" y="28" textAnchor="middle" className="fill-white text-xs font-bold">1</text>
          {[
            [70, 70, '2'],
            [135, 70, '3'],
            [205, 70, '4'],
            [270, 70, '5'],
            [45, 104, '6'],
            [95, 104, '7'],
          ].map(([x, y, id]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="11" className="fill-sky-500" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-[10px] font-bold">{id}</text>
            </g>
          ))}
        </svg>
      );

    case 'binary-tree':
    case 'traversals':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Binary Tree structure">
          <line x1="170" y1="24" x2="105" y2="60" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="170" y1="24" x2="235" y2="60" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="60" x2="65" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="60" x2="145" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="235" y1="60" x2="275" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          {[
            [170, 24, '1'],
            [105, 60, '2'],
            [235, 60, '3'],
            [65, 96, '4'],
            [145, 96, '5'],
            [275, 96, '6'],
          ].map(([x, y, id]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="12" className="fill-indigo-600" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-[11px] font-bold">{id}</text>
            </g>
          ))}
          <text x="170" y="120" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
            {kind === 'traversals' ? 'Pre: 1,2,4,5,3,6 | In: 4,2,5,1,3,6 | Post: 4,5,2,6,3,1' : 'Max 2 children per node (Left & Right)'}
          </text>
        </svg>
      );

    case 'bst':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Binary Search Tree">
          <line x1="170" y1="24" x2="105" y2="60" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="170" y1="24" x2="235" y2="60" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="60" x2="65" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="60" x2="145" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="235" y1="60" x2="275" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          {[
            [170, 24, '10'],
            [105, 60, '5'],
            [235, 60, '15'],
            [65, 96, '2'],
            [145, 96, '7'],
            [275, 96, '20'],
          ].map(([x, y, id]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="13" className="fill-emerald-600" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-[11px] font-bold">{id}</text>
            </g>
          ))}
          <text x="170" y="120" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-semibold">
            Left &lt; Root &lt; Right (Inorder = 2, 5, 7, 10, 15, 20)
          </text>
        </svg>
      );

    case 'avl-rotations':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="AVL Right Rotation LL">
          <line x1="85" y1="24" x2="55" y2="58" className="stroke-rose-400" strokeWidth="2" />
          <line x1="55" y1="58" x2="25" y2="92" className="stroke-rose-400" strokeWidth="2" />
          {[
            [85, 24, '30'],
            [55, 58, '20'],
            [25, 92, '10'],
          ].map(([x, y, id]) => (
            <g key={`L-${id}`}>
              <circle cx={Number(x)} cy={Number(y)} r="12" className="fill-rose-500" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-[10px] font-bold">{id}</text>
            </g>
          ))}
          <text x="155" y="62" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold">
            Right Rotate →
          </text>
          <line x1="255" y1="32" x2="220" y2="78" className="stroke-emerald-500" strokeWidth="2" />
          <line x1="255" y1="32" x2="290" y2="78" className="stroke-emerald-500" strokeWidth="2" />
          {[
            [255, 32, '20'],
            [220, 78, '10'],
            [290, 78, '30'],
          ].map(([x, y, id]) => (
            <g key={`R-${id}`}>
              <circle cx={Number(x)} cy={Number(y)} r="12" className="fill-emerald-600" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-[10px] font-bold">{id}</text>
            </g>
          ))}
          <text x="170" y="116" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            |BF| ≤ 1 Restored in O(1) Rotation
          </text>
        </svg>
      );

    case 'red-black':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Red-Black Tree">
          <line x1="170" y1="24" x2="105" y2="60" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="170" y1="24" x2="235" y2="60" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="60" x2="65" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="105" y1="60" x2="145" y2="96" className="stroke-slate-400" strokeWidth="1.8" />
          <circle cx="170" cy="24" r="13" className="fill-slate-900 stroke-slate-400" strokeWidth="1.5" />
          <text x="170" y="28" textAnchor="middle" className="fill-white text-[11px] font-bold">13</text>
          <circle cx="105" cy="60" r="12" className="fill-rose-600" />
          <text x="105" y="64" textAnchor="middle" className="fill-white text-[11px] font-bold">8</text>
          <circle cx="235" cy="60" r="12" className="fill-slate-900 stroke-slate-400" strokeWidth="1.5" />
          <text x="235" y="64" textAnchor="middle" className="fill-white text-[11px] font-bold">17</text>
          <circle cx="65" cy="96" r="12" className="fill-slate-900 stroke-slate-400" strokeWidth="1.5" />
          <text x="65" y="100" textAnchor="middle" className="fill-white text-[11px] font-bold">1</text>
          <circle cx="145" cy="96" r="12" className="fill-slate-900 stroke-slate-400" strokeWidth="1.5" />
          <text x="145" y="100" textAnchor="middle" className="fill-white text-[11px] font-bold">11</text>
          <text x="170" y="120" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Root is BLACK • No Red-Red • Equal Black-Height
          </text>
        </svg>
      );

    case 'heap':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Min-Heap array and tree">
          <line x1="95" y1="26" x2="55" y2="62" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="95" y1="26" x2="135" y2="62" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="55" y1="62" x2="35" y2="96" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="55" y1="62" x2="75" y2="96" className="stroke-slate-400" strokeWidth="1.6" />
          {[
            [95, 26, '3'],
            [55, 62, '7'],
            [135, 62, '5'],
            [35, 96, '12'],
            [75, 96, '9'],
          ].map(([x, y, id]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="11" className="fill-amber-500" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-[10px] font-bold">{id}</text>
            </g>
          ))}
          <text x="245" y="34" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">
            Array Representation
          </text>
          {[3, 7, 5, 12, 9].map((v, i) => (
            <g key={v} transform={`translate(${175 + i * 30}, 44)`}>
              <rect width="26" height="24" rx="4" className="fill-amber-500/20 stroke-amber-500" />
              <text x="13" y="16" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold">{v}</text>
              <text x="13" y="36" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">{i}</text>
            </g>
          ))}
        </svg>
      );

    case 'trie':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Trie Prefix Tree">
          <line x1="170" y1="20" x2="110" y2="54" className="stroke-indigo-500" strokeWidth="1.8" />
          <line x1="170" y1="20" x2="230" y2="54" className="stroke-indigo-500" strokeWidth="1.8" />
          <line x1="110" y1="54" x2="80" y2="92" className="stroke-indigo-500" strokeWidth="1.8" />
          <line x1="110" y1="54" x2="140" y2="92" className="stroke-indigo-500" strokeWidth="1.8" />
          <circle cx="170" cy="20" r="11" className="fill-slate-700" />
          <text x="170" y="23" textAnchor="middle" className="fill-white text-[9px]">root</text>
          <text x="130" y="38" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">c</text>
          <text x="208" y="38" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">d</text>
          <circle cx="110" cy="54" r="10" className="fill-indigo-500" />
          <circle cx="230" cy="54" r="10" className="fill-indigo-500" />
          <text x="86" y="75" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">a</text>
          <text x="132" y="75" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">o</text>
          <circle cx="80" cy="92" r="10" className="fill-emerald-500" />
          <text x="80" y="114" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">ca*</text>
          <circle cx="140" cy="92" r="10" className="fill-emerald-500" />
          <text x="140" y="114" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">co*</text>
        </svg>
      );

    case 'segment-tree':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Segment Tree">
          <line x1="170" y1="22" x2="95" y2="58" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="170" y1="22" x2="245" y2="58" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="95" y1="58" x2="55" y2="94" className="stroke-slate-400" strokeWidth="1.5" />
          <line x1="95" y1="58" x2="135" y2="94" className="stroke-slate-400" strokeWidth="1.5" />
          <line x1="245" y1="58" x2="205" y2="94" className="stroke-slate-400" strokeWidth="1.5" />
          <line x1="245" y1="58" x2="285" y2="94" className="stroke-slate-400" strokeWidth="1.5" />
          {[
            [170, 22, '[0..3]', '18'],
            [95, 58, '[0..1]', '7'],
            [245, 58, '[2..3]', '11'],
            [55, 94, '[0]', '2'],
            [135, 94, '[1]', '5'],
            [205, 94, '[2]', '4'],
            [285, 94, '[3]', '7'],
          ].map(([x, y, rng, val]) => (
            <g key={String(rng)}>
              <rect x={Number(x) - 24} y={Number(y) - 11} width="48" height="22" rx="5" className="fill-indigo-500/20 stroke-indigo-500" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-mono font-bold">
                {rng}:{val}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'fenwick':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Fenwick Tree BIT ranges">
          {[
            [1, 1, 1],
            [2, 1, 2],
            [3, 3, 3],
            [4, 1, 4],
          ].map(([idx, l, r], row) => {
            const x = 45 + (l - 1) * 62;
            const w = (r - l + 1) * 62 - 6;
            const y = 16 + row * 22;
            return (
              <g key={idx}>
                <rect x={x} y={y} width={w} height="16" rx="4" className="fill-teal-500/25 stroke-teal-500" />
                <text x={x + w / 2} y={y + 11} textAnchor="middle" className="fill-teal-800 dark:fill-teal-200 text-[9px] font-mono font-bold">
                  bit[{idx}] = sum[{l}..{r}]
                </text>
              </g>
            );
          })}
          <text x="170" y="112" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">
            Range length = i &amp; -i (1-indexed)
          </text>
        </svg>
      );

    case 'b-tree':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="B-Tree multi-way node">
          <rect x="115" y="14" width="110" height="26" rx="5" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.8" />
          <text x="170" y="31" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-mono font-bold">
            20 | 50
          </text>
          <line x1="130" y1="40" x2="60" y2="74" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="170" y1="40" x2="170" y2="74" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="210" y1="40" x2="280" y2="74" className="stroke-slate-400" strokeWidth="1.6" />
          {[
            [20, '5 | 12'],
            [130, '25 | 38'],
            [240, '60 | 85'],
          ].map(([x, txt]) => (
            <g key={String(txt)}>
              <rect x={Number(x)} y="74" width="80" height="24" rx="5" className="fill-emerald-500/20 stroke-emerald-500" />
              <text x={Number(x) + 40} y="90" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono font-bold">{txt}</text>
            </g>
          ))}
          <text x="170" y="114" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            High branching factor minimizes disk page reads
          </text>
        </svg>
      );

    case 'splay-treap':
    case 'spatial-suffix':
    default:
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Specialized tree diagram">
          <rect x="40" y="16" width="260" height="80" rx="6" className="fill-slate-50 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" />
          <line x1="170" y1="16" x2="170" y2="96" className="stroke-indigo-500" strokeWidth="2" />
          <line x1="40" y1="56" x2="170" y2="56" className="stroke-emerald-500" strokeWidth="2" />
          <line x1="170" y1="42" x2="300" y2="42" className="stroke-emerald-500" strokeWidth="2" />
          <circle cx="170" cy="56" r="4" className="fill-indigo-600" />
          <circle cx="105" cy="36" r="4" className="fill-rose-500" />
          <circle cx="240" cy="72" r="4" className="fill-rose-500" />
          <text x="170" y="112" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            {kind === 'splay-treap' ? 'Self-adjusting rotations & randomized split/merge' : 'Recursive spatial / suffix partitioning'}
          </text>
        </svg>
      );
  }
};
