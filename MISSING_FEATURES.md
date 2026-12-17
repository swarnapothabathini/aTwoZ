# Missing & Incomplete Features (`MISSING_FEATURES.md`)

1. **4-Language Parity (27 problems)**: `steps1to4.ts` (8), `steps5to10.ts` (6), `steps11to18.ts` (8), and `interviewProblems.ts` (5) currently lack `java`, `python`, and `javascript` in `codeByLang`.
2. **Problem Bookmarks**: No separate `bookmarks: string[]` state in `AppContext` or bookmark toggle/filter in `ProblemPage`, `PracticePage`, and `ProgressPage`.
3. **Reading Progress Indicator**: `ProblemPage` right sidebar shows Topic Progress and TOC, but lacks a scroll-based Reading Progress bar.
4. **Custom Inputs in `/visualizer`**: Users cannot enter custom arrays or search targets in the independent DSA visualizers.
5. **Expanded Problem Database**: Collections B (`leetcode-extra`) and C (`gfg-extra`) have only 1 problem each, and Striver A2Z needs more core problems across its 18 steps.
6. **Automated Multi-Language & Telugu Checks**: `scripts/validate-content.mjs` does not yet report exact per-language or per-Telugu coverage or test-compile solutions.
