export type PatternCategory = 'arrays-strings' | 'linkedlist-stack' | 'trees-graphs' | 'dp-greedy-bits';

export interface DsaPatternItem {
  id: string;
  number: string;
  category: PatternCategory;
  title: string;
  topics: string;
  timeComplexity: string;
  spaceComplexity: string;
  triggerSignals: string[];
  intuition: string;
  templateTitle: string;
  templateCode: string;
  classicProblems: string[];
}

export const PATTERN_CATEGORIES: Array<{ id: 'all' | PatternCategory; label: string }> = [
  { id: 'all', label: 'All Patterns (16)' },
  { id: 'arrays-strings', label: 'Arrays, Search & Intervals' },
  { id: 'linkedlist-stack', label: 'Linked List, Stack & Heaps' },
  { id: 'trees-graphs', label: 'Trees & Graphs' },
  { id: 'dp-greedy-bits', label: 'Backtracking, DP, Trie & Bits' },
];

export const DSA_PATTERNS_FULL: DsaPatternItem[] = [
  {
    id: 'pat-two-pointers',
    number: '01',
    category: 'arrays-strings',
    title: 'Two Pointers',
    topics: 'Sorted Arrays, Strings, Partitioning',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    triggerSignals: [
      'Sorted array asking for a pair/triplet with target sum',
      'In-place array deduplication or partitioning (e.g., Dutch National Flag)',
      'Palindrome verification from both ends',
    ],
    intuition:
      'Maintain two indices (`l = 0, r = n - 1` or `slow, fast`) that move monotonically toward each other or in the same direction, eliminating the need for a nested O(N²) loop.',
    templateTitle: 'Opposite-End Two Pointers (C++17)',
    templateCode: `int l = 0, r = (int)arr.size() - 1;
while (l < r) {
    int sum = arr[l] + arr[r];
    if (sum == target) return {l, r};
    if (sum < target) l++;
    else r--;
}`,
    classicProblems: ['Two Sum II (Sorted)', '3Sum', 'Container With Most Water', 'Sort Colors (0, 1, 2)'],
  },
  {
    id: 'pat-sliding-window',
    number: '02',
    category: 'arrays-strings',
    title: 'Sliding Window (Fixed & Variable)',
    topics: 'Subarrays, Substrings',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(K) or O(1)',
    triggerSignals: [
      'Contiguous subarray or substring',
      'Longest / shortest / count with condition like "at most K distinct" or "sum ≥ target"',
      'Fixed window size K',
    ],
    intuition:
      'Expand `right` to include elements until the window violates the constraint; shrink `left` until valid again. Note: "Exact K" = `atMost(K) - atMost(K - 1)`.',
    templateTitle: 'Variable-Size Sliding Window (C++17)',
    templateCode: `int left = 0, best = 0, state = 0;
for (int right = 0; right < (int)nums.size(); right++) {
    state += nums[right]; // Expand window
    while (state > k) {   // Shrink while invalid
        state -= nums[left++];
    }
    best = max(best, right - left + 1);
}`,
    classicProblems: ['Longest Substring Without Repeating Characters', 'Minimum Window Substring', 'Max Consecutive Ones III', 'Fruit Into Baskets'],
  },
  {
    id: 'pat-prefix-sum',
    number: '03',
    category: 'arrays-strings',
    title: 'Prefix Sum + HashMap & Difference Array',
    topics: 'Subarray Sums, Range Updates',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    triggerSignals: [
      'Count or longest subarray with sum == K (especially with negative numbers!)',
      'Multiple static range sum queries [L, R]',
      'Multiple range increment updates [L, R] += val',
    ],
    intuition:
      'If `prefix[j] - prefix[i] == K`, then subarray `(i, j]` sums to `K`. Store `freq[prefix]` in a HashMap (initialize `freq[0] = 1`!). For range updates, do `diff[L] += v; diff[R+1] -= v` and take prefix sum.',
    templateTitle: 'Subarray Sum Equals K (C++17)',
    templateCode: `unordered_map<long long, int> mp;
mp[0] = 1;
long long pref = 0;
int count = 0;
for (int x : nums) {
    pref += x;
    if (mp.count(pref - k)) count += mp[pref - k];
    mp[pref]++;
}`,
    classicProblems: ['Subarray Sum Equals K', 'Contiguous Array (Equal 0s & 1s)', 'Range Sum Query 2D', 'Corporate Flight Bookings (Diff Array)'],
  },
  {
    id: 'pat-binary-search-ans',
    number: '04',
    category: 'arrays-strings',
    title: 'Binary Search on Answers',
    topics: 'Monotonic Optimization',
    timeComplexity: 'O(N log R)',
    spaceComplexity: 'O(1)',
    triggerSignals: [
      '"Minimize the maximum ..." or "Maximize the minimum ..."',
      'Feasibility function `can(mid)` is monotonic (False, False, ..., True, True)',
    ],
    intuition:
      'Instead of searching an array, binary search over the possible answer range `[lo, hi]`. Check feasibility of `mid` in O(N) using a greedy helper `can(mid)`.',
    templateTitle: 'Binary Search on Answer Template (C++17)',
    templateCode: `long long lo = minPossible, hi = maxPossible, ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (canAchieve(mid)) {
        ans = mid;
        hi = mid - 1; // Try smaller (for minimize)
    } else {
        lo = mid + 1;
    }
}`,
    classicProblems: ['Koko Eating Bananas', 'Allocate Minimum Pages', 'Aggressive Cows', 'Capacity To Ship Packages Within D Days'],
  },
  {
    id: 'pat-merge-intervals',
    number: '05',
    category: 'arrays-strings',
    title: 'Merge Intervals & Sweep Line',
    topics: 'Intervals, Calendars, Scheduling',
    timeComplexity: 'O(N log N)',
    spaceComplexity: 'O(N)',
    triggerSignals: [
      'Overlapping time intervals `[start, end]`',
      'Minimum meeting rooms needed at once',
      'Merge or insert intervals',
    ],
    intuition:
      'Sort intervals by `start` ascending. Two intervals `[a, b]` and `[c, d]` (with `a ≤ c`) overlap iff `c ≤ b`; merge them into `[a, max(b, d)]`.',
    templateTitle: 'Merge Overlapping Intervals (C++17)',
    templateCode: `sort(intervals.begin(), intervals.end());
vector<vector<int>> merged;
for (const auto& iv : intervals) {
    if (merged.empty() || merged.back()[1] < iv[0]) {
        merged.push_back(iv);
    } else {
        merged.back()[1] = max(merged.back()[1], iv[1]);
    }
}`,
    classicProblems: ['Merge Intervals', 'Insert Interval', 'Meeting Rooms II', 'Non-overlapping Intervals'],
  },
  {
    id: 'pat-cyclic-sort',
    number: '06',
    category: 'arrays-strings',
    title: 'Cyclic Sort',
    topics: 'Arrays with values in [1..N] or [0..N]',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    triggerSignals: [
      'Array of size N containing numbers in range `[1, N]` or `[0, N]`',
      'Find missing number, duplicate number, or first missing positive in O(1) space',
    ],
    intuition:
      'Place each number `x` at its home index `x - 1` by swapping `nums[i]` with `nums[nums[i] - 1]` while `nums[i]` is in range and not already at its home.',
    templateTitle: 'Cyclic Sort (1..N) in C++17',
    templateCode: `int i = 0, n = (int)nums.size();
while (i < n) {
    int correct = nums[i] - 1;
    if (nums[i] >= 1 && nums[i] <= n && nums[i] != nums[correct]) {
        swap(nums[i], nums[correct]);
    } else {
        i++;
    }
}`,
    classicProblems: ['Missing Number', 'Find All Duplicates in an Array', 'First Missing Positive'],
  },
  {
    id: 'pat-fast-slow',
    number: '07',
    category: 'linkedlist-stack',
    title: 'Fast & Slow Pointers (Floyd’s Tortoise & Hare)',
    topics: 'Linked Lists, Cycles, Arrays',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    triggerSignals: [
      'Detect cycle or find cycle start node in Linked List',
      'Find middle of Linked List in 1 pass',
      'Happy Number / Find Duplicate Number in O(1) space',
    ],
    intuition:
      'Slow moves 1 step, Fast moves 2 steps. If a cycle exists, they are guaranteed to meet inside the cycle. To find the cycle entry, reset `slow = head` and move both 1 step at a time.',
    templateTitle: 'Floyd’s Cycle Entry Detection (C++17)',
    templateCode: `ListNode *slow = head, *fast = head;
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) {
        slow = head;
        while (slow != fast) { slow = slow->next; fast = fast->next; }
        return slow; // Cycle start!
    }
}
return nullptr;`,
    classicProblems: ['Linked List Cycle II', 'Middle of the Linked List', 'Happy Number', 'Find the Duplicate Number'],
  },
  {
    id: 'pat-ll-reversal',
    number: '08',
    category: 'linkedlist-stack',
    title: 'In-Place Linked List Reversal',
    topics: 'Linked Lists',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    triggerSignals: [
      'Reverse entire list, sublist [left, right], or in K-groups',
      'Reorder list / Check Palindrome Linked List in O(1) space',
    ],
    intuition:
      'Use `prev = nullptr, cur = head, nxt` to flip `cur->next = prev` node-by-node. Use a `dummy` node before `head` whenever `head` itself might change.',
    templateTitle: 'Iterative List Reversal (C++17)',
    templateCode: `ListNode *prev = nullptr, *cur = head;
while (cur) {
    ListNode* nxt = cur->next;
    cur->next = prev;
    prev = cur;
    cur = nxt;
}
return prev;`,
    classicProblems: ['Reverse Linked List II', 'Reverse Nodes in k-Group', 'Reorder List', 'Palindrome Linked List'],
  },
  {
    id: 'pat-monotonic-stack',
    number: '09',
    category: 'linkedlist-stack',
    title: 'Monotonic Stack & Deque',
    topics: 'Next Greater/Smaller, Histogram, Sliding Max',
    timeComplexity: 'O(N) amortized',
    spaceComplexity: 'O(N)',
    triggerSignals: [
      'Next Greater / Next Smaller Element to the right or left',
      'Largest Rectangle in Histogram / Trapping Rain Water',
      'Sliding Window Maximum / Minimum',
    ],
    intuition:
      'Store indices in a stack that stays strictly increasing or decreasing; popping elements when the order breaks immediately resolves their Next Greater/Smaller boundary.',
    templateTitle: 'Next Greater Element (C++17)',
    templateCode: `vector<int> nge(n, -1);
stack<int> st;
for (int i = 0; i < n; i++) {
    while (!st.empty() && nums[st.top()] < nums[i]) {
        nge[st.top()] = nums[i];
        st.pop();
    }
    st.push(i);
}`,
    classicProblems: ['Daily Temperatures', 'Largest Rectangle in Histogram', 'Sliding Window Maximum', 'Sum of Subarray Minimums'],
  },
  {
    id: 'pat-top-k-two-heaps',
    number: '10',
    category: 'linkedlist-stack',
    title: 'Top-K Elements & Two Heaps',
    topics: 'Priority Queue, Streams, Medians',
    timeComplexity: 'O(N log K)',
    spaceComplexity: 'O(K) or O(N)',
    triggerSignals: [
      'Kth largest / smallest or Top-K frequent elements',
      'Median from a running data stream (Max-Heap for left half + Min-Heap for right half)',
    ],
    intuition:
      'For Kth Largest, maintain a Min-Heap of size K (smallest of top-K sits at root). For Stream Median, balance a Max-Heap (lower half) and Min-Heap (upper half) so sizes differ by at most 1.',
    templateTitle: 'Min-Heap of Size K for Kth Largest (C++17)',
    templateCode: `priority_queue<int, vector<int>, greater<int>> minH;
for (int x : nums) {
    minH.push(x);
    if ((int)minH.size() > k) minH.pop();
}
return minH.top();`,
    classicProblems: ['Kth Largest Element in an Array', 'Top K Frequent Elements', 'Find Median from Data Stream', 'Task Scheduler'],
  },
  {
    id: 'pat-k-way-merge',
    number: '11',
    category: 'linkedlist-stack',
    title: 'K-Way Merge',
    topics: 'Sorted Lists, Matrices, Heaps',
    timeComplexity: 'O(N log K)',
    spaceComplexity: 'O(K)',
    triggerSignals: [
      'Merge K sorted linked lists or arrays',
      'Kth smallest element in a row/col-sorted matrix',
      'Smallest range covering elements from K lists',
    ],
    intuition:
      'Push the first element of each of the K sorted lists into a Min-Heap. Pop the minimum, append to output, and push the next element from that same list.',
    templateTitle: 'K-Way Merge Min-Heap (C++17)',
    templateCode: `// Push {val, listIdx, elemIdx} into Min-Heap
priority_queue<tuple<int,int,int>, vector<tuple<int,int,int>>, greater<>> pq;
for (int i = 0; i < k; i++)
    if (!lists[i].empty()) pq.push({lists[i][0], i, 0});
while (!pq.empty()) {
    auto [val, li, ei] = pq.top(); pq.pop();
    res.push_back(val);
    if (ei + 1 < (int)lists[li].size())
        pq.push({lists[li][ei + 1], li, ei + 1});
}`,
    classicProblems: ['Merge k Sorted Lists', 'Kth Smallest Element in a Sorted Matrix', 'Smallest Range Covering Elements from K Lists'],
  },
  {
    id: 'pat-tree-bfs-dfs',
    number: '12',
    category: 'trees-graphs',
    title: 'Tree BFS & Bottom-Up DFS',
    topics: 'Binary Trees, BST',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(H) or O(W)',
    triggerSignals: [
      'Level-order, Zigzag, Right Side View (BFS Queue)',
      'Height, Diameter, Balanced Check, Max Path Sum, LCA (Bottom-Up DFS)',
    ],
    intuition:
      'BFS uses `sz = q.size()` to process one level at a time. Bottom-up DFS returns subtree info (height, sum, found-node) to the parent while updating a global answer.',
    templateTitle: 'Level-Order BFS Template (C++17)',
    templateCode: `queue<TreeNode*> q;
if (root) q.push(root);
while (!q.empty()) {
    int sz = (int)q.size();
    vector<int> level;
    while (sz--) {
        TreeNode* cur = q.front(); q.pop();
        level.push_back(cur->val);
        if (cur->left) q.push(cur->left);
        if (cur->right) q.push(cur->right);
    }
    ans.push_back(level);
}`,
    classicProblems: ['Binary Tree Level Order Traversal', 'Diameter of Binary Tree', 'Lowest Common Ancestor', 'Binary Tree Maximum Path Sum'],
  },
  {
    id: 'pat-graphs-topo-dsu',
    number: '13',
    category: 'trees-graphs',
    title: 'Graph BFS/DFS, Topological Sort & DSU',
    topics: 'Graphs, Grids, Dependencies',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    triggerSignals: [
      'Grid islands / Multi-source shortest hops (BFS/DFS)',
      'Course prerequisites / build order (Kahn’s Topo Sort)',
      'Dynamic connectivity / Redundant edge (DSU)',
    ],
    intuition:
      'Mark `vis` on push in BFS. For dependencies on a DAG, track `indegree` and process `indegree == 0` nodes. For undirected merging, use DSU with Path Compression.',
    templateTitle: 'Kahn’s Topological Sort (C++17)',
    templateCode: `queue<int> q;
for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
while (!q.empty()) {
    int u = q.front(); q.pop();
    topo.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
}`,
    classicProblems: ['Number of Islands', 'Course Schedule I & II', 'Network Delay Time (Dijkstra)', 'Accounts Merge (DSU)'],
  },
  {
    id: 'pat-backtracking',
    number: '14',
    category: 'dp-greedy-bits',
    title: 'Backtracking (Subsets, Permutations & Grids)',
    topics: 'Recursion, Combinatorics',
    timeComplexity: 'O(2^N) or O(N!)',
    spaceComplexity: 'O(N) recursion depth',
    triggerSignals: [
      'Constraints N ≤ 15–20 asking for ALL subsets, combinations, or permutations',
      'N-Queens, Sudoku, Word Search on a grid',
    ],
    intuition:
      'Choose → Recurse → Undo (pop_back / unmark visited). Sort input and skip `if (i > idx && nums[i] == nums[i-1]) continue;` to deduplicate combinations.',
    templateTitle: 'Subsets / Combination Backtracking (C++17)',
    templateCode: `void backtrack(int idx, vector<int>& nums, vector<int>& cur, vector<vector<int>>& ans) {
    ans.push_back(cur);
    for (int i = idx; i < (int)nums.size(); i++) {
        if (i > idx && nums[i] == nums[i - 1]) continue; // Skip duplicates
        cur.push_back(nums[i]);
        backtrack(i + 1, nums, cur, ans);
        cur.pop_back(); // Undo choice
    }
}`,
    classicProblems: ['Subsets II', 'Combination Sum', 'Permutations', 'N-Queens'],
  },
  {
    id: 'pat-dp',
    number: '15',
    category: 'dp-greedy-bits',
    title: 'Dynamic Programming (1D, Grid, Knapsack & LCS)',
    topics: 'Optimization, Counting Ways',
    timeComplexity: 'O(States × Transitions)',
    spaceComplexity: 'O(States) → O(1)/O(N) optimized',
    triggerSignals: [
      'Count total ways, or find min/max cost with overlapping choices',
      '0/1 Knapsack (Pick / Not-Pick), Unbounded Knapsack, String Edit Distance / LCS',
    ],
    intuition:
      'Define `dp[state]` clearly in plain English, write the recurrence relation, set base cases, and convert top-down memoization to bottom-up tabulation (rolling array for space optimization).',
    templateTitle: '0/1 Knapsack Space-Optimized (C++17)',
    templateCode: `vector<int> dp(W + 1, 0);
for (int i = 0; i < n; i++) {
    for (int w = W; w >= wt[i]; w--) { // Reverse loop for 0/1!
        dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
    }
}`,
    classicProblems: ['House Robber', 'Coin Change', 'Longest Common Subsequence', 'Longest Increasing Subsequence (O(N log N))'],
  },
  {
    id: 'pat-trie-bits',
    number: '16',
    category: 'dp-greedy-bits',
    title: 'Trie (Prefix Tree) & Bit Manipulation',
    topics: 'Strings, XOR, Bitmasks',
    timeComplexity: 'O(L) Trie | O(1) Bit ops',
    spaceComplexity: 'O(Total Chars) | O(1)',
    triggerSignals: [
      'Prefix matching, autocomplete, Word Search II',
      'Single unique number (`a ^ a = 0`), Maximum XOR pair (Bitwise Trie)',
      'Subset enumeration when N ≤ 20 via bitmask `0 .. (1 << N) - 1`',
    ],
    intuition:
      'XOR cancels pairs (`x ^ x = 0`). `n & (n - 1)` clears the lowest set bit. `n & -n` isolates the lowest set bit.',
    templateTitle: 'Bitwise Subsets & Kernighan Popcount (C++17)',
    templateCode: `// Count set bits in O(set bits)
int countBits(int n) {
    int cnt = 0;
    while (n) { n &= (n - 1); cnt++; }
    return cnt;
}`,
    classicProblems: ['Implement Trie', 'Single Number I & III', 'Maximum XOR of Two Numbers', 'Counting Bits'],
  },
];
