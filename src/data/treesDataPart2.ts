import type { TreeTopicItem } from './treesData';

export const TREE_TOPICS_PART_2: TreeTopicItem[] = [
  {
    id: 'heap',
    category: 'heaps-range',
    title: '8. Binary Heap (Min-Heap & Max-Heap)',
    subtitle: 'Complete binary tree stored in an array with O(1) peek & O(log N) push/pop',
    badge: 'Priority Queue',
    timeComplexity: 'O(1) peek | O(log N) push/pop | O(N) build',
    spaceComplexity: 'O(N)',
    visualKind: 'heap',
    definition:
      'A Binary Heap is a Complete Binary Tree stored compactly in a 0-indexed array that satisfies the Heap Property: in a Max-Heap every parent ≥ its children (root is maximum); in a Min-Heap every parent ≤ its children (root is minimum).',
    keyConcepts: [
      '0-indexed Array Math: parent(i) = (i - 1) / 2, left(i) = 2i + 1, right(i) = 2i + 2.',
      'Push (Sift-Up): Append to end and swap upward while heap property is violated → O(log N).',
      'Pop (Sift-Down / Heapify): Swap root with last element, pop last, and sink new root down → O(log N).',
      'Build-Heap (Floyd’s Algorithm): Run sift-down from i = N/2 - 1 down to 0 in O(N) total time (NOT O(N log N)!).',
    ],
    pseudocode: `FUNCTION push(heap, val):
    heap.append(val); i = heap.size - 1
    WHILE i > 0 AND heap[(i-1)/2] > heap[i]:   // Min-Heap
        SWAP(heap[i], heap[(i-1)/2]); i = (i-1)/2

FUNCTION pop(heap):
    top = heap[0]; heap[0] = heap.pop_back()
    siftDown(heap, 0)
    RETURN top`,
    implementations: {
      cpp: `class MinHeap {
    vector<int> h;
    void siftUp(int i) {
        while (i > 0 && h[(i - 1) / 2] > h[i]) {
            swap(h[i], h[(i - 1) / 2]);
            i = (i - 1) / 2;
        }
    }
    void siftDown(int i) {
        int n = (int)h.size();
        while (true) {
            int smallest = i, l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && h[l] < h[smallest]) smallest = l;
            if (r < n && h[r] < h[smallest]) smallest = r;
            if (smallest == i) break;
            swap(h[i], h[smallest]);
            i = smallest;
        }
    }
public:
    void push(int x) { h.push_back(x); siftUp((int)h.size() - 1); }
    int top() const { return h[0]; }
    void pop() { h[0] = h.back(); h.pop_back(); if (!h.empty()) siftDown(0); }
};`,
      java: `class MinHeap {
    private List<Integer> h = new ArrayList<>();
    public void push(int x) {
        h.add(x);
        int i = h.size() - 1;
        while (i > 0 && h.get((i - 1) / 2) > h.get(i)) {
            Collections.swap(h, i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }
    public int pop() {
        int top = h.get(0);
        int last = h.remove(h.size() - 1);
        if (!h.isEmpty()) {
            h.set(0, last);
            int i = 0, n = h.size();
            while (true) {
                int s = i, l = 2 * i + 1, r = 2 * i + 2;
                if (l < n && h.get(l) < h.get(s)) s = l;
                if (r < n && h.get(r) < h.get(s)) s = r;
                if (s == i) break;
                Collections.swap(h, i, s);
                i = s;
            }
        }
        return top;
    }
}`,
      python: `class MinHeap:
    def __init__(self):
        self.h = []

    def push(self, x: int) -> None:
        self.h.append(x)
        i = len(self.h) - 1
        while i > 0 and self.h[(i - 1) // 2] > self.h[i]:
            self.h[i], self.h[(i - 1) // 2] = self.h[(i - 1) // 2], self.h[i]
            i = (i - 1) // 2

    def pop(self) -> int:
        top = self.h[0]
        last = self.h.pop()
        if self.h:
            self.h[0] = last
            i, n = 0, len(self.h)
            while True:
                s, l, r = i, 2 * i + 1, 2 * i + 2
                if l < n and self.h[l] < self.h[s]: s = l
                if r < n and self.h[r] < self.h[s]: s = r
                if s == i: break
                self.h[i], self.h[s] = self.h[s], self.h[i]
                i = s
        return top`,
      javascript: `class MinHeap {
  constructor() { this.h = []; }
  push(x) {
    this.h.push(x);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.h[p] <= this.h[i]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  pop() {
    const top = this.h[0], last = this.h.pop();
    if (this.h.length) {
      this.h[0] = last;
      let i = 0, n = this.h.length;
      while (true) {
        let s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.h[l] < this.h[s]) s = l;
        if (r < n && this.h[r] < this.h[s]) s = r;
        if (s === i) break;
        [this.h[i], this.h[s]] = [this.h[s], this.h[i]];
        i = s;
      }
    }
    return top;
  }
}`,
    },
    applications: ['Dijkstra & Prim’s MST', 'Top-K elements & Median of Data Stream', 'Heap Sort O(N log N) in-place'],
    pitfalls: ['Note that C++ `std::priority_queue` is a Max-Heap by default, whereas Python `heapq` and Java `PriorityQueue` are Min-Heaps!'],
  },
  {
    id: 'trie',
    category: 'specialized',
    title: '9. Trie (Prefix Tree) & Bitwise Trie',
    subtitle: 'O(L) string prefix lookup & O(32) Maximum XOR queries',
    badge: 'Prefix Tree',
    timeComplexity: 'O(L) insert / search / startsWith',
    spaceComplexity: 'O(Total Characters × Alphabet)',
    visualKind: 'trie',
    definition:
      'A Trie (Retrieval Tree) is an N-ary tree where each edge represents a character (or bit 0/1 in a Bitwise Trie). All descendants of a node share a common prefix, enabling O(L) lookups independent of how many words are stored.',
    keyConcepts: [
      'Each node holds `children[26]` (or a HashMap for Unicode) and an `isEnd` boolean (or `prefixCount` / `endCount`).',
      'Bitwise Trie inserts 32-bit integers MSB-first (bit 31 down to 0). To maximize `x ^ y`, greedily pick the opposite bit `1 - bit` at each level!',
      'Compressed Trie (Radix Tree) merges single-child chains into one edge.',
    ],
    pseudocode: `FUNCTION insert(root, word):
    cur = root
    FOR ch IN word:
        IF cur.child[ch] == NULL: cur.child[ch] = new TrieNode()
        cur = cur.child[ch]
    cur.isEnd = TRUE

FUNCTION search(root, word):
    cur = root
    FOR ch IN word:
        IF cur.child[ch] == NULL: RETURN FALSE
        cur = cur.child[ch]
    RETURN cur.isEnd`,
    implementations: {
      cpp: `struct TrieNode {
    TrieNode* ch[26]{};
    bool isEnd = false;
};

class Trie {
    TrieNode* root = new TrieNode();
public:
    void insert(const string& word) {
        TrieNode* cur = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!cur->ch[idx]) cur->ch[idx] = new TrieNode();
            cur = cur->ch[idx];
        }
        cur->isEnd = true;
    }
    bool search(const string& word) {
        TrieNode* cur = root;
        for (char c : word) {
            if (!cur->ch[c - 'a']) return false;
            cur = cur->ch[c - 'a'];
        }
        return cur->isEnd;
    }
    bool startsWith(const string& prefix) {
        TrieNode* cur = root;
        for (char c : prefix) {
            if (!cur->ch[c - 'a']) return false;
            cur = cur->ch[c - 'a'];
        }
        return true;
    }
};`,
      java: `class Trie {
    static class Node { Node[] ch = new Node[26]; boolean isEnd; }
    private final Node root = new Node();

    public void insert(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (cur.ch[i] == null) cur.ch[i] = new Node();
            cur = cur.ch[i];
        }
        cur.isEnd = true;
    }
    public boolean search(String word) {
        Node cur = find(word);
        return cur != null && cur.isEnd;
    }
    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }
    private Node find(String s) {
        Node cur = root;
        for (char c : s.toCharArray()) {
            cur = cur.ch[c - 'a'];
            if (cur == null) return null;
        }
        return cur;
    }
}`,
      python: `class TrieNode:
    def __init__(self):
        self.ch = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for c in word:
            if c not in cur.ch:
                cur.ch[c] = TrieNode()
            cur = cur.ch[c]
        cur.is_end = True

    def search(self, word: str) -> bool:
        cur = self.root
        for c in word:
            if c not in cur.ch:
                return False
            cur = cur.ch[c]
        return cur.is_end`,
      javascript: `class TrieNode {
  constructor() { this.ch = {}; this.isEnd = false; }
}
class Trie {
  constructor() { this.root = new TrieNode(); }
  insert(word) {
    let cur = this.root;
    for (const c of word) {
      if (!cur.ch[c]) cur.ch[c] = new TrieNode();
      cur = cur.ch[c];
    }
    cur.isEnd = true;
  }
  search(word) {
    let cur = this.root;
    for (const c of word) {
      if (!cur.ch[c]) return false;
      cur = cur.ch[c];
    }
    return cur.isEnd;
  }
}`,
    },
    applications: ['Autocomplete & Spell Checkers', 'IP Routing (Longest Prefix Match)', 'Maximum XOR of Two Numbers'],
    pitfalls: ['Allocating `TrieNode* ch[26]` per node for huge alphabets wastes memory—use a map or fixed small alphabet.'],
  },
  {
    id: 'segment-tree',
    category: 'heaps-range',
    title: '10. Segment Tree (With Lazy Propagation)',
    subtitle: 'Range Queries & Point/Range Updates in O(log N)',
    badge: 'Range Queries',
    timeComplexity: 'O(N) build | O(log N) query & update',
    spaceComplexity: 'O(4N)',
    visualKind: 'segment-tree',
    definition:
      'A Segment Tree is a binary tree where each node stores an aggregate (Sum, Min, Max, GCD, XOR) over a contiguous array segment `[l, r]`. Leaf nodes represent single elements; internal nodes merge their two halves `[l, mid]` and `[mid+1, r]`.',
    keyConcepts: [
      'Array Sizing: Allocate `4 * N` elements to safely fit a non-power-of-2 N.',
      'Query Overlap: (1) Complete overlap (`ql <= l && r <= qr`) → return `tree[node]`; (2) No overlap → return identity (`0` for sum, `INF` for min); (3) Partial → recurse both children.',
      'Lazy Propagation: Defers range updates `[ql, qr] += val` by storing pending updates in `lazy[node]` and pushing them down (`push`) only when visiting children.',
    ],
    pseudocode: `FUNCTION push(node, l, r):
    IF lazy[node] != 0:
        tree[node] += (r - l + 1) * lazy[node]
        IF l != r:
            lazy[2*node] += lazy[node]; lazy[2*node+1] += lazy[node]
        lazy[node] = 0

FUNCTION query(node, l, r, ql, qr):
    push(node, l, r)
    IF qr < l OR r < ql: RETURN 0
    IF ql <= l AND r <= qr: RETURN tree[node]
    mid = (l + r) / 2
    RETURN query(2*node, l, mid, ql, qr) + query(2*node+1, mid+1, r, ql, qr)`,
    implementations: {
      cpp: `struct SegTree {
    int n;
    vector<long long> tree, lazy;
    SegTree(const vector<int>& a) : n((int)a.size()), tree(4 * n), lazy(4 * n) {
        build(1, 0, n - 1, a);
    }
    void build(int node, int l, int r, const vector<int>& a) {
        if (l == r) { tree[node] = a[l]; return; }
        int m = (l + r) / 2;
        build(2 * node, l, m, a);
        build(2 * node + 1, m + 1, r, a);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    void push(int node, int l, int r) {
        if (!lazy[node]) return;
        tree[node] += (r - l + 1) * lazy[node];
        if (l != r) { lazy[2 * node] += lazy[node]; lazy[2 * node + 1] += lazy[node]; }
        lazy[node] = 0;
    }
    void updateRange(int node, int l, int r, int ql, int qr, long long val) {
        push(node, l, r);
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { lazy[node] += val; push(node, l, r); return; }
        int m = (l + r) / 2;
        updateRange(2 * node, l, m, ql, qr, val);
        updateRange(2 * node + 1, m + 1, r, ql, qr, val);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    long long query(int node, int l, int r, int ql, int qr) {
        push(node, l, r);
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tree[node];
        int m = (l + r) / 2;
        return query(2 * node, l, m, ql, qr) + query(2 * node + 1, m + 1, r, ql, qr);
    }
};`,
      java: `class SegTree {
    int n; long[] tree, lazy;
    SegTree(int[] a) {
        n = a.length; tree = new long[4 * n]; lazy = new long[4 * n];
        build(1, 0, n - 1, a);
    }
    void build(int node, int l, int r, int[] a) {
        if (l == r) { tree[node] = a[l]; return; }
        int m = (l + r) / 2;
        build(2 * node, l, m, a); build(2 * node + 1, m + 1, r, a);
        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }
    void push(int node, int l, int r) {
        if (lazy[node] == 0) return;
        tree[node] += (long)(r - l + 1) * lazy[node];
        if (l != r) { lazy[2 * node] += lazy[node]; lazy[2 * node + 1] += lazy[node]; }
        lazy[node] = 0;
    }
    long query(int node, int l, int r, int ql, int qr) {
        push(node, l, r);
        if (qr < l || r < ql) return 0;
        if (ql <= l && r <= qr) return tree[node];
        int m = (l + r) / 2;
        return query(2 * node, l, m, ql, qr) + query(2 * node + 1, m + 1, r, ql, qr);
    }
}`,
      python: `class SegTree:
    def __init__(self, a: list[int]):
        self.n = len(a)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        self._build(1, 0, self.n - 1, a)

    def _build(self, node, l, r, a):
        if l == r:
            self.tree[node] = a[l]; return
        m = (l + r) // 2
        self._build(2 * node, l, m, a)
        self._build(2 * node + 1, m + 1, r, a)
        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]

    def _push(self, node, l, r):
        if self.lazy[node]:
            self.tree[node] += (r - l + 1) * self.lazy[node]
            if l != r:
                self.lazy[2 * node] += self.lazy[node]
                self.lazy[2 * node + 1] += self.lazy[node]
            self.lazy[node] = 0

    def query(self, node, l, r, ql, qr):
        self._push(node, l, r)
        if qr < l or r < ql: return 0
        if ql <= l and r <= qr: return self.tree[node]
        m = (l + r) // 2
        return self.query(2 * node, l, m, ql, qr) + self.query(2 * node + 1, m + 1, r, ql, qr)`,
      javascript: `class SegTree {
  constructor(a) {
    this.n = a.length;
    this.tree = new Array(4 * this.n).fill(0);
    this.lazy = new Array(4 * this.n).fill(0);
    this.build(1, 0, this.n - 1, a);
  }
  build(node, l, r, a) {
    if (l === r) { this.tree[node] = a[l]; return; }
    const m = (l + r) >> 1;
    this.build(2 * node, l, m, a);
    this.build(2 * node + 1, m + 1, r, a);
    this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1];
  }
  query(node, l, r, ql, qr) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return this.tree[node];
    const m = (l + r) >> 1;
    return this.query(2 * node, l, m, ql, qr) + this.query(2 * node + 1, m + 1, r, ql, qr);
  }
}`,
    },
    applications: ['Range Sum / Min / Max with updates', '2D Range Queries', 'Persistent Segment Tree (Kth in range)'],
    pitfalls: ['Forgetting to call `push(node, l, r)` before reading or recursing into children in Lazy Propagation.'],
  },
  {
    id: 'fenwick',
    category: 'heaps-range',
    title: '11. Fenwick Tree (Binary Indexed Tree / BIT)',
    subtitle: 'Ultra-compact O(log N) Prefix Sums & Point Updates using bit manipulation',
    badge: 'Bit Trick O(log N)',
    timeComplexity: 'O(log N) query & update',
    spaceComplexity: 'O(N) (1-indexed)',
    visualKind: 'fenwick',
    definition:
      'A Fenwick Tree (Binary Indexed Tree) is a 1-indexed array where `bit[i]` stores the sum of a range of length `lsb(i) = i & -i` ending at index `i`. It uses 4× less memory and has a tiny constant factor compared to a Segment Tree.',
    keyConcepts: [
      'Lowest Set Bit: `i & -i` isolates the rightmost 1-bit of `i`.',
      'Point Update `add(i, delta)`: Increment `bit[i] += delta` and jump `i += i & -i` while `i <= n`.',
      'Prefix Sum `query(i)`: Accumulate `sum += bit[i]` and jump `i -= i & -i` while `i > 0`.',
      'Range Sum `[l, r]` = `query(r) - query(l - 1)`. (Works for invertible ops like Sum/XOR, not Min/Max!)',
    ],
    pseudocode: `FUNCTION add(i, delta):        // 1-indexed
    WHILE i <= n:
        bit[i] += delta; i += (i & -i)

FUNCTION prefixSum(i):
    sum = 0
    WHILE i > 0:
        sum += bit[i]; i -= (i & -i)
    RETURN sum`,
    implementations: {
      cpp: `struct Fenwick {
    int n;
    vector<long long> bit;
    Fenwick(int n) : n(n), bit(n + 1, 0) {}
    void add(int i, long long delta) { // 1-indexed
        for (; i <= n; i += i & -i) bit[i] += delta;
    }
    long long sum(int i) const {
        long long res = 0;
        for (; i > 0; i -= i & -i) res += bit[i];
        return res;
    }
    long long rangeSum(int l, int r) const { return sum(r) - sum(l - 1); }
};`,
      java: `class Fenwick {
    int n; long[] bit;
    Fenwick(int n) { this.n = n; bit = new long[n + 1]; }
    void add(int i, long delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }
    long sum(int i) {
        long res = 0;
        for (; i > 0; i -= i & -i) res += bit[i];
        return res;
    }
    long rangeSum(int l, int r) { return sum(r) - sum(l - 1); }
}`,
      python: `class Fenwick:
    def __init__(self, n: int):
        self.n = n
        self.bit = [0] * (n + 1)

    def add(self, i: int, delta: int) -> None:
        while i <= self.n:
            self.bit[i] += delta
            i += i & -i

    def sum(self, i: int) -> int:
        res = 0
        while i > 0:
            res += self.bit[i]
            i -= i & -i
        return res`,
      javascript: `class Fenwick {
  constructor(n) { this.n = n; this.bit = new Array(n + 1).fill(0); }
  add(i, delta) {
    for (; i <= this.n; i += i & -i) this.bit[i] += delta;
  }
  sum(i) {
    let res = 0;
    for (; i > 0; i -= i & -i) res += this.bit[i];
    return res;
  }
}`,
    },
    applications: ['Count Inversions in O(N log N)', 'Dynamic Prefix Sums', 'Order-statistic Fenwick (Binary Lifting)'],
    pitfalls: ['Passing `i = 0` into `add(0, delta)` causes an infinite loop because `0 & -0 == 0`! Always use 1-based indices.'],
  },
  {
    id: 'b-tree',
    category: 'specialized',
    title: '12. B-Tree & B+ Tree',
    subtitle: 'Multi-way disk-balanced search trees powering SQL databases & filesystems',
    badge: 'Databases / Disk',
    timeComplexity: 'O(log_m N) — very shallow height (3–4 for billions!)',
    spaceComplexity: 'O(N)',
    visualKind: 'b-tree',
    definition:
      'A B-Tree of minimum degree t (or order m) is a self-balancing multi-way search tree where each node holds up to m - 1 sorted keys and up to m children. Unlike binary trees, B-Trees pack hundreds of keys per node to match disk/SSD page sizes (4KB–16KB), minimizing disk I/O.',
    keyConcepts: [
      'Every node (except root) has at least ⌈m/2⌉ - 1 keys; all leaves sit at the exact same depth.',
      'When a node overflows (reaches m - 1 keys), its median key splits upward into the parent.',
      'B-Tree vs B+ Tree: In a B-Tree, data pointers live in both internal & leaf nodes. In a B+ Tree, internal nodes store ONLY routing keys, and ALL data lives in leaves linked as a doubly-linked list for fast `BETWEEN` / range scans!',
    ],
    pseudocode: `FUNCTION splitChild(parent, i, fullChild):
    newNode = Node(leaf = fullChild.leaf)
    // Move top t-1 keys of fullChild to newNode
    // Move median key fullChild.keys[t-1] up into parent.keys[i]
    // Link newNode as parent.children[i+1]`,
    implementations: {
      cpp: `struct BTreeNode {
    int t; // Minimum degree
    vector<int> keys;
    vector<BTreeNode*> children;
    bool leaf;
    BTreeNode(int _t, bool _leaf) : t(_t), leaf(_leaf) {}

    BTreeNode* search(int k) {
        int i = 0;
        while (i < (int)keys.size() && k > keys[i]) i++;
        if (i < (int)keys.size() && keys[i] == k) return this;
        return leaf ? nullptr : children[i]->search(k);
    }
};`,
      java: `class BTreeNode {
    int t;
    List<Integer> keys = new ArrayList<>();
    List<BTreeNode> children = new ArrayList<>();
    boolean leaf;
    BTreeNode(int t, boolean leaf) { this.t = t; this.leaf = leaf; }

    BTreeNode search(int k) {
        int i = 0;
        while (i < keys.size() && k > keys.get(i)) i++;
        if (i < keys.size() && keys.get(i) == k) return this;
        return leaf ? null : children.get(i).search(k);
    }
}`,
      python: `class BTreeNode:
    def __init__(self, t: int, leaf: bool = True):
        self.t = t
        self.leaf = leaf
        self.keys: list[int] = []
        self.children: list['BTreeNode'] = []

    def search(self, k: int):
        i = 0
        while i < len(self.keys) and k > self.keys[i]:
            i += 1
        if i < len(self.keys) and self.keys[i] == k:
            return self
        return None if self.leaf else self.children[i].search(k)`,
      javascript: `class BTreeNode {
  constructor(t, leaf = true) {
    this.t = t; this.leaf = leaf;
    this.keys = []; this.children = [];
  }
  search(k) {
    let i = 0;
    while (i < this.keys.length && k > this.keys[i]) i++;
    if (i < this.keys.length && this.keys[i] === k) return this;
    return this.leaf ? null : this.children[i].search(k);
  }
}`,
    },
    applications: ['MySQL InnoDB & PostgreSQL B+ Tree Indexes', 'NTFS / ext4 / Btrfs Filesystems'],
    pitfalls: ['Confusing B-Tree (keys+data at all levels) with B+ Tree (data only in linked leaves).'],
  },
  {
    id: 'splay-treap',
    category: 'specialized',
    title: '13. Splay Tree & Treap (Randomized BST)',
    subtitle: 'Self-adjusting splay rotations & priority-heap split/merge trees',
    badge: 'Advanced BST',
    timeComplexity: 'O(log N) amortized (Splay) | O(log N) expected (Treap)',
    spaceComplexity: 'O(N)',
    visualKind: 'splay-treap',
    definition:
      'A Splay Tree is a self-adjusting BST that moves every accessed node to the root via Zig, Zig-Zig, and Zig-Zag rotations—giving O(1) fast repeat access for hot keys. A Treap (Tree + Heap) assigns each node a random priority and maintains BST order on keys and Max-Heap order on priorities.',
    keyConcepts: [
      'Splay Tree: Needs NO balance factor or color bits! Zig (single rotation at root child), Zig-Zig (rotate grandparent first, then parent), Zig-Zag (double rotation).',
      'Treap Operations: `split(root, key)` divides into `<= key` and `> key`; `merge(L, R)` combines two treaps where max(L) < min(R) in O(log N) expected time.',
      'Implicit Treap acts as a dynamic array supporting O(log N) range reverse, split, and cut-and-paste!',
    ],
    pseudocode: `// Treap Split & Merge
FUNCTION split(t, key) -> (L, R):
    IF t == NULL: RETURN (NULL, NULL)
    IF t.key <= key:
        (t.right, R) = split(t.right, key); RETURN (t, R)
    ELSE:
        (L, t.left) = split(t.left, key); RETURN (L, t)

FUNCTION merge(L, R):
    IF L == NULL OR R == NULL: RETURN L ? L : R
    IF L.prio > R.prio: L.right = merge(L.right, R); RETURN L
    ELSE:               R.left  = merge(L, R.left);  RETURN R`,
    implementations: {
      cpp: `struct TreapNode {
    int key, prio;
    TreapNode *l = nullptr, *r = nullptr;
    TreapNode(int k) : key(k), prio(rand()) {}
};

void split(TreapNode* t, int key, TreapNode*& l, TreapNode*& r) {
    if (!t) { l = r = nullptr; return; }
    if (t->key <= key) { split(t->r, key, t->r, r); l = t; }
    else { split(t->l, key, l, t->l); r = t; }
}

TreapNode* merge(TreapNode* l, TreapNode* r) {
    if (!l || !r) return l ? l : r;
    if (l->prio > r->prio) { l->r = merge(l->r, r); return l; }
    r->l = merge(l, r->l); return r;
}`,
      java: `class TreapNode {
    int key, prio = new Random().nextInt();
    TreapNode l, r;
    TreapNode(int k) { key = k; }
}
TreapNode merge(TreapNode l, TreapNode r) {
    if (l == null || r == null) return l != null ? l : r;
    if (l.prio > r.prio) { l.r = merge(l.r, r); return l; }
    r.l = merge(l, r.l); return r;
}`,
      python: `import random
class TreapNode:
    def __init__(self, key: int):
        self.key = key
        self.prio = random.randint(1, 10**9)
        self.l = self.r = None

def split(t, key):
    if not t: return None, None
    if t.key <= key:
        t.r, r = split(t.r, key)
        return t, r
    l, t.l = split(t.l, key)
    return l, t

def merge(l, r):
    if not l or not r: return l or r
    if l.prio > r.prio:
        l.r = merge(l.r, r); return l
    r.l = merge(l, r.l); return r`,
      javascript: `class TreapNode {
  constructor(key) {
    this.key = key; this.prio = Math.random();
    this.l = null; this.r = null;
  }
}
function merge(l, r) {
  if (!l || !r) return l || r;
  if (l.prio > r.prio) { l.r = merge(l.r, r); return l; }
  r.l = merge(l, r.l); return r;
}`,
    },
    applications: ['Link-Cut Trees (uses Splay)', 'LRU-like working-set caches', 'Rope / Text Editor buffers (Implicit Treap)'],
    pitfalls: ['In Splay Trees, rotating parent-first in a Zig-Zig case instead of grandparent-first breaks the O(log N) amortized bound!'],
  },
  {
    id: 'spatial-suffix',
    category: 'specialized',
    title: '14. Suffix Tree, KD-Tree & Quadtree',
    subtitle: 'String suffix compression & multi-dimensional spatial partitioning',
    badge: 'String & Spatial',
    timeComplexity: 'O(N) Suffix Tree (Ukkonen) | O(log N) avg KD-Tree',
    spaceComplexity: 'O(N)',
    visualKind: 'spatial-suffix',
    definition:
      'Suffix Trees compress all N suffixes of a string into a single Radix Trie for O(M) substring search. KD-Trees cycle through k dimensions (x, y, z...) at each depth to partition k-D space, while Quadtrees recursively divide 2D space into 4 quadrants (NW, NE, SW, SE).',
    keyConcepts: [
      'Suffix Tree: Every substring of S is a prefix of some suffix; Ukkonen’s algorithm builds it in O(N) time.',
      'KD-Tree: Depth `d` splits on axis `d % k`. Enables fast Nearest Neighbor (pruning branches when bounding-box distance > bestDist) and 2D Range Search.',
      'Quadtree: Each internal node has 4 children (quadrants). Subdivides only when a region exceeds bucket capacity.',
    ],
    pseudocode: `// KD-Tree Build (2D: axis = depth % 2)
FUNCTION buildKD(points, depth):
    IF points IS EMPTY: RETURN NULL
    axis = depth % k
    Sort/nth_element points by points[axis]
    mid = len(points) / 2
    node = Node(points[mid])
    node.left  = buildKD(points[0..mid-1], depth + 1)
    node.right = buildKD(points[mid+1..end], depth + 1)
    RETURN node`,
    implementations: {
      cpp: `struct KDNode {
    array<double, 2> pt;
    KDNode *left = nullptr, *right = nullptr;
    KDNode(array<double, 2> p) : pt(p) {}
};

KDNode* buildKD(vector<array<double, 2>>& pts, int l, int r, int depth) {
    if (l >= r) return nullptr;
    int axis = depth % 2;
    int mid = (l + r) / 2;
    nth_element(pts.begin() + l, pts.begin() + mid, pts.begin() + r,
                [axis](const auto& a, const auto& b) { return a[axis] < b[axis]; });
    KDNode* node = new KDNode(pts[mid]);
    node->left = buildKD(pts, l, mid, depth + 1);
    node->right = buildKD(pts, mid + 1, r, depth + 1);
    return node;
}`,
      java: `class KDNode {
    double[] pt;
    KDNode left, right;
    KDNode(double[] p) { pt = p; }
}
KDNode buildKD(List<double[]> pts, int depth) {
    if (pts.isEmpty()) return null;
    int axis = depth % 2;
    pts.sort(Comparator.comparingDouble(a -> a[axis]));
    int mid = pts.size() / 2;
    KDNode node = new KDNode(pts.get(mid));
    node.left = buildKD(pts.subList(0, mid), depth + 1);
    node.right = buildKD(pts.subList(mid + 1, pts.size()), depth + 1);
    return node;
}`,
      python: `class KDNode:
    def __init__(self, pt):
        self.pt = pt
        self.left = self.right = None

def build_kd(pts: list[tuple[float, float]], depth: int = 0):
    if not pts:
        return None
    axis = depth % 2
    pts.sort(key=lambda p: p[axis])
    mid = len(pts) // 2
    node = KDNode(pts[mid])
    node.left = build_kd(pts[:mid], depth + 1)
    node.right = build_kd(pts[mid + 1:], depth + 1)
    return node`,
      javascript: `class KDNode {
  constructor(pt) { this.pt = pt; this.left = null; this.right = null; }
}
function buildKD(pts, depth = 0) {
  if (!pts.length) return null;
  const axis = depth % 2;
  pts.sort((a, b) => a[axis] - b[axis]);
  const mid = pts.length >> 1;
  const node = new KDNode(pts[mid]);
  node.left = buildKD(pts.slice(0, mid), depth + 1);
  node.right = buildKD(pts.slice(mid + 1), depth + 1);
  return node;
}`,
    },
    applications: ['Bioinformatics DNA Matching (Suffix Tree)', 'Game Collision Detection (Quadtree)', 'ML Nearest Neighbors / GIS (KD-Tree)'],
    pitfalls: ['KD-Trees suffer from the "curse of dimensionality"—when k > 20, almost all branches must be visited.'],
  },
];
