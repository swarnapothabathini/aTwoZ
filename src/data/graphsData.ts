export type GraphCategory =
  | 'foundations'
  | 'traversals'
  | 'shortest-paths'
  | 'mst-dsu'
  | 'advanced';

export type GraphVisualKind =
  | 'representations'
  | 'bfs-dfs'
  | 'zero-one-bfs'
  | 'cycle-directed'
  | 'bipartite'
  | 'topo-sort'
  | 'dijkstra'
  | 'bellman-ford'
  | 'floyd-warshall'
  | 'dsu'
  | 'kruskal'
  | 'prims'
  | 'bridges-ap'
  | 'scc'
  | 'eulerian'
  | 'max-flow';

export interface GraphTopicItem {
  id: string;
  category: GraphCategory;
  title: string;
  subtitle: string;
  badge: string;
  timeComplexity: string;
  spaceComplexity: string;
  visualKind: GraphVisualKind;
  intuition: string;
  keyRules: string[];
  dryRun: {
    input: string;
    steps: string[];
    output: string;
  };
  codeTitle: string;
  code: string;
  pitfalls: string[];
}

export interface GraphAlgorithmSummary {
  algorithm: string;
  category: string;
  time: string;
  space: string;
  negativeWeights: string;
  useCase: string;
}

export const GRAPH_CATEGORIES: Array<{ id: 'all' | GraphCategory; label: string }> = [
  { id: 'all', label: 'All Topics (16)' },
  { id: 'foundations', label: 'Foundations & Cycles' },
  { id: 'traversals', label: 'Traversals & Topo Sort' },
  { id: 'shortest-paths', label: 'Shortest Paths' },
  { id: 'mst-dsu', label: 'MST & DSU' },
  { id: 'advanced', label: 'Advanced Graphs' },
];

export const GRAPH_ALGORITHM_MATRIX: GraphAlgorithmSummary[] = [
  { algorithm: 'BFS', category: 'Traversal / Shortest Path', time: 'O(V + E)', space: 'O(V)', negativeWeights: 'N/A (Unweighted)', useCase: 'Shortest path in unweighted graph, level-order, multi-source' },
  { algorithm: 'DFS', category: 'Traversal', time: 'O(V + E)', space: 'O(V)', negativeWeights: 'N/A', useCase: 'Connected components, cycle detection, backtracking on graphs' },
  { algorithm: '0-1 BFS (Deque)', category: 'Shortest Path', time: 'O(V + E)', space: 'O(V)', negativeWeights: 'No (0 or 1 only)', useCase: 'Grid/graph with edge weights strictly 0 or 1' },
  { algorithm: 'Kahn’s / DFS Topo Sort', category: 'Ordering (DAG)', time: 'O(V + E)', space: 'O(V)', negativeWeights: 'N/A', useCase: 'Task scheduling, course prerequisites, cycle check in directed graph' },
  { algorithm: 'DAG Shortest Path', category: 'Shortest Path', time: 'O(V + E)', space: 'O(V)', negativeWeights: 'Yes (no cycles)', useCase: 'Shortest/longest path in a Directed Acyclic Graph' },
  { algorithm: 'Dijkstra (Min-Heap)', category: 'Shortest Path', time: 'O((V + E) log V)', space: 'O(V + E)', negativeWeights: 'No (Fails!)', useCase: 'Single-source shortest path with non-negative weights' },
  { algorithm: 'Bellman-Ford', category: 'Shortest Path', time: 'O(V · E)', space: 'O(V)', negativeWeights: 'Yes', useCase: 'Negative weights & detecting negative weight cycles' },
  { algorithm: 'Floyd-Warshall', category: 'All-Pairs Shortest Path', time: 'O(V³)', space: 'O(V²)', negativeWeights: 'Yes (no neg cycle)', useCase: 'All-pairs shortest paths when V ≤ 400–500' },
  { algorithm: 'DSU (Union-Find)', category: 'Disjoint Sets', time: 'O(α(V)) ≈ O(1)', space: 'O(V)', negativeWeights: 'N/A', useCase: 'Dynamic connectivity, cycle detection in undirected graphs' },
  { algorithm: 'Kruskal’s MST', category: 'Minimum Spanning Tree', time: 'O(E log E)', space: 'O(V + E)', negativeWeights: 'Yes', useCase: 'MST on sparse graphs using sorted edges + DSU' },
  { algorithm: 'Prim’s MST', category: 'Minimum Spanning Tree', time: 'O((V + E) log V)', space: 'O(V + E)', negativeWeights: 'Yes', useCase: 'MST growing from a start vertex using Min-Heap' },
  { algorithm: 'Tarjan’s Bridges & AP', category: 'Advanced Connectivity', time: 'O(V + E)', space: 'O(V)', negativeWeights: 'N/A', useCase: 'Finding critical edges (bridges) and cut vertices' },
  { algorithm: 'Kosaraju’s SCC', category: 'Advanced Directed', time: 'O(V + E)', space: 'O(V + E)', negativeWeights: 'N/A', useCase: 'Strongly Connected Components & DAG condensation' },
  { algorithm: 'Hierholzer’s Eulerian', category: 'Advanced Paths', time: 'O(V + E)', space: 'O(V + E)', negativeWeights: 'N/A', useCase: 'Path/circuit visiting every edge exactly once' },
  { algorithm: 'Edmonds-Karp (Max Flow)', category: 'Network Flow', time: 'O(V · E²)', space: 'O(V + E)', negativeWeights: 'N/A (Capacities ≥ 0)', useCase: 'Maximum s-t flow, min-cut, bipartite matching' },
];

