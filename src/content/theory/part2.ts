import type { TheoryModule } from '../../types/dsa';

export const THEORY_PART_2: Record<string, TheoryModule> = {
  recursion: {
    topicId: 'recursion',
    introduction: {
      en: 'Recursion is a problem-solving paradigm where a function solves a problem by calling itself on smaller instances until reaching a trivial Base Case. Backtracking builds on recursion by exploring choices and undoing them when they fail.',
      te: 'Recursion అంటే ఒక function తనను తాను చిన్న సమస్యలపై call చేసుకుంటూ Base Case చేరుకునే పద్ధతి. Backtracking లో choices ను ప్రయత్నించి, అవసరం లేనప్పుడు వాటిని వెనక్కి తీసుకుంటాము.',
    },
    definition: {
      en: 'A self-referential function consisting of a Base Case (termination condition) and a Recursive Step (reducing the problem toward the base case).',
      te: 'Base Case (ఆపే నియమం) మరియు Recursive Step (సమస్యను తగ్గించే దశ) కలిగి ఉండే function.',
    },
    whyNeeded: {
      en: 'Trees, graphs, permutations, subsets, and divide-and-conquer algorithms are naturally recursive; writing them iteratively requires manually simulating a stack.',
      te: 'Trees, graphs, permutations మరియు subsets వంటి సమస్యలను recursion తో చాలా సులభంగా మరియు స్పష్టంగా రాయవచ్చు.',
    },
    realWorldAnalogy: {
      en: 'Standing between two parallel mirrors or opening nested Russian Matryoshka dolls until you reach the smallest solid doll (the base case).',
      te: 'ఒకదానిలో ఒకటి ఉండే బొమ్మలను (Matryoshka dolls) తెరుస్తూ చివరి చిన్న బొమ్మ (Base Case) వరకు వెళ్ళడం లాంటిది.',
    },
    howItWorks: {
      en: 'Every recursive call pushes a new stack frame (parameters + local variables + return address) onto the Call Stack. Once the base case returns, frames unwind in LIFO order.',
      te: 'ప్రతి recursive call Call Stack పై కొత్త frame ను ఉంచుతుంది. Base case return అయిన తర్వాత frames ఒకదాని తర్వాత ఒకటి తిరిగి వస్తాయి.',
    },
    internalWorking: {
      en: 'The OS allocates a fixed Call Stack (typically 1–8 MB). Exceeding ~10^5 nested calls causes a Stack Overflow.',
      te: 'OS పరిమిత Call Stack ఇస్తుంది. సుమారు 10^5 కంటే ఎక్కువ nested calls జరిగితే Stack Overflow వస్తుంది.',
    },
    memoryRepresentation: {
      en: 'Space complexity of recursion equals the maximum depth of the recursion tree × space per frame.',
      te: 'Recursion యొక్క space complexity = recursion tree యొక్క గరిష్ట లోతు (depth) × ప్రతి frame space.',
    },
    terminology: [
      { term: 'Base Case', meaning: { en: 'Condition that stops further recursive calls.', te: 'Recursion ను ఆపే షరతు.' } },
      { term: 'Recursion Tree', meaning: { en: 'Tree diagram showing all function calls and branches.', te: 'అన్ని function calls మరియు branches ను చూపే tree చిత్రం.' } },
      { term: 'Backtracking', meaning: { en: 'Undoing the last choice (`pop_back()`) after exploring a branch.', te: 'ఒక branch ను పరీక్షించిన తర్వాత చేసిన మార్పును వెనక్కి తీసుకోవడం.' } },
    ],
    cppSyntax: `void solve(int idx, vector<int>& curr, vector<int>& nums) {
    if (idx == nums.size()) { /* Base case */ return; }
    curr.push_back(nums[idx]);      // Pick
    solve(idx + 1, curr, nums);
    curr.pop_back();                // Backtrack (Undo)
    solve(idx + 1, curr, nums);     // Not Pick
}`,
    basicImplementation: {
      title: 'Generate All Subsets (Pick / Not Pick) in C++',
      code: `void subsetsHelper(int i, vector<int>& nums, vector<int>& ds, vector<vector<int>>& ans) {
    if (i == (int)nums.size()) {
        ans.push_back(ds);
        return;
    }
    ds.push_back(nums[i]);
    subsetsHelper(i + 1, nums, ds, ans);
    ds.pop_back();
    subsetsHelper(i + 1, nums, ds, ans);
}`,
      explanation: {
        en: 'At each index `i`, we branch into two choices: include `nums[i]` or skip it, producing all 2^n subsets.',
        te: 'ప్రతి index `i` వద్ద `nums[i]` ను తీసుకోవాలా వద్దా అని రెండు branches చేస్తాము, తద్వారా మొత్తం 2^n subsets వస్తాయి.',
      },
    },
    visualType: 'recursion',
    stepByStepExamples: [
      {
        title: { en: 'Subsets of [1, 2]', te: '[1, 2] యొక్క Subsets' },
        input: 'nums = [1, 2]',
        steps: [
          { en: 'i=0: Pick 1 → i=1: Pick 2 → [1, 2]', te: '1 తీసుకుని, 2 తీసుకుంటే → [1, 2]' },
          { en: 'Backtrack pop 2 → Not Pick 2 → [1]', te: '2 వదిలేస్తే → [1]' },
          { en: 'Backtrack pop 1 → Pick 2 → [2], Not Pick 2 → []', te: '1 వదిలేసి 2 తీసుకుంటే [2], లేకపోతే []' },
        ],
        output: '[[1,2], [1], [2], []]',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Pick/Not-Pick vs Loop-Based Backtracking', te: 'Pick/Not-Pick vs Loop-Based Backtracking' },
        content: {
          en: 'Use Pick/Not-Pick for subsequences and 0/1 choices. Use `for (int i = start; i < n; i++)` loops for combinations without duplicates, permutations, N-Queens, and partitioning.',
          te: 'Subsequences కు Pick/Not-Pick పద్ధతి, మరియు combinations, permutations, N-Queens కు `for` loop ఆధారిత backtracking వాడతాము.',
        },
      },
      {
        title: { en: 'Parameterized vs Functional & Tail Recursion', te: 'Parameterized vs Functional & Tail Recursion' },
        content: {
          en: 'Parameterized recursion passes an accumulator down (`sum(i-1, acc + i)`), while functional recursion returns the result upward (`return i + sum(i-1)`). Tail recursion performs the recursive call as the very last operation, allowing compilers to optimize stack frames.',
          te: 'Parameterized recursion లో విలువను parameter ద్వారా పంపుతాము; functional recursion లో return చేస్తాము.',
        },
      },
    ],
    applications: [
      { en: 'Constraint satisfaction (Sudoku, N-Queens), parser trees, DFS, DP foundation.', te: 'Sudoku, N-Queens, DFS మరియు Dynamic Programming కు పునాది.' },
    ],
    advantages: [
      { en: 'Clean, concise code for complex branching problems.', te: 'క్లిష్టమైన branching సమస్యలకు చాలా స్పష్టమైన code.' },
    ],
    disadvantages: [
      { en: 'Call stack overhead and risk of Stack Overflow for deep recursion.', te: 'Call stack ఖర్చు మరియు లోతైన recursion లో Stack Overflow ప్రమాదం.' },
    ],
    timeComplexity: [
      { operation: 'Subsets / Subsequences', best: 'O(n · 2^n)', average: 'O(n · 2^n)', worst: 'O(n · 2^n)' },
      { operation: 'Permutations', best: 'O(n · n!)', average: 'O(n · n!)', worst: 'O(n · n!)' },
    ],
    spaceComplexity: {
      en: 'O(n) recursion stack depth (excluding output storage).',
      te: 'O(n) recursion stack లోతు.',
    },
    commonMistakes: [
      { en: 'Missing or unreachable base case.', te: 'Base case రాయకపోవడం లేదా తప్పుగా రాయడం.' },
      { en: 'Forgetting to `pop_back()` or unmark `visited[i] = false` when backtracking.', te: 'Backtrack చేసేటప్పుడు `pop_back()` మర్చిపోవడం.' },
    ],
    interviewConcepts: [
      { en: 'Recursion tree analysis, pruning invalid branches early, converting recursion to DP.', te: 'Recursion tree విశ్లేషణ, pruning, మరియు DP గా మార్చడం.' },
    ],
    faqs: [
      {
        q: { en: 'How do I calculate recursion time complexity?', te: 'Recursion time complexity ఎలా లెక్కించాలి?' },
        a: { en: 'Multiply (number of nodes in recursion tree) × (work done per node).', te: '(Recursion tree లోని మొత్తం nodes) × (ప్రతి node వద్ద చేసే పని).' },
      },
    ],
  },

  'bit-manipulation': {
    topicId: 'bit-manipulation',
    introduction: {
      en: 'Computers store all numbers in binary (0s and 1s). Bit manipulation operates directly on individual bits using `&`, `|`, `^`, `~`, `<<`, and `>>` in single CPU clock cycles.',
      te: 'కంప్యూటర్లు అన్ని సంఖ్యలను binary (0, 1) లో store చేస్తాయి. Bit manipulation ద్వారా నేరుగా bits పై అత్యంత వేగంగా operations చేయవచ్చు.',
    },
    definition: {
      en: 'Using bitwise operators to inspect, set, clear, toggle, or count bits of integers for O(1) math and compact state representation (bitmasks).',
      te: 'Bitwise operators ఉపయోగించి bits ను తనిఖీ చేయడం, మార్చడం లేదా bitmasks గా వాడటం.',
    },
    whyNeeded: {
      en: 'Finds unique numbers in O(1) space using XOR, replaces `× 2` / `÷ 2` with bit shifts, and represents subsets of size ≤ 20 in a single integer.',
      te: 'XOR తో O(1) space లో unique number కనుగొనడానికి మరియు subsets ను ఒకే integer లో store చేయడానికి ఉపయోగపడుతుంది.',
    },
    realWorldAnalogy: {
      en: 'A row of 32 light switches: each switch is ON (1) or OFF (0), and you can flip or check any switch independently.',
      te: '32 లైట్ స్విచ్‌ల వరుస లాంటిది: ప్రతి స్విచ్ ON (1) లేదా OFF (0) స్థితిలో ఉంటుంది.',
    },
    howItWorks: {
      en: 'Key identities: `x ^ x = 0`, `x ^ 0 = x`, `x & (x - 1)` clears the lowest set bit, `(x >> i) & 1` checks the i-th bit, and `x | (1 << i)` sets the i-th bit.',
      te: 'ముఖ్య సూత్రాలు: `x ^ x = 0`, `x ^ 0 = x`, `x & (x - 1)` చివరి 1-bit ను తొలగిస్తుంది, `(x >> i) & 1` i-వ bit ను చూస్తుంది.',
    },
    internalWorking: {
      en: 'Signed integers use Two’s Complement: `-x = ~x + 1`. Always use `1LL << i` when shifting beyond 30 bits.',
      te: 'Signed integers Two’s Complement లో ఉంటాయి. 30 bits కంటే ఎక్కువ shift చేసేటప్పుడు `1LL << i` వాడాలి.',
    },
    memoryRepresentation: {
      en: '32-bit `int` holds bits 0..31 (bit 31 is sign bit). `unsigned int` uses all 32 bits for non-negative values.',
      te: '32-bit `int` లో 0..31 bits ఉంటాయి (31వ bit sign కోసం).',
    },
    terminology: [
      { term: 'Bitmask', meaning: { en: 'An integer whose bits encode a subset of items.', te: 'ఒక subset ను bits రూపంలో చూపే integer.' } },
      { term: 'LSB / MSB', meaning: { en: 'Least Significant Bit (rightmost, 2^0) / Most Significant Bit (leftmost).', te: 'కుడివైపు చివరి bit (LSB) / ఎడమవైపు మొదటి bit (MSB).' } },
    ],
    cppSyntax: `bool isSet = (n >> i) & 1;
n |= (1 << i);          // Set i-th bit
n &= ~(1 << i);         // Clear i-th bit
bool isPow2 = n > 0 && (n & (n - 1)) == 0;`,
    basicImplementation: {
      title: 'Brian Kernighan’s Set-Bit Counter & Single Number',
      code: `int countSetBits(int n) {
    int count = 0;
    while (n > 0) {
        n = n & (n - 1); // Clears lowest set bit
        count++;
    }
    return count;
}

int singleNumber(const vector<int>& nums) {
    int xr = 0;
    for (int x : nums) xr ^= x;
    return xr;
}`,
      explanation: {
        en: '`n & (n - 1)` jumps directly from one set bit to the next, running in O(number of set bits).',
        te: '`n & (n - 1)` కేవలం 1-bits ఉన్న స్థానాలపైనే loop తిరుగుతుంది.',
      },
    },
    visualType: 'bit',
    stepByStepExamples: [
      {
        title: { en: 'Check Power of 2 for n = 8', te: 'n = 8 Power of 2 తనిఖీ' },
        input: 'n = 8 (1000₂)',
        steps: [
          { en: 'n - 1 = 7 (0111₂)', te: 'n - 1 = 7 (0111₂)' },
          { en: '1000 & 0111 = 0000 → true', te: '1000 & 0111 = 0000 → true' },
        ],
        output: 'true',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Power Set Generation using Bitmasks', te: 'Bitmasks తో Power Set తయారీ' },
        content: {
          en: 'Loop `mask` from `0` to `(1 << n) - 1`. For each `i` from `0` to `n - 1`, if `(mask >> i) & 1`, include `arr[i]` in the current subset.',
          te: '`mask` ను `0` నుండి `(1 << n) - 1` వరకు తిప్పి, `(mask >> i) & 1` నిజమైతే `arr[i]` ను తీసుకుంటాము.',
        },
      },
      {
        title: { en: 'XOR from 1 to N in O(1) & Submask Enumeration', te: '1 నుండి N వరకు XOR (O(1)) & Submask Enumeration' },
        content: {
          en: '`XOR(1..N)` repeats in a 4-cycle: `N%4==1 -> 1`, `N%4==2 -> N+1`, `N%4==3 -> 0`, `N%4==0 -> N`. Thus `XOR(L..R) = XOR(1..R) ^ XOR(1..L-1)`. To iterate all submasks of `mask`, use `for (int s = mask; s > 0; s = (s - 1) & mask)` which runs in O(3^n) total across all masks.',
          te: '1 నుండి N వరకు XOR విలువ `N % 4` ఆధారంగా O(1) లో లభిస్తుంది. `XOR(L..R) = XOR(1..R) ^ XOR(1..L-1)`.',
        },
      },
    ],
    applications: [
      { en: 'Bitmask DP, Unix file permissions (rwx), network subnet masks, Bit Tries.', te: 'Bitmask DP, file permissions, subnet masks, Bit Tries.' },
    ],
    advantages: [
      { en: 'Ultra-fast O(1) operations and compact memory.', te: 'అత్యంత వేగవంతమైన O(1) operations మరియు తక్కువ memory.' },
    ],
    disadvantages: [
      { en: 'Less readable if overused; limited to 32/64 bits per integer.', te: 'చదవడానికి కొంచెం క్లిష్టంగా ఉండవచ్చు; 32/64 bits పరిమితి.' },
    ],
    timeComplexity: [
      { operation: 'Check/Set/Clear Bit', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'Count Set Bits', best: 'O(1)', average: 'O(set bits)', worst: 'O(log n)' },
    ],
    spaceComplexity: { en: 'O(1) auxiliary space.', te: 'O(1) auxiliary space.' },
    commonMistakes: [
      { en: 'Operator precedence: `==` binds tighter than `&`! Always write `(n & 1) == 0`, not `n & 1 == 0`.', te: '`n & 1 == 0` అని రాస్తే తప్పు వస్తుంది; ఎప్పుడూ `(n & 1) == 0` అని brackets వాడండి.' },
    ],
    interviewConcepts: [
      { en: 'XOR from 1 to N in O(1), Two numbers appearing once, Divide two integers without `/` or `*`.', te: '1 నుండి N వరకు XOR, రెండు unique numbers, bit division.' },
    ],
    faqs: [
      {
        q: { en: 'Why does `x ^ x = 0` help find a unique element?', te: 'Unique element కనుగొనడానికి `x ^ x = 0` ఎలా ఉపయోగపడుతుంది?' },
        a: { en: 'Every pair of identical numbers cancels out to 0, leaving only the unpaired element.', te: 'సమానమైన జతలు అన్నీ 0 అయిపోయి, చివరకు ఒకే ఒక్క జతలేని సంఖ్య మిగులుతుంది.' },
      },
    ],
  },

  'stack-queues': {
    topicId: 'stack-queues',
    introduction: {
      en: 'Stacks and Queues restrict how elements are inserted and removed. That restriction makes them essential for expression evaluation, BFS, undo history, and Monotonic Stack optimizations.',
      te: 'Stacks మరియు Queues elements ను చేర్చే మరియు తొలగించే క్రమాన్ని నియంత్రిస్తాయి. Expression evaluation, BFS, మరియు Monotonic Stack కోసం ఇవి అత్యవసరం.',
    },
    definition: {
      en: 'Stack is LIFO (Last In, First Out: push/pop at top). Queue is FIFO (First In, First Out: enqueue at rear, dequeue at front).',
      te: 'Stack అనేది LIFO (చివరగా వచ్చినది మొదట బయటకు). Queue అనేది FIFO (మొదట వచ్చినది మొదట బయటకు).',
    },
    whyNeeded: {
      en: 'Balanced parentheses, function call stacks, BFS shortest paths, and O(n) Next Greater Element all depend on Stacks and Queues.',
      te: 'Balanced parentheses, BFS, మరియు O(n) లో Next Greater Element కనుగొనడానికి ఇవి అవసరం.',
    },
    realWorldAnalogy: {
      en: 'Stack = a stack of dinner plates (take from the top). Queue = a ticket counter line (first in line is served first).',
      te: 'Stack = ఒకదానిపై ఒకటి పెట్టిన ప్లేట్ల దొంతర. Queue = టికెట్ కౌంటర్ వద్ద లైన్.',
    },
    howItWorks: {
      en: 'Array-based stack uses a `top` index. Circular Queue uses `(rear + 1) % cap` to reuse freed front slots in O(1). Deque allows push/pop at both ends.',
      te: 'Array stack లో `top` index ఉంటుంది. Circular Queue లో `(rear + 1) % cap` తో ఖాళీ అయిన స్థానాలను తిరిగి వాడుకుంటాము. Deque లో రెండు వైపులా operations చేయవచ్చు.',
    },
    internalWorking: {
      en: 'In C++, `std::stack` and `std::queue` are container adapters built on `std::deque` by default.',
      te: 'C++ లో `std::stack` మరియు `std::queue` లోపల `std::deque` ను ఉపయోగిస్తాయి.',
    },
    memoryRepresentation: {
      en: 'Can be implemented using a contiguous array/deque or dynamically linked nodes (Linked List).',
      te: 'Contiguous array లేదా Linked List nodes తో నిర్మించవచ్చు.',
    },
    terminology: [
      { term: 'Monotonic Stack', meaning: { en: 'A stack kept strictly increasing or decreasing to find Next Greater/Smaller Element in O(n).', te: 'Next Greater/Smaller Element ను O(n) లో కనుగొనడానికి క్రమంలో ఉంచే stack.' } },
      { term: 'Deque', meaning: { en: 'Double-ended queue supporting O(1) push/pop at both front and back.', te: 'ముందు మరియు వెనుక రెండు వైపులా O(1) లో push/pop చేసే queue.' } },
    ],
    cppSyntax: `stack<int> st; st.push(10); st.pop();
queue<int> q;  q.push(10);  q.pop();
deque<int> dq; dq.push_front(1); dq.push_back(2);`,
    basicImplementation: {
      title: 'Next Greater Element using Monotonic Stack',
      code: `vector<int> nextGreater(const vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, -1);
    stack<int> st; // stores indices
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && nums[st.top()] <= nums[i]) {
            st.pop();
        }
        if (!st.empty()) ans[i] = nums[st.top()];
        st.push(i);
    }
    return ans;
}`,
      explanation: {
        en: 'Each element is pushed and popped at most once, guaranteeing O(n) total time despite the inner while loop.',
        te: 'ప్రతి element గరిష్టంగా ఒకసారి push, ఒకసారి pop అవుతుంది కాబట్టి మొత్తం సమయం O(n).',
      },
    },
    visualType: 'stack-queue',
    stepByStepExamples: [
      {
        title: { en: 'Valid Parentheses "({[]})"', te: 'Valid Parentheses "({[]})"' },
        input: '"({[]})"',
        steps: [
          { en: 'Push (, {, [ onto stack', te: '(, {, [ లను stack లోకి push చేయండి' },
          { en: 'See ] → matches top [ → pop', te: '] చూసినప్పుడు [ తో సరిపోలింది → pop' },
          { en: 'See } → matches {, ) → matches ( → stack empty → true', te: '} మరియు ) సరిపోలాయి → stack ఖాళీ → true' },
        ],
        output: 'true',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Monotonic Queue for Sliding Window Maximum', te: 'Sliding Window Maximum కోసం Monotonic Queue' },
        content: {
          en: 'Maintain a deque of indices in decreasing order of values. Pop from front if out of window; pop from back while `nums[dq.back()] <= nums[i]`. Front is always the window maximum in O(n) total.',
          te: 'విలువలు తగ్గుతున్న క్రమంలో deque లో indices ఉంచి, O(n) సమయంలో ప్రతి window లోని గరిష్ట విలువను పొందవచ్చు.',
        },
      },
      {
        title: { en: 'Expression Conversion (Infix/Postfix/Prefix) & Histogram', te: 'Infix/Postfix/Prefix & Largest Rectangle in Histogram' },
        content: {
          en: 'Shunting-yard algorithm converts Infix to Postfix in O(n) using an operator precedence stack. Largest Rectangle in Histogram finds Previous Smaller Element (PSE) and Next Smaller Element (NSE) for each bar in a single monotonic-stack pass: `area = h[i] * (nse[i] - pse[i] - 1)`.',
          te: 'Infix నుండి Postfix కు మార్చడానికి operator precedence stack వాడతాము. Histogram లో గరిష్ట దీర్ఘచతురస్రం కోసం Monotonic Stack తో PSE మరియు NSE కనుగొంటాము.',
        },
      },
    ],
    applications: [
      { en: 'Expression parsing, BFS, undo/redo, LRU cache, histogram largest rectangle.', te: 'Expression parsing, BFS, undo/redo, Largest Rectangle in Histogram.' },
    ],
    advantages: [
      { en: 'O(1) push, pop, and peek; converts O(n²) range queries to O(n).', te: 'O(1) push, pop, peek; O(n²) సమస్యలను O(n) చేస్తుంది.' },
    ],
    disadvantages: [
      { en: 'No random access to middle elements.', te: 'మధ్యలోని elements ను నేరుగా access చేయలేము.' },
    ],
    timeComplexity: [
      { operation: 'Push / Pop / Top / Front', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'Monotonic Stack Pass', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    ],
    spaceComplexity: { en: 'O(n) for storing up to n elements.', te: 'గరిష్టంగా n elements కు O(n).' },
    commonMistakes: [
      { en: 'Calling `st.top()` or `st.pop()` on an empty stack (undefined behavior / crash).', te: 'ఖాళీ stack పై `st.top()` లేదా `st.pop()` call చేయడం.' },
    ],
    interviewConcepts: [
      { en: 'Min Stack in O(1) space, Implement Queue using Stacks, Largest Rectangle in Histogram.', te: 'Min Stack, Queue using Stacks, Largest Rectangle in Histogram.' },
    ],
    faqs: [
      {
        q: { en: 'Why is Monotonic Stack O(n) even with a nested while loop?', te: 'లోపల while loop ఉన్నా Monotonic Stack O(n) ఎలా అవుతుంది?' },
        a: { en: 'Amortized analysis: each element enters the stack once and leaves at most once, so total pops ≤ n.', te: 'ప్రతి element ఒక్కసారి మాత్రమే push మరియు గరిష్టంగా ఒక్కసారి మాత్రమే pop అవుతుంది.' },
      },
    ],
  },

  'sliding-window': {
    topicId: 'sliding-window',
    introduction: {
      en: 'Sliding Window and Two Pointers eliminate redundant nested-loop work over contiguous subarrays or substrings, reducing O(n²) brute force to O(n).',
      te: 'Sliding Window మరియు Two Pointers పద్ధతులు వరుస subarrays లేదా substrings పై అనవసరమైన nested loops ను తొలగించి O(n²) ను O(n) కు తగ్గిస్తాయి.',
    },
    definition: {
      en: 'Maintaining a window `[left, right]` that expands with `right++` and shrinks with `left++` while preserving a window invariant.',
      te: '`[left, right]` అనే window ను అవసరం మేరకు పెంచుతూ (`right++`) మరియు తగ్గిస్తూ (`left++`) సమస్యను పరిష్కరించే విధానం.',
    },
    whyNeeded: {
      en: 'Instead of recomputing the sum or character counts of every subarray from scratch, we update only the entering (`right`) and leaving (`left`) elements.',
      te: 'ప్రతి subarray మొత్తాన్ని మళ్ళీ మళ్ళీ లెక్కించకుండా, కేవలం కొత్తగా వచ్చే (`right`) మరియు బయటకు వెళ్ళే (`left`) element ను మాత్రమే update చేస్తాము.',
    },
    realWorldAnalogy: {
      en: 'Looking through a train window of fixed width: as the train moves forward one coach, one coach enters your view on the right and one leaves on the left.',
      te: 'రైలు కిటికీలో నుండి చూడటం లాంటిది: రైలు ముందుకు కదిలినప్పుడు కుడివైపు ఒక దృశ్యం లోపలికి వస్తుంది, ఎడమవైపు ఒకటి వెళ్ళిపోతుంది.',
    },
    howItWorks: {
      en: 'Fixed Window: maintain `right - left + 1 == k`. Variable Window: expand `right` to include elements; while condition breaks, shrink `left++` until valid again.',
      te: 'Fixed Window లో `right - left + 1 == k` ఉంచుతాము. Variable Window లో నియమం తప్పినప్పుడు `left++` తో తగ్గిస్తాము.',
    },
    internalWorking: {
      en: 'Since both `left` and `right` only move forward from `0` to `n-1`, total pointer increments are at most `2n` → O(n).',
      te: '`left` మరియు `right` రెండూ వెనక్కి రాకుండా `0` నుండి `n-1` వరకు మాత్రమే వెళ్తాయి కాబట్టి మొత్తం సమయం O(n).',
    },
    memoryRepresentation: {
      en: 'Uses two integer indices plus an O(1) or O(alphabet/K) frequency map.',
      te: 'రెండు integer pointers మరియు ఒక చిన్న frequency map వాడుతుంది.',
    },
    terminology: [
      { term: 'At Most K Trick', meaning: { en: '`exact(K) = atMost(K) - atMost(K - 1)` for counting subarrays with exact K distinct/sum.', te: '`exact(K) = atMost(K) - atMost(K - 1)` సూత్రం.' } },
    ],
    cppSyntax: `int left = 0, sum = 0, best = 0;
for (int right = 0; right < n; right++) {
    sum += nums[right];
    while (sum > k) sum -= nums[left++];
    best = max(best, right - left + 1);
}`,
    basicImplementation: {
      title: 'Longest Substring Without Repeating Characters',
      code: `int lengthOfLongestSubstring(const string& s) {
    vector<int> lastIdx(256, -1);
    int left = 0, maxLen = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        if (lastIdx[s[right]] >= left) {
            left = lastIdx[s[right]] + 1;
        }
        lastIdx[s[right]] = right;
        maxLen = max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
      explanation: {
        en: 'Jumps `left` directly past the previous occurrence of a duplicate character in O(n) time and O(1) space.',
        te: 'Duplicate అక్షరం కనిపించిన వెంటనే `left` ను దాని పాత స్థానం తర్వాతకు నేరుగా జరుపుతుంది (O(n) time, O(1) space).',
      },
    },
    visualType: 'sliding-window',
    stepByStepExamples: [
      {
        title: { en: 'Max sum subarray of size k=3 in [2, 1, 5, 1, 3, 2]', te: 'k=3 గల గరిష్ట subarray మొత్తం' },
        input: '[2, 1, 5, 1, 3, 2], k=3',
        steps: [
          { en: '[2,1,5] → sum=8', te: '[2,1,5] → sum=8' },
          { en: 'Slide: 8 - 2 + 1 = 7 ([1,5,1])', te: 'Slide: 8 - 2 + 1 = 7' },
          { en: 'Slide: 7 - 1 + 3 = 9 ([5,1,3]) → max=9', te: 'Slide: 7 - 1 + 3 = 9 → max=9' },
        ],
        output: '9',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'When Sliding Window Does NOT Work', te: 'Sliding Window ఎప్పుడు పనిచేయదు?' },
        content: {
          en: 'Variable-size sliding window for target sum requires non-negative numbers so expanding `right` monotonically increases sum. If negative numbers exist, use Prefix Sum + HashMap instead.',
          te: 'Negative numbers ఉన్నప్పుడు array sum పెరగడం/తగ్గడం క్రమబద్ధంగా ఉండదు కాబట్టి Prefix Sum + HashMap వాడాలి.',
        },
      },
      {
        title: { en: 'At-Most-K Decomposition & Two-Pointer Archetypes', te: 'At-Most-K సూత్రం & Two-Pointer రకాలు' },
        content: {
          en: 'Counting subarrays with EXACTLY K distinct elements (or exact sum K on binary arrays) is non-monotonic directly, so compute `atMost(K) - atMost(K - 1)` in O(n)! Two Pointers appear in two forms: (1) Opposite-ends (`l=0, r=n-1`) for sorted pairs/palindromes/containers, and (2) Same-direction (`slow, fast`) for in-place deduplication & cycle detection.',
          te: 'ఖచ్చితంగా K distinct elements ఉన్న subarrays కోసం `atMost(K) - atMost(K - 1)` సూత్రం O(n) లో పనిచేస్తుంది.',
        },
      },
    ],
    applications: [
      { en: 'Network packet rate limiting, substring matching, DNA motif finding.', te: 'Rate limiting, substring matching, streaming analytics.' },
    ],
    advantages: [
      { en: 'Transforms O(n²) subarray/substring problems into O(n) with O(1)/O(K) space.', te: 'O(n²) సమస్యలను O(n) కు మారుస్తుంది.' },
    ],
    disadvantages: [
      { en: 'Requires monotonic window condition.', te: 'Window నియమం monotonic గా ఉండాలి.' },
    ],
    timeComplexity: [
      { operation: 'Fixed / Variable Window', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    ],
    spaceComplexity: { en: 'O(1) to O(K) depending on auxiliary map.', te: 'O(1) నుండి O(K) వరకు.' },
    commonMistakes: [
      { en: 'Updating `maxLen` inside the shrinking `while` loop instead of after the window is valid.', te: 'Window సరైనది కాకముందే `maxLen` update చేయడం.' },
    ],
    interviewConcepts: [
      { en: 'Minimum Window Substring, Fruit Into Baskets, Subarrays with K Different Integers.', te: 'Minimum Window Substring, Fruit Into Baskets, Subarrays with K Distinct.' },
    ],
    faqs: [
      {
        q: { en: 'What is the difference between `while` and `if` for shrinking `left`?', te: '`left` ను తగ్గించడానికి `while` మరియు `if` మధ్య తేడా ఏమిటి?' },
        a: { en: '`while` restores exact validity for length/count queries; `if` keeps the window size non-decreasing when only the maximum length is needed.', te: 'ఖచ్చితమైన లెక్కల కోసం `while` వాడతాము; కేవలం గరిష్ట పొడవు మాత్రమే కావాలంటే `if` సరిపోతుంది.' },
      },
    ],
  },

  heaps: {
    topicId: 'heaps',
    introduction: {
      en: 'A Heap (Priority Queue) is a specialized tree-based structure that always gives you the minimum or maximum element in O(1) time and supports insertion/deletion in O(log n).',
      te: 'Heap (Priority Queue) అనేది ఎప్పుడూ అతి చిన్న లేదా అతి పెద్ద విలువను O(1) లో ఇచ్చే మరియు insertion/deletion ను O(log n) లో చేసే data structure.',
    },
    definition: {
      en: 'A Complete Binary Tree stored in an array satisfying the Heap Property: in a Max-Heap, every parent ≥ its children; in a Min-Heap, every parent ≤ its children.',
      te: 'Array లో store చేయబడే Complete Binary Tree. Max-Heap లో ప్రతి parent ≥ children; Min-Heap లో ప్రతి parent ≤ children.',
    },
    whyNeeded: {
      en: 'Finding the Top-K elements, merging K sorted streams, or running Dijkstra’s shortest path efficiently without re-sorting every time.',
      te: 'Top-K elements కనుగొనడానికి, K sorted lists కలపడానికి, మరియు Dijkstra’s algorithm వేగంగా నడపడానికి ఇది అవసరం.',
    },
    realWorldAnalogy: {
      en: 'A hospital emergency room: patients are treated by urgency (priority), not arrival order.',
      te: 'ఆసుపత్రి emergency ward లాంటిది: ముందు వచ్చిన వారికంటే అత్యవసర పరిస్థితి ఉన్న వారికి మొదట చికిత్స చేస్తారు.',
    },
    howItWorks: {
      en: 'For index `i`: `left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) / 2`. Insert appends at end and bubbles up; pop swaps root with last element and heapifies down.',
      te: 'Index `i` కు: `left = 2*i + 1`, `right = 2*i + 2`, `parent = (i - 1) / 2`. Insert చివర చేర్చి పైకి తీసుకెళ్తుంది; pop root ను తీసి కిందకు సర్దుతుంది.',
    },
    internalWorking: {
      en: 'Building a heap from an unsorted array of size n using bottom-up `heapify` takes O(n) time, NOT O(n log n)!',
      te: 'Unsorted array నుండి bottom-up `heapify` ద్వారా heap నిర్మించడానికి కేవలం O(n) సమయం మాత్రమే పడుతుంది.',
    },
    memoryRepresentation: {
      en: 'Stored contiguously in a `std::vector` with zero pointer overhead.',
      te: 'Pointers అవసరం లేకుండా `std::vector` లో వరుసగా store అవుతుంది.',
    },
    terminology: [
      { term: 'Max-Heap / Min-Heap', meaning: { en: 'Root holds the largest / smallest element.', te: 'Root వద్ద గరిష్ట / కనిష్ట విలువ ఉంటుంది.' } },
      { term: 'Heapify', meaning: { en: 'Restoring the heap property at a node in O(log n).', te: 'ఒక node వద్ద heap నియమాన్ని O(log n) లో సరిచేయడం.' } },
    ],
    cppSyntax: `priority_queue<int> maxHeap;
priority_queue<int, vector<int>, greater<int>> minHeap;`,
    basicImplementation: {
      title: 'Kth Largest Element using Min-Heap of Size K',
      code: `int findKthLargest(const vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minH;
    for (int x : nums) {
        minH.push(x);
        if ((int)minH.size() > k) minH.pop();
    }
    return minH.top();
}`,
      explanation: {
        en: 'Maintains a Min-Heap of the k largest elements seen so far; the smallest among them (`top()`) is the k-th largest overall in O(n log k).',
        te: 'అతి పెద్ద k elements ను Min-Heap లో ఉంచితే, అందులో అతి చిన్నదైన `top()` విలువే మొత్తం మీద k-వ పెద్ద సంఖ్య అవుతుంది (O(n log k)).',
      },
    },
    visualType: 'heap',
    stepByStepExamples: [
      {
        title: { en: '2nd Largest in [3, 2, 1, 5, 6, 4]', te: '2వ పెద్ద సంఖ్య కనుగొనడం' },
        input: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
        steps: [
          { en: 'Push 3, 2 → heap [2, 3]', te: '3, 2 push → [2, 3]' },
          { en: 'Push 1 → size 3 > 2 → pop 1 → [2, 3]', te: '1 push, pop 1 → [2, 3]' },
          { en: 'Push 5, 6, 4 → final heap [5, 6] → top = 5', te: 'చివరగా [5, 6] → top = 5' },
        ],
        output: '5',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Two Heaps Pattern (Median from Data Stream)', te: 'Two Heaps Pattern (Median Stream)' },
        content: {
          en: 'Keep a Max-Heap for the smaller half and a Min-Heap for the larger half, balanced so sizes differ by at most 1. Median is either the larger heap’s top or the average of both tops.',
          te: 'చిన్న సగం కోసం Max-Heap, పెద్ద సగం కోసం Min-Heap ఉంచి రెండింటి size సమానంగా ఉండేలా సర్దితే median O(1) లో లభిస్తుంది.',
        },
      },
      {
        title: { en: 'Why Bottom-Up Heapify is O(n) & Custom Comparators', te: 'Bottom-Up Heapify O(n) ఎందుకు? & Custom Comparators' },
        content: {
          en: 'Half the nodes in a heap are leaves (height 0), a quarter have height 1, and only 1 node has height log n. Summing `n/2^(h+1) * h` converges to `<= 2n` = O(n). For custom structs in `priority_queue<T, vector<T>, Cmp>`, remember `Cmp::operator()(a, b)` returning `true` puts `b` on top (opposite of `std::sort`!).',
          te: 'Heap లో సగం nodes leaves (height 0) ఉంటాయి కాబట్టి bottom-up buildHeap O(n) మాత్రమే తీసుకుంటుంది.',
        },
      },
    ],
    applications: [
      { en: 'Dijkstra & Prim’s algorithms, Task Scheduler, Merge K Sorted Lists, Median Stream.', te: 'Dijkstra, Prim’s, Task Scheduler, Merge K Lists.' },
    ],
    advantages: [
      { en: 'O(1) min/max peek, O(log n) updates, O(n) build time.', te: 'O(1) peek, O(log n) updates, O(n) నిర్మాణం.' },
    ],
    disadvantages: [
      { en: 'O(n) to search for an arbitrary element.', te: 'ఏదైనా ఒక సాధారణ element ను వెతకడానికి O(n) పడుతుంది.' },
    ],
    timeComplexity: [
      { operation: 'Top (Min/Max)', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'Push / Pop', best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
      { operation: 'Build Heap', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    ],
    spaceComplexity: { en: 'O(n) or O(k) for Top-K heaps.', te: 'O(n) లేదా Top-K కోసం O(k).' },
    commonMistakes: [
      { en: 'Forgetting `greater<int>` and accidentally creating a Max-Heap when a Min-Heap was needed.', te: 'Min-Heap కు బదులుగా పొరపాటున Max-Heap వాడటం.' },
    ],
    interviewConcepts: [
      { en: 'Why `k`th largest uses a Min-Heap of size `k`, custom comparator structs for `priority_queue`.', te: 'k-th largest కు Min-Heap ఎందుకు వాడతారు, custom comparators.' },
    ],
    faqs: [
      {
        q: { en: 'Is a heap completely sorted?', te: 'Heap పూర్తిగా sort అయి ఉంటుందా?' },
        a: { en: 'No, only the parent-child order is enforced; siblings have no ordering constraint.', te: 'లేదు, కేవలం parent-child మధ్య మాత్రమే నియమం ఉంటుంది.' },
      },
    ],
  },

  greedy: {
    topicId: 'greedy',
    introduction: {
      en: 'Greedy algorithms build a solution step by step, always picking the choice that looks best right now without reconsidering past choices.',
      te: 'Greedy algorithms ప్రతి దశలో ఆ క్షణంలో అత్యుత్తమంగా కనిపించే ఎంపికను తీసుకుంటూ ముందుకు వెళ్తాయి.',
    },
    definition: {
      en: 'An algorithmic paradigm that makes a locally optimal choice at each stage in hopes (and proof) of reaching a global optimum.',
      te: 'ప్రతి దశలో స్థానికంగా ఉత్తమమైన నిర్ణయం తీసుకుంటూ మొత్తం సమస్యకు ఉత్తమ సమాధానం సాధించే పద్ధతి.',
    },
    whyNeeded: {
      en: 'When the Greedy Choice Property holds, Greedy solves problems in O(n log n) or O(n) that would otherwise need O(n²) or exponential DP.',
      te: 'Greedy నియమం వర్తించే చోట DP కంటే చాలా వేగంగా O(n log n) లేదా O(n) లో సమాధానం వస్తుంది.',
    },
    realWorldAnalogy: {
      en: 'Giving change with Indian rupee coins: to use the fewest coins for ₹70, greedily pick ₹50 first, then ₹20.',
      te: 'చిల్లర ఇవ్వడం లాంటిది: ₹70 కోసం తక్కువ నాణేలు వాడాలంటే ముందు పెద్దదైన ₹50, తర్వాత ₹20 తీసుకుంటాము.',
    },
    howItWorks: {
      en: 'Usually involves sorting the input by a key metric (e.g., end time for intervals, value/weight ratio for Fractional Knapsack) and scanning linearly.',
      te: 'సాధారణంగా ఒక ముఖ్యమైన విలువ ఆధారంగా (ఉదా: end time లేదా value/weight ratio) sort చేసి ఒకే loop లో ఎంచుకుంటాము.',
    },
    internalWorking: {
      en: 'Unlike DP, Greedy never backtracks or explores multiple branches; it commits to one path.',
      te: 'DP లాగా అన్ని మార్గాలను పరీక్షించకుండా, ఒకే మార్గంలో ముందుకు వెళ్తుంది.',
    },
    memoryRepresentation: {
      en: 'Typically O(1) extra space beyond sorting.',
      te: 'సాధారణంగా sorting తర్వాత O(1) అదనపు space మాత్రమే తీసుకుంటుంది.',
    },
    terminology: [
      { term: 'Greedy Choice Property', meaning: { en: 'A global optimum can be reached by making locally optimal choices.', te: 'స్థానిక ఉత్తమ ఎంపికలు మొత్తం ఉత్తమ ఫలితానికి దారితీయడం.' } },
    ],
    cppSyntax: `sort(intervals.begin(), intervals.end(), [](auto& a, auto& b) {
    return a[1] < b[1]; // Sort by earliest end time
});`,
    basicImplementation: {
      title: 'Activity Selection / Non-Overlapping Intervals',
      code: `int maxMeetings(vector<pair<int,int>>& meetings) {
    sort(meetings.begin(), meetings.end(), [](auto& a, auto& b) {
        return a.second < b.second; // earliest finish time first
    });
    int count = 0, lastEnd = -1;
    for (auto& m : meetings) {
        if (m.first > lastEnd) {
            count++;
            lastEnd = m.second;
        }
    }
    return count;
}`,
      explanation: {
        en: 'Always picking the meeting that finishes earliest leaves maximum room for future meetings.',
        te: 'అతి త్వరగా ముగిసే meeting ను ముందుగా ఎంచుకోవడం వల్ల తర్వాతి meetings కు ఎక్కువ సమయం మిగులుతుంది.',
      },
    },
    visualType: 'greedy',
    stepByStepExamples: [
      {
        title: { en: 'Jump Game [2, 3, 1, 1, 4]', te: 'Jump Game [2, 3, 1, 1, 4]' },
        input: 'nums = [2, 3, 1, 1, 4]',
        steps: [
          { en: 'i=0: maxReach = max(0, 0+2) = 2', te: 'i=0: maxReach = 2' },
          { en: 'i=1: maxReach = max(2, 1+3) = 4 >= last index → true', te: 'i=1: maxReach = 4 → true' },
        ],
        output: 'true',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Greedy vs Dynamic Programming', te: 'Greedy vs Dynamic Programming' },
        content: {
          en: 'Fractional Knapsack is Greedy (you can take fractions of items), whereas 0/1 Knapsack requires DP because taking the highest ratio item might block a better combination of whole items.',
          te: 'Fractional Knapsack Greedy తో అవుతుంది, కానీ 0/1 Knapsack కు DP అవసరం ఎందుకంటే ఒక వస్తువును పూర్తిగా తీసుకోవడం వల్ల వేరే మంచి కలయిక ఆగిపోవచ్చు.',
        },
      },
      {
        title: { en: 'Huffman Coding, Job Sequencing & Exchange Arguments', te: 'Huffman Coding, Job Sequencing & Proof Techniques' },
        content: {
          en: 'Huffman Coding builds an optimal prefix-free compression tree in O(n log n) by repeatedly merging the two lowest-frequency nodes via a Min-Heap. Job Sequencing with Deadlines sorts jobs by descending profit and places each in the latest free slot <= deadline. Greedy correctness is proven via Exchange Argument (swapping any optimal choice with the greedy choice never worsens the answer) or Stays-Ahead induction.',
          te: 'Huffman Coding Min-Heap తో తక్కువ frequency nodes ను కలుపుతూ O(n log n) లో optimal code నిర్మిస్తుంది. Greedy సరైనదా కాదా అని Exchange Argument ద్వారా నిరూపిస్తారు.',
        },
      },
    ],
    applications: [
      { en: 'Huffman coding, Dijkstra, Kruskal/Prim MST, CPU scheduling.', te: 'Huffman coding, Dijkstra, MST, CPU scheduling.' },
    ],
    advantages: [
      { en: 'Simple, fast O(n) or O(n log n), minimal memory.', te: 'సులభం, వేగవంతం మరియు తక్కువ memory.' },
    ],
    disadvantages: [
      { en: 'Does not work for all problems; requires proving correctness (exchange argument).', te: 'అన్ని సమస్యలకు పనిచేయదు; సరైనదా కాదా అని పరీక్షించాలి.' },
    ],
    timeComplexity: [
      { operation: 'Greedy with Sorting', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
      { operation: 'Linear Greedy (Jump Game)', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    ],
    spaceComplexity: { en: 'O(1) auxiliary space.', te: 'O(1) auxiliary space.' },
    commonMistakes: [
      { en: 'Applying greedy without checking a counterexample (e.g., sorting intervals by start time instead of end time).', te: 'Counterexample పరీక్షించకుండా greedy వాడటం (ఉదా: end time బదులు start time తో sort చేయడం).' },
    ],
    interviewConcepts: [
      { en: 'Jump Game I & II, Minimum Platforms, Gas Station, Candy Distribution.', te: 'Jump Game, Minimum Platforms, Gas Station, Candy.' },
    ],
    faqs: [
      {
        q: { en: 'How do I know if Greedy works on a problem?', te: 'ఒక సమస్యకు Greedy పనిచేస్తుందో లేదో ఎలా తెలుసుకోవాలి?' },
        a: { en: 'Try to construct a small counterexample where the greedy choice fails; if none exists and an exchange argument holds, Greedy works.', te: 'ఒక చిన్న counterexample తో greedy విఫలమవుతుందో లేదో పరీక్షించండి.' },
      },
    ],
  },
};
