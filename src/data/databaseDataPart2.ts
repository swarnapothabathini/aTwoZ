import type { DbSectionItem } from './databaseData';

export const DATABASE_SECTIONS_PART_2: DbSectionItem[] = [
  {
    id: 'indexing',
    number: '06',
    title: 'Indexing & Storage Internals (B+ Trees, Hash & LSM-Trees)',
    subtitle: 'Clustered vs Non-Clustered, Covering Indexes, Composite Leftmost Prefix & Write-Heavy LSM',
    badge: 'Storage Engine',
    visualKind: 'indexing',
    overview:
      'Without an index, finding a row requires an O(N) Full Table Scan across every disk page. An Index is an auxiliary data structure (usually a B+ Tree) that trades extra disk space and slightly slower writes for O(log N) reads.',
    keyConcepts: [
      {
        title: 'Clustered vs Non-Clustered (Secondary) Index',
        detail:
          'Clustered Index sorts and stores the actual table rows inside the B+ Tree leaf nodes (only 1 per table, e.g., InnoDB Primary Key). Non-Clustered Index stores (key → row_pointer / PK) in leaves, requiring an extra lookup unless it is a Covering Index.',
      },
      {
        title: 'Composite Index & Leftmost Prefix Rule',
        detail:
          'An index on `(a, b, c)` can accelerate queries on `(a)`, `(a, b)`, and `(a, b, c)`, plus range queries on the trailing column—but CANNOT efficiently serve queries filtering only on `(b)` or `(c)`.',
      },
      {
        title: 'Covering Index (Index-Only Scan)',
        detail:
          'If an index includes all columns needed by SELECT + WHERE (e.g., `CREATE INDEX idx ON orders(user_id) INCLUDE (total)`), the engine answers the query purely from the index without touching the main table heap!',
      },
      {
        title: 'B+ Tree vs Hash Index vs LSM-Tree',
        detail:
          'B+ Tree: Balanced O(log N), great for equality AND range queries (`BETWEEN`, `ORDER BY`). Hash Index: O(1) equality only, no ranges. LSM-Tree (Log-Structured Merge Tree — Cassandra, RocksDB): buffers writes in RAM MemTable + WAL and flushes immutable SSTables sequentially for massive write throughput.',
      },
    ],
    comparisonTable: {
      headers: ['Index / Engine', 'Point Lookup', 'Range Scan', 'Write Speed', 'Used By'],
      rows: [
        ['B+ Tree', 'O(log N)', 'Fast (linked leaves)', 'Moderate (in-place page split)', 'MySQL InnoDB, PostgreSQL'],
        ['Hash Index', 'O(1) avg', 'Not Supported', 'Fast', 'PostgreSQL Hash, Redis'],
        ['LSM-Tree', 'O(log N) + Bloom', 'Moderate (merge)', 'Very Fast (append-only)', 'RocksDB, Cassandra, LevelDB'],
      ],
    },
    codeTitle: 'Composite, Partial & Covering Indexes (PostgreSQL / SQL)',
    codeLanguage: 'sql',
    code: `-- 1. Composite Index (Leftmost Prefix: works for (user_id) & (user_id, created_at))
CREATE INDEX idx_orders_user_date
ON orders (user_id, created_at DESC);

-- 2. Covering Index (Index-Only Scan: avoids heap fetch for total_amount)
CREATE INDEX idx_orders_covering
ON orders (user_id, status) INCLUDE (total_amount);

-- 3. Partial Index (Smaller & faster: indexes only active/unpaid orders)
CREATE INDEX idx_unpaid_orders
ON orders (created_at)
WHERE status = 'PENDING';`,
    interviewNotes: [
      'Low-cardinality columns (e.g., `is_active` boolean) are poor standalone B+ Tree indexes unless used in a Partial Index or Composite Index.',
      'Wrapping an indexed column in a function (`WHERE YEAR(created_at) = 2026`) prevents index usage—write `WHERE created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\'` instead!',
    ],
    pitfalls: [
      'Over-indexing a write-heavy table: every INSERT/UPDATE/DELETE must update every B+ Tree index on that table.',
    ],
  },
  {
    id: 'transactions-acid',
    number: '07',
    title: 'Transactions & ACID Properties',
    subtitle: 'Atomicity, Consistency, Isolation, Durability, Transaction States & WAL Recovery',
    badge: 'ACID & Recovery',
    visualKind: 'acid-states',
    overview:
      'A Transaction is a logical unit of work consisting of one or more SQL operations that must succeed or fail together (e.g., debiting Account A and crediting Account B). ACID guarantees reliability even under crashes and concurrent users.',
    keyConcepts: [
      {
        title: 'Atomicity ("All or Nothing")',
        detail:
          'Either every operation in the transaction commits, or none take effect. Implemented via Undo logs / Write-Ahead Logging (WAL).',
      },
      {
        title: 'Consistency',
        detail:
          'A transaction transitions the database from one valid state to another, preserving all constraints (PK, FK, CHECK, triggers) and application invariants.',
      },
      {
        title: 'Isolation',
        detail:
          'Concurrent transactions execute as if they were serialized—intermediate uncommitted changes of one transaction do not corrupt another.',
      },
      {
        title: 'Durability ("Once Committed, Permanent")',
        detail:
          'Once COMMIT returns success, changes survive power loss or crashes because WAL records are flushed (`fsync`) to non-volatile storage before acknowledging commit.',
      },
      {
        title: 'Transaction State Machine & ARIES Recovery',
        detail:
          'States: Active → Partially Committed → Committed (or Active/Partially Committed → Failed → Aborted/Rolled Back). ARIES recovery runs 3 phases after crash: Analysis → Redo (repeating history) → Undo (rolling back uncommitted txns).',
      },
    ],
    codeTitle: 'Atomic Bank Transfer with Savepoint (TCL SQL)',
    codeLanguage: 'sql',
    code: `BEGIN;

UPDATE accounts SET balance = balance - 500 WHERE account_id = 101 AND balance >= 500;
-- Application checks row_count == 1; if 0, ROLLBACK;

SAVEPOINT after_debit;

UPDATE accounts SET balance = balance + 500 WHERE account_id = 202;

-- If an error occurs here, ROLLBACK TO SAVEPOINT after_debit;
COMMIT;`,
    interviewNotes: [
      'Why Write-Ahead Logging (WAL)? Writing sequential log records to disk is orders of magnitude faster than flushing random 8KB/16KB B+ Tree data pages on every commit.',
    ],
    pitfalls: [
      'Forgetting that `Consistency` in ACID refers to database invariant preservation, whereas `Consistency` in CAP refers to linearizability across distributed replicas.',
    ],
  },
  {
    id: 'concurrency',
    number: '08',
    title: 'Concurrency Control & Isolation Levels',
    subtitle: 'Read Anomalies, 4 SQL Isolation Levels, Two-Phase Locking (2PL), Deadlocks & MVCC',
    badge: 'Concurrency',
    visualKind: 'concurrency',
    overview:
      'Running transactions strictly one-by-one (Serial) kills throughput. Concurrency Control lets hundreds of transactions run simultaneously while preventing data anomalies via Locking (2PL) or Multi-Version Concurrency Control (MVCC).',
    keyConcepts: [
      {
        title: '4 Classic Concurrency Anomalies',
        detail:
          '1) Dirty Read: reading uncommitted data from another txn that later rolls back. 2) Non-Repeatable Read: re-reading a row gives a different value because another txn committed an UPDATE. 3) Phantom Read: re-running a range query returns new rows inserted by another txn. 4) Lost Update: two txns read-modify-write and one overwrites the other.',
      },
      {
        title: 'Two-Phase Locking (2PL) & Strict 2PL',
        detail:
          'Growing Phase: acquire Shared (S) or Exclusive (X) locks, never release. Shrinking Phase: release locks, never acquire. Strict 2PL holds all X-locks until COMMIT/ABORT to prevent Cascading Rollbacks.',
      },
      {
        title: 'MVCC (Multi-Version Concurrency Control)',
        detail:
          'Used by PostgreSQL and MySQL InnoDB: readers NEVER block writers and writers NEVER block readers! Each row stores version timestamps (`xmin`/`xmax`); every transaction reads a consistent snapshot as of its start time.',
      },
      {
        title: 'Deadlock Handling',
        detail:
          'Wait-For Graph cycle detection (abort youngest victim) or Lock Timeouts, plus prevention schemes like Wait-Die / Wound-Wait.',
      },
    ],
    comparisonTable: {
      headers: ['Isolation Level', 'Dirty Read', 'Non-Repeatable Read', 'Phantom Read', 'Typical Mechanism'],
      rows: [
        ['Read Uncommitted', 'Possible', 'Possible', 'Possible', 'No read locks'],
        ['Read Committed (Default PG)', 'Prevented', 'Possible', 'Possible', 'Statement-level MVCC snapshot'],
        ['Repeatable Read (Default MySQL)', 'Prevented', 'Prevented', 'Prevented in PG/InnoDB*', 'Txn-level MVCC snapshot + Gap locks'],
        ['Serializable', 'Prevented', 'Prevented', 'Prevented', 'SSI (Serializable Snapshot Isolation) / Strict 2PL'],
      ],
    },
    codeTitle: 'Setting Isolation Level & Pessimistic Row Locking (SQL)',
    codeLanguage: 'sql',
    code: `-- Pessimistic Lock for Inventory / Seat Booking (prevents Lost Update)
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;

SELECT stock FROM inventory WHERE product_id = 42 FOR UPDATE;
-- Row is now exclusively locked until COMMIT/ROLLBACK

UPDATE inventory SET stock = stock - 1 WHERE product_id = 42 AND stock > 0;

COMMIT;`,
    interviewNotes: [
      'PostgreSQL’s Repeatable Read prevents Phantom Reads via Snapshot Isolation, and its Serializable uses SSI (Serializable Snapshot Isolation) without heavy blocking locks.',
      'MySQL InnoDB uses Next-Key Locks (Record Lock + Gap Lock) in Repeatable Read to prevent Phantom Reads.',
    ],
    pitfalls: [
      'Assuming `Read Committed` prevents Lost Updates in a read-then-write pattern—use `SELECT ... FOR UPDATE`, atomic `SET x = x - 1`, or Optimistic Locking (`WHERE version = old_version`).',
    ],
  },
  {
    id: 'query-optimization',
    number: '09',
    title: 'Query Processing, Optimization & Execution Plans',
    subtitle: 'Cost-Based Optimizer, Scan Types, Join Algorithms (Nested Loop, Hash, Merge) & EXPLAIN',
    badge: 'Performance',
    visualKind: 'query-plan',
    overview:
      'SQL is declarative—you specify WHAT data you want, not HOW to fetch it. The Cost-Based Query Optimizer uses table statistics (row counts, histograms, distinct values) to pick the cheapest Physical Execution Plan.',
    keyConcepts: [
      {
        title: 'Scan Operators',
        detail:
          'Seq Scan (Full Table Scan: best when reading >15–20% of a table). Index Scan (B+ Tree lookup + heap fetch). Index-Only Scan (answered purely from a Covering Index). Bitmap Index Scan (combines multiple indexes via bitmaps).',
      },
      {
        title: 'Three Physical Join Algorithms',
        detail:
          '1) Nested Loop Join: O(N·M) or O(N log M) with index; great for small outer tables + indexed inner table. 2) Hash Join: O(N + M) builds hash table on smaller input in RAM; great for large unsorted equi-joins. 3) Sort-Merge Join: O(N log N + M log M); best when inputs are already sorted by index.',
      },
      {
        title: 'N+1 Query Problem',
        detail:
          'Executing 1 query for N parents followed by N separate queries for each parent’s children. Fix using `JOIN`, `WHERE id IN (...)`, or batching.',
      },
    ],
    codeTitle: 'Inspecting Real Execution Plans with EXPLAIN ANALYZE (PostgreSQL)',
    codeLanguage: 'sql',
    code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT u.full_name, COUNT(o.order_id) AS order_count
FROM users u
JOIN orders o ON o.user_id = u.user_id
WHERE u.country = 'IN'
GROUP BY u.user_id, u.full_name;`,
    interviewNotes: [
      'Always distinguish `EXPLAIN` (estimated planner costs) from `EXPLAIN ANALYZE` (actually executes the query and reports real row counts & execution time—be careful with writes!).',
    ],
    pitfalls: [
      'Stale table statistics (`ANALYZE`) can trick the optimizer into choosing a Nested Loop Join on 10M rows instead of a Hash Join.',
    ],
  },
  {
    id: 'distributed-nosql',
    number: '10',
    title: 'Distributed Databases, NoSQL & CAP Theorem',
    subtitle: 'CAP & PACELC, Replication, Sharding, Consistent Hashing, 2PC vs Saga & SQL vs NoSQL',
    badge: 'Distributed Systems',
    visualKind: 'distributed-cap',
    overview:
      'When a single database server hits CPU, RAM, or disk limits, we scale out across multiple machines using Replication (copies for availability/read-scaling) and Sharding/Partitioning (splitting data for write-scaling).',
    keyConcepts: [
      {
        title: 'CAP Theorem & PACELC',
        detail:
          'During a Network Partition (P), a distributed store must choose between Consistency (C — linearizable reads, reject/block stale nodes like HBase/Zookeeper) or Availability (A — respond with possibly stale data like Cassandra/DynamoDB). PACELC extends this: Else (no partition), trade Latency (L) vs Consistency (C).',
      },
      {
        title: 'Replication Strategies',
        detail:
          'Single-Leader (Primary-Replica: writes go to leader, reads scale via async replicas; risk of replication lag). Multi-Leader (multi-region writes, requires conflict resolution). Leaderless / Dynamo-style (Quorum W + R > N guarantees overlap).',
      },
      {
        title: 'Sharding & Consistent Hashing',
        detail:
          'Range Sharding (easy range queries, risk of hotspots) vs Hash Sharding (`hash(key) % N`, even spread, hard resharding) vs Consistent Hashing (hash ring with virtual nodes—adding/removing a node moves only O(K/N) keys!).',
      },
      {
        title: 'Distributed Transactions: 2PC vs Saga',
        detail:
          'Two-Phase Commit (Prepare + Commit) provides strong atomicity but blocks if the coordinator crashes. Saga breaks a distributed transaction into local ACID steps with Compensating Transactions on failure (eventual consistency).',
      },
    ],
    comparisonTable: {
      headers: ['Database Type', 'Data Model', 'Strengths', 'Examples'],
      rows: [
        ['Relational (RDBMS)', 'Normalized Tables + SQL', 'ACID, complex JOINs, strong schemas', 'PostgreSQL, MySQL'],
        ['Document Store', 'JSON / BSON Documents', 'Flexible schema, nested objects', 'MongoDB, Couchbase'],
        ['Key-Value Store', 'Opaque Key → Value', 'Sub-ms caching, sessions, queues', 'Redis, DynamoDB'],
        ['Wide-Column', 'Partition Key + Clustering Cols', 'Massive write scale, time-series', 'Apache Cassandra, ScyllaDB'],
        ['Graph Database', 'Nodes & Edges', 'Deep multi-hop traversals', 'Neo4j, Amazon Neptune'],
      ],
    },
    codeTitle: 'Quorum & Sharding Key Design Example (SQL / Distributed)',
    codeLanguage: 'sql',
    code: `-- Choosing a high-cardinality Shard Key prevents hot partitions:
-- BAD shard key: country_code (skewed traffic to 'US'/'IN')
-- GOOD shard key: tenant_id or user_id (even distribution + co-locates user queries)

-- Example: Optimistic Concurrency Control across distributed services
UPDATE wallet
SET balance = balance - 100, version = version + 1
WHERE user_id = 777 AND version = 12 AND balance >= 100;`,
    interviewNotes: [
      'A classic Quorum formula: if N = 3 replicas, setting W = 2 and R = 2 ensures W + R > N (4 > 3), so every read sees at least one up-to-date replica.',
    ],
    pitfalls: [
      'Picking a monotonically increasing timestamp as a shard key funnels 100% of writes to a single "hot" shard.',
    ],
  },
];
