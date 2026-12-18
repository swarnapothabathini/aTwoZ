export type JavaColCategory = 'lists' | 'queues' | 'sets' | 'maps' | 'utilities';

export interface JavaMethodSpec {
  method: string;
  complexity: string;
  desc: string;
}

export interface JavaColItem {
  id: string;
  category: JavaColCategory;
  name: string;
  pkg: string;
  complexity: string;
  desc: string;
  methods: JavaMethodSpec[];
  code: string;
  tip: string;
}

export const JAVA_COL_CATEGORIES: Array<{ id: 'all' | JavaColCategory; label: string }> = [
  { id: 'all', label: 'All Java (14)' },
  { id: 'lists', label: 'Lists, Arrays & Strings' },
  { id: 'queues', label: 'Stack, Deque & Heap' },
  { id: 'sets', label: 'HashSet, LinkedHashSet & TreeSet' },
  { id: 'maps', label: 'HashMap, LinkedHashMap & TreeMap' },
  { id: 'utilities', label: 'Collections, Iterators & BitSet' },
];

export const JAVA_COMPLEXITY_TABLE = [
  { collection: 'ArrayList<E>', getPeek: 'O(1)', addOffer: 'O(1) amort.', removePoll: 'O(n) / O(1) end', containsSearch: 'O(n)' },
  { collection: 'LinkedList<E>', getPeek: 'O(1) ends / O(n) mid', addOffer: 'O(1) ends', removePoll: 'O(1) ends', containsSearch: 'O(n)' },
  { collection: 'ArrayDeque<E>', getPeek: 'O(1) both ends', addOffer: 'O(1) amort.', removePoll: 'O(1)', containsSearch: 'O(n)' },
  { collection: 'PriorityQueue<E>', getPeek: 'O(1) peek', addOffer: 'O(log n)', removePoll: 'O(log n)', containsSearch: 'O(n)' },
  { collection: 'HashSet<E>', getPeek: 'N/A', addOffer: 'O(1) avg', removePoll: 'O(1) avg', containsSearch: 'O(1) avg' },
  { collection: 'TreeSet<E>', getPeek: 'O(log n) first/last', addOffer: 'O(log n)', removePoll: 'O(log n)', containsSearch: 'O(log n)' },
  { collection: 'HashMap<K, V>', getPeek: 'O(1) avg get', addOffer: 'O(1) avg put', removePoll: 'O(1) avg', containsSearch: 'O(1) avg' },
  { collection: 'TreeMap<K, V>', getPeek: 'O(log n) get/bounds', addOffer: 'O(log n)', removePoll: 'O(log n)', containsSearch: 'O(log n)' },
];

