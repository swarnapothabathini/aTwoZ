# Problem Audit (`PROBLEM_AUDIT.md`)

- **Total Verified Problems**: 26 across 5 separate collections (0 placeholder entries, 0 duplicate IDs).
  - **Collection A (Striver A2Z Sheet)**: 17 problems spanning Steps 1–18 (`src/content/striver/`).
  - **Collection B (Additional LeetCode)**: `lc-1` (`src/content/collections/leetcodeExtra.ts`).
  - **Collection C (Additional GeeksforGeeks)**: `gfg-1` (`src/content/collections/gfgExtra.ts`).
  - **Collection D (Company-Oriented Interview)**: `int-1`..`int-5`, `comp-1` (`src/content/interview/`, `src/content/collections/companyInterview.ts`).
  - **Collection E (Advanced Challenges)**: `adv-1` (`src/content/collections/advancedChallenges.ts`).
- Every problem has: Unique ID, verified source URL, statement, examples, constraints, Brute Force + Optimal (and Better where distinct), dry run table, complexity analysis with reasoning, edge cases, follow-ups, English + Telugu explanations, and interactive visualization (custom or trace-derived).
- **Pending Expansion**: Remaining sub-problems from the full 450+ Striver A2Z sheet can be added incrementally to `src/content/striver/` following the validated `Problem` schema.
