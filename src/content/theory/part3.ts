import type { TheoryModule } from '../../types/dsa';

export const THEORY_PART_3: Record<string, TheoryModule> = {
  'binary-trees': {
    topicId: 'binary-trees',
    introduction: {
      en: 'A Binary Tree is a hierarchical data structure where each node has at most two children: left and right. Most tree problems are solved elegantly using recursion (DFS) or a queue (BFS).',
      te: 'Binary Tree అనేది ప్రతి node కు గరిష్టంగా రెండు child nodes (left మరియు right) ఉండే hierarchical data structure. చాలా tree సమస్యలను recursion (DFS) లేదా queue (BFS) తో సులభంగా పరిష్కరిస్తాము.',
    },
    definition: {
      en: 'A connected acyclic graph rooted at a single node where every node has 0, 1, or 2 children.',
      te: 'ఒక root node నుండి మొదలై ప్రతి node కు 0, 1, లేదా 2 children ఉండే tree నిర్మాణం.',
    },
    whyNeeded: {
      en: 'Represents hierarchical data like file systems, DOM trees, organization charts, and expression trees.',
      te: 'File systems, HTML DOM trees మరియు organization charts వంటి hierarchical data ను చూపడానికి ఇది అవసరం.',
    },
    realWorldAnalogy: {
      en: 'A family tree or company org chart where a manager oversees up to two team leads.',
      te: 'కుటుంబ వృక్షం లేదా కంపెనీ org chart లాంటిది.',
    },
    howItWorks: {
      en: 'DFS visits subtrees deeply in three orders: Preorder (Root-Left-Right), Inorder (Left-Root-Right), Postorder (Left-Right-Root). BFS (Level Order) visits level-by-level using a queue.',
      te: 'DFS లో Preorder, Inorder, Postorder ఉంటాయి. BFS (Level Order) queue సహాయంతో ప్రతి level ను వరుసగా సందర్శిస్తుంది.',
    },
    internalWorking: {
      en: 'DFS uses the Call Stack (O(H) space where H is height). Morris Traversal achieves O(1) space by temporarily threading leaf right-pointers to inorder successors.',
      te: 'DFS Call Stack (O(H) space) వాడుతుంది. Morris Traversal తాత్కాలిక threads ద్వారా O(1) space లో traversal చేస్తుంది.',
    },
    memoryRepresentation: {
      en: 'Each `TreeNode` stores `val`, `left*`, and `right*` pointers on the Heap.',
      te: 'ప్రతి `TreeNode` Heap లో `val`, `left*`, మరియు `right*` pointers ను store చేస్తుంది.',
    },
    terminology: [
      { term: 'Height / Depth', meaning: { en: 'Height = longest path from node to a leaf; Depth = distance from root.', te: 'Height = leaf వరకు గల దూరం; Depth = root నుండి దూరం.' } },
      { term: 'Diameter', meaning: { en: 'Longest path between any two nodes (may or may not pass through root).', te: 'ఏవైనా రెండు nodes మధ్య గల అత్యంత పొడవైన మార్గం.' } },
      { term: 'LCA', meaning: { en: 'Lowest Common Ancestor: deepest node that is an ancestor of both p and q.', te: 'రెండు nodes కు ఉమ్మడిగా ఉన్న అత్యంత లోతైన పూర్వీకుడు (Lowest Common Ancestor).' } },
    ],
    cppSyntax: `struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};`,
    basicImplementation: {
      title: 'Height & Diameter of Binary Tree in C++',
      code: `int heightAndDiameter(TreeNode* root, int& diameter) {
    if (!root) return 0;
    int lh = heightAndDiameter(root->left, diameter);
    int rh = heightAndDiameter(root->right, diameter);
    diameter = max(diameter, lh + rh);
    return 1 + max(lh, rh);
}`,
      explanation: {
        en: 'Computes subtree heights bottom-up while updating `diameter = max(diameter, lh + rh)` at each node in O(n) single pass.',
        te: 'ఒకే O(n) pass లో ప్రతి node వద్ద ఎడమ, కుడి ఎత్తులను లెక్కిస్తూ diameter ను update చేస్తుంది.',
      },
    },
    visualType: 'tree',
    stepByStepExamples: [
      {
        title: { en: 'Traversals on Tree [1, 2, 3]', te: 'Tree [1, 2, 3] Traversals' },
        input: 'Root=1, Left=2, Right=3',
        steps: [
          { en: 'Preorder (Root-L-R): 1, 2, 3', te: 'Preorder: 1, 2, 3' },
          { en: 'Inorder (L-Root-R): 2, 1, 3', te: 'Inorder: 2, 1, 3' },
          { en: 'Postorder (L-R-Root): 2, 3, 1', te: 'Postorder: 2, 3, 1' },
        ],
        output: 'Level Order: [1], [2, 3]',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Balanced Binary Tree & Views', te: 'Balanced Binary Tree & Views' },
        content: {
          en: 'A tree is height-balanced if `|lh - rh| <= 1` for every node. Top/Bottom/Left/Right views combine BFS with horizontal distance (hd) or level tracking.',
          te: 'ప్రతి node వద్ద `|lh - rh| <= 1` ఉంటే అది Balanced Tree. Top/Bottom/Side views ను BFS తో సులభంగా పొందవచ్చు.',
        },
      },
      {
        title: { en: 'Binary Tree Classifications & Morris Traversal', te: 'Binary Tree రకాలు & Morris Traversal' },
        content: {
          en: 'Full BT: 0 or 2 children per node. Complete BT: all levels full except possibly last (filled left-to-right). Perfect BT: all leaves at same level (2^h - 1 nodes). Skewed BT: every node has 1 child (O(n) height). Morris Traversal achieves O(1) space Inorder/Preorder by temporarily linking the inorder predecessor’s right pointer to `curr`.',
          te: 'Full, Complete, Perfect మరియు Skewed Binary Trees మధ్య తేడాలు మరియు O(1) space Morris Traversal.',
        },
      },
      {
        title: { en: 'Iterative DFS Traversals (1-Stack & 2-Stack)', te: 'Iterative DFS Traversals (Stack ఉపయోగించి)' },
        content: {
          en: 'Iterative Preorder: push `root`, pop `cur`, print, push `right` then `left`. Iterative Inorder: push all left nodes down to null, pop, print, move to `right`. Iterative Postorder: either use 2 stacks (reverse of Root-Right-Left) or 1 stack with a `lastVisited` pointer. All run in O(n) time and O(H) space.',
          te: 'Recursion లేకుండా Stack తో Preorder, Inorder మరియు Postorder traversals ను O(n) లో చేయవచ్చు.',
        },
      },
      {
        title: { en: 'Zigzag, Boundary, Vertical Order & Top/Bottom/Side Views', te: 'Zigzag, Boundary, Vertical Order & Tree Views' },
        content: {
          en: 'Zigzag BFS toggles left-to-right vs right-to-left per level. Boundary Traversal prints: root → left boundary (excluding leaves) → all leaves (left-to-right) → right boundary bottom-up. Vertical Order maps `(horizontalDistance, level)` using BFS. Top View takes the first node at each `hd`; Bottom View takes the last node at each `hd`; Left/Right Views take the first/last node at each `level`.',
          te: 'Zigzag, Boundary మరియు Vertical Order traversals తో పాటు Top, Bottom, Left, Right views ను BFS మరియు horizontal distance (hd) తో పొందవచ్చు.',
        },
      },
      {
        title: { en: 'Tree Construction & Serialization / Deserialization', te: 'Tree Construction & Serialization / Deserialization' },
        content: {
          en: 'A unique Binary Tree can be reconstructed from `Preorder + Inorder` (or `Postorder + Inorder`) in O(n) using a HashMap of Inorder indices. Serialization encodes the tree into a string using BFS/Preorder with `#` markers for `nullptr`, and Deserialization rebuilds the exact tree in O(n) time.',
          te: 'Preorder + Inorder తో O(n) లో Binary Tree ను నిర్మించవచ్చు. `#` (null) గుర్తులతో tree ను string గా serialize మరియు deserialize చేయవచ్చు.',
        },
      },
    ],
    applications: [
      { en: 'Syntax trees in compilers, Huffman trees, decision trees, DOM.', te: 'Compilers లో syntax trees, Huffman trees, DOM.' },
    ],
    advantages: [
      { en: 'Natural representation for hierarchical relationships.', te: 'Hierarchical సంబంధాలను సహజంగా చూపుతుంది.' },
    ],
    disadvantages: [
      { en: 'Skewed trees degrade height from O(log n) to O(n).', te: 'ఒకవైపుకు వంగిన (skewed) trees లో ఎత్తు O(n) అవుతుంది.' },
    ],
    timeComplexity: [
      { operation: 'DFS / BFS Traversal', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      { operation: 'Height / Diameter / LCA', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    ],
    spaceComplexity: { en: 'O(H) for DFS stack (O(log n) balanced, O(n) skewed); O(W) for BFS queue.', te: 'DFS కు O(H), BFS కు O(W).' },
    commonMistakes: [
      { en: 'Forgetting `if (!root) return 0;` base case.', te: '`if (!root)` base case మర్చిపోవడం.' },
    ],
    interviewConcepts: [
      { en: 'Maximum Path Sum, Vertical Order Traversal, Nodes at Distance K, Serialize/Deserialize.', te: 'Max Path Sum, Vertical Order, Distance K, Serialize/Deserialize.' },
    ],
    faqs: [
      {
        q: { en: 'Which traversal gives sorted order in a BST?', te: 'BST లో ఏ traversal sorted order ఇస్తుంది?' },
        a: { en: 'Inorder traversal (Left → Root → Right).', te: 'Inorder traversal (Left → Root → Right).' },
      },
    ],
  },

  bst: {
    topicId: 'bst',
    introduction: {
      en: 'A Binary Search Tree (BST) organizes nodes so that searching, insertion, and deletion can skip half the tree at every step—just like Binary Search on an array.',
      te: 'Binary Search Tree (BST) లో ప్రతి అడుగులో సగం tree ని వదిలేస్తూ searching, insertion మరియు deletion చేయవచ్చు.',
    },
    definition: {
      en: 'A binary tree where for every node `x`, all keys in `x->left` are `< x->val` and all keys in `x->right` are `> x->val`.',
      te: 'ప్రతి node `x` కు ఎడమవైపు ఉన్న విలువలు `x` కంటే తక్కువగా, కుడివైపు ఉన్న విలువలు `x` కంటే ఎక్కువగా ఉండే binary tree.',
    },
    whyNeeded: {
      en: 'Supports dynamic sorted data: fast search, insert, delete, floor/ceil, and range queries.',
      te: 'Dynamic గా మారే sorted data లో వేగవంతమైన search, insert, delete కోసం ఇది అవసరం.',
    },
    realWorldAnalogy: {
      en: 'A smart signpost at every fork: "Smaller numbers go left, larger numbers go right."',
      te: 'ప్రతి మలుపు వద్ద ఉండే బోర్డు లాంటిది: "చిన్న సంఖ్యలు ఎడమవైపు, పెద్ద సంఖ్యలు కుడివైపు వెళ్ళండి."',
    },
    howItWorks: {
      en: 'Compare target with `root->val`: if equal, found; if smaller, go left; if larger, go right. Deletion replaces a two-child node with its Inorder Successor.',
      te: 'Target ను `root->val` తో పోల్చి చిన్నదైతే ఎడమవైపు, పెద్దదైతే కుడివైపు వెళ్తాము. Delete చేసేటప్పుడు రెండు children ఉంటే Inorder Successor తో మారుస్తాము.',
    },
    internalWorking: {
      en: 'Self-balancing BSTs (AVL, Red-Black Trees used in C++ `std::map` / `std::set`) guarantee height H = O(log n).',
      te: 'C++ `std::map` / `std::set` లోని Red-Black Trees ఎత్తును ఎప్పుడూ O(log n) లో ఉంచుతాయి.',
    },
    memoryRepresentation: {
      en: 'Same `TreeNode` structure as Binary Tree.',
      te: 'Binary Tree లాగే `TreeNode` structure వాడుతుంది.',
    },
    terminology: [
      { term: 'Inorder Successor', meaning: { en: 'Smallest node in the right subtree (next larger value).', te: 'కుడి subtree లోని అతి చిన్న విలువ.' } },
      { term: 'Floor / Ceil', meaning: { en: 'Largest key ≤ target / Smallest key ≥ target.', te: 'target కంటే ≤ గరిష్ట విలువ / ≥ కనిష్ట విలువ.' } },
    ],
    cppSyntax: `TreeNode* searchBST(TreeNode* root, int val) {
    while (root && root->val != val)
        root = (val < root->val) ? root->left : root->right;
    return root;
}`,
    basicImplementation: {
      title: 'Validate BST using Min/Max Bounds',
      code: `bool isValidBST(TreeNode* root, long minVal = LONG_MIN, long maxVal = LONG_MAX) {
    if (!root) return true;
    if (root->val <= minVal || root->val >= maxVal) return false;
    return isValidBST(root->left, minVal, root->val) &&
           isValidBST(root->right, root->val, maxVal);
}`,
      explanation: {
        en: 'Passes down valid `(minVal, maxVal)` range for every subtree rather than only checking immediate children.',
        te: 'కేవలం పక్కన ఉన్న children నే కాకుండా, మొత్తం subtree కు `(minVal, maxVal)` పరిధిని పంపుతూ BST ను తనిఖీ చేస్తుంది.',
      },
    },
    visualType: 'bst',
    stepByStepExamples: [
      {
        title: { en: 'Search 6 in BST [8, 3, 10, 1, 6]', te: 'BST లో 6 వెతకడం' },
        input: 'target = 6',
        steps: [
          { en: 'At 8: 6 < 8 → go left to 3', te: '8 వద్ద: 6 < 8 → ఎడమవైపు 3 కు వెళ్ళండి' },
          { en: 'At 3: 6 > 3 → go right to 6 → Found!', te: '3 వద్ద: 6 > 3 → కుడివైపు 6 దొరికింది!' },
        ],
        output: 'Node(6)',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'LCA in BST in O(H) Time & O(1) Space', te: 'BST లో O(H) లో LCA కనుగొనడం' },
        content: {
          en: 'If both `p` and `q` are smaller than `root`, go left; if both are larger, go right; otherwise `root` is the split point and thus the LCA!',
          te: 'రెండూ `root` కంటే చిన్నవైతే ఎడమవైపు, పెద్దవైతే కుడివైపు వెళ్ళండి; విడిపోయే node ఏ LCA అవుతుంది!',
        },
      },
      {
        title: { en: 'AVL, Red-Black, Segment Tree, Fenwick Tree & Binary Lifting', te: 'AVL, Segment Tree, Fenwick Tree & Binary Lifting' },
        content: {
          en: 'AVL Trees enforce `|bf| <= 1` via LL, RR, LR, RL rotations in O(log n). Segment Trees answer range queries (`sum/min/max`) and range updates (via Lazy Propagation) in O(log n). Fenwick Trees (BIT) compute prefix sums in O(log n) using `i += i & -i`. Binary Lifting precomputes `up[u][k]` (2^k-th ancestor) for O(log n) LCA queries.',
          te: 'AVL rotations, Segment Trees (Lazy Propagation), Fenwick Tree (BIT) మరియు Binary Lifting తో O(log n) LCA.',
        },
      },
      {
        title: { en: 'BST Deletion, Floor/Ceil, Sparse Tables & Tree DP', te: 'BST Deletion, Floor/Ceil, Sparse Tables & Tree DP' },
        content: {
          en: 'BST Deletion has 3 cases: (1) leaf → delete directly, (2) 1 child → bypass node, (3) 2 children → replace value with Inorder Successor (smallest in right subtree) and delete successor. Floor is largest key <= target; Ceil is smallest key >= target. Sparse Tables answer static Range Minimum Queries (RMQ) in O(1) after O(n log n) build. Tree DP computes subtree states bottom-up (e.g., max independent set / diameter / rerooting DP).',
          te: 'BST లో 2 children ఉన్న node ను delete చేయడానికి Inorder Successor వాడతారు. Static RMQ కు Sparse Table O(1) query ఇస్తుంది.',
        },
      },
    ],
    applications: [
      { en: 'C++ `std::set` / `std::map`, database range indexes, leaderboards.', te: 'C++ `std::set` / `std::map`, database indexes.' },
    ],
    advantages: [
      { en: 'O(log n) search, insert, delete, and sorted iteration when balanced.', te: 'Balanced గా ఉన్నప్పుడు O(log n) లో search, insert, delete.' },
    ],
    disadvantages: [
      { en: 'Degrades to O(n) if inserted in sorted order without balancing.', te: 'Sort చేసిన క్రమంలో insert చేస్తే O(n) అవుతుంది.' },
    ],
    timeComplexity: [
      { operation: 'Search / Insert / Delete', best: 'O(log n)', average: 'O(log n)', worst: 'O(n)' },
    ],
    spaceComplexity: { en: 'O(1) iterative search; O(H) recursive.', te: 'Iterative కు O(1); recursive కు O(H).' },
    commonMistakes: [
      { en: 'Validating BST by only checking `left->val < root->val < right->val` (misses deep violations).', te: 'కేవలం immediate children ను మాత్రమే పోల్చి BST అని నమ్మడం.' },
    ],
    interviewConcepts: [
      { en: 'Kth Smallest in BST, BST Iterator (O(H) space), Recover BST, Largest BST in Binary Tree.', te: 'Kth Smallest, BST Iterator, Recover BST.' },
    ],
    faqs: [
      {
        q: { en: 'Why use `LONG_MIN` and `LONG_MAX` in `isValidBST`?', te: '`isValidBST` లో `LONG_MIN`, `LONG_MAX` ఎందుకు వాడతారు?' },
        a: { en: 'Because node values themselves can be `INT_MIN` or `INT_MAX`.', te: 'Node విలువలు స్వయంగా `INT_MIN` లేదా `INT_MAX` కావచ్చు కాబట్టి.' },
      },
    ],
  },

  graphs: {
    topicId: 'graphs',
    introduction: {
      en: 'Graphs model networks of relationships—cities and roads, social networks, course prerequisites, and internet routing. Mastering BFS, DFS, Topological Sort, Shortest Paths, and DSU unlocks a huge class of interview problems.',
      te: 'Graphs అనేవి నగరాలు-రోడ్లు, social networks, course prerequisites వంటి సంబంధాలను చూపుతాయి. BFS, DFS, Topological Sort, Shortest Paths మరియు DSU నేర్చుకోవడం చాలా ముఖ్యం.',
    },
    definition: {
      en: 'A pair G = (V, E) where V is a set of vertices (nodes) and E is a set of edges (directed/undirected, weighted/unweighted) connecting pairs of vertices.',
      te: 'Vertices (V) మరియు వాటిని కలిపే edges (E) ల సమూహం G = (V, E).',
    },
    whyNeeded: {
      en: 'Trees cannot represent cycles or many-to-many connections; graphs model arbitrary networks.',
      te: 'Cycles లేదా అనేక సంబంధాలను చూపడానికి trees సరిపోవు; అందుకు graphs అవసరం.',
    },
    realWorldAnalogy: {
      en: 'Google Maps: intersections are vertices, roads are weighted edges (distance/time), and Dijkstra finds the fastest route.',
      te: 'Google Maps లాంటిది: కూడళ్ళు vertices, రోడ్లు weighted edges, మరియు Dijkstra తక్కువ దూరపు మార్గాన్ని చూపుతుంది.',
    },
    howItWorks: {
      en: 'Represented via Adjacency Matrix (`O(V²)` space) or Adjacency List (`O(V + E)` space). Always track a `visited` array to avoid infinite loops in cycles.',
      te: 'Adjacency Matrix లేదా Adjacency List లో store చేస్తాము. Cycles లో చిక్కుకోకుండా `visited` array వాడతాము.',
    },
    internalWorking: {
      en: 'BFS explores layer-by-layer with a Queue (shortest path in unweighted graphs). DFS explores deeply with Recursion/Stack. Dijkstra uses a Min-Heap for non-negative weights.',
      te: 'BFS Queue తో పొరలవారీగా వెళ్తుంది. DFS Recursion తో లోతుగా వెళ్తుంది. Dijkstra Min-Heap తో shortest path కనుగొంటుంది.',
    },
    memoryRepresentation: {
      en: '`vector<vector<int>> adj(V)` or `vector<vector<pair<int,int>>> adj(V)` for weighted graphs.',
      te: 'Weighted graphs కోసం `vector<vector<pair<int,int>>> adj(V)` వాడతాము.',
    },
    terminology: [
      { term: 'Topological Sort', meaning: { en: 'Linear ordering of DAG vertices such that for every edge u→v, u comes before v.', te: 'DAG లో ప్రతి edge u→v కు u ముందు, v తర్వాత వచ్చేలా అమర్చే క్రమం.' } },
      { term: 'DSU (Union-Find)', meaning: { en: 'Tracks connected components with Path Compression & Union by Rank in ~O(1) amortized.', te: 'Connected components ను దాదాపు O(1) లో కలిపే మరియు తనిఖీ చేసే structure.' } },
    ],
    cppSyntax: `vector<vector<int>> adj(n);
adj[u].push_back(v);
adj[v].push_back(u); // omit for directed graph`,
    basicImplementation: {
      title: 'BFS Traversal & Dijkstra’s Shortest Path',
      code: `vector<int> dijkstra(int V, vector<vector<pair<int,int>>>& adj, int src) {
    vector<int> dist(V, 1e9);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
      explanation: {
        en: 'Greedily relaxes edges from the closest unvisited vertex using a Min-Heap in O((V + E) log V) time.',
        te: 'Min-Heap సహాయంతో అతి దగ్గరి vertex నుండి edges ను relax చేస్తూ O((V + E) log V) లో shortest paths కనుగొంటుంది.',
      },
    },
    visualType: 'graph',
    stepByStepExamples: [
      {
        title: { en: 'BFS from Node 0', te: 'Node 0 నుండి BFS' },
        input: 'Edges: 0-1, 0-2, 1-3',
        steps: [
          { en: 'Queue: [0], visited={0}', te: 'Queue: [0], visited={0}' },
          { en: 'Pop 0 → push 1, 2', te: '0 తీసి 1, 2 లను push చేయండి' },
          { en: 'Pop 1 → push 3; Pop 2; Pop 3', te: '1 → 3 push; ఆపై 2, 3' },
        ],
        output: '0, 1, 2, 3',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Shortest Path Cheat Sheet', te: 'Shortest Path అల్గోరిథమ్స్' },
        content: {
          en: 'Unweighted → BFS O(V+E). DAG → Topo Sort + Relax O(V+E). Non-negative weights → Dijkstra O((V+E) log V). Negative weights → Bellman-Ford O(V·E). All-pairs → Floyd-Warshall O(V³).',
          te: 'Unweighted → BFS; DAG → Topo Sort; Positive weights → Dijkstra; Negative weights → Bellman-Ford; All-pairs → Floyd-Warshall.',
        },
      },
      {
        title: { en: 'Advanced Graphs: 0-1 BFS, Bipartite, Tarjan Bridges & SCC', te: '0-1 BFS, Bipartite, Tarjan Bridges & SCC' },
        content: {
          en: '0-1 BFS uses a Deque (`push_front` for weight 0, `push_back` for weight 1) in O(V+E). Bipartite graphs are 2-colorable (no odd-length cycles). Tarjan’s algorithm tracks `tin[u]` and `low[u]`: edge (u, v) is a Bridge iff `low[v] > tin[u]`. Kosaraju finds Strongly Connected Components (SCC) via two DFS passes (finish order + reversed graph).',
          te: '0-1 BFS లో Deque వాడతారు. Tarjan లో `low[v] > tin[u]` అయితే అది Bridge. Kosaraju రెండు DFS లతో SCC కనుగొంటుంది.',
        },
      },
    ],
    applications: [
      { en: 'Maps navigation, dependency resolution (npm/cmake), network routing, social graphs.', te: 'Maps navigation, dependency resolution, social networks.' },
    ],
    advantages: [
      { en: 'Models any arbitrary relationship network.', te: 'ఎలాంటి సంబంధాల నెట్‌వర్క్‌నైనా చూపగలదు.' },
    ],
    disadvantages: [
      { en: 'Dense graphs require O(V²) edges; negative cycles break shortest-path definitions.', te: 'ఎక్కువ edges ఉన్నప్పుడు memory ఎక్కువ పడుతుంది.' },
    ],
    timeComplexity: [
      { operation: 'BFS / DFS (Adj List)', best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' },
      { operation: 'Dijkstra (Min-Heap)', best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)' },
      { operation: 'Kruskal MST (DSU)', best: 'O(E log E)', average: 'O(E log E)', worst: 'O(E log E)' },
    ],
    spaceComplexity: { en: 'O(V + E) for adjacency list and visited/distance arrays.', te: 'Adjacency list మరియు arrays కు O(V + E).' },
    commonMistakes: [
      { en: 'Using Dijkstra when negative edge weights exist (use Bellman-Ford instead).', te: 'Negative edge weights ఉన్నప్పుడు Dijkstra వాడటం.' },
      { en: 'Marking `visited` on pop instead of push in BFS (causes duplicate queue pushes).', te: 'BFS లో push చేసేటప్పుడు కాకుండా pop చేసేటప్పుడు `visited` mark చేయడం.' },
    ],
    interviewConcepts: [
      { en: 'Kahn’s Algorithm (Cycle in Directed Graph), Disjoint Set Union, Bridges (Tarjan’s), Kosaraju SCC.', te: 'Kahn’s Algorithm, DSU, Bridges (Tarjan’s), Kosaraju.' },
    ],
    faqs: [
      {
        q: { en: 'Why is `if (d > dist[u]) continue;` important in Dijkstra?', te: 'Dijkstra లో `if (d > dist[u]) continue;` ఎందుకు ముఖ్యం?' },
        a: { en: 'It skips stale entries in the priority queue, keeping complexity O((V + E) log V).', te: 'Priority queue లోని పాత (stale) విలువలను వదిలేయడానికి ఇది అవసరం.' },
      },
    ],
  },

  dp: {
    topicId: 'dp',
    introduction: {
      en: 'Dynamic Programming (DP) turns exponential brute-force recursion into polynomial-time solutions by caching answers to overlapping subproblems.',
      te: 'Dynamic Programming (DP) పునరావృతమయ్యే subproblems సమాధానాలను store చేయడం ద్వారా exponential recursion ను వేగవంతమైన polynomial-time లోకి మారుస్తుంది.',
    },
    definition: {
      en: 'An optimization technique applicable when a problem has (1) Optimal Substructure and (2) Overlapping Subproblems.',
      te: '(1) Optimal Substructure మరియు (2) Overlapping Subproblems ఉన్న సమస్యలకు వర్తించే optimization పద్ధతి.',
    },
    whyNeeded: {
      en: 'Naive recursive Fibonacci takes O(2^n) (~10^15 ops for n=50); DP computes it in O(n) time and O(1) space!',
      te: 'సాధారణ Fibonacci O(2^n) తీసుకుంటుంది; DP దానిని O(n) సమయం మరియు O(1) space లో చేస్తుంది!',
    },
    realWorldAnalogy: {
      en: 'Writing down `1+1+1+1+1 = 5` on paper: if someone adds `+1` at the end, you don’t recount from 1—you reuse `5` to get `6`!',
      te: 'ఒకసారి లెక్కించిన విలువను కాగితంపై రాసిపెట్టుకుని, మళ్ళీ అడిగినప్పుడు తిరిగి లెక్కించకుండా నేరుగా చూడటం లాంటిది.',
    },
    howItWorks: {
      en: 'Follow the 4-step DP progression: (1) Express in terms of index/state → (2) Explore all choices → (3) Memoize (Top-Down) → (4) Tabulate (Bottom-Up) → (5) Space Optimize.',
      te: '4 దశలు: (1) State ను నిర్వచించండి → (2) Choices రాయండి → (3) Memoization → (4) Tabulation → (5) Space Optimization.',
    },
    internalWorking: {
      en: 'Memoization caches recursive calls in a `dp` table. Tabulation fills the `dp` table iteratively from base cases, eliminating recursion stack overhead.',
      te: 'Memoization recursion ఫలితాలను `dp` table లో store చేస్తుంది. Tabulation base cases నుండి iteratively table ని నింపుతుంది.',
    },
    memoryRepresentation: {
      en: '1D `vector<int> dp(n+1)` or 2D `vector<vector<int>> dp(n+1, vector<int>(m+1))`; often reducible to 1 or 2 rows (`prev`, `curr`).',
      te: '1D లేదా 2D `dp` arrays; తరచుగా కేవలం రెండు rows (`prev`, `curr`) కు తగ్గించవచ్చు.',
    },
    terminology: [
      { term: 'Memoization', meaning: { en: 'Top-down recursion + caching.', te: 'Top-down recursion + caching.' } },
      { term: 'Tabulation', meaning: { en: 'Bottom-up iterative table filling.', te: 'Bottom-up iterative table నింపడం.' } },
    ],
    cppSyntax: `// Space-optimized Fibonacci / Climbing Stairs
int prev2 = 1, prev1 = 1;
for (int i = 2; i <= n; i++) {
    int curr = prev1 + prev2;
    prev2 = prev1; prev1 = curr;
}`,
    basicImplementation: {
      title: '0/1 Knapsack (Space-Optimized Tabulation)',
      code: `int knapsack(int W, const vector<int>& wt, const vector<int>& val) {
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); i++) {
        for (int w = W; w >= wt[i]; w--) { // Reverse loop prevents reusing same item!
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
        }
    }
    return dp[W];
}`,
      explanation: {
        en: 'Iterating capacity `w` backwards from `W` to `wt[i]` ensures each item is used at most once in O(n·W) time and O(W) space.',
        te: '`w` ను వెనుక నుండి (`W` నుండి `wt[i]` వరకు) లెక్కించడం వల్ల ప్రతి వస్తువు గరిష్టంగా ఒక్కసారి మాత్రమే వాడబడుతుంది (O(W) space).',
      },
    },
    visualType: 'dp',
    stepByStepExamples: [
      {
        title: { en: 'Climbing Stairs (n = 4)', te: 'Climbing Stairs (n = 4)' },
        input: 'n = 4',
        steps: [
          { en: 'dp[0]=1, dp[1]=1', te: 'dp[0]=1, dp[1]=1' },
          { en: 'dp[2]=2, dp[3]=3, dp[4]=5', te: 'dp[2]=2, dp[3]=3, dp[4]=5' },
        ],
        output: '5 ways',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Major DP Patterns', te: 'ముఖ్యమైన DP Patterns' },
        content: {
          en: '1D DP (House Robber), Grid DP (Unique Paths), Subsequence/Knapsack, String DP (LCS, Edit Distance), Stock DP (state machine: buy/hold), LIS, and Partition DP (Matrix Chain Multiplication).',
          te: '1D DP, Grid DP, Knapsack, String DP (LCS, Edit Distance), Stock DP, LIS, మరియు Partition DP (MCM).',
        },
      },
      {
        title: { en: 'Advanced DP: Bitmask DP, Digit DP & Tree DP', te: 'Bitmask DP, Digit DP & Tree DP' },
        content: {
          en: 'Bitmask DP encodes visited subsets of size n <= 20 in an integer mask `dp[mask][last]` (e.g., Travelling Salesman). Digit DP counts integers in `[L, R]` satisfying digit properties using `dp[pos][tight][state]`. Tree DP computes subtree answers bottom-up (e.g., House Robber III, Tree Diameter).',
          te: 'Bitmask DP చిన్న subsets కోసం, Digit DP సంఖ్యల అంకెలపై నియమాల కోసం, మరియు Tree DP trees పై optimization కోసం వాడతారు.',
        },
      },
    ],
    applications: [
      { en: 'Sequence alignment (bioinformatics), spell checkers (Edit Distance), resource allocation.', te: 'DNA alignment, spell checkers (Edit Distance), resource allocation.' },
    ],
    advantages: [
      { en: 'Solves optimization & counting problems exponentially faster than brute force.', te: 'Brute force కంటే అత్యంత వేగంగా optimization సమస్యలను పరిష్కరిస్తుంది.' },
    ],
    disadvantages: [
      { en: 'Identifying the state and transition takes practice; 2D/3D tables can use significant RAM.', te: 'State మరియు transition గుర్తించడానికి సాధన అవసరం.' },
    ],
    timeComplexity: [
      { operation: '1D DP', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
      { operation: '2D / String / Knapsack DP', best: 'O(n · m)', average: 'O(n · m)', worst: 'O(n · m)' },
      { operation: 'Partition (MCM) DP', best: 'O(n³)', average: 'O(n³)', worst: 'O(n³)' },
    ],
    spaceComplexity: { en: 'O(n) or O(n·m), often space-optimized to O(m) or O(1).', te: 'O(n) లేదా O(n·m), తరచుగా O(m) లేదా O(1) కు తగ్గించవచ్చు.' },
    commonMistakes: [
      { en: 'Using forward loop instead of backward loop in 1D 0/1 Knapsack.', te: '1D 0/1 Knapsack లో వెనుక నుండి కాకుండా ముందు నుండి loop రాయడం.' },
    ],
    interviewConcepts: [
      { en: 'LCS, Edit Distance, Longest Increasing Subsequence (O(n log n) Patience Sorting), Burst Balloons.', te: 'LCS, Edit Distance, LIS, Burst Balloons.' },
    ],
    faqs: [
      {
        q: { en: 'Should I start with Memoization or Tabulation in an interview?', te: 'Interview లో Memoization తో మొదలుపెట్టాలా లేక Tabulation తోనా?' },
        a: { en: 'Start with Memoization—it is easier to derive from recursion—then convert to Tabulation and space-optimize if asked.', te: 'ముందు Memoization రాయడం సులభం; ఆపై Tabulation మరియు space optimization చేయండి.' },
      },
    ],
  },

  tries: {
    topicId: 'tries',
    introduction: {
      en: 'A Trie (Prefix Tree) stores strings character-by-character in a tree so that prefix lookups, autocomplete, and Bit-XOR maximization run in O(L) time, independent of dictionary size.',
      te: 'Trie (Prefix Tree) పదాలను అక్షరం-అక్షరంగా tree లో store చేస్తుంది. Autocomplete, dictionary search మరియు Bit-XOR సమస్యలు O(L) లో పూర్తవుతాయి.',
    },
    definition: {
      en: 'A multi-way tree where each edge represents a character (or bit 0/1) and nodes mark word endings.',
      te: 'ప్రతి edge ఒక అక్షరాన్ని (లేదా bit 0/1) సూచించే multi-way tree.',
    },
    whyNeeded: {
      en: 'Unlike a Hash Map, a Trie efficiently answers prefix queries ("all words starting with `app`") and maximum XOR queries.',
      te: 'Hash Map లో సాధ్యం కాని prefix queries (`startsWith`) మరియు maximum XOR queries ను Trie వేగంగా చేస్తుంది.',
    },
    realWorldAnalogy: {
      en: 'Phone keyboard autocomplete: typing "pro" immediately narrows down to "program", "project", "profile".',
      te: 'ఫోన్ keyboard autocomplete లాంటిది: "pro" టైప్ చేయగానే ఆ prefix తో మొదలయ్యే పదాలన్నీ వెంటనే కనిపిస్తాయి.',
    },
    howItWorks: {
      en: 'Each `TrieNode` has `children[26]` (or `[2]` for Bit Trie) and `isEnd`. Insert/Search walks `L` steps down the tree.',
      te: 'ప్రతి `TrieNode` లో `children[26]` (Bit Trie కు `[2]`) మరియు `isEnd` ఉంటాయి.',
    },
    internalWorking: {
      en: 'Shared prefixes share the exact same ancestor nodes, saving space when many words share prefixes.',
      te: 'ఒకే prefix ఉన్న పదాలు ఉమ్మడి nodes ను పంచుకుంటాయి.',
    },
    memoryRepresentation: {
      en: 'Each node holds 26 pointers (~208 bytes on 64-bit) plus flags/counters.',
      te: 'ప్రతి node లో 26 pointers మరియు flags ఉంటాయి.',
    },
    terminology: [
      { term: 'Bit Trie', meaning: { en: 'A binary trie storing 31-bit representations of integers from MSB to LSB.', te: 'సంఖ్యల 31 bits ను MSB నుండి LSB వరకు store చేసే binary trie.' } },
    ],
    cppSyntax: `struct TrieNode {
    TrieNode* links[26] = {};
    bool flag = false;
};`,
    basicImplementation: {
      title: 'Trie Insert, Search & StartsWith in C++',
      code: `class Trie {
    struct Node {
        Node* links[26] = {};
        bool isEnd = false;
    };
    Node* root = new Node();
public:
    void insert(const string& word) {
        Node* cur = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!cur->links[idx]) cur->links[idx] = new Node();
            cur = cur->links[idx];
        }
        cur->isEnd = true;
    }
    bool search(const string& word) {
        Node* cur = root;
        for (char c : word) {
            cur = cur->links[c - 'a'];
            if (!cur) return false;
        }
        return cur->isEnd;
    }
    bool startsWith(const string& prefix) {
        Node* cur = root;
        for (char c : prefix) {
            cur = cur->links[c - 'a'];
            if (!cur) return false;
        }
        return true;
    }
};`,
      explanation: {
        en: 'Every operation walks at most `word.length()` nodes in O(L) time.',
        te: 'ప్రతి operation గరిష్టంగా పదం పొడవు `L` దశలలో O(L) సమయంలో పూర్తవుతుంది.',
      },
    },
    visualType: 'trie',
    stepByStepExamples: [
      {
        title: { en: 'Insert "app" and "apple"', te: '"app" మరియు "apple" Insert చేయడం' },
        input: 'insert("app"), insert("apple")',
        steps: [
          { en: 'Create a → p → p (mark isEnd=true)', te: 'a → p → p (isEnd=true)' },
          { en: 'Reuse a → p → p, add l → e (mark isEnd=true)', te: 'a → p → p ను తిరిగి వాడి l → e కలపండి' },
        ],
        output: 'search("app")=true, startsWith("ap")=true',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Maximum XOR of Two Numbers using Bit Trie', te: 'Bit Trie తో Maximum XOR' },
        content: {
          en: 'Insert all numbers bit-by-bit (bit 30 down to 0). To maximize `x ^ y`, greedily take the opposite bit `1 - bit` at each level if it exists.',
          te: 'సంఖ్యల bits ను (30 నుండి 0 వరకు) Trie లో వేసి, గరిష్ట XOR కోసం ప్రతి స్థాయిలో వ్యతిరేక bit (`1 - bit`) ను ఎంచుకుంటాము.',
        },
      },
      {
        title: { en: 'Trie II (Prefix Counts, Erase) & Compressed Radix Tree', te: 'Trie II (Prefix Counts, Erase) & Compressed Trie' },
        content: {
          en: 'Trie II adds `cntPrefix` and `cntEndWith` integers to every node so `countWordsEqualTo`, `countWordsStartingWith`, and `erase(word)` (decrementing counters along the path) all run in O(L). A Compressed Trie (Radix Tree) merges single-child chains into one edge-labeled string to reduce memory overhead.',
          te: 'Trie II లో ప్రతి node వద్ద `cntPrefix`, `cntEndWith` ఉంచి O(L) లో `erase` మరియు prefix counting చేయవచ్చు.',
        },
      },
    ],
    applications: [
      { en: 'Autocomplete, spell checkers, IP routing (longest prefix match), Word Search II.', te: 'Autocomplete, spell checkers, IP routing, Word Search II.' },
    ],
    advantages: [
      { en: 'O(L) prefix and exact lookup with no hash collisions.', te: 'Hash collisions లేకుండా O(L) prefix lookup.' },
    ],
    disadvantages: [
      { en: 'Higher memory footprint per node (26 pointers).', te: 'ప్రతి node కు 26 pointers వల్ల memory ఎక్కువ పడుతుంది.' },
    ],
    timeComplexity: [
      { operation: 'Insert / Search / StartsWith', best: 'O(L)', average: 'O(L)', worst: 'O(L)' },
    ],
    spaceComplexity: { en: 'O(Total characters across all inserted words × 26).', te: 'మొత్తం అక్షరాలు × 26.' },
    commonMistakes: [
      { en: 'Forgetting to initialize `links[26]` to `nullptr` (`= {}`), causing garbage pointer crashes.', te: '`links[26]` ను `nullptr` తో initialize చేయకపోవడం.' },
    ],
    interviewConcepts: [
      { en: 'Trie II (countWordsEqualTo/countWordsStartingWith), Distinct Substrings, Max XOR.', te: 'Trie II, Distinct Substrings, Max XOR.' },
    ],
    faqs: [
      {
        q: { en: 'When is a Trie better than `unordered_map<string, bool>`?', te: '`unordered_map` కంటే Trie ఎప్పుడు మంచిది?' },
        a: { en: 'When you need prefix queries (`startsWith`), lexicographical sorting, or Bitwise XOR optimization.', te: 'Prefix queries (`startsWith`), lexicographical order లేదా Bitwise XOR అవసరమైనప్పుడు.' },
      },
    ],
  },

  'advanced-strings': {
    topicId: 'advanced-strings',
    introduction: {
      en: 'Naive pattern matching takes O(n × m) time. Advanced string algorithms—KMP, Z-Algorithm, and Rabin-Karp—find all occurrences of a pattern in O(n + m) linear time.',
      te: 'సాధారణ pattern matching O(n × m) సమయం తీసుకుంటుంది. KMP, Z-Algorithm మరియు Rabin-Karp అల్గోరిథమ్స్ O(n + m) linear సమయంలో pattern ను కనుగొంటాయి.',
    },
    definition: {
      en: 'Linear-time exact string matching algorithms using prefix-suffix self-similarity (LPS / Z-array) or rolling polynomial hashes.',
      te: 'Prefix-suffix సమానత్వం (LPS / Z-array) లేదా rolling hash ఉపయోగించి O(n + m) లో pattern ను కనుగొనే algorithms.',
    },
    whyNeeded: {
      en: 'Essential for large-scale text search, plagiarism detection, and competitive programming string problems.',
      te: 'పెద్ద text లలో వేగంగా వెతకడానికి మరియు plagiarism detection కు ఇవి అవసరం.',
    },
    realWorldAnalogy: {
      en: 'KMP is like remembering what you already matched so when a mismatch happens, you don’t rewind your eyes all the way back.',
      te: 'తప్పు వచ్చినప్పుడు మొదటి నుండి మళ్ళీ చదవకుండా, ఇప్పటికే సరిపోలిన భాగాన్ని గుర్తుంచుకుని ముందుకు వెళ్ళడం లాంటిది.',
    },
    howItWorks: {
      en: 'KMP precomputes `lps[i]` = longest proper prefix of `pat[0..i]` that is also a suffix. On mismatch at `j`, jump `j = lps[j - 1]` instead of resetting `i`.',
      te: 'KMP `lps[i]` (Longest Prefix Suffix) పట్టికను నిర్మిస్తుంది. Mismatch వచ్చినప్పుడు `i` ను వెనక్కి తిప్పకుండా `j = lps[j - 1]` కు జంప్ అవుతుంది.',
    },
    internalWorking: {
      en: 'Z-Algorithm computes `Z[i]` = length of longest substring starting at `i` that matches a prefix of `pat + "$" + text`. Rabin-Karp uses a sliding polynomial hash modulo a large prime.',
      te: 'Z-Algorithm `pat + "$" + text` పై `Z[i]` విలువలను లెక్కిస్తుంది. Rabin-Karp rolling hash వాడుతుంది.',
    },
    memoryRepresentation: {
      en: 'Requires an O(m) `lps` array for KMP or O(n + m) `Z` array for Z-Algorithm.',
      te: 'KMP కు O(m) `lps` array, Z-Algorithm కు O(n + m) `Z` array అవసరం.',
    },
    terminology: [
      { term: 'LPS Array', meaning: { en: 'Longest Proper Prefix which is also a Suffix.', te: 'Suffix గా కూడా ఉన్న అత్యంత పొడవైన proper prefix.' } },
      { term: 'Rolling Hash', meaning: { en: 'Hash function updated in O(1) as the window slides by one character.', te: 'Window ఒక అక్షరం జరిగినప్పుడు O(1) లో update అయ్యే hash.' } },
    ],
    cppSyntax: `// LPS array construction in O(m)
