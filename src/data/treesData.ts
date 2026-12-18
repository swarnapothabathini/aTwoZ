export type TreeCategory = 'foundations' | 'search-balanced' | 'heaps-range' | 'specialized';

export type TreeVisualKind =
  | 'fundamentals'
  | 'n-ary'
  | 'binary-tree'
  | 'traversals'
  | 'bst'
  | 'avl-rotations'
  | 'red-black'
  | 'heap'
  | 'trie'
  | 'segment-tree'
  | 'fenwick'
  | 'b-tree'
  | 'splay-treap'
  | 'spatial-suffix';

export interface TreeTopicItem {
  id: string;
  category: TreeCategory;
  title: string;
  subtitle: string;
  badge: string;
  timeComplexity: string;
  spaceComplexity: string;
  visualKind: TreeVisualKind;
  definition: string;
  keyConcepts: string[];
  pseudocode: string;
  implementations: {
    cpp: string;
    java: string;
    python: string;
    javascript: string;
  };
  applications: string[];
  pitfalls: string[];
}

export interface TreeComparisonRow {
  name: string;
  search: string;
  insert: string;
  delete: string;
  space: string;
  balanced: string;
  useCase: string;
}

export const TREE_CATEGORIES: Array<{ id: 'all' | TreeCategory; label: string }> = [
  { id: 'all', label: 'All Trees (14)' },
  { id: 'foundations', label: 'Foundations & Binary Trees' },
  { id: 'search-balanced', label: 'BST, AVL & Red-Black' },
  { id: 'heaps-range', label: 'Heaps, Segment & Fenwick' },
  { id: 'specialized', label: 'Trie, B-Tree, Splay & Spatial' },
];

export const TREE_COMPARISON_MATRIX: TreeComparisonRow[] = [
  { name: 'Binary Tree (General)', search: 'O(n)', insert: 'O(1)–O(n)', delete: 'O(n)', space: 'O(n)', balanced: 'No', useCase: 'Hierarchical expressions, ASTs, general tree problems' },
  { name: 'Binary Search Tree (BST)', search: 'O(h) / O(n) worst', insert: 'O(h)', delete: 'O(h)', space: 'O(n)', balanced: 'No', useCase: 'Ordered data when insertions are random' },
  { name: 'AVL Tree', search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)', balanced: 'Strict (|BF| ≤ 1)', useCase: 'Read-heavy workloads needing fastest lookups' },
  { name: 'Red-Black Tree', search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)', balanced: 'Relaxed (≤ 2·log n)', useCase: 'std::map, std::set, Java TreeMap, Linux CFS' },
  { name: 'Binary Heap', search: 'O(n) / O(1) peek', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)', balanced: 'Complete', useCase: 'Priority Queues, Dijkstra, Prim, Top-K' },
  { name: 'Trie (Prefix Tree)', search: 'O(L)', insert: 'O(L)', delete: 'O(L)', space: 'O(N · Σ)', balanced: 'Depth = L', useCase: 'Autocomplete, spell check, IP routing, Max XOR' },
  { name: 'Segment Tree', search: 'O(log n) query', insert: 'O(log n) update', delete: 'N/A', space: 'O(4n)', balanced: 'Complete', useCase: 'Range Sum/Min/Max with Range Updates (Lazy)' },
  { name: 'Fenwick Tree (BIT)', search: 'O(log n) prefix', insert: 'O(log n) update', delete: 'N/A', space: 'O(n)', balanced: 'Implicit', useCase: 'Compact prefix sums & inversion count' },
  { name: 'B-Tree / B+ Tree', search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)', balanced: 'Strict (Disk)', useCase: 'Databases (MySQL InnoDB, PostgreSQL), Filesystems' },
  { name: 'Splay Tree', search: 'O(log n) amort.', insert: 'O(log n) amort.', delete: 'O(log n) amort.', space: 'O(n)', balanced: 'Self-adjusting', useCase: 'Caches & skewed access patterns (working-set)' },
  { name: 'Treap', search: 'O(log n) exp.', insert: 'O(log n) exp.', delete: 'O(log n) exp.', space: 'O(n)', balanced: 'Randomized', useCase: 'Implicit arrays, split/merge intervals' },
  { name: 'KD-Tree', search: 'O(log n) avg', insert: 'O(log n) avg', delete: 'O(log n) avg', space: 'O(n)', balanced: 'Spatial', useCase: 'Nearest neighbor & range search in k-D space' },
];