export const JAVA_COL_ITEMS: JavaColItem[] = [
  /* LISTS, ARRAYS & STRINGS */
  {
    id: 'java-arraylist',
    category: 'lists',
    name: 'ArrayList<E> (Dynamic Resizable Array)',
    pkg: 'java.util.ArrayList',
    complexity: 'O(1) get/set & amortized add | O(n) mid insert/remove',
    desc: 'Backed by a resizable Object[] array. Default choice for dynamic lists, 2D adjacency lists, and storing results.',
    methods: [
      { method: 'add(E e) / add(int i, E e)', complexity: 'O(1)* / O(n)', desc: 'Appends to end, or inserts at index i shifting elements right.' },
      { method: 'get(int i) / set(int i, E e)', complexity: 'O(1)', desc: 'Reads or overwrites element at index i.' },
      { method: 'remove(int i) / remove(Object o)', complexity: 'O(n) / O(1) end', desc: 'Removes by index (shifts left) or first matching object.' },
      { method: 'contains(Object o) / indexOf(o)', complexity: 'O(n)', desc: 'Linear scan to check membership or find first index.' },
      { method: 'size() / isEmpty() / clear()', complexity: 'O(1) / O(n)', desc: 'Returns count, checks empty, or nulls out elements.' },
      { method: 'subList(int from, int to)', complexity: 'O(1) view', desc: 'Returns a live view [from, to) backed by the original list.' },
    ],
    code: `List<Integer> list = new ArrayList<>();
list.add(10);                    // [10]
list.add(0, 5);                  // [5, 10]
int first = list.get(0);         // 5
list.set(1, 20);                 // [5, 20]
boolean has = list.contains(20); // true
int idx = list.indexOf(20);      // 1
list.remove(list.size() - 1);    // O(1) pop from end -> [5]
list.remove(Integer.valueOf(5)); // Remove by value (not index!) -> []
List<Integer> sub = new ArrayList<>(Arrays.asList(1, 2, 3, 4)).subList(1, 3); // [2, 3]`,
    tip: 'Calling `list.remove(5)` removes INDEX 5, whereas `list.remove(Integer.valueOf(5))` removes VALUE 5!',
  },
  {
    id: 'java-linkedlist',
    category: 'lists',
    name: 'LinkedList<E> (Doubly Linked List)',
    pkg: 'java.util.LinkedList',
    complexity: 'O(1) ends | O(n) random index get()',
    desc: 'Implements both `List` and `Deque`. Useful when you need `null` elements in a Queue (unlike `ArrayDeque`) or O(1) head/tail operations.',
    methods: [
      { method: 'addFirst(E) / addLast(E)', complexity: 'O(1)', desc: 'Inserts at head or tail.' },
      { method: 'getFirst() / getLast()', complexity: 'O(1)', desc: 'Reads head/tail (throws if empty).' },
      { method: 'removeFirst() / removeLast()', complexity: 'O(1)', desc: 'Removes & returns head/tail.' },
      { method: 'offer(E) / poll() / peek()', complexity: 'O(1)', desc: 'Safe Queue methods (return null/false instead of throwing).' },
    ],
    code: `LinkedList<Integer> ll = new LinkedList<>();
ll.addFirst(10);           // [10]
ll.addLast(20);            // [10, 20]
int head = ll.getFirst();  // 10
int tail = ll.getLast();   // 20
ll.offer(30);              // [10, 20, 30]
int polled = ll.poll();    // 10 -> [20, 30]
ll.removeLast();           // 30 -> [20]`,
    tip: 'For Stack, Queue, or Deque without `null`s, prefer `ArrayDeque`—it is faster and uses less memory than `LinkedList`.',
  },
  {
    id: 'java-arrays-stringbuilder',
    category: 'lists',
    name: 'Arrays & StringBuilder (Primitive Arrays & Mutable Strings)',
    pkg: 'java.util.Arrays / java.lang.StringBuilder',
    complexity: 'O(n log n) sort | O(1) amort. append',
    desc: 'Essential utilities for primitive `int[]` arrays (avoids boxing overhead) and O(n) string construction.',
    methods: [
      { method: 'Arrays.sort(arr) / binarySearch(arr, k)', complexity: 'O(n log n) / O(log n)', desc: 'Sorts primitives (Dual-Pivot QuickSort) or binary searches.' },
      { method: 'Arrays.fill(arr, val) / copyOfRange(a, l, r)', complexity: 'O(n)', desc: 'Fills DP arrays with -1/INF or slices [l, r).' },
      { method: 'sb.append(x) / sb.deleteCharAt(i)', complexity: 'O(1)* / O(n)', desc: 'Appends in O(1) amortized; deletes char at index.' },
      { method: 'sb.reverse() / sb.setCharAt(i, c) / sb.toString()', complexity: 'O(n) / O(1)', desc: 'Reverses in-place, mutates char, or converts to String.' },
    ],
    code: `int[] dp = new int[5];
Arrays.fill(dp, -1);                        // [-1, -1, -1, -1, -1]
int[] nums = {4, 1, 3, 2};
Arrays.sort(nums);                          // [1, 2, 3, 4]
int pos = Arrays.binarySearch(nums, 3);     // 2
int[] slice = Arrays.copyOfRange(nums, 1, 3); // [2, 3]

StringBuilder sb = new StringBuilder();
sb.append("abc").append(123);               // "abc123"
sb.setCharAt(0, 'X');                       // "Xbc123"
sb.deleteCharAt(sb.length() - 1);           // O(1) pop last -> "Xbc12"
sb.reverse();                               // "21cbX"
String res = sb.toString();`,
    tip: 'Never concatenate `String s += ch` inside a loop (O(n²))—always use `StringBuilder`!',
  },

  /* STACK, DEQUE & HEAP */
  {
    id: 'java-arraydeque',
    category: 'queues',
    name: 'ArrayDeque<E> (Recommended Stack, Queue & Deque)',
    pkg: 'java.util.ArrayDeque',
    complexity: 'O(1) amortized push/pop/offer/poll at both ends',
    desc: 'Resizable circular array. Faster than legacy `Stack` (which is synchronized) and `LinkedList` (pointer overhead).',
    methods: [
      { method: 'push(E) / pop() / peek()', complexity: 'O(1)', desc: 'LIFO Stack operations (operates at head/front).' },
      { method: 'offer(E) / poll() / peek()', complexity: 'O(1)', desc: 'FIFO Queue operations (offer at tail, poll from head).' },
      { method: 'offerFirst(E) / offerLast(E)', complexity: 'O(1)', desc: 'Inserts at front or back of Deque.' },
      { method: 'pollFirst() / pollLast()', complexity: 'O(1)', desc: 'Removes & returns front or back (null if empty).' },
      { method: 'peekFirst() / peekLast()', complexity: 'O(1)', desc: 'Reads front or back without removing.' },
    ],
    code: `// 1. As a Stack (LIFO)
Deque<Integer> stack = new ArrayDeque<>();
stack.push(10); stack.push(20);
int top = stack.peek();   // 20
int popped = stack.pop(); // 20

// 2. As a Queue (FIFO)
Queue<Integer> q = new ArrayDeque<>();
q.offer(1); q.offer(2);
int front = q.poll();     // 1

// 3. As a Deque (Sliding Window Max)
Deque<Integer> dq = new ArrayDeque<>();
dq.offerFirst(5); dq.offerLast(10);
dq.pollLast();            // 10`,
    tip: '`ArrayDeque` does NOT allow `null` elements—use `LinkedList` only if your queue must store `null`.',
  },
  {
    id: 'java-priorityqueue',
    category: 'queues',
    name: 'PriorityQueue<E> (Binary Heap)',
    pkg: 'java.util.PriorityQueue',
    complexity: 'O(log n) offer/poll | O(1) peek | O(n) remove(obj)',
    desc: 'Min-Heap by default! Used for Dijkstra, Prim’s MST, Top-K Elements, and Merging K Sorted Lists.',
    methods: [
      { method: 'offer(E e) / add(E e)', complexity: 'O(log n)', desc: 'Inserts element and sifts up.' },
      { method: 'poll()', complexity: 'O(log n)', desc: 'Removes and returns smallest (or largest in Max-Heap) element.' },
      { method: 'peek()', complexity: 'O(1)', desc: 'Reads top element without removing (null if empty).' },
      { method: 'remove(Object o)', complexity: 'O(n)', desc: 'Finds & removes specific element (linear scan + heapify).' },
      { method: 'size() / isEmpty() / clear()', complexity: 'O(1) / O(n)', desc: 'Heap size, empty check, or clear.' },
    ],
    code: `// 1. Min-Heap (Default)
PriorityQueue<Integer> minH = new PriorityQueue<>();
minH.offer(30); minH.offer(10); minH.offer(20);
int smallest = minH.poll(); // 10

// 2. Max-Heap
PriorityQueue<Integer> maxH = new PriorityQueue<>(Collections.reverseOrder());
maxH.offer(10); maxH.offer(30);
int largest = maxH.poll();  // 30

// 3. Custom Comparator for int[] pairs {dist, node}
PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
pq.offer(new int[]{5, 1}); pq.offer(new int[]{2, 3});
int[] best = pq.poll();     // {2, 3}`,
    tip: 'Use `Integer.compare(a, b)` instead of `a - b` in comparators to avoid integer overflow on extreme values!',
  },

  /* SETS */
  {
    id: 'java-hashset',
    category: 'sets',
    name: 'HashSet<E> (Unordered Unique Set)',
    pkg: 'java.util.HashSet',
    complexity: 'O(1) avg add, remove, contains',
    desc: 'Hash-table backed Set storing unique elements with no ordering guarantee.',
    methods: [
      { method: 'add(E e)', complexity: 'O(1) avg', desc: 'Adds e; returns false if already present.' },
      { method: 'remove(Object o) / contains(o)', complexity: 'O(1) avg', desc: 'Deletes or checks membership.' },
      { method: 'addAll(c) / retainAll(c) / removeAll(c)', complexity: 'O(n)', desc: 'Set Union, Intersection, and Difference.' },
    ],
    code: `Set<Integer> set = new HashSet<>();
set.add(10); set.add(20); set.add(10); // {10, 20}
boolean has10 = set.contains(10);      // true
set.remove(20);                        // {10}

// Set Intersection:
Set<Integer> other = new HashSet<>(Arrays.asList(10, 30));
set.retainAll(other);                  // {10}`,
    tip: 'To store custom objects (e.g., `Pair`) in a `HashSet`, you MUST override both `equals()` and `hashCode()` (or use a Java `record`).',
  },
  {
    id: 'java-linkedhashset',
    category: 'sets',
    name: 'LinkedHashSet<E> (Insertion-Ordered Set)',
    pkg: 'java.util.LinkedHashSet',
    complexity: 'O(1) avg add, remove, contains',
    desc: 'Maintains a doubly-linked list across all entries so iteration order matches exact insertion order.',
    methods: [
      { method: 'add(E) / remove(E) / contains(E)', complexity: 'O(1) avg', desc: 'Same as HashSet while preserving insertion order.' },
      { method: 'iterator()', complexity: 'O(1) per step', desc: 'Iterates in insertion order.' },
    ],
    code: `Set<String> lhs = new LinkedHashSet<>();
lhs.add("banana"); lhs.add("apple"); lhs.add("banana");
// Iterates in exact order: ["banana", "apple"]`,
    tip: 'Great for deduplicating a list while preserving the original relative order of elements!',
  },
  {
    id: 'java-treeset',
    category: 'sets',
    name: 'TreeSet<E> (Red-Black Tree Sorted Set)',
    pkg: 'java.util.TreeSet',
    complexity: 'O(log n) add, remove, contains, bounds',
    desc: 'Keeps elements sorted in a Red-Black Tree and provides NavigableSet binary-search methods (`floor`, `ceiling`, `lower`, `higher`).',
    methods: [
      { method: 'first() / last()', complexity: 'O(log n)', desc: 'Returns smallest / largest element.' },
      { method: 'pollFirst() / pollLast()', complexity: 'O(log n)', desc: 'Removes & returns smallest / largest element.' },
      { method: 'lower(E) / floor(E)', complexity: 'O(log n)', desc: 'Greatest element strictly < E, or <= E (null if none).' },
      { method: 'higher(E) / ceiling(E)', complexity: 'O(log n)', desc: 'Smallest element strictly > E, or >= E (null if none).' },
      { method: 'subSet(from, to)', complexity: 'O(log n)', desc: 'Sorted view of elements in [from, to).' },
    ],
    code: `TreeSet<Integer> ts = new TreeSet<>(Arrays.asList(10, 20, 30, 40));
int min = ts.first();           // 10
int max = ts.last();            // 40
Integer lo = ts.lower(25);      // 20 (strictly < 25)
Integer fl = ts.floor(20);      // 20 (<= 20)
Integer ce = ts.ceiling(25);    // 30 (>= 25)
Integer hi = ts.higher(20);     // 30 (strictly > 20)
ts.pollFirst();                 // removes & returns 10`,
    tip: 'Use `TreeSet` when you need a dynamic sorted set with `lower`/`ceiling` queries (like C++ `std::set::lower_bound`).',
  },

  /* MAPS */
  {
    id: 'java-hashmap',
    category: 'maps',
    name: 'HashMap<K, V> (Hash Table Map)',
    pkg: 'java.util.HashMap',
    complexity: 'O(1) avg get, put, remove, containsKey',
    desc: 'Most used Map for frequency counting, Two-Sum, Prefix Sum hashing, and Graph Adjacency Lists.',
    methods: [
      { method: 'put(K, V) / get(K) / remove(K)', complexity: 'O(1) avg', desc: 'Inserts, fetches (null if absent), or deletes key.' },
      { method: 'getOrDefault(K, defVal)', complexity: 'O(1) avg', desc: 'Returns mapped value or defVal if key missing.' },
      { method: 'putIfAbsent(K, V)', complexity: 'O(1) avg', desc: 'Inserts only if key is not already present.' },
      { method: 'computeIfAbsent(K, fn)', complexity: 'O(1) avg', desc: 'Lazily creates list/set on missing key (ideal for graphs/tries).' },
      { method: 'merge(K, val, remappingFn)', complexity: 'O(1) avg', desc: 'Cleanly increments or combines values.' },
      { method: 'keySet() / values() / entrySet()', complexity: 'O(1) view', desc: 'Iterate keys, values, or Map.Entry<K,V> pairs.' },
    ],
    code: `Map<Integer, Integer> freq = new HashMap<>();
for (int x : new int[]{1, 2, 1, 3}) {
    freq.put(x, freq.getOrDefault(x, 0) + 1);
    // Or: freq.merge(x, 1, Integer::sum);
}

// Build Graph Adjacency List cleanly with computeIfAbsent:
Map<Integer, List<Integer>> adj = new HashMap<>();
adj.computeIfAbsent(0, k -> new ArrayList<>()).add(1);

for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
    int key = e.getKey(), val = e.getValue();
}`,
    tip: '`containsKey(k)` is O(1), whereas `containsValue(v)` is **O(n)**!',
  },
  {
    id: 'java-linkedhashmap',
    category: 'maps',
    name: 'LinkedHashMap<K, V> (Ordered Map & 5-Line LRU Cache)',
    pkg: 'java.util.LinkedHashMap',
    complexity: 'O(1) avg get & put',
    desc: 'HashMap + Doubly Linked List. Supports `accessOrder = true` and `removeEldestEntry()` for an instant O(1) LRU Cache.',
    methods: [
      { method: 'new LinkedHashMap<>(cap, 0.75f, true)', complexity: 'O(1)', desc: 'Enables access-order (moves touched keys to tail).' },
      { method: 'removeEldestEntry(Map.Entry)', complexity: 'O(1)', desc: 'Override to auto-evict oldest entry when size > capacity.' },
    ],
    code: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;
    LRUCache(int cap) { super(cap, 0.75f, true); this.cap = cap; }
    public int getVal(int k) { return super.getOrDefault(k, -1); }
    @Override protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
        return size() > cap;
    }
}`,
    tip: 'Still know how to build LRU Cache from scratch using a custom `Node` DLL + `HashMap` in case an interviewer asks without `LinkedHashMap`!',
  },
  {
    id: 'java-treemap',
    category: 'maps',
    name: 'TreeMap<K, V> (Sorted Red-Black Tree Map)',
    pkg: 'java.util.TreeMap',
    complexity: 'O(log n) put, get, remove & key bounds',
    desc: 'Sorted Map by keys. Ideal for Interval problems (MyCalendar), Sweep-Line, and Floor/Ceiling key lookups.',
    methods: [
      { method: 'firstKey() / lastKey()', complexity: 'O(log n)', desc: 'Smallest / largest key.' },
      { method: 'lowerKey(K) / floorKey(K)', complexity: 'O(log n)', desc: 'Greatest key < K, or <= K.' },
      { method: 'higherKey(K) / ceilingKey(K)', complexity: 'O(log n)', desc: 'Smallest key > K, or >= K.' },
      { method: 'firstEntry() / pollFirstEntry()', complexity: 'O(log n)', desc: 'Reads or pops smallest Map.Entry.' },
      { method: 'subMap(k1, k2)', complexity: 'O(log n)', desc: 'Sorted view for keys in [k1, k2).' },
    ],
    code: `TreeMap<Integer, String> tm = new TreeMap<>();
