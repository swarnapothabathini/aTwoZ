export type SQCategory = 'core' | 'implementations' | 'monotonic' | 'problems';

export type SQVisualKind =
  | 'stack-lifo'
  | 'circular-queue'
  | 'deque'
  | 'queue-via-stacks'
  | 'expressions'
  | 'monotonic-stack'
  | 'histogram'
  | 'sliding-window-max'
  | 'min-stack';

export interface SQConceptItem {
  id: string;
  category: Exclude<SQCategory, 'problems'>;
  title: string;
  subtitle: string;
  badge: string;
  timeComplexity: string;
  spaceComplexity: string;
  visualKind: SQVisualKind;
  detailedExplanation: string;
  realWorldAnalogy: string;
  keyOperations: Array<{ op: string; desc: string; complexity: string }>;
  useCases: string[];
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
  pitfalls: string[];
}

export const SQ_CATEGORIES: Array<{ id: 'all' | SQCategory; label: string }> = [
  { id: 'all', label: 'All Topics & Problems' },
  { id: 'core', label: 'Core Stack, Queue & Deque' },
  { id: 'implementations', label: 'Cross-Impl & Expressions' },
  { id: 'monotonic', label: 'Monotonic Stack & Deque' },
  { id: 'problems', label: 'Famous Problems (12)' },
];