export const TREE_TOPICS_PART_1: TreeTopicItem[] = [
  {
    id: 'fundamentals',
    category: 'foundations',
    title: '1. Tree Fundamentals & Terminology',
    subtitle: 'Nodes, Edges, Depth, Height, Subtrees, Forests & Core Properties',
    badge: 'Core Foundation',
    timeComplexity: 'O(V) traversal (since E = V - 1)',
    spaceComplexity: 'O(V)',
    visualKind: 'fundamentals',
    definition:
      'A Tree is a connected, acyclic undirected graph with V vertices and exactly V - 1 edges, designated with a special Root node. Every node except the root has exactly one parent, creating a strict hierarchy with a unique simple path between any two nodes.',
    keyConcepts: [
      'Root: Topmost node with no parent. Leaf (External Node): Node with 0 children. Internal Node: Node with ≥ 1 child.',
      'Depth of node u: Number of edges from Root to u (Root has depth 0). Level = Depth + 1 (or Depth).',
      'Height of node u: Number of edges on the longest downward path from u to a leaf (Leaf has height 0).',
      'Degree of node: Number of children of that node. Forest: Disjoint union of zero or more trees.',
      'Ancestor / Descendant: u is an ancestor of v if u lies on the path from Root to v.',
    ],
    pseudocode: `FUNCTION height(node):
    IF node IS NULL: RETURN -1   // -1 for edge-based height, 0 for node-based
    RETURN 1 + MAX(height(node.left), height(node.right))

FUNCTION depth(root, target, d = 0):
    IF root IS NULL: RETURN -1
    IF root == target: RETURN d
    leftD = depth(root.left, target, d + 1)
    IF leftD != -1: RETURN leftD
    RETURN depth(root.right, target, d + 1)`,
    implementations: {
      cpp: `struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int treeHeight(TreeNode* root) {
    if (!root) return -1; // Edge-based height (leaf = 0)
    return 1 + max(treeHeight(root->left), treeHeight(root->right));
}

int countNodes(TreeNode* root) {
    if (!root) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}`,
      java: `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int x) { val = x; }
}

int treeHeight(TreeNode root) {
    if (root == null) return -1;
    return 1 + Math.max(treeHeight(root.left), treeHeight(root.right));
}

int countNodes(TreeNode root) {
    if (root == null) return 0;
    return 1 + countNodes(root.left) + countNodes(root.right);
}`,
      python: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def tree_height(root: TreeNode | None) -> int:
    if not root:
        return -1
    return 1 + max(tree_height(root.left), tree_height(root.right))

def count_nodes(root: TreeNode | None) -> int:
    if not root:
        return 0
    return 1 + count_nodes(root.left) + count_nodes(root.right)`,
      javascript: `class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val; this.left = left; this.right = right;
  }
}

function treeHeight(root) {
  if (!root) return -1;
  return 1 + Math.max(treeHeight(root.left), treeHeight(root.right));
}

function countNodes(root) {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}`,
    },
    applications: ['File systems (directories/files)', 'HTML DOM tree', 'Organization charts & XML/JSON parsing'],
    pitfalls: ['Confusing node-count height (1-indexed) with edge-count height (0-indexed for a leaf).'],
  },
  {
    id: 'n-ary-tree',
    category: 'foundations',
    title: '2. General / N-ary Tree (Generic Tree)',
    subtitle: 'Arbitrary branching factor: Child-List vs First-Child Next-Sibling',
    badge: 'Generic Tree',
    timeComplexity: 'O(N) traversal',
    spaceComplexity: 'O(N)',
    visualKind: 'n-ary',
    definition:
      'An N-ary (Generic) Tree is a rooted tree in which each node can have any number of children (not restricted to 2). It is commonly represented with a list/vector of child pointers or converted to a binary tree via Left-Child Right-Sibling representation.',
    keyConcepts: [
      'Dynamic children list (`vector<Node*> children`) allows arbitrary branching.',
      'Left-Child Right-Sibling (LCRS): stores `firstChild` and `nextSibling`, converting any N-ary tree into a Binary Tree using fixed O(1) pointers per node.',
      'Preorder visits node before all children; Postorder visits all children before node; Level-order uses a Queue.',
    ],
    pseudocode: `FUNCTION levelOrderNary(root):
    IF root IS NULL: RETURN []
    q = Queue([root])
    WHILE q NOT EMPTY:
        sz = q.size()
        level = []
        FOR i = 1 TO sz:
            node = q.pop()
            level.append(node.val)
            FOR child IN node.children:
                q.push(child)
        result.append(level)`,
    implementations: {
      cpp: `struct NaryNode {
    int val;
    vector<NaryNode*> children;
    NaryNode(int x) : val(x) {}
};

vector<vector<int>> levelOrder(NaryNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<NaryNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = (int)q.size();
        vector<int> level;
        while (sz--) {
            NaryNode* cur = q.front(); q.pop();
            level.push_back(cur->val);
            for (NaryNode* ch : cur->children) q.push(ch);
        }
        res.push_back(level);
    }
    return res;
}`,
      java: `class NaryNode {
    int val;
    List<NaryNode> children = new ArrayList<>();
    NaryNode(int x) { val = x; }
}

