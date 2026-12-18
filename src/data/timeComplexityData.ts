export interface ComplexityClassItem {
  id: string;
  notation: string;
  name: string;
  badgeColor: 'emerald' | 'teal' | 'sky' | 'indigo' | 'amber' | 'orange' | 'rose' | 'purple';
  rating: 'Optimal' | 'Very Fast' | 'Fast' | 'Good' | 'Fair' | 'Slow' | 'Very Slow' | 'Exponential';
  maxN1Sec: string;
  analogy: string;
  explanation: string;
  visualKind:
    | 'constant'
    | 'loglog'
    | 'logarithmic'
    | 'sqrt'
    | 'linear'
    | 'nloglogn'
    | 'linearithmic'
    | 'nsqrtn'
    | 'quadratic'
    | 'cubic'
    | 'polynomial'
    | 'exponential'
    | 'kexp'
    | 'factorial'
    | 'ackermann';
  commonAlgorithms: string[];
  sampleOps: { n10: string; n100: string; n1k: string; n100k: string };
  codeTitle: string;
  code: string;
  codeWalkthrough: string;
}

export interface AsymptoticNotationItem {
  symbol: string;
  name: string;
  caseLabel: string;
  formalDef: string;
  meaning: string;
  example: string;
}

export interface ConstraintRule {
  constraint: string;
  maxOps: string;
  targetComplexity: string;
  typicalAlgorithms: string;
}

export interface PitfallItem {
  title: string;
  badCode: string;
  goodCode: string;
  why: string;
}

export const ASYMPTOTIC_NOTATIONS: AsymptoticNotationItem[] = [
  {
    symbol: 'O(g(n))',
    name: 'Big-O Notation',
    caseLabel: 'Upper Bound (Worst Case)',
    formalDef: 'f(n) ≤ c · g(n) for all n ≥ n₀ (c > 0)',
    meaning:
      'Guarantees the algorithm will NEVER take more than c · g(n) steps for large inputs. This is the primary metric used in coding interviews and competitive programming.',
    example: 'Linear search on an array of size n takes at most n comparisons → O(n).',
  },
  {
    symbol: 'Ω(g(n))',
    name: 'Big-Omega Notation',
    caseLabel: 'Lower Bound (Best Case)',
    formalDef: 'f(n) ≥ c · g(n) for all n ≥ n₀ (c > 0)',
    meaning:
      'Guarantees the algorithm will take AT LEAST c · g(n) steps. Useful for proving lower bounds (e.g., any comparison-based sort requires Ω(n log n) comparisons).',
    example: 'Linear search finds the target at index 0 in 1 step → Ω(1).',
  },
  {
    symbol: 'Θ(g(n))',
    name: 'Big-Theta Notation',
    caseLabel: 'Tight Bound (Exact Rate)',
    formalDef: 'c₁ · g(n) ≤ f(n) ≤ c₂ · g(n) for all n ≥ n₀',
    meaning:
      'The function grows at the exact same rate asymptotically from both above and below (both O(g(n)) and Ω(g(n)) hold).',
    example: 'Summing all elements in an array always visits every element → Θ(n).',
  },
  {
    symbol: 'o(g(n))',
    name: 'Little-o Notation',
    caseLabel: 'Strict Upper Bound',
    formalDef: 'lim (n → ∞) f(n) / g(n) = 0',
    meaning:
      'f(n) grows strictly slower than g(n) — it can never be tight. Unlike Big-O, f(n) = O(n) allows f(n) = n, whereas f(n) = o(n²) means f(n) is strictly smaller than n².',
    example: 'n log n = o(n²), and 2n = o(n²), but 2n² ≠ o(n²).',
  },
  {
    symbol: 'ω(g(n))',
    name: 'Little-omega Notation',
    caseLabel: 'Strict Lower Bound',
    formalDef: 'lim (n → ∞) f(n) / g(n) = ∞',
    meaning:
      'f(n) grows strictly faster than g(n). The strict counterpart to Big-Omega.',
    example: 'n² = ω(n log n), and 2ⁿ = ω(n¹⁰⁰).',
  },
];

export const CALCULATION_RULES = [
  {
    rule: '1. Drop Constants',
    formula: 'O(3n + 500) → O(n)',
    explanation:
      'Big-O measures growth rate as n → ∞, not exact CPU nanoseconds. Whether a loop does 1 operation or 5 operations per element, both scale linearly.',
  },
  {
    rule: '2. Drop Lower-Order Terms',
    formula: 'O(n² + 100n + log n + 42) → O(n²)',
    explanation:
      'As n grows large (e.g., n = 10,000), n² = 10⁸ completely dominates 100n = 10⁶ and log n ≈ 13.',
  },
  {
    rule: '3. Sequential Statements → Add',
    formula: 'O(A) followed by O(B) → O(A + B) = O(max(A, B))',
    explanation:
      'Two separate loops one after another add their work. If both depend on n, O(n) + O(n) = O(2n) = O(n). If on different inputs n and m, keep O(n + m).',
  },
  {
    rule: '4. Nested Loops → Multiply',
    formula: 'Loop(n) containing Loop(m) → O(n · m)',
    explanation:
      'For every iteration of the outer loop, the inner loop runs completely. Dependent inner loops like j = i..n sum to n(n+1)/2 = O(n²).',
  },
  {
    rule: '5. Conditional Branches → Take Max',
    formula: 'if (cond) O(A) else O(B) → O(max(A, B))',
    explanation:
      'Worst-case analysis assumes the slower branch is taken. Don’t forget to include the cost of evaluating the condition itself if it’s not O(1)!',
  },
  {
    rule: '6. Halving / Multiplying Step → Logarithm',
    formula: 'for (i = n; i > 0; i /= 2) → O(log₂ n)',
    explanation:
      'Whenever the problem space shrinks or grows by a constant factor (×2 or ÷2, ×3 or ÷3) each iteration, it takes log_k(n) steps.',
  },
];

