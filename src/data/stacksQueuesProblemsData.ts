import type { SQVisualKind } from './stacksQueuesData';

export interface SQProblemItem {
  id: string;
  number: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  pattern: string;
  timeComplexity: string;
  spaceComplexity: string;
  visualKind: SQVisualKind;
  problemStatement: string;
  intuition: string;
  dryRun: {
    input: string;
    steps: string[];
    output: string;
  };
  implementations: {
    cpp: string;
    java: string;
    python: string;
    javascript: string;
  };
  keyTakeaway: string;
}

export const FAMOUS_SQ_PROBLEMS: SQProblemItem[] = [
  {
    id: 'prob-valid-parentheses',
    number: 'P01',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    pattern: 'Matching Stack',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    visualKind: 'stack-lifo',
    problemStatement: 'Given a string `s` containing `(`, `)`, `{`, `}`, `[`, `]`, determine if the brackets are properly nested and closed in the exact reverse order they were opened.',
    intuition: 'Every closing bracket must match the MOST RECENT unclosed opening bracket—that is literally LIFO! Push opening brackets onto a stack; on a closing bracket, check if the stack is non-empty and its top is the matching opener.',
    dryRun: {
      input: 's = "{[()]}"',
      steps: [
        "See '{', '[', '(' → push each: st = ['{', '[', '(']",
        "See ')' → matches '(' on top → pop '('",
        "See ']' → matches '[' on top → pop '['",
        "See '}' → matches '{' on top → pop '{'",
        'End of string & stack is empty → true!',
      ],
      output: 'true',
    },
    implementations: {
      cpp: `bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else {
            if (st.empty()) return false;
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == '}' && t != '{') || (c == ']' && t != '['))
                return false;
        }
    }
    return st.empty();
}`,
      java: `boolean isValid(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') st.push(')');
        else if (c == '{') st.push('}');
        else if (c == '[') st.push(']');
        else if (st.isEmpty() || st.pop() != c) return false;
    }
    return st.isEmpty();
}`,
      python: `def is_valid(s: str) -> bool:
    pair = {')': '(', '}': '{', ']': '['}
    st = []
    for c in s:
        if c in pair:
            if not st or st.pop() != pair[c]:
                return False
        else:
            st.append(c)
    return not st`,
      javascript: `function isValid(s) {
  const pair = { ')': '(', '}': '{', ']': '[' }, st = [];
  for (const c of s) {
    if (pair[c]) {
      if (!st.length || st.pop() !== pair[c]) return false;
    } else st.push(c);
  }
  return st.length === 0;
}`,
    },
    keyTakeaway: 'Always return `st.empty()` at the end—if unclosed opening brackets remain, return `false`.',
  },
  {
    id: 'prob-min-stack',
    number: 'P02',
    title: 'Min Stack (O(1) getMin)',
    difficulty: 'Medium',
    pattern: 'Auxiliary State Stack',
    timeComplexity: 'O(1) all operations',
    spaceComplexity: 'O(N)',
    visualKind: 'min-stack',
    problemStatement: 'Design a stack supporting `push`, `pop`, `top`, and `getMin()` (retrieving the minimum element) ALL in O(1) time.',
    intuition: 'Store `{val, currentMin}` pairs in the stack (or use a second `minStack` that mirrors the running minimum at each height). When a node is popped, the previous running minimum is automatically restored on the new top!',
    dryRun: {
      input: 'push(-2), push(0), push(-3), getMin(), pop(), getMin()',
      steps: [
        'push(-2): st = [(-2, min=-2)]',
        'push(0):  st = [(-2,-2), (0, min=-2)]',
        'push(-3): st = [(-2,-2), (0,-2), (-3, min=-3)]',
        'getMin() → -3; pop() removes (-3,-3); getMin() → -2!',
      ],
      output: '-3, then -2',
    },
    implementations: {
      cpp: `class MinStack {
    stack<pair<int, int>> st; // {value, minSoFar}
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);
        st.push({val, mn});
    }
    void pop() { st.pop(); }
    int top() const { return st.top().first; }
    int getMin() const { return st.top().second; }
};`,
      java: `class MinStack {
    Deque<int[]> st = new ArrayDeque<>();
    public void push(int val) {
        int mn = st.isEmpty() ? val : Math.min(val, st.peek()[1]);
        st.push(new int[]{val, mn});
    }
    public void pop() { st.pop(); }
    public int top() { return st.peek()[0]; }
    public int getMin() { return st.peek()[1]; }
}`,
      python: `class MinStack:
    def __init__(self):
        self.st = []

    def push(self, val: int) -> None:
        mn = val if not self.st else min(val, self.st[-1][1])
        self.st.append((val, mn))

    def pop(self) -> None: self.st.pop()
    def top(self) -> int: return self.st[-1][0]
    def getMin(self) -> int: return self.st[-1][1]`,
      javascript: `class MinStack {
  constructor() { this.st = []; }
  push(val) {
    const mn = this.st.length ? Math.min(val, this.st[this.st.length - 1][1]) : val;
    this.st.push([val, mn]);
  }
  pop() { this.st.pop(); }
  top() { return this.st[this.st.length - 1][0]; }
  getMin() { return this.st[this.st.length - 1][1]; }
}`,
    },
    keyTakeaway: 'Storing `{val, minSoFar}` per frame avoids overflow issues that occur with the `2*val - min` encoding trick.',
  },
  {
    id: 'prob-daily-temperatures',
    number: 'P03',
    title: 'Daily Temperatures & Stock Span',
    difficulty: 'Medium',
    pattern: 'Monotonic Stack',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    visualKind: 'monotonic-stack',
    problemStatement: 'Given daily `temperatures`, return an array `answer` where `answer[i]` is the number of days you must wait after day `i` to get a warmer temperature (0 if none).',
    intuition: 'Maintain a monotonic decreasing stack of day indices. When day `i` is warmer than `st.top()`, pop `prev = st.top()` and record `ans[prev] = i - prev`.',
    dryRun: {
      input: 'T = [73, 74, 75, 71, 69, 72, 76, 73]',
      steps: [
        'i=0(73): st=[0]; i=1(74): 74>73 → ans[0]=1-0=1, st=[1]',
        'i=2(75): 75>74 → ans[1]=2-1=1, st=[2]',
        'i=3(71), i=4(69): st=[2,3,4]',
        'i=5(72): pops 4 (ans[4]=1) and 3 (ans[3]=2) → st=[2,5]',
        'i=6(76): pops 5 (ans[5]=1) and 2 (ans[2]=4) → st=[6]',
      ],
      output: '[1, 1, 4, 2, 1, 1, 0, 0]',
    },
    implementations: {
      cpp: `vector<int> dailyTemperatures(const vector<int>& temps) {
    int n = (int)temps.size();
    vector<int> ans(n, 0);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && temps[st.top()] < temps[i]) {
            int prev = st.top(); st.pop();
            ans[prev] = i - prev;
        }
        st.push(i);
    }
    return ans;
}`,
      java: `int[] dailyTemperatures(int[] temps) {
    int n = temps.length;
    int[] ans = new int[n];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        while (!st.isEmpty() && temps[st.peek()] < temps[i]) {
            int prev = st.pop();
            ans[prev] = i - prev;
        }
        st.push(i);
    }
    return ans;
}`,
      python: `def daily_temperatures(temps: list[int]) -> list[int]:
    ans, st = [0] * len(temps), []
    for i, t in enumerate(temps):
        while st and temps[st[-1]] < t:
            prev = st.pop()
            ans[prev] = i - prev
        st.append(i)
    return ans`,
      javascript: `function dailyTemperatures(temps) {
  const ans = new Array(temps.length).fill(0), st = [];
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[st[st.length - 1]] < temps[i]) {
      const prev = st.pop();
      ans[prev] = i - prev;
    }
    st.push(i);
  }
  return ans;
}`,
    },
    keyTakeaway: 'Stock Span is the exact symmetric problem looking LEFT for the Previous Greater Element (`i - prevGreaterIdx`).',
  },
  {
    id: 'prob-largest-histogram',
    number: 'P04',
    title: 'Largest Rectangle in Histogram',
    difficulty: 'Hard',
    pattern: 'Monotonic Increasing Stack',
    timeComplexity: 'O(N) single pass',
    spaceComplexity: 'O(N)',
    visualKind: 'histogram',
    problemStatement: 'Given bar heights `heights[]` (width 1 each), find the area of the largest rectangle inside the histogram.',
    intuition: 'For each bar `h`, the widest rectangle of height `h` extends left until the Previous Smaller bar (`L`) and right until the Next Smaller bar (`R`), giving width `R - L - 1`. A Monotonic Increasing Stack finds BOTH `L` and `R` in a single O(N) pass: when bar `i` is shorter than `st.top()`, `i` is the Right Smaller (`R`) for `st.top()`, and the new `st.top()` beneath it is its Left Smaller (`L`)!',
    dryRun: {
      input: 'heights = [2, 1, 5, 6, 2, 3]',
      steps: [
        'i=0(2): st=[0]; i=1(1): 1<2 → pop 0 (h=2, L=-1, R=1, area=2×1=2) → st=[1]',
        'i=2(5), i=3(6): st=[1, 2, 3]',
        'i=4(2): pop 3 (h=6, w=4-2-1=1 → area=6); pop 2 (h=5, w=4-1-1=2 → area=10!) → st=[1, 4]',
        'i=5(3): st=[1,4,5]; sentinel i=6(0) flushes remaining bars.',
      ],
      output: 'Max Area = 10 (bars 5 and 6)',
    },
    implementations: {
      cpp: `int largestRectangleArea(const vector<int>& heights) {
    int n = (int)heights.size(), maxArea = 0;
    stack<int> st;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : heights[i];
        while (!st.empty() && heights[st.top()] >= curH) {
            int h = heights[st.top()]; st.pop();
            int width = st.empty() ? i : (i - st.top() - 1);
            maxArea = max(maxArea, h * width);
        }
        st.push(i);
    }
    return maxArea;
}`,
      java: `int largestRectangleArea(int[] heights) {
    int n = heights.length, maxArea = 0;
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : heights[i];
        while (!st.isEmpty() && heights[st.peek()] >= curH) {
            int h = heights[st.pop()];
            int w = st.isEmpty() ? i : (i - st.peek() - 1);
            maxArea = Math.max(maxArea, h * w);
        }
        st.push(i);
    }
    return maxArea;
}`,
      python: `def largest_rectangle_area(heights: list[int]) -> int:
    st, max_area = [], 0
    for i, cur_h in enumerate(heights + [0]):
        while st and heights[st[-1]] >= cur_h:
            h = heights[st.pop()]
            w = i if not st else i - st[-1] - 1
            max_area = max(max_area, h * w)
        st.append(i)
    return max_area`,
      javascript: `function largestRectangleArea(heights) {
  const st = [];
  let maxArea = 0;
  for (let i = 0; i <= heights.length; i++) {
    const curH = i === heights.length ? 0 : heights[i];
    while (st.length && heights[st[st.length - 1]] >= curH) {
      const h = heights[st.pop()];
      const w = st.length ? i - st[st.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, h * w);
    }
    st.push(i);
  }
  return maxArea;
}`,
    },
    keyTakeaway: 'Adding a sentinel `0` height at `i == n` automatically flushes all remaining bars from the stack.',
  },
  {
    id: 'prob-sliding-window-max',
    number: 'P05',
    title: 'Sliding Window Maximum',
    difficulty: 'Hard',
    pattern: 'Monotonic Decreasing Deque',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(K)',
    visualKind: 'sliding-window-max',
    problemStatement: 'Given array `nums` and window size `k`, return the maximum value in every contiguous window of size `k` as it slides from left to right.',
    intuition: 'Keep a Monotonic Decreasing Deque of indices inside the current window `[i - k + 1, i]`. First, pop front if `dq.front() <= i - k` (expired). Second, pop back while `nums[dq.back()] <= nums[i]` (smaller older elements can NEVER be the max again!). The front of the deque is always the window maximum.',
    dryRun: {
      input: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
      steps: [
        'Window [1,3,-1]: dq=[1(3), 2(-1)] → max=3',
        'Window [3,-1,-3]: dq=[1(3), 2(-1), 3(-3)] → max=3',
        'i=4(5): pop expired 1; pop -3, -1 ≤ 5 → dq=[4(5)] → max=5',
        'i=5(3): dq=[4(5), 5(3)] → max=5; i=6(6) → max=6; i=7(7) → max=7',
      ],
      output: '[3, 3, 5, 5, 6, 7]',
    },
    implementations: {
      cpp: `vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> ans;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}`,
      java: `int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> dq = new ArrayDeque<>();
    int[] ans = new int[nums.length - k + 1];
    for (int i = 0; i < nums.length; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
        dq.offerLast(i);
        if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];
    }
    return ans;
}`,
      python: `from collections import deque
def max_sliding_window(nums: list[int], k: int) -> list[int]:
    dq, ans = deque(), []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            ans.append(nums[dq[0]])
    return ans`,
      javascript: `function maxSlidingWindow(nums, k) {
  const dq = [], ans = [];
  let head = 0;
  for (let i = 0; i < nums.length; i++) {
    if (head < dq.length && dq[head] <= i - k) head++;
    while (head < dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) ans.push(nums[dq[head]]);
  }
  return ans;
}`,
    },
    keyTakeaway: 'This beats a Max-Heap `O(N log K)` solution down to strict `O(N)` time.',
  },
  {
    id: 'prob-asteroid-collision',
    number: 'P06',
    title: 'Asteroid Collision',
    difficulty: 'Medium',
    pattern: 'Simulation Stack',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    visualKind: 'stack-lifo',
    problemStatement: 'Asteroids move right (`> 0`) or left (`< 0`). Equal-sized colliding asteroids both explode; otherwise the smaller explodes. Return surviving asteroids.',
    intuition: 'A collision ONLY happens when `st.top() > 0` (moving right) and `cur < 0` (moving left). Loop while they collide!',
    dryRun: {
      input: 'asteroids = [5, 10, -5]',
      steps: [
        '5 > 0 → push 5; 10 > 0 → push 10. st=[5, 10]',
        '-5 < 0: collides with 10 (|10| > |-5|) → -5 explodes!',
      ],
      output: '[5, 10]',
    },
    implementations: {
      cpp: `vector<int> asteroidCollision(const vector<int>& ast) {
    vector<int> st;
    for (int a : ast) {
        bool alive = true;
        while (alive && a < 0 && !st.empty() && st.back() > 0) {
            if (st.back() < -a) st.pop_back();
            else if (st.back() == -a) { st.pop_back(); alive = false; }
            else alive = false;
        }
        if (alive) st.push_back(a);
    }
    return st;
}`,
      java: `int[] asteroidCollision(int[] ast) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int a : ast) {
        boolean alive = true;
        while (alive && a < 0 && !st.isEmpty() && st.peek() > 0) {
            if (st.peek() < -a) st.pop();
            else if (st.peek() == -a) { st.pop(); alive = false; }
            else alive = false;
        }
        if (alive) st.push(a);
    }
    int[] res = new int[st.size()];
    for (int i = res.length - 1; i >= 0; i--) res[i] = st.pop();
    return res;
}`,
      python: `def asteroid_collision(ast: list[int]) -> list[int]:
    st = []
    for a in ast:
        alive = True
        while alive and a < 0 and st and st[-1] > 0:
            if st[-1] < -a: st.pop()
            elif st[-1] == -a: st.pop(); alive = False
            else: alive = False
        if alive: st.append(a)
    return st`,
      javascript: `function asteroidCollision(ast) {
  const st = [];
  for (const a of ast) {
    let alive = true;
    while (alive && a < 0 && st.length && st[st.length - 1] > 0) {
      const top = st[st.length - 1];
      if (top < -a) st.pop();
      else if (top === -a) { st.pop(); alive = false; }
      else alive = false;
    }
    if (alive) st.push(a);
  }
  return st;
}`,
    },
    keyTakeaway: 'Negative followed by Positive (`[-5, +5]`) NEVER collide because they move apart!',
  },
  {
    id: 'prob-lru-cache',
    number: 'P07',
    title: 'LRU Cache (HashMap + Doubly Linked List Queue)',
    difficulty: 'Medium',
    pattern: 'Queue Eviction + O(1) Lookup',
    timeComplexity: 'O(1) get & put',
    spaceComplexity: 'O(Capacity)',
    visualKind: 'deque',
    problemStatement: 'Design a Least Recently Used (LRU) Cache with `get(key)` and `put(key, value)` in O(1) time, evicting the least recently used key when full.',
    intuition: 'A normal Queue gives O(1) FIFO eviction, but moving a middle node to the front on `get()` requires O(1) arbitrary removal—so we pair a Doubly Linked List (front = Most Recent, back = Least Recent) with a HashMap `key → Node*`.',
    dryRun: {
      input: 'cap=2: put(1,1), put(2,2), get(1), put(3,3)',
      steps: [
        'put(1,1), put(2,2): DLL = [2, 1]',
        'get(1) → moves 1 to front: DLL = [1, 2]',
        'put(3,3) → full! Evict tail (2), insert 3 at front: DLL = [3, 1]',
      ],
      output: 'Key 2 evicted; Cache has {3, 1}',
    },
    implementations: {
      cpp: `class LRUCache {
    int cap;
    list<pair<int, int>> dll;
    unordered_map<int, list<pair<int, int>>::iterator> mp;
public:
    LRUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        if (!mp.count(key)) return -1;
        dll.splice(dll.begin(), dll, mp[key]); // Move to front in O(1)
        return mp[key]->second;
    }
    void put(int key, int val) {
        if (mp.count(key)) {
            mp[key]->second = val;
            dll.splice(dll.begin(), dll, mp[key]);
            return;
        }
        if ((int)dll.size() == cap) {
            mp.erase(dll.back().first);
            dll.pop_back();
        }
        dll.push_front({key, val});
        mp[key] = dll.begin();
    }
};`,
      java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;
    public LRUCache(int capacity) { super(capacity, 0.75f, true); this.cap = capacity; }
    public int get(int key) { return super.getOrDefault(key, -1); }
    @Override protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
        return size() > cap;
    }
}`,
      python: `from collections import OrderedDict
class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.od = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.od: return -1
        self.od.move_to_end(key)
        return self.od[key]

    def put(self, key: int, value: int) -> None:
        if key in self.od: self.od.move_to_end(key)
        self.od[key] = value
        if len(self.od) > self.cap: self.od.popitem(last=False)`,
      javascript: `class LRUCache {
  constructor(cap) { this.cap = cap; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const v = this.map.get(key);
    this.map.delete(key); this.map.set(key, v);
    return v;
  }
  put(key, val) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, val);
    if (this.map.size > this.cap) this.map.delete(this.map.keys().next().value);
  }
}`,
    },
    keyTakeaway: 'C++ `std::list::splice` moves a node to the front in O(1) without reallocating or invalidating iterators.',
  },
  {
    id: 'prob-rotting-oranges',
    number: 'P08',
    title: 'Rotting Oranges (Multi-Source BFS Queue)',
    difficulty: 'Medium',
    pattern: 'Multi-Source Queue',
    timeComplexity: 'O(R × C)',
    spaceComplexity: 'O(R × C)',
    visualKind: 'circular-queue',
    problemStatement: 'In a grid (`0` empty, `1` fresh, `2` rotten), every minute each rotten orange rots its 4-directional fresh neighbors. Return minimum minutes until no fresh orange remains, or `-1`.',
    intuition: 'Push ALL initially rotten oranges into the Queue at minute 0. Run level-by-level BFS: each level equals 1 elapsed minute.',
    dryRun: {
      input: '[[2,1,1],[1,1,0],[0,1,1]]',
      steps: [
        'Minute 0: queue=[(0,0)], fresh=6',
        'Min 1: (0,1), (1,0) rot (fresh=4)',
        'Min 2: (0,2), (1,1) rot (fresh=2)',
        'Min 3: (2,1) rots; Min 4: (2,2) rots (fresh=0)',
      ],
      output: '4 minutes',
    },
    implementations: {
      cpp: `int orangesRotting(vector<vector<int>>& grid) {
    int R = (int)grid.size(), C = (int)grid[0].size(), fresh = 0, mins = 0;
    queue<pair<int, int>> q;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!q.empty() && fresh > 0) {
        int sz = (int)q.size(); mins++;
        while (sz--) {
            auto [r, c] = q.front(); q.pop();
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2; fresh--; q.push({nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}`,
      java: `int orangesRotting(int[][] grid) {
    int R = grid.length, C = grid[0].length, fresh = 0, mins = 0;
    Queue<int[]> q = new ArrayDeque<>();
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) q.offer(new int[]{r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    int[][] dirs = {{-1,0},{1,0},{0,-1},{0,1}};
    while (!q.isEmpty() && fresh > 0) {
        int sz = q.size(); mins++;
        while (sz-- > 0) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2; fresh--; q.offer(new int[]{nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}`,
      python: `from collections import deque
def oranges_rotting(grid: list[list[int]]) -> int:
    R, C, fresh, mins = len(grid), len(grid[0]), 0, 0
    q = deque()
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 2: q.append((r, c))
            elif grid[r][c] == 1: fresh += 1
    while q and fresh > 0:
        mins += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1:
                    grid[nr][nc] = 2; fresh -= 1; q.append((nr, nc))
    return mins if fresh == 0 else -1`,
      javascript: `function orangesRotting(grid) {
  const R = grid.length, C = grid[0].length, q = [];
  let fresh = 0, mins = 0, head = 0;
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === 2) q.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
  while (head < q.length && fresh > 0) {
    const end = q.length; mins++;
    while (head < end) {
      const [r, c] = q[head++];
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}`,
    },
    keyTakeaway: 'Loop condition `while (!q.empty() && fresh > 0)` prevents counting an extra empty minute at the end.',
  },
  {
    id: 'prob-trapping-rain-water',
    number: 'P09',
    title: 'Trapping Rain Water (Monotonic Stack)',
    difficulty: 'Hard',
    pattern: 'Monotonic Decreasing Stack',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    visualKind: 'histogram',
    problemStatement: 'Given elevation map `height[]` of width 1 per bar, compute how much water can be trapped after raining.',
    intuition: 'Maintain a decreasing stack of bar indices. When a taller bar `i` arrives, it forms a right wall! Pop `mid = st.pop()`; the new `st.top()` is the left wall. Water trapped horizontally above `mid` is `(min(height[left], height[i]) - height[mid]) * (i - left - 1)`.',
    dryRun: {
      input: 'height = [0, 1, 0, 2, 1, 0, 1, 3]',
      steps: [
        'i=2(0): st=[1, 2]; i=3(2): pops mid=2 (h=0), left=1 (h=1) → trapped = (min(1,2)-0)*1 = 1',
        'i=6(1): st=[3, 4, 5, 6]; i=7(3): pops 5, 4, 3 accumulating trapped layers horizontally',
      ],
      output: 'Total Trapped Water = 5 (for this prefix)',
    },
    implementations: {
      cpp: `int trap(const vector<int>& h) {
    stack<int> st;
    int water = 0;
    for (int i = 0; i < (int)h.size(); i++) {
        while (!st.empty() && h[st.top()] < h[i]) {
            int mid = st.top(); st.pop();
            if (st.empty()) break;
            int left = st.top();
            int boundedH = min(h[left], h[i]) - h[mid];
            water += boundedH * (i - left - 1);
        }
        st.push(i);
    }
    return water;
}`,
      java: `int trap(int[] h) {
    Deque<Integer> st = new ArrayDeque<>();
    int water = 0;
    for (int i = 0; i < h.length; i++) {
        while (!st.isEmpty() && h[st.peek()] < h[i]) {
            int mid = st.pop();
            if (st.isEmpty()) break;
            int left = st.peek();
            water += (Math.min(h[left], h[i]) - h[mid]) * (i - left - 1);
        }
        st.push(i);
    }
    return water;
}`,
      python: `def trap(h: list[int]) -> int:
    st, water = [], 0
    for i, cur in enumerate(h):
        while st and h[st[-1]] < cur:
            mid = st.pop()
            if not st: break
            left = st[-1]
            water += (min(h[left], cur) - h[mid]) * (i - left - 1)
        st.append(i)
    return water`,
      javascript: `function trap(h) {
  const st = [];
  let water = 0;
  for (let i = 0; i < h.length; i++) {
    while (st.length && h[st[st.length - 1]] < h[i]) {
      const mid = st.pop();
      if (!st.length) break;
      const left = st[st.length - 1];
      water += (Math.min(h[left], h[i]) - h[mid]) * (i - left - 1);
    }
    st.push(i);
  }
  return water;
}`,
    },
    keyTakeaway: 'Stack computes trapped water horizontally in layers; Two-Pointers achieves the same in O(1) space.',
  },
  {
    id: 'prob-basic-calculator-ii',
    number: 'P10',
    title: 'Basic Calculator II (Infix Precedence Stack)',
    difficulty: 'Medium',
    pattern: 'Expression Evaluation Stack',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    visualKind: 'expressions',
    problemStatement: 'Evaluate a string expression containing non-negative integers, `+`, `-`, `*`, `/` (integer division truncating toward zero), and spaces.',
    intuition: 'Track the previous operator `op` (initially `+`). For `+` push `+num`; for `-` push `-num`; for `*` or `/` pop `st.top()`, compute `st.top() * num` (or `/`), and push back! At the end, sum the stack.',
    dryRun: {
      input: 's = "3 + 2 * 2"',
      steps: [
        'num=3, op=+ → push 3: st=[3], op=+',
        'num=2, op=+ → push 2: st=[3, 2], op=*',
        'num=2, op=* → pop 2, push 2*2=4: st=[3, 4]',
        'Sum stack: 3 + 4 = 7',
      ],
      output: '7',
    },
    implementations: {
      cpp: `int calculate(const string& s) {
    stack<int> st;
    long num = 0;
    char op = '+';
    for (int i = 0; i < (int)s.size(); i++) {
        if (isdigit(s[i])) num = num * 10 + (s[i] - '0');
        if ((!isdigit(s[i]) && s[i] != ' ') || i == (int)s.size() - 1) {
            if (op == '+') st.push((int)num);
            else if (op == '-') st.push((int)-num);
            else if (op == '*') { int t = st.top(); st.pop(); st.push(t * (int)num); }
            else if (op == '/') { int t = st.top(); st.pop(); st.push(t / (int)num); }
            op = s[i]; num = 0;
        }
    }
    int ans = 0;
    while (!st.empty()) { ans += st.top(); st.pop(); }
    return ans;
}`,
      java: `int calculate(String s) {
    Deque<Integer> st = new ArrayDeque<>();
    int num = 0; char op = '+';
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (Character.isDigit(c)) num = num * 10 + (c - '0');
        if ((!Character.isDigit(c) && c != ' ') || i == s.length() - 1) {
            if (op == '+') st.push(num);
            else if (op == '-') st.push(-num);
            else if (op == '*') st.push(st.pop() * num);
            else if (op == '/') st.push(st.pop() / num);
            op = c; num = 0;
        }
    }
    int ans = 0;
    for (int v : st) ans += v;
    return ans;
}`,
      python: `def calculate(s: str) -> int:
    st, num, op = [], 0, '+'
    for i, c in enumerate(s):
        if c.isdigit(): num = num * 10 + int(c)
        if (not c.isdigit() and c != ' ') or i == len(s) - 1:
            if op == '+': st.append(num)
            elif op == '-': st.append(-num)
            elif op == '*': st.append(st.pop() * num)
            elif op == '/': st.append(int(st.pop() / num))
            op, num = c, 0
    return sum(st)`,
      javascript: `function calculate(s) {
  const st = [];
  let num = 0, op = '+';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c >= '0' && c <= '9') num = num * 10 + Number(c);
    if ((c !== ' ' && !(c >= '0' && c <= '9')) || i === s.length - 1) {
      if (op === '+') st.push(num);
      else if (op === '-') st.push(-num);
      else if (op === '*') st.push(st.pop() * num);
      else if (op === '/') st.push(Math.trunc(st.pop() / num));
      op = c; num = 0;
    }
  }
  return st.reduce((a, b) => a + b, 0);
}`,
    },
    keyTakeaway: 'Evaluating `*` and `/` immediately while deferring `+` and `-` on the stack handles operator precedence cleanly without Shunting-Yard.',
  },
  {
    id: 'prob-gas-station',
    number: 'P11',
    title: 'Circular Tour / Gas Station',
    difficulty: 'Medium',
    pattern: 'Circular Queue / Deficit Reset',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    visualKind: 'circular-queue',
    problemStatement: 'Given `gas[i]` and `cost[i]` around a circular route, find the starting station index to complete the full loop, or `-1`.',
    intuition: 'If total `gas < total cost`, no tour is possible. Otherwise, a unique start exists: whenever `tank` drops below 0 at station `i`, NONE of `[start..i]` can be the answer, so reset `start = i + 1` and `tank = 0`.',
    dryRun: {
      input: 'gas=[1,2,3,4,5], cost=[3,4,5,1,2]',
      steps: [
        'i=0,1,2: tank < 0 each time → start advances to 3',
        'i=3: +4-1=3; i=4: +5-2=6 ≥ 0; totalGas=15 ≥ totalCost=15',
      ],
      output: 'Start Index = 3',
    },
    implementations: {
      cpp: `int canCompleteCircuit(const vector<int>& gas, const vector<int>& cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < (int)gas.size(); i++) {
        int diff = gas[i] - cost[i];
        total += diff; tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
}`,
      java: `int canCompleteCircuit(int[] gas, int[] cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.length; i++) {
        int diff = gas[i] - cost[i];
        total += diff; tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
}`,
      python: `def can_complete_circuit(gas: list[int], cost: list[int]) -> int:
    total = tank = start = 0
    for i in range(len(gas)):
        diff = gas[i] - cost[i]
        total += diff; tank += diff
        if tank < 0: start, tank = i + 1, 0
    return start if total >= 0 else -1`,
      javascript: `function canCompleteCircuit(gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    total += diff; tank += diff;
    if (tank < 0) { start = i + 1; tank = 0; }
  }
  return total >= 0 ? start : -1;
}`,
    },
    keyTakeaway: 'Eliminates the O(N²) circular queue simulation down to a single O(N) pass.',
  },
  {
    id: 'prob-first-non-repeating',
    number: 'P12',
    title: 'First Non-Repeating Character in a Stream',
    difficulty: 'Medium',
    pattern: 'Queue + Frequency Map',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1) (26 chars)',
    visualKind: 'circular-queue',
    problemStatement: 'Given a stream of lowercase characters `s`, after each character arrives output the first character seen so far with frequency 1 (or `#` if none).',
    intuition: 'Maintain a `freq[26]` array and a FIFO Queue of candidate characters. Push each arriving char, increment its count, and pop from the front of the Queue while `freq[q.front()] > 1`.',
    dryRun: {
      input: 's = "aabc"',
      steps: [
        "'a': q=['a'], freq[a]=1 → 'a'",
        "'a': freq[a]=2 → pop 'a', q=[] → '#'",
        "'b': q=['b'], freq[b]=1 → 'b'",
        "'c': q=['b','c'], front='b' (freq=1) → 'b'",
      ],
      output: '"a#bb"',
    },
    implementations: {
      cpp: `string firstNonRepeating(const string& s) {
    int freq[26] = {0};
    queue<char> q;
    string ans;
    for (char c : s) {
        freq[c - 'a']++;
        q.push(c);
        while (!q.empty() && freq[q.front() - 'a'] > 1) q.pop();
        ans += q.empty() ? '#' : q.front();
    }
    return ans;
}`,
      java: `String firstNonRepeating(String s) {
    int[] freq = new int[26];
    Queue<Character> q = new ArrayDeque<>();
    StringBuilder ans = new StringBuilder();
    for (char c : s.toCharArray()) {
        freq[c - 'a']++;
        q.offer(c);
        while (!q.isEmpty() && freq[q.peek() - 'a'] > 1) q.poll();
        ans.append(q.isEmpty() ? '#' : q.peek());
    }
    return ans.toString();
}`,
      python: `from collections import deque
def first_non_repeating(s: str) -> str:
    freq, q, ans = {}, deque(), []
    for c in s:
        freq[c] = freq.get(c, 0) + 1
        q.append(c)
        while q and freq[q[0]] > 1:
            q.popleft()
        ans.append(q[0] if q else '#')
    return ''.join(ans)`,
      javascript: `function firstNonRepeating(s) {
  const freq = {}, q = [];
  let head = 0, ans = '';
  for (const c of s) {
    freq[c] = (freq[c] || 0) + 1;
    q.push(c);
    while (head < q.length && freq[q[head]] > 1) head++;
    ans += head < q.length ? q[head] : '#';
  }
  return ans;
}`,
    },
    keyTakeaway: 'Each character enters and leaves the Queue at most once → O(N) total time.',
  },
];