List<List<Integer>> levelOrder(NaryNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<NaryNode> q = new LinkedList<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int sz = q.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < sz; i++) {
            NaryNode cur = q.poll();
            level.add(cur.val);
            for (NaryNode ch : cur.children) q.offer(ch);
        }
        res.add(level);
    }
    return res;
}`,
      python: `from collections import deque

class NaryNode:
    def __init__(self, val=0, children=None):
        self.val = val
        self.children = children or []

def level_order(root: NaryNode | None) -> list[list[int]]:
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            cur = q.popleft()
            level.append(cur.val)
            q.extend(cur.children)
        res.append(level)
    return res`,
      javascript: `class NaryNode {
  constructor(val = 0, children = []) {
    this.val = val; this.children = children;
  }
}

function levelOrder(root) {
  if (!root) return [];
  const res = [], q = [root];
  while (q.length) {
    const sz = q.length, level = [];
    for (let i = 0; i < sz; i++) {
      const cur = q.shift();
      level.push(cur.val);
      for (const ch of cur.children) q.push(ch);
    }
    res.push(level);
  }
  return res;
}`,
    },
    applications: ['UI component trees & DOM', 'Trie / Suffix Trees', 'Menu & Category hierarchies'],
    pitfalls: ['Forgetting null checks on `children` elements or assuming binary left/right structure.'],
  },
  {
    id: 'binary-tree',
    category: 'foundations',
    title: '3. Binary Tree & Its 5 Variants',
    subtitle: 'Full/Strict, Complete, Perfect, Balanced & Degenerate Binary Trees',
    badge: 'Binary Tree',
    timeComplexity: 'O(N) for diameter / height / LCA',
    spaceComplexity: 'O(H) recursion stack',
    visualKind: 'binary-tree',
    definition:
      'A Binary Tree is a tree where every node has at most 2 children, referred to as `left` and `right`. Its shape determines performance: a Balanced Binary Tree has height O(log n), whereas a Degenerate (Skewed) tree degrades to a linked list of height O(n).',
    keyConcepts: [
      'Full (Strict) Binary Tree: Every node has 0 or 2 children (never 1).',
      'Complete Binary Tree: All levels are completely filled except possibly the last, which is filled left-to-right (used in Heaps!).',
      'Perfect Binary Tree: All internal nodes have 2 children and all leaves are at the same depth (N = 2^(h+1) - 1).',
      'Balanced Binary Tree: For every node, |height(left) - height(right)| ≤ 1.',
      'Diameter of Binary Tree: Longest path (in edges or nodes) between any two nodes; computed in O(N) bottom-up.',
    ],
    pseudocode: `// O(N) Bottom-Up Diameter & Balance Check
FUNCTION diameterDFS(node, maxDiam):
    IF node IS NULL: RETURN 0
    lh = diameterDFS(node.left, maxDiam)
    rh = diameterDFS(node.right, maxDiam)
    maxDiam = MAX(maxDiam, lh + rh)
    RETURN 1 + MAX(lh, rh)`,
    implementations: {
      cpp: `int diameterHelper(TreeNode* root, int& diam) {
    if (!root) return 0;
    int lh = diameterHelper(root->left, diam);
    int rh = diameterHelper(root->right, diam);
    diam = max(diam, lh + rh);
    return 1 + max(lh, rh);
}

int diameterOfBinaryTree(TreeNode* root) {
    int diam = 0;
    diameterHelper(root, diam);
    return diam;
}`,
      java: `int diam = 0;