export const SQ_CONCEPTS: SQConceptItem[] = [
  {
    id: 'stack-core',
    category: 'core',
    title: '1. Stack Data Structure (LIFO) — Array, Linked List & Call Stack',
    subtitle: 'Last-In First-Out principle, Array vs Linked List implementation & Memory Call Stack',
    badge: 'LIFO Core',
    timeComplexity: 'O(1) push / pop / peek',
    spaceComplexity: 'O(N)',
    visualKind: 'stack-lifo',
    detailedExplanation:
      'A Stack is a linear data structure that follows the LIFO (Last-In, First-Out) principle: the most recently added element is always the first one removed. Think of all insertions (`push`) and deletions (`pop`) happening at a single open end called the `top`. Internally, a Stack can be implemented using a fixed/dynamic Array (contiguous memory, cache-friendly, O(1) amortized push) or a Singly Linked List (insert/delete at `head` in strict O(1) worst-case, no resizing spikes, slightly more memory per node for the `next` pointer).',
    realWorldAnalogy:
      'A stack of cafeteria plates: you place a clean plate on top (`push`) and always pick up the topmost plate (`pop`). You cannot pull a plate from the middle without removing the ones above it first. Your browser’s Back button and Ctrl+Z Undo history work the exact same way.',
    keyOperations: [
      { op: 'push(x)', desc: 'Inserts element x at the top of the stack (checks for Stack Overflow in fixed arrays).', complexity: 'O(1)' },
      { op: 'pop()', desc: 'Removes and returns the topmost element (checks for Stack Underflow if empty).', complexity: 'O(1)' },
      { op: 'top() / peek()', desc: 'Reads the topmost element without removing it.', complexity: 'O(1)' },
      { op: 'isEmpty() / size()', desc: 'Checks if top == -1 (empty) or returns top + 1.', complexity: 'O(1)' },
    ],
    useCases: [
      'Function Call Stack & Recursion (stores return addresses, local variables, and parameters)',
      'Undo / Redo editors, Browser Back/Forward navigation history',
      'Syntax parsing, matching brackets/HTML tags, and Expression Evaluation (Postfix/Infix)',
      'Depth-First Search (DFS) on Trees and Graphs, Backtracking state management',
    ],
    dryRun: {
      input: 'Operations: push(10), push(20), push(30), pop(), peek(), push(40)',
      steps: [
        'push(10): stack = [10] (top = 10)',
        'push(20): stack = [10, 20] (top = 20)',
        'push(30): stack = [10, 20, 30] (top = 30)',
        'pop(): removes 30 → stack = [10, 20]',
        'peek(): returns 20 without removing',
        'push(40): stack = [10, 20, 40] (top = 40)',
      ],
      output: 'Final Stack: [10, 20, 40], Top = 40',
    },
    implementations: {
      cpp: `// Array-based & Linked-List-based Stack in C++17
class ArrayStack {
    vector<int> st;
public:
    void push(int x) { st.push_back(x); }
    void pop() { if (!st.empty()) st.pop_back(); }
    int top() const { return st.empty() ? -1 : st.back(); }
    bool empty() const { return st.empty(); }
    int size() const { return (int)st.size(); }
};`,
      java: `class ArrayStack {
    private final List<Integer> st = new ArrayList<>();
    public void push(int x) { st.add(x); }
    public int pop() { return st.remove(st.size() - 1); }
    public int top() { return st.get(st.size() - 1); }
    public boolean isEmpty() { return st.isEmpty(); }
}`,
      python: `class ArrayStack:
    def __init__(self):
        self._st: list[int] = []

    def push(self, x: int) -> None:
        self._st.append(x)

    def pop(self) -> int:
        if not self._st:
            raise IndexError("Stack Underflow")
        return self._st.pop()

    def top(self) -> int:
        if not self._st:
            raise IndexError("Stack is empty")
        return self._st[-1]`,
      javascript: `class ArrayStack {
  constructor() { this.st = []; }
  push(x) { this.st.push(x); }
  pop() { return this.st.length ? this.st.pop() : null; }
  top() { return this.st.length ? this.st[this.st.length - 1] : null; }
  isEmpty() { return this.st.length === 0; }
}`,
    },
    pitfalls: [
      'Calling `pop()` or `top()` on an empty stack causes undefined behavior in C++ (`std::stack`) or exceptions in Java/Python—always check `!st.empty()` first!',
      'Deep recursion (>10⁵ frames) overflows the OS Call Stack (Stack Overflow error); convert to an explicit heap-allocated `std::stack` when depth can reach N.',
    ],
  },
  {
    id: 'queue-circular',
    category: 'core',
    title: '2. Queue (FIFO) & Circular Queue (Ring Buffer)',
    subtitle: 'First-In First-Out, why naive array queues fail & modulo Ring Buffer math',
    badge: 'FIFO & Ring Buffer',
    timeComplexity: 'O(1) enqueue / dequeue / front',
    spaceComplexity: 'O(N)',
    visualKind: 'circular-queue',
    detailedExplanation:
      'A Queue follows the FIFO (First-In, First-Out) principle: elements enter at the `rear` (`enqueue` / `push`) and leave from the `front` (`dequeue` / `pop`). In a naive linear array, every `dequeue` either shifts all remaining elements left in O(N) time OR advances `front++`, wasting vacated slots at the beginning of the array. A Circular Queue (Ring Buffer) solves this completely by wrapping indices around using modulo arithmetic: `next = (idx + 1) % capacity`.',
    realWorldAnalogy:
      'A single-lane drive-thru or movie ticket counter: the first person to join the line is the first person served. A Circular Queue is like a revolving sushi conveyor belt with fixed slots—once the end of the belt is reached, it wraps seamlessly back to slot 0.',
    keyOperations: [
      { op: 'enqueue(x)', desc: 'If count == capacity, Queue Full; else arr[rear] = x, rear = (rear + 1) % cap, count++.', complexity: 'O(1)' },
      { op: 'dequeue()', desc: 'If count == 0, Queue Empty; else front = (front + 1) % cap, count--.', complexity: 'O(1)' },
      { op: 'front() / rear()', desc: 'Returns arr[front] or arr[(rear - 1 + cap) % cap].', complexity: 'O(1)' },
    ],
    useCases: [
      'Breadth-First Search (BFS) & Level-Order Tree Traversal',
      'OS CPU Task Scheduling (Round-Robin), Printer Spoolers, Keyboard Input Buffers',
      'Message Brokers (Kafka, RabbitMQ), Rate Limiters, Async Producer-Consumer pipelines',
      'Network Packet Buffers & Audio/Video Streaming Ring Buffers',
    ],
    dryRun: {
      input: 'Circular Queue capacity = 3: push(10), push(20), push(30), pop(), push(40)',
      steps: [
        'Init: front=0, rear=0, count=0, arr=[_, _, _]',
        'push(10), push(20), push(30): arr=[10, 20, 30], front=0, rear=0, count=3',
        'pop(): removes 10 → front=(0+1)%3=1, count=2, arr=[_, 20, 30]',
        'push(40): arr[rear=0]=40 → rear=(0+1)%3=1, count=3, arr=[40, 20, 30]',
      ],
      output: 'Front is 20 (at idx 1), Rear is 40 (at idx 0) — zero wasted space!',
    },
    implementations: {
      cpp: `class CircularQueue {
    vector<int> arr;
    int frontIdx = 0, rearIdx = 0, count = 0, cap;
public:
    CircularQueue(int k) : arr(k), cap(k) {}
    bool enQueue(int val) {
        if (count == cap) return false;
        arr[rearIdx] = val;
        rearIdx = (rearIdx + 1) % cap;
        count++;
        return true;
    }
    bool deQueue() {
        if (count == 0) return false;
        frontIdx = (frontIdx + 1) % cap;
        count--;
        return true;
    }
    int Front() const { return count == 0 ? -1 : arr[frontIdx]; }
    int Rear() const { return count == 0 ? -1 : arr[(rearIdx - 1 + cap) % cap]; }
};`,
      java: `class CircularQueue {
    private final int[] arr;
    private int front = 0, rear = 0, count = 0, cap;
    public CircularQueue(int k) { arr = new int[k]; cap = k; }
    public boolean enQueue(int val) {
        if (count == cap) return false;
        arr[rear] = val;
        rear = (rear + 1) % cap;
        count++;
        return true;
    }
    public boolean deQueue() {
        if (count == 0) return false;
        front = (front + 1) % cap;
        count--;
        return true;
    }
    public int Front() { return count == 0 ? -1 : arr[front]; }
}`,
      python: `class CircularQueue:
    def __init__(self, k: int):
        self.arr = [0] * k
        self.front = self.rear = self.count = 0
        self.cap = k

    def enQueue(self, val: int) -> bool:
        if self.count == self.cap:
            return False
        self.arr[self.rear] = val
        self.rear = (self.rear + 1) % self.cap
        self.count += 1
        return True

    def deQueue(self) -> bool:
        if self.count == 0:
            return False
        self.front = (self.front + 1) % self.cap
        self.count -= 1
        return True`,
      javascript: `class CircularQueue {
  constructor(k) {
    this.arr = new Array(k);
    this.front = 0; this.rear = 0; this.count = 0; this.cap = k;
  }
  enQueue(val) {
    if (this.count === this.cap) return false;
    this.arr[this.rear] = val;
    this.rear = (this.rear + 1) % this.cap;
    this.count++;
    return true;
  }
  deQueue() {
    if (this.count === 0) return false;
    this.front = (this.front + 1) % this.cap;
    this.count--;
    return true;
  }
}`,
    },
    pitfalls: [
      'In JavaScript, calling `array.shift()` on a standard array is **O(N)**, NOT O(1)! For large BFS/Queue problems in JS, use a circular buffer or a `head` index pointer.',
      'Without a `count` variable, `front == rear` is ambiguous (both Empty and Full look identical unless you leave 1 empty sentinel slot).',
    ],
  },
  {
    id: 'deque-core',
    category: 'core',
    title: '3. Deque (Double-Ended Queue)',
    subtitle: 'O(1) insertion & deletion at BOTH front and back ends',
    badge: 'Double-Ended',
    timeComplexity: 'O(1) push/pop at both ends',
    spaceComplexity: 'O(N)',
    visualKind: 'deque',
    detailedExplanation:
      'A Deque (Double-Ended Queue, pronounced "deck") generalizes both Stack and Queue by allowing O(1) insertion and deletion at BOTH `front` and `back`. In C++, `std::deque` is implemented as a dynamic array of fixed-size contiguous memory chunks (giving O(1) random access `dq[i]` too!), whereas in Java `ArrayDeque` uses a resizable circular array.',
    realWorldAnalogy:
      'A train car open at both ends, or a VIP + regular queue where urgent items can cut to the front (`push_front`) while normal items join the back (`push_back`).',
    keyOperations: [
      { op: 'push_front(x) / push_back(x)', desc: 'Inserts at the front or back in O(1).', complexity: 'O(1)' },
      { op: 'pop_front() / pop_back()', desc: 'Removes from the front or back in O(1).', complexity: 'O(1)' },
      { op: 'front() / back()', desc: 'Peeks either end in O(1).', complexity: 'O(1)' },
    ],
    useCases: [
      'Sliding Window Maximum / Minimum (Monotonic Deque in O(N))',
      '0-1 BFS Shortest Path (`push_front` for weight 0, `push_back` for weight 1)',
      'Palindrome Checker (pop from both ends simultaneously)',
      'Work-Stealing Thread Schedulers (worker pops from own front, idle thread steals from back)',
    ],
    dryRun: {
      input: 'push_back(10), push_front(5), push_back(20), pop_front(), pop_back()',
      steps: [
        'push_back(10) → [10]',
        'push_front(5) → [5, 10]',
        'push_back(20) → [5, 10, 20]',
        'pop_front() removes 5 → [10, 20]',
        'pop_back() removes 20 → [10]',
      ],
      output: 'Remaining Deque: [10]',
    },
    implementations: {
      cpp: `#include <deque>
deque<int> dq;
dq.push_back(10);   // [10]
dq.push_front(5);   // [5, 10]
dq.push_back(20);   // [5, 10, 20]
int f = dq.front(); // 5
int b = dq.back();  // 20
dq.pop_front();     // [10, 20]
dq.pop_back();      // [10]`,
      java: `Deque<Integer> dq = new ArrayDeque<>();
dq.addLast(10);      // [10]
dq.addFirst(5);      // [5, 10]
dq.addLast(20);      // [5, 10, 20]
int f = dq.peekFirst(); // 5
int b = dq.peekLast();  // 20
dq.pollFirst();      // [10, 20]
dq.pollLast();       // [10]`,
      python: `from collections import deque
dq = deque()
dq.append(10)        # [10]
dq.appendleft(5)     # [5, 10]
dq.append(20)        # [5, 10, 20]
f, b = dq[0], dq[-1] # 5, 20
dq.popleft()         # [10, 20]
dq.pop()             # [10]`,
      javascript: `// Doubly Linked List or Circular Array for true O(1) Deque in JS
class DequeNode {
  constructor(v) { this.v = v; this.prev = null; this.next = null; }
}
// In interviews, use a circular buffer or DLL for O(1) shift/unshift.`,
    },
    pitfalls: [
      'Using `LinkedList` in Java instead of `ArrayDeque`—`ArrayDeque` is significantly faster and uses less memory due to CPU cache locality.',
    ],
  },
  {
    id: 'cross-implementations',
    category: 'implementations',
    title: '4. Queue Using Two Stacks & Stack Using Queues',
    subtitle: 'Amortized O(1) Queue with 2 Stacks + Single-Queue Stack rotation',
    badge: 'Classic Design',
    timeComplexity: 'O(1) amortized (Queue via Stacks) | O(N) push (Stack via Queue)',
    spaceComplexity: 'O(N)',
    visualKind: 'queue-via-stacks',
    detailedExplanation:
      'To build a Queue (FIFO) from two LIFO Stacks (`inStack`, `outStack`): always `push` into `inStack` in O(1). On `pop` or `peek`, if `outStack` is empty, pour ALL elements from `inStack` into `outStack` (reversing their order!). Each element is moved at most once from `inStack` to `outStack`, giving O(1) amortized time! Conversely, to build a Stack from 1 Queue: after pushing `x`, rotate the previous `size - 1` elements to the back of the queue.',
    realWorldAnalogy:
      'Pouring a stack of numbered pancakes onto a second plate reverses their order so the bottom-most (oldest) pancake is now on top!',
    keyOperations: [
      { op: 'Queue.push(x)', desc: 'Push x onto inStack.', complexity: 'O(1)' },
      { op: 'Queue.pop()', desc: 'If outStack empty, transfer all of inStack → outStack; then pop outStack.', complexity: 'O(1) amortized' },
      { op: 'Stack.push(x) (1 Queue)', desc: 'q.push(x), then loop size-1 times: q.push(q.pop()).', complexity: 'O(N)' },
    ],
    useCases: [
      'Functional / Immutable languages where stacks (cons lists) are native primitives',
      'Amortized complexity analysis interviews',
    ],
    dryRun: {
      input: 'Queue via Stacks: push(1), push(2), pop(), push(3), pop()',
      steps: [
        'push(1), push(2): in=[1, 2], out=[]',
        'pop(): out empty → pour in→out: in=[], out=[2, 1]. Pop 1 → out=[2].',
        'push(3): in=[3], out=[2].',
        'pop(): out NOT empty! Directly pop 2 → out=[].',
      ],
      output: 'Popped order: 1, 2 (FIFO preserved!)',
    },
    implementations: {
      cpp: `class MyQueue {
    stack<int> in, out;
    void shift() {
        if (out.empty()) {
            while (!in.empty()) { out.push(in.top()); in.pop(); }
        }
    }
public:
    void push(int x) { in.push(x); }
    int pop() { shift(); int v = out.top(); out.pop(); return v; }
    int peek() { shift(); return out.top(); }
    bool empty() { return in.empty() && out.empty(); }
};`,
      java: `class MyQueue {
    Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
    private void shift() {
        if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
    }
    public void push(int x) { in.push(x); }
    public int pop() { shift(); return out.pop(); }
    public int peek() { shift(); return out.peek(); }
    public boolean empty() { return in.isEmpty() && out.isEmpty(); }
}`,
      python: `class MyQueue:
    def __init__(self):
        self.in_st, self.out_st = [], []

    def _shift(self):
        if not self.out_st:
            while self.in_st:
                self.out_st.append(self.in_st.pop())

    def push(self, x: int) -> None:
        self.in_st.append(x)

    def pop(self) -> int:
        self._shift()
        return self.out_st.pop()

    def peek(self) -> int:
        self._shift()
        return self.out_st[-1]`,
      javascript: `class MyQueue {
  constructor() { this.in = []; this.out = []; }
  shift() {
    if (!this.out.length) while (this.in.length) this.out.push(this.in.pop());
  }
  push(x) { this.in.push(x); }
  pop() { this.shift(); return this.out.pop(); }
  peek() { this.shift(); return this.out[this.out.length - 1]; }
}`,
    },
    pitfalls: [
      'Transferring `inStack` into `outStack` when `outStack` is NOT empty corrupts the FIFO order! Always guard with `if (out.empty())`.',
    ],
  },
  {
    id: 'expressions',
    category: 'implementations',
    title: '5. Expression Parsing: Infix, Prefix & Postfix (RPN)',
    subtitle: 'Shunting-Yard Infix → Postfix conversion & Stack-based Evaluation',
    badge: 'Parsing & Compilers',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    visualKind: 'expressions',
    detailedExplanation:
      'Humans write Infix expressions (`a + b * c`), which require parentheses and operator precedence rules. Computers and stack-based VMs (JVM, WebAssembly, PostScript) prefer Postfix / Reverse Polish Notation (`a b c * +`) or Prefix (`+ a * b c`), which need ZERO parentheses and evaluate in a single left-to-right pass using a Stack!',
    realWorldAnalogy:
      'Reading a recipe where ingredients are placed on the counter first (`3 4 +`), and as soon as you see an action (`+`), you combine the last two ingredients.',
    keyOperations: [
      { op: 'Precedence', desc: '^ (3, right-assoc) > * / (2, left-assoc) > + - (1, left-assoc).', complexity: 'Rule' },
      { op: 'Infix → Postfix', desc: 'Operands go to output; "(" pushed; ")" pops until "("; operators pop >= precedence.', complexity: 'O(N)' },
      { op: 'Eval Postfix', desc: 'Push numbers; on operator `op`, pop `b` then `a`, push `a op b` (order matters for - and /!).', complexity: 'O(N)' },
    ],
    useCases: [
      'Compiler Abstract Syntax Trees & Bytecode Stack Machines (JVM, Python VM)',
      'Calculator apps, Spreadsheet formula engines',
    ],
    dryRun: {
      input: 'Infix: "a + b * (c - d)"',
      steps: [
        'a → out: "a"; + → st:[+]; b → out: "ab"; * → st:[+, *]',
        '( → st:[+, *, (]; c → out: "abc"; - → st:[+, *, (, -]; d → out: "abcd"',
        ') → pop until (: out: "abcd-", st:[+, *]',
        'End → pop all: out: "abcd-*+"',
      ],
      output: 'Postfix: "abcd-*+"',
    },
    implementations: {
      cpp: `int evalPostfix(const vector<string>& tokens) {
    stack<int> st;
    for (const string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            int b = st.top(); st.pop();
            int a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(stoi(t));
        }
    }
    return st.top();
}`,
      java: `int evalPostfix(String[] tokens) {
    Deque<Integer> st = new ArrayDeque<>();
    for (String t : tokens) {
        if ("+-*/".contains(t)) {
            int b = st.pop(), a = st.pop();
            switch (t) {
                case "+" -> st.push(a + b);
                case "-" -> st.push(a - b);
                case "*" -> st.push(a * b);
                default  -> st.push(a / b);
            }
        } else st.push(Integer.parseInt(t));
    }
    return st.pop();
}`,
      python: `def eval_postfix(tokens: list[str]) -> int:
    st = []
    for t in tokens:
        if t in {"+", "-", "*", "/"}:
            b, a = st.pop(), st.pop()
            if t == "+": st.append(a + b)
            elif t == "-": st.append(a - b)
            elif t == "*": st.append(a * b)
            else: st.append(int(a / b)) # Truncate toward zero
        else:
            st.append(int(t))
    return st[-1]`,
      javascript: `function evalPostfix(tokens) {
  const st = [];
  for (const t of tokens) {
    if (["+", "-", "*", "/"].includes(t)) {
      const b = st.pop(), a = st.pop();
      if (t === "+") st.push(a + b);
      else if (t === "-") st.push(a - b);
      else if (t === "*") st.push(a * b);
      else st.push(Math.trunc(a / b));
    } else st.push(Number(t));
  }
  return st[0];
}`,
    },
    pitfalls: [
      'Swapping operand order: the FIRST popped value is `b` (right operand) and the SECOND popped value is `a` (left operand)—crucial for `a - b` and `a / b`!',
    ],
  },
  {
    id: 'monotonic-pattern',
    category: 'monotonic',
    title: '6. Monotonic Stack & Monotonic Deque Pattern',
    subtitle: 'Solving Next Greater/Smaller & Sliding Window Max/Min in strict O(N) time',
    badge: '#1 Interview Pattern',
    timeComplexity: 'O(N) amortized (every element pushed/popped ≤ 1 time)',
    spaceComplexity: 'O(N)',
    visualKind: 'monotonic-stack',
    detailedExplanation:
      'A Monotonic Stack keeps its elements in strictly increasing or decreasing order. When a new element arrives and violates the monotonic order, we pop elements until order is restored—and those popped elements have just found their Next Greater (or Next Smaller) element! Even though there is a `while` loop inside a `for` loop, each element is pushed ONCE and popped AT MOST ONCE → total operations ≤ 2N = O(N).',
    realWorldAnalogy:
      'People standing in a line looking right: a tall person blocks all shorter people behind them from ever being the "next taller person" for anyone further left, so those shorter people can be discarded!',
    keyOperations: [
      { op: 'Next Greater Element', desc: 'Monotonic Decreasing Stack (pop while st.top() < cur).', complexity: 'O(N)' },
      { op: 'Next Smaller Element', desc: 'Monotonic Increasing Stack (pop while st.top() > cur).', complexity: 'O(N)' },
      { op: 'Sliding Window Max', desc: 'Monotonic Decreasing Deque of indices: pop front if out of window, pop back while nums[dq.back()] <= cur.', complexity: 'O(N)' },
    ],
    useCases: [
      'Next Greater / Smaller Element, Daily Temperatures, Stock Span',
      'Largest Rectangle in Histogram, Maximal Rectangle in Binary Matrix',
      'Trapping Rain Water, Sum of Subarray Minimums',
      'Sliding Window Maximum / Minimum',
    ],
    dryRun: {
      input: 'Next Greater Element for [2, 1, 5, 3, 6]',
      steps: [
        'i=0 (2): st=[2]',
        'i=1 (1): 1 < 2 → st=[2, 1]',
        'i=2 (5): 5 > 1 (NGE[1]=5, pop 1); 5 > 2 (NGE[2]=5, pop 2) → st=[5]',
        'i=3 (3): 3 < 5 → st=[5, 3]',
        'i=4 (6): 6 > 3 (NGE[3]=6); 6 > 5 (NGE[5]=6) → st=[6]',
      ],
      output: 'NGE = [5, 5, 6, 6, -1]',
    },
    implementations: {
      cpp: `vector<int> nextGreaterElements(const vector<int>& nums) {
    int n = (int)nums.size();
    vector<int> ans(n, -1);
    stack<int> st; // Store INDICES (not values!)
    for (int i = 0; i < n; i++) {
        while (!st.empty() && nums[st.top()] < nums[i]) {
            ans[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return ans;
}`,
      java: `int[] nextGreaterElements(int[] nums) {
    int n = nums.length;
    int[] ans = new int[n];
    Arrays.fill(ans, -1);
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        while (!st.isEmpty() && nums[st.peek()] < nums[i]) {
            ans[st.pop()] = nums[i];
        }
        st.push(i);
    }
    return ans;
}`,
      python: `def next_greater_elements(nums: list[int]) -> list[int]:
    ans = [-1] * len(nums)
    st = []  # Store indices
    for i, x in enumerate(nums):
        while st and nums[st[-1]] < x:
            ans[st.pop()] = x
        st.append(i)
    return ans`,
      javascript: `function nextGreaterElements(nums) {
  const ans = new Array(nums.length).fill(-1), st = [];
  for (let i = 0; i < nums.length; i++) {
    while (st.length && nums[st[st.length - 1]] < nums[i]) {
      ans[st.pop()] = nums[i];
    }
    st.push(i);
  }
  return ans;
}`,
    },
    pitfalls: [
      'Always push INDICES (not raw values) onto the monotonic stack—indices let you handle duplicate values AND compute distances (`i - st.top()`) effortlessly.',
    ],
  },
];