tm.put(10, "A"); tm.put(20, "B"); tm.put(30, "C");
Integer flKey = tm.floorKey(25);    // 20
Integer ceKey = tm.ceilingKey(25);  // 30
Map.Entry<Integer, String> first = tm.firstEntry(); // 10="A"`,
    tip: 'In Sweep-Line / Meeting Rooms, `TreeMap<Integer, Integer>` acts as a sparse Difference Array for arbitrary coordinate ranges up to 10⁹!',
  },

  /* UTILITIES, ITERATORS & BITSET */
  {
    id: 'java-collections-util',
    category: 'utilities',
    name: 'Collections Utility & Custom Comparators',
    pkg: 'java.util.Collections / java.util.Comparator',
    complexity: 'O(n log n) sort | O(n) reverse/min/max',
    desc: 'Static algorithms for Lists and safe Comparator builders.',
    methods: [
      { method: 'Collections.sort(list) / reverse(list)', complexity: 'O(n log n) / O(n)', desc: 'TimSort (stable) or in-place reversal.' },
      { method: 'Collections.binarySearch(list, key)', complexity: 'O(log n)', desc: 'Binary search on sorted List.' },
      { method: 'Collections.min(c) / max(c) / frequency(c, o)', complexity: 'O(n)', desc: 'Finds min, max, or count of o.' },
      { method: 'Collections.swap(list, i, j)', complexity: 'O(1)', desc: 'Swaps two indices in a List.' },
    ],
    code: `List<Integer> nums = new ArrayList<>(Arrays.asList(3, 1, 4, 1, 5));
Collections.sort(nums);                               // [1, 1, 3, 4, 5]
Collections.sort(nums, Collections.reverseOrder());   // [5, 4, 3, 1, 1]
Collections.reverse(nums);                            // [1, 1, 3, 4, 5]
int cnt = Collections.frequency(nums, 1);             // 2
int mx = Collections.max(nums);                       // 5

// Sort 2D intervals by start ascending, then end descending:
int[][] intervals = {{1, 4}, {1, 2}, {3, 5}};
Arrays.sort(intervals, (a, b) ->
    a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));`,
    tip: '`Collections.sort()` uses TimSort (guaranteed O(n log n) worst-case & stable).',
  },
  {
    id: 'java-iterators',
    category: 'utilities',
    name: 'Iterator<E> & ListIterator<E>',
    pkg: 'java.util.Iterator / java.util.ListIterator',
    complexity: 'O(1) per step',
    desc: 'Safe traversal and in-flight element removal without triggering `ConcurrentModificationException`.',
    methods: [
      { method: 'hasNext() / next()', complexity: 'O(1)', desc: 'Checks and advances to next element.' },
      { method: 'remove()', complexity: 'O(1) LinkedList / O(n) ArrayList', desc: 'Safely removes the last element returned by next().' },
      { method: 'hasPrevious() / previous() (ListIterator)', complexity: 'O(1)', desc: 'Bidirectional traversal on Lists.' },
    ],
    code: `List<Integer> list = new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5));
Iterator<Integer> it = list.iterator();
while (it.hasNext()) {
    if (it.next() % 2 == 0) it.remove(); // Safe! No ConcurrentModificationException
}
// Or Java 8+ one-liner:
list.removeIf(x -> x % 2 == 0);`,
    tip: 'Never call `list.remove(...)` inside a `for (int x : list)` loop—use `it.remove()` or `list.removeIf(...)`!',
  },
  {
    id: 'java-bitset',
    category: 'utilities',
    name: 'BitSet (Dynamic Bit Array)',
    pkg: 'java.util.BitSet',
    complexity: 'O(N / 64) bitwise operations',
    desc: 'Space-efficient bit vector supporting fast set/clear/flip/cardinality and set-algebra (`and`, `or`, `xor`).',
    methods: [
      { method: 'set(i) / clear(i) / flip(i) / get(i)', complexity: 'O(1)', desc: 'Sets, clears, toggles, or reads bit at index i.' },
      { method: 'cardinality()', complexity: 'O(N / 64)', desc: 'Counts total set bits (popcount).' },
      { method: 'and(bs) / or(bs) / xor(bs)', complexity: 'O(N / 64)', desc: 'In-place bitwise operations.' },
      { method: 'nextSetBit(fromIndex)', complexity: 'O(1) amort.', desc: 'Finds next index >= fromIndex that is 1 (-1 if none).' },
    ],
    code: `BitSet bs = new BitSet(100);
bs.set(3); bs.set(7);
bs.flip(3);                    // bit 3 is now false
int ones = bs.cardinality();   // 1
int nxt = bs.nextSetBit(0);    // 7`,
    tip: 'Ideal for Sieve of Eratosthenes or fast bitset DP when N > 64.',
  },
];