int diameterHelper(TreeNode root) {
    if (root == null) return 0;
    int lh = diameterHelper(root.left);
    int rh = diameterHelper(root.right);
    diam = Math.max(diam, lh + rh);
    return 1 + Math.max(lh, rh);
}`,
      python: `def diameter_of_binary_tree(root: TreeNode | None) -> int:
    diam = 0
    def dfs(node: TreeNode | None) -> int:
        nonlocal diam
        if not node:
            return 0
        lh, rh = dfs(node.left), dfs(node.right)
        diam = max(diam, lh + rh)
        return 1 + max(lh, rh)
    dfs(root)
    return diam`,
      javascript: `function diameterOfBinaryTree(root) {
  let diam = 0;
  function dfs(node) {
    if (!node) return 0;
    const lh = dfs(node.left), rh = dfs(node.right);
    diam = Math.max(diam, lh + rh);
    return 1 + Math.max(lh, rh);
  }
  dfs(root);
  return diam;
}`,
    },
    applications: ['Expression Trees (ASTs)', 'Huffman Coding Trees', 'Binary Space Partitioning'],
    pitfalls: ['Computing height separately at every node turns O(N) diameter/balance check into O(N²). Always return height bottom-up!'],
  },
  {
    id: 'traversals',
    category: 'foundations',
    title: '4. Binary Tree Traversals (DFS, BFS & Morris)',
    subtitle: 'Preorder, Inorder, Postorder (Recursive/Iterative), Level-Order & O(1) Space Morris',
    badge: 'Traversals',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(H) Stack/Queue | O(1) Morris',
    visualKind: 'traversals',
    definition:
      'Tree traversal systematically visits every node exactly once. Depth-First traversals differ by when the root is processed: Preorder (Root-Left-Right), Inorder (Left-Root-Right), and Postorder (Left-Right-Root). Morris Traversal achieves O(1) auxiliary space using temporary threaded links.',
    keyConcepts: [
      'Inorder of a BST yields elements in sorted ascending order.',
      'Preorder + Inorder (or Postorder + Inorder) uniquely reconstructs a Binary Tree (with distinct values).',
      'Morris Inorder: Finds the inorder predecessor of `cur` (`pred`), links `pred->right = cur` temporarily, and restores `pred->right = nullptr` on the second visit.',
    ],
    pseudocode: `// Morris Inorder Traversal: O(N) Time, O(1) Space
cur = root
WHILE cur != NULL:
    IF cur.left == NULL:
        visit(cur.val)
        cur = cur.right
    ELSE:
        pred = rightmost node in cur.left (stopping before cur)
        IF pred.right == NULL:
            pred.right = cur   // Create thread
            cur = cur.left
        ELSE:
            pred.right = NULL  // Remove thread
            visit(cur.val)
            cur = cur.right`,
    implementations: {
      cpp: `// Morris Inorder Traversal: O(N) time, O(1) extra space
vector<int> morrisInorder(TreeNode* root) {
    vector<int> res;
    TreeNode* cur = root;
    while (cur) {
        if (!cur->left) {
            res.push_back(cur->val);
            cur = cur->right;
        } else {
            TreeNode* pred = cur->left;
            while (pred->right && pred->right != cur) pred = pred->right;
            if (!pred->right) {
                pred->right = cur;
                cur = cur->left;
            } else {
                pred->right = nullptr;
                res.push_back(cur->val);
                cur = cur->right;
            }
        }
    }
    return res;
}`,
      java: `List<Integer> morrisInorder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    TreeNode cur = root;
    while (cur != null) {
        if (cur.left == null) {
            res.add(cur.val);
            cur = cur.right;
        } else {
            TreeNode pred = cur.left;
            while (pred.right != null && pred.right != cur) pred = pred.right;
            if (pred.right == null) {
                pred.right = cur;
                cur = cur.left;
            } else {
                pred.right = null;
                res.add(cur.val);
                cur = cur.right;
            }
        }
    }
    return res;
}`,
      python: `def morris_inorder(root: TreeNode | None) -> list[int]:
    res, cur = [], root
    while cur:
        if not cur.left:
            res.append(cur.val)
            cur = cur.right
        else:
            pred = cur.left
            while pred.right and pred.right is not cur:
                pred = pred.right
            if not pred.right:
                pred.right = cur
                cur = cur.left
            else:
                pred.right = None
                res.append(cur.val)
                cur = cur.right
    return res`,
      javascript: `function morrisInorder(root) {
  const res = [];
  let cur = root;
  while (cur) {
    if (!cur.left) {
      res.push(cur.val);
      cur = cur.right;
    } else {
      let pred = cur.left;
      while (pred.right && pred.right !== cur) pred = pred.right;
      if (!pred.right) {
        pred.right = cur;
        cur = cur.left;
      } else {
        pred.right = null;
        res.push(cur.val);
        cur = cur.right;
      }
    }
  }
  return res;
}`,
    },
    applications: ['Recover BST in O(1) space', 'Expression evaluation (Postorder)', 'Tree Serialization (Preorder/Level-order)'],
    pitfalls: ['Returning early in Morris traversal without cleaning up threads leaves cycles in the tree!'],
  },
  {
    id: 'bst',
    category: 'search-balanced',
    title: '5. Binary Search Tree (BST)',
    subtitle: 'Ordered binary tree: Search, Insert, Delete & Range Validation',
    badge: 'Ordered Tree',
    timeComplexity: 'O(H) — O(log N) balanced, O(N) skewed',
    spaceComplexity: 'O(H)',
    visualKind: 'bst',
    definition:
      'A Binary Search Tree (BST) is a binary tree satisfying the BST invariant at every node: all keys in `node.left` are strictly less than `node.val`, and all keys in `node.right` are strictly greater than `node.val` (or `>=` depending on duplicate convention).',
    keyConcepts: [
      'Search & Insert follow a single root-to-leaf path in O(H) time.',
      'Delete has 3 cases: (1) Leaf → remove; (2) 1 Child → bypass to child; (3) 2 Children → replace value with Inorder Successor (min of right subtree) and delete successor.',
      'Validating a BST requires passing `(minBound, maxBound)` down the recursion—checking only `left.val < root.val < right.val` is WRONG!',
    ],
    pseudocode: `FUNCTION deleteBST(root, key):
    IF root IS NULL: RETURN NULL
    IF key < root.val: root.left = deleteBST(root.left, key)
    ELSE IF key > root.val: root.right = deleteBST(root.right, key)
    ELSE:
        IF root.left IS NULL: RETURN root.right
        IF root.right IS NULL: RETURN root.left
        succ = minNode(root.right)
        root.val = succ.val
        root.right = deleteBST(root.right, succ.val)
    RETURN root`,
    implementations: {
      cpp: `TreeNode* insertBST(TreeNode* root, int key) {
    if (!root) return new TreeNode(key);
    if (key < root->val) root->left = insertBST(root->left, key);
    else if (key > root->val) root->right = insertBST(root->right, key);
    return root;
}

