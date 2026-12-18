import React from 'react';
import type { DbVisualKind } from '../../data/databaseData';

export const DatabaseDiagram: React.FC<{ kind: DbVisualKind }> = ({ kind }) => {
  switch (kind) {
    case 'architecture':
      return (
        <svg viewBox="0 0 360 140" className="w-full max-w-sm" role="img" aria-label="Three-Schema DBMS Architecture">
          <rect x="45" y="10" width="270" height="30" rx="6" className="fill-sky-500/20 stroke-sky-500" />
          <text x="180" y="29" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">
            External Level (User Views / Permissions)
          </text>
          <line x1="180" y1="40" x2="180" y2="54" className="stroke-slate-400" strokeWidth="1.8" />
          <rect x="45" y="54" width="270" height="30" rx="6" className="fill-indigo-500/20 stroke-indigo-500" />
          <text x="180" y="73" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[10px] font-bold">
            Conceptual / Logical Level (Tables &amp; Keys)
          </text>
          <line x1="180" y1="84" x2="180" y2="98" className="stroke-slate-400" strokeWidth="1.8" />
          <rect x="45" y="98" width="270" height="30" rx="6" className="fill-emerald-500/20 stroke-emerald-500" />
          <text x="180" y="117" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">
            Physical Level (Pages, B+ Trees &amp; WAL)
          </text>
        </svg>
      );

    case 'er-model':
      return (
        <svg viewBox="0 0 360 125" className="w-full max-w-sm" role="img" aria-label="ER Diagram M:N Relationship">
          <rect x="18" y="42" width="85" height="36" rx="5" className="fill-indigo-500/20 stroke-indigo-500" strokeWidth="1.8" />
          <text x="60" y="64" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-bold">Student</text>

          <line x1="103" y1="60" x2="136" y2="60" className="stroke-slate-500" strokeWidth="1.8" />
          <text x="118" y="52" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">M</text>

          <polygon points="180,34 224,60 180,86 136,60" className="fill-amber-500/20 stroke-amber-500" strokeWidth="1.8" />
          <text x="180" y="63" textAnchor="middle" className="fill-amber-800 dark:fill-amber-200 text-[10px] font-bold">Enrolls</text>

          <line x1="224" y1="60" x2="257" y2="60" className="stroke-slate-500" strokeWidth="1.8" />
          <text x="241" y="52" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[10px] font-bold">N</text>

          <rect x="257" y="42" width="85" height="36" rx="5" className="fill-emerald-500/20 stroke-emerald-500" strokeWidth="1.8" />
          <text x="299" y="64" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[11px] font-bold">Course</text>

          <text x="180" y="112" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            M:N maps to Junction Table: enrollments(student_id, course_id)
          </text>
        </svg>
      );

    case 'relational-keys':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Super, Candidate, Primary Key Hierarchy">
          <ellipse cx="180" cy="60" rx="155" ry="48" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800/60" strokeWidth="1.5" />
          <text x="180" y="25" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">Super Keys</text>
          <ellipse cx="180" cy="66" rx="115" ry="33" className="fill-indigo-500/15 stroke-indigo-500" strokeWidth="1.5" />
          <text x="180" y="46" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">Candidate Keys (Minimal)</text>
          <rect x="115" y="56" width="130" height="26" rx="6" className="fill-emerald-600" />
          <text x="180" y="73" textAnchor="middle" className="fill-white text-[10px] font-bold">Primary Key (Chosen)</text>
        </svg>
      );

    case 'sql-joins':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="SQL Joins Venn Diagrams">
          {/* INNER */}
          <g transform="translate(15, 15)">
            <circle cx="30" cy="36" r="22" className="fill-slate-200/60 stroke-slate-400 dark:fill-slate-800" />
            <circle cx="54" cy="36" r="22" className="fill-slate-200/60 stroke-slate-400 dark:fill-slate-800" />
            <ellipse cx="42" cy="36" rx="10" ry="18" className="fill-indigo-500/60" />
            <text x="42" y="76" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-bold">INNER</text>
          </g>
          {/* LEFT */}
          <g transform="translate(100, 15)">
            <circle cx="30" cy="36" r="22" className="fill-indigo-500/50 stroke-indigo-500" />
            <circle cx="54" cy="36" r="22" className="fill-slate-200/40 stroke-slate-400 dark:fill-slate-800/40" />
            <text x="42" y="76" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-bold">LEFT</text>
          </g>
          {/* RIGHT */}
          <g transform="translate(185, 15)">
            <circle cx="30" cy="36" r="22" className="fill-slate-200/40 stroke-slate-400 dark:fill-slate-800/40" />
            <circle cx="54" cy="36" r="22" className="fill-emerald-500/50 stroke-emerald-500" />
            <text x="42" y="76" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-bold">RIGHT</text>
          </g>
          {/* FULL */}
          <g transform="translate(270, 15)">
            <circle cx="30" cy="36" r="22" className="fill-amber-500/45 stroke-amber-500" />
            <circle cx="54" cy="36" r="22" className="fill-amber-500/45 stroke-amber-500" />
            <text x="42" y="76" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[9px] font-bold">FULL</text>
          </g>
        </svg>
      );

    case 'normalization':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="Normalization Progression">
          {[
            [12, '1NF', 'Atomic'],
            [98, '2NF', 'No Partial'],
            [184, '3NF', 'No Transitive'],
            [270, 'BCNF', 'LHS=SuperKey'],
          ].map(([x, nf, desc], idx) => (
            <g key={String(nf)}>
              <rect x={Number(x)} y="26" width="76" height="52" rx="8" className="fill-indigo-500/15 stroke-indigo-500" strokeWidth="1.6" />
              <text x={Number(x) + 38} y="47" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-xs font-extrabold">{nf}</text>
              <text x={Number(x) + 38} y="64" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9px]">{desc}</text>
              {idx < 3 && <text x={Number(x) + 81} y="55" className="fill-slate-400 text-xs font-bold">→</text>}
            </g>
          ))}
          <text x="180" y="102" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Each step eliminates redundancy &amp; update anomalies
          </text>
        </svg>
      );

    case 'indexing':
      return (
        <svg viewBox="0 0 360 125" className="w-full max-w-sm" role="img" aria-label="B+ Tree Index">
          <rect x="130" y="12" width="100" height="24" rx="5" className="fill-indigo-500/20 stroke-indigo-500" />
          <text x="180" y="28" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono font-bold">30 | 70</text>
          <line x1="150" y1="36" x2="65" y2="68" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="180" y1="36" x2="180" y2="68" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="210" y1="36" x2="295" y2="68" className="stroke-slate-400" strokeWidth="1.6" />
          {[
            [20, '10, 20'],
            [135, '30, 50'],
            [250, '70, 90'],
          ].map(([x, txt], i) => (
            <g key={String(txt)}>
              <rect x={Number(x)} y="68" width="90" height="24" rx="5" className="fill-emerald-500/20 stroke-emerald-500" />
              <text x={Number(x) + 45} y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-mono font-bold">{txt}</text>
              {i < 2 && <line x1={Number(x) + 90} y1="80" x2={Number(x) + 115} y2="80" className="stroke-emerald-500" strokeWidth="2" />}
            </g>
          ))}
          <text x="180" y="112" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[9px] font-semibold">
            B+ Tree Linked Leaves → Fast O(log N) + Range Scans
          </text>
        </svg>
      );

    case 'acid-states':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Transaction State Machine">
          <rect x="18" y="42" width="62" height="26" rx="6" className="fill-sky-500/20 stroke-sky-500" />
          <text x="49" y="59" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">Active</text>
          <line x1="80" y1="55" x2="115" y2="35" className="stroke-slate-400" strokeWidth="1.5" />
          <rect x="115" y="18" width="98" height="26" rx="6" className="fill-indigo-500/20 stroke-indigo-500" />
          <text x="164" y="35" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">Partially Committed</text>
          <line x1="213" y1="31" x2="255" y2="31" className="stroke-emerald-500" strokeWidth="1.8" />
          <rect x="255" y="18" width="82" height="26" rx="6" className="fill-emerald-600" />
          <text x="296" y="35" textAnchor="middle" className="fill-white text-[9px] font-bold">Committed</text>
          <line x1="80" y1="55" x2="115" y2="82" className="stroke-rose-400" strokeWidth="1.5" />
          <rect x="115" y="72" width="98" height="26" rx="6" className="fill-rose-500/20 stroke-rose-500" />
          <text x="164" y="89" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9px] font-bold">Failed</text>
          <line x1="213" y1="85" x2="255" y2="85" className="stroke-rose-500" strokeWidth="1.8" />
          <rect x="255" y="72" width="82" height="26" rx="6" className="fill-rose-600" />
          <text x="296" y="89" textAnchor="middle" className="fill-white text-[9px] font-bold">Aborted</text>
        </svg>
      );

    case 'concurrency':
      return (
        <svg viewBox="0 0 360 115" className="w-full max-w-sm" role="img" aria-label="MVCC Snapshot Isolation">
          <rect x="20" y="18" width="320" height="22" rx="4" className="fill-indigo-500/15 stroke-indigo-500" />
          <text x="30" y="33" className="fill-indigo-700 dark:fill-indigo-300 text-[9px] font-mono font-bold">
            Txn T1 (t=10): Reads Row v1 (val=100) — Snapshot
          </text>
          <rect x="20" y="50" width="320" height="22" rx="4" className="fill-emerald-500/15 stroke-emerald-500" />
          <text x="30" y="65" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono font-bold">
            Txn T2 (t=12): Writes Row v2 (val=200) &amp; Commits
          </text>
          <text x="180" y="98" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            MVCC: Readers never block writers, writers never block readers
          </text>
        </svg>
      );

    case 'query-plan':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Query Execution Plan Tree">
          <rect x="125" y="12" width="110" height="24" rx="5" className="fill-indigo-600" />
          <text x="180" y="28" textAnchor="middle" className="fill-white text-[10px] font-bold">Hash Join</text>
          <line x1="155" y1="36" x2="90" y2="68" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="205" y1="36" x2="270" y2="68" className="stroke-slate-400" strokeWidth="1.6" />
          <rect x="25" y="68" width="130" height="24" rx="5" className="fill-emerald-500/20 stroke-emerald-500" />
          <text x="90" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">Index Scan (users)</text>
          <rect x="205" y="68" width="130" height="24" rx="5" className="fill-amber-500/20 stroke-amber-500" />
          <text x="270" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">Seq Scan (orders)</text>
        </svg>
      );

    case 'security':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Parameterized Query vs SQLi">
          <rect x="18" y="16" width="145" height="36" rx="6" className="fill-rose-500/15 stroke-rose-500" />
          <text x="90" y="32" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[9px] font-bold">String Concatenation</text>
          <text x="90" y="45" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[8px] font-mono">Input alters SQL AST ✗</text>

          <rect x="195" y="16" width="148" height="36" rx="6" className="fill-emerald-500/15 stroke-emerald-500" />
          <text x="269" y="32" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-bold">Prepared Statement ($1)</text>
          <text x="269" y="45" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[8px] font-mono">AST compiled first ✓</text>

          <rect x="45" y="68" width="270" height="32" rx="6" className="fill-indigo-500/15 stroke-indigo-500" />
          <text x="180" y="88" textAnchor="middle" className="fill-indigo-700 dark:fill-indigo-300 text-[9px] font-bold">
            RLS Policy + RBAC + TLS + Encryption at Rest
          </text>
        </svg>
      );

    case 'views-triggers':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Virtual View vs Materialized View">
          <rect x="20" y="18" width="145" height="72" rx="7" className="fill-sky-500/15 stroke-sky-500" />
          <text x="92" y="38" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">Virtual View</text>
          <text x="92" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">0 Extra Storage</text>
          <text x="92" y="70" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Runs Query on Read</text>

          <rect x="195" y="18" width="145" height="72" rx="7" className="fill-emerald-500/15 stroke-emerald-500" />
          <text x="267" y="38" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">Materialized View</text>
          <text x="267" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Cached on Disk</text>
          <text x="267" y="70" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Instant Reads + REFRESH</text>
        </svg>
      );

    case 'backup-ha':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="PITR Snapshot plus WAL">
          <rect x="20" y="24" width="90" height="36" rx="6" className="fill-indigo-600" />
          <text x="65" y="46" textAnchor="middle" className="fill-white text-[9px] font-bold">Base Snapshot</text>
          <text x="125" y="46" className="fill-slate-500 text-xs font-bold">+</text>
          <rect x="140" y="24" width="100" height="36" rx="6" className="fill-amber-500/20 stroke-amber-500" />
          <text x="190" y="46" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">WAL Archive</text>
          <text x="252" y="46" className="fill-slate-500 text-xs font-bold">→</text>
          <rect x="265" y="24" width="78" height="36" rx="6" className="fill-emerald-600" />
          <text x="304" y="46" textAnchor="middle" className="fill-white text-[9px] font-bold">PITR Restore</text>
          <text x="180" y="92" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">
            Restore to any exact second before human/crash failure
          </text>
        </svg>
      );

    case 'modern-dbs':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Vector, Time-Series, and Cache">
          <rect x="15" y="22" width="100" height="65" rx="7" className="fill-indigo-500/15 stroke-indigo-500" />
          <text x="65" y="44" textAnchor="middle" className="fill-indigo-600 dark:fill-indigo-400 text-[10px] font-bold">Vector DB</text>
          <text x="65" y="62" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">HNSW / Cosine</text>

          <rect x="130" y="22" width="100" height="65" rx="7" className="fill-teal-500/15 stroke-teal-500" />
          <text x="180" y="44" textAnchor="middle" className="fill-teal-600 dark:fill-teal-400 text-[10px] font-bold">Time-Series</text>
          <text x="180" y="62" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Time Chunks</text>

          <rect x="245" y="22" width="100" height="65" rx="7" className="fill-rose-500/15 stroke-rose-500" />
          <text x="295" y="44" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-bold">Redis Cache</text>
          <text x="295" y="62" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8.5px]">Sub-ms RAM</text>
        </svg>
      );

    case 'olap-warehouse':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Star Schema Fact and Dimension Tables">
          <line x1="180" y1="60" x2="75" y2="28" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="180" y1="60" x2="285" y2="28" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="180" y1="60" x2="75" y2="92" className="stroke-slate-400" strokeWidth="1.6" />
          <line x1="180" y1="60" x2="285" y2="92" className="stroke-slate-400" strokeWidth="1.6" />
          <rect x="135" y="44" width="90" height="32" rx="6" className="fill-indigo-600" />
          <text x="180" y="64" textAnchor="middle" className="fill-white text-[10px] font-bold">Fact_Sales</text>
          {[
            [25, 16, 'Dim_Date'],
            [245, 16, 'Dim_Product'],
            [25, 80, 'Dim_User'],
            [245, 80, 'Dim_Store'],
          ].map(([x, y, lbl]) => (
            <g key={String(lbl)}>
              <rect x={Number(x)} y={Number(y)} width="90" height="24" rx="5" className="fill-emerald-500/20 stroke-emerald-500" />
              <text x={Number(x) + 45} y={Number(y) + 15} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">{lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'scaling-migrations':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-sm" role="img" aria-label="Connection Pooling and Read Write Split">
          <rect x="15" y="42" width="75" height="34" rx="6" className="fill-sky-500/20 stroke-sky-500" />
          <text x="52" y="63" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[9px] font-bold">App Servers</text>
          <line x1="90" y1="59" x2="122" y2="59" className="stroke-slate-400" strokeWidth="1.8" />
          <rect x="122" y="38" width="92" height="42" rx="6" className="fill-amber-500/20 stroke-amber-500" />
          <text x="168" y="56" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">PgBouncer</text>
          <text x="168" y="69" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[8px]">Txn Pool</text>
          <line x1="214" y1="50" x2="255" y2="32" className="stroke-indigo-500" strokeWidth="1.6" />
          <line x1="214" y1="68" x2="255" y2="86" className="stroke-emerald-500" strokeWidth="1.6" />
          <rect x="255" y="18" width="90" height="26" rx="5" className="fill-indigo-600" />
          <text x="300" y="35" textAnchor="middle" className="fill-white text-[9px] font-bold">Primary (Writes)</text>
          <rect x="255" y="74" width="90" height="26" rx="5" className="fill-emerald-600" />
          <text x="300" y="91" textAnchor="middle" className="fill-white text-[9px] font-bold">Replicas (Reads)</text>
        </svg>
      );

    case 'distributed-cap':
    default:
      return (
        <svg viewBox="0 0 360 125" className="w-full max-w-sm" role="img" aria-label="CAP Theorem Triangle">
          <polygon points="180,16 70,104 290,104" fill="none" className="stroke-indigo-500" strokeWidth="2.2" />
          <circle cx="180" cy="16" r="14" className="fill-indigo-600" />
          <text x="180" y="20" textAnchor="middle" className="fill-white text-xs font-bold">C</text>
          <circle cx="70" cy="104" r="14" className="fill-emerald-600" />
          <text x="70" y="108" textAnchor="middle" className="fill-white text-xs font-bold">A</text>
          <circle cx="290" cy="104" r="14" className="fill-amber-500" />
          <text x="290" y="108" textAnchor="middle" className="fill-white text-xs font-bold">P</text>
          <text x="180" y="75" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px] font-bold">
            On Partition (P): Pick CP or AP
          </text>
        </svg>
      );
  }
};
