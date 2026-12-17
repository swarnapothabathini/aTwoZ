import type { Topic } from '../types/dsa';

export const TOPICS: Topic[] = [
  {
    id: 'basics',
    stepNumber: 1,
    title: {
      en: 'Learn the Basics',
      te: 'ప్రాథమిక అంశాలు నేర్చుకోండి (Basics)',
    },
    shortDesc: {
      en: 'C++ syntax, time & space complexity, basic math, recursion intro, and hashing.',
      te: 'C++ syntax, time & space complexity, basic math, recursion పరిచయం మరియు hashing.',
    },
    icon: 'Compass',
    estimatedHours: 8,
    prerequisites: [],
    keySubtopics: ['C++ I/O & Loops', 'Time & Space Complexity', 'Basic Maths', 'Recursion Intro', 'Basic Hashing', 'STL'],
  },
  {
    id: 'sorting',
    stepNumber: 2,
    title: {
      en: 'Important Sorting Techniques',
      te: 'ముఖ్యమైన Sorting పద్ధతులు',
    },
    shortDesc: {
      en: 'Selection, Bubble, Insertion, Merge Sort, and Quick Sort from scratch.',
      te: 'Selection, Bubble, Insertion, Merge Sort మరియు Quick Sort పూర్తి వివరణ.',
    },
    icon: 'ArrowUpDown',
    estimatedHours: 6,
    prerequisites: ['basics'],
    keySubtopics: ['Selection Sort', 'Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Quick Sort'],
  },
  {
    id: 'arrays',
    stepNumber: 3,
    title: {
      en: 'Solve Problems on Arrays',
      te: 'Arrays పై Problems సాధించండి',
    },
    shortDesc: {
      en: 'Contiguous memory, two pointers, prefix sums, Kadane’s algorithm, and matrix problems.',
      te: 'Contiguous memory, two pointers, prefix sums, Kadane’s algorithm మరియు matrix సమస్యలు.',
    },
    icon: 'LayoutGrid',
    estimatedHours: 16,
    prerequisites: ['basics', 'sorting'],
    keySubtopics: ['Easy Array Ops', 'Two Pointers', 'Prefix Sum', 'Kadane’s Algorithm', '2D Matrices', 'Intervals'],
  },
  {
    id: 'binary-search',
    stepNumber: 4,
    title: {
      en: 'Binary Search',
      te: 'Binary Search (ద్విభాగ శోధన)',
    },
    shortDesc: {
      en: 'Search in O(log n) on 1D arrays, rotated arrays, search space answers, and 2D matrices.',
      te: '1D arrays, rotated arrays, search space సమాధానాలు మరియు 2D matrices లో O(log n) శోధన.',
    },
    icon: 'Search',
    estimatedHours: 12,
    prerequisites: ['arrays'],
    keySubtopics: ['Lower/Upper Bound', 'Rotated Sorted Array', 'BS on Answers', 'BS on 2D Matrix'],
  },
  {
    id: 'strings',
    stepNumber: 5,
    title: {
      en: 'Strings (Basic & Medium)',
      te: 'Strings (ప్రాథమిక & మధ్యస్థ)',
    },
    shortDesc: {
      en: 'Character arrays, std::string, palindromes, anagrams, and frequency counting.',
      te: 'Character arrays, std::string, palindromes, anagrams మరియు frequency లెక్కింపు.',
    },
    icon: 'Type',
    estimatedHours: 8,
    prerequisites: ['basics', 'arrays'],
    keySubtopics: ['String Manipulation', 'Anagrams', 'Palindromes', 'Atoi & Roman Numerals'],
  },
  {
    id: 'linked-list',
    stepNumber: 6,
    title: {
      en: 'Learn Linked List',
      te: 'Linked List నేర్చుకోండి',
    },
    shortDesc: {
      en: 'Pointers, singly & doubly linked lists, slow-fast pointers, reversal, and cycle detection.',
      te: 'Pointers, singly & doubly linked lists, slow-fast pointers, reversal మరియు cycle గుర్తింపు.',
    },
    icon: 'Link2',
    estimatedHours: 12,
    prerequisites: ['basics'],
    keySubtopics: ['Singly LL', 'Doubly LL', 'Tortoise & Hare', 'Reversal', 'Merge & Clone LL'],
  },
  {
    id: 'recursion',
    stepNumber: 7,
    title: {
      en: 'Recursion & Backtracking',
      te: 'Recursion మరియు Backtracking',
    },
    shortDesc: {
      en: 'Call stack, subsequences, combinations, permutations, N-Queens, and Sudoku Solver.',
      te: 'Call stack, subsequences, combinations, permutations, N-Queens మరియు Sudoku Solver.',
    },
    icon: 'GitFork',
    estimatedHours: 14,
    prerequisites: ['basics', 'arrays'],
    keySubtopics: ['Pick / Not Pick', 'Subsequences', 'Combinations', 'N-Queens', 'Backtracking'],
  },
  {
    id: 'bit-manipulation',
    stepNumber: 8,
    title: {
      en: 'Bit Manipulation',
      te: 'Bit Manipulation (బిట్ ఆపరేషన్స్)',
    },
    shortDesc: {
      en: 'Binary representation, bitmasks, XOR tricks, power set, and bit-level optimizations.',
      te: 'Binary రూపం, bitmasks, XOR చిట్కాలు, power set మరియు bit-level వేగవంతమైన పద్ధతులు.',
    },
    icon: 'Binary',
    estimatedHours: 6,
    prerequisites: ['basics'],
    keySubtopics: ['Bitwise Operators', 'Bitmasks', 'XOR Properties', 'Power Set'],
  },
  {
    id: 'stack-queues',
    stepNumber: 9,
    title: {
      en: 'Stack and Queues',
      te: 'Stack మరియు Queues',
    },
    shortDesc: {
      en: 'LIFO & FIFO, monotonic stack/queue, next greater element, LRU Cache, and sliding window max.',
      te: 'LIFO & FIFO, monotonic stack/queue, next greater element మరియు LRU Cache.',
    },
    icon: 'Layers',
    estimatedHours: 12,
    prerequisites: ['arrays', 'linked-list'],
    keySubtopics: ['Stack & Queue Impl', 'Infix/Postfix', 'Monotonic Stack', 'LRU / LFU Cache'],
  },
  {
    id: 'sliding-window',
    stepNumber: 10,
    title: {
      en: 'Sliding Window & Two Pointer',
      te: 'Sliding Window & Two Pointer',
    },
    shortDesc: {
      en: 'Fixed and variable windows, longest substring without repeats, and subarray counting.',
      te: 'Fixed మరియు variable windows, longest substring మరియు subarray లెక్కింపు.',
    },
    icon: 'SlidersHorizontal',
    estimatedHours: 8,
    prerequisites: ['arrays', 'strings'],
    keySubtopics: ['Fixed Window', 'Variable Window', 'At Most K Pattern', 'Two Pointers'],
  },
  {
    id: 'heaps',
    stepNumber: 11,
    title: {
      en: 'Heaps (Priority Queue)',
      te: 'Heaps (Priority Queue)',
    },
    shortDesc: {
      en: 'Binary heap internals, heapify, Kth largest/smallest, merge K lists, and median stream.',
      te: 'Binary heap నిర్మాణం, heapify, Kth largest/smallest, మరియు median stream.',
    },
    icon: 'Pyramid',
    estimatedHours: 8,
    prerequisites: ['arrays', 'sorting'],
    keySubtopics: ['Min/Max Heap', 'Heapify', 'Top-K Pattern', 'Two Heaps'],
  },
  {
    id: 'greedy',
    stepNumber: 12,
    title: {
      en: 'Greedy Algorithms',
      te: 'Greedy Algorithms',
    },
    shortDesc: {
      en: 'Locally optimal choices, interval scheduling, Jump Game, and Fractional Knapsack.',
      te: 'ప్రతి దశలో ఉత్తమ ఎంపిక, interval scheduling, Jump Game మరియు Fractional Knapsack.',
    },
    icon: 'Zap',
    estimatedHours: 8,
    prerequisites: ['sorting', 'arrays'],
    keySubtopics: ['Activity Selection', 'Fractional Knapsack', 'Jump Game', 'Intervals'],
  },
  {
    id: 'binary-trees',
    stepNumber: 13,
    title: {
      en: 'Binary Trees',
      te: 'Binary Trees',
    },
    shortDesc: {
      en: 'Tree traversals (DFS/BFS), height, diameter, LCA, views, and Morris traversal.',
      te: 'Tree traversals (DFS/BFS), height, diameter, LCA, views మరియు Morris traversal.',
    },
    icon: 'Network',
    estimatedHours: 14,
    prerequisites: ['recursion', 'stack-queues'],
    keySubtopics: ['Pre/In/Post/Level Order', 'Height & Diameter', 'LCA', 'Tree Views', 'Morris Traversal'],
  },
  {
    id: 'bst',
    stepNumber: 14,
    title: {
      en: 'Binary Search Trees',
      te: 'Binary Search Trees (BST)',
    },
    shortDesc: {
      en: 'BST property, search/insert/delete, validation, Kth smallest, and BST iterator.',
      te: 'BST నియమం, search/insert/delete, validation, Kth smallest మరియు BST iterator.',
    },
    icon: 'GitBranch',
    estimatedHours: 8,
    prerequisites: ['binary-trees', 'binary-search'],
    keySubtopics: ['Search/Insert/Delete', 'Validate BST', 'Floor & Ceil', 'LCA in BST'],
  },
  {
    id: 'graphs',
    stepNumber: 15,
    title: {
      en: 'Graphs',
      te: 'Graphs (గ్రాఫ్‌లు)',
    },
    shortDesc: {
      en: 'Adjacency list/matrix, BFS, DFS, Topo sort, Dijkstra, Bellman-Ford, MST, and DSU.',
      te: 'Adjacency list/matrix, BFS, DFS, Topo sort, Dijkstra, MST మరియు Disjoint Set Union.',
    },
    icon: 'Share2',
    estimatedHours: 20,
    prerequisites: ['recursion', 'stack-queues', 'heaps'],
    keySubtopics: ['BFS & DFS', 'Cycle Detection', 'Topological Sort', 'Shortest Paths', 'MST & DSU'],
  },
  {
    id: 'dp',
    stepNumber: 16,
    title: {
      en: 'Dynamic Programming',
      te: 'Dynamic Programming (DP)',
    },
    shortDesc: {
      en: 'Memoization, tabulation, space optimization, 1D/2D grids, Knapsack, LCS, LIS, and MCM.',
      te: 'Memoization, tabulation, space optimization, 1D/2D grids, Knapsack, LCS మరియు LIS.',
    },
    icon: 'Grid3x3',
    estimatedHours: 24,
    prerequisites: ['recursion', 'arrays'],
    keySubtopics: ['1D DP', 'Grid DP', 'Subsequence & Knapsack', 'String DP', 'Stock DP', 'LIS & Partition DP'],
  },
  {
    id: 'tries',
    stepNumber: 17,
    title: {
      en: 'Tries (Prefix Trees)',
      te: 'Tries (Prefix Trees)',
    },
    shortDesc: {
      en: 'Prefix trees for fast dictionary lookup, autocomplete, distinct substrings, and Bit Tries.',
      te: 'వేగవంతమైన dictionary lookup, autocomplete మరియు Bit Tries కోసం prefix trees.',
    },
    icon: 'FolderTree',
    estimatedHours: 6,
    prerequisites: ['strings', 'bit-manipulation'],
    keySubtopics: ['Trie Insert/Search', 'Prefix Counting', 'Bit Trie (Max XOR)'],
  },
  {
    id: 'advanced-strings',
    stepNumber: 18,
    title: {
      en: 'Strings — Advanced Algorithms',
      te: 'Strings — అధునాతన అల్గోరిథమ్స్',
    },
    shortDesc: {
      en: 'Linear-time pattern matching using KMP (LPS table), Z-Algorithm, and Rabin-Karp.',
      te: 'KMP (LPS table), Z-Algorithm మరియు Rabin-Karp ఉపయోగించి O(n+m) pattern matching.',
    },
    icon: 'FileCode2',
    estimatedHours: 6,
    prerequisites: ['strings'],
    keySubtopics: ['KMP & LPS Array', 'Z-Algorithm', 'Rabin-Karp Rolling Hash'],
  },
];

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}
