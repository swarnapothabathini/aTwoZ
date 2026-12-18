import type { DbSectionItem } from './databaseData';

export const DATABASE_SECTIONS_PART_3: DbSectionItem[] = [
  {
    id: 'security',
    number: '11',
    title: 'Database Security, Auth & SQL Injection Prevention',
    subtitle: 'Parameterized Queries, RBAC, Row-Level Security (RLS) & Encryption',
    badge: 'Security',
    visualKind: 'security',
    overview:
      'Databases store the most sensitive assets of an organization. Securing a database requires defense-in-depth across query construction (preventing SQL Injection), access control (RBAC & RLS), and cryptography (TLS in transit, AES-256 at rest).',
    keyConcepts: [
      {
        title: 'SQL Injection (SQLi) & Prepared Statements',
        detail:
          'Never concatenate user input into SQL strings (`"... WHERE email = \'" + input + "\'"`). Always use Parameterized Queries / Prepared Statements (`$1`, `?`), where the DBMS compiles the query structure separately from literal data.',
      },
      {
        title: 'RBAC & Principle of Least Privilege',
        detail:
          'Grant application services only the exact permissions they need (e.g., `SELECT, INSERT, UPDATE` on app tables—never `SUPERUSER` or `DROP TABLE` in production).',
      },
      {
        title: 'Row-Level Security (RLS)',
        detail:
          'Enforces tenant or user isolation directly inside the database engine (`CREATE POLICY`), guaranteeing a user can only read/modify rows where `tenant_id = current_tenant()`.',
      },
      {
        title: 'Encryption in Transit & At Rest',
        detail:
          'TLS/SSL encrypts client-to-DB network traffic; Transparent Data Encryption (TDE) encrypts data files, WAL logs, and backups on disk. Store passwords with slow adaptive hashes (Argon2id / bcrypt), never plaintext or raw SHA-256.',
      },
    ],
    codeTitle: 'Parameterized Query & PostgreSQL Row-Level Security (SQL)',
    codeLanguage: 'sql',
    code: `-- BAD (Vulnerable to SQL Injection if input = "' OR '1'='1"):
-- SELECT * FROM users WHERE email = '' OR '1'='1';

-- GOOD (Prepared Statement: input is strictly treated as a literal value):
PREPARE find_user (TEXT) AS
SELECT user_id, role FROM users WHERE email = $1;
EXECUTE find_user('alice@example.com');

-- Multi-tenant Row-Level Security (RLS)
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON invoices
USING (tenant_id = current_setting('app.current_tenant_id')::INT);`,
    interviewNotes: [
      'Why do Prepared Statements stop SQLi? Because the SQL AST is parsed and compiled BEFORE parameter values are bound—data can never alter query syntax.',
      'Even ORMs (Prisma, Hibernate, SQLAlchemy) can be vulnerable to SQLi if you use raw query interpolation (`$queryRawUnsafe`) instead of tagged/parameterized raw queries.',
    ],
    pitfalls: [
      'Using `ORDER BY` or table/column names with parameters—SQL parameters only bind values, so dynamic sort columns must be validated against an explicit allowlist!',
    ],
  },
  {
    id: 'views-triggers',
    number: '12',
    title: 'Views, Materialized Views, Triggers & Stored Procedures',
    subtitle: 'Virtual vs Precomputed Views, Event-Driven Triggers & In-DB Procedures',
    badge: 'Programmability',
    visualKind: 'views-triggers',
    overview:
      'Relational databases let you encapsulate queries and logic inside the database via Views, Materialized Views, Triggers, and Stored Procedures—each with distinct performance and maintainability trade-offs.',
    keyConcepts: [
      {
        title: 'Virtual View vs Materialized View',
        detail:
          'A standard View is a saved SQL query executed dynamically on every read (zero extra storage, always fresh). A Materialized View physically stores the query result on disk for instant reads, but requires explicit `REFRESH MATERIALIZED VIEW` (can be stale).',
      },
      {
        title: 'Database Triggers (BEFORE / AFTER)',
        detail:
          'Automatically fire on `INSERT`, `UPDATE`, or `DELETE` (row-level `FOR EACH ROW` or statement-level). Ideal for immutable audit logs or derived timestamps, but overusing them creates hidden side effects and debugging nightmares.',
      },
      {
        title: 'Stored Procedures & Functions',
        detail:
          'Precompiled SQL/PLpgSQL blocks stored in the DB. Reduce network round-trips for multi-step batch operations, though they are harder to version-control and horizontally scale than stateless app code.',
      },
    ],
    comparisonTable: {
      headers: ['Feature', 'Virtual View', 'Materialized View'],
      rows: [
        ['Storage', 'None (query definition only)', 'Stores physical result rows on disk'],
        ['Data Freshness', 'Always real-time', 'Snapshot as of last REFRESH'],
        ['Read Speed', 'Re-runs underlying query each time', 'Fast (can even have its own indexes!)'],
        ['Use Case', 'Security column hiding, query reuse', 'Expensive analytics dashboards'],
      ],
    },
    codeTitle: 'Materialized View & Audit Trigger Example (PostgreSQL)',
    codeLanguage: 'sql',
    code: `-- Materialized View with concurrent refresh (non-blocking reads)
CREATE MATERIALIZED VIEW daily_revenue_mv AS
SELECT DATE(created_at) AS day, SUM(total_amount) AS revenue
FROM orders
WHERE status = 'PAID'
GROUP BY DATE(created_at);

CREATE UNIQUE INDEX idx_daily_rev_day ON daily_revenue_mv(day);
REFRESH MATERIALIZED VIEW CONCURRENTLY daily_revenue_mv;`,
    interviewNotes: [
      'In PostgreSQL, `REFRESH MATERIALIZED VIEW CONCURRENTLY` requires a `UNIQUE` index on the materialized view so Postgres can diff old vs new rows without blocking readers.',
    ],
    pitfalls: [
      'Trigger cascades (Trigger A updates Table B, firing Trigger B which updates Table A) can cause infinite recursion or severe write latency.',
    ],
  },
  {
    id: 'backup-ha',
    number: '13',
    title: 'Backup, Point-in-Time Recovery (PITR) & High Availability',
    subtitle: 'Full/Incremental Backups, WAL Archiving, RPO vs RTO & Automated Failover',
    badge: 'Reliability & HA',
    visualKind: 'backup-ha',
    overview:
      'Hardware fails, regions go down, and engineers accidentally run `DELETE` without a `WHERE` clause. Production databases rely on automated backups, continuous WAL archiving (PITR), and multi-AZ High Availability replicas.',
    keyConcepts: [
      {
        title: 'Full vs Incremental vs Differential Backups',
        detail:
          'Full: complete snapshot (slowest backup, fastest restore). Differential: all changes since last Full. Incremental: only changes since last backup of any type (fastest backup, slower restore chain).',
      },
      {
        title: 'Point-in-Time Recovery (PITR)',
        detail:
          'Combines a periodic Base Snapshot + continuous Write-Ahead Log (WAL) archiving to S3/object storage. Lets you restore the database to the exact second before an accidental `DROP TABLE`!',
      },
      {
        title: 'RPO vs RTO',
        detail:
          'RPO (Recovery Point Objective): maximum acceptable data loss measured in time (e.g., RPO = 0 with sync replication, or 5 min with async). RTO (Recovery Time Objective): maximum acceptable downtime to recover.',
      },
      {
        title: 'High Availability (HA) & Fencing',
        detail:
          'Primary + Synchronous Standby in another Availability Zone. Consensus (Raft/Patroni/etcd) elects a new leader on failure while fencing the old primary to prevent Split-Brain.',
      },
    ],
    codeTitle: 'Logical Backup & PITR Recovery Target Config (PostgreSQL)',
    codeLanguage: 'sql',
    code: `-- Logical dump (portable, smaller, slower for multi-TB DBs)
-- pg_dump -Fc -d prod_db -f backup.dump

-- Point-in-Time Recovery target in postgresql.conf:
-- restore_command = 'aws s3 cp s3://db-wal-archive/%f %p'
-- recovery_target_time = '2026-12-18 11:30:00+05:30'
-- recovery_target_action = 'promote'`,
    interviewNotes: [
      'A backup that has never been tested with a restore drill is NOT a backup—always automate periodic restore verification.',
      'Replicas protect against hardware failure, NOT accidental `DROP TABLE` (the DROP replicates instantly to replicas!). Only PITR / snapshots protect against human error.',
    ],
    pitfalls: [
      'Confusing High Availability (surviving node/AZ crashes with minimal downtime) with Disaster Recovery / Backups (recovering from data corruption or accidental deletion).',
    ],
  },
  {
    id: 'modern-dbs',
    number: '14',
    title: 'Modern Specialized Databases (Vector, Time-Series & Caching)',
    subtitle: 'Vector DBs (HNSW/RAG), Time-Series Hypertables & Redis Caching Patterns',
    badge: 'Modern Systems',
    visualKind: 'modern-dbs',
    overview:
      'While relational databases handle general transactional workloads, specialized engines excel at AI embeddings (Vector DBs), high-frequency sensor/metric streams (Time-Series DBs), and sub-millisecond hot data (In-Memory Caches).',
    keyConcepts: [
      {
        title: 'Vector Databases & ANN Indexes (HNSW / IVF)',
        detail:
          'Store high-dimensional embeddings (e.g., 1536-dim vectors from LLMs) and find top-k nearest neighbors via Cosine Similarity, Dot Product, or L2 Distance. Exact k-NN is O(N·D); HNSW (Hierarchical Navigable Small World) graphs achieve fast Approximate Nearest Neighbor (ANN) search.',
      },
      {
        title: 'Time-Series Databases (TSDB)',
        detail:
          'Optimized for append-only `(timestamp, metric, tags)` data (e.g., TimescaleDB, InfluxDB). Automatically partition by time chunks, compress delta-encoded timestamps, and support continuous rollups & TTL retention.',
      },
      {
        title: 'Caching Strategies (Redis)',
        detail:
          'Cache-Aside (Lazy Loading): app checks cache → on miss, reads DB & populates cache. Write-Through: writes update cache + DB synchronously. Write-Behind: writes update cache and flush to DB asynchronously.',
      },
    ],
    codeTitle: 'Vector Similarity Search with pgvector (HNSW Index)',
    codeLanguage: 'sql',
    code: `-- Enable pgvector and create an HNSW index for fast Cosine Similarity search
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE documents (
    id        BIGSERIAL PRIMARY KEY,
    content   TEXT NOT NULL,
    embedding VECTOR(1536)
);

CREATE INDEX idx_docs_hnsw ON documents USING hnsw (embedding vector_cosine_ops);

-- Top-5 most semantically similar documents
SELECT id, content, 1 - (embedding <=> $1::vector) AS similarity
FROM documents
ORDER BY embedding <=> $1::vector
LIMIT 5;`,
    interviewNotes: [
      'Prevent Cache Stampede (thundering herd on an expired hot key) using distributed mutex locks, probabilistic early expiration, or adding random TTL jitter.',
    ],
    pitfalls: [
      'Caching without an eviction policy (LRU/LFU) or TTL causes Redis OOM crashes; always configure `maxmemory-policy`.',
    ],
  },
  {
    id: 'olap-warehouse',
    number: '15',
    title: 'Data Warehousing, OLAP Modeling & Columnar Storage',
    subtitle: 'Star vs Snowflake Schema, Fact & Dimension Tables, Columnar Engines & SCD',
    badge: 'OLAP & Analytics',
    visualKind: 'olap-warehouse',
    overview:
      'Analytical queries aggregate billions of rows across a few columns (e.g., `SUM(revenue) GROUP BY region`). Data Warehouses (Snowflake, BigQuery, ClickHouse, Redshift) use Columnar Storage and Dimensional Modeling (Star/Snowflake schemas) to run these 100× faster than OLTP row stores.',
    keyConcepts: [
      {
        title: 'Row Store (OLTP) vs Columnar Store (OLAP)',
        detail:
          'Row stores keep all columns of a row together (fast single-row INSERT/UPDATE). Columnar stores pack values of the same column together—reading only 2 of 50 columns skips 96% of disk I/O and achieves huge compression (RLE/Dictionary encoding).',
      },
      {
        title: 'Star Schema vs Snowflake Schema',
        detail:
          'Star Schema: a central Fact Table (measurable events: `order_amount`, FKs) surrounded by denormalized Dimension Tables (`dim_customer`, `dim_date`, `dim_product`). Snowflake Schema normalizes dimensions into sub-tables (saves space, adds extra JOINs).',
      },
      {
        title: 'Slowly Changing Dimensions (SCD)',
        detail:
          'How dimension history is tracked when attributes change (e.g., user moves cities): Type 1 (overwrite), Type 2 (insert new versioned row with `valid_from`, `valid_to`, `is_current`), Type 3 (add `prev_city` column).',
      },
    ],
    codeTitle: 'Star Schema Fact & SCD Type 2 Dimension Query (SQL)',
    codeLanguage: 'sql',
    code: `-- Analytical Star Schema Query: Revenue by Product Category & Quarter
SELECT
    d.year,
    d.quarter,
    p.category,
    SUM(f.revenue) AS total_revenue,
    SUM(f.quantity) AS units_sold
FROM fact_sales f
JOIN dim_date d    ON f.date_key = d.date_key
JOIN dim_product p ON f.product_key = p.product_key
WHERE d.year = 2026
GROUP BY d.year, d.quarter, p.category
ORDER BY d.quarter, total_revenue DESC;`,
    interviewNotes: [
      'ETL (Extract → Transform → Load) transforms data before loading into the warehouse; modern ELT loads raw data first and transforms inside the warehouse using SQL/dbt.',
    ],
    pitfalls: [
      'Running heavy `SELECT SUM(...)` OLAP dashboards directly on your primary OLTP transactional database—offload to a Read Replica or Data Warehouse.',
    ],
  },
  {
    id: 'scaling-migrations',
    number: '16',
    title: 'Connection Pooling, Read/Write Splitting & Zero-Downtime Migrations',
    subtitle: 'PgBouncer Pooling Modes, Replication Lag & Expand-and-Contract Pattern',
    badge: 'Production Ops',
    visualKind: 'scaling-migrations',
    overview:
      'In production, databases rarely fail from slow SQL alone—they fail from connection exhaustion, replication lag bugs, or table-locking schema migrations. Knowing how to operate a database safely at scale is a hallmark of senior backend engineers.',
    keyConcepts: [
      {
        title: 'Connection Pooling (PgBouncer / RDS Proxy)',
        detail:
          'Each PostgreSQL connection spawns a backend OS process (~5–10 MB RAM). 5,000 serverless lambdas opening direct connections will crash the DB. A Connection Pooler multiplexes thousands of app connections onto a small pool of DB connections (Session vs Transaction pooling).',
      },
      {
        title: 'Read/Write Splitting & Replication Lag',
        detail:
          'Route writes to Primary and reads to Replicas. Caution: async replicas lag by milliseconds! For "Read-Your-Own-Writes" (e.g., user just updated profile), route that user’s reads to Primary for a brief window or track LSN/GTID.',
      },
      {
        title: 'Zero-Downtime Migrations (Expand & Contract)',
        detail:
          'Never rename/drop a column directly while old app code is running! 1) Expand: add new nullable column + dual-write. 2) Backfill existing rows in batches. 3) Switch reads to new column. 4) Contract: drop old column in a later deploy. Always use `CREATE INDEX CONCURRENTLY`.',
      },
    ],
    codeTitle: 'Non-Blocking Index Creation & Safe Batched Backfill (PostgreSQL)',
    codeLanguage: 'sql',
    code: `-- 1. NEVER run plain CREATE INDEX on a huge live table (locks writes!).
-- Always use CONCURRENTLY:
CREATE INDEX CONCURRENTLY idx_users_phone ON users(phone_number);

-- 2. Adding a NOT NULL constraint without locking the whole table (Postgres):
ALTER TABLE users ADD CONSTRAINT chk_email_not_null
CHECK (email IS NOT NULL) NOT VALID;

-- Validate in a separate non-blocking scan:
ALTER TABLE users VALIDATE CONSTRAINT chk_email_not_null;`,
    interviewNotes: [
      'In PgBouncer `Transaction Pooling` mode, session-level features like `PREPARE` (unless protocol-level handled), `SET LOCAL` outside txns, and `LISTEN/NOTIFY` do not persist across transactions.',
    ],
    pitfalls: [
      'Running `ALTER TABLE ADD COLUMN ... DEFAULT ...` or `CREATE INDEX` without checking lock behavior on multi-million-row tables can cause a full site outage.',
    ],
  },
];
