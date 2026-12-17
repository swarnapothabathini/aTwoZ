import type { Problem } from '../../types/dsa';

export const STRIVER_STEPS_11_TO_18: Problem[] = [
  {
    id: 'a2z-11-1',
    order: 1,
    title: 'Kth Largest Element in an Array',
    topicId: 'heaps',
    subtopic: 'Medium Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    tags: ['Heaps', 'Priority Queue', 'Quickselect'],
    prerequisites: ['heaps', 'sorting'],
    statement: {
      summary: {
        en: 'Given an integer array nums and an integer k, return the k-th largest element in the array (in sorted order, not k-th distinct).',
        te: 'పూర్ణాంకాల array nums మరియు k ఇచ్చినప్పుడు, array లోని k-వ అతి పెద్ద సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'Array nums and integer k (1 <= k <= n).', te: 'Array nums మరియు k.' },
      find: { en: 'k-th largest element.', te: 'k-వ అతి పెద్ద సంఖ్య.' },
      inputFormat: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
      outputFormat: '5',
      constraints: ['1 <= k <= nums.length <= 10^5'],
      examples: [
        {
          input: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
          output: '5',
          explanation: { en: 'Sorted descending: [6, 5, 4, 3, 2, 1]. 2nd largest is 5.', te: 'అవరోహణ క్రమం [6, 5, 4, 3, 2, 1] లో 2వది 5.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Sort the array and pick index n - k.', te: 'Array ను sort చేసి `n - k` వద్ద ఉన్న విలువ తీసుకోండి.' },
        logic: { en: 'std::sort in ascending order, return nums[n - k].', te: 'Sort చేసి `nums[n - k]` return చేయండి.' },
        algorithm: ['sort(nums)', 'return nums[n - k]'],
        cppCode: `int findKthLargestBrute(vector<int>& nums, int k) {
    sort(nums.begin(), nums.end());
    return nums[nums.size() - k];
}`,
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Sorts entire array even when k is tiny.', te: 'k చిన్నదైనా మొత్తం array ని sort చేస్తుంది.' },
      },
      betterNote: {
        en: 'A Min-Heap of size k directly improves time to O(n log k) and space to O(k).',
        te: 'k size గల Min-Heap నేరుగా O(n log k) సమయాన్ని ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Keep a Min-Heap of size k. It acts as a VIP club of the k largest elements; the smallest inside (`top()`) is the k-th largest!', te: 'k size గల Min-Heap లో అతి పెద్ద k సంఖ్యలను ఉంచితే, అందులో చిన్నదైన `top()` ఏ k-వ అతి పెద్ద సంఖ్య అవుతుంది!' },
        logic: { en: 'Push each num; if heap size > k, pop the smallest.', te: 'ప్రతి సంఖ్యను push చేసి size > k అయితే pop చేయండి.' },
        algorithm: ['Create minHeap', 'For x in nums: push(x); if size > k: pop()', 'Return minHeap.top()'],
        cppCode: `int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minH;
    for (int x : nums) {
        minH.push(x);
        if ((int)minH.size() > k) minH.pop();
    }
    return minH.top();
}`,
        codeByLang: {
          cpp: `int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minH;
    for (int x : nums) {
        minH.push(x);
        if ((int)minH.size() > k) minH.pop();
    }
    return minH.top();
}`,
          java: `public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minH = new PriorityQueue<>();
    for (int x : nums) {
        minH.offer(x);
        if (minH.size() > k) minH.poll();
    }
    return minH.peek();
}`,
          python: `import heapq
def findKthLargest(nums: list[int], k: int) -> int:
    min_h = []
    for x in nums:
        heapq.heappush(min_h, x)
        if len(min_h) > k:
            heapq.heappop(min_h)
    return min_h[0]`,
          javascript: `function findKthLargest(nums, k) {
  // Min-heap or Quickselect; sorting shown for concise JS without built-in heap
  const sorted = [...nums].sort((a, b) => a - b);
  return sorted[sorted.length - k];
}`,
        },
        timeComplexity: 'O(n log k)',
        spaceComplexity: 'O(k)',
        correctnessProof: { en: 'Every popped element was strictly smaller than at least k remaining elements, so it can never be the k-th largest.', te: 'Pop అయిన ప్రతి సంఖ్య కనీసం k సంఖ్యల కంటే చిన్నది కాబట్టి అది సమాధానం కాదు.' },
      },
    },
    codeExplanation: [
      { line: 'priority_queue<int, vector<int>, greater<int>> minH;', explanation: { en: 'C++ syntax for a Min-Heap.', te: 'C++ లో Min-Heap syntax.' } },
    ],
    dryRun: {
      input: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
      headers: ['x', 'Min-Heap (sorted view)', 'Action'],
      rows: [
        ['3', '[3]', 'keep'],
        ['2', '[2, 3]', 'keep'],
        ['1', '[2, 3]', 'pop 1'],
        ['5', '[3, 5]', 'pop 2'],
        ['6', '[5, 6]', 'pop 3'],
        ['4', '[5, 6]', 'pop 4 → top=5'],
      ],
      summary: { en: 'Returns minH.top() = 5.', te: 'minH.top() = 5 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n log k)',
      timeReason: { en: 'n insertions/pops on a heap of size at most k.', te: 'గరిష్టంగా k size గల heap పై n operations.' },
      space: 'O(k)',
      spaceReason: { en: 'Heap never holds more than k+1 elements.', te: 'Heap లో k+1 కంటే ఎక్కువ elements ఉండవు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'k = 1 (max) or k = n (min).', te: 'k = 1 లేదా k = n.' }],
      commonMistakes: [{ en: 'Using Max-Heap instead of Min-Heap (takes O(n log n) space/time).', te: 'Min-Heap బదులు Max-Heap వాడటం.' }],
      observations: [{ en: 'Quickselect gives O(n) average time, O(n²) worst case.', te: 'Quickselect సగటున O(n) ఇస్తుంది.' }],
      relatedPatterns: ['Kth Smallest Element', 'Top K Frequent Elements', 'Merge K Sorted Lists'],
      followUps: [{ en: 'How to handle streaming data? Min-Heap works seamlessly for streams!', te: 'Streaming data కు Min-Heap ఉత్తమం.' }],
    },
    relatedProblemIds: ['a2z-2-1'],
  },

  {
    id: 'a2z-12-1',
    order: 1,
    title: 'Jump Game',
    topicId: 'greedy',
    subtopic: 'Medium/Hard',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/jump-game/',
    tags: ['Greedy', 'Arrays'],
    prerequisites: ['greedy', 'arrays'],
    statement: {
      summary: {
        en: 'Given an integer array nums where nums[i] is your maximum jump length at index i, determine if you can reach the last index starting from index 0.',
        te: 'nums[i] అనేది index i నుండి వేయగల గరిష్ట జంప్ పొడవు అయితే, index 0 నుండి చివరి index కు చేరుకోగలమో లేదో చెప్పండి.',
      },
      given: { en: 'Non-negative integer array nums.', te: 'Array nums.' },
      find: { en: 'true if last index is reachable, else false.', te: 'చివరి index కు చేరుకోగలిగితే true, లేకపోతే false.' },
      inputFormat: 'nums = [2, 3, 1, 1, 4]',
      outputFormat: 'true',
      constraints: ['1 <= nums.length <= 10^4'],
      examples: [
        {
          input: 'nums = [3, 2, 1, 0, 4]',
          output: 'false',
          explanation: { en: 'You always get stuck at index 3 where jump length is 0.', te: 'Index 3 వద్ద 0 ఉండటం వల్ల ముందుకు వెళ్ళలేము.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try every possible jump recursively from index 0.', te: 'Index 0 నుండి అన్ని సాధ్యమైన జంప్‌లను recursion తో ప్రయత్నించండి.' },
        logic: { en: 'Memoize reachable indices.', te: 'Memoization తో ప్రతి index నుండి చివరకు వెళ్ళగలమా అని చూడండి.' },
        algorithm: ['dp[n-1] = true', 'For each i, check if any j in [i+1..i+nums[i]] can reach end'],
        cppCode: `bool canJumpDP(vector<int>& nums) {
    int n = nums.size();
    vector<bool> dp(n, false);
    dp[n - 1] = true;
    for (int i = n - 2; i >= 0; i--) {
        int far = min(n - 1, i + nums[i]);
        for (int j = i + 1; j <= far; j++) {
            if (dp[j]) { dp[i] = true; break; }
        }
    }
    return dp[0];
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
        limitations: { en: 'Quadratic time and O(n) space.', te: 'O(n²) సమయం మరియు O(n) space తీసుకుంటుంది.' },
      },
      betterNote: {
        en: 'Tracking the furthest reachable index greedily achieves O(n) time and O(1) space.',
        te: 'గరిష్టంగా చేరగల index ను track చేయడం వల్ల O(n) time మరియు O(1) space వస్తాయి.',
      },
      optimal: {
        intuition: { en: 'Maintain `maxReach`, the farthest index reachable so far. If you ever stand at `i > maxReach`, you are stuck!', te: 'ఇప్పటివరకు చేరగల గరిష్ట దూరం `maxReach` ను ఉంచండి. `i > maxReach` అయితే అక్కడికి చేరలేము!' },
        logic: { en: 'For i = 0..n-1: if `i > maxReach` return false; update `maxReach = max(maxReach, i + nums[i])`.', te: '`i > maxReach` అయితే false; లేకపోతే `maxReach = max(maxReach, i + nums[i])`.' },
        algorithm: ['maxReach = 0', 'For i = 0..n-1: if i > maxReach return false; maxReach = max(maxReach, i + nums[i])', 'Return true'],
        cppCode: `bool canJump(vector<int>& nums) {
    int maxReach = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (i > maxReach) return false;
        maxReach = max(maxReach, i + nums[i]);
    }
    return true;
}`,
        codeByLang: {
          cpp: `bool canJump(vector<int>& nums) {
    int maxReach = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (i > maxReach) return false;
        maxReach = max(maxReach, i + nums[i]);
    }
    return true;
}`,
          java: `public boolean canJump(int[] nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;
        maxReach = Math.max(maxReach, i + nums[i]);
    }
    return true;
}`,
          python: `def canJump(nums: list[int]) -> bool:
    max_reach = 0
    for i, jump in enumerate(nums):
        if i > max_reach:
            return False
        max_reach = max(max_reach, i + jump)
    return True`,
          javascript: `function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Since all jumps from 0..i cover a contiguous prefix `[0, maxReach]`, every index <= maxReach is reachable.', te: '0 నుండి `maxReach` వరకు ప్రతి index కు చేరుకోగలము.' },
      },
    },
    codeExplanation: [
      { line: 'if (i > maxReach) return false;', explanation: { en: 'Detects an unreachable gap immediately.', te: 'ముందుకు వెళ్ళలేని అంతరాన్ని వెంటనే గుర్తిస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [3, 2, 1, 0, 4]',
      headers: ['i', 'nums[i]', 'i > maxReach?', 'maxReach'],
      rows: [
        ['0', '3', 'No', '3'],
        ['1', '2', 'No', '3'],
        ['2', '1', 'No', '3'],
        ['3', '0', 'No', '3'],
        ['4', '4', 'Yes (4 > 3)', 'return false'],
      ],
      summary: { en: 'Stops at index 4 and returns false.', te: 'Index 4 వద్ద ఆగి false return చేస్తుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass.', te: 'ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'One integer variable `maxReach`.', te: 'ఒకే variable `maxReach`.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element `[0]` → already at last index → returns true.', te: '`[0]` కు true రావాలి.' }],
      commonMistakes: [{ en: 'Stopping only on `nums[i] == 0` even when earlier indices can jump over the 0.', te: '0 కనిపించగానే ఆగిపోవడం (ముందు నుండి దానిని దాటవచ్చేమో చూడాలి).' }],
      observations: [{ en: 'Early exit if `maxReach >= n - 1`.', te: '`maxReach >= n - 1` రాగానే వెంటనే true return చేయవచ్చు.' }],
      relatedPatterns: ['Jump Game II (Min Jumps)', 'Gas Station'],
      followUps: [{ en: 'Find the minimum number of jumps to reach the end (Jump Game II).', te: 'కనిష్ట జంప్‌ల సంఖ్య కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-16-1'],
  },

  {
    id: 'a2z-13-1',
    order: 1,
    title: 'Diameter of Binary Tree',
    topicId: 'binary-trees',
    subtopic: 'Medium Problems',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/diameter-of-binary-tree/',
    tags: ['Binary Trees', 'DFS', 'Recursion'],
    prerequisites: ['binary-trees', 'recursion'],
    statement: {
      summary: {
        en: 'Given the root of a binary tree, return the length of its diameter (longest path in edges between any two nodes).',
        te: 'Binary tree యొక్క root ఇచ్చినప్పుడు, ఏవైనా రెండు nodes మధ్య గల అత్యంత పొడవైన మార్గం (edges సంఖ్య - diameter) కనుగొనండి.',
      },
      given: { en: 'Root of a binary tree.', te: 'Binary tree యొక్క root.' },
      find: { en: 'Maximum edge-length between any two nodes.', te: 'గరిష్ట edges పొడవు.' },
      inputFormat: 'root = [1, 2, 3, 4, 5]',
      outputFormat: '3',
      constraints: ['1 <= number of nodes <= 10^4'],
      examples: [
        {
          input: 'root = [1, 2, 3, 4, 5]',
          output: '3',
          explanation: { en: 'Path [4 → 2 → 1 → 3] or [5 → 2 → 1 → 3] has 3 edges.', te: '[4 → 2 → 1 → 3] మార్గంలో 3 edges ఉన్నాయి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'At every node, compute `height(left) + height(right)` separately.', te: 'ప్రతి node వద్ద `height(left) + height(right)` విడిగా లెక్కించండి.' },
        logic: { en: 'Call `height()` for every node in the tree.', te: 'ప్రతి node కు `height()` call చేయండి.' },
        algorithm: ['dia = max(dia, height(root->left) + height(root->right))', 'Recurse on left and right'],
        cppCode: `int height(TreeNode* node) {
    if (!node) return 0;
    return 1 + max(height(node->left), height(node->right));
}
int diameterBrute(TreeNode* root) {
    if (!root) return 0;
    int throughRoot = height(root->left) + height(root->right);
    return max({throughRoot, diameterBrute(root->left), diameterBrute(root->right)});
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(H)',
        limitations: { en: 'Recomputes heights repeatedly.', te: 'ఎత్తులను మళ్ళీ మళ్ళీ లెక్కిస్తుంది.' },
      },
      betterNote: {
        en: 'Computing height and updating diameter in the same DFS pass gives O(n).',
        te: 'ఒకే DFS pass లో ఎత్తు మరియు diameter రెండింటినీ లెక్కిస్తే O(n) వస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Every longest path has a highest turning-point node; compute `lh + rh` while returning `1 + max(lh, rh)`.', te: 'ప్రతి పొడవైన మార్గం ఏదో ఒక node వద్ద తిరుగుతుంది; ఎత్తును return చేస్తూనే `lh + rh` తో diameter ను update చేయండి.' },
        logic: { en: 'Pass `int& diameter` by reference into the height DFS.', te: '`diameter` ను reference ద్వారా పంపి ఒకే DFS లో అప్‌డేట్ చేయండి.' },
        algorithm: ['If !node return 0', 'lh = dfs(left), rh = dfs(right)', 'diameter = max(diameter, lh + rh)', 'return 1 + max(lh, rh)'],
        cppCode: `int dfsHeight(TreeNode* node, int& diameter) {
    if (!node) return 0;
    int lh = dfsHeight(node->left, diameter);
    int rh = dfsHeight(node->right, diameter);
    diameter = max(diameter, lh + rh);
    return 1 + max(lh, rh);
}

int diameterOfBinaryTree(TreeNode* root) {
    int diameter = 0;
    dfsHeight(root, diameter);
    return diameter;
}`,
        codeByLang: {
          cpp: `int dfsHeight(TreeNode* node, int& diameter) {
    if (!node) return 0;
    int lh = dfsHeight(node->left, diameter);
    int rh = dfsHeight(node->right, diameter);
    diameter = max(diameter, lh + rh);
    return 1 + max(lh, rh);
}

int diameterOfBinaryTree(TreeNode* root) {
    int diameter = 0;
    dfsHeight(root, diameter);
    return diameter;
}`,
          java: `private int diameter = 0;
public int diameterOfBinaryTree(TreeNode root) {
    dfsHeight(root);
    return diameter;
}
private int dfsHeight(TreeNode node) {
    if (node == null) return 0;
    int lh = dfsHeight(node.left), rh = dfsHeight(node.right);
    diameter = Math.max(diameter, lh + rh);
    return 1 + Math.max(lh, rh);
}`,
          python: `def diameterOfBinaryTree(root) -> int:
    diameter = 0
    def dfs(node) -> int:
        nonlocal diameter
        if not node:
            return 0
        lh, rh = dfs(node.left), dfs(node.right)
        diameter = max(diameter, lh + rh)
        return 1 + max(lh, rh)
    dfs(root)
    return diameter`,
          javascript: `function diameterOfBinaryTree(root) {
  let diameter = 0;
  function dfs(node) {
    if (!node) return 0;
    const lh = dfs(node.left), rh = dfs(node.right);
    diameter = Math.max(diameter, lh + rh);
    return 1 + Math.max(lh, rh);
  }
  dfs(root);
  return diameter;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(H)',
        correctnessProof: { en: 'Every node is visited once and considered as the LCA of its deepest left/right leaf paths.', te: 'ప్రతి node ఒక్కసారి సందర్శించబడి గరిష్ట మార్గాన్ని పరీక్షిస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'diameter = max(diameter, lh + rh);', explanation: { en: 'Updates global maximum path passing through `node`.', te: '`node` గుండా వెళ్ళే గరిష్ట మార్గాన్ని update చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'root = [1, 2, 3, 4, 5]',
      headers: ['Node', 'lh', 'rh', 'lh+rh', 'diameter'],
      rows: [
        ['4', '0', '0', '0', '0'],
        ['5', '0', '0', '0', '0'],
        ['2', '1', '1', '2', '2'],
        ['3', '0', '0', '0', '2'],
        ['1', '2', '1', '3', '3'],
      ],
      summary: { en: 'Diameter is 3.', te: 'Diameter = 3.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each of the n nodes is visited once.', te: 'ప్రతి node ఒక్కసారి మాత్రమే సందర్శించబడుతుంది.' },
      space: 'O(H)',
      spaceReason: { en: 'Recursion stack depth equals tree height H (O(log n) balanced, O(n) skewed).', te: 'Recursion stack లోతు tree ఎత్తు H.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Longest path does NOT pass through root.', te: 'పొడవైన మార్గం root గుండా వెళ్ళకపోవచ్చు.' }],
      commonMistakes: [{ en: 'Returning `1 + lh + rh` (node count) instead of `lh + rh` (edge count).', te: 'Edges బదులు nodes సంఖ్యను లెక్కించడం.' }],
      observations: [{ en: 'Same bottom-up DFS pattern solves Balanced Binary Tree and Max Path Sum.', te: 'ఇదే pattern తో Balanced Tree మరియు Max Path Sum చేయవచ్చు.' }],
      relatedPatterns: ['Balanced Binary Tree', 'Binary Tree Maximum Path Sum'],
      followUps: [{ en: 'Find the diameter of an N-ary tree.', te: 'N-ary tree యొక్క diameter ఎలా కనుగొనాలి?' }],
    },
    relatedProblemIds: ['a2z-14-1'],
  },

  {
    id: 'a2z-14-1',
    order: 1,
    title: 'Validate Binary Search Tree',
    topicId: 'bst',
    subtopic: 'Practice Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/validate-binary-search-tree/',
    tags: ['BST', 'DFS', 'Trees'],
    prerequisites: ['bst', 'binary-trees'],
    statement: {
      summary: {
        en: 'Given the root of a binary tree, determine if it is a valid Binary Search Tree (BST).',
        te: 'ఒక binary tree యొక్క root ఇచ్చినప్పుడు, అది సరైన Binary Search Tree (BST) అవునో కాదో తనిఖీ చేయండి.',
      },
      given: { en: 'Root of a binary tree.', te: 'Binary tree root.' },
      find: { en: 'true if valid BST, else false.', te: 'సరైన BST అయితే true, లేకపోతే false.' },
      inputFormat: 'root = [5, 1, 4, null, null, 3, 6]',
      outputFormat: 'false',
      constraints: ['1 <= nodes <= 10^4', '-2^31 <= Node.val <= 2^31 - 1'],
      examples: [
        {
          input: 'root = [2, 1, 3]',
          output: 'true',
          explanation: { en: '1 < 2 < 3.', te: '1 < 2 < 3 కాబట్టి true.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Store inorder traversal in a vector and verify it is strictly increasing.', te: 'Inorder traversal ను vector లో store చేసి అది పెరుగుతున్న క్రమంలో ఉందో లేదో చూడండి.' },
        logic: { en: 'Inorder of a valid BST is strictly sorted.', te: 'BST యొక్క inorder ఎప్పుడూ strictly increasing లో ఉంటుంది.' },
        algorithm: ['Inorder traversal into vector', 'Check arr[i] < arr[i+1] for all i'],
        cppCode: `void inorder(TreeNode* root, vector<int>& vals) {
    if (!root) return;
    inorder(root->left, vals);
    vals.push_back(root->val);
    inorder(root->right, vals);
}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        limitations: { en: 'Stores all n values in an extra vector.', te: 'అన్ని n విలువలకు అదనపు vector వాడుతుంది.' },
      },
      betterNote: {
        en: 'Range-bounding DFS avoids the O(n) vector and fails fast on violation.',
        te: 'Range-bounding DFS అదనపు vector లేకుండానే పనిచేస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Every node must lie strictly within `(minVal, maxVal)` inherited from its ancestors.', te: 'ప్రతి node దాని పూర్వీకుల నుండి వచ్చిన `(minVal, maxVal)` పరిధిలో ఉండాలి.' },
        logic: { en: 'Left child gets `(minVal, root->val)`, right child gets `(root->val, maxVal)`. Use `long long` bounds.', te: 'ఎడమవైపు `(minVal, root->val)` మరియు కుడివైపు `(root->val, maxVal)` పంపండి.' },
        algorithm: ['If !root return true', 'If root->val <= minVal || root->val >= maxVal return false', 'Check left & right subtrees'],
        cppCode: `bool validate(TreeNode* root, long long minVal, long long maxVal) {
    if (!root) return true;
    if (root->val <= minVal || root->val >= maxVal) return false;
    return validate(root->left, minVal, root->val) &&
           validate(root->right, root->val, maxVal);
}

bool isValidBST(TreeNode* root) {
    return validate(root, LLONG_MIN, LLONG_MAX);
}`,
        codeByLang: {
          cpp: `bool validate(TreeNode* root, long long minVal, long long maxVal) {
    if (!root) return true;
    if (root->val <= minVal || root->val >= maxVal) return false;
    return validate(root->left, minVal, root->val) &&
           validate(root->right, root->val, maxVal);
}

bool isValidBST(TreeNode* root) {
    return validate(root, LLONG_MIN, LLONG_MAX);
}`,
          java: `public boolean isValidBST(TreeNode root) {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
private boolean validate(TreeNode node, long minVal, long maxVal) {
    if (node == null) return true;
    if (node.val <= minVal || node.val >= maxVal) return false;
    return validate(node.left, minVal, node.val) && validate(node.right, node.val, maxVal);
}`,
          python: `def isValidBST(root) -> bool:
    def validate(node, lo, hi) -> bool:
        if not node:
            return True
        if not (lo < node.val < hi):
            return False
        return validate(node.left, lo, node.val) and validate(node.right, node.val, hi)
    return validate(root, float('-inf'), float('inf'))`,
          javascript: `function isValidBST(root) {
  function validate(node, minVal, maxVal) {
    if (!node) return true;
    if (node.val <= minVal || node.val >= maxVal) return false;
    return validate(node.left, minVal, node.val) && validate(node.right, node.val, maxVal);
  }
  return validate(root, -Infinity, Infinity);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(H)',
        correctnessProof: { en: 'Enforces the global ancestor inequality for every node in the tree.', te: 'ప్రతి node కు అన్ని పూర్వీకుల నియమాలను ఖచ్చితంగా తనిఖీ చేస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'return validate(root, LLONG_MIN, LLONG_MAX);', explanation: { en: '64-bit bounds handle `INT_MIN` and `INT_MAX` node values safely.', te: '`INT_MIN` మరియు `INT_MAX` విలువల కోసం 64-bit bounds వాడతాము.' } },
    ],
    dryRun: {
      input: 'root = [5, 1, 4, null, null, 3, 6]',
      headers: ['Node', 'Range (min, max)', 'Valid?'],
      rows: [
        ['5', '(-inf, +inf)', 'Yes'],
        ['1', '(-inf, 5)', 'Yes'],
        ['4', '(5, +inf)', 'No (4 <= 5) → false'],
      ],
      summary: { en: 'Fails at node 4 and returns false.', te: 'Node 4 వద్ద విఫలమై false return చేస్తుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Visits each node at most once.', te: 'ప్రతి node గరిష్టంగా ఒక్కసారి సందర్శించబడుతుంది.' },
      space: 'O(H)',
      spaceReason: { en: 'Recursion stack proportional to tree height.', te: 'Tree ఎత్తు H కు సమానమైన stack space.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Duplicate values (`[2, 2, 2]`) → false for strict BST.', te: 'సమాన విలువలు ఉంటే false.' }],
      commonMistakes: [{ en: 'Using `INT_MIN`/`INT_MAX` instead of `LLONG_MIN`/`LLONG_MAX`.', te: '`INT_MIN`/`INT_MAX` వాడటం.' }],
      observations: [{ en: 'Can also be done via Morris Inorder in O(1) space.', te: 'Morris Inorder తో O(1) space లో కూడా చేయవచ్చు.' }],
      relatedPatterns: ['Kth Smallest in BST', 'Recover BST', 'LCA in BST'],
      followUps: [{ en: 'How to find the largest BST inside a general Binary Tree?', te: 'సాధారణ Binary Tree లో అతి పెద్ద BST ను ఎలా కనుగొనాలి?' }],
    },
    relatedProblemIds: ['a2z-13-1'],
  },

  {
    id: 'a2z-15-1',
    order: 1,
    title: 'Number of Provinces',
    topicId: 'graphs',
    subtopic: 'Problems on BFS/DFS',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/number-of-provinces/',
    tags: ['Graphs', 'DFS', 'BFS', 'DSU'],
    prerequisites: ['graphs'],
    statement: {
      summary: {
        en: 'Given an n × n adjacency matrix `isConnected`, return the total number of connected components (provinces).',
        te: 'n × n adjacency matrix `isConnected` ఇచ్చినప్పుడు, మొత్తం connected components (provinces) సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'n × n binary matrix isConnected.', te: 'n × n matrix isConnected.' },
      find: { en: 'Count of connected components.', te: 'Connected components సంఖ్య.' },
      inputFormat: 'isConnected = [[1,1,0],[1,1,0],[0,0,1]]',
      outputFormat: '2',
      constraints: ['1 <= n <= 200'],
      examples: [
        {
          input: '[[1,1,0],[1,1,0],[0,0,1]]',
          output: '2',
          explanation: { en: '{0, 1} form one province and {2} forms another.', te: '{0, 1} ఒక province మరియు {2} మరొక province.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Convert adjacency matrix to adjacency list first, then run DFS.', te: 'ముందుగా matrix ను adjacency list గా మార్చి DFS నడపండి.' },
        logic: { en: 'Build `adj` of size n, then count DFS calls.', te: '`adj` నిర్మించి DFS లెక్కించండి.' },
        algorithm: ['Build adj list', 'Run DFS from every unvisited node'],
        cppCode: `void dfsList(int u, vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u]) if (!vis[v]) dfsList(v, adj, vis);
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n²)',
        limitations: { en: 'Extra O(n²) memory for adjacency list.', te: 'Adjacency list కోసం అదనపు O(n²) memory.' },
      },
      betterNote: {
        en: 'Running DFS directly on the adjacency matrix avoids building an extra list.',
        te: 'నేరుగా matrix పై DFS నడపడం వల్ల O(n) space సరిపోతుంది.',
      },
      optimal: {
        intuition: { en: 'Each DFS from an unvisited city marks its entire province visited, so the number of DFS starts equals the number of provinces.', te: 'సందర్శించని ప్రతి నగరం నుండి DFS మొదలుపెడితే అది ఆ province మొత్తాన్ని పూర్తి చేస్తుంది; కాబట్టి DFS ల సంఖ్యే provinces సంఖ్య.' },
        logic: { en: 'Loop `i = 0..n-1`; if `!vis[i]`, increment `provinces` and run `dfs(i)`.', te: '`!vis[i]` అయితే `provinces++` చేసి `dfs(i)` నడపండి.' },
        algorithm: ['vis(n, false), provinces = 0', 'For i = 0..n-1: if !vis[i]: provinces++, dfs(i)'],
        cppCode: `void dfs(int u, vector<vector<int>>& isConnected, vector<bool>& vis) {
    vis[u] = true;
    for (int v = 0; v < (int)isConnected.size(); v++) {
        if (isConnected[u][v] == 1 && !vis[v]) {
            dfs(v, isConnected, vis);
        }
    }
}

int findCircleNum(vector<vector<int>>& isConnected) {
    int n = isConnected.size(), provinces = 0;
    vector<bool> vis(n, false);
    for (int i = 0; i < n; i++) {
        if (!vis[i]) {
            provinces++;
            dfs(i, isConnected, vis);
        }
    }
    return provinces;
}`,
        codeByLang: {
          cpp: `void dfs(int u, vector<vector<int>>& isConnected, vector<bool>& vis) {
    vis[u] = true;
    for (int v = 0; v < (int)isConnected.size(); v++) {
        if (isConnected[u][v] == 1 && !vis[v]) {
            dfs(v, isConnected, vis);
        }
    }
}

int findCircleNum(vector<vector<int>>& isConnected) {
    int n = isConnected.size(), provinces = 0;
    vector<bool> vis(n, false);
    for (int i = 0; i < n; i++) {
        if (!vis[i]) {
            provinces++;
            dfs(i, isConnected, vis);
        }
    }
    return provinces;
}`,
          java: `public int findCircleNum(int[][] isConnected) {
    int n = isConnected.length, provinces = 0;
    boolean[] vis = new boolean[n];
    for (int i = 0; i < n; i++) {
        if (!vis[i]) { provinces++; dfs(i, isConnected, vis); }
    }
    return provinces;
}
private void dfs(int u, int[][] g, boolean[] vis) {
    vis[u] = true;
    for (int v = 0; v < g.length; v++)
        if (g[u][v] == 1 && !vis[v]) dfs(v, g, vis);
}`,
          python: `def findCircleNum(isConnected: list[list[int]]) -> int:
    n = len(isConnected)
    vis = [False] * n
    def dfs(u: int) -> None:
        vis[u] = True
        for v in range(n):
            if isConnected[u][v] == 1 and not vis[v]:
                dfs(v)
    provinces = 0
    for i in range(n):
        if not vis[i]:
            provinces += 1
            dfs(i)
    return provinces`,
          javascript: `function findCircleNum(isConnected) {
  const n = isConnected.length;
  const vis = new Array(n).fill(false);
  function dfs(u) {
    vis[u] = true;
    for (let v = 0; v < n; v++) {
      if (isConnected[u][v] === 1 && !vis[v]) dfs(v);
    }
  }
  let provinces = 0;
  for (let i = 0; i < n; i++) {
    if (!vis[i]) { provinces++; dfs(i); }
  }
  return provinces;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'DFS reaches all nodes in the same connected component and marks them visited exactly once.', te: 'DFS ఒకే component లోని అన్ని nodes ను ఒక్కసారి మాత్రమే సందర్శిస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (isConnected[u][v] == 1 && !vis[v])', explanation: { en: 'Traverses neighbors directly from matrix row `u`.', te: 'Matrix లోని row `u` నుండి నేరుగా పొరుగు nodes ను చూస్తుంది.' } },
    ],
    dryRun: {
      input: '[[1,1,0],[1,1,0],[0,0,1]]',
      headers: ['i', 'vis (before)', 'provinces', 'DFS visits'],
      rows: [
        ['0', '[F,F,F]', '1', '0 → 1'],
        ['1', '[T,T,F]', '1', 'skipped'],
        ['2', '[T,T,F]', '2', '2'],
      ],
      summary: { en: 'Total provinces = 2.', te: 'మొత్తం provinces = 2.' },
    },
    complexity: {
      time: 'O(n²)',
      timeReason: { en: 'Each row of the n × n matrix is scanned once.', te: 'n × n matrix లోని ప్రతి row ఒక్కసారి స్కాన్ అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: '`vis` array + recursion stack of size at most n.', te: '`vis` array మరియు recursion stack.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All disconnected cities (`n` provinces) or single city (`1`).', te: 'అన్నీ విడివిడిగా ఉన్నప్పుడు `n` provinces.' }],
      commonMistakes: [{ en: 'Forgetting to mark `vis[u] = true` before recursing.', te: 'Recursion కు ముందు `vis[u] = true` పెట్టడం మర్చిపోవడం.' }],
      observations: [{ en: 'Also solvable with Disjoint Set Union (DSU) in O(n² · α(n)).', te: 'DSU తో కూడా దీనిని పరిష్కరించవచ్చు.' }],
      relatedPatterns: ['Number of Islands', 'Flood Fill', 'Rotting Oranges'],
      followUps: [{ en: 'If edges are given dynamically as pairs, use DSU.', te: 'Edges విడిగా ఇస్తే DSU వాడండి.' }],
    },
    relatedProblemIds: ['a2z-16-1'],
  },

  {
    id: 'a2z-16-1',
    order: 1,
    title: 'Climbing Stairs',
    topicId: 'dp',
    subtopic: '1D DP',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/climbing-stairs/',
    tags: ['Dynamic Programming', '1D DP'],
    prerequisites: ['dp', 'recursion'],
    statement: {
      summary: {
        en: 'You are climbing a staircase of n steps. Each time you can climb 1 or 2 steps. In how many distinct ways can you reach the top?',
        te: 'n మెట్లు ఉన్న నిచ్చెన ఎక్కడానికి ప్రతిసారి 1 లేదా 2 మెట్లు ఎక్కవచ్చు. పైకి చేరుకోవడానికి మొత్తం ఎన్ని మార్గాలు ఉన్నాయి?',
      },
      given: { en: 'Integer n (number of steps).', te: 'మెట్ల సంఖ్య n.' },
      find: { en: 'Total distinct ways to reach step n.', te: 'n వ మెట్టుకు చేరుకోవడానికి గల మార్గాల సంఖ్య.' },
      inputFormat: 'n = 4',
      outputFormat: '5',
      constraints: ['1 <= n <= 45'],
      examples: [
        {
          input: 'n = 3',
          output: '3',
          explanation: { en: '1+1+1, 1+2, 2+1.', te: '1+1+1, 1+2, 2+1 మొత్తం 3 మార్గాలు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try taking 1 step or 2 steps recursively.', te: 'Recursion తో 1 అడుగు లేదా 2 అడుగులు ప్రయత్నించండి.' },
        logic: { en: '`ways(n) = ways(n-1) + ways(n-2)`.', te: '`ways(n) = ways(n-1) + ways(n-2)`.' },
        algorithm: ['If n <= 1 return 1', 'Return climb(n-1) + climb(n-2)'],
        cppCode: `int climbBrute(int n) {
    if (n <= 1) return 1;
    return climbBrute(n - 1) + climbBrute(n - 2);
}`,
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
        limitations: { en: 'Exponential recomputation causes TLE for n = 45.', te: 'n = 45 కు TLE వస్తుంది.' },
      },
      better: {
        intuition: { en: 'Memoize `dp[n]` to avoid recomputing overlapping subproblems.', te: '`dp[n]` లో సమాధానాలను store చేసి మళ్ళీ లెక్కించకుండా ఆపండి.' },
        logic: { en: 'Store `dp[i]` in a vector of size n+1.', te: 'n+1 size vector లో store చేయండి.' },
        algorithm: ['dp(n+1, -1)', 'Return memoized result'],
        cppCode: `int climbMemo(int n, vector<int>& dp) {
    if (n <= 1) return 1;
    if (dp[n] != -1) return dp[n];
    return dp[n] = climbMemo(n - 1, dp) + climbMemo(n - 2, dp);
}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      optimal: {
        intuition: { en: 'Each step only depends on the previous two steps—keep two variables `prev2` and `prev1`!', te: 'ప్రతి మెట్టు కేవలం ముందున్న రెండు మెట్లపైనే ఆధారపడుతుంది కాబట్టి రెండు variables (`prev2`, `prev1`) చాలు!' },
        logic: { en: 'Initialize `prev2 = 1, prev1 = 1` and iterate `i = 2..n`.', te: '`prev2 = 1, prev1 = 1` తో `i = 2..n` వరకు లెక్కించండి.' },
        algorithm: ['prev2 = 1, prev1 = 1', 'For i = 2..n: curr = prev1 + prev2; prev2 = prev1; prev1 = curr', 'Return prev1'],
        cppCode: `int climbStairs(int n) {
    if (n <= 1) return 1;
    int prev2 = 1, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
        codeByLang: {
          cpp: `int climbStairs(int n) {
    if (n <= 1) return 1;
    int prev2 = 1, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
          java: `public int climbStairs(int n) {
    if (n <= 1) return 1;
    int prev2 = 1, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
          python: `def climbStairs(n: int) -> int:
    if n <= 1:
        return 1
    prev2, prev1 = 1, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1`,
          javascript: `function climbStairs(n) {
  if (n <= 1) return 1;
  let prev2 = 1, prev1 = 1;
  for (let i = 2; i <= n; i++) {
    const curr = prev1 + prev2;
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Any path to step `i` ends with either a 1-step from `i-1` or a 2-step from `i-2`.', te: 'మెట్టు `i` కు చేరే ప్రతి దారి `i-1` లేదా `i-2` నుండే వస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'int curr = prev1 + prev2;', explanation: { en: 'Sums ways from step `i-1` and step `i-2`.', te: '`i-1` మరియు `i-2` మార్గాలను కలుపుతుంది.' } },
    ],
    dryRun: {
      input: 'n = 4',
      headers: ['i', 'prev2', 'prev1', 'curr'],
      rows: [
        ['init', '1', '1', '-'],
        ['2', '1', '1', '2'],
        ['3', '1', '2', '3'],
        ['4', '2', '3', '5'],
      ],
      summary: { en: 'Returns 5 ways.', te: '5 మార్గాలు.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single loop from 2 to n.', te: '2 నుండి n వరకు ఒకే loop.' },
      space: 'O(1)',
      spaceReason: { en: 'Only 3 scalar variables.', te: 'కేవలం 3 variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'n = 1 → 1 way; n = 45 fits in 32-bit `int` (1,836,311,903).', te: 'n = 1 కు 1.' }],
      commonMistakes: [{ en: 'Using brute recursion without memoization.', te: 'Memoization లేకుండా recursion వాడటం.' }],
      observations: [{ en: 'Identical recurrence to Fibonacci shifted by 1.', te: 'ఇది Fibonacci శ్రేణి లాంటిదే.' }],
      relatedPatterns: ['Frog Jump', 'House Robber', 'Min Cost Climbing Stairs'],
      followUps: [{ en: 'What if you can climb 1, 2, ..., K steps at a time? Sum last K values in O(n·K).', te: 'K మెట్లు ఎక్కగలిగితే ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-12-1'],
  },

  {
    id: 'a2z-17-1',
    order: 1,
    title: 'Implement Trie (Prefix Tree)',
    topicId: 'tries',
    subtopic: 'Theory & Implementation',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/implement-trie-prefix-tree/',
    tags: ['Tries', 'Strings', 'Design'],
    prerequisites: ['tries'],
    statement: {
      summary: {
        en: 'Implement a Trie data structure supporting `insert(word)`, `search(word)`, and `startsWith(prefix)` for lowercase English letters.',
        te: 'చిన్న ఆంగ్ల అక్షరాల కోసం `insert(word)`, `search(word)`, మరియు `startsWith(prefix)` operations ను అందించే Trie ను నిర్మించండి.',
      },
      given: { en: 'Sequence of Trie operations.', te: 'Trie operations వరుస.' },
      find: { en: 'Boolean results for `search` and `startsWith`.', te: '`search` మరియు `startsWith` లకు boolean ఫలితాలు.' },
      inputFormat: 'insert("apple"), search("apple"), search("app"), startsWith("app")',
      outputFormat: 'true, false, true',
      constraints: ['1 <= word.length, prefix.length <= 2000'],
      examples: [
        {
          input: 'insert("apple"), search("app"), startsWith("app")',
          output: 'search("app")=false, startsWith("app")=true',
          explanation: { en: '"app" is a prefix of "apple", not an inserted full word.', te: '"app" అనేది prefix మాత్రమే, పూర్తి పదం కాదు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Store all words in a `vector<string>` and scan linearly.', te: 'అన్ని పదాలను `vector<string>` లో ఉంచి వరుసగా వెతకండి.' },
        logic: { en: 'Check `w == word` or `w.rfind(prefix, 0) == 0` for each stored word.', te: 'ప్రతి పదంతో పోల్చి చూడండి.' },
        algorithm: ['insert: push_back', 'search/startsWith: scan all N words'],
        cppCode: `class TrieBrute {
    vector<string> words;
public:
    void insert(string w) { words.push_back(w); }
    bool search(string w) { return find(words.begin(), words.end(), w) != words.end(); }
    bool startsWith(string p) {
        for (auto& w : words) if (w.rfind(p, 0) == 0) return true;
        return false;
    }
};`,
        timeComplexity: 'O(N · L) per query',
        spaceComplexity: 'O(N · L)',
        limitations: { en: 'Too slow as dictionary size N grows.', te: 'పదాలు పెరిగేకొద్దీ చాలా నెమ్మదిగా ఉంటుంది.' },
      },
      betterNote: {
        en: 'A 26-way Trie directly achieves O(L) lookup independent of N.',
        te: '26-way Trie నేరుగా O(L) వేగాన్ని ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Create a tree where each node has 26 child pointers (`a`–`z`) and an `isEnd` flag.', te: 'ప్రతి node లో 26 child pointers మరియు `isEnd` flag ఉండేలా tree నిర్మించండి.' },
        logic: { en: 'Walk character by character; create missing nodes on `insert`, return `false` on missing node in `search`/`startsWith`.', te: 'అక్షరం-అక్షరంగా కిందకు వెళ్తూ `insert` లో కొత్త nodes సృష్టించండి.' },
        algorithm: ['Node { Node* links[26]={}; bool isEnd=false; }', 'Walk links[c - \'a\']'],
        cppCode: `class Trie {
    struct Node {
        Node* links[26] = {};
        bool isEnd = false;
    };
    Node* root;
public:
    Trie() { root = new Node(); }

    void insert(string word) {
        Node* cur = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!cur->links[idx]) cur->links[idx] = new Node();
            cur = cur->links[idx];
        }
        cur->isEnd = true;
    }

    bool search(string word) {
        Node* cur = root;
        for (char c : word) {
            cur = cur->links[c - 'a'];
            if (!cur) return false;
        }
        return cur->isEnd;
    }

    bool startsWith(string prefix) {
        Node* cur = root;
        for (char c : prefix) {
            cur = cur->links[c - 'a'];
            if (!cur) return false;
        }
        return true;
    }
};`,
        codeByLang: {
          cpp: `class Trie {
    struct Node {
        Node* links[26] = {};
        bool isEnd = false;
    };
    Node* root;
public:
    Trie() { root = new Node(); }

    void insert(string word) {
        Node* cur = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!cur->links[idx]) cur->links[idx] = new Node();
            cur = cur->links[idx];
        }
        cur->isEnd = true;
    }

    bool search(string word) {
        Node* cur = root;
        for (char c : word) {
            cur = cur->links[c - 'a'];
            if (!cur) return false;
        }
        return cur->isEnd;
    }

    bool startsWith(string prefix) {
        Node* cur = root;
        for (char c : prefix) {
            cur = cur->links[c - 'a'];
            if (!cur) return false;
        }
        return true;
    }
};`,
          java: `class Trie {
    static class Node {
        Node[] links = new Node[26];
        boolean isEnd = false;
    }
    private final Node root = new Node();
    public void insert(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (cur.links[i] == null) cur.links[i] = new Node();
            cur = cur.links[i];
        }
        cur.isEnd = true;
    }
    public boolean search(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            cur = cur.links[c - 'a'];
            if (cur == null) return false;
        }
        return cur.isEnd;
    }
    public boolean startsWith(String prefix) {
        Node cur = root;
        for (char c : prefix.toCharArray()) {
            cur = cur.links[c - 'a'];
            if (cur == null) return false;
        }
        return true;
    }
}`,
          python: `class Trie:
    def __init__(self):
        self.root = {}
    def insert(self, word: str) -> None:
        cur = self.root
        for c in word:
            cur = cur.setdefault(c, {})
        cur['#'] = True
    def search(self, word: str) -> bool:
        cur = self.root
        for c in word:
            if c not in cur:
                return False
            cur = cur[c]
        return '#' in cur
    def startsWith(self, prefix: str) -> bool:
        cur = self.root
        for c in prefix:
            if c not in cur:
                return False
            cur = cur[c]
        return True`,
          javascript: `class Trie {
  constructor() { this.root = {}; }
  insert(word) {
    let cur = this.root;
    for (const c of word) cur = cur[c] = cur[c] || {};
    cur.isEnd = true;
  }
  search(word) {
    let cur = this.root;
    for (const c of word) { if (!cur[c]) return false; cur = cur[c]; }
    return Boolean(cur.isEnd);
  }
  startsWith(prefix) {
    let cur = this.root;
    for (const c of prefix) { if (!cur[c]) return false; cur = cur[c]; }
    return true;
  }
}`,
        },
        timeComplexity: 'O(L) per operation',
        spaceComplexity: 'O(Total Characters)',
        correctnessProof: { en: 'Every path from root corresponds uniquely to a string prefix.', te: 'Root నుండి ప్రతి మార్గం ఒక ప్రత్యేక prefix ను సూచిస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'return cur->isEnd;', explanation: { en: 'Distinguishes full words from mere prefixes.', te: 'పూర్తి పదాలను కేవలం prefixes నుండి వేరు చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'insert("cat"), search("ca"), startsWith("ca")',
      headers: ['Operation', 'Path Walked', 'Result'],
      rows: [
        ['insert("cat")', 'root → c → a → t(isEnd=T)', 'void'],
        ['search("ca")', 'root → c → a(isEnd=F)', 'false'],
        ['startsWith("ca")', 'root → c → a', 'true'],
      ],
      summary: { en: 'search("ca") is false, startsWith("ca") is true.', te: 'search("ca") false, startsWith("ca") true.' },
    },
    complexity: {
      time: 'O(L) per operation',
      timeReason: { en: 'At most L pointer dereferences where L is word/prefix length.', te: 'పదం పొడవు L కు సమానమైన దశలు మాత్రమే.' },
      space: 'O(Total Characters × 26)',
      spaceReason: { en: 'Each new character node allocates 26 pointers.', te: 'ప్రతి కొత్త node 26 pointers తీసుకుంటుంది.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Prefix of an existing word queried with `search` → must return `false`.', te: 'ఇప్పటికే ఉన్న పదం యొక్క prefix ను `search` చేస్తే false రావాలి.' }],
      commonMistakes: [{ en: 'Not zero-initializing `links[26] = {}`.', te: '`links[26]` ను `nullptr` తో initialize చేయకపోవడం.' }],
      observations: [{ en: 'Shared prefixes reuse nodes automatically.', te: 'ఒకే prefix ఉన్న పదాలు nodes ను పంచుకుంటాయి.' }],
      relatedPatterns: ['Trie II (Prefix Count)', 'Word Search II', 'Max XOR Bit Trie'],
      followUps: [{ en: 'How to support `erase(word)`? Add a `prefixCount` to each node.', te: '`erase(word)` ఎలా చేయాలి? `prefixCount` వాడాలి.' }],
    },
    relatedProblemIds: ['a2z-18-1'],
  },

  {
    id: 'a2z-18-1',
    order: 1,
    title: 'Find the Index of the First Occurrence in a String (KMP)',
    topicId: 'advanced-strings',
    subtopic: 'Pattern Matching',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
    tags: ['Strings', 'KMP', 'Pattern Matching'],
    prerequisites: ['advanced-strings', 'strings'],
    statement: {
      summary: {
        en: 'Given strings `haystack` (text) and `needle` (pattern), return the index of the first occurrence of `needle` in `haystack`, or -1 if not found.',
        te: '`haystack` (text) మరియు `needle` (pattern) ఇచ్చినప్పుడు, `haystack` లో `needle` మొదట కనిపించే index ను O(n + m) లో కనుగొనండి.',
      },
      given: { en: 'Strings haystack (len n) and needle (len m).', te: 'Strings haystack మరియు needle.' },
      find: { en: 'First starting index or -1.', te: 'మొదటి index లేదా -1.' },
      inputFormat: 'haystack = "sadbutsad", needle = "sad"',
      outputFormat: '0',
      constraints: ['1 <= haystack.length, needle.length <= 10^4'],
      examples: [
        {
          input: 'haystack = "ababcabc", needle = "abc"',
          output: '2',
          explanation: { en: '"abc" first appears at index 2.', te: '"abc" మొదట index 2 వద్ద కనిపిస్తుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try matching `needle` starting at every index `i` in `haystack`.', te: '`haystack` లోని ప్రతి index `i` నుండి `needle` సరిపోలుతుందో లేదో చూడండి.' },
        logic: { en: 'Compare `haystack[i+j]` with `needle[j]` for `j = 0..m-1`.', te: 'రెండు nested loops తో పోల్చండి.' },
        algorithm: ['For i = 0..n-m', 'Check if haystack.substr(i, m) == needle'],
        cppCode: `int strStrBrute(string haystack, string needle) {
    int n = haystack.size(), m = needle.size();
    for (int i = 0; i <= n - m; i++) {
        int j = 0;
        while (j < m && haystack[i + j] == needle[j]) j++;
        if (j == m) return i;
    }
    return -1;
}`,
        timeComplexity: 'O(n · m)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Degrades to O(n · m) on strings like "AAAAAB" and "AAAB".', te: '"AAAAAB" వంటి వాటిపై O(n · m) అవుతుంది.' },
      },
      betterNote: {
        en: 'KMP uses the LPS table to guarantee O(n + m) worst-case time.',
        te: 'KMP LPS పట్టికతో ఖచ్చితంగా O(n + m) సమయాన్ని ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Precompute `lps[i]` (Longest Proper Prefix that is also a Suffix) for `needle`. On mismatch, fall back `j = lps[j - 1]` without rewinding `i`.', te: '`needle` కోసం `lps` array తయారుచేసి, mismatch వచ్చినప్పుడు `i` ని వెనక్కి తిప్పకుండా `j = lps[j - 1]` కు వెళ్ళండి.' },
        logic: { en: 'Build `lps` in O(m), then scan `haystack` in O(n) returning `i - m` when `j == m`.', te: 'O(m) లో `lps` నిర్మించి, O(n) లో `haystack` స్కాన్ చేయండి.' },
        algorithm: ['Build lps(m, 0)', 'i = 0, j = 0; while i < n: match or fallback j = lps[j-1]', 'If j == m return i - m'],
        cppCode: `int strStr(string haystack, string needle) {
    int n = haystack.size(), m = needle.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (needle[i] == needle[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (haystack[i] == needle[j]) { i++; j++; }
        if (j == m) return i - m;
        if (i < n && haystack[i] != needle[j]) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}`,
        codeByLang: {
          cpp: `int strStr(string haystack, string needle) {
    int n = haystack.size(), m = needle.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (needle[i] == needle[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (haystack[i] == needle[j]) { i++; j++; }
        if (j == m) return i - m;
        if (i < n && haystack[i] != needle[j]) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}`,
          java: `public int strStr(String haystack, String needle) {
    int n = haystack.length(), m = needle.length();
    int[] lps = new int[m];
    for (int i = 1, len = 0; i < m; ) {
        if (needle.charAt(i) == needle.charAt(len)) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (haystack.charAt(i) == needle.charAt(j)) { i++; j++; }
        if (j == m) return i - m;
        if (i < n && haystack.charAt(i) != needle.charAt(j)) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}`,
          python: `def strStr(haystack: str, needle: str) -> int:
    n, m = len(haystack), len(needle)
    lps = [0] * m
    i, length = 1, 0
    while i < m:
        if needle[i] == needle[length]:
            length += 1
            lps[i] = length
            i += 1
        elif length > 0:
            length = lps[length - 1]
        else:
            i += 1
    i = j = 0
    while i < n:
        if haystack[i] == needle[j]:
            i += 1; j += 1
        if j == m:
            return i - m
        if i < n and haystack[i] != needle[j]:
            if j > 0:
                j = lps[j - 1]
            else:
                i += 1
    return -1`,
          javascript: `function strStr(haystack, needle) {
  const n = haystack.length, m = needle.length;
  const lps = new Array(m).fill(0);
  for (let i = 1, len = 0; i < m; ) {
    if (needle[i] === needle[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  for (let i = 0, j = 0; i < n; ) {
    if (haystack[i] === needle[j]) { i++; j++; }
    if (j === m) return i - m;
    if (i < n && haystack[i] !== needle[j]) {
      if (j > 0) j = lps[j - 1];
      else i++;
    }
  }
  return -1;
}`,
        },
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(m)',
        correctnessProof: { en: '`lps[j-1]` gives the longest prefix of `needle` that matches the suffix just before `i`, so no valid match is skipped.', te: '`lps[j-1]` ఏ సరైన match ను వదలకుండా తదుపరి స్థానానికి తీసుకెళ్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'else if (len > 0) len = lps[len - 1];', explanation: { en: 'Shrinks candidate prefix length using previously computed LPS values.', te: 'పాత LPS విలువల సహాయంతో తదుపరి చిన్న prefix ను ప్రయత్నిస్తుంది.' } },
    ],
    dryRun: {
      input: 'haystack = "ababc", needle = "abc" (lps=[0,0,0])',
      headers: ['i', 'j', 'haystack[i] vs needle[j]', 'Action'],
      rows: [
        ['0', '0', 'a == a', 'i=1, j=1'],
        ['1', '1', 'b == b', 'i=2, j=2'],
        ['2', '2', 'a != c', 'j = lps[1] = 0'],
        ['2..4', '0..2', 'a==a, b==b, c==c', 'j==3 → return 5-3 = 2'],
      ],
      summary: { en: 'Matches at index 2.', te: 'Index 2 వద్ద match దొరికింది.' },
    },
    complexity: {
      time: 'O(n + m)',
      timeReason: { en: 'Both `i` and `len` increase at most n and m times respectively.', te: '`i` మరియు `len` గరిష్టంగా n, m సార్లు మాత్రమే పెరుగుతాయి.' },
      space: 'O(m)',
      spaceReason: { en: 'Stores LPS array of pattern length m.', te: 'm పొడవు గల LPS array.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '`needle.size() > haystack.size()` → returns -1.', te: '`needle` పెద్దదైతే -1.' }],
      commonMistakes: [{ en: 'Forgetting `i < n` check before accessing `haystack[i]` after a match check.', te: '`i < n` తనిఖీ చేయకుండా `haystack[i]` వాడటం.' }],
      observations: [{ en: 'Z-Algorithm and Rabin-Karp are alternatives.', te: 'Z-Algorithm మరియు Rabin-Karp ప్రత్యామ్నాయాలు.' }],
      relatedPatterns: ['Repeated Substring Pattern', 'Shortest Palindrome'],
      followUps: [{ en: 'Return ALL occurrence indices instead of just the first.', te: 'అన్ని occurrence indices ఎలా కనుగొనాలి?' }],
    },
    relatedProblemIds: ['a2z-17-1'],
  },
];
