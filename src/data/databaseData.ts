export type DbVisualKind =
  | 'architecture'
  | 'er-model'
  | 'relational-keys'
  | 'sql-joins'
  | 'normalization'
  | 'indexing'
  | 'acid-states'
  | 'concurrency'
  | 'query-plan'
  | 'distributed-cap'
  | 'security'
  | 'views-triggers'
  | 'backup-ha'
  | 'modern-dbs'
  | 'olap-warehouse'
  | 'scaling-migrations';

export interface DbSectionItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  visualKind: DbVisualKind;
  overview: string;
  keyConcepts: Array<{ title: string; detail: string }>;
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  codeTitle: string;
  codeLanguage: 'sql' | 'cpp';
  code: string;
  interviewNotes: string[];
  pitfalls: string[];
}

export const DATABASE_SECTIONS_PART_1: DbSectionItem[] = [
  {
    id: 'intro',
    number: '01',
    title: 'Database Introduction & DBMS Architecture',
    subtitle: 'Why Databases Exist, File Systems vs DBMS, 3-Schema Architecture & Engine Internals',
    badge: 'Introduction',
    visualKind: 'architecture',
    overview:
      'A Database is an organized collection of structured (or semi-structured) data stored electronically. A Database Management System (DBMS) is the software layer (e.g., PostgreSQL, MySQL, Oracle, MongoDB) that sits between users/applications and raw storage, providing efficient querying, concurrency control, crash recovery, security, and data integrity.',
    keyConcepts: [
      {
        title: 'Why DBMS beats Raw File Systems',
        detail:
          'Raw files suffer from data redundancy & inconsistency, lack of concurrent access control (race conditions), no atomic crash recovery, rigid format coupling, and no declarative query language.',
      },
      {
        title: 'Three-Schema Architecture (ANSI-SPARC)',
        detail:
          '1) External / View Level (user-specific views, hides sensitive columns). 2) Conceptual / Logical Level (tables, columns, relationships, constraints). 3) Physical / Internal Level (pages, B+ tree files, compression, OS blocks).',
      },
      {
        title: 'Data Independence',
        detail:
          'Logical Data Independence: changing tables/columns without breaking external views/apps. Physical Data Independence: changing indexes, partitioning, or SSD layout without changing SQL queries.',
      },
      {
        title: 'DBMS Engine Pipeline',
        detail:
          'SQL Query → Parser & Validator (AST) → Query Optimizer (Cost-based plan) → Execution Engine → Buffer Pool Manager (RAM page cache) → Storage Engine & Write-Ahead Log (WAL) on Disk.',
      },
    ],
    comparisonTable: {
      headers: ['Dimension', 'Traditional File System', 'DBMS (e.g., PostgreSQL / MySQL)'],
      rows: [
        ['Data Redundancy', 'High (duplicated across files)', 'Controlled via Normalization & Constraints'],
        ['Concurrency', 'Manual file locks (error-prone)', 'ACID Transactions, MVCC & Row-level Locks'],
        ['Crash Recovery', 'Partial writes corrupt files', 'Write-Ahead Logging (WAL) guarantees Atomicity'],
        ['Querying', 'Custom procedural code per search', 'Declarative SQL + Cost-Based Optimizer'],
        ['Security', 'OS file-level permissions only', 'Role-Based Access Control (RBAC), Row/Col grants'],
      ],
    },
    codeTitle: 'Inspecting DBMS Internals & Schema Catalog (PostgreSQL / SQL)',
    codeLanguage: 'sql',
    code: `-- View logical tables in the System Catalog (Conceptual Schema)
SELECT table_schema, table_name, table_type
FROM information_schema.tables
WHERE table_schema = 'public';

-- External Level: Create a restricted View hiding sensitive salary data
CREATE VIEW employee_directory AS
SELECT emp_id, full_name, department_id, email
FROM employees
WHERE is_active = TRUE;`,
    interviewNotes: [
      'Physical Data Independence is easier to achieve than Logical Data Independence because applications directly reference logical table/column names.',
      'OLTP (Online Transaction Processing: many short reads/writes, e.g., banking) vs OLAP (Online Analytical Processing: complex aggregations over millions of rows, columnar storage).',
    ],
    pitfalls: [
      'Confusing a Database (the data itself) with a DBMS (the engine software managing it).',
      'Using an OLTP row-oriented database for massive analytical scans instead of an OLAP columnar warehouse.',
    ],
  },
  {
    id: 'er-model',
    number: '02',
    title: 'Data Models & Entity-Relationship (ER) Modeling',
    subtitle: 'Entities, Weak Entities, Attributes, Cardinality (1:1, 1:N, M:N) & ER-to-Table Mapping',
    badge: 'Schema Design',
    visualKind: 'er-model',
    overview:
      'Before writing CREATE TABLE statements, database architects design a conceptual blueprint using the Entity-Relationship (ER) Model. It captures real-world objects (Entities), their properties (Attributes), and how they associate (Relationships & Cardinalities).',
    keyConcepts: [
      {
        title: 'Strong vs Weak Entity',
        detail:
          'Strong Entity has its own Primary Key (e.g., Customer). Weak Entity (e.g., OrderItem or Dependent) cannot be uniquely identified alone—it relies on an Identifying Owner Entity + a Partial Key (Discriminator) and has Total Participation.',
      },
      {
        title: 'Attribute Types',
        detail:
          'Simple (atomic, e.g., age) vs Composite (full_name → first + last). Single-valued vs Multi-valued (phone_numbers → requires a separate table in 1NF). Stored vs Derived (age derived from date_of_birth).',
      },
      {
        title: 'Cardinality Ratios',
        detail:
          '1:1 (User ↔ Passport: FK with UNIQUE constraint on either side), 1:N (Department → Employees: FK placed on the N-side!), M:N (Students ↔ Courses: requires a Junction / Bridge Table with composite PK).',
      },
      {
        title: 'Participation Constraints',
        detail:
          'Total Participation (double line, NOT NULL FK: every Employee must belong to a Department) vs Partial Participation (single line, nullable FK).',
      },
    ],
    comparisonTable: {
      headers: ['ER Construct', 'Relational Table Mapping Rule'],
      rows: [
        ['Strong Entity E', 'Table E(pk, simple_attrs...)'],
        ['Weak Entity W (owner E)', 'Table W(E_pk, partial_key, attrs...) with PK = (E_pk, partial_key) & ON DELETE CASCADE'],
        ['1:1 Relationship', 'Add FK of one entity into the other + UNIQUE constraint'],
        ['1:N Relationship', 'Always place PK of the 1-side as FK inside the N-side table'],
        ['M:N Relationship', 'Create Junction Table J(E1_pk, E2_pk, rel_attrs...) with PK = (E1_pk, E2_pk)'],
        ['Multi-valued Attribute A', 'Create Table E_A(E_pk, A) with PK = (E_pk, A)'],
      ],
    },
    codeTitle: 'ER-to-Relational Mapping: 1:N & M:N Junction Table (SQL)',
    codeLanguage: 'sql',
    code: `-- Strong Entities
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    full_name  VARCHAR(100) NOT NULL
);

CREATE TABLE courses (
    course_id  INT PRIMARY KEY,
    title      VARCHAR(120) NOT NULL
);

-- M:N Relationship mapped to a Junction Table
CREATE TABLE enrollments (
    student_id INT NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    course_id  INT NOT NULL REFERENCES courses(course_id)  ON DELETE CASCADE,
    enrolled_at DATE DEFAULT CURRENT_DATE,
    grade      CHAR(2),
    PRIMARY KEY (student_id, course_id)
);`,
    interviewNotes: [
      'For 1:N relationships, NEVER store a comma-separated list of IDs in the 1-side—always put the Foreign Key on the N-side.',
      'Surrogate Key (auto-increment / UUID) vs Natural Key (SSN / email): surrogate keys remain immutable even if business attributes change.',
    ],
    pitfalls: [
      'Forgetting `ON DELETE CASCADE` or `ON DELETE RESTRICT` on weak entities / junction tables, leaving orphaned rows.',
    ],
  },
  {
    id: 'relational-keys',
    number: '03',
    title: 'Relational Model, Keys & Relational Algebra',
    subtitle: 'Super, Candidate, Primary, Foreign Keys, Integrity Constraints & σ, π, ⋈ Operators',
    badge: 'Relational Theory',
    visualKind: 'relational-keys',
    overview:
      'Proposed by E.F. Codd (1970), the Relational Model represents all data as mathematical Relations (Tables) of Tuples (Rows) and Attributes (Columns). Keys uniquely identify tuples and enforce links across tables, while Relational Algebra provides the formal mathematical foundation behind SQL.',
    keyConcepts: [
      {
        title: 'Key Hierarchy',
        detail:
          'Super Key: Any attribute set that uniquely identifies a row. Candidate Key: Minimal Super Key (no proper subset is a Super Key). Primary Key (PK): The chosen Candidate Key (NOT NULL + UNIQUE). Alternate Key: Remaining Candidate Keys.',
      },
      {
        title: 'Foreign Key & Referential Integrity',
        detail:
          'A Foreign Key (FK) in Table B references a PK (or UNIQUE key) in Table A. Ensures every non-null FK value exists in Table A. Actions: RESTRICT/NO ACTION, CASCADE, SET NULL, SET DEFAULT.',
      },
      {
        title: 'Relational Algebra Core Operators',
        detail:
          'Selection σ_cond(R) filters rows (SQL WHERE). Projection π_cols(R) picks columns & removes duplicates (SQL SELECT DISTINCT). Union (∪), Set Difference (-), Cartesian Product (×), Natural Join (⋈), Division (÷ for "for all" queries).',
      },
    ],
    comparisonTable: {
      headers: ['Relational Algebra', 'Symbol', 'SQL Equivalent', 'Notes'],
      rows: [
        ['Selection', 'σ_{age > 21}(Users)', 'SELECT * FROM Users WHERE age > 21', 'Filters rows horizontally'],
        ['Projection', 'π_{name}(Users)', 'SELECT DISTINCT name FROM Users', 'Filters columns vertically'],
        ['Cartesian Product', 'R × S', 'SELECT * FROM R CROSS JOIN S', '|R| × |S| rows'],
        ['Theta / Inner Join', 'R ⋈_{R.id = S.id} S', 'R INNER JOIN S ON R.id = S.id', 'σ_{cond}(R × S)'],
        ['Division', 'R ÷ S', 'NOT EXISTS (... EXCEPT ...)', 'Finds A linked to ALL B in S'],
      ],
    },
    codeTitle: 'Integrity Constraints & Relational Division ("Students Enrolled in ALL Courses")',
    codeLanguage: 'sql',
    code: `-- Division pattern in SQL: Find students enrolled in EVERY course
SELECT s.student_id, s.full_name
FROM students s
WHERE NOT EXISTS (
    SELECT c.course_id
    FROM courses c
    WHERE NOT EXISTS (
        SELECT 1
        FROM enrollments e
        WHERE e.student_id = s.student_id
          AND e.course_id = c.course_id
    )
);`,
    interviewNotes: [
      'Every Relation has at least one Super Key (the set of all attributes, since rows in a mathematical relation are distinct).',
      'Relational Algebra operates on Sets (no duplicates), whereas SQL operates on Multisets/Bags (keeps duplicates unless DISTINCT is used).',
    ],
    pitfalls: [
      'Confusing Super Key with Candidate Key: adding extra columns to a Candidate Key keeps it a Super Key, NOT a Candidate Key.',
    ],
  },
  {
    id: 'sql-mastery',
    number: '04',
    title: 'SQL Mastery: DDL, DML, Joins, CTEs & Window Functions',
    subtitle: 'Query Execution Order, All Join Types, GROUP BY/HAVING & Analytic Window Functions',
    badge: 'SQL Core',
    visualKind: 'sql-joins',
    overview:
      'SQL (Structured Query Language) is split into DDL (CREATE, ALTER, DROP, TRUNCATE), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE), and TCL (COMMIT, ROLLBACK, SAVEPOINT). Understanding SQL’s logical execution order is essential for writing bug-free queries.',
    keyConcepts: [
      {
        title: 'Logical SQL Execution Order',
        detail:
          '1. FROM / JOIN → 2. WHERE (row filter) → 3. GROUP BY → 4. HAVING (group filter) → 5. SELECT (expressions & window functions) → 6. DISTINCT → 7. ORDER BY → 8. LIMIT / OFFSET.',
      },
      {
        title: 'WHERE vs HAVING & DELETE vs TRUNCATE vs DROP',
        detail:
          'WHERE filters individual rows BEFORE grouping (cannot use aggregates); HAVING filters groups AFTER GROUP BY. DELETE is DML (logged per row, can rollback, fires triggers); TRUNCATE is DDL (deallocates pages fast, resets identity); DROP removes table schema.',
      },
      {
        title: 'Window Functions (OVER)',
        detail:
          'Compute aggregates across related rows WITHOUT collapsing rows like GROUP BY: ROW_NUMBER() (unique 1,2,3,4), RANK() (1,2,2,4), DENSE_RANK() (1,2,2,3), LAG()/LEAD(), and running totals SUM(sal) OVER (PARTITION BY dept ORDER BY id).',
      },
    ],
    codeTitle: 'Top-2 Highest Paid Employees Per Department Using CTE + DENSE_RANK',
    codeLanguage: 'sql',
    code: `WITH ranked_salaries AS (
    SELECT
        emp_id,
        full_name,
        department_id,
        salary,
        DENSE_RANK() OVER (
            PARTITION BY department_id
            ORDER BY salary DESC
        ) AS salary_rank
    FROM employees
)
SELECT emp_id, full_name, department_id, salary
FROM ranked_salaries
WHERE salary_rank <= 2;`,
    interviewNotes: [
      'You cannot reference a SELECT alias inside WHERE (because WHERE runs before SELECT!), but you CAN reference it in ORDER BY.',
      'In LEFT JOIN, putting a filter on the right table inside `WHERE` turns it into an INNER JOIN—put it inside the `ON` clause instead!',
    ],
    pitfalls: [
      'Using `NULL = NULL` in SQL (evaluates to UNKNOWN, not TRUE!). Always use `IS NULL` or `IS NOT NULL` (or `IS NOT DISTINCT FROM`).',
    ],
  },
  {
    id: 'normalization',
    number: '05',
    title: 'Normalization & Functional Dependencies (1NF to 5NF)',
    subtitle: 'Eliminating Anomalies via Armstrong’s Axioms, Attribute Closure, 1NF, 2NF, 3NF & BCNF',
    badge: 'Design Theory',
    visualKind: 'normalization',
    overview:
      'Unnormalized tables suffer from Insertion, Update, and Deletion Anomalies. Normalization decomposes tables using Functional Dependencies (X → Y: knowing X uniquely determines Y) so each fact is stored in exactly one place.',
    keyConcepts: [
      {
        title: '1NF (First Normal Form)',
        detail: 'Every attribute must hold atomic (indivisible) values—no repeating groups, arrays, or comma-separated lists.',
      },
      {
        title: '2NF (Second Normal Form)',
        detail: 'Must be in 1NF + NO Partial Dependency (no non-prime attribute depends on a proper subset of a composite Candidate Key).',
      },
      {
        title: '3NF (Third Normal Form)',
        detail: 'Must be in 2NF + NO Transitive Dependency (for every non-trivial X → Y, either X is a Super Key OR Y is a Prime attribute). Always achievable with Lossless Join AND Dependency Preservation.',
      },
      {
        title: 'BCNF (Boyce-Codd Normal Form)',
        detail: 'Stricter 3NF: for EVERY non-trivial functional dependency X → Y, X MUST be a Super Key. Lossless Join is always possible, though Dependency Preservation may be sacrificed.',
      },
      {
        title: '4NF & 5NF',
        detail: '4NF eliminates non-trivial Multi-Valued Dependencies (X ↠ Y). 5NF (PJNF) eliminates Join Dependencies so a table cannot be decomposed further without loss.',
      },
    ],
    comparisonTable: {
      headers: ['Normal Form', 'Eliminates', 'Formal Condition (for X → Y)'],
      rows: [
        ['1NF', 'Non-atomic / nested values', 'All domains are atomic'],
        ['2NF', 'Partial Dependencies', 'No non-prime attr depends on proper subset of any CK'],
        ['3NF', 'Transitive Dependencies', 'X is Super Key OR Y is Prime attribute'],
        ['BCNF', 'All non-key determinants', 'X MUST be a Super Key'],
        ['4NF', 'Multi-Valued Dependencies', 'X ↠ Y implies X is Super Key'],
      ],
    },
    codeTitle: 'Decomposing a 1NF/2NF Table into 3NF / BCNF (SQL)',
    codeLanguage: 'sql',
    code: `-- BAD (2NF Violation): (student_id, course_id) -> grade, AND student_id -> student_name
-- Partial dependency on student_id causes update & insertion anomalies.

-- GOOD (3NF / BCNF): Separate Student and Enrollment facts
CREATE TABLE students_3nf (
    student_id   INT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL
);

CREATE TABLE enrollments_3nf (
    student_id INT REFERENCES students_3nf(student_id),
    course_id  INT,
    grade      CHAR(2),
    PRIMARY KEY (student_id, course_id)
);`,
    interviewNotes: [
      'To find Candidate Keys from Functional Dependencies: compute Attribute Closure X⁺. Attributes never appearing on the RHS of any FD MUST be in every Candidate Key!',
      'Denormalization (intentionally duplicating data) is sometimes done in read-heavy systems or OLAP warehouses to avoid expensive multi-table JOINs.',
    ],
    pitfalls: [
      'Assuming a single-column Primary Key can violate 2NF—a table with a single-attribute PK is automatically in 2NF!',
    ],
  },
];
