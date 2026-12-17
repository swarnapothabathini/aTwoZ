# Visualizer Audit (`VISUALIZER_AUDIT.md`)

## A. Independent DSA Visualizers (25 Modules in `/visualizer`)
- Array Operations, Linear Search, Binary Search
- Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort
- Singly Linked List, Doubly Linked List, Circular Linked List
- Stack (LIFO), Queue (FIFO)
- Tree Traversals, BST Search, AVL Tree Rotations, Segment Tree, Trie (Prefix Tree)
- Graph BFS, Graph DFS, Shortest Path (Dijkstra)
- Recursion Call Stack, Backtracking (N-Queens), DP Table (Tabulation), Greedy Activity Selection

## B. Problem Solution Visualizer (Inside `/problem/:problemId`)
- Attached to every problem page with Play, Pause, Prev/Next Step, Reset, Speed, Variable Watch, Array/Pointer highlights, and line-by-line explanation.

## C. My Code Visualizer Studio (`/code-visualizer`)
- Safe, bounded instrumented parser/tracer (`src/utils/codeTracer.ts`, max 400 steps, zero unsafe `eval()`).
- Supports C++, Python, and JavaScript subsets (variables, 1D arrays/vectors, `for`/`while`, `if/else`, `swap`, `cout`/`print`/`console.log`) with clear error reporting on unsupported syntax.
