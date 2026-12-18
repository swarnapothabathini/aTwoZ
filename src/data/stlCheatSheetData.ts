export type StlCategory = 'sequence' | 'adapters' | 'associative' | 'utilities' | 'algorithms';

export interface StlItem {
  id: string;
  category: StlCategory;
  name: string;
  header: string;
  complexity: string;
  desc: string;
  code: string;
  tip: string;
}

export const STL_CATEGORIES: Array<{ id: 'all' | StlCategory; label: string }> = [
  { id: 'all', label: 'All STL (17)' },
  { id: 'sequence', label: 'Sequence Containers' },
  { id: 'adapters', label: 'Adapters (Stack/Queue/Heap)' },
  { id: 'associative', label: 'Set & Map' },
  { id: 'utilities', label: 'Pairs, Bitset & Iterators' },
  { id: 'algorithms', label: 'Algorithms & Numeric' },
];

export const STL_COMPLEXITY_TABLE = [
  { container: 'vector<T>', access: 'O(1)', insertEnd: 'O(1) amort.', insertMid: 'O(n)', search: 'O(n) / O(log n) sorted' },
  { container: 'deque<T>', access: 'O(1)', insertEnd: 'O(1) both ends', insertMid: 'O(n)', search: 'O(n)' },
  { container: 'list<T> (DLL)', access: 'O(n)', insertEnd: 'O(1) with iter', insertMid: 'O(1) with iter', search: 'O(n)' },
  { container: 'stack / queue', access: 'O(1) top/front', insertEnd: 'O(1)', insertMid: 'N/A', search: 'N/A' },
  { container: 'priority_queue', access: 'O(1) top', insertEnd: 'O(log n)', insertMid: 'N/A', search: 'N/A' },
  { container: 'set / map', access: 'N/A / O(log n)', insertEnd: 'O(log n)', insertMid: 'O(log n)', search: 'O(log n)' },
  { container: 'unordered_set/map', access: 'O(1) avg', insertEnd: 'O(1) avg', insertMid: 'O(1) avg', search: 'O(1) avg / O(n) worst' },
];

