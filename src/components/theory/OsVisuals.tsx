import React from 'react';
import type { OsVisualKind } from '../../data/osData';

export const OsDiagram: React.FC<{ kind: OsVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'kernel-architectures':
      return (
        <svg viewBox="0 0 640 175" className="w-full rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950" role="img" aria-label="Monolithic vs Microkernel vs Hybrid Kernel">
          {/* Monolithic */}
          <g transform="translate(15, 14)">
            <rect width="190" height="145" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" />
            <text x="95" y="20" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-bold">Monolithic Kernel</text>
            <rect x="15" y="30" width="160" height="28" rx="5" className="fill-sky-500/20 stroke-sky-500" />
            <text x="95" y="48" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">User Apps (Ring 3)</text>
            <rect x="15" y="66" width="160" height="66" rx="5" className="fill-indigo-500/20 stroke-indigo-500" />
            <text x="95" y="84" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-bold">Kernel Space (Ring 0)</text>
            <text x="95" y="100" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">FS + Drivers + IPC + Sched</text>
            <text x="95" y="118" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">Fastest (Direct Calls)</text>
          </g>

          {/* Microkernel */}
          <g transform="translate(225, 14)">
            <rect width="190" height="145" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" />
            <text x="95" y="20" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-xs font-bold">Microkernel</text>
            <rect x="15" y="30" width="160" height="50" rx="5" className="fill-sky-500/20 stroke-sky-500" />
            <text x="95" y="48" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">Apps + FS + Drivers</text>
            <text x="95" y="64" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">(Isolated in Ring 3)</text>
            <rect x="15" y="88" width="160" height="44" rx="5" className="fill-emerald-500/20 stroke-emerald-500" />
            <text x="95" y="106" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">Minimal Ring 0 (IPC)</text>
            <text x="95" y="122" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">Highest Fault Isolation</text>
          </g>

          {/* Hybrid */}
          <g transform="translate(435, 14)">
            <rect width="190" height="145" rx="8" className="fill-slate-50 stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" />
            <text x="95" y="20" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-xs font-bold">Hybrid Kernel</text>
            <rect x="15" y="30" width="160" height="34" rx="5" className="fill-sky-500/20 stroke-sky-500" />
            <text x="95" y="51" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-semibold">User Apps + Subsystems</text>
            <rect x="15" y="72" width="160" height="60" rx="5" className="fill-amber-500/20 stroke-amber-500" />
            <text x="95" y="92" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[10px] font-bold">Core + Key Drivers</text>
            <text x="95" y="110" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">(Windows NT / macOS XNU)</text>
          </g>
        </svg>
      );

    case 'process-states':
      return (
        <svg viewBox="0 0 360 125" className="w-full max-w-sm" role="img" aria-label="5-State Process Lifecycle">
          {[
            [14, 42, 'New', 'fill-sky-500/20 stroke-sky-500'],
            [88, 42, 'Ready', 'fill-indigo-500/20 stroke-indigo-500'],
            [168, 42, 'Running', 'fill-emerald-600'],
            [268, 42, 'Exit', 'fill-slate-700'],
          ].map(([x, y, lbl, cls], i) => (
            <g key={String(lbl)}>
              <rect x={Number(x)} y={Number(y)} width="60" height="28" rx="6" className={String(cls)} />
              <text x={Number(x) + 30} y={Number(y) + 18} textAnchor="middle" className={`text-[10px] font-bold ${i >= 2 ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}>{lbl}</text>
              {i < 3 && <text x={Number(x) + 67} y="60" className="fill-slate-400 text-xs font-bold">→</text>}
            </g>
          ))}
          <rect x="148" y="88" width="100" height="24" rx="6" className="fill-amber-500/20 stroke-amber-500" />
          <text x="198" y="104" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-bold">Waiting / Blocked</text>
          <text x="180" y="22" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Scheduler dispatches Ready → Running; I/O moves Running → Waiting
          </text>
        </svg>
      );

    case 'cpu-scheduling':
      return (
        <svg viewBox="0 0 360 110" className="w-full max-w-sm" role="img" aria-label="Round Robin Gantt Chart">
          <text x="180" y="20" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">
            Round Robin Gantt Chart (Quantum q = 2)
          </text>
          {[
            [20, 62, 'P1', 'fill-indigo-500/25 stroke-indigo-500'],
            [82, 62, 'P2', 'fill-emerald-500/25 stroke-emerald-500'],
            [144, 62, 'P3', 'fill-amber-500/25 stroke-amber-500'],
            [206, 62, 'P1', 'fill-indigo-500/25 stroke-indigo-500'],
            [268, 62, 'P2', 'fill-emerald-500/25 stroke-emerald-500'],
          ].map(([x, w, lbl, cls], i) => (
            <g key={i}>
              <rect x={Number(x)} y="34" width={Number(w)} height="32" className={String(cls)} strokeWidth="1.5" />
              <text x={Number(x) + Number(w) / 2} y="54" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-xs font-bold">{lbl}</text>
              <text x={Number(x)} y="82" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">{i * 2}</text>
            </g>
          ))}
          <text x="330" y="82" textAnchor="middle" className="fill-slate-500 text-[9px] font-mono">10</text>
        </svg>
      );

    case 'synchronization':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="Critical Section Mutex">
          <rect x="20" y="25" width="90" height="58" rx="7" className="fill-sky-500/15 stroke-sky-500" />
          <text x="65" y="50" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">Thread A</text>
          <text x="65" y="66" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-bold">Holds Mutex</text>
          <rect x="135" y="20" width="90" height="68" rx="7" className="fill-indigo-600" />
          <text x="180" y="48" textAnchor="middle" className="fill-white text-[10px] font-bold">Critical</text>
          <text x="180" y="64" textAnchor="middle" className="fill-white text-[10px] font-bold">Section</text>
          <rect x="250" y="25" width="90" height="58" rx="7" className="fill-rose-500/15 stroke-rose-500" />
          <text x="295" y="50" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">Thread B</text>
          <text x="295" y="66" textAnchor="middle" className="fill-rose-500 text-[9px] font-bold">Blocked</text>
          <text x="180" y="106" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Mutual Exclusion: only 1 thread executes inside at a time
          </text>
        </svg>
      );

    case 'deadlocks':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Deadlock Circular Wait">
          <circle cx="95" cy="60" r="20" className="fill-indigo-600" />
          <text x="95" y="64" textAnchor="middle" className="fill-white text-xs font-bold">P1</text>
          <circle cx="265" cy="60" r="20" className="fill-indigo-600" />
          <text x="265" y="64" textAnchor="middle" className="fill-white text-xs font-bold">P2</text>
          <rect x="160" y="16" width="40" height="24" rx="4" className="fill-amber-500/25 stroke-amber-500" />
          <text x="180" y="32" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">R1</text>
          <rect x="160" y="80" width="40" height="24" rx="4" className="fill-amber-500/25 stroke-amber-500" />
          <text x="180" y="96" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">R2</text>
          <line x1="115" y1="50" x2="160" y2="30" className="stroke-rose-500" strokeWidth="2" />
          <line x1="200" y1="30" x2="245" y2="50" className="stroke-emerald-500" strokeWidth="2" />
          <line x1="245" y1="70" x2="200" y2="90" className="stroke-rose-500" strokeWidth="2" />
          <line x1="160" y1="90" x2="115" y2="70" className="stroke-emerald-500" strokeWidth="2" />
          <text x="180" y="63" textAnchor="middle" className="fill-rose-500 text-[9.5px] font-bold">Cycle = Deadlock!</text>
        </svg>
      );

    case 'paging-tlb':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="TLB and Page Table translation">
          <rect x="16" y="38" width="76" height="32" rx="5" className="fill-sky-500/20 stroke-sky-500" />
          <text x="54" y="58" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9.5px] font-mono font-bold">vaddr (p|d)</text>
          <line x1="92" y1="54" x2="122" y2="34" className="stroke-emerald-500" strokeWidth="1.6" />
          <line x1="92" y1="54" x2="122" y2="78" className="stroke-amber-500" strokeWidth="1.6" />
          <rect x="122" y="18" width="102" height="28" rx="5" className="fill-emerald-500/20 stroke-emerald-500" />
          <text x="173" y="36" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-bold">TLB Hit (Fast!)</text>
          <rect x="122" y="66" width="102" height="28" rx="5" className="fill-amber-500/20 stroke-amber-500" />
          <text x="173" y="84" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">Page Table (Miss)</text>
          <line x1="224" y1="32" x2="255" y2="54" className="stroke-emerald-500" strokeWidth="1.6" />
          <line x1="224" y1="80" x2="255" y2="54" className="stroke-amber-500" strokeWidth="1.6" />
          <rect x="255" y="38" width="88" height="32" rx="5" className="fill-indigo-600" />
          <text x="299" y="58" textAnchor="middle" className="fill-white text-[9.5px] font-mono font-bold">RAM (f|d)</text>
        </svg>
      );

    case 'page-replacement':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="LRU Page Cache">
          {[
            [25, 'Page 4', true],
            [105, 'Page 7', false],
            [185, 'Page 2', false],
            [265, 'Page 1 (LRU)', false],
          ].map(([x, lbl, mru]) => (
            <g key={String(lbl)}>
              <rect x={Number(x)} y="32" width="72" height="34" rx="6" className={mru ? 'fill-emerald-600' : 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700'} />
              <text x={Number(x) + 36} y="53" textAnchor="middle" className={`text-[9.5px] font-bold ${mru ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}>{lbl}</text>
            </g>
          ))}
          <text x="180" y="92" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            MRU at front ← ... → LRU evicted on Page Fault
          </text>
        </svg>
      );

    case 'filesystems-raid':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Inode and Hard vs Soft Links">
          <rect x="20" y="24" width="95" height="24" rx="5" className="fill-sky-500/20 stroke-sky-500" />
          <text x="67" y="40" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">file_a.txt</text>
          <rect x="20" y="68" width="95" height="24" rx="5" className="fill-emerald-500/20 stroke-emerald-500" />
          <text x="67" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">hard_link.txt</text>
          <line x1="115" y1="36" x2="155" y2="54" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="115" y1="80" x2="155" y2="58" className="stroke-emerald-500" strokeWidth="1.6" />
          <rect x="155" y="38" width="85" height="36" rx="6" className="fill-indigo-600" />
          <text x="197" y="54" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Inode #42</text>
          <text x="197" y="67" textAnchor="middle" className="fill-indigo-100 text-[8px]">links = 2</text>
          <line x1="240" y1="56" x2="268" y2="56" className="stroke-slate-400" strokeWidth="1.6" />
          <rect x="268" y="38" width="72" height="36" rx="6" className="fill-amber-500/20 stroke-amber-500" />
          <text x="304" y="60" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[9px] font-bold">Data Blocks</text>
        </svg>
      );

    case 'ipc-epoll':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="Shared Memory vs Pipe IPC">
          <rect x="24" y="20" width="85" height="32" rx="6" className="fill-indigo-600" />
          <text x="66" y="40" textAnchor="middle" className="fill-white text-[10px] font-bold">Process A</text>
          <rect x="250" y="20" width="85" height="32" rx="6" className="fill-indigo-600" />
          <text x="292" y="40" textAnchor="middle" className="fill-white text-[10px] font-bold">Process B</text>
          <rect x="115" y="66" width="130" height="30" rx="6" className="fill-emerald-500/20 stroke-emerald-500" />
          <text x="180" y="85" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-bold">Shared RAM Frames</text>
          <line x1="80" y1="52" x2="145" y2="66" className="stroke-emerald-500" strokeWidth="1.8" />
          <line x1="280" y1="52" x2="215" y2="66" className="stroke-emerald-500" strokeWidth="1.8" />
        </svg>
      );

    case 'linux-cow':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="Copy-on-Write fork">
          <rect x="24" y="18" width="90" height="28" rx="5" className="fill-indigo-600" />
          <text x="69" y="36" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Parent Process</text>
          <rect x="24" y="68" width="90" height="28" rx="5" className="fill-sky-600" />
          <text x="69" y="86" textAnchor="middle" className="fill-white text-[9.5px] font-bold">Child (fork)</text>
          <line x1="114" y1="32" x2="195" y2="54" className="stroke-emerald-500" strokeWidth="1.8" />
          <line x1="114" y1="82" x2="195" y2="60" className="stroke-emerald-500" strokeWidth="1.8" />
          <rect x="195" y="38" width="142" height="38" rx="6" className="fill-emerald-500/20 stroke-emerald-500" />
          <text x="266" y="55" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9.5px] font-bold">Shared Read-Only RAM</text>
          <text x="266" y="68" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8px]">Copies page only on Write</text>
        </svg>
      );

    case 'dual-mode-syscall':
    default:
      return (
        <svg viewBox="0 0 360 150" className="w-full max-w-sm" role="img" aria-label="Dual-Mode User vs Kernel System Call Flow">
          <rect x="18" y="10" width="324" height="44" rx="8" className="fill-sky-500/15 stroke-sky-500" strokeWidth="1.6" />
          <text x="30" y="27" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">USER MODE (Ring 3, Mode Bit = 1)</text>
          <text x="30" y="42" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-mono">App calls read() → executes syscall Trap</text>
          <line x1="12" y1="68" x2="348" y2="68" className="stroke-amber-500" strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="112" y="63" className="fill-amber-600 dark:fill-amber-400 text-[8.5px] font-bold">↓ Trap (0→Ring 0)</text>
          <text x="248" y="63" className="fill-emerald-600 dark:fill-emerald-400 text-[8.5px] font-bold">↑ sysret (1→Ring 3)</text>
          <rect x="18" y="78" width="324" height="44" rx="8" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.6" />
          <text x="30" y="95" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-bold">KERNEL MODE (Ring 0, Mode Bit = 0)</text>
          <text x="30" y="110" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-mono">Syscall Handler → Driver → Hardware I/O</text>
          <text x="180" y="140" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Hardware enforces privilege isolation via Mode Bit
          </text>
        </svg>
      );
  }
};

