import type { Problem } from '../../types/dsa';

export const STRIVER_BATCH6_TEN: Problem[] = [
  {
    id: 'a2z-13-5',
    order: 5,
    title: 'Binary Tree Maximum Path Sum',
    topicId: 'binary-trees',
    subtopic: 'Medium/Hard',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
    tags: ['Binary Trees', 'DFS', 'DP on Trees'],
    prerequisites: ['binary-trees', 'recursion'],
    statement: {
      summary: {
        en: 'Given the `root` of a binary tree (values may be negative), return the maximum path sum of any non-empty path between any two nodes.',
        te: 'Binary tree లో ఏవైనా రెండు nodes మధ్య గల అత్యంత ఎక్కువ path sum ను కనుగొనండి (node విలువలు negative కూడా ఉండవచ్చు).',
      },
      given: { en: 'Root of binary tree.', te: 'Binary tree root.' },
      find: { en: 'Maximum path sum.', te: 'గరిష్ట path sum.' },
      inputFormat: 'root = [-10,9,20,null,null,15,7]',
      outputFormat: '42',
      constraints: ['1 <= nodes <= 3 * 10^4'],
      examples: [{ input: '[-10,9,20,null,null,15,7]', output: '42', explanation: { en: '15 + 20 + 7 = 42.', te: '15 + 20 + 7 = 42.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Compute path sum between every pair of nodes.', te: 'ప్రతి జత nodes మధ్య path sum లెక్కించండి.' },
        logic: { en: 'O(n²) pairs.', te: 'O(n²) సమయం.' },
        algorithm: ['Enumerate all pairs via LCA'],
        cppCode: `// O(n^2) pairwise check; bottom-up DFS solves in O(n) single pass`,
        codeByLang: {
          cpp: `// O(n^2) pairwise check; bottom-up DFS solves in O(n) single pass`,
          java: `// O(n^2) pairwise check; bottom-up DFS solves in O(n) single pass`,
          python: `# O(n^2) pairwise check; bottom-up DFS solves in O(n) single pass`,
          javascript: `// O(n^2) pairwise check; bottom-up DFS solves in O(n) single pass`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(H)',
      },
      betterNote: {
        en: 'Single-pass bottom-up DFS clamps negative branches to 0 and computes the max path in O(n).',
        te: 'ఒకే DFS pass లో negative branches ను 0 కు తగ్గించి O(n) లో కనుగొనవచ్చు.',
      },
      optimal: {
        intuition: { en: 'At each node, get max single-branch gain from left and right (`max(0, gain)` so we ignore negative paths). Update `ans = max(ans, node->val + l + r)` and return `node->val + max(l, r)` upward!', te: 'ప్రతి node వద్ద ఎడమ, కుడి నుండి `max(0, gain)` తీసుకుని, `ans = max(ans, node->val + l + r)` ను అప్‌డేట్ చేస్తూ పైకి `node->val + max(l, r)` పంపండి!' },
        logic: { en: 'Postorder DFS with reference `ans = INT_MIN`.', te: '`ans = INT_MIN` తో Postorder DFS.' },
        algorithm: ['l = max(0, dfs(left)), r = max(0, dfs(right))', 'ans = max(ans, val + l + r)', 'return val + max(l, r)'],
        cppCode: `int dfsMaxPath(TreeNode* root, int& ans) {
    if (!root) return 0;
    int l = max(0, dfsMaxPath(root->left, ans));
    int r = max(0, dfsMaxPath(root->right, ans));
    ans = max(ans, root->val + l + r);
    return root->val + max(l, r);
}
int maxPathSum(TreeNode* root) {
    int ans = INT_MIN;
    dfsMaxPath(root, ans);
    return ans;
}`,
        codeByLang: {
          cpp: `int dfsMaxPath(TreeNode* root, int& ans) {
    if (!root) return 0;
    int l = max(0, dfsMaxPath(root->left, ans));
    int r = max(0, dfsMaxPath(root->right, ans));
    ans = max(ans, root->val + l + r);
    return root->val + max(l, r);
}
int maxPathSum(TreeNode* root) {
    int ans = INT_MIN;
    dfsMaxPath(root, ans);
    return ans;
}`,
          java: `private int ans = Integer.MIN_VALUE;
public int maxPathSum(TreeNode root) {
    dfs(root);
    return ans;
}
private int dfs(TreeNode node) {
    if (node == null) return 0;
    int l = Math.max(0, dfs(node.left));
    int r = Math.max(0, dfs(node.right));
    ans = Math.max(ans, node.val + l + r);
    return node.val + Math.max(l, r);
}`,
          python: `def maxPathSum(root) -> int:
    ans = float('-inf')
    def dfs(node) -> int:
        nonlocal ans
        if not node: return 0
        l = max(0, dfs(node.left))
        r = max(0, dfs(node.right))
        ans = max(ans, node.val + l + r)
        return node.val + max(l, r)
    dfs(root)
    return ans`,
          javascript: `function maxPathSum(root) {
  let ans = -Infinity;
  function dfs(node) {
    if (!node) return 0;
    const l = Math.max(0, dfs(node.left));
    const r = Math.max(0, dfs(node.right));
    ans = Math.max(ans, node.val + l + r);
    return node.val + Math.max(l, r);
  }
  dfs(root);
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(H)',
        correctnessProof: { en: 'Every path has a unique highest node where it bends; clamping negative subtrees to 0 drops harmful branches.', te: 'ప్రతి path కు ఒకే అత్యున్నత node ఉంటుంది; negative branches ను 0 చేయడం వల్ల నష్టం రాదు.' },
      },
    },
    codeExplanation: [
      { line: 'int l = max(0, dfsMaxPath(root->left, ans));', explanation: { en: 'Clamps negative subtree contributions to 0.', te: 'Negative subtree మొత్తాన్ని 0 గా తీసుకుంటుంది.' } },
    ],
    dryRun: {
      input: '[-10, 9, 20, null, null, 15, 7]',
      headers: ['Node', 'l', 'r', 'ans'],
      rows: [
        ['15, 7', '0', '0', '15'],
        ['20', '15', '7', '42'],
        ['-10', '9', '35', '42'],
      ],
      summary: { en: 'Returns 42.', te: '42 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single postorder traversal.', te: 'ఒకే postorder traversal.' },
      space: 'O(H)',
      spaceReason: { en: 'Recursion stack depth H.', te: 'Recursion stack లోతు H.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All negative nodes (`[-3]` → `-3`).', te: 'అన్నీ negative nodes ఉంటే గరిష్ట negative విలువ రావాలి.' }],
      commonMistakes: [{ en: 'Initializing `ans = 0` instead of `INT_MIN`.', te: '`ans = 0` తో మొదలుపెట్టడం.' }],
      observations: [{ en: 'Same pattern as Diameter of Binary Tree.', te: 'Diameter of Binary Tree లాంటిదే.' }],
      relatedPatterns: ['Diameter of Binary Tree', 'Path Sum III'],
      followUps: [{ en: 'Print the actual nodes in the maximum path.', te: 'గరిష్ట path లోని nodes ను print చేయండి.' }],
    },
    relatedProblemIds: ['a2z-13-1', 'a2z-13-3'],
  },

  {
    id: 'a2z-14-4',
    order: 4,
    title: 'Insert into a Binary Search Tree',
    topicId: 'bst',
    subtopic: 'BST Operations',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/',
    tags: ['BST', 'Trees'],
    prerequisites: ['bst'],
    statement: {
      summary: {
        en: 'Given the `root` of a BST and a value `val` (not already in BST), insert `val` into the BST and return the root.',
        te: 'BST యొక్క `root` మరియు కొత్త విలువ `val` ఇచ్చినప్పుడు, `val` ను సరైన స్థానంలో insert చేసి root ను return చేయండి.',
      },
      given: { en: 'BST root and integer val.', te: 'BST root మరియు val.' },
      find: { en: 'Root of updated BST.', te: 'కొత్త BST root.' },
      inputFormat: 'root = [4,2,7,1,3], val = 5',
      outputFormat: '[4,2,7,1,3,5]',
      constraints: ['0 <= nodes <= 10^4'],
      examples: [{ input: '[4,2,7,1,3], val=5', output: '[4,2,7,1,3,5]', explanation: { en: '5 > 4 → right (7), 5 < 7 → left of 7.', te: '5 > 4 → 7 కు ఎడమవైపు చేర్చబడుతుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Recursive BST descent until `nullptr` leaf slot.', te: 'Recursion తో ఖాళీ స్థానం వరకు వెళ్ళి కొత్త node పెట్టండి.' },
        logic: { en: 'O(H) time and O(H) stack.', te: 'O(H) time, O(H) stack.' },
        algorithm: ['if !root return new TreeNode(val)', 'if val < root->val: root->left = insert(root->left, val)', 'else root->right = insert(root->right, val)'],
        cppCode: `TreeNode* insertRec(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    if (val < root->val) root->left = insertRec(root->left, val);
    else root->right = insertRec(root->right, val);
    return root;
}`,
        codeByLang: {
          cpp: `TreeNode* insertRec(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    if (val < root->val) root->left = insertRec(root->left, val);
    else root->right = insertRec(root->right, val);
    return root;
}`,
          java: `TreeNode insertRec(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    if (val < root.val) root.left = insertRec(root.left, val);
    else root.right = insertRec(root.right, val);
    return root;
}`,
          python: `def insert_rec(root, val: int):
    if not root: return TreeNode(val)
    if val < root.val: root.left = insert_rec(root.left, val)
    else: root.right = insert_rec(root.right, val)
    return root`,
          javascript: `function insertRec(root, val) {
  if (!root) return new TreeNode(val);
  if (val < root.val) root.left = insertRec(root.left, val);
  else root.right = insertRec(root.right, val);
  return root;
}`,
        },
        timeComplexity: 'O(H)',
        spaceComplexity: 'O(H)',
      },
      betterNote: {
        en: 'Iterative descent inserts at a leaf in O(H) time and O(1) auxiliary space.',
        te: 'Iterative పద్ధతి O(1) auxiliary space లో insert చేస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Walk down the tree iteratively using `cur` until the child pointer in the target direction is `nullptr`, then attach `new TreeNode(val)`.', te: '`cur` తో కిందకు వెళ్తూ ఖాళీ child pointer కనిపించగానే కొత్త node ను జత చేయండి.' },
        logic: { en: 'If `!root` return `new TreeNode(val)`.', te: '`!root` అయితే కొత్త node return చేయండి.' },
        algorithm: ['if !root return new TreeNode(val)', 'cur = root; while true: go left/right until null slot, attach & break', 'return root'],
        cppCode: `TreeNode* insertIntoBST(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    TreeNode* cur = root;
    while (true) {
        if (val < cur->val) {
            if (!cur->left) { cur->left = new TreeNode(val); break; }
            cur = cur->left;
        } else {
            if (!cur->right) { cur->right = new TreeNode(val); break; }
            cur = cur->right;
        }
    }
    return root;
}`,
        codeByLang: {
          cpp: `TreeNode* insertIntoBST(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    TreeNode* cur = root;
    while (true) {
        if (val < cur->val) {
            if (!cur->left) { cur->left = new TreeNode(val); break; }
            cur = cur->left;
        } else {
            if (!cur->right) { cur->right = new TreeNode(val); break; }
            cur = cur->right;
        }
    }
    return root;
}`,
          java: `public TreeNode insertIntoBST(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    TreeNode cur = root;
    while (true) {
        if (val < cur.val) {
            if (cur.left == null) { cur.left = new TreeNode(val); break; }
            cur = cur.left;
        } else {
            if (cur.right == null) { cur.right = new TreeNode(val); break; }
            cur = cur.right;
        }
    }
    return root;
}`,
          python: `def insertIntoBST(root, val: int):
    if not root: return TreeNode(val)
    cur = root
    while True:
        if val < cur.val:
            if not cur.left: cur.left = TreeNode(val); break
            cur = cur.left
        else:
            if not cur.right: cur.right = TreeNode(val); break
            cur = cur.right
    return root`,
          javascript: `function insertIntoBST(root, val) {
  if (!root) return new TreeNode(val);
  let cur = root;
  while (true) {
    if (val < cur.val) {
      if (!cur.left) { cur.left = new TreeNode(val); break; }
      cur = cur.left;
    } else {
      if (!cur.right) { cur.right = new TreeNode(val); break; }
      cur = cur.right;
    }
  }
  return root;
}`,
        },
        timeComplexity: 'O(H)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Inserting at a leaf preserves all existing ancestor inequalities.', te: 'Leaf వద్ద insert చేయడం వల్ల పాత BST నియమాలు మారవు.' },
      },
    },
    codeExplanation: [
      { line: 'if (!cur->left) { cur->left = new TreeNode(val); break; }', explanation: { en: 'Attaches new leaf directly without rebuilding upper nodes.', te: 'కొత్త node ను నేరుగా leaf వద్ద జత చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'root = [4,2,7], val = 5',
      headers: ['cur', 'val < cur->val?', 'Action'],
      rows: [
        ['4', 'No (5 > 4)', 'go right to 7'],
        ['7', 'Yes (5 < 7)', '7->left is null → attach 5'],
      ],
      summary: { en: '5 inserted as left child of 7.', te: '5 అనేది 7 కు ఎడమవైపు చేర్చబడింది.' },
    },
    complexity: {
      time: 'O(H)',
      timeReason: { en: 'Walks down one path of height H.', te: 'H ఎత్తు గల ఒకే మార్గంలో వెళ్తుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Iterative pointer traversal.', te: 'Iterative traversal కు O(1) space.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty tree (`root == nullptr`) → returns `new TreeNode(val)`.', te: 'ఖాళీ tree కు కొత్త node root అవుతుంది.' }],
      commonMistakes: [{ en: 'Trying to rebalance the tree when not asked.', te: 'అడగకపోయినా AVL rotation చేయడానికి ప్రయత్నించడం.' }],
      observations: [{ en: 'Leaf insertion is always valid in a standard BST.', te: 'Standard BST లో leaf insertion ఎప్పుడూ సరైనది.' }],
      relatedPatterns: ['Search in BST', 'Delete Node in BST'],
      followUps: [{ en: 'Implement `deleteNode(root, key)` in BST.', te: 'BST లో `deleteNode` రాయండి.' }],
    },
    relatedProblemIds: ['a2z-14-2', 'a2z-14-3'],
  },

  {
    id: 'a2z-15-3',
    order: 3,
    title: 'Number of Islands',
    topicId: 'graphs',
    subtopic: 'Problems on BFS/DFS',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/number-of-islands/',
    tags: ['Graphs', 'DFS', 'BFS', 'Matrix'],
    prerequisites: ['graphs'],
    statement: {
      summary: {
        en: 'Given an `m × n` 2D binary grid where `\'1\'` is land and `\'0\'` is water, return the number of islands (connected components of `\'1\'`s connected 4-directionally).',
        te: '`\'1\'` (నేల) మరియు `\'0\'` (నీరు) ఉన్న `m × n` grid లో మొత్తం ద్వీపాల (connected components) సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'm × n char grid.', te: 'm × n char grid.' },
      find: { en: 'Number of islands.', te: 'ద్వీపాల సంఖ్య.' },
      inputFormat: 'grid with 1s and 0s',
      outputFormat: 'Integer island count',
      constraints: ['1 <= m, n <= 300'],
      examples: [{ input: '3 islands of 1s separated by 0s', output: '3', explanation: { en: 'Each DFS flood-fills one entire island.', te: 'ప్రతి DFS ఒక మొత్తం ద్వీపాన్ని మార్క్ చేస్తుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use a separate `visited[m][n]` matrix with DFS/BFS.', te: 'విడిగా `visited[m][n]` matrix వాడి DFS చేయండి.' },
        logic: { en: 'O(m·n) time, O(m·n) visited matrix.', te: 'O(m·n) time మరియు visited matrix.' },
        algorithm: ['Scan grid; if 1 && !vis: count++, dfs'],
        cppCode: `// Using separate vis[m][n] avoids mutating input grid`,
        codeByLang: {
          cpp: `// Using separate vis[m][n] avoids mutating input grid`,
          java: `// Using separate vis[m][n] avoids mutating input grid`,
          python: `# Using separate vis[m][n] avoids mutating input grid`,
          javascript: `// Using separate vis[m][n] avoids mutating input grid`,
        },
        timeComplexity: 'O(m · n)',
        spaceComplexity: 'O(m · n)',
      },
      betterNote: {
        en: 'In-place flood-fill (`grid[r][c] = \'0\'`) avoids allocating a separate `visited` matrix.',
        te: 'నేరుగా `grid[r][c] = \'0\'` గా మార్చడం వల్ల అదనపు `visited` matrix అవసరం లేదు.',
      },
      optimal: {
        intuition: { en: 'Scan every cell: whenever you hit land `\'1\'`, increment `islands++` and sink the entire connected island to `\'0\'` via DFS/BFS!', te: 'ప్రతి cell చూస్తూ `\'1\'` కనిపించగానే `islands++` చేసి, DFS తో ఆ ద్వీపాన్నంతా `\'0\'` గా మార్చేయండి!' },
        logic: { en: '4-directional DFS sinking connected `\'1\'`s.', te: '4 దిశల్లో DFS నడపండి.' },
        algorithm: ['For r, c: if grid[r][c]==\'1\': islands++; dfs(r, c)'],
        cppCode: `void sink(int r, int c, vector<vector<char>>& g) {
    if (r < 0 || r >= (int)g.size() || c < 0 || c >= (int)g[0].size() || g[r][c] != '1') return;
    g[r][c] = '0';
    sink(r + 1, c, g); sink(r - 1, c, g);
    sink(r, c + 1, g); sink(r, c - 1, g);
}
int numIslands(vector<vector<char>>& grid) {
    int islands = 0;
    for (int r = 0; r < (int)grid.size(); r++)
        for (int c = 0; c < (int)grid[0].size(); c++)
            if (grid[r][c] == '1') { islands++; sink(r, c, grid); }
    return islands;
}`,
        codeByLang: {
          cpp: `void sink(int r, int c, vector<vector<char>>& g) {
    if (r < 0 || r >= (int)g.size() || c < 0 || c >= (int)g[0].size() || g[r][c] != '1') return;
    g[r][c] = '0';
    sink(r + 1, c, g); sink(r - 1, c, g);
    sink(r, c + 1, g); sink(r, c - 1, g);
}
int numIslands(vector<vector<char>>& grid) {
    int islands = 0;
    for (int r = 0; r < (int)grid.size(); r++)
        for (int c = 0; c < (int)grid[0].size(); c++)
            if (grid[r][c] == '1') { islands++; sink(r, c, grid); }
    return islands;
}`,
          java: `public int numIslands(char[][] grid) {
    int islands = 0;
    for (int r = 0; r < grid.length; r++)
        for (int c = 0; c < grid[0].length; c++)
            if (grid[r][c] == '1') { islands++; sink(r, c, grid); }
    return islands;
}
private void sink(int r, int c, char[][] g) {
    if (r < 0 || r >= g.length || c < 0 || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';
    sink(r + 1, c, g); sink(r - 1, c, g); sink(r, c + 1, g); sink(r, c - 1, g);
}`,
          python: `def numIslands(grid: list[list[str]]) -> int:
    m, n, islands = len(grid), len(grid[0]), 0
    def sink(r: int, c: int) -> None:
        if r < 0 or r >= m or c < 0 or c >= n or grid[r][c] != '1': return
        grid[r][c] = '0'
        sink(r+1, c); sink(r-1, c); sink(r, c+1); sink(r, c-1)
    for r in range(m):
        for c in range(n):
            if grid[r][c] == '1':
                islands += 1; sink(r, c)
    return islands`,
          javascript: `function numIslands(grid) {
  const m = grid.length, n = grid[0].length;
  let islands = 0;
  function sink(r, c) {
    if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  }
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (grid[r][c] === '1') { islands++; sink(r, c); }
  return islands;
}`,
        },
        timeComplexity: 'O(m · n)',
        spaceComplexity: 'O(m · n) worst-case recursion stack',
        correctnessProof: { en: 'Each land cell is visited and sunk to `\'0\'` once, counting each connected component exactly once.', te: 'ప్రతి నేల cell ఒక్కసారి మాత్రమే సందర్శించబడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'g[r][c] = \'0\';', explanation: { en: 'Marks cell visited immediately to prevent infinite recursion.', te: 'Infinite recursion రాకుండా వెంటనే `\'0\'` గా మారుస్తుంది.' } },
    ],
    dryRun: {
      input: '2x2 grid [["1","0"],["0","1"]]',
      headers: ['(r,c)', 'Action', 'islands'],
      rows: [
        ['(0,0)', 'sink(0,0)', '1'],
        ['(1,1)', 'sink(1,1)', '2'],
      ],
      summary: { en: 'Returns 2 islands.', te: '2 ద్వీపాలు return అవుతాయి.' },
    },
    complexity: {
      time: 'O(m · n)',
      timeReason: { en: 'Each cell visited at most a constant number of times.', te: 'ప్రతి cell గరిష్టంగా స్థిరసార్లు మాత్రమే చూస్తుంది.' },
      space: 'O(m · n)',
      spaceReason: { en: 'Worst-case DFS stack on snake-shaped island.', te: 'Snake లాంటి ద్వీపానికి recursion stack.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All 0s → 0; all 1s → 1.', te: 'అన్నీ 0లైతే 0; అన్నీ 1లైతే 1.' }],
      commonMistakes: [{ en: 'Using 8 directions instead of 4.', te: '4 దిశలకు బదులు 8 దిశలు వాడటం.' }],
      observations: [{ en: 'BFS avoids deep recursion stack overflow on huge grids.', te: 'పెద్ద grids పై BFS stack overflow ను నివారిస్తుంది.' }],
      relatedPatterns: ['Number of Provinces', 'Max Area of Island'],
      followUps: [{ en: 'Find the area of the largest island.', te: 'అతి పెద్ద ద్వీపం వైశాల్యం కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-15-1', 'a2z-15-2'],
  },

  {
    id: 'a2z-15-4',
    order: 4,
    title: 'Course Schedule (Cycle Detection / Kahn’s Topo Sort)',
    topicId: 'graphs',
    subtopic: 'Topological Sort',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/course-schedule/',
    tags: ['Graphs', 'Topological Sort', 'BFS', 'Kahn Algorithm'],
    prerequisites: ['graphs'],
    statement: {
      summary: {
        en: 'There are `numCourses` courses (`0..n-1`) and prerequisite pairs `[a, b]` meaning you must take `b` before `a`. Return `true` if you can finish all courses (i.e., no cycle in the directed graph).',
        te: '`numCourses` కోర్సులు మరియు `[a, b]` (a కంటే ముందు b తీసుకోవాలి) నియమాలు ఇచ్చినప్పుడు, అన్ని కోర్సులు పూర్తి చేయగలమో లేదో (directed graph లో cycle లేదని) తనిఖీ చేయండి.',
      },
      given: { en: 'numCourses and prerequisites edges.', te: 'numCourses మరియు prerequisites.' },
      find: { en: 'true if DAG (no cycle), else false.', te: 'Cycle లేకపోతే true, ఉంటే false.' },
      inputFormat: 'numCourses = 2, prerequisites = [[1,0]]',
      outputFormat: 'true',
      constraints: ['1 <= numCourses <= 2000'],
      examples: [{ input: 'numCourses=2, [[1,0],[0,1]]', output: 'false', explanation: { en: 'Cycle 0 → 1 → 0 makes it impossible.', te: '0 → 1 → 0 cycle వల్ల సాధ్యం కాదు.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: '3-state DFS (`0=unvisited, 1=visiting, 2=visited`) to detect back-edges.', te: '3-state DFS తో back-edge ఉందో లేదో చూడండి.' },
        logic: { en: 'If DFS hits a node in state `1`, a cycle exists.', te: 'State `1` ఉన్న node కనిపిస్తే cycle ఉన్నట్లు.' },
        algorithm: ['DFS with vis[u]=1 on enter, vis[u]=2 on exit'],
        cppCode: `bool hasCycleDFS(int u, vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1;
    for (int v : adj[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && hasCycleDFS(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}`,
        codeByLang: {
          cpp: `bool hasCycleDFS(int u, vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1;
    for (int v : adj[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && hasCycleDFS(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}`,
          java: `boolean hasCycleDFS(int u, List<List<Integer>> adj, int[] state) {
    state[u] = 1;
    for (int v : adj.get(u)) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && hasCycleDFS(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}`,
          python: `def has_cycle_dfs(u, adj, state):
    state[u] = 1
    for v in adj[u]:
        if state[v] == 1: return True
        if state[v] == 0 and has_cycle_dfs(v, adj, state): return True
    state[u] = 2
    return False`,
          javascript: `function hasCycleDFS(u, adj, state) {
  state[u] = 1;
  for (const v of adj[u]) {
    if (state[v] === 1) return true;
    if (state[v] === 0 && hasCycleDFS(v, adj, state)) return true;
  }
  state[u] = 2;
  return false;
}`,
        },
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
      },
      betterNote: {
        en: 'Kahn’s Algorithm (BFS Topological Sort) is iterative and directly produces a valid course order.',
        te: 'Kahn’s Algorithm (BFS Topo Sort) నేరుగా కోర్సుల క్రమాన్ని కూడా ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Build directed edges `b -> a` and track `indegree[a]`. Enqueue all courses with `indegree == 0`, pop them, and decrement neighbors’ indegrees. All courses finish iff `processed == numCourses`!', te: '`b -> a` edges మరియు `indegree` నిర్మించి, `indegree == 0` ఉన్న కోర్సులతో BFS నడపండి. మొత్తం `processed == numCourses` అయితే true!' },
        logic: { en: 'Kahn’s BFS Topological Sort.', te: 'Kahn’s BFS Topological Sort.' },
        algorithm: ['Build adj & indegree', 'Push all indegree==0 to queue', 'BFS decrementing indegrees; count popped nodes', 'return count == numCourses'],
        cppCode: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> indeg(numCourses, 0);
    for (auto& p : prerequisites) {
        adj[p[1]].push_back(p[0]);
        indeg[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.push(i);
    int done = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        done++;
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    return done == numCourses;
}`,
        codeByLang: {
          cpp: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> indeg(numCourses, 0);
    for (auto& p : prerequisites) {
        adj[p[1]].push_back(p[0]);
        indeg[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.push(i);
    int done = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        done++;
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    return done == numCourses;
}`,
          java: `public boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    int[] indeg = new int[numCourses];
    for (int[] p : prerequisites) { adj.get(p[1]).add(p[0]); indeg[p[0]]++; }
    Queue<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.offer(i);
    int done = 0;
    while (!q.isEmpty()) {
        int u = q.poll(); done++;
        for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);
    }
    return done == numCourses;
}`,
          python: `from collections import deque
def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    adj = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for a, b in prerequisites:
        adj[b].append(a); indeg[a] += 1
    q = deque(i for i in range(numCourses) if indeg[i] == 0)
    done = 0
    while q:
        u = q.popleft(); done += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return done == numCourses`,
          javascript: `function canFinish(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indeg = new Array(numCourses).fill(0);
  for (const [a, b] of prerequisites) { adj[b].push(a); indeg[a]++; }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  let done = 0;
  while (q.length) {
    const u = q.shift(); done++;
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return done === numCourses;
}`,
        },
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
        correctnessProof: { en: 'A directed graph is a DAG iff Kahn’s algorithm processes all V vertices.', te: 'Cycle లేని graph లో మాత్రమే అన్ని V vertices ప్రాసెస్ అవుతాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (--indeg[v] == 0) q.push(v);', explanation: { en: 'Course `v` becomes unlocked once all its prerequisites are completed.', te: 'అన్ని prerequisites పూర్తవగానే `v` queue లోకి వస్తుంది.' } },
    ],
    dryRun: {
      input: 'n=2, [[1,0]]',
      headers: ['Queue', 'done', 'indeg'],
      rows: [
        ['[0]', '0', '[0, 1]'],
        ['[1]', '1', '[0, 0]'],
        ['[]', '2', 'done == 2 → true'],
      ],
      summary: { en: 'Returns true.', te: 'True return అవుతుంది.' },
    },
    complexity: {
      time: 'O(V + E)',
      timeReason: { en: 'Each vertex and edge processed once.', te: 'ప్రతి vertex మరియు edge ఒక్కసారి ప్రాసెస్ అవుతాయి.' },
      space: 'O(V + E)',
      spaceReason: { en: 'Adjacency list, indegree array, queue.', te: 'Adjacency list మరియు queue.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty prerequisites → true.', te: 'Prerequisites లేకపోతే true.' }],
      commonMistakes: [{ en: 'Reversing edge direction (`a -> b` vs `b -> a`).', te: 'Edge దిశను తప్పుగా రాయడం.' }],
      observations: [{ en: 'Course Schedule II simply returns the popped `order` array.', te: 'Course Schedule II లో popped order return చేస్తాము.' }],
      relatedPatterns: ['Course Schedule II', 'Alien Dictionary'],
      followUps: [{ en: 'Return the actual topological order (Course Schedule II).', te: 'కోర్సుల క్రమాన్ని return చేయండి.' }],
    },
    relatedProblemIds: ['a2z-15-1', 'a2z-15-5'],
  },

  {
    id: 'a2z-15-5',
    order: 5,
    title: 'Network Delay Time (Dijkstra’s Algorithm)',
    topicId: 'graphs',
    subtopic: 'Shortest Path Algorithms',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/network-delay-time/',
    tags: ['Graphs', 'Dijkstra', 'Heaps'],
    prerequisites: ['graphs', 'heaps'],
    statement: {
      summary: {
        en: 'Given `times[i] = [u, v, w]` (directed weighted edges), `n` nodes (`1..n`), and source `k`, return the minimum time for all `n` nodes to receive the signal from `k`, or `-1` if unreachable.',
        te: 'Directed weighted graph లో `k` నుండి అన్ని `n` nodes కు సిగ్నల్ చేరడానికి పట్టే కనీస సమయాన్ని Dijkstra’s algorithm తో కనుగొనండి (చేరలేకపోతే `-1`).',
      },
      given: { en: 'Directed weighted edges times, n, source k.', te: 'Edges times, n, source k.' },
      find: { en: 'Max of shortest distances from k, or -1.', te: 'అన్ని shortest paths లో గరిష్ట దూరం, లేదా -1.' },
      inputFormat: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2',
      outputFormat: '2',
      constraints: ['1 <= n <= 100', '0 <= w <= 100'],
      examples: [{ input: 'n=4, k=2', output: '2', explanation: { en: 'Distances: 2→0, 1→1, 3→1, 4→2. Max = 2.', te: 'గరిష్ట దూరం 2.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Bellman-Ford relaxing all E edges `n - 1` times.', te: 'Bellman-Ford తో `n - 1` సార్లు అన్ని edges ను relax చేయండి.' },
        logic: { en: 'O(V · E) time.', te: 'O(V · E) సమయం.' },
        algorithm: ['dist[k]=0', 'Repeat n-1 times: relax all edges'],
        cppCode: `int networkDelayBF(vector<vector<int>>& times, int n, int k) {
    vector<int> dist(n + 1, 1e9); dist[k] = 0;
    for (int i = 1; i < n; i++)
        for (auto& e : times)
            if (dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
    int mx = *max_element(dist.begin() + 1, dist.end());
    return mx >= 1e9 ? -1 : mx;
}`,
        codeByLang: {
          cpp: `int networkDelayBF(vector<vector<int>>& times, int n, int k) {
    vector<int> dist(n + 1, 1e9); dist[k] = 0;
    for (int i = 1; i < n; i++)
        for (auto& e : times)
            if (dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
    int mx = *max_element(dist.begin() + 1, dist.end());
    return mx >= 1e9 ? -1 : mx;
}`,
          java: `int networkDelayBF(int[][] times, int n, int k) {
    int[] dist = new int[n + 1]; Arrays.fill(dist, 1_000_000_000); dist[k] = 0;
    for (int i = 1; i < n; i++)
        for (int[] e : times)
            if (dist[e[0]] + e[2] < dist[e[1]]) dist[e[1]] = dist[e[0]] + e[2];
    int mx = 0;
    for (int i = 1; i <= n; i++) mx = Math.max(mx, dist[i]);
    return mx >= 1_000_000_000 ? -1 : mx;
}`,
          python: `def network_delay_bf(times, n, k):
    dist = [10**9] * (n + 1); dist[k] = 0
    for _ in range(n - 1):
        for u, v, w in times:
            if dist[u] + w < dist[v]: dist[v] = dist[u] + w
    mx = max(dist[1:])
    return -1 if mx >= 10**9 else mx`,
          javascript: `function networkDelayBF(times, n, k) {
  const dist = Array(n + 1).fill(1e9); dist[k] = 0;
  for (let i = 1; i < n; i++)
    for (const [u, v, w] of times)
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
  const mx = Math.max(...dist.slice(1));
  return mx >= 1e9 ? -1 : mx;
}`,
        },
        timeComplexity: 'O(V · E)',
        spaceComplexity: 'O(V)',
      },
      betterNote: {
        en: 'Dijkstra’s Algorithm with a Min-Heap solves non-negative weighted shortest paths in O((V + E) log V).',
        te: 'Min-Heap తో Dijkstra O((V + E) log V) లో పరిష్కరిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Because all weights `w >= 0`, greedily pop the closest unfinalized node `(d, u)` from a Min-Heap and relax its outgoing edges!', te: 'అన్ని weights `>= 0` కాబట్టి Min-Heap నుండి అతి దగ్గరి node ను తీసి దాని edges ను relax చేయండి!' },
        logic: { en: 'Skip stale pairs (`if (d > dist[u]) continue;`), then return `max(dist[1..n])` or `-1`.', te: '`if (d > dist[u]) continue;` తో పాత entries ను వదిలేయండి.' },
        algorithm: ['Build adj[u] -> (v, w)', 'dist(n+1, INF); dist[k]=0; pq.push({0, k})', 'Relax edges', 'Return max dist or -1'],
        cppCode: `int networkDelayTime(vector<vector<int>>& times, int n, int k) {
    vector<vector<pair<int,int>>> adj(n + 1);
    for (auto& e : times) adj[e[0]].push_back({e[1], e[2]});
    vector<int> dist(n + 1, 1e9);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[k] = 0; pq.push({0, k});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    int mx = *max_element(dist.begin() + 1, dist.end());
    return mx >= 1e9 ? -1 : mx;
}`,
        codeByLang: {
          cpp: `int networkDelayTime(vector<vector<int>>& times, int n, int k) {
    vector<vector<pair<int,int>>> adj(n + 1);
    for (auto& e : times) adj[e[0]].push_back({e[1], e[2]});
    vector<int> dist(n + 1, 1e9);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[k] = 0; pq.push({0, k});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    int mx = *max_element(dist.begin() + 1, dist.end());
    return mx >= 1e9 ? -1 : mx;
}`,
          java: `public int networkDelayTime(int[][] times, int n, int k) {
    List<List<int[]>> adj = new ArrayList<>();
    for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
    for (int[] e : times) adj.get(e[0]).add(new int[]{e[1], e[2]});
    int[] dist = new int[n + 1]; Arrays.fill(dist, Integer.MAX_VALUE);
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    dist[k] = 0; pq.offer(new int[]{0, k});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int d = cur[0], u = cur[1];
        if (d > dist[u]) continue;
        for (int[] e : adj.get(u)) {
            if (d + e[1] < dist[e[0]]) {
                dist[e[0]] = d + e[1];
                pq.offer(new int[]{dist[e[0]], e[0]});
            }
        }
    }
    int mx = 0;
    for (int i = 1; i <= n; i++) { if (dist[i] == Integer.MAX_VALUE) return -1; mx = Math.max(mx, dist[i]); }
    return mx;
}`,
          python: `import heapq
def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times: adj[u].append((v, w))
    dist = [float('inf')] * (n + 1); dist[k] = 0
    pq = [(0, k)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    mx = max(dist[1:])
    return -1 if mx == float('inf') else mx`,
          javascript: `function networkDelayTime(times, n, k) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) adj[u].push([v, w]);
  const dist = Array(n + 1).fill(Infinity); dist[k] = 0;
  const pq = [[0, k]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
    }
  }
  const mx = Math.max(...dist.slice(1));
  return mx === Infinity ? -1 : mx;
}`,
        },
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V + E)',
        correctnessProof: { en: 'With non-negative edge weights, the minimum unvisited vertex’s distance cannot be further reduced.', te: 'Negative weights లేనప్పుడు కనిష్ట దూరం ఉన్న vertex దూరం మారదు.' },
      },
    },
    codeExplanation: [
      { line: 'if (d > dist[u]) continue;', explanation: { en: 'Ignores outdated entries in the priority queue.', te: 'Priority queue లోని పాత విలువలను దాటవేస్తుంది.' } },
    ],
    dryRun: {
      input: 'times=[[2,1,1],[2,3,1],[3,4,1]], n=4, k=2',
      headers: ['Popped (d, u)', 'dist[1..4]'],
      rows: [
        ['(0, 2)', '[inf, 0, inf, inf]'],
        ['(1, 1), (1, 3)', '[1, 0, 1, 2]'],
        ['(2, 4)', 'max = 2'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O((V + E) log V)',
      timeReason: { en: 'Each edge relaxes at most once into the Min-Heap.', te: 'ప్రతి edge గరిష్టంగా ఒక్కసారి Min-Heap లోకి వెళ్తుంది.' },
      space: 'O(V + E)',
      spaceReason: { en: 'Adjacency list + distance array + heap.', te: 'Adjacency list మరియు heap.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Disconnected node → `dist[i] == INF` → return -1.', te: 'ఏదైనా node కు చేరలేకపోతే -1.' }],
      commonMistakes: [{ en: 'Using Dijkstra on graphs with negative edge weights.', te: 'Negative weights ఉన్నప్పుడు Dijkstra వాడటం.' }],
      observations: [{ en: 'For negative weights, use Bellman-Ford.', te: 'Negative weights కు Bellman-Ford వాడాలి.' }],
      relatedPatterns: ['Cheapest Flights Within K Stops', 'Path With Minimum Effort'],
      followUps: [{ en: 'What if at most K stops are allowed? Use BFS/Bellman-Ford for K+1 rounds.', te: 'గరిష్టంగా K stops ఉంటే Bellman-Ford K+1 సార్లు నడపండి.' }],
    },
    relatedProblemIds: ['a2z-15-4'],
  },

  {
    id: 'a2z-16-4',
    order: 4,
    title: 'Unique Paths (Grid DP)',
    topicId: 'dp',
    subtopic: '2D / Grid DP',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/unique-paths/',
    tags: ['Dynamic Programming', 'Grid DP', 'Math'],
    prerequisites: ['dp'],
    statement: {
      summary: {
        en: 'A robot is at the top-left `(0, 0)` of an `m × n` grid and can only move Right or Down. How many unique paths reach the bottom-right `(m-1, n-1)`?',
        te: '`m × n` grid లో `(0, 0)` నుండి కేవలం కుడివైపు లేదా కిందకు మాత్రమే కదులుతూ `(m-1, n-1)` కు చేరుకోవడానికి మొత్తం ఎన్ని మార్గాలు ఉన్నాయి?',
      },
      given: { en: 'Grid dimensions m and n.', te: 'Grid పరిమాణం m మరియు n.' },
      find: { en: 'Total unique paths.', te: 'మొత్తం మార్గాల సంఖ్య.' },
      inputFormat: 'm = 3, n = 7',
      outputFormat: '28',
      constraints: ['1 <= m, n <= 100'],
      examples: [{ input: 'm = 3, n = 2', output: '3', explanation: { en: 'R→D→D, D→D→R, D→R→D.', te: '3 మార్గాలు.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Recursive `paths(r, c) = paths(r-1, c) + paths(r, c-1)`.', te: 'Recursion తో పై నుండి మరియు ఎడమ నుండి మార్గాలను కలపండి.' },
        logic: { en: 'O(2^(m+n)) recursion.', te: 'O(2^(m+n)) సమయం.' },
        algorithm: ['if r==0 && c==0 return 1', 'if r<0 || c<0 return 0', 'return up + left'],
        cppCode: `int pathsBrute(int r, int c) {
    if (r == 0 && c == 0) return 1;
    if (r < 0 || c < 0) return 0;
    return pathsBrute(r - 1, c) + pathsBrute(r, c - 1);
}`,
        codeByLang: {
          cpp: `int pathsBrute(int r, int c) {
    if (r == 0 && c == 0) return 1;
    if (r < 0 || c < 0) return 0;
    return pathsBrute(r - 1, c) + pathsBrute(r, c - 1);
}`,
          java: `int pathsBrute(int r, int c) {
    if (r == 0 && c == 0) return 1;
    if (r < 0 || c < 0) return 0;
    return pathsBrute(r - 1, c) + pathsBrute(r, c - 1);
}`,
          python: `def paths_brute(r: int, c: int) -> int:
    if r == 0 and c == 0: return 1
    if r < 0 or c < 0: return 0
    return paths_brute(r - 1, c) + paths_brute(r, c - 1)`,
          javascript: `function pathsBrute(r, c) {
  if (r === 0 && c === 0) return 1;
  if (r < 0 || c < 0) return 0;
  return pathsBrute(r - 1, c) + pathsBrute(r, c - 1);
}`,
        },
        timeComplexity: 'O(2^(m+n))',
        spaceComplexity: 'O(m + n)',
      },
      betterNote: {
        en: '1D space-optimized DP computes all paths in O(m · n) time and O(n) space.',
        te: '1D DP తో O(m · n) time మరియు O(n) space లభిస్తాయి.',
      },
      optimal: {
        intuition: { en: 'Use a single 1D array `dp(n, 1)`. For each row `r = 1..m-1` and col `c = 1..n-1`, `dp[c] += dp[c - 1]` (adding `up` + `left` in-place)!', te: '`dp(n, 1)` array తీసుకుని ప్రతి అడ్డు వరుసలో `dp[c] += dp[c - 1]` చేయండి!' },
        logic: { en: '1D DP in O(m·n) time and O(n) space.', te: 'O(m·n) సమయం, O(n) space.' },
        algorithm: ['dp(n, 1)', 'For r=1..m-1: for c=1..n-1: dp[c] += dp[c-1]', 'return dp[n-1]'],
        cppCode: `int uniquePaths(int m, int n) {
    vector<int> dp(n, 1);
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            dp[c] += dp[c - 1];
        }
    }
    return dp[n - 1];
}`,
        codeByLang: {
          cpp: `int uniquePaths(int m, int n) {
    vector<int> dp(n, 1);
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            dp[c] += dp[c - 1];
        }
    }
    return dp[n - 1];
}`,
          java: `public int uniquePaths(int m, int n) {
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    for (int r = 1; r < m; r++)
        for (int c = 1; c < n; c++) dp[c] += dp[c - 1];
    return dp[n - 1];
}`,
          python: `def uniquePaths(m: int, n: int) -> int:
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[-1]`,
          javascript: `function uniquePaths(m, n) {
  const dp = new Array(n).fill(1);
  for (let r = 1; r < m; r++)
    for (let c = 1; c < n; c++) dp[c] += dp[c - 1];
  return dp[n - 1];
}`,
        },
        timeComplexity: 'O(m · n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: '`dp[c]` before update is the cell above, and `dp[c-1]` after update is the cell to the left.', te: 'Update కు ముందు `dp[c]` పై గడి, update తర్వాత `dp[c-1]` ఎడమ గడి విలువను సూచిస్తాయి.' },
      },
    },
    codeExplanation: [
      { line: 'dp[c] += dp[c - 1];', explanation: { en: 'Combines paths from top (`dp[c]`) and left (`dp[c - 1]`).', te: 'పై నుండి (`dp[c]`) మరియు ఎడమ నుండి (`dp[c - 1]`) వచ్చే మార్గాలను కలుపుతుంది.' } },
    ],
    dryRun: {
      input: 'm = 3, n = 3',
      headers: ['Row', 'dp[0..2]'],
      rows: [
        ['0', '[1, 1, 1]'],
        ['1', '[1, 2, 3]'],
        ['2', '[1, 3, 6] → return 6'],
      ],
      summary: { en: 'Returns 6.', te: '6 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(m · n)',
      timeReason: { en: 'Visits each grid cell once.', te: 'ప్రతి గడిని ఒక్కసారి మాత్రమే చూస్తుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Single row of size n.', te: 'n పరిమాణం గల ఒకే row.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '1 × n or m × 1 → 1 path.', te: '1 × n లేదా m × 1 కు 1 మార్గం.' }],
      commonMistakes: [{ en: 'Initializing row 0 to 0 instead of 1.', te: 'Row 0 ను 1 కు బదులు 0 తో initialize చేయడం.' }],
      observations: [{ en: 'Combinatorics formula: `C(m + n - 2, m - 1)` runs in O(min(m, n)) time and O(1) space.', te: 'Combinatorics `C(m+n-2, m-1)` O(1) space ఇస్తుంది.' }],
      relatedPatterns: ['Unique Paths II (Obstacles)', 'Minimum Path Sum'],
      followUps: [{ en: 'What if obstacles exist? Set `dp[c] = 0` at obstacle cells.', te: 'అడ్డంకులు ఉంటే ఆ గడి వద్ద `dp[c] = 0` పెట్టండి.' }],
    },
    relatedProblemIds: ['a2z-16-1', 'a2z-16-5'],
  },

  {
    id: 'a2z-16-5',
    order: 5,
    title: 'Partition Equal Subset Sum (0/1 Knapsack)',
    topicId: 'dp',
    subtopic: 'Subsequences DP',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/',
    tags: ['Dynamic Programming', '0/1 Knapsack', 'Subsets'],
    prerequisites: ['dp'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, return `true` if you can partition the array into two subsets such that the sum of elements in both subsets is equal.',
        te: 'పూర్ణాంకాల array `nums` ను సమాన మొత్తం గల రెండు subsets గా విభజించగలమో లేదో చెప్పండి.',
      },
      given: { en: 'Positive integer array nums.', te: 'Array nums.' },
      find: { en: 'true if equal-sum partition exists, else false.', te: 'సమాన మొత్తం గల subsets సాధ్యమైతే true.' },
      inputFormat: 'nums = [1, 5, 11, 5]',
      outputFormat: 'true',
      constraints: ['1 <= nums.length <= 200', '1 <= nums[i] <= 100'],
      examples: [{ input: '[1,5,11,5]', output: 'true', explanation: { en: '[1,5,5] and [11] both sum to 11.', te: '[1,5,5] మరియు [11] రెండూ 11 ఇస్తాయి.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check if any subset sums to `total / 2` via recursion.', te: '`total / 2` మొత్తం వచ్చే subset ఉందో లేదో recursion తో చూడండి.' },
        logic: { en: 'O(2^n) subset search.', te: 'O(2^n) సమయం.' },
        algorithm: ['If total is odd return false', 'Pick/Not-Pick recursion for target = total/2'],
        cppCode: `bool canPartBrute(int i, int rem, vector<int>& nums) {
    if (rem == 0) return true;
    if (i == (int)nums.size() || rem < 0) return false;
    return canPartBrute(i + 1, rem - nums[i], nums) || canPartBrute(i + 1, rem, nums);
}`,
        codeByLang: {
          cpp: `bool canPartBrute(int i, int rem, vector<int>& nums) {
    if (rem == 0) return true;
    if (i == (int)nums.size() || rem < 0) return false;
    return canPartBrute(i + 1, rem - nums[i], nums) || canPartBrute(i + 1, rem, nums);
}`,
          java: `boolean canPartBrute(int i, int rem, int[] nums) {
    if (rem == 0) return true;
    if (i == nums.length || rem < 0) return false;
    return canPartBrute(i + 1, rem - nums[i], nums) || canPartBrute(i + 1, rem, nums);
}`,
          python: `def can_part_brute(i: int, rem: int, nums: list[int]) -> bool:
    if rem == 0: return True
    if i == len(nums) or rem < 0: return False
    return can_part_brute(i + 1, rem - nums[i], nums) or can_part_brute(i + 1, rem, nums)`,
          javascript: `function canPartBrute(i, rem, nums) {
  if (rem === 0) return true;
  if (i === nums.length || rem < 0) return false;
  return canPartBrute(i + 1, rem - nums[i], nums) || canPartBrute(i + 1, rem, nums);
}`,
        },
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: '1D 0/1 Knapsack DP checks subset sum `total / 2` in O(n · target) time and O(target) space.',
        te: '1D 0/1 Knapsack DP O(n · target) time మరియు O(target) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'If `total` is odd, return `false`. Otherwise, check if a subset sums to `target = total / 2` using 1D boolean DP `dp[s]` iterated BACKWARDS (`s = target` down to `x`)!', te: '`total` బేసి సంఖ్య అయితే `false`. సరి సంఖ్య అయితే `target = total / 2` కోసం `dp[s]` ను వెనుక నుండి (`target` నుండి `x` వరకు) లెక్కించండి!' },
        logic: { en: 'Backward loop ensures each element `x` is used at most once.', te: 'వెనుక నుండి loop వల్ల ప్రతి element ఒక్కసారి మాత్రమే వాడబడుతుంది.' },
        algorithm: ['if total % 2 != 0 return false', 'target = total / 2; dp(target+1, false); dp[0] = true', 'for x in nums: for s=target down to x: dp[s] = dp[s] || dp[s-x]', 'return dp[target]'],
        cppCode: `bool canPartition(vector<int>& nums) {
    int total = accumulate(nums.begin(), nums.end(), 0);
    if (total % 2 != 0) return false;
    int target = total / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;
    for (int x : nums) {
        for (int s = target; s >= x; s--) {
            dp[s] = dp[s] || dp[s - x];
        }
    }
    return dp[target];
}`,
        codeByLang: {
          cpp: `bool canPartition(vector<int>& nums) {
    int total = accumulate(nums.begin(), nums.end(), 0);
    if (total % 2 != 0) return false;
    int target = total / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;
    for (int x : nums) {
        for (int s = target; s >= x; s--) {
            dp[s] = dp[s] || dp[s - x];
        }
    }
    return dp[target];
}`,
          java: `public boolean canPartition(int[] nums) {
    int total = 0; for (int x : nums) total += x;
    if (total % 2 != 0) return false;
    int target = total / 2;
    boolean[] dp = new boolean[target + 1]; dp[0] = true;
    for (int x : nums)
        for (int s = target; s >= x; s--) dp[s] = dp[s] || dp[s - x];
    return dp[target];
}`,
          python: `def canPartition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 != 0: return False
    target = total // 2
    dp = [False] * (target + 1); dp[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            dp[s] = dp[s] or dp[s - x]
    return dp[target]`,
          javascript: `function canPartition(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp = new Array(target + 1).fill(false); dp[0] = true;
  for (const x of nums)
    for (let s = target; s >= x; s--) dp[s] = dp[s] || dp[s - x];
  return dp[target];
}`,
        },
        timeComplexity: 'O(n · target)',
        spaceComplexity: 'O(target)',
        correctnessProof: { en: 'If one subset sums to `total / 2`, the complement automatically sums to `total / 2`.', te: 'ఒక subset మొత్తం `total / 2` అయితే మిగిలినది కూడా `total / 2` అవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'for (int s = target; s >= x; s--)', explanation: { en: 'Reverse iteration prevents reusing the same element `x` multiple times.', te: 'వెనుక నుండి loop రాయడం వల్ల `x` మళ్ళీ మళ్ళీ వాడబడదు.' } },
    ],
    dryRun: {
      input: '[1, 5, 11, 5], target = 11',
      headers: ['x', 'True sums in dp'],
      rows: [
        ['init', '{0}'],
        ['1', '{0, 1}'],
        ['5', '{0, 1, 5, 6}'],
        ['11', '{0, 1, 5, 6, 11} → true'],
      ],
      summary: { en: 'dp[11] becomes true.', te: 'dp[11] true అవుతుంది.' },
    },
    complexity: {
      time: 'O(n · target)',
      timeReason: { en: 'Outer n items × inner target iterations.', te: 'n × target iterations.' },
      space: 'O(target)',
      spaceReason: { en: '1D boolean array of size target + 1.', te: 'target + 1 size array.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Odd total sum → immediately false.', te: 'మొత్తం బేసి సంఖ్య అయితే వెంటనే false.' }],
      commonMistakes: [{ en: 'Iterating `s` forward (`x..target`) instead of backward (`target..x`).', te: 'ముందు నుండి loop తిప్పడం.' }],
      observations: [{ en: 'Bitset optimization `bitset<10001> b(1); b |= (b << x);` solves in O(n·target / 64).', te: 'C++ bitset తో ఇంకా వేగంగా చేయవచ్చు.' }],
      relatedPatterns: ['Subset Sum Equals K', 'Target Sum'],
      followUps: [{ en: 'Count the number of subsets summing to `target`.', te: '`target` వచ్చే subsets సంఖ్యను లెక్కించండి.' }],
    },
    relatedProblemIds: ['a2z-16-4', 'int-5'],
  },

  {
    id: 'a2z-16-6',
    order: 6,
    title: 'Edit Distance (Levenshtein)',
    topicId: 'dp',
    subtopic: 'DP on Strings',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/edit-distance/',
    tags: ['Dynamic Programming', 'String DP'],
    prerequisites: ['dp', 'strings'],
    statement: {
      summary: {
        en: 'Given two strings `word1` and `word2`, return the minimum number of operations (Insert, Delete, or Replace a character) required to convert `word1` to `word2`.',
        te: '`word1` ను `word2` గా మార్చడానికి (Insert, Delete, లేదా Replace ఉపయోగించి) పట్టే కనీస ఆపరేషన్ల సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'Strings word1 and word2.', te: 'Strings word1 మరియు word2.' },
      find: { en: 'Minimum edit operations.', te: 'కనీస ఆపరేషన్లు.' },
      inputFormat: 'word1 = "horse", word2 = "ros"',
      outputFormat: '3',
      constraints: ['0 <= word1.length, word2.length <= 500'],
      examples: [{ input: '"horse" → "ros"', output: '3', explanation: { en: 'horse→rorse (replace h/r), rorse→rose (del r), rose→ros (del e).', te: '3 మార్పులతో "ros" వస్తుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try Insert, Delete, Replace recursively at mismatch.', te: 'Mismatch వద్ద Insert, Delete, Replace మూడింటినీ recursion లో ప్రయత్నించండి.' },
        logic: { en: 'O(3^(m+n)) exponential recursion.', te: 'O(3^(m+n)) సమయం.' },
        algorithm: ['Base: i==0 return j; j==0 return i', 'Match: f(i-1, j-1)', 'Mismatch: 1 + min(insert, delete, replace)'],
        cppCode: `int editBrute(int i, int j, string& a, string& b) {
    if (i == 0) return j;
    if (j == 0) return i;
    if (a[i - 1] == b[j - 1]) return editBrute(i - 1, j - 1, a, b);
    return 1 + min({editBrute(i, j - 1, a, b), editBrute(i - 1, j, a, b), editBrute(i - 1, j - 1, a, b)});
}`,
        codeByLang: {
          cpp: `int editBrute(int i, int j, string& a, string& b) {
    if (i == 0) return j;
    if (j == 0) return i;
    if (a[i - 1] == b[j - 1]) return editBrute(i - 1, j - 1, a, b);
    return 1 + min({editBrute(i, j - 1, a, b), editBrute(i - 1, j, a, b), editBrute(i - 1, j - 1, a, b)});
}`,
          java: `int editBrute(int i, int j, String a, String b) {
    if (i == 0) return j; if (j == 0) return i;
    if (a.charAt(i - 1) == b.charAt(j - 1)) return editBrute(i - 1, j - 1, a, b);
    return 1 + Math.min(editBrute(i, j - 1, a, b), Math.min(editBrute(i - 1, j, a, b), editBrute(i - 1, j - 1, a, b)));
}`,
          python: `def edit_brute(i: int, j: int, a: str, b: str) -> int:
    if i == 0: return j
    if j == 0: return i
    if a[i-1] == b[j-1]: return edit_brute(i-1, j-1, a, b)
    return 1 + min(edit_brute(i, j-1, a, b), edit_brute(i-1, j, a, b), edit_brute(i-1, j-1, a, b))`,
          javascript: `function editBrute(i, j, a, b) {
  if (i === 0) return j; if (j === 0) return i;
  if (a[i - 1] === b[j - 1]) return editBrute(i - 1, j - 1, a, b);
  return 1 + Math.min(editBrute(i, j - 1, a, b), editBrute(i - 1, j, a, b), editBrute(i - 1, j - 1, a, b));
}`,
        },
        timeComplexity: 'O(3^(m+n))',
        spaceComplexity: 'O(m + n)',
      },
      betterNote: {
        en: '2-row Tabulation computes Edit Distance in O(m · n) time and O(n) space.',
        te: '2-row Tabulation O(m · n) time మరియు O(n) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Let `dp[i][j]` be min edits to convert `word1[0..i-1]` to `word2[0..j-1]`. Base: `dp[0][j] = j`, `dp[i][0] = i`. Reduce to `prev` & `curr` rows.', te: '`prev`, `curr` rows తో `Insert`, `Delete`, `Replace` లలో కనీస విలువను లెక్కించండి.' },
        logic: { en: 'If match: `curr[j] = prev[j-1]`. Else: `1 + min({curr[j-1], prev[j], prev[j-1]})`.', te: 'సరిపోలితే `prev[j-1]`, లేకపోతే `1 + min(insert, delete, replace)`.' },
        algorithm: ['prev[j] = j', 'For i=1..m: curr[0]=i; fill j=1..n; prev=curr', 'return prev[n]'],
        cppCode: `int minDistance(string word1, string word2) {
    int m = word1.size(), n = word2.size();
    vector<int> prev(n + 1), curr(n + 1);
    for (int j = 0; j <= n; j++) prev[j] = j;
    for (int i = 1; i <= m; i++) {
        curr[0] = i;
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) curr[j] = prev[j - 1];
            else curr[j] = 1 + min({curr[j - 1], prev[j], prev[j - 1]});
        }
        prev = curr;
    }
    return prev[n];
}`,
        codeByLang: {
          cpp: `int minDistance(string word1, string word2) {
    int m = word1.size(), n = word2.size();
    vector<int> prev(n + 1), curr(n + 1);
    for (int j = 0; j <= n; j++) prev[j] = j;
    for (int i = 1; i <= m; i++) {
        curr[0] = i;
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) curr[j] = prev[j - 1];
            else curr[j] = 1 + min({curr[j - 1], prev[j], prev[j - 1]});
        }
        prev = curr;
    }
    return prev[n];
}`,
          java: `public int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();
    int[] prev = new int[n + 1], curr = new int[n + 1];
    for (int j = 0; j <= n; j++) prev[j] = j;
    for (int i = 1; i <= m; i++) {
        curr[0] = i;
        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) curr[j] = prev[j - 1];
            else curr[j] = 1 + Math.min(curr[j - 1], Math.min(prev[j], prev[j - 1]));
        }
        int[] tmp = prev; prev = curr; curr = tmp;
    }
    return prev[n];
}`,
          python: `def minDistance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    prev = list(range(n + 1))
    for i in range(1, m + 1):
        curr = [i] + [0] * n
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                curr[j] = prev[j - 1]
            else:
                curr[j] = 1 + min(curr[j - 1], prev[j], prev[j - 1])
        prev = curr
    return prev[n]`,
          javascript: `function minDistance(word1, word2) {
  const m = word1.length, n = word2.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const curr = [i];
    for (let j = 1; j <= n; j++) {
      if (word1[i - 1] === word2[j - 1]) curr[j] = prev[j - 1];
      else curr[j] = 1 + Math.min(curr[j - 1], prev[j], prev[j - 1]);
    }
    prev = curr;
  }
  return prev[n];
}`,
        },
        timeComplexity: 'O(m · n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Every prefix conversion considers all 3 valid edits on the last character.', te: 'ప్రతి prefix మార్పులో 3 ఆపరేషన్లలో కనిష్టం ఎంచుకోబడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'curr[j] = 1 + min({curr[j - 1], prev[j], prev[j - 1]});', explanation: { en: 'Insert (`curr[j-1]`), Delete (`prev[j]`), Replace (`prev[j-1]`).', te: 'Insert (`curr[j-1]`), Delete (`prev[j]`), Replace (`prev[j-1]`).' } },
    ],
    dryRun: {
      input: '"ab" → "ac"',
      headers: ['i', 'curr[0..2]'],
      rows: [
        ['0', '[0, 1, 2]'],
        ['1 (a)', '[1, 0, 1]'],
        ['2 (b)', '[2, 1, 1] → return 1'],
      ],
      summary: { en: '1 replacement (b → c).', te: '1 మార్పు అవసరం.' },
    },
    complexity: {
      time: 'O(m · n)',
      timeReason: { en: 'm × n DP states.', te: 'm × n DP states.' },
      space: 'O(n)',
      spaceReason: { en: 'Two 1D arrays of size n + 1.', te: 'రెండు 1D arrays.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'One string empty → returns length of the other.', te: 'ఒక string ఖాళీ అయితే రెండవ దాని పొడవు.' }],
      commonMistakes: [{ en: 'Forgetting `curr[0] = i` on each row.', te: 'ప్రతి row లో `curr[0] = i` పెట్టడం మర్చిపోవడం.' }],
      observations: [{ en: 'Used in spell checkers and DNA alignment.', te: 'Spell checkers లో వాడతారు.' }],
      relatedPatterns: ['LCS', 'Delete Operation for Two Strings'],
      followUps: [{ en: 'What if only Insert and Delete are allowed? `m + n - 2 * LCS`.', te: 'కేవలం Insert, Delete మాత్రమే ఉంటే `m + n - 2 * LCS`.' }],
    },
    relatedProblemIds: ['a2z-16-3'],
  },

  {
    id: 'a2z-17-2',
    order: 2,
    title: 'Maximum XOR of Two Numbers in an Array (Bit Trie)',
    topicId: 'tries',
    subtopic: 'Bit Trie',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/',
    tags: ['Tries', 'Bit Manipulation'],
    prerequisites: ['tries', 'bit-manipulation'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, find the maximum result of `nums[i] ^ nums[j]` in O(32 · N) time.',
        te: 'పూర్ణాంకాల array `nums` ఇచ్చినప్పుడు, ఏవైనా రెండు సంఖ్యల XOR (`nums[i] ^ nums[j]`) గరిష్ట విలువను Bit Trie ఉపయోగించి O(32 · N) లో కనుగొనండి.',
      },
      given: { en: 'Non-negative integer array nums.', te: 'Array nums.' },
      find: { en: 'Maximum pairwise XOR.', te: 'గరిష్ట XOR విలువ.' },
      inputFormat: 'nums = [3, 10, 5, 25, 2, 8]',
      outputFormat: '28',
      constraints: ['1 <= nums.length <= 2 * 10^5'],
      examples: [{ input: '[3,10,5,25,2,8]', output: '28', explanation: { en: '5 ^ 25 = 28.', te: '5 ^ 25 = 28.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check all pairs `(i, j)`.', te: 'అన్ని జతలను పరీక్షించండి.' },
        logic: { en: 'O(n²) nested loop.', te: 'O(n²) సమయం.' },
        algorithm: ['For i, j: best = max(best, nums[i] ^ nums[j])'],
        cppCode: `int maxXorBrute(vector<int>& nums) {
    int best = 0, n = nums.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) best = max(best, nums[i] ^ nums[j]);
    return best;
}`,
        codeByLang: {
          cpp: `int maxXorBrute(vector<int>& nums) {
    int best = 0, n = nums.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) best = max(best, nums[i] ^ nums[j]);
    return best;
}`,
          java: `int maxXorBrute(int[] nums) {
    int best = 0;
    for (int i = 0; i < nums.length; i++)
        for (int j = i + 1; j < nums.length; j++) best = Math.max(best, nums[i] ^ nums[j]);
    return best;
}`,
          python: `def max_xor_brute(nums: list[int]) -> int:
    best = 0
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            best = max(best, nums[i] ^ nums[j])
    return best`,
          javascript: `function maxXorBrute(nums) {
  let best = 0;
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++) best = Math.max(best, nums[i] ^ nums[j]);
  return best;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Bitwise Trie (MSB to LSB) maximizes XOR greedily in O(32 · N).',
        te: 'Bitwise Trie O(32 · N) లో గరిష్ట XOR ను కనుగొంటుంది.',
      },
      optimal: {
        intuition: { en: 'Insert every number into a binary Trie from bit 30 down to 0. For each number `x`, walk the Trie taking the OPPOSITE bit `1 - bit` whenever available to maximize `x ^ y`!', te: 'ప్రతి సంఖ్యను bit 30 నుండి 0 వరకు binary Trie లో వేసి, `x ^ y` గరిష్టంగా రావడానికి ప్రతి స్థాయిలో వ్యతిరేక bit (`1 - bit`) ను ఎంచుకోండి!' },
        logic: { en: 'Greedy MSB-first bit matching.', te: 'MSB నుండి LSB వరకు greedy bit matching.' },
        algorithm: ['Insert all nums into Bit Trie (bits 30..0)', 'For each x: query max XOR by preferring (1 - bit)', 'Return global max'],
        cppCode: `struct BitNode { BitNode* child[2] = {}; };
int findMaximumXOR(vector<int>& nums) {
    BitNode* root = new BitNode();
    for (int x : nums) {
        BitNode* cur = root;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (!cur->child[bit]) cur->child[bit] = new BitNode();
            cur = cur->child[bit];
        }
    }
    int best = 0;
    for (int x : nums) {
        BitNode* cur = root; int xr = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (cur->child[1 - bit]) { xr |= (1 << b); cur = cur->child[1 - bit]; }
            else cur = cur->child[bit];
        }
        best = max(best, xr);
    }
    return best;
}`,
        codeByLang: {
          cpp: `struct BitNode { BitNode* child[2] = {}; };
int findMaximumXOR(vector<int>& nums) {
    BitNode* root = new BitNode();
    for (int x : nums) {
        BitNode* cur = root;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (!cur->child[bit]) cur->child[bit] = new BitNode();
            cur = cur->child[bit];
        }
    }
    int best = 0;
    for (int x : nums) {
        BitNode* cur = root; int xr = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (cur->child[1 - bit]) { xr |= (1 << b); cur = cur->child[1 - bit]; }
            else cur = cur->child[bit];
        }
        best = max(best, xr);
    }
    return best;
}`,
          java: `static class BitNode { BitNode[] child = new BitNode[2]; }
public int findMaximumXOR(int[] nums) {
    BitNode root = new BitNode();
    for (int x : nums) {
        BitNode cur = root;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (cur.child[bit] == null) cur.child[bit] = new BitNode();
            cur = cur.child[bit];
        }
    }
    int best = 0;
    for (int x : nums) {
        BitNode cur = root; int xr = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (cur.child[1 - bit] != null) { xr |= (1 << b); cur = cur.child[1 - bit]; }
            else cur = cur.child[bit];
        }
        best = Math.max(best, xr);
    }
    return best;
}`,
          python: `def findMaximumXOR(nums: list[int]) -> int:
    root = {}
    for x in nums:
        cur = root
        for b in range(30, -1, -1):
            bit = (x >> b) & 1
            cur = cur.setdefault(bit, {})
    best = 0
    for x in nums:
        cur, xr = root, 0
        for b in range(30, -1, -1):
            bit = (x >> b) & 1
            if (1 - bit) in cur:
                xr |= (1 << b); cur = cur[1 - bit]
            else:
                cur = cur[bit]
        best = max(best, xr)
    return best`,
          javascript: `function findMaximumXOR(nums) {
  const root = [null, null];
  for (const x of nums) {
    let cur = root;
    for (let b = 30; b >= 0; b--) {
      const bit = (x >> b) & 1;
      if (!cur[bit]) cur[bit] = [null, null];
      cur = cur[bit];
    }
  }
  let best = 0;
  for (const x of nums) {
    let cur = root, xr = 0;
    for (let b = 30; b >= 0; b--) {
      const bit = (x >> b) & 1;
      if (cur[1 - bit]) { xr |= 1 << b; cur = cur[1 - bit]; }
      else cur = cur[bit];
    }
    best = Math.max(best, xr);
  }
  return best;
}`,
        },
        timeComplexity: 'O(31 · N) = O(N)',
        spaceComplexity: 'O(31 · N)',
        correctnessProof: { en: 'Since `2^b > sum(2^0..2^(b-1))`, maximizing the highest differing bit always maximizes the total XOR.', te: 'ఎత్తైన bit ను గరిష్టం చేయడం వల్ల మొత్తం XOR విలువ గరిష్టమవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (cur->child[1 - bit]) { xr |= (1 << b); cur = cur->child[1 - bit]; }', explanation: { en: 'Sets bit `b` in result if an opposite bit exists in the Trie.', te: 'వ్యతిరేక bit ఉంటే ఫలితంలో `1 << b` ను సెట్ చేస్తుంది.' } },
    ],
    dryRun: {
      input: '[5 (00101), 25 (11001)]',
      headers: ['Bit', '5', '25', 'XOR'],
      rows: [
        ['4', '0', '1', '1 (16)'],
        ['3..0', '0101', '1001', '1100 (12) → 28'],
      ],
      summary: { en: '5 ^ 25 = 28.', te: '5 ^ 25 = 28.' },
    },
    complexity: {
      time: 'O(N)',
      timeReason: { en: 'Constant 31 bit steps per number.', te: 'ప్రతి సంఖ్యకు స్థిరంగా 31 దశలు.' },
      space: 'O(N)',
      spaceReason: { en: 'At most 31 nodes per number.', te: 'గరిష్టంగా 31 nodes × N.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element `[0]` → 0.', te: 'ఒకే element కు 0.' }],
      commonMistakes: [{ en: 'Starting from LSB (bit 0) instead of MSB (bit 30).', te: 'MSB బదులు LSB నుండి మొదలుపెట్టడం.' }],
      observations: [{ en: 'Also solvable with prefix-mask HashSet.', te: 'Prefix-mask HashSet తో కూడా చేయవచ్చు.' }],
      relatedPatterns: ['Maximum XOR With an Element From Array'],
      followUps: [{ en: 'Answer offline queries `(xi, mi)` where `nums[j] <= mi`.', te: 'Offline queries `(xi, mi)` ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-17-1', 'a2z-8-1'],
  },

  {
    id: 'a2z-18-2',
    order: 2,
    title: 'Longest Happy Prefix (KMP LPS Array)',
    topicId: 'advanced-strings',
    subtopic: 'KMP Algorithm',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-happy-prefix/',
    tags: ['Strings', 'KMP', 'Rolling Hash'],
    prerequisites: ['advanced-strings'],
    statement: {
      summary: {
        en: 'A string is a "happy prefix" if it is a non-empty proper prefix of `s` that is also a suffix of `s`. Return the longest happy prefix of `s`, or `""` if none exists.',
        te: 'String `s` యొక్క ఖాళీ కాని proper prefix అదే సమయంలో suffix గా కూడా ఉంటే, అలాంటి అత్యంత పొడవైన prefix ను O(n) లో కనుగొనండి.',
      },
      given: { en: 'String s of length n.', te: 'String s.' },
      find: { en: 'Longest happy prefix.', te: 'అత్యంత పొడవైన happy prefix.' },
      inputFormat: 's = "level"',
      outputFormat: '"l"',
      constraints: ['1 <= s.length <= 10^5'],
      examples: [{ input: 's = "ababab"', output: '"abab"', explanation: { en: '"abab" is both a proper prefix and suffix.', te: '"abab" prefix మరియు suffix రెండూ అవుతుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check every prefix length `len = n-1` down to `1` comparing `s.substr(0, len) == s.substr(n - len)`.', te: 'ప్రతి పొడవు `len = n-1` నుండి `1` వరకు prefix మరియు suffix ను పోల్చండి.' },
        logic: { en: 'O(n²) string slicing and comparison.', te: 'O(n²) సమయం.' },
        algorithm: ['For len = n-1 down to 1: compare prefix and suffix'],
        cppCode: `string longestPrefixBrute(string s) {
    int n = s.size();
    for (int len = n - 1; len >= 1; len--) {
        if (s.compare(0, len, s, n - len, len) == 0) return s.substr(0, len);
    }
    return "";
}`,
        codeByLang: {
          cpp: `string longestPrefixBrute(string s) {
    int n = s.size();
    for (int len = n - 1; len >= 1; len--) {
        if (s.compare(0, len, s, n - len, len) == 0) return s.substr(0, len);
    }
    return "";
}`,
          java: `String longestPrefixBrute(String s) {
    int n = s.length();
    for (int len = n - 1; len >= 1; len--)
        if (s.substring(0, len).equals(s.substring(n - len))) return s.substring(0, len);
    return "";
}`,
          python: `def longest_prefix_brute(s: str) -> str:
    for l in range(len(s) - 1, 0, -1):
        if s[:l] == s[-l:]: return s[:l]
    return ""`,
          javascript: `function longestPrefixBrute(s) {
  for (let len = s.length - 1; len >= 1; len--) {
    if (s.slice(0, len) === s.slice(s.length - len)) return s.slice(0, len);
  }
  return "";
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'KMP’s LPS table computes `lps[n - 1]` directly in O(n) time.',
        te: 'KMP యొక్క `lps[n - 1]` నేరుగా O(n) లో సమాధానం ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'By definition, `lps[n - 1]` in KMP’s Longest Prefix Suffix array is the exact length of the longest proper prefix of `s` that is also a suffix!', te: 'KMP లోని `lps[n - 1]` విలువే మనకు కావాల్సిన అత్యంత పొడవైన happy prefix పొడవు!' },
        logic: { en: 'Build `lps(n, 0)` in O(n) and return `s.substr(0, lps[n - 1])`.', te: '`lps` నిర్మించి `s.substr(0, lps[n - 1])` return చేయండి.' },
        algorithm: ['Build lps array of size n', 'Return s.substr(0, lps[n - 1])'],
        cppCode: `string longestPrefix(string s) {
    int n = s.size();
    vector<int> lps(n, 0);
    for (int i = 1, len = 0; i < n; ) {
        if (s[i] == s[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return s.substr(0, lps[n - 1]);
}`,
        codeByLang: {
          cpp: `string longestPrefix(string s) {
    int n = s.size();
    vector<int> lps(n, 0);
    for (int i = 1, len = 0; i < n; ) {
        if (s[i] == s[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return s.substr(0, lps[n - 1]);
}`,
          java: `public String longestPrefix(String s) {
    int n = s.length();
    int[] lps = new int[n];
    for (int i = 1, len = 0; i < n; ) {
        if (s.charAt(i) == s.charAt(len)) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return s.substring(0, lps[n - 1]);
}`,
          python: `def longestPrefix(s: str) -> str:
    n = len(s)
    lps = [0] * n
    i, length = 1, 0
    while i < n:
        if s[i] == s[length]:
            length += 1; lps[i] = length; i += 1
        elif length > 0:
            length = lps[length - 1]
        else:
            i += 1
    return s[:lps[-1]]`,
          javascript: `function longestPrefix(s) {
  const n = s.length, lps = new Array(n).fill(0);
  for (let i = 1, len = 0; i < n; ) {
    if (s[i] === s[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  return s.slice(0, lps[n - 1]);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: '`lps[n - 1]` is by definition the longest proper prefix-suffix of `s[0..n-1]`.', te: '`lps[n - 1]` నిర్వచనం ప్రకారమే అత్యంత పొడవైన proper prefix-suffix.' },
      },
    },
    codeExplanation: [
      { line: 'return s.substr(0, lps[n - 1]);', explanation: { en: 'Extracts prefix of length `lps[n - 1]`.', te: '`lps[n - 1]` పొడవు గల prefix ను తీసుకుంటుంది.' } },
    ],
    dryRun: {
      input: 's = "ababab"',
      headers: ['i', 's[i]', 'lps[i]'],
      rows: [
        ['0,1', 'a, b', '0, 0'],
        ['2,3', 'a, b', '1, 2'],
        ['4,5', 'a, b', '3, 4 → "abab"'],
      ],
      summary: { en: 'lps[5] = 4 → "abab".', te: 'lps[5] = 4 → "abab".' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Amortized linear LPS construction.', te: 'O(n) LPS నిర్మాణం.' },
      space: 'O(n)',
      spaceReason: { en: '`lps` array of size n.', te: 'n size గల `lps` array.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single character `"a"` → `""` (proper prefix must be < n).', te: 'ఒకే అక్షరానికి `""`.' }],
      commonMistakes: [{ en: 'Returning `s` itself instead of a proper prefix (< n).', te: 'మొత్తం string నే return చేయడం.' }],
      observations: [{ en: 'Direct application of KMP preprocessing.', te: 'KMP preprocessing కు నేరుగా ఉదాహరణ.' }],
      relatedPatterns: ['KMP Pattern Matching', 'Repeated Substring Pattern'],
      followUps: [{ en: 'Check if `s` can be constructed by repeating a substring (Repeated Substring Pattern).', te: 'ఒకే substring పునరావృతమై `s` ఏర్పడుతుందో లేదో చూడండి.' }],
    },
    relatedProblemIds: ['a2z-18-1'],
  },
];