export const STL_ITEMS: StlItem[] = [
  /* SEQUENCE CONTAINERS */
  {
    id: 'stl-vector',
    category: 'sequence',
    name: 'std::vector (Dynamic Array)',
    header: '<vector>',
    complexity: 'O(1) random access & amortized push_back',
    desc: 'Contiguous resizable array. Best default container in C++ due to CPU cache locality.',
    code: `vector<int> v = {5, 2, 9, 1};
v.reserve(100);               // Pre-allocate to avoid reallocations
v.push_back(7);               // Add to end
v.emplace_back(8);            // Construct in-place
v.pop_back();                 // Remove last in O(1)
// 2D Grid of size R x C initialized to -1:
vector<vector<int>> grid(R, vector<int>(C, -1));`,
    tip: 'Always pass vectors by reference (`const vector<int>&` or `vector<int>&`) to avoid O(n) copies.',
  },
  {
    id: 'stl-array',
    category: 'sequence',
    name: 'std::array (Fixed-Size Stack Array)',
    header: '<array>',
    complexity: 'O(1) access, zero heap allocation',
    desc: 'Safe, zero-overhead wrapper around C-style fixed arrays; knows its `.size()` and works with STL algorithms.',
    code: `array<int, 4> dirs = {0, 1, 0, -1};
dirs.fill(0);
int sz = (int)dirs.size();`,
    tip: 'Can be used as a key in `std::map` or stored inside `std::vector` (unlike raw C arrays).',
  },
  {
    id: 'stl-deque',
    category: 'sequence',
    name: 'std::deque (Double-Ended Queue)',
    header: '<deque>',
    complexity: 'O(1) push/pop at both front & back',
    desc: 'Chunked dynamic array supporting O(1) `push_front`, `push_back`, `pop_front`, `pop_back`, AND O(1) random access `dq[i]`.',
    code: `deque<int> dq = {10, 20};
dq.push_front(5);   // [5, 10, 20]
dq.push_back(30);   // [5, 10, 20, 30]
dq.pop_front();     // [10, 20, 30]
dq.pop_back();      // [10, 20]`,
    tip: 'Essential for Sliding Window Maximum and 0-1 BFS.',
  },
  {
    id: 'stl-list',
    category: 'sequence',
    name: 'std::list & std::forward_list (Linked Lists)',
    header: '<list> / <forward_list>',
    complexity: 'O(1) insert/erase/splice anywhere with iterator',
    desc: '`std::list` is a Doubly Linked List; `std::forward_list` is a Singly Linked List. Iterators remain valid across insertions/deletions.',
    code: `list<int> dll = {1, 2, 3};
dll.push_front(0);
auto it = next(dll.begin(), 2);
dll.splice(dll.begin(), dll, it); // Moves node to front in O(1)!`,
    tip: '`std::list::splice()` is the cleanest way to build an O(1) LRU Cache in C++.',
  },
  {
    id: 'stl-string',
    category: 'sequence',
    name: 'std::string',
    header: '<string>',
    complexity: 'O(1) push_back / pop_back',
    desc: 'Mutable contiguous character sequence with rich substring, search, and numeric conversion helpers.',
    code: `string s = "hello";
s.push_back('!');              // O(1) amortized (avoid s = s + '!')
string sub = s.substr(1, 3);   // "ell" (pos, len)
size_t pos = s.find("ll");     // returns index or string::npos
int x = stoi("123");
string num = to_string(456);`,
    tip: 'Always check `pos != string::npos` when using `s.find()`.',
  },

  /* CONTAINER ADAPTERS */
  {
    id: 'stl-stack',
    category: 'adapters',
    name: 'std::stack (LIFO Adapter)',
    header: '<stack>',
    complexity: 'O(1) push, pop, top',
    desc: 'Last-In, First-Out adapter (wraps `deque` by default, or `vector`/`list`). Does not support iterators.',
    code: `stack<int> st;
st.push(10);
st.push(20);
int topVal = st.top(); // 20
st.pop();              // Note: pop() returns void!`,
    tip: 'Calling `st.top()` or `st.pop()` on an empty stack is Undefined Behavior—always check `!st.empty()`.',
  },
  {
    id: 'stl-queue',
    category: 'adapters',
    name: 'std::queue (FIFO Adapter)',
    header: '<queue>',
    complexity: 'O(1) push, pop, front, back',
    desc: 'First-In, First-Out adapter used in BFS and level-order traversals.',
    code: `queue<pair<int, int>> q;
q.push({0, 0});
auto [r, c] = q.front();
q.pop(); // Returns void`,
    tip: 'Use `q.emplace(r, c)` to construct pairs directly inside the queue.',
  },
  {
    id: 'stl-pq',
    category: 'adapters',
    name: 'std::priority_queue (Binary Heap)',
    header: '<queue>',
    complexity: 'O(log n) push/pop | O(1) top',
    desc: 'Max-Heap by default. Pass `greater<T>` for Min-Heap, or a custom comparator struct for complex ordering.',
    code: `// 1. Max-Heap (default)
priority_queue<int> maxH;
// 2. Min-Heap
priority_queue<int, vector<int>, greater<int>> minH;
// 3. Custom Comparator (Min-Heap by second element)
struct Cmp {
    bool operator()(const pair<int,int>& a, const pair<int,int>& b) {
        return a.second > b.second; // '>' creates Min-Heap!
    }
};
priority_queue<pair<int,int>, vector<pair<int,int>>, Cmp> customPQ;`,
    tip: 'In `priority_queue` comparators, `return a > b` makes a Min-Heap (opposite of `std::sort`!).',
  },

  /* ASSOCIATIVE & UNORDERED CONTAINERS */
  {
    id: 'stl-set',
    category: 'associative',
    name: 'std::set & std::multiset (Sorted Tree)',
    header: '<set>',
    complexity: 'O(log n) insert, erase, find, lower_bound',
    desc: 'Red-Black Tree keeping elements sorted. `set` stores unique keys; `multiset` allows duplicates.',
    code: `set<int> s = {10, 20, 30};
auto it = s.lower_bound(15); // Iterator to 20
multiset<int> ms = {5, 5, 10};
// Erase ONLY ONE occurrence of 5:
auto it5 = ms.find(5);
if (it5 != ms.end()) ms.erase(it5);`,
    tip: 'TRAP: `ms.erase(5)` erases ALL copies of 5! Pass an iterator `ms.erase(ms.find(5))` to remove just one.',
  },
  {
    id: 'stl-unordered-set',
    category: 'associative',
    name: 'std::unordered_set (Hash Set)',
    header: '<unordered_set>',
    complexity: 'O(1) avg | O(n) worst',
    desc: 'Hash-table based unique set for fast membership checks without sorting overhead.',
    code: `unordered_set<int> seen;
seen.reserve(1024);
seen.insert(42);
if (seen.count(42)) { /* found */ }`,
    tip: 'Pairs/vectors don’t have a built-in `std::hash`—use `std::set` or provide a custom hash struct.',
  },
  {
    id: 'stl-map',
    category: 'associative',
    name: 'std::map & std::multimap (Sorted Key-Value)',
    header: '<map>',
    complexity: 'O(log n) lookup, insert, erase',
    desc: 'Red-Black Tree mapping keys to values in sorted key order. Supports `lower_bound(key)` and `upper_bound(key)`.',
    code: `map<string, int> mp;
mp["alice"] = 10;
for (const auto& [k, v] : mp) { /* sorted by key */ }
auto it = mp.lower_bound("b");`,
    tip: 'Accessing `mp[missing_key]` inserts `{missing_key, 0}`! Use `mp.count(k)` or `mp.find(k)` for read-only checks.',
  },
  {
    id: 'stl-unordered-map',
    category: 'associative',
    name: 'std::unordered_map (Hash Map)',
    header: '<unordered_map>',
    complexity: 'O(1) avg | O(n) worst',
    desc: 'Fastest frequency counter and memoization table for average cases.',
    code: `unordered_map<int, int> freq;
freq.reserve(nums.size());
for (int x : nums) freq[x]++;
if (auto it = freq.find(target); it != freq.end()) {
    int cnt = it->second;
}`,
    tip: 'On adversarial Codeforces tests, `unordered_map` can hit O(n) collisions—use `std::map` or custom `splitmix64` hash.',
  },

  /* UTILITIES & ITERATORS */
  {
    id: 'stl-pair-tuple',
    category: 'utilities',
    name: 'std::pair & std::tuple',
    header: '<utility> / <tuple>',
    complexity: 'O(1)',
    desc: 'Lightweight composite types with built-in lexicographical comparison (`<`, `==`) and C++17 structured bindings.',
    code: `pair<int, string> p = {1, "one"};
auto [id, label] = p; // C++17 structured binding

tuple<int, int, int> edge = {weight, u, v};
auto [w, u, v] = edge;
int firstElem = get<0>(edge);`,
    tip: 'Vectors of pairs/tuples sort lexicographically by default (`first`, then `second`).',
  },
  {
    id: 'stl-bitset',
    category: 'utilities',
    name: 'std::bitset<N> (Compact Bit Array)',
    header: '<bitset>',
    complexity: 'O(N / 64) bitwise operations',
    desc: 'Stores N bits in compact machine words—64× faster than `vector<bool>` loops for subset-sum & bitmask DP.',
    code: `bitset<100> bs;
bs.set(3);          // Set bit 3
bs.flip(3);         // Toggle bit 3
int ones = (int)bs.count(); // Hardware popcount!
bs |= (bs << 5);    // Shift & OR all 100 bits in ~2 CPU ops!`,
    tip: 'Size `N` must be a compile-time constant.',
  },
  {
    id: 'stl-iterators',
    category: 'utilities',
    name: 'STL Iterators & Navigation Helpers',
    header: '<iterator>',
    complexity: 'O(1) random-access | O(n) bidirectional',
    desc: 'Uniform pointer-like interface connecting containers to STL algorithms.',
    code: `vector<int> v = {10, 20, 30, 40};
// Forward: v.begin() .. v.end() | Reverse: v.rbegin() .. v.rend()
auto it = v.begin();
advance(it, 2);                  // Moves it to 30
auto nxt = next(it);             // 40 (does not mutate it)
auto prv = prev(it);             // 20
long idx = distance(v.begin(), it); // 2`,
    tip: 'Iterator Invalidation: `vector::push_back` invalidates ALL iterators if it reallocates; `set`/`map`/`list` iterators stay valid on insert.',
  },

  /* ALGORITHMS & NUMERIC */
  {
    id: 'stl-algo-sort',
    category: 'algorithms',
    name: 'Sorting, Binary Search & Permutations',
    header: '<algorithm>',
    complexity: 'O(n log n) sort | O(log n) bounds',
    desc: 'Battle-tested Introsort, Merge-based `stable_sort`, binary search bounds, and permutation generators.',
    code: `sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
bool found = binary_search(v.begin(), v.end(), 5);
auto lb = lower_bound(v.begin(), v.end(), 5); // First >= 5
auto ub = upper_bound(v.begin(), v.end(), 5); // First > 5
// Remove duplicates from sorted vector (Erase-Remove Idiom):
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());
// Next lexicographical permutation:
next_permutation(v.begin(), v.end());`,
    tip: 'NEVER use `std::lower_bound(s.begin(), s.end(), x)` on `std::set`—it’s O(n)! Always use `s.lower_bound(x)` for O(log n).',
  },
  {
    id: 'stl-numeric',
    category: 'algorithms',
    name: 'Numeric & Bitwise Builtins',
    header: '<numeric> / <algorithm>',
    complexity: 'O(n) / O(log min(a,b)) / O(1)',
    desc: 'Summation, iota filling, prefix sums, GCD/LCM, min/max element, and GCC bit builtins.',
    code: `long long sum = accumulate(v.begin(), v.end(), 0LL); // Use 0LL!
iota(v.begin(), v.end(), 0);                         // 0, 1, 2, ...
int mx = *max_element(v.begin(), v.end());
int g = std::gcd(48, 18);                            // C++17 (6)
int bits = __builtin_popcount(29);                   // Set bits (4)`,
    tip: 'Passing `0` instead of `0LL` to `accumulate()` causes silent 32-bit `int` overflow on large sums!',
  },
];
