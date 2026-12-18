import React from 'react';
import type { GraphVisualKind } from '../../data/graphsData';

export const GraphDiagram: React.FC<{ kind: GraphVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'representations':
      return (
        <svg viewBox="0 0 360 135" className="w-full max-w-sm" role="img" aria-label="Adjacency List vs Matrix">
          <text x="85" y="16" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">
            Adjacency List O(V+E)
          </text>
          {[
            ['0', '1 → 2'],
            ['1', '0 → 3'],
            ['2', '0'],
            ['3', '1'],
          ].map(([u, list], idx) => (
            <g key={u} transform={`translate(15, ${24 + idx * 25})`}>
              <rect width="24" height="20" rx="4" className="fill-indigo-500/20 stroke-indigo-500" />
              <text x="12" y="14" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono font-bold">{u}</text>
              <rect x="30" width="95" height="20" rx="4" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700" />
              <text x="38" y="14" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono">{list}</text>
            </g>
          ))}
          <text x="275" y="16" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">
            Matrix O(V²)
          </text>
          {[
            [0, 1, 1, 0],
            [1, 0, 0, 1],
            [1, 0, 0, 0],
            [0, 1, 0, 0],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`${r}-${c}`} transform={`translate(${225 + c * 25}, ${24 + r * 25})`}>
                <rect
                  width="22"
                  height="20"
                  rx="3"
                  className={val ? 'fill-emerald-500/25 stroke-emerald-500' : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'}
                />
                <text x="11" y="14" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono">{val}</text>
              </g>
            ))
          )}
        </svg>
      );

    case 'bipartite':
      return (
        <svg viewBox="0 0 340 130" className="w-full max-w-sm" role="img" aria-label="Bipartite 2-coloring">
          <line x1="90" y1="30" x2="250" y2="30" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="90" y1="30" x2="250" y2="95" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="90" y1="95" x2="250" y2="30" className="stroke-slate-400" strokeWidth="1.8" />
          <line x1="90" y1="95" x2="250" y2="95" className="stroke-slate-400" strokeWidth="1.8" />
          {[30, 95].map((y, i) => (
            <g key={`L-${i}`}>
              <circle cx="90" cy={y} r="16" className="fill-indigo-500" />
              <text x="90" y={y + 4} textAnchor="middle" className="fill-white text-xs font-bold">U{i}</text>
              <circle cx="250" cy={y} r="16" className="fill-emerald-500" />
              <text x="250" y={y + 4} textAnchor="middle" className="fill-white text-xs font-bold">V{i}</text>
            </g>
          ))}
          <text x="170" y="122" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
            2-Colorable (No odd-length cycles)
          </text>
        </svg>
      );

    case 'cycle-directed':
      return (
        <svg viewBox="0 0 340 130" className="w-full max-w-sm" role="img" aria-label="Directed cycle detection">
          <defs>
            <marker id="g-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" className="fill-slate-500" />
            </marker>
            <marker id="g-arr-red" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" className="fill-rose-500" />
            </marker>
          </defs>
          <line x1="75" y1="60" x2="150" y2="28" className="stroke-slate-500" strokeWidth="2" markerEnd="url(#g-arr)" />
          <line x1="185" y1="28" x2="255" y2="60" className="stroke-slate-500" strokeWidth="2" markerEnd="url(#g-arr)" />
          <path d="M 252 75 Q 165 118, 78 75" fill="none" className="stroke-rose-500" strokeWidth="2.2" strokeDasharray="4 2" markerEnd="url(#g-arr-red)" />
          <circle cx="60" cy="65" r="16" className="fill-amber-500/25 stroke-amber-500" strokeWidth="2" />
          <text x="60" y="69" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">0</text>
          <circle cx="168" cy="24" r="16" className="fill-amber-500/25 stroke-amber-500" strokeWidth="2" />
          <text x="168" y="28" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">1</text>
          <circle cx="270" cy="65" r="16" className="fill-amber-500/25 stroke-amber-500" strokeWidth="2" />
          <text x="270" y="69" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">2</text>
          <text x="168" y="118" textAnchor="middle" className="fill-rose-500 text-[10px] font-bold">
            Back-edge to state[0] == 1 (On Stack!)
          </text>
        </svg>
      );

    case 'bfs-dfs':
    case 'zero-one-bfs':
      return (
        <svg viewBox="0 0 340 130" className="w-full max-w-sm" role="img" aria-label="BFS levels diagram">
          <rect x="18" y="10" width="304" height="28" rx="6" className="fill-sky-500/10 stroke-sky-400" strokeDasharray="3 3" />
          <rect x="18" y="45" width="304" height="32" rx="6" className="fill-indigo-500/10 stroke-indigo-400" strokeDasharray="3 3" />
          <rect x="18" y="84" width="304" height="32" rx="6" className="fill-emerald-500/10 stroke-emerald-400" strokeDasharray="3 3" />
          <text x="28" y="27" className="fill-sky-600 dark:fill-sky-400 text-[9px] font-bold">Dist 0</text>
          <text x="28" y="64" className="fill-indigo-600 dark:fill-indigo-400 text-[9px] font-bold">Dist 1</text>
          <text x="28" y="103" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">Dist 2</text>

          <line x1="170" y1="24" x2="120" y2="60" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="170" y1="24" x2="220" y2="60" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="120" y1="60" x2="170" y2="100" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="220" y1="60" x2="170" y2="100" className="stroke-slate-400" strokeWidth="1.6" />

          <circle cx="170" cy="24" r="11" className="fill-sky-500" />
          <text x="170" y="28" textAnchor="middle" className="fill-white text-[10px] font-bold">0</text>
          <circle cx="120" cy="60" r="11" className="fill-indigo-500" />
          <text x="120" y="64" textAnchor="middle" className="fill-white text-[10px] font-bold">1</text>
          <circle cx="220" cy="60" r="11" className="fill-indigo-500" />
          <text x="220" y="64" textAnchor="middle" className="fill-white text-[10px] font-bold">2</text>
          <circle cx="170" cy="100" r="11" className="fill-emerald-500" />
          <text x="170" y="104" textAnchor="middle" className="fill-white text-[10px] font-bold">3</text>
          {kind === 'zero-one-bfs' && (
            <text x="270" y="27" className="fill-amber-600 dark:fill-amber-400 text-[9px] font-bold">0→front, 1→back</text>
          )}
        </svg>
      );

    case 'topo-sort':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Topological Sort DAG">
          <defs>
            <marker id="t-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" className="fill-indigo-500" />
            </marker>
          </defs>
          <line x1="65" y1="50" x2="128" y2="30" className="stroke-indigo-500" strokeWidth="1.8" markerEnd="url(#t-arr)" />
          <line x1="65" y1="50" x2="128" y2="75" className="stroke-indigo-500" strokeWidth="1.8" markerEnd="url(#t-arr)" />
          <line x1="160" y1="30" x2="225" y2="50" className="stroke-indigo-500" strokeWidth="1.8" markerEnd="url(#t-arr)" />
          <line x1="160" y1="75" x2="225" y2="50" className="stroke-indigo-500" strokeWidth="1.8" markerEnd="url(#t-arr)" />
          <line x1="255" y1="50" x2="295" y2="50" className="stroke-indigo-500" strokeWidth="1.8" markerEnd="url(#t-arr)" />

          {[
            [50, 50, '4'],
            [145, 28, '0'],
            [145, 76, '2'],
            [240, 50, '3'],
            [310, 50, '1'],
          ].map(([x, y, label]) => (
            <g key={String(label)}>
              <circle cx={Number(x)} cy={Number(y)} r="14" className="fill-indigo-100 stroke-indigo-500 dark:fill-indigo-950" strokeWidth="2" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-indigo-800 dark:fill-indigo-200 text-xs font-bold">{label}</text>
            </g>
          ))}
          <text x="170" y="110" textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
            All edges point left → right in Topo Order
          </text>
        </svg>
      );

    case 'dijkstra':
    case 'bellman-ford':
    case 'floyd-warshall':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Shortest path relaxation">
          <line x1="65" y1="60" x2="165" y2="25" className="stroke-emerald-500" strokeWidth="2.5" />
          <line x1="165" y1="25" x2="265" y2="60" className="stroke-emerald-500" strokeWidth="2.5" />
          <line x1="65" y1="60" x2="265" y2="60" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="110" y="34" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">w=1</text>
          <text x="220" y="34" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">w=2</text>
          <text x="165" y="74" textAnchor="middle" className="fill-slate-400 text-[10px]">
            {kind === 'bellman-ford' ? 'w=-2 (Neg OK)' : 'w=10 (Relaxed!)'}
          </text>
          {[
            [65, 60, '0', 'd=0'],
            [165, 25, '2', 'd=1'],
            [265, 60, '1', 'd=3'],
          ].map(([x, y, id, d]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="15" className="fill-indigo-600" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-xs font-bold">{id}</text>
              <text x={Number(x)} y={Number(y) + 27} textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-mono font-bold">{d}</text>
            </g>
          ))}
          <text x="170" y="114" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
            {kind === 'floyd-warshall' ? 'dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])' : 'Edge Relaxation: dist[u] + w < dist[v]'}
          </text>
        </svg>
      );

    case 'dsu':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Disjoint Set Union Path Compression">
          <line x1="170" y1="26" x2="90" y2="80" className="stroke-indigo-500" strokeWidth="2" />
          <line x1="170" y1="26" x2="170" y2="80" className="stroke-indigo-500" strokeWidth="2" />
          <line x1="170" y1="26" x2="250" y2="80" className="stroke-indigo-500" strokeWidth="2" />
          <circle cx="170" cy="26" r="15" className="fill-indigo-600" />
          <text x="170" y="30" textAnchor="middle" className="fill-white text-xs font-bold">0</text>
          {[
            [90, '1'],
            [170, '2'],
            [250, '3'],
          ].map(([x, lbl]) => (
            <g key={String(lbl)}>
              <circle cx={Number(x)} cy={82} r="13" className="fill-indigo-100 stroke-indigo-500 dark:fill-indigo-950" strokeWidth="2" />
              <text x={Number(x)} y={86} textAnchor="middle" className="fill-indigo-800 dark:fill-indigo-200 text-xs font-bold">{lbl}</text>
            </g>
          ))}
          <text x="170" y="112" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-semibold">
            Path Compression flattens tree → O(α(n)) ≈ O(1)
          </text>
        </svg>
      );

    case 'kruskal':
    case 'prims':
      return (
        <svg viewBox="0 0 340 125" className="w-full max-w-sm" role="img" aria-label="Minimum Spanning Tree">
          <line x1="60" y1="35" x2="165" y2="35" className="stroke-emerald-500" strokeWidth="3" />
          <line x1="165" y1="35" x2="165" y2="90" className="stroke-emerald-500" strokeWidth="3" />
          <line x1="165" y1="90" x2="275" y2="90" className="stroke-emerald-500" strokeWidth="3" />
          <line x1="60" y1="35" x2="165" y2="90" className="stroke-rose-400" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="112" y="25" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">1 ✓</text>
          <text x="174" y="65" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">2 ✓</text>
          <text x="220" y="82" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">4 ✓</text>
          <text x="95" y="75" className="fill-rose-500 text-[10px] font-bold">3 (Skip)</text>
          {[
            [60, 35, '0'],
            [165, 35, '1'],
            [165, 90, '2'],
            [275, 90, '3'],
          ].map(([x, y, id]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="13" className="fill-indigo-600" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-xs font-bold">{id}</text>
            </g>
          ))}
          <text x="170" y="116" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
            {kind === 'kruskal' ? 'Kruskal: Sort edges + DSU avoids cycles' : 'Prim: Grow tree from 0 via Min-Heap'}
          </text>
        </svg>
      );

    case 'bridges-ap':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Tarjan Bridge and Articulation Point">
          <line x1="50" y1="35" x2="120" y2="35" className="stroke-slate-400" strokeWidth="2" />
          <line x1="120" y1="35" x2="85" y2="85" className="stroke-slate-400" strokeWidth="2" />
          <line x1="85" y1="85" x2="50" y2="35" className="stroke-slate-400" strokeWidth="2" />
          {/* Bridge */}
          <line x1="120" y1="35" x2="230" y2="35" className="stroke-rose-500" strokeWidth="3" strokeDasharray="5 2" />
          <text x="175" y="25" textAnchor="middle" className="fill-rose-500 text-[10px] font-bold">Bridge (low[v] &gt; tin[u])</text>
          <line x1="230" y1="35" x2="290" y2="85" className="stroke-slate-400" strokeWidth="2" />
          {[
            [50, 35, '0', false],
            [120, 35, '1', true],
            [85, 85, '2', false],
            [230, 35, '3', true],
            [290, 85, '4', false],
          ].map(([x, y, id, ap]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="13" className={ap ? 'fill-amber-500' : 'fill-indigo-600'} />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-xs font-bold">{id}</text>
            </g>
          ))}
          <text x="175" y="112" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-semibold">
            Amber nodes (1, 3) = Articulation Points
          </text>
        </svg>
      );

    case 'scc':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Strongly Connected Components">
          <rect x="20" y="18" width="125" height="75" rx="12" className="fill-indigo-500/10 stroke-indigo-500" strokeDasharray="4 2" />
          <text x="82" y="108" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">SCC 1</text>
          <rect x="195" y="25" width="120" height="60" rx="12" className="fill-emerald-500/10 stroke-emerald-500" strokeDasharray="4 2" />
          <text x="255" y="108" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[10px] font-bold">SCC 2</text>
          <line x1="145" y1="55" x2="195" y2="55" className="stroke-slate-500" strokeWidth="2.2" />
          {[
            [50, 42, '0'],
            [115, 42, '1'],
            [82, 74, '2'],
            [225, 55, '3'],
            [285, 55, '4'],
          ].map(([x, y, id]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="12" className="fill-indigo-600" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-[11px] font-bold">{id}</text>
            </g>
          ))}
        </svg>
      );

    case 'eulerian':
    case 'max-flow':
    default:
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-sm" role="img" aria-label="Network Flow / Eulerian Path">
          <line x1="55" y1="60" x2="150" y2="28" className="stroke-sky-500" strokeWidth="2.2" />
          <line x1="55" y1="60" x2="150" y2="92" className="stroke-sky-500" strokeWidth="2.2" />
          <line x1="150" y1="28" x2="275" y2="60" className="stroke-emerald-500" strokeWidth="2.2" />
          <line x1="150" y1="92" x2="275" y2="60" className="stroke-emerald-500" strokeWidth="2.2" />
          <line x1="150" y1="28" x2="150" y2="92" className="stroke-amber-500" strokeWidth="2" />
          {[
            [55, 60, kind === 'max-flow' ? 'S' : '0'],
            [150, 28, '1'],
            [150, 92, '2'],
            [275, 60, kind === 'max-flow' ? 'T' : '3'],
          ].map(([x, y, id]) => (
            <g key={String(id)}>
              <circle cx={Number(x)} cy={Number(y)} r="14" className="fill-indigo-600" />
              <text x={Number(x)} y={Number(y) + 4} textAnchor="middle" className="fill-white text-xs font-bold">{id}</text>
            </g>
          ))}
          <text x="170" y="114" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
            {kind === 'max-flow' ? 'Augmenting Paths S → T in Residual Graph' : 'Hierholzer: Visit every edge exactly once'}
          </text>
        </svg>
      );
  }
};