TreeNode* deleteBST(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteBST(root->left, key);
    else if (key > root->val) root->right = deleteBST(root->right, key);
    else {
        if (!root->left) return root->right;
        if (!root->right) return root->left;
        TreeNode* succ = root->right;
        while (succ->left) succ = succ->left;
        root->val = succ->val;
        root->right = deleteBST(root->right, succ->val);
    }
    return root;
}`,
      java: `TreeNode insertBST(TreeNode root, int key) {
    if (root == null) return new TreeNode(key);
    if (key < root.val) root.left = insertBST(root.left, key);
    else if (key > root.val) root.right = insertBST(root.right, key);
    return root;
}

TreeNode deleteBST(TreeNode root, int key) {
    if (root == null) return null;
    if (key < root.val) root.left = deleteBST(root.left, key);
    else if (key > root.val) root.right = deleteBST(root.right, key);
    else {
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;
        TreeNode succ = root.right;
        while (succ.left != null) succ = succ.left;
        root.val = succ.val;
        root.right = deleteBST(root.right, succ.val);
    }
    return root;
}`,
      python: `def insert_bst(root: TreeNode | None, key: int) -> TreeNode:
    if not root:
        return TreeNode(key)
    if key < root.val:
        root.left = insert_bst(root.left, key)
    elif key > root.val:
        root.right = insert_bst(root.right, key)
    return root

def delete_bst(root: TreeNode | None, key: int) -> TreeNode | None:
    if not root:
        return None
    if key < root.val:
        root.left = delete_bst(root.left, key)
    elif key > root.val:
        root.right = delete_bst(root.right, key)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        succ = root.right
        while succ.left:
            succ = succ.left
        root.val = succ.val
        root.right = delete_bst(root.right, succ.val)
    return root`,
      javascript: `function insertBST(root, key) {
  if (!root) return new TreeNode(key);
  if (key < root.val) root.left = insertBST(root.left, key);
  else if (key > root.val) root.right = insertBST(root.right, key);
  return root;
}