vector<int> lps(m, 0);
for (int i = 1, len = 0; i < m; ) {
    if (pat[i] == pat[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
}`,
    basicImplementation: {
      title: 'KMP Pattern Matching in C++',
      code: `vector<int> kmpSearch(const string& text, const string& pat) {
    int n = text.size(), m = pat.size();
    vector<int> lps(m, 0), matches;
    for (int i = 1, len = 0; i < m; ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (text[i] == pat[j]) { i++; j++; }
        if (j == m) {
            matches.push_back(i - j);
            j = lps[j - 1];
        } else if (i < n && text[i] != pat[j]) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return matches;
}`,
      explanation: {
        en: 'Finds all starting indices where `pat` appears in `text` in guaranteed O(n + m) worst-case time.',
        te: '`text` లో `pat` కనిపించే అన్ని స్థానాలను ఖచ్చితంగా O(n + m) worst-case సమయంలో కనుగొంటుంది.',
      },
    },
    visualType: 'kmp',
    stepByStepExamples: [
      {
        title: { en: 'LPS for "ABABC"', te: '"ABABC" కు LPS పట్టిక' },
        input: 'pat = "ABABC"',
        steps: [
          { en: 'lps[0]=0, lps[1]=0 (AB)', te: 'lps[0]=0, lps[1]=0' },
          { en: 'lps[2]=1 (ABA → A), lps[3]=2 (ABAB → AB), lps[4]=0', te: 'lps[2]=1, lps[3]=2, lps[4]=0' },
        ],
        output: '[0, 0, 1, 2, 0]',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'KMP vs Z-Algorithm vs Rabin-Karp', te: 'KMP vs Z-Algorithm vs Rabin-Karp' },
        content: {
          en: 'KMP & Z-Algorithm give deterministic O(n + m) worst-case. Rabin-Karp is O(n + m) average and shines for 2D pattern matching or finding duplicate substrings of length L.',
          te: 'KMP మరియు Z-Algorithm ఎప్పుడూ O(n + m) ఇస్తాయి. Rabin-Karp duplicate substrings లేదా 2D matching లో చాలా ఉపయోగపడుతుంది.',
        },
      },
      {
        title: { en: 'Suffix Array & Suffix Automaton Fundamentals', te: 'Suffix Array & Suffix Automaton' },
        content: {
          en: 'A Suffix Array stores sorted starting indices of all suffixes of a string (built in O(n log n) via prefix doubling), paired with an LCP (Kasai) array to count distinct substrings or find longest repeated substrings. A Suffix Automaton (SAM) is a minimal DFA accepting all suffixes in O(n) states.',
          te: 'Suffix Array ఒక string లోని అన్ని suffixes ను క్రమంలో ఉంచుతుంది; Suffix Automaton O(n) states లో అన్ని substrings ను సూచిస్తుంది.',
        },
      },
    ],
    applications: [
      { en: 'Ctrl+F text search, DNA sequence matching, Shortest Palindrome (KMP trick).', te: 'Ctrl+F search, DNA matching, Shortest Palindrome.' },
    ],
    advantages: [
      { en: 'Avoids O(n × m) worst-case backtracking on repetitive strings like "AAAAAB".', te: '"AAAAAB" వంటి repetitive strings పై O(n × m) కాకుండా O(n + m) లో పనిచేస్తుంది.' },
    ],
    disadvantages: [
      { en: 'LPS fallback indexing is tricky to get right without practice.', te: 'LPS fallback logic ను జాగ్రత్తగా రాయాలి.' },
    ],
    timeComplexity: [
      { operation: 'KMP / Z-Algorithm', best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' },
      { operation: 'Rabin-Karp', best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n · m)' },
    ],
    spaceComplexity: { en: 'O(m) for KMP LPS array; O(n + m) for Z-array.', te: 'KMP కు O(m); Z-Algorithm కు O(n + m).' },
    commonMistakes: [
      { en: 'Forgetting `j = lps[j - 1]` after finding a full match (misses overlapping matches like "AA" in "AAA").', te: 'పూర్తి match దొరికిన తర్వాత `j = lps[j - 1]` రాయడం మర్చిపోవడం.' },
    ],
    interviewConcepts: [
      { en: 'Repeated String Match, Shortest Palindrome using LPS, Longest Happy Prefix.', te: 'Repeated String Match, Shortest Palindrome, Longest Happy Prefix.' },
    ],
    faqs: [
      {
        q: { en: 'Why does KMP never decrement `i`?', te: 'KMP లో `i` ఎందుకు వెనక్కి తగ్గదు?' },
        a: { en: 'Because `lps[j - 1]` already tells us how many characters of the pattern still match the suffix just before `text[i]`.', te: '`text[i]` కు ముందు ఉన్న అక్షరాలు pattern prefix తో ఎంతవరకు సరిపోతాయో `lps[j - 1]` ముందే చెబుతుంది కాబట్టి.' },
      },
    ],
  },
};