export const COMPLEXITY_CLASSES: ComplexityClassItem[] = [
  {
    id: 'o-1',
    notation: 'O(1)',
    name: 'Constant Time',
    badgeColor: 'emerald',
    rating: 'Optimal',
    maxN1Sec: 'Unlimited (∞)',
    analogy: 'Opening a book directly to page 42 when you already know the page number.',
    explanation:
      'Execution time does not depend on the input size n at all. Whether the array has 10 elements or 1 billion elements, the CPU performs the exact same fixed number of operations.',
    visualKind: 'constant',
    commonAlgorithms: [
      'Array index access arr[i]',
      'Hash table insert / lookup (average)',
      'Stack push / pop & Queue enqueue / dequeue',
      'Math formulas like n*(n+1)/2',
      'Bitwise operations (n & 1, x << 1)',
    ],
    sampleOps: { n10: '1', n100: '1', n1k: '1', n100k: '1' },
    codeTitle: 'O(1) Constant Time Examples (C++)',
    code: `// 1. Direct Array Access: O(1)
int getElement(const vector<int>& arr, int idx) {
    return arr[idx]; // BaseAddress + idx * sizeof(int)
}

// 2. Sum of first n natural numbers via Gauss formula: O(1)
long long sumFirstN(long long n) {
    return n * (n + 1) / 2; // Always 3 arithmetic ops
}

// 3. Even/Odd check with bitwise AND: O(1)
bool isEven(int n) {
    return (n & 1) == 0;
}`,
    codeWalkthrough:
      'No loops or recursion dependent on n. Each function executes a fixed 1–3 CPU instructions regardless of how huge n or arr.size() is.',
  },
  {
    id: 'o-loglogn',
    notation: 'O(log log n)',
    name: 'Double Logarithmic Time',
    badgeColor: 'emerald',
    rating: 'Optimal',
    maxN1Sec: 'Unlimited (∞)',
    analogy: 'Guessing a word in a dictionary by estimating its exact percentage position rather than splitting strictly in half.',
    explanation:
      'Grows unimaginably slowly—even slower than O(log n). For n = 2⁶⁴ (1.8 × 10¹⁹), log₂(n) = 64, and log₂(log₂(n)) = 6 steps!',
    visualKind: 'loglog',
    commonAlgorithms: [
      'Interpolation Search (average case on uniformly distributed sorted data)',
      'Van Emde Boas Tree operations (insert, delete, successor)',
      'Harmonic prime sum in Sieve of Eratosthenes: Σ (1/p) = O(log log n)',
    ],
    sampleOps: { n10: '~2', n100: '~3', n1k: '~3', n100k: '~4' },
    codeTitle: 'O(log log n) Interpolation Search (C++)',
    code: `int interpolationSearch(const vector<int>& arr, int target) {
    int lo = 0, hi = (int)arr.size() - 1;
    while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
        if (lo == hi) return arr[lo] == target ? lo : -1;
        // Estimate position proportionally
        long long pos = lo + ((long long)(target - arr[lo]) * (hi - lo))
                             / (arr[hi] - arr[lo]);
        if (arr[pos] == target) return (int)pos;
        if (arr[pos] < target) lo = (int)pos + 1;
        else hi = (int)pos - 1;
    }
    return -1;
}`,
    codeWalkthrough:
      'On uniformly distributed sorted arrays, probing near the interpolated index reduces search space from n to √n each step, giving T(n) = T(√n) + 1 = O(log log n). (Worst case is O(n) if skewed.)',
  },
  {
    id: 'o-logn',
    notation: 'O(log n)',
    name: 'Logarithmic Time',
    badgeColor: 'teal',
    rating: 'Very Fast',
    maxN1Sec: 'Unlimited (10¹⁸+)',
    analogy: 'Finding a name in a physical dictionary by opening to the middle and discarding the wrong half every step.',
    explanation:
      'The problem size is divided (or multiplied) by a constant factor (usually 2) at each step. Doubling the input size only adds ONE extra step! For n = 10⁹, log₂(n) ≈ 30 steps.',
    visualKind: 'logarithmic',
    commonAlgorithms: [
      'Binary Search on sorted array / Binary Search on Answer',
      'Binary Exponentiation (a^b % mod)',
      'Balanced BST (std::set / std::map) search, insert, delete',
      'Binary Heap (priority_queue) push / pop',
      'Euclidean GCD: O(log(min(a, b)))',
    ],
    sampleOps: { n10: '~3', n100: '~7', n1k: '~10', n100k: '~17' },
    codeTitle: 'O(log n) Binary Search & Binary Exponentiation (C++)',
    code: `// 1. Classic Binary Search: O(log n)
int binarySearch(const vector<int>& arr, int target) {
    int lo = 0, hi = (int)arr.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

// 2. Binary Exponentiation (a^b % mod): O(log b)
long long modPow(long long a, long long b, long long mod) {
    long long res = 1;
    a %= mod;
    while (b > 0) {
        if (b & 1) res = (res * a) % mod;
        a = (a * a) % mod;
        b >>= 1; // Halve b every step
    }
    return res;
}`,
    codeWalkthrough:
      'In both functions, the remaining range or exponent is cut in half (`hi - lo` halves, or `b >>= 1`) on every iteration, so the loop runs at most ⌊log₂(n)⌋ + 1 times.',
  },
  {
    id: 'o-sqrtn',
    notation: 'O(√n)',
    name: 'Square Root Time',
    badgeColor: 'teal',
    rating: 'Very Fast',
    maxN1Sec: 'n ≤ 10¹⁴',
    analogy: 'Checking if a number is prime by only testing divisors up to its square root, because factors always come in pairs.',
    explanation:
      'Sub-linear time: even when n = 10¹², √n is only 10⁶ (well within 1 second!). Widely used in number theory and square-root decomposition.',
    visualKind: 'sqrt',
    commonAlgorithms: [
      'Primality test & Prime Factorization of a single number n',
      'Enumerating all divisors of n',
      'Square Root Decomposition (single block/query)',
      'Jump Search on a sorted array',
    ],
    sampleOps: { n10: '~3', n100: '10', n1k: '~32', n100k: '~316' },
    codeTitle: 'O(√n) Primality Check & All Divisors (C++)',
    code: `// 1. Check Prime in O(√n)
bool isPrime(long long n) {
    if (n <= 1) return false;
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

// 2. Collect all divisors in O(√n)
vector<long long> getDivisors(long long n) {
    vector<long long> divs;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d == 0) {
            divs.push_back(d);
            if (d != n / d) divs.push_back(n / d);
        }
    }
    return divs;
}`,
    codeWalkthrough:
      'The loop condition `d * d <= n` stops at d = √n. Avoid `d <= sqrt(n)` inside the loop condition to prevent floating-point precision issues and repeated function calls.',
  },
  {
    id: 'o-n',
    notation: 'O(n)',
    name: 'Linear Time',
    badgeColor: 'sky',
    rating: 'Fast',
    maxN1Sec: 'n ≤ 10⁷ – 10⁸',
    analogy: 'Reading every page of a book from page 1 to page n to find a specific quote.',
    explanation:
      'Work grows directly in proportion to input size n. Every element is visited a constant number of times (once, twice, etc.). Note that Two Pointers and Sliding Window also run in O(n) even though they have nested-looking while loops!',
    visualKind: 'linear',
    commonAlgorithms: [
      'Linear Search / Find Min & Max',
      'Kadane’s Algorithm (Maximum Subarray Sum)',
      'Two Pointers & Sliding Window (each pointer moves at most n times)',
      'Prefix Sum construction',
      'BFS / DFS on a tree (V nodes, V-1 edges)',
      'Counting Sort / Radix Sort (when range k = O(n))',
    ],
    sampleOps: { n10: '10', n100: '100', n1k: '1,000', n100k: '100,000' },
    codeTitle: 'O(n) Kadane’s Algorithm & Sliding Window (C++)',
    code: `// 1. Kadane's Algorithm: O(n)
int maxSubArray(const vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        cur = max(nums[i], cur + nums[i]);
        best = max(best, cur);
    }
    return best;
}

// 2. Sliding Window (Longest subarray with sum <= k): O(n)!
int longestSubarray(const vector<int>& arr, int k) {
    int left = 0, sum = 0, ans = 0;
    for (int right = 0; right < (int)arr.size(); right++) {
        sum += arr[right];
        while (sum > k) {
            sum -= arr[left++]; // left advances at most n times TOTAL
        }
        ans = max(ans, right - left + 1);
    }
    return ans;
}`,
    codeWalkthrough:
      'Even though `longestSubarray` has a `while` inside a `for`, `left` only increments and never resets. Total increments of `left` + `right` ≤ 2n → strictly O(n).',
  },
  {
    id: 'o-nloglogn',
    notation: 'O(n log log n)',
    name: 'Sieve Quasi-Linear Time',
    badgeColor: 'sky',
    rating: 'Fast',
    maxN1Sec: 'n ≤ 10⁷',
    analogy: 'Crossing out multiples of primes on a number grid—each prime crosses out fewer and fewer numbers.',
    explanation:
      'Slightly slower than O(n) and faster than O(n log n). Famous for the Sieve of Eratosthenes because the sum of reciprocals of primes up to n is ln(ln(n)).',
    visualKind: 'nloglogn',
    commonAlgorithms: ['Sieve of Eratosthenes (all primes up to n)', 'Smallest Prime Factor (SPF) precomputation'],
    sampleOps: { n10: '~12', n100: '~150', n1k: '~1,900', n100k: '~240,000' },
    codeTitle: 'O(n log log n) Sieve of Eratosthenes (C++)',
    code: `vector<bool> sieve(int n) {
    vector<bool> isPrime(n + 1, true);
    isPrime[0] = isPrime[1] = false;
    for (int p = 2; p * p <= n; p++) {
        if (isPrime[p]) {
            for (int mult = p * p; mult <= n; mult += p) {
                isPrime[mult] = false;
            }
        }
    }
    return isPrime;
}`,
    codeWalkthrough:
      'Total inner loop executions = n/2 + n/3 + n/5 + n/7 + ... = n · Σ(1/p for p ≤ √n) = O(n log log n).',
  },
  {
    id: 'o-nlogn',
    notation: 'O(n log n)',
    name: 'Linearithmic Time',
    badgeColor: 'indigo',
    rating: 'Good',
    maxN1Sec: 'n ≤ 10⁵ – 10⁶',
    analogy: 'Sorting a deck of cards by splitting it in half repeatedly, sorting each half, and merging them back together.',
    explanation:
      'The gold standard for general comparison-based sorting and divide-and-conquer algorithms. Performs log n levels of work where each level does O(n) total work.',
    visualKind: 'linearithmic',
    commonAlgorithms: [
      'Merge Sort, Heap Sort, std::sort (Introsort), Quick Sort (average)',
      'Divide & Conquer (Count Inversions, Closest Pair of Points)',
      'Building & querying n items in Segment Tree / Fenwick Tree',
      'Kruskal’s MST: O(E log E)',
      'Fast Fourier Transform (FFT)',
    ],
    sampleOps: { n10: '~33', n100: '~664', n1k: '~10,000', n100k: '~1.66 × 10⁶' },
    codeTitle: 'O(n log n) Merge Sort (C++)',
    code: `void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(arr, l, mid);      // T(n/2)
    mergeSort(arr, mid + 1, r);  // T(n/2)
    // Merge two sorted halves in O(r - l + 1)
    vector<int> tmp;
    int i = l, j = mid + 1;
    while (i <= mid && j <= r)
        tmp.push_back(arr[i] <= arr[j] ? arr[i++] : arr[j++]);
    while (i <= mid) tmp.push_back(arr[i++]);
    while (j <= r) tmp.push_back(arr[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) arr[l + k] = tmp[k];
}`,
    codeWalkthrough:
      'Recurrence T(n) = 2T(n/2) + O(n). The recursion tree has log₂(n) levels, and each level merges a total of n elements → O(n log n).',
  },
  {
    id: 'o-nsqrtn',
    notation: 'O(n √n)',
    name: 'N Root N Time',
    badgeColor: 'indigo',
    rating: 'Good',
    maxN1Sec: 'n ≤ 10⁵ (with small constant)',
    analogy: 'Dividing an array of n items into √n buckets so range queries skip whole blocks at once.',
    explanation:
      'Faster than O(n²) when O(n log n) is hard to achieve (e.g., offline range queries or heavy-light / triangle counting in graphs). For n = 10⁵, n√n ≈ 3.16 × 10⁷.',
    visualKind: 'nsqrtn',
    commonAlgorithms: [
      'Mo’s Algorithm for offline range queries: O((n + q)√n)',
      'Square Root Decomposition for range updates/queries',
      'Counting triangles in a graph: O(E √E)',
    ],
    sampleOps: { n10: '~32', n100: '1,000', n1k: '~31,622', n100k: '~3.16 × 10⁷' },
    codeTitle: 'O(n √n) Sqrt Decomposition Query (C++)',
    code: `// Precompute block sums of size B = sqrt(n) in O(n)
// Query sum in [L, R] in O(√n) per query -> n queries = O(n√n)
int queryRange(const vector<int>& arr, const vector<int>& blockSum, int B, int L, int R) {
    int sum = 0;
    while (L <= R && L % B != 0) sum += arr[L++]; // Left partial block
    while (L + B - 1 <= R) {                     // Whole blocks
        sum += blockSum[L / B];
        L += B;
    }
    while (L <= R) sum += arr[L++];              // Right partial block
    return sum;
}`,
    codeWalkthrough:
      'Each query touches at most B elements on the left, n/B whole blocks, and B elements on the right. Choosing B = √n balances this to O(√n) per query, or O(n√n) for n queries.',
  },
  {
    id: 'o-n2',
    notation: 'O(n²)',
    name: 'Quadratic Time',
    badgeColor: 'amber',
    rating: 'Fair',
    maxN1Sec: 'n ≤ 2,000 – 5,000',
    analogy: 'Shaking hands with every person in a room of n people (each of n people shakes n-1 hands).',
    explanation:
      'Commonly arises from two nested loops over the same input of size n, or filling an n × n Dynamic Programming table. Passes easily for n ≤ 2,000, but causes TLE at n = 10⁵ (10¹⁰ ops).',
    visualKind: 'quadratic',
    commonAlgorithms: [
      'Bubble Sort, Selection Sort, Insertion Sort (worst/average)',
      'All-pairs comparison / Naive 2-Sum',
      '2D Matrix / Grid traversal of size n × n',
      'DP tables like Longest Common Subsequence (LCS) & Edit Distance',
    ],
    sampleOps: { n10: '100', n100: '10,000', n1k: '1,000,000', n100k: '10¹⁰ (TLE!)' },
    codeTitle: 'O(n²) Insertion Sort & All-Pairs Loop (C++)',
    code: `// 1. Insertion Sort: O(n²) worst case, O(n) best case (already sorted)
void insertionSort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

// 2. Triangular Nested Loop: 1 + 2 + ... + (n-1) = n(n-1)/2 -> O(n²)
int countPairs(const vector<int>& arr, int target) {
    int cnt = 0, n = (int)arr.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (arr[i] + arr[j] == target) cnt++;
    return cnt;
}`,
    codeWalkthrough:
      'Even when the inner loop starts at `i + 1` instead of `0`, the total iterations are (n-1) + (n-2) + ... + 1 = n(n-1)/2 = (n² - n)/2, which simplifies to O(n²).',
  },
  {
    id: 'o-n3',
    notation: 'O(n³)',
    name: 'Cubic Time',
    badgeColor: 'orange',
    rating: 'Slow',
    maxN1Sec: 'n ≤ 400 – 500',
    analogy: 'Checking every possible triplet of items, or multiplying two n × n matrices row-by-column.',
    explanation:
      'Three nested loops over size n. Acceptable only when n ≤ 400–500 (since 500³ = 1.25 × 10⁸).',
    visualKind: 'cubic',
    commonAlgorithms: [
      'Floyd-Warshall All-Pairs Shortest Path: O(V³)',
      'Standard Matrix Multiplication: O(n³)',
      'Matrix Chain Multiplication (MCM) DP: O(n³)',
      'Naive 3-Sum (triplets): O(n³)',
    ],
    sampleOps: { n10: '1,000', n100: '10⁶', n1k: '10⁹ (TLE!)', n100k: '10¹⁵ (TLE!)' },
    codeTitle: 'O(n³) Floyd-Warshall Shortest Paths (C++)',
    code: `void floydWarshall(vector<vector<int>>& dist, int V) {
    const int INF = 1e9;
    for (int k = 0; k < V; k++) {         // Intermediate node
        for (int i = 0; i < V; i++) {     // Source
            for (int j = 0; j < V; j++) { // Destination
                if (dist[i][k] < INF && dist[k][j] < INF) {
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
                }
            }
        }
    }
}`,
    codeWalkthrough:
      'Three nested loops each running V times execute the inner relaxation check V × V × V = V³ times.',
  },
  {
    id: 'o-nk',
    notation: 'O(nᵏ)',
    name: 'Polynomial Time (k ≥ 4)',
    badgeColor: 'orange',
    rating: 'Slow',
    maxN1Sec: 'n ≤ 50 (for k=4)',
    analogy: 'Testing every k-tuple combination from a list of n elements.',
    explanation:
      'General polynomial time with k nested loops. Considered "tractable" in complexity theory (class P), though practically usable only for tiny n when k ≥ 4.',
    visualKind: 'polynomial',
    commonAlgorithms: ['Brute-force k-Sum (e.g., 4-Sum naive O(n⁴))', 'Naive k-clique detection in graphs: O(Vᵏ)'],
    sampleOps: { n10: '10⁴ (k=4)', n100: '10⁸ (k=4)', n1k: '10¹² (k=4)', n100k: '10²⁰ (k=4)' },
    codeTitle: 'O(n⁴) Brute-Force 4-Sum (C++)',
    code: `bool hasFourSum(const vector<int>& a, int target) {
    int n = (int)a.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                for (int l = k + 1; l < n; l++)
                    if (a[i] + a[j] + a[k] + a[l] == target) return true;
    return false;
}`,
    codeWalkthrough:
      'Four nested loops choose C(n, 4) ≈ n⁴ / 24 quadruplets → O(n⁴). Can be optimized to O(n³) with two pointers or O(n²) with pair-sum hashing.',
  },
  {
    id: 'o-2n',
    notation: 'O(2ⁿ)',
    name: 'Exponential Time (Binary)',
    badgeColor: 'rose',
    rating: 'Very Slow',
    maxN1Sec: 'n ≤ 20 – 25',
    analogy: 'A family tree where every person has 2 children, doubling the number of descendants at every generation.',
    explanation:
      'Every +1 increase in n DOUBLES the work! Happens when a recursive function makes 2 branches at each step (e.g., Pick / Not-Pick subsets). At n = 30, 2³⁰ ≈ 10⁹ (TLE).',
    visualKind: 'exponential',
    commonAlgorithms: [
      'Naive Recursive Fibonacci (actually O(1.618ⁿ), bounded by O(2ⁿ))',
      'Generating all Subsets / Power Set',
      '0/1 Knapsack without memoization',
      'Bitmask DP: O(n · 2ⁿ) or O(2ⁿ)',
    ],
    sampleOps: { n10: '1,024', n100: '1.26 × 10³⁰', n1k: '10³⁰¹', n100k: '∞ (heat death)' },
    codeTitle: 'O(2ⁿ) Subsets & Naive Fibonacci (C++)',
    code: `// 1. All Subsets (Pick / Not-Pick): O(2ⁿ) leaves
void subsets(int idx, vector<int>& nums, vector<int>& cur, vector<vector<int>>& ans) {
    if (idx == (int)nums.size()) {
        ans.push_back(cur); // O(n) copy -> total O(n * 2ⁿ)
        return;
    }
    subsets(idx + 1, nums, cur, ans);       // Exclude
    cur.push_back(nums[idx]);
    subsets(idx + 1, nums, cur, ans);       // Include
    cur.pop_back();
}

// 2. Naive Fibonacci: T(n) = T(n-1) + T(n-2) -> O(φⁿ) ≈ O(1.618ⁿ) ⊂ O(2ⁿ)
long long fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    codeWalkthrough:
      'Each recursive call spawns 2 child calls of size n-1, creating a binary tree of height n with 2ⁿ leaf nodes.',
  },
  {
    id: 'o-kn',
    notation: 'O(kⁿ)',
    name: 'Base-k Exponential Time',
    badgeColor: 'rose',
    rating: 'Exponential',
    maxN1Sec: 'n ≤ 12 – 15 (for k=3,4)',
    analogy: 'Trying to crack a k-letter alphabet password of length n by brute force.',
    explanation:
      'Occurs in backtracking when each of the n steps has k choices (e.g., 4 directions in a grid, or 9 digits in Sudoku).',
    visualKind: 'kexp',
    commonAlgorithms: [
      'Word Search / Rat in a Maze (4 directions → O(3^L) or O(4^L))',
      'Sudoku Solver (9^(empty cells) worst case)',
      'Letter Combinations of a Phone Number: O(4ⁿ)',
    ],
    sampleOps: { n10: '59,049 (k=3)', n100: '5.15 × 10⁴⁷', n1k: '∞', n100k: '∞' },
    codeTitle: 'O(4ⁿ) Phone Keypad Combinations (C++)',
    code: `void dfs(int idx, const string& digits, const vector<string>& map,
         string& cur, vector<string>& res) {
    if (idx == (int)digits.size()) {
        res.push_back(cur);
        return;
    }
    for (char ch : map[digits[idx] - '0']) { // Up to 4 choices per digit
        cur.push_back(ch);
        dfs(idx + 1, digits, map, cur, res);
        cur.pop_back();
    }
}`,
    codeWalkthrough:
      'Since digits 7 and 9 have 4 letters, each of the n positions branches up to 4 ways → O(4ⁿ) leaves (and O(n · 4ⁿ) including string copying).',
  },
  {
    id: 'o-nfact',
    notation: 'O(n!)',
    name: 'Factorial Time',
    badgeColor: 'purple',
    rating: 'Exponential',
    maxN1Sec: 'n ≤ 10 – 11',
    analogy: 'Arranging n books on a shelf in every possible order.',
    explanation:
      'One of the fastest-growing complexities encountered in DSA. At n = 10, 10! = 3,628,800. At n = 13, 13! ≈ 6.2 × 10⁹ (immediate TLE).',
    visualKind: 'factorial',
    commonAlgorithms: [
      'Generating all Permutations of n elements: O(n · n!)',
      'N-Queens Problem (upper bound O(n!))',
      'Travelling Salesperson Problem (TSP) brute force: O(n!)',
    ],
    sampleOps: { n10: '3,628,800', n100: '9.3 × 10¹⁵⁷', n1k: '∞', n100k: '∞' },
    codeTitle: 'O(n · n!) Generate All Permutations (C++)',
    code: `void permute(int idx, vector<int>& nums, vector<vector<int>>& ans) {
    if (idx == (int)nums.size()) {
        ans.push_back(nums); // O(n) copy at each of n! leaves
        return;
    }
    for (int i = idx; i < (int)nums.size(); i++) {
        swap(nums[idx], nums[i]);
        permute(idx + 1, nums, ans);
        swap(nums[idx], nums[i]); // Backtrack
    }
}`,
    codeWalkthrough:
      'At depth 0 there are n choices, depth 1 has n-1 choices, ..., depth n-1 has 1 choice → n × (n-1) × ... × 1 = n! leaf permutations.',
  },
  {
    id: 'o-ackermann',
    notation: 'O(α(n))',
    name: 'Inverse Ackermann Time',
    badgeColor: 'emerald',
    rating: 'Optimal',
    maxN1Sec: 'Unlimited (∞)',
    analogy: 'So flat it is indistinguishable from O(1) for every atom in the observable universe.',
    explanation:
      'α(n) is the inverse of the Ackermann function. For any realistic input size (even n = 10⁸⁰, the number of atoms in the universe), α(n) ≤ 4! Achieved by Disjoint Set Union (DSU) with both Path Compression and Union by Rank/Size.',
    visualKind: 'ackermann',
    commonAlgorithms: ['Disjoint Set Union (DSU) find() and union() with Path Compression + Union by Rank'],
    sampleOps: { n10: '≤ 4', n100: '≤ 4', n1k: '≤ 4', n100k: '≤ 4' },
    codeTitle: 'O(α(n)) Amortized Disjoint Set Union (C++)',
    code: `struct DSU {
    vector<int> parent, sz;
    DSU(int n) : parent(n), sz(n, 1) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        // Path Compression flattens the tree
        return parent[x] == x ? x : parent[x] = find(parent[x]);
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        // Union by Size keeps trees shallow
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a;
        sz[a] += sz[b];
        return true;
    }
};`,
    codeWalkthrough:
      'Combining Path Compression (`parent[x] = find(parent[x])`) with Union by Size/Rank guarantees m operations take O(m · α(n)) total time—practically O(1) per operation.',
  },
];

export const CONSTRAINTS_GUIDE: ConstraintRule[] = [
  {
    constraint: 'n ≤ 10 – 11',
    maxOps: '10! ≈ 3.6 × 10⁶',
    targetComplexity: 'O(n!), O(n⁶)',
    typicalAlgorithms: 'Permutations, N-Queens, TSP Brute Force',
  },
  {
    constraint: 'n ≤ 20 – 22',
    maxOps: '2²⁰ ≈ 10⁶, 20·2²⁰ ≈ 2×10⁷',
    targetComplexity: 'O(2ⁿ), O(n · 2ⁿ)',
    typicalAlgorithms: 'Subsets, Backtracking, Bitmask DP',
  },
  {
    constraint: 'n ≤ 100',
    maxOps: '100³ = 10⁶, 100⁴ = 10⁸',
    targetComplexity: 'O(n³) or O(n⁴)',
    typicalAlgorithms: 'Floyd-Warshall, MCM DP, 4-Sum',
  },
  {
    constraint: 'n ≤ 400 – 500',
    maxOps: '500³ = 1.25 × 10⁸',
    targetComplexity: 'O(n³)',
    typicalAlgorithms: 'All-Pairs Shortest Path, 3-Sum Naive',
  },
  {
    constraint: 'n ≤ 2,000 – 5,000',
    maxOps: '5000² = 2.5 × 10⁷',
    targetComplexity: 'O(n²)',
    typicalAlgorithms: '2D DP (LCS, Knapsack), Bubble/Insertion Sort',
  },
  {
    constraint: 'n ≤ 10⁵',
    maxOps: '10⁵ log₂(10⁵) ≈ 1.7 × 10⁶',
    targetComplexity: 'O(n log n) or O(n √n)',
    typicalAlgorithms: 'Sorting, Binary Search + Greedy, Segment Tree, Mo’s Algo',
  },
  {
    constraint: 'n ≤ 10⁶ – 10⁷',
    maxOps: '10⁷',
    targetComplexity: 'O(n) or O(n log log n)',
    typicalAlgorithms: 'Two Pointers, Sliding Window, Kadane, Sieve, Hashing',
  },
  {
    constraint: 'n ≤ 10¹² – 10¹⁴',
    maxOps: '√(10¹⁴) = 10⁷',
    targetComplexity: 'O(√n)',
    typicalAlgorithms: 'Primality Test, Divisor Enumeration',
  },
  {
    constraint: 'n ≤ 10¹⁸',
    maxOps: 'log₂(10¹⁸) ≈ 60',
    targetComplexity: 'O(log n) or O(1)',
    typicalAlgorithms: 'Binary Search on Answer, Binary Exponentiation, Math Formula',
  },
];

export const RECURRENCE_METHODS = [
  {
    title: 'Master Theorem: T(n) = a · T(n / b) + f(n)',
    summary:
      'Applies to divide-and-conquer recurrences where a ≥ 1 (subproblems) and b > 1 (shrink factor). Compare f(n) against n^(log_b a):',
    cases: [
      {
        name: 'Case 1 (Leaves Dominate)',
        condition: 'f(n) = O(n^(log_b a - ε)) for some ε > 0',
        result: 'T(n) = Θ(n^(log_b a))',
        example: 'T(n) = 4T(n/2) + n → log₂4 = 2, f(n)=n < n² → Θ(n²)',
      },
      {
        name: 'Case 2 (Balanced Work)',
        condition: 'f(n) = Θ(n^(log_b a) · log^k n)',
        result: 'T(n) = Θ(n^(log_b a) · log^(k+1) n)',
        example: 'Merge Sort: T(n) = 2T(n/2) + n → log₂2 = 1, k=0 → Θ(n log n)',
      },
      {
        name: 'Case 3 (Root Dominates)',
        condition: 'f(n) = Ω(n^(log_b a + ε)) and a·f(n/b) ≤ c·f(n)',
        result: 'T(n) = Θ(f(n))',
        example: 'T(n) = 2T(n/2) + n² → f(n)=n² > n¹ → Θ(n²)',
      },
    ],
  },
  {
    title: 'Common Recurrences Quick Reference',
    summary: 'Memorizing these patterns lets you determine recursive complexities in seconds:',
    cases: [
      { name: 'T(n) = T(n/2) + O(1)', condition: '1 branch, half size', result: 'O(log n)', example: 'Binary Search' },
      { name: 'T(n) = T(n-1) + O(1)', condition: '1 branch, -1 size', result: 'O(n)', example: 'Factorial / Linear Recursion' },
      { name: 'T(n) = T(n-1) + O(n)', condition: '1 branch, linear work', result: 'O(n²)', example: 'Recursive Selection Sort' },
      { name: 'T(n) = 2T(n/2) + O(1)', condition: '2 branches, half size', result: 'O(n)', example: 'Tree Traversal / Build Heap' },
      { name: 'T(n) = 2T(n/2) + O(n)', condition: '2 branches, linear merge', result: 'O(n log n)', example: 'Merge Sort' },
      { name: 'T(n) = 2T(n-1) + O(1)', condition: '2 branches, -1 size', result: 'O(2ⁿ)', example: 'Tower of Hanoi / Subsets' },
    ],
  },
];

export const AMORTIZED_EXAMPLES = [
  {
    title: 'Dynamic Array (std::vector::push_back)',
    amortized: 'O(1) amortized',
    worstSingle: 'O(n) single resize',
    explanation:
      'When capacity is full, vector allocates a 2× larger array and copies n elements. Across n insertions, copies happen at sizes 1, 2, 4, 8, ..., n/2. Total copies = 1 + 2 + 4 + ... + n ≈ 2n. Dividing 2n total work by n insertions = O(1) per push_back!',
  },
  {
    title: 'Queue Using Two Stacks',
    amortized: 'O(1) amortized',
    worstSingle: 'O(n) single pop/peek',
    explanation:
      'Push always goes to s1 in O(1). When s2 is empty on pop(), we transfer all elements from s1 to s2. Each element is pushed to s1 once, moved to s2 once, and popped once (at most 3 ops per element) → O(1) amortized.',
  },
  {
    title: 'Monotonic Stack (Next Greater Element)',
    amortized: 'O(1) amortized per element (O(n) total)',
    worstSingle: 'O(n) single iteration',
    explanation:
      'Even though there is a `while` loop inside the `for` loop, each element is pushed onto the stack once and popped at most once. Total stack operations ≤ 2n → O(n) overall.',
  },
];

export const MULTI_VAR_COMPLEXITIES = [
  { domain: 'Graph (Adjacency List)', complexity: 'O(V + E)', note: 'BFS, DFS, Topological Sort (Kahn’s). Visits each vertex V and edge E once.' },
  { domain: 'Graph (Dijkstra + Min-Heap)', complexity: 'O((V + E) log V) or O(E log V)', note: 'Each edge relaxation can push to priority_queue of size ≤ E.' },
  { domain: 'Graph (Bellman-Ford)', complexity: 'O(V · E)', note: 'Relaxes all E edges V - 1 times.' },
  { domain: 'Graph (Adjacency Matrix)', complexity: 'O(V²)', note: 'Checking all neighbors of V vertices scans V² cells.' },
  { domain: 'Strings (KMP / Z-Algo)', complexity: 'O(N + M)', note: 'Pattern of length M in text of length N.' },
  { domain: '0/1 Knapsack DP (Pseudo-Poly)', complexity: 'O(N · W)', note: 'Polynomial in value W, NOT bit-length log₂(W) (exponential in input bits!).' },
  { domain: 'Multiple Independent Arrays', complexity: 'O(A + B) or O(A · B)', note: 'Never merge two independent variables A and B into O(n)!' },
];

export const COMMON_PITFALLS: PitfallItem[] = [
  {
    title: 'String Concatenation in a Loop (Hidden O(n²))',
    badCode: `string s = "";
for (int i = 0; i < n; i++) {
    s = s + 'a'; // Copies entire string s each time -> O(n²)!
}`,
    goodCode: `string s = "";
for (int i = 0; i < n; i++) {
    s += 'a'; // or s.push_back('a') -> O(1) amortized, O(n) total!
}`,
    why: '`s = s + ch` creates a brand new copy of `s` of length `i` on every iteration: 1 + 2 + ... + n = O(n²). `s += ch` or `push_back` mutates in-place.',
  },
  {
    title: 'Passing Vector by Value in Loops / Recursion',
    badCode: `int helper(vector<int> arr, int idx) { // Copies entire vector -> O(n) per call!
    if (idx == arr.size()) return 0;
    return arr[idx] + helper(arr, idx + 1); // Total O(n²)!
}`,
    goodCode: `int helper(const vector<int>& arr, int idx) { // Reference -> O(1) per call!
    if (idx == (int)arr.size()) return 0;
    return arr[idx] + helper(arr, idx + 1); // Total O(n)!
}`,
    why: 'Passing `vector<int>` by value duplicates all n elements at every call frame, turning an O(n) recursion into O(n²).',
  },
  {
    title: 'unordered_map Worst-Case O(n) Hash Collisions',
    badCode: `unordered_map<int, int> mp;
for (int x : arr) mp[x]++; // Can degrade to O(n²) on adversarial anti-hash tests!`,
    goodCode: `// Either use std::map (guaranteed O(log n)) or custom splitmix64 hash
unordered_map<int, int> mp;
mp.reserve(arr.size());`,
    why: 'Standard `unordered_map` is O(1) average, but O(n) worst-case when keys collide into the same bucket (common in Codeforces hacks).',
  },
];