export const GRAPH_TOPICS: GraphTopicItem[] = [
  /* ------------------------------------------------------------------------ */
  /* FOUNDATIONS & CYCLES                                                     */
  /* ------------------------------------------------------------------------ */
  {
    id: 'representations',
    category: 'foundations',
    title: 'Graph Types & Memory Representations',
    subtitle: 'Adjacency Matrix vs Adjacency List vs Edge List',
    badge: 'Foundation',
    timeComplexity: 'O(1) edge check (Matrix) | O(deg(u)) (List)',
    spaceComplexity: 'O(V²) Matrix | O(V + E) List | O(E) Edge List',
    visualKind: 'representations',
    intuition:
      'A graph G = (V, E) models pairwise relationships. Choosing the right representation determines both memory usage and traversal speed: sparse graphs (E ≪ V²) should always use an Adjacency List, while dense graphs or Floyd-Warshall use an Adjacency Matrix.',
    keyRules: [
      'Undirected edge (u, v) adds v to adj[u] AND u to adj[v].',
      'Directed edge u → v adds v only to adj[u].',
      'Weighted graphs store pairs: vector<vector<pair<int, int>>> adj(V).',
      'Edge List vector<tuple<int, int, int>> is ideal for Kruskal’s MST & Bellman-Ford.',
    ],
    dryRun: {
      input: 'V = 4, Undirected Edges: (0,1, w=5), (0,2, w=3), (1,3, w=2)',
      steps: [
        'Adjacency List: adj[0] = {(1,5), (2,3)}, adj[1] = {(0,5), (3,2)}, adj[2] = {(0,3)}, adj[3] = {(1,2)}.',
        'Adjacency Matrix: 4×4 grid with mat[0][1]=mat[1][0]=5, mat[0][2]=mat[2][0]=3, etc.',
      ],
      output: 'List uses O(V + 2E) space; Matrix uses O(V²) space.',
    },
    codeTitle: 'Adjacency List & Matrix in C++17',
    code: `// 1. Weighted Adjacency List: O(V + E) space (Standard for 95% of problems)
int V = 4;
vector<vector<pair<int, int>>> adj(V);
auto addEdge = [&](int u, int v, int w, bool directed = false) {
    adj[u].push_back({v, w});
    if (!directed) adj[v].push_back({u, w});
};

// 2. Adjacency Matrix: O(V^2) space (Used in Floyd-Warshall or V <= 500)
const int INF = 1e9;
vector<vector<int>> mat(V, vector<int>(V, INF));
for (int i = 0; i < V; i++) mat[i][i] = 0;`,
    pitfalls: [
      'Using an Adjacency Matrix when V = 10⁵ causes immediate Memory Limit Exceeded (10¹⁰ ints ≈ 40 GB).',
      'Forgetting 1-based vs 0-based indexing: allocate `adj(V + 1)` if nodes are 1..V.',
    ],
  },
  {
    id: 'bipartite',
    category: 'foundations',
    title: 'Bipartite Graph Check (2-Coloring)',
    subtitle: 'Checking if vertices can be split into two independent sets',
    badge: '2-Coloring',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    visualKind: 'bipartite',
    intuition:
      'A graph is Bipartite if and only if we can color every vertex using 2 colors (0 and 1) such that no two adjacent vertices share the same color. Equivalently, a graph is bipartite iff it contains NO odd-length cycle.',
    keyRules: [
      'Initialize color[0..V-1] = -1 (uncolored).',
      'Always loop over all vertices 0..V-1 to handle disconnected components.',
      'For each neighbor v of u: if color[v] == -1, set color[v] = 1 - color[u]; else if color[v] == color[u], return false.',
    ],
    dryRun: {
      input: 'Triangle 0-1-2-0 (odd cycle of length 3)',
      steps: [
        'Start at 0: color[0] = 0.',
        'Visit 1: color[1] = 1. Visit 2 from 0: color[2] = 1.',
        'Check edge 1-2: color[1] == color[2] == 1 → Conflict! Not bipartite.',
      ],
      output: 'false (Odd cycle detected)',
    },
    codeTitle: 'Bipartite Check via BFS (C++17)',
    code: `bool isBipartite(int V, const vector<vector<int>>& adj) {
    vector<int> color(V, -1);
    for (int start = 0; start < V; start++) {
        if (color[start] != -1) continue;
        queue<int> q;
        q.push(start);
        color[start] = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false; // Same color on both ends of an edge
                }
            }
        }
    }
    return true;
}`,
    pitfalls: [
      'Only running BFS/DFS from node 0 misses disconnected components that might contain an odd cycle.',
    ],
  },
  {
    id: 'cycle-detection',
    category: 'foundations',
    title: 'Cycle Detection (Undirected & Directed)',
    subtitle: 'Parent tracking for undirected vs 3-state recursion stack for directed',
    badge: 'Core Pattern',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    visualKind: 'cycle-directed',
    intuition:
      'In an undirected graph, seeing an already-visited neighbor `v` means a cycle UNLESS `v` is the immediate `parent` we just came from. In a directed graph, seeing a visited node is NOT enough (e.g., diamond shape 0→1→3 and 0→2→3); `v` must be currently on the active recursion stack (`pathVis[v] == 1`).',
    keyRules: [
      'Undirected: track `(node, parent)`. Cycle exists if `vis[v] && v != parent`.',
      'Directed (DFS): use `state[u]` ∈ {0 = unvisited, 1 = visiting/on-stack, 2 = completely done}. Cycle iff we hit `state[v] == 1`.',
      'Directed (BFS): Kahn’s algorithm detects a cycle iff `topoOrder.size() < V`.',
    ],
    dryRun: {
      input: 'Directed: 0 → 1 → 2 → 0, and 0 → 3',
      steps: [
        'DFS(0): state[0]=1 → DFS(1): state[1]=1 → DFS(2): state[2]=1.',
        'From 2, neighbor 0 has state[0] == 1 (on current path!) → Cycle!',
      ],
      output: 'true (Cycle 0 → 1 → 2 → 0)',
    },
    codeTitle: 'Cycle Detection in Directed & Undirected Graphs (C++)',
    code: `// Directed Graph Cycle Detection using 3-state DFS: O(V + E)
bool dfsDirected(int u, const vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1; // Currently on recursion stack
    for (int v : adj[u]) {
        if (state[v] == 1) return true; // Back-edge to ancestor!
        if (state[v] == 0 && dfsDirected(v, adj, state)) return true;
    }
    state[u] = 2; // Finished exploring u
    return false;
}

// Undirected Graph Cycle Detection: O(V + E)
bool dfsUndirected(int u, int parent, const vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u]) {
        if (!vis[v]) {
            if (dfsUndirected(v, u, adj, vis)) return true;
        } else if (v != parent) {
            return true; // Visited neighbor that isn't parent
        }
    }
    return false;
}`,
    pitfalls: [
      'Using only a single `vis[]` array for directed graphs falsely reports a cycle in DAG diamonds like `0→1→2` and `0→2`.',
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* TRAVERSALS & TOPOLOGICAL SORT                                            */
  /* ------------------------------------------------------------------------ */
  {
    id: 'bfs-dfs',
    category: 'traversals',
    title: 'BFS & DFS (Including Multi-Source BFS)',
    subtitle: 'Layer-by-layer shortest hops vs deep recursive exploration',
    badge: 'Traversal',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    visualKind: 'bfs-dfs',
    intuition:
      'BFS uses a FIFO Queue to visit nodes in increasing order of distance (number of edges) from the source(s). DFS uses the Call Stack to dive as deep as possible before backtracking. Multi-Source BFS simply pushes ALL starting sources into the queue at distance 0 before starting the loop (e.g., Rotting Oranges, 01 Matrix).',
    keyRules: [
      'Always mark `vis[v] = true` WHEN PUSHING into the BFS queue, never when popping (prevents exponential duplicate pushes).',
      'BFS guarantees the shortest path in unweighted graphs.',
      'For grid problems, use `dr = {-1, 1, 0, 0}`, `dc = {0, 0, -1, 1}`.',
    ],
    dryRun: {
      input: 'Graph: 0-1, 0-2, 1-3, 2-3; Start = 0',
      steps: [
        'BFS: Push 0 (dist 0) → Pop 0, push 1, 2 (dist 1) → Pop 1, push 3 (dist 2) → Pop 2 (3 already vis) → Pop 3.',
        'DFS: Visit 0 → 1 → 3 → 2 (backtrack).',
      ],
      output: 'BFS: [0, 1, 2, 3] | DFS: [0, 1, 3, 2]',
    },
    codeTitle: 'BFS & DFS Templates (C++17)',
    code: `vector<int> bfs(int V, const vector<vector<int>>& adj, int src) {
    vector<int> dist(V, -1), order;
    queue<int> q;
    dist[src] = 0;
    q.push(src);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (dist[v] == -1) { // Mark visited on push!
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return order;
}

void dfs(int u, const vector<vector<int>>& adj, vector<bool>& vis, vector<int>& order) {
    vis[u] = true;
    order.push_back(u);
    for (int v : adj[u]) {
        if (!vis[v]) dfs(v, adj, vis, order);
    }
}`,
    pitfalls: [
      'Marking visited on pop in BFS causes the same node to be pushed multiple times, leading to TLE/MLE on grids.',
    ],
  },
  {
    id: 'zero-one-bfs',
    category: 'traversals',
    title: '0-1 BFS (Deque Shortest Path)',
    subtitle: 'Beat Dijkstra’s log factor when edge weights are only 0 or 1',
    badge: 'O(V + E) Trick',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    visualKind: 'zero-one-bfs',
    intuition:
      'When every edge has weight 0 or 1, the deque always stays sorted by distance: 0-weight edges don’t increase distance so they go to `push_front`, while 1-weight edges increase distance by 1 so they go to `push_back`.',
    keyRules: [
      'Use `deque<int> dq` and `dist` initialized to `INF`.',
      'Relax edge (u, v, w): if `dist[u] + w < dist[v]`, update `dist[v]`.',
      'If `w == 0`, `dq.push_front(v)`; else `dq.push_back(v)`.',
    ],
    dryRun: {
      input: '0 --(1)--> 1, 0 --(0)--> 2, 2 --(0)--> 1',
      steps: [
        'dq = [0], dist[0] = 0.',
        'Pop 0: push_back(1) dist=1, push_front(2) dist=0 → dq = [2, 1].',
        'Pop 2: edge to 1 (w=0) improves dist[1] from 1 to 0! push_front(1).',
      ],
      output: 'dist = [0, 0, 0]',
    },
    codeTitle: '0-1 BFS with std::deque (C++17)',
    code: `vector<int> zeroOneBFS(int V, const vector<vector<pair<int, int>>>& adj, int src) {
    const int INF = 1e9;
    vector<int> dist(V, INF);
    deque<int> dq;
    dist[src] = 0;
    dq.push_front(src);

    while (!dq.empty()) {
        int u = dq.front(); dq.pop_front();
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq.push_front(v);
                else dq.push_back(v);
            }
        }
    }
    return dist;
}`,
    pitfalls: [
      'Do NOT use a `visited` boolean array here—a node’s distance can be improved later via a 0-weight path (just like in the dry run above). Use `dist[u] + w < dist[v]`.',
    ],
  },
  {
    id: 'topo-sort',
    category: 'traversals',
    title: 'Topological Sort (Kahn’s BFS & DFS)',
    subtitle: 'Linear ordering of dependencies in a Directed Acyclic Graph (DAG)',
    badge: 'DAG',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    visualKind: 'topo-sort',
    intuition:
      'For every directed edge u → v, u must appear before v in the ordering. Kahn’s Algorithm repeatedly picks vertices with `indegree == 0` (no unmet prerequisites), removes them, and decrements their neighbors’ indegrees.',
    keyRules: [
      'Topological sort ONLY exists for DAGs (Directed Acyclic Graphs).',
      'Kahn’s Algorithm: if `result.size() != V`, the graph has a cycle!',
      'DFS method: push `u` to a stack AFTER visiting all its neighbors (post-order), then reverse the stack.',
    ],
    dryRun: {
      input: 'Edges: 5→2, 5→0, 4→0, 4→1, 2→3, 3→1',
      steps: [
        'Indegrees: 0:2, 1:2, 2:1, 3:1, 4:0, 5:0. Queue = [4, 5].',
        'Pop 4 → dec 0, 1. Pop 5 → dec 2, 0 (0 becomes 0, 2 becomes 0) → Queue = [0, 2].',
        'Pop 0. Pop 2 → dec 3 (becomes 0) → Queue = [3]. Pop 3 → dec 1 (becomes 0) → Pop 1.',
      ],
      output: '[4, 5, 0, 2, 3, 1]',
    },
    codeTitle: 'Kahn’s Algorithm (BFS Topological Sort) in C++17',
    code: `vector<int> kahnTopoSort(int V, const vector<vector<int>>& adj) {
    vector<int> indeg(V, 0), topo;
    for (int u = 0; u < V; u++)
        for (int v : adj[u]) indeg[v]++;

    queue<int> q;
    for (int i = 0; i < V; i++)
        if (indeg[i] == 0) q.push(i);

    while (!q.empty()) {
        int u = q.front(); q.pop();
        topo.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    if ((int)topo.size() != V) return {}; // Cycle detected!
    return topo;
}`,
    pitfalls: [
      'Forgetting to check `topo.size() == V` when asked if a valid ordering exists (e.g., Course Schedule).',
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* SHORTEST PATHS                                                           */
  /* ------------------------------------------------------------------------ */
  {
    id: 'dag-shortest-path',
    category: 'shortest-paths',
    title: 'Shortest Path in a DAG',
    subtitle: 'Topological Sort + Single Pass Edge Relaxation',
    badge: 'O(V + E)',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    visualKind: 'topo-sort',
    intuition:
      'Because a DAG has no cycles, processing vertices in Topological Order guarantees that by the time we reach vertex `u`, all paths leading into `u` have already been relaxed. Works even with negative edge weights!',
    keyRules: [
      'Compute Topological Order of the DAG.',
      'Set `dist[src] = 0`, all others `INF`.',
      'Iterate `u` in topo order: if `dist[u] != INF`, relax all `u → (v, w)`.',
    ],
    dryRun: {
      input: '0→1(2), 0→2(4), 1→2(-3), src=0',
      steps: [
        'Topo order: [0, 1, 2]. dist = [0, INF, INF].',
        'Process 0: dist[1] = 2, dist[2] = 4.',
        'Process 1: dist[2] = min(4, 2 + (-3)) = -1.',
      ],
      output: 'dist = [0, 2, -1]',
    },
    codeTitle: 'DAG Shortest Path (C++17)',
    code: `vector<int> dagShortestPath(int V, const vector<vector<pair<int, int>>>& adj, int src) {
    // Assume topoOrder is computed via Kahn's or DFS
    vector<int> indeg(V, 0), topo;
    for (int u = 0; u < V; u++)
        for (auto [v, w] : adj[u]) indeg[v]++;
    queue<int> q;
    for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        topo.push_back(u);
        for (auto [v, w] : adj[u]) if (--indeg[v] == 0) q.push(v);
    }

    const int INF = 1e9;
    vector<int> dist(V, INF);
    dist[src] = 0;
    for (int u : topo) {
        if (dist[u] == INF) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
        }
    }
    return dist;
}`,
    pitfalls: [
      'Relaxing from unreachable vertices (`dist[u] == INF`) can cause integer overflow (`INF + w`). Always check `dist[u] != INF`.',
    ],
  },
  {
    id: 'dijkstra',
    category: 'shortest-paths',
    title: 'Dijkstra’s Shortest Path Algorithm',
    subtitle: 'Greedy Min-Heap relaxation for non-negative edge weights',
    badge: 'Most Asked',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V + E)',
    visualKind: 'dijkstra',
    intuition:
      'Dijkstra greedily picks the unfinalized vertex `u` with the smallest tentative distance `dist[u]`. Because all edge weights are ≥ 0, no future path through other vertices can ever make `dist[u]` smaller once `u` is popped from the Min-Heap.',
    keyRules: [
      'Use `priority_queue<pair<long long, int>, vector<...>, greater<>>` (Min-Heap).',
      'Skip stale heap entries with `if (d > dist[u]) continue;`.',
      'Track `parent[v] = u` if you need to reconstruct the actual shortest path.',
      'NEVER use Dijkstra with negative edge weights—it can finalize a node prematurely!',
    ],
    dryRun: {
      input: '0→1(4), 0→2(1), 2→1(2), 1→3(1), 2→3(5); src=0',
      steps: [
        'Start: pq={(0,0)}, dist=[0, INF, INF, INF].',
        'Pop (0,0): dist[1]=4, dist[2]=1 → pq={(1,2), (4,1)}.',
        'Pop (1,2): 1+2 < 4 → dist[1]=3, dist[3]=6 → pq={(3,1), (4,1), (6,3)}.',
        'Pop (3,1): 3+1 < 6 → dist[3]=4 → pq={(4,1), (4,3), (6,3)}.',
        'Pop (4,1): stale (4 > dist[1]=3), skip! Pop (4,3): done.',
      ],
      output: 'dist = [0, 3, 1, 4]',
    },
    codeTitle: 'Dijkstra’s Algorithm with Path Reconstruction (C++17)',
    code: `pair<vector<long long>, vector<int>> dijkstra(
    int V, const vector<vector<pair<int, int>>>& adj, int src) {
    const long long INF = 1e18;
    vector<long long> dist(V, INF);
    vector<int> parent(V, -1);
    using P = pair<long long, int>;
    priority_queue<P, vector<P>, greater<P>> pq;

    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue; // Skip stale entry

        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                parent[v] = u;
                pq.push({dist[v], v});
            }
        }
    }
    return {dist, parent};
}`,
    pitfalls: [
      'Using `int` for `dist` when path sums exceed 2×10⁹ (always use `long long`!).',
      'Omitting `if (d > dist[u]) continue;` causes O(V·E) re-expansions and TLE.',
    ],
  },
  {
    id: 'bellman-ford',
    category: 'shortest-paths',
    title: 'Bellman-Ford Algorithm',
    subtitle: 'Handles negative weights & detects negative weight cycles',
    badge: 'Negative Weights',
    timeComplexity: 'O(V · E)',
    spaceComplexity: 'O(V)',
    visualKind: 'bellman-ford',
    intuition:
      'Any simple shortest path has at most V - 1 edges. Relaxing ALL E edges V - 1 times guarantees all shortest paths converge. If any edge can STILL be relaxed on the V-th iteration, a reachable negative weight cycle exists!',
    keyRules: [
      'Loop `V - 1` times over all edges `(u, v, w)`.',
      'Only relax if `dist[u] != INF && dist[u] + w < dist[v]`.',
      'Run 1 extra pass (V-th pass): if any distance decreases, a negative cycle exists.',
    ],
    dryRun: {
      input: '0→1(4), 0→2(5), 1→2(-2), 2→3(3); V=4, src=0',
      steps: [
        'Pass 1: dist[1]=4, dist[2]=min(5, 4-2)=2, dist[3]=5.',
        'Pass 2 & 3: no further updates.',
        'Pass 4 (cycle check): no updates → no negative cycle.',
      ],
      output: 'dist = [0, 4, 2, 5]',
    },
    codeTitle: 'Bellman-Ford with Negative Cycle Detection (C++17)',
    code: `struct Edge { int u, v, w; };

pair<bool, vector<long long>> bellmanFord(int V, const vector<Edge>& edges, int src) {
    const long long INF = 1e18;
    vector<long long> dist(V, INF);
    dist[src] = 0;

    for (int i = 0; i < V - 1; i++) {
        bool updated = false;
        for (const auto& e : edges) {
            if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v]) {
                dist[e.v] = dist[e.u] + e.w;
                updated = true;
            }
        }
        if (!updated) break; // Early exit optimization
    }

    // V-th iteration: check for negative weight cycle
    for (const auto& e : edges) {
        if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v]) {
            return {false, {}}; // Negative cycle detected!
        }
    }
    return {true, dist};
}`,
    pitfalls: [
      'Forgetting `dist[e.u] != INF` allows unreachable negative edges to reduce `INF` to `INF - 5`.',
    ],
  },
  {
    id: 'floyd-warshall',
    category: 'shortest-paths',
    title: 'Floyd-Warshall (All-Pairs Shortest Path)',
    subtitle: 'Dynamic Programming over intermediate vertices k = 0..V-1',
    badge: 'All-Pairs DP',
    timeComplexity: 'O(V³)',
    spaceComplexity: 'O(V²)',
    visualKind: 'floyd-warshall',
    intuition:
      'For every pair (i, j), we ask: "Is going from i → k → j shorter than our current best path i → j?" By looping `k` as the outermost loop from 0 to V-1, we progressively allow intermediate nodes {0..k}.',
    keyRules: [
      'The `k` loop MUST be the outermost loop!',
      'Initialize `dist[i][i] = 0`, edges `dist[u][v] = w`, and non-edges `INF`.',
      'Negative cycle exists iff `dist[i][i] < 0` for any vertex `i`.',
    ],
    dryRun: {
      input: '0→1(3), 1→2(1), 0→2(10)',
      steps: [
        'k=0: no updates.',
        'k=1: dist[0][2] = min(10, dist[0][1] + dist[1][2]) = min(10, 3+1) = 4.',
        'k=2: no updates.',
      ],
      output: 'dist[0][2] = 4',
    },
    codeTitle: 'Floyd-Warshall Algorithm (C++17)',
    code: `bool floydWarshall(int V, vector<vector<long long>>& dist) {
    const long long INF = 1e15;
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            if (dist[i][k] == INF) continue;
            for (int j = 0; j < V; j++) {
                if (dist[k][j] == INF) continue;
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }
    // Check negative cycle
    for (int i = 0; i < V; i++) {
        if (dist[i][i] < 0) return false;
    }
    return true;
}`,
    pitfalls: [
      'Putting `k` as the innermost loop breaks the DP invariant and produces wrong answers.',
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* MST & DISJOINT SET UNION (DSU)                                           */
  /* ------------------------------------------------------------------------ */
  {
    id: 'dsu',
    category: 'mst-dsu',
    title: 'Disjoint Set Union (DSU / Union-Find)',
    subtitle: 'Path Compression + Union by Size/Rank in O(α(n))',
    badge: 'O(1) Amortized',
    timeComplexity: 'O(α(V)) ≈ O(1) per op',
    spaceComplexity: 'O(V)',
    visualKind: 'dsu',
    intuition:
      'DSU maintains dynamic connected components. `find(x)` returns the root representative of `x`’s component, flattening the tree along the way (Path Compression). `unite(a, b)` attaches the smaller tree under the larger tree (Union by Size/Rank) to keep depth near-constant.',
    keyRules: [
      'Path Compression: `return parent[x] = find(parent[x]);`.',
      'Union by Size: attach smaller `sz[b]` under larger `sz[a]`, then `sz[a] += sz[b]`.',
      'Tracks number of connected components easily (`components--` on successful unite).',
    ],
    dryRun: {
      input: 'V=4; unite(0,1), unite(2,3), unite(1,2)',
      steps: [
        'Init: parents=[0,1,2,3], sz=[1,1,1,1], components=4.',
        'unite(0,1): parent[1]=0, sz[0]=2, components=3.',
        'unite(2,3): parent[3]=2, sz[2]=2, components=2.',
        'unite(1,2): find(1)=0, find(2)=2 → parent[2]=0, sz[0]=4, components=1.',
      ],
      output: 'All 4 nodes in 1 component with root 0.',
    },
    codeTitle: 'Disjoint Set Union (Path Compression + Union by Size)',
    code: `struct DSU {
    vector<int> parent, sz;
    int components;

    DSU(int n) : parent(n), sz(n, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] == x) return x;
        return parent[x] = find(parent[x]); // Path Compression
    }

    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false; // Already in same component (cycle!)
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a;
        sz[a] += sz[b];
        components--;
        return true;
    }
};`,
    pitfalls: [
      'Comparing `a == b` before calling `find(a)` and `find(b)` misses indirect connections.',
    ],
  },
  {
    id: 'kruskal',
    category: 'mst-dsu',
    title: 'Kruskal’s Minimum Spanning Tree (MST)',
    subtitle: 'Greedy edge sorting + DSU cycle check',
    badge: 'MST (Sparse)',
    timeComplexity: 'O(E log E)',
    spaceComplexity: 'O(V + E)',
    visualKind: 'kruskal',
    intuition:
      'Sort all edges in ascending order of weight. Greedily pick the lightest edge `(u, v, w)`: if `u` and `v` are in different components (`dsu.find(u) != dsu.find(v)`), add it to the MST and `unite(u, v)`; otherwise skip it to avoid forming a cycle. Stop once `V - 1` edges are picked.',
    keyRules: [
      'A Spanning Tree of V vertices has exactly V - 1 edges and no cycles.',
      'Sort all E edges by weight: O(E log E).',
      'Use DSU to check & merge components in O(α(V)) per edge.',
      'If fewer than V - 1 edges are added at the end, the graph is disconnected (no MST).',
    ],
    dryRun: {
      input: 'Edges sorted: (0,1,1), (1,2,2), (0,2,3), (2,3,4); V=4',
      steps: [
        'Pick (0,1,1): different sets → add! (mst=1, edges=1).',
        'Pick (1,2,2): different sets → add! (mst=3, edges=2).',
        'Pick (0,2,3): find(0)==find(2) → skip (would form cycle!).',
        'Pick (2,3,4): different sets → add! (mst=7, edges=3 == V-1, stop).',
      ],
      output: 'MST Weight = 7, Edges = [(0,1), (1,2), (2,3)]',
    },
    codeTitle: 'Kruskal’s MST Algorithm (C++17)',
    code: `struct Edge {
    int u, v, w;
    bool operator<(const Edge& other) const { return w < other.w; }
};

long long kruskalMST(int V, vector<Edge>& edges) {
    sort(edges.begin(), edges.end());
    DSU dsu(V); // Uses DSU struct above
    long long mstWeight = 0;
    int edgesUsed = 0;

    for (const auto& e : edges) {
        if (dsu.unite(e.u, e.v)) {
            mstWeight += e.w;
            edgesUsed++;
            if (edgesUsed == V - 1) break;
        }
    }
    return edgesUsed == V - 1 ? mstWeight : -1; // -1 if disconnected
}`,
    pitfalls: [
      'Not checking `edgesUsed == V - 1` when the graph might be disconnected.',
    ],
  },
  {
    id: 'prims',
    category: 'mst-dsu',
    title: 'Prim’s Minimum Spanning Tree (MST)',
    subtitle: 'Cut-property greedy tree growth using a Min-Heap',
    badge: 'MST (Dense/AdjList)',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V + E)',
    visualKind: 'prims',
    intuition:
      'Unlike Kruskal (which considers edges globally), Prim’s grows a single tree starting from vertex 0. At each step, a Min-Heap gives the lightest edge connecting the current MST to an unvisited vertex outside the MST.',
    keyRules: [
      'Maintain `inMST[V]` and a Min-Heap of `(weight, vertex, parent)`.',
      'When popping `(w, u)`: if `inMST[u]` is already true, `continue;`!',
      'Mark `inMST[u] = true`, add `w` to `mstWeight`, and push all unvisited neighbors `(edgeW, v)`.',
      'Key difference vs Dijkstra: Prim’s pushes `edgeW` (edge weight), whereas Dijkstra pushes `dist[u] + edgeW` (total path from source)!',
    ],
    dryRun: {
      input: '0-1(1), 1-2(2), 0-2(3), 2-3(4); Start at 0',
      steps: [
        'Push (0, 0). Pop (0, 0): mark 0, push (1, 1) and (3, 2).',
        'Pop (1, 1): mark 1, mst+=1, push (2, 2).',
        'Pop (2, 2): mark 2, mst+=2, push (4, 3).',
        'Pop (3, 2): 2 already inMST → skip! Pop (4, 3): mark 3, mst+=4.',
      ],
      output: 'MST Weight = 7',
    },
    codeTitle: 'Prim’s MST Algorithm (C++17)',
    code: `long long primsMST(int V, const vector<vector<pair<int, int>>>& adj) {
    vector<bool> inMST(V, false);
    using P = pair<int, int>; // {edgeWeight, node}
    priority_queue<P, vector<P>, greater<P>> pq;

    pq.push({0, 0});
    long long mstWeight = 0;
    int visitedCount = 0;

    while (!pq.empty() && visitedCount < V) {
        auto [w, u] = pq.top(); pq.pop();
        if (inMST[u]) continue;

        inMST[u] = true;
        mstWeight += w;
        visitedCount++;

        for (auto [v, edgeW] : adj[u]) {
            if (!inMST[v]) pq.push({edgeW, v});
        }
    }
    return visitedCount == V ? mstWeight : -1;
}`,
    pitfalls: [
      'Marking `inMST[v] = true` when pushing into the heap instead of when popping breaks Prim’s because a lighter edge to `v` might be discovered later!',
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* ADVANCED GRAPHS                                                          */
  /* ------------------------------------------------------------------------ */
  {
    id: 'bridges-ap',
    category: 'advanced',
    title: 'Tarjan’s Algorithm: Bridges & Articulation Points',
    subtitle: 'Finding critical edges & cut vertices in a single DFS',
    badge: 'Advanced DFS',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    visualKind: 'bridges-ap',
    intuition:
      'During DFS, assign each node `u` a discovery time `tin[u]` and track `low[u]` = the earliest discovery time reachable from `u`’s subtree using at most one back-edge. Edge `(u, v)` is a Bridge iff `v`’s subtree has NO back-edge reaching `u` or above (`low[v] > tin[u]`).',
    keyRules: [
      'Bridge condition for tree edge `u → v`: `low[v] > tin[u]`.',
      'Articulation Point (non-root `u`): `low[v] >= tin[u]` for at least one child `v`.',
      'Articulation Point (DFS root): `children > 1` in the DFS tree.',
      'On back-edge to visited `v != parent`: `low[u] = min(low[u], tin[v])` (NOT `low[v]`!).',
    ],
    dryRun: {
      input: '0-1, 1-2, 2-0, 1-3 (edge 1-3 connects to leaf 3)',
      steps: [
        'tin: 0:0, 1:1, 2:2, 3:3.',
        'From 2, back-edge to 0 updates low[2] = min(2, tin[0]) = 0 → low[1] = 0.',
        'From 1 to 3: low[3] = 3 > tin[1]=1 → Edge (1, 3) is a Bridge! Node 1 is an Articulation Point.',
      ],
      output: 'Bridge: (1, 3) | Articulation Point: 1',
    },
    codeTitle: 'Tarjan’s Bridges & Articulation Points (C++17)',
    code: `void dfsTarjan(int u, int parent, int& timer,
               const vector<vector<int>>& adj,
               vector<int>& tin, vector<int>& low,
               vector<pair<int, int>>& bridges, vector<bool>& isAP) {
    tin[u] = low[u] = timer++;
    int children = 0;

    for (int v : adj[u]) {
        if (v == parent) continue;
        if (tin[v] != -1) {
            // Back-edge
            low[u] = min(low[u], tin[v]);
        } else {
            children++;
            dfsTarjan(v, u, timer, adj, tin, low, bridges, isAP);
            low[u] = min(low[u], low[v]);

            if (low[v] > tin[u]) bridges.push_back({u, v});
            if (parent != -1 && low[v] >= tin[u]) isAP[u] = true;
        }
    }
    if (parent == -1 && children > 1) isAP[u] = true;
}`,
    pitfalls: [
      'Using `low[v]` instead of `tin[v]` on back-edges breaks Articulation Point detection.',
      'Parallel edges between `u` and `v` cannot be bridges—skip only the single parent edge instance if multigraphs are possible.',
    ],
  },
  {
    id: 'scc',
    category: 'advanced',
    title: 'Strongly Connected Components (Kosaraju’s Algorithm)',
    subtitle: '2-DFS decomposition of directed graphs into SCCs & Condensation DAG',
    badge: 'Advanced Directed',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    visualKind: 'scc',
    intuition:
      'A Strongly Connected Component (SCC) is a maximal subgraph where every vertex can reach every other vertex. Kosaraju’s insight: (1) Run DFS and push nodes to a stack by finish time; (2) Reverse all edges; (3) Pop from the stack and run DFS on the reversed graph—each DFS collects one complete SCC!',
    keyRules: [
      'Pass 1 (Original Graph): DFS post-order push to `order` stack.',
      'Reverse Graph: for every `u → v`, add `v → u` to `revAdj`.',
      'Pass 2 (Reversed Graph): pop `u` from `order`; if unvisited, DFS(u) on `revAdj` finds one SCC.',
    ],
    dryRun: {
      input: '0→1, 1→2, 2→0, 1→3, 3→4',
      steps: [
        'Pass 1 finish stack (top to bottom): [0, 1, 2, 3, 4].',
        'Reverse edges: 1→0, 2→1, 0→2, 3→1, 4→3.',
        'Pop 0: DFS on revAdj visits {0, 2, 1} (SCC 1). Pop 3: visits {3} (SCC 2). Pop 4: visits {4} (SCC 3).',
      ],
      output: '3 SCCs: {0,1,2}, {3}, {4}',
    },
    codeTitle: 'Kosaraju’s SCC Algorithm (C++17)',
    code: `void dfs1(int u, const vector<vector<int>>& adj, vector<bool>& vis, vector<int>& order) {
    vis[u] = true;
    for (int v : adj[u]) if (!vis[v]) dfs1(v, adj, vis, order);
    order.push_back(u);
}

void dfs2(int u, const vector<vector<int>>& revAdj, vector<bool>& vis, vector<int>& comp) {
    vis[u] = true;
    comp.push_back(u);
    for (int v : revAdj[u]) if (!vis[v]) dfs2(v, revAdj, vis, comp);
}

vector<vector<int>> kosarajuSCC(int V, const vector<vector<int>>& adj) {
    vector<bool> vis(V, false);
    vector<int> order;
    for (int i = 0; i < V; i++) if (!vis[i]) dfs1(i, adj, vis, order);

    vector<vector<int>> revAdj(V);
    for (int u = 0; u < V; u++)
        for (int v : adj[u]) revAdj[v].push_back(u);

    fill(vis.begin(), vis.end(), false);
    vector<vector<int>> sccs;
    while (!order.empty()) {
        int u = order.back(); order.pop_back();
        if (!vis[u]) {
            vector<int> comp;
            dfs2(u, revAdj, vis, comp);
            sccs.push_back(comp);
        }
    }
    return sccs;
}`,
    pitfalls: [
      'Running Pass 2 in increasing finish time instead of decreasing finish time merges separate SCCs together.',
    ],
  },
  {
    id: 'eulerian',
    category: 'advanced',
    title: 'Eulerian Path & Circuit (Hierholzer’s Algorithm)',
    subtitle: 'Visiting every edge exactly once (e.g., Reconstruct Itinerary)',
    badge: 'Advanced Paths',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    visualKind: 'eulerian',
    intuition:
      'An Eulerian Path visits every EDGE exactly once (and an Eulerian Circuit starts & ends at the same vertex). Hierholzer’s algorithm greedily walks unused edges until stuck, then backtracks while appending vertices to the path in reverse.',
    keyRules: [
      'Undirected Eulerian Circuit: all non-zero degree vertices connected & every degree is EVEN.',
      'Undirected Eulerian Path: exactly 0 or 2 vertices have ODD degree (start at one odd-degree vertex).',
      'Directed Eulerian Circuit: all non-zero degree vertices in 1 SCC & `inDeg[u] == outDeg[u]` for all u.',
      'Directed Eulerian Path: at most one vertex has `out - in = 1` (start) and one has `in - out = 1` (end); all others `in == out`.',
    ],
    dryRun: {
      input: 'Directed: 0→1, 1→2, 2→0, 0→3, 3→0',
      steps: [
        'Start at 0: walk 0→1→2→0→3→0, removing each edge as traversed.',
        'Backtrack and record nodes: [0, 3, 0, 2, 1, 0], then reverse.',
      ],
      output: '0 → 1 → 2 → 0 → 3 → 0',
    },
    codeTitle: 'Hierholzer’s Algorithm for Directed Eulerian Path (C++17)',
    code: `vector<int> hierholzer(int V, vector<vector<int>>& adj, int start) {
    vector<int> path, st = {start};
    while (!st.empty()) {
        int u = st.back();
        if (!adj[u].empty()) {
            int v = adj[u].back();
            adj[u].pop_back(); // Consume edge in O(1)
            st.push_back(v);
        } else {
            path.push_back(u);
            st.pop_back();
        }
    }
    reverse(path.begin(), path.end());
    return path;
}`,
    pitfalls: [
      'Not checking degree conditions or graph connectivity before running Hierholzer can return a partial path that misses disconnected edges.',
    ],
  },
  {
    id: 'max-flow',
    category: 'advanced',
    title: 'Maximum Flow (Edmonds-Karp / Ford-Fulkerson)',
    subtitle: 'Residual networks, augmenting paths & Max-Flow Min-Cut Theorem',
    badge: 'Network Flow',
    timeComplexity: 'O(V · E²)',
    spaceComplexity: 'O(V + E)',
    visualKind: 'max-flow',
    intuition:
      'Think of edges as water pipes with capacities. Edmonds-Karp repeatedly uses BFS to find the shortest augmenting path from source `s` to sink `t` in the residual graph, pushes bottleneck flow `f`, and adds `f` to reverse edges so future paths can "undo" suboptimal flow choices.',
    keyRules: [
      'Every forward edge `(u → v, cap)` has a reverse residual edge `(v → u, 0)`.',
      'Push bottleneck `flow`: `cap[u][v] -= flow` and `cap[v][u] += flow`.',
      'Max-Flow Min-Cut Theorem: maximum s-t flow equals the minimum capacity of edges separating s and t.',
    ],
    dryRun: {
      input: 's=0, t=3; 0→1(10), 0→2(5), 1→2(15), 1→3(5), 2→3(10)',
      steps: [
        'BFS 1: 0→1→3 bottleneck = 5. Flow = 5.',
        'BFS 2: 0→2→3 bottleneck = 5. Flow = 10.',
        'BFS 3: 0→1→2→3 bottleneck = min(5, 15, 5) = 5. Flow = 15.',
        'No more augmenting paths from 0 to 3.',
      ],
      output: 'Max Flow = 15',
    },
    codeTitle: 'Edmonds-Karp Max Flow (C++17)',
    code: `int bfsFlow(int s, int t, vector<int>& parent,
            const vector<vector<int>>& adj, const vector<vector<int>>& cap) {
    fill(parent.begin(), parent.end(), -1);
    parent[s] = -2;
    queue<pair<int, int>> q;
    q.push({s, 1e9});
    while (!q.empty()) {
        auto [u, flow] = q.front(); q.pop();
        for (int v : adj[u]) {
            if (parent[v] == -1 && cap[u][v] > 0) {
                parent[v] = u;
                int newFlow = min(flow, cap[u][v]);
                if (v == t) return newFlow;
                q.push({v, newFlow});
            }
        }
    }
    return 0;
}

int maxFlow(int V, int s, int t, vector<vector<int>>& adj, vector<vector<int>>& cap) {
    int totalFlow = 0, newFlow;
    vector<int> parent(V);
    while ((newFlow = bfsFlow(s, t, parent, adj, cap)) > 0) {
        totalFlow += newFlow;
        int cur = t;
        while (cur != s) {
            int prev = parent[cur];
            cap[prev][cur] -= newFlow;
            cap[cur][prev] += newFlow; // Residual reverse edge
            cur = prev;
        }
    }
    return totalFlow;
}`,
    pitfalls: [
      'Forgetting to add the reverse edge `v → u` to `adj[v]` prevents flow cancellation and gives wrong max flow.',
    ],
  },
];