function deleteBST(root, key) {
  if (!root) return null;
  if (key < root.val) root.left = deleteBST(root.left, key);
  else if (key > root.val) root.right = deleteBST(root.right, key);
  else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    let succ = root.right;
    while (succ.left) succ = succ.left;
    root.val = succ.val;
    root.right = deleteBST(root.right, succ.val);
  }
  return root;
}`,
    },
    applications: ['Dynamic sorted sets, Floor/Ceil queries, Kth smallest element, LCA in O(H)'],
    pitfalls: ['Inserting sorted data [1, 2, 3, ..., N] into a plain BST creates a skewed chain of height N (O(N) operations).'],
  },
  {
    id: 'avl',
    category: 'search-balanced',
    title: '6. AVL Tree (Self-Balancing BST)',
    subtitle: 'Strict height balance via LL, RR, LR, RL rotations',
    badge: 'Self-Balancing',
    timeComplexity: 'O(log N) guaranteed',
    spaceComplexity: 'O(N)',
    visualKind: 'avl-rotations',
    definition:
      'Named after Adelson-Velsky and Landis (1962), an AVL Tree is a self-balancing BST where the Balance Factor BF(u) = height(u.left) - height(u.right) of every node is maintained in {-1, 0, +1}. This guarantees height ≤ 1.44 log₂(N).',
    keyConcepts: [
      'LL Imbalance (BF > 1, key < node.left.key): Single Right Rotation.',
      'RR Imbalance (BF < -1, key > node.right.key): Single Left Rotation.',
      'LR Imbalance (BF > 1, key > node.left.key): Left Rotate(node.left), then Right Rotate(node).',
      'RL Imbalance (BF < -1, key < node.right.key): Right Rotate(node.right), then Left Rotate(node).',
      'Insertion requires at most 1 single/double rotation; Deletion may require O(log N) rotations up to the root.',
    ],
    pseudocode: `FUNCTION rightRotate(y):
    x = y.left; T2 = x.right
    x.right = y; y.left = T2
    updateHeight(y); updateHeight(x)
    RETURN x

FUNCTION insertAVL(node, key):
    IF node == NULL: RETURN new Node(key)
    // Standard BST insert...
    updateHeight(node)
    bf = height(node.left) - height(node.right)
    IF bf > 1 AND key < node.left.key:  RETURN rightRotate(node)          // LL
    IF bf < -1 AND key > node.right.key: RETURN leftRotate(node)         // RR
    IF bf > 1 AND key > node.left.key:   node.left = leftRotate(node.left); RETURN rightRotate(node) // LR
    IF bf < -1 AND key < node.right.key: node.right = rightRotate(node.right); RETURN leftRotate(node) // RL
    RETURN node`,
    implementations: {
      cpp: `struct AVLNode {
    int key, h = 1;
    AVLNode *left = nullptr, *right = nullptr;
    AVLNode(int k) : key(k) {}
};
int H(AVLNode* n) { return n ? n->h : 0; }
int BF(AVLNode* n) { return n ? H(n->left) - H(n->right) : 0; }

AVLNode* rightRotate(AVLNode* y) {
    AVLNode* x = y->left;
    y->left = x->right;
    x->right = y;
    y->h = 1 + max(H(y->left), H(y->right));
    x->h = 1 + max(H(x->left), H(x->right));
    return x;
}

AVLNode* leftRotate(AVLNode* x) {
    AVLNode* y = x->right;
    x->right = y->left;
    y->left = x;
    x->h = 1 + max(H(x->left), H(x->right));
    y->h = 1 + max(H(y->left), H(y->right));
    return y;
}

AVLNode* insertAVL(AVLNode* node, int key) {
    if (!node) return new AVLNode(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node;

    node->h = 1 + max(H(node->left), H(node->right));
    int bf = BF(node);
    if (bf > 1 && key < node->left->key) return rightRotate(node);
    if (bf < -1 && key > node->right->key) return leftRotate(node);
    if (bf > 1 && key > node->left->key) { node->left = leftRotate(node->left); return rightRotate(node); }
    if (bf < -1 && key < node->right->key) { node->right = rightRotate(node->right); return leftRotate(node); }
    return node;
}`,
      java: `class AVLNode {
    int key, h = 1;
    AVLNode left, right;
    AVLNode(int k) { key = k; }
}
int h(AVLNode n) { return n == null ? 0 : n.h; }
int bf(AVLNode n) { return n == null ? 0 : h(n.left) - h(n.right); }

AVLNode rightRotate(AVLNode y) {
    AVLNode x = y.left;
    y.left = x.right; x.right = y;
    y.h = 1 + Math.max(h(y.left), h(y.right));
    x.h = 1 + Math.max(h(x.left), h(x.right));
    return x;
}

AVLNode leftRotate(AVLNode x) {
    AVLNode y = x.right;
    x.right = y.left; y.left = x;
    x.h = 1 + Math.max(h(x.left), h(x.right));
    y.h = 1 + Math.max(h(y.left), h(y.right));
    return y;
}

AVLNode insertAVL(AVLNode node, int key) {
    if (node == null) return new AVLNode(key);
    if (key < node.key) node.left = insertAVL(node.left, key);
    else if (key > node.key) node.right = insertAVL(node.right, key);
    else return node;
    node.h = 1 + Math.max(h(node.left), h(node.right));
    int b = bf(node);
    if (b > 1 && key < node.left.key) return rightRotate(node);
    if (b < -1 && key > node.right.key) return leftRotate(node);
    if (b > 1 && key > node.left.key) { node.left = leftRotate(node.left); return rightRotate(node); }
    if (b < -1 && key < node.right.key) { node.right = rightRotate(node.right); return leftRotate(node); }
    return node;
}`,
      python: `class AVLNode:
    def __init__(self, key):
        self.key, self.h = key, 1
        self.left = self.right = None

def get_h(n): return n.h if n else 0
def get_bf(n): return get_h(n.left) - get_h(n.right) if n else 0

def right_rotate(y):
    x = y.left; y.left = x.right; x.right = y
    y.h = 1 + max(get_h(y.left), get_h(y.right))
    x.h = 1 + max(get_h(x.left), get_h(x.right))
    return x

def left_rotate(x):
    y = x.right; x.right = y.left; y.left = x
    x.h = 1 + max(get_h(x.left), get_h(x.right))
    y.h = 1 + max(get_h(y.left), get_h(y.right))
    return y

def insert_avl(node, key):
    if not node: return AVLNode(key)
    if key < node.key: node.left = insert_avl(node.left, key)
    elif key > node.key: node.right = insert_avl(node.right, key)
    else: return node
    node.h = 1 + max(get_h(node.left), get_h(node.right))
    bf = get_bf(node)
    if bf > 1 and key < node.left.key: return right_rotate(node)
    if bf < -1 and key > node.right.key: return left_rotate(node)
    if bf > 1 and key > node.left.key:
        node.left = left_rotate(node.left); return right_rotate(node)
    if bf < -1 and key < node.right.key:
        node.right = right_rotate(node.right); return left_rotate(node)
    return node`,
      javascript: `class AVLNode {
  constructor(key) { this.key = key; this.h = 1; this.left = null; this.right = null; }
}
const getH = (n) => (n ? n.h : 0);
const getBF = (n) => (n ? getH(n.left) - getH(n.right) : 0);

function rightRotate(y) {
  const x = y.left; y.left = x.right; x.right = y;
  y.h = 1 + Math.max(getH(y.left), getH(y.right));
  x.h = 1 + Math.max(getH(x.left), getH(x.right));
  return x;
}

function leftRotate(x) {
  const y = x.right; x.right = y.left; y.left = x;
  x.h = 1 + Math.max(getH(x.left), getH(x.right));
  y.h = 1 + Math.max(getH(y.left), getH(y.right));
  return y;
}

function insertAVL(node, key) {
  if (!node) return new AVLNode(key);
  if (key < node.key) node.left = insertAVL(node.left, key);
  else if (key > node.key) node.right = insertAVL(node.right, key);
  else return node;
  node.h = 1 + Math.max(getH(node.left), getH(node.right));
  const bf = getBF(node);
  if (bf > 1 && key < node.left.key) return rightRotate(node);
  if (bf < -1 && key > node.right.key) return leftRotate(node);
  if (bf > 1 && key > node.left.key) { node.left = leftRotate(node.left); return rightRotate(node); }
  if (bf < -1 && key < node.right.key) { node.right = rightRotate(node.right); return leftRotate(node); }
  return node;
}`,
    },
    applications: ['In-memory ordered indexes where lookups far outnumber insertions/deletions'],
    pitfalls: ['Updating height of parent BEFORE child during rotation—always update the moved-down node first!'],
  },
  {
    id: 'red-black',
    category: 'search-balanced',
    title: '7. Red-Black Tree',
    subtitle: '5 Color Invariants, O(1) amortized rotations & std::map / TreeMap internals',
    badge: 'STL / JDK Core',
    timeComplexity: 'O(log N) search / insert / delete',
    spaceComplexity: 'O(N)',
    visualKind: 'red-black',
    definition:
      'A Red-Black Tree is a self-balancing BST where each node stores 1 color bit (RED or BLACK). Its 5 invariants ensure the longest root-to-leaf path is at most twice the shortest path, guaranteeing height ≤ 2 · log₂(N + 1).',
    keyConcepts: [
      '1. Every node is RED or BLACK. 2. The Root is always BLACK. 3. Every NIL leaf is BLACK.',
      '4. No two consecutive RED nodes (a RED node cannot have a RED parent or RED child).',
      '5. Black-Height Invariant: Every simple path from a node to any descendant NIL leaf has the same number of BLACK nodes.',
      'Insert fixes: New node is inserted RED. If Uncle is RED → Recolor Parent, Uncle BLACK & Grandparent RED. If Uncle is BLACK → Rotate (LL/RR/LR/RL) + Recolor.',
      'Red-Black vs AVL: RBT does fewer rotations on insert/delete (≤ 2 rotations on insert, ≤ 3 on delete), making it ideal for std::map, std::set, and Java TreeMap.',
    ],
    pseudocode: `// Left-Leaning / Standard RB Insert Fixup (z is newly inserted RED node)
WHILE z.parent.color == RED:
    IF z.parent == z.parent.parent.left:
        uncle = z.parent.parent.right
        IF uncle.color == RED:                  // Case 1: Recolor
            z.parent.color = BLACK; uncle.color = BLACK
            z.parent.parent.color = RED
            z = z.parent.parent
        ELSE:
            IF z == z.parent.right:             // Case 2: LR -> convert to LL
                z = z.parent; leftRotate(z)
            z.parent.color = BLACK              // Case 3: LL -> rotate & recolor
            z.parent.parent.color = RED
            rightRotate(z.parent.parent)
    ELSE: (mirror left and right)
root.color = BLACK`,
    implementations: {
      cpp: `enum Color { RED, BLACK };
struct RBNode {
    int key; Color color = RED;
    RBNode *left = nullptr, *right = nullptr, *parent = nullptr;
    RBNode(int k) : key(k) {}
};

void leftRotate(RBNode*& root, RBNode* x) {
    RBNode* y = x->right;
    x->right = y->left;
    if (y->left) y->left->parent = x;
    y->parent = x->parent;
    if (!x->parent) root = y;
    else if (x == x->parent->left) x->parent->left = y;
    else x->parent->right = y;
    y->left = x; x->parent = y;
}

void fixInsert(RBNode*& root, RBNode* z) {
    while (z->parent && z->parent->color == RED) {
        RBNode* gp = z->parent->parent;
        if (z->parent == gp->left) {
            RBNode* u = gp->right;
            if (u && u->color == RED) {
                z->parent->color = BLACK; u->color = BLACK;
                gp->color = RED; z = gp;
            } else {
                if (z == z->parent->right) { z = z->parent; leftRotate(root, z); }
                z->parent->color = BLACK; gp->color = RED;
                // rightRotate(root, gp) symmetric to leftRotate
                break;
            }
        } else { break; /* symmetric right-side cases */ }
    }
    root->color = BLACK;
}`,
      java: `// Java TreeMap & TreeSet are built on Red-Black Trees.
// Left-Leaning Red-Black (LLRB) core invariant helper:
enum Color { RED, BLACK }
class RBNode {
    int key; Color color = Color.RED;
    RBNode left, right;
    RBNode(int k) { key = k; }
}
boolean isRed(RBNode n) { return n != null && n.color == Color.RED; }
RBNode rotateLeft(RBNode h) {
    RBNode x = h.right; h.right = x.left; x.left = h;
    x.color = h.color; h.color = Color.RED;
    return x;
}
void flipColors(RBNode h) {
    h.color = Color.RED;
    h.left.color = Color.BLACK;
    h.right.color = Color.BLACK;
}`,
      python: `RED, BLACK = True, False
class RBNode:
    def __init__(self, key):
        self.key = key
        self.color = RED
        self.left = self.right = None

def is_red(n):
    return n is not None and n.color == RED

def rotate_left(h):
    x = h.right; h.right = x.left; x.left = h
    x.color, h.color = h.color, RED
    return x

def flip_colors(h):
    h.color = RED
    h.left.color = h.right.color = BLACK`,
      javascript: `const RED = true, BLACK = false;
class RBNode {
  constructor(key) {
    this.key = key; this.color = RED;
    this.left = null; this.right = null;
  }
}
const isRed = (n) => n !== null && n.color === RED;
function rotateLeft(h) {
  const x = h.right; h.right = x.left; x.left = h;
  x.color = h.color; h.color = RED;
  return x;
}
function flipColors(h) {
  h.color = RED; h.left.color = BLACK; h.right.color = BLACK;
}`,
    },
    applications: ['C++ std::map / std::set', 'Java TreeMap / TreeSet', 'Linux Completely Fair Scheduler (CFS)'],
    pitfalls: ['Forgetting to reset `root.color = BLACK` after recoloring the grandparent at the root.'],
  },
];
