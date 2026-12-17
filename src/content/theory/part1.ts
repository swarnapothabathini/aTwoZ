import type { TheoryModule } from '../../types/dsa';

export const THEORY_PART_1: Record<string, TheoryModule> = {
  basics: {
    topicId: 'basics',
    introduction: {
      en: 'Every strong DSA journey begins with mastering how a programming language executes instructions, how to measure algorithm efficiency (Big-O), and how to use basic mathematics and hashing.',
      te: 'ప్రతి బలమైన DSA ప్రయాణం ఒక programming language ఎలా పనిచేస్తుందో, algorithm వేగాన్ని (Big-O) ఎలా కొలుస్తారో, మరియు basic maths & hashing ఎలా వాడాలో నేర్చుకోవడంతో మొదలవుతుంది.',
    },
    definition: {
      en: 'Foundational programming concepts—data types, loops, functions (pass by value/reference), asymptotic complexity analysis, elementary number theory, and frequency hashing—form the toolkit used in every advanced algorithm.',
      te: 'Data types, loops, functions (pass by value/reference), asymptotic complexity విశ్లేషణ, basic number theory మరియు frequency hashing—ఇవన్నీ ప్రతి advanced algorithm లో ఉపయోగించే ప్రాథమిక సాధనాలు.',
    },
    whyNeeded: {
      en: 'Without understanding time and space complexity or pass-by-reference in C++, even a logically correct solution will hit Time Limit Exceeded (TLE) or Memory Limit Exceeded (MLE) in coding interviews.',
      te: 'Time & space complexity లేదా C++ లో pass-by-reference తెలియకపోతే, logic సరైనదైనా interviews లో Time Limit Exceeded (TLE) వస్తుంది.',
    },
    realWorldAnalogy: {
      en: 'Think of Big-O like comparing travel modes: walking (O(n)) vs taking an express train (O(log n)). For 10 meters both feel fast, but for 1,000 kilometers the difference is massive.',
      te: 'Big-O ను ప్రయాణ సాధనాలతో పోల్చవచ్చు: నడక (O(n)) vs ఎక్స్‌ప్రెస్ రైలు (O(log n)). 10 మీటర్లకు రెండూ ఒకేలా అనిపిస్తాయి, కానీ 1,000 కిలోమీటర్లకు తేడా చాలా పెద్దది.',
    },
    howItWorks: {
      en: 'We count how the number of basic operations scales with input size n. Constants and lower-order terms are dropped so we can compare algorithms fairly across different machines.',
      te: 'Input size n పెరిగేకొద్దీ basic operations సంఖ్య ఎలా పెరుగుతుందో లెక్కిస్తాము. వివిధ computers మధ్య న్యాయంగా పోల్చడానికి constants ను వదిలేస్తాము.',
    },
    internalWorking: {
      en: 'In C++, local variables live on the Call Stack (fast, limited ~1-8 MB), while large vectors/arrays allocate memory on the Heap. Passing a vector by value copies all elements in O(n), whereas passing by reference (&) passes only the address in O(1).',
      te: 'C++ లో local variables Call Stack పై ఉంటాయి, పెద్ద vectors Heap లో memory తీసుకుంటాయి. Vector ను value ద్వారా pass చేస్తే O(n) copy జరుగుతుంది, కానీ reference (&) ద్వారా pass చేస్తే O(1) లో address మాత్రమే వెళ్తుంది.',
    },
    memoryRepresentation: {
      en: 'int takes 4 bytes (32 bits, range ~ -2×10^9 to +2×10^9), long long takes 8 bytes (range ~ ±9×10^18), char takes 1 byte, and bool takes 1 byte.',
      te: 'int 4 bytes (సుమారు ±2×10^9 వరకు), long long 8 bytes (సుమారు ±9×10^18 వరకు), char 1 byte, మరియు bool 1 byte memory తీసుకుంటాయి.',
    },
    terminology: [
      { term: 'Time Complexity', meaning: { en: 'Rate of growth of operations as input size n grows.', te: 'Input size n పెరిగేకొద్దీ operations పెరిగే రేటు.' } },
      { term: 'Auxiliary Space', meaning: { en: 'Extra memory used by the algorithm apart from the input.', te: 'Input కాకుండా algorithm అదనంగా వాడే memory.' } },
      { term: 'Pass by Reference (&)', meaning: { en: 'Passing a variable alias so modifications affect the original without copying.', te: 'Copy చేయకుండా నేరుగా అసలు variable ను function లోకి పంపడం.' } },
      { term: 'Modulo (%)', meaning: { en: 'Remainder after integer division; used to extract digits and keep large numbers within bounds.', te: 'భాగాహారం తర్వాత వచ్చే శేషం; digits వేరు చేయడానికి మరియు పెద్ద సంఖ్యలను అదుపులో ఉంచడానికి వాడతారు.' } },
    ],
    cppSyntax: `#include <bits/stdc++.h>
using namespace std;

// Pass by reference avoids O(n) copy
void doubleElements(vector<int>& arr) {
    for (int& x : arr) x *= 2;
}`,
    basicImplementation: {
      title: 'Euclidean GCD & Digit Extraction in C++',
      code: `#include <iostream>
using namespace std;

int gcd(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}

int countDigits(int n) {
    if (n == 0) return 1;
    int cnt = 0;
    while (n > 0) {
        cnt++;
        n /= 10;
    }
    return cnt;
}`,
      explanation: {
        en: 'Euclidean algorithm repeatedly replaces (a, b) with (b, a % b) until b becomes 0, finding GCD in O(log(min(a, b))) time.',
        te: 'Euclidean పద్ధతిలో b సున్నా అయ్యే వరకు (a, b) ను (b, a % b) తో మారుస్తూ O(log(min(a, b))) సమయంలో GCD కనుగొంటాము.',
      },
    },
    visualType: 'basics',
    stepByStepExamples: [
      {
        title: { en: 'Finding GCD(48, 18)', te: 'GCD(48, 18) కనుగొనడం' },
        input: 'a = 48, b = 18',
        steps: [
          { en: 'Step 1: 48 % 18 = 12 → (a, b) becomes (18, 12)', te: 'దశ 1: 48 % 18 = 12 → (18, 12)' },
          { en: 'Step 2: 18 % 12 = 6 → (a, b) becomes (12, 6)', te: 'దశ 2: 18 % 12 = 6 → (12, 6)' },
          { en: 'Step 3: 12 % 6 = 0 → (a, b) becomes (6, 0). Stop and return 6.', te: 'దశ 3: 12 % 6 = 0 → (6, 0). సమాధానం 6.' },
        ],
        output: '6',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: '1-Second Rule & Constraints Guide', te: '1-Second నియమం & Constraints మార్గదర్శి' },
        content: {
          en: 'Online judges execute ~10^8 simple operations per second. If n ≤ 10^5, an O(n^2) solution (~10^10 ops) will TLE; you need O(n log n) or O(n). If n ≤ 20, O(2^n) or O(n!) backtracking is acceptable.',
          te: 'Online judges సెకనుకు సుమారు 10^8 operations చేస్తాయి. n ≤ 10^5 అయితే O(n^2) TLE అవుతుంది; O(n log n) లేదా O(n) కావాలి. n ≤ 20 అయితే O(2^n) పనిచేస్తుంది.',
        },
      },
      {
        title: { en: 'Frequency Hashing Basics', te: 'Frequency Hashing ప్రాథమికాలు' },
        content: {
          en: 'Instead of scanning the array for every query in O(n), pre-compute counts in an array (when values <= 10^6) or unordered_map<int, int> so each lookup takes O(1) average time.',
          te: 'ప్రతి query కి array మొత్తం వెతకకుండా, ముందే frequency array లేదా unordered_map లో counts store చేస్తే ప్రతి lookup సగటున O(1) లో పూర్తవుతుంది.',
        },
      },
      {
        title: { en: 'Modular Arithmetic & Binary Exponentiation', te: 'Modular Arithmetic & Binary Exponentiation' },
        content: {
          en: 'To prevent overflow when answers grow huge, compute `(a + b) % M = ((a % M) + (b % M)) % M` and `(a * b) % M = ((a % M) * (b % M)) % M` (commonly `M = 10^9 + 7`). Binary Exponentiation computes `a^b % M` in O(log b) by squaring `a` and halving `b` each step.',
          te: 'పెద్ద సంఖ్యలలో overflow కాకుండా `M = 10^9 + 7` తో modulo చేస్తాము. Binary Exponentiation `a^b % M` ను O(log b) లో లెక్కిస్తుంది.',
        },
      },
      {
        title: { en: 'Sieve of Eratosthenes & Prime Factorization', te: 'Sieve of Eratosthenes & Prime Factorization' },
        content: {
          en: 'To find all primes up to N, mark multiples of each prime `p` starting from `p * p` in `isPrime[0..N]`. This runs in O(N log log N) time! Prime factorization of a single number `n` takes O(√n) by dividing out factors `d` from 2 up to `√n`.',
          te: 'N వరకు ఉన్న అన్ని ప్రధాన సంఖ్యలను (primes) కనుగొనడానికి Sieve of Eratosthenes O(N log log N) లో పనిచేస్తుంది.',
        },
      },
    ],
    applications: [
      { en: 'Estimating whether a solution will pass within time limits before coding.', te: 'Code రాసే ముందే solution time limit లోపు pass అవుతుందో లేదో అంచనా వేయడం.' },
      { en: 'Modular arithmetic in cryptography and competitive programming.', te: 'Cryptography మరియు competitive programming లో modular arithmetic.' },
    ],
    advantages: [
      { en: 'Prevents integer overflow and TLE bugs early.', te: 'Integer overflow మరియు TLE లోపాలను ముందే నివారిస్తుంది.' },
    ],
    disadvantages: [
      { en: 'Big-O ignores constant factors, which can still matter for huge constants.', te: 'Big-O constant factors ను పట్టించుకోదు, కొన్నిసార్లు అవి ప్రభావం చూపుతాయి.' },
    ],
    timeComplexity: [
      { operation: 'Euclidean GCD', best: 'O(1)', average: 'O(log(min(a,b)))', worst: 'O(log(min(a,b)))' },
      { operation: 'Prime Check (√n)', best: 'O(1)', average: 'O(√n)', worst: 'O(√n)' },
      { operation: 'Hash Map Lookup', best: 'O(1)', average: 'O(1)', worst: 'O(n)' },
    ],
    spaceComplexity: {
      en: 'Iterative math functions use O(1) auxiliary space; frequency hashing uses O(U) where U is the number of distinct elements.',
      te: 'Iterative math functions O(1) auxiliary space తీసుకుంటాయి; frequency hashing O(U) (U = distinct elements) తీసుకుంటుంది.',
    },
    commonMistakes: [
      { en: 'Using int instead of long long when multiplying two 10^5 numbers (10^10 overflows 32-bit int).', te: 'రెండు 10^5 సంఖ్యలను గుణించేటప్పుడు int వాడటం (10^10 int లో పట్టదు, long long వాడాలి).' },
      { en: 'Passing large vectors by value in recursive or loop calls.', te: 'పెద్ద vectors ను reference (&) లేకుండా pass చేయడం.' },
    ],
    interviewConcepts: [
      { en: 'Distinguishing Auxiliary Space vs Total Space Complexity.', te: 'Auxiliary Space మరియు Total Space మధ్య తేడా.' },
      { en: 'Why unordered_map has O(1) average but O(n) worst-case lookup (hash collisions).', te: 'unordered_map కు సగటున O(1) కానీ worst-case లో O(n) ఎందుకు అవుతుంది.' },
    ],
    faqs: [
      {
        q: { en: 'Should I use #include <bits/stdc++.h> in interviews?', te: 'Interviews లో #include <bits/stdc++.h> వాడవచ్చా?' },
        a: { en: 'It works in GCC/competitive coding, but in production or some interviews, including specific headers like <vector>, <unordered_map>, <algorithm> is cleaner.', te: 'Competitive coding లో పనిచేస్తుంది, కానీ interviews లో <vector>, <algorithm> వంటి specific headers వాడటం మంచి పద్ధతి.' },
      },
    ],
  },

  sorting: {
    topicId: 'sorting',
    introduction: {
      en: 'Sorting arranges elements in a specific order (ascending or descending). Many harder algorithms—like Binary Search, Two Pointers, and Greedy Intervals—rely on data being sorted first.',
      te: 'Sorting అంటే elements ను ఒక క్రమంలో (ascending లేదా descending) అమర్చడం. Binary Search, Two Pointers మరియు Greedy వంటి అనేక algorithms ముందుగా sorting పై ఆధారపడతాయి.',
    },
    definition: {
      en: 'A sorting algorithm takes an unordered sequence and rearranges it according to a comparison rule while minimizing comparisons, swaps, and extra memory.',
      te: 'Sorting algorithm క్రమరహితంగా ఉన్న data ను comparison నియమం ప్రకారం తక్కువ సమయం మరియు తక్కువ memory తో క్రమబద్ధీకరిస్తుంది.',
    },
    whyNeeded: {
      en: 'Searching in an unsorted array takes O(n), whereas sorting once in O(n log n) enables O(log n) Binary Search and O(n) duplicate detection.',
      te: 'Unsorted array లో వెతకడానికి O(n) పడుతుంది, కానీ ఒకసారి O(n log n) లో sort చేస్తే O(log n) లో Binary Search చేయవచ్చు.',
    },
    realWorldAnalogy: {
      en: 'Insertion Sort is like sorting playing cards in your hand: you pick one card at a time and slide it into its right spot among the already-sorted cards.',
      te: 'Insertion Sort అనేది చేతిలోని playing cards ను అమర్చడం లాంటిది: ఒక్కో card తీసుకుని, ఇప్పటికే అమర్చిన cards మధ్య సరైన స్థానంలో పెడతాము.',
    },
    howItWorks: {
      en: 'Simple sorts (Selection, Bubble, Insertion) use nested loops in O(n²). Divide-and-conquer sorts (Merge Sort, Quick Sort) split the array into halves to achieve O(n log n).',
      te: 'సాధారణ sorts (Selection, Bubble, Insertion) O(n²) తీసుకుంటాయి. Divide-and-conquer sorts (Merge, Quick) array ను సగానికి విభజించి O(n log n) సాధిస్తాయి.',
    },
    internalWorking: {
      en: 'Merge Sort splits recursively to size 1 and merges two sorted halves using a temporary array. Quick Sort picks a pivot, partitions elements smaller than pivot to the left and larger to the right, and recurses.',
      te: 'Merge Sort array ను size 1 వరకు విభజించి temp array సహాయంతో కలుపుతుంది. Quick Sort ఒక pivot ఎంచుకుని, చిన్నవి ఎడమవైపు పెద్దవి కుడివైపు ఉంచుతుంది.',
    },
    memoryRepresentation: {
      en: 'Selection, Bubble, Insertion, and Quick Sort are in-place (O(1) or O(log n) stack). Merge Sort requires O(n) extra buffer space during merging.',
      te: 'Selection, Bubble, Insertion మరియు Quick Sort in-place (అదనపు array అవసరం లేదు). Merge Sort కు O(n) అదనపు memory అవసరం.',
    },
    terminology: [
      { term: 'Stable Sort', meaning: { en: 'Preserves the relative order of equal elements (e.g., Merge Sort, Insertion Sort).', te: 'సమాన విలువలున్న elements యొక్క అసలు క్రమాన్ని మార్చని sort.' } },
      { term: 'In-Place Sort', meaning: { en: 'Sorts without allocating an extra O(n) array.', te: 'అదనపు O(n) array వాడకుండానే sort చేయడం.' } },
      { term: 'Pivot', meaning: { en: 'The chosen element around which Quick Sort partitions the array.', te: 'Quick Sort లో array ను విభజించడానికి ఎంచుకునే మూలకం.' } },
    ],
    cppSyntax: `#include <algorithm>
#include <vector>
using namespace std;

sort(arr.begin(), arr.end()); // O(n log n) Introsort`,
    basicImplementation: {
      title: 'Merge Sort in C++',
      code: `void merge(vector<int>& arr, int low, int mid, int high) {
    vector<int> temp;
    int left = low, right = mid + 1;
    while (left <= mid && right <= high) {
        if (arr[left] <= arr[right]) temp.push_back(arr[left++]);
        else temp.push_back(arr[right++]);
    }
    while (left <= mid) temp.push_back(arr[left++]);
    while (right <= high) temp.push_back(arr[right++]);
    for (int i = low; i <= high; i++) arr[i] = temp[i - low];
}

void mergeSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
}`,
      explanation: {
        en: 'Divides the array into two halves until single elements remain, then merges them in sorted order in O(n log n) guaranteed time.',
        te: 'ఒక్కో element మిగిలే వరకు array ను రెండు భాగాలుగా విభజించి, ఆపై క్రమంలో కలుపుతుంది. ఇది ఖచ్చితంగా O(n log n) సమయం తీసుకుంటుంది.',
      },
    },
    visualType: 'sorting',
    stepByStepExamples: [
      {
        title: { en: 'Insertion Sort on [5, 2, 4, 1]', te: '[5, 2, 4, 1] పై Insertion Sort' },
        input: '[5, 2, 4, 1]',
        steps: [
          { en: 'i=1 (2): shift 5 right → [2, 5, 4, 1]', te: 'i=1 (2): 5 ను కుడివైపు జరిపి 2 ను ఉంచు → [2, 5, 4, 1]' },
          { en: 'i=2 (4): shift 5 right → [2, 4, 5, 1]', te: 'i=2 (4): 5 ను కుడివైపు జరిపి 4 ను ఉంచు → [2, 4, 5, 1]' },
          { en: 'i=3 (1): shift 5,4,2 right → [1, 2, 4, 5]', te: 'i=3 (1): 5, 4, 2 లను జరిపి 1 ను మొదట ఉంచు → [1, 2, 4, 5]' },
        ],
        output: '[1, 2, 4, 5]',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'When to pick Insertion vs Merge vs Quick Sort', te: 'Insertion, Merge, Quick Sort లలో ఏది ఎప్పుడు ఎంచుకోవాలి?' },
        content: {
          en: 'Use Insertion Sort for nearly-sorted or tiny arrays (best case O(n)). Use Merge Sort when stability or guaranteed O(n log n) worst-case is required. Use Quick Sort for fast in-place average O(n log n) with good cache locality.',
          te: 'దాదాపు sort అయిన లేదా చిన్న arrays కు Insertion Sort, stability మరియు ఖచ్చితమైన O(n log n) కోసం Merge Sort, మరియు వేగవంతమైన in-place average O(n log n) కోసం Quick Sort వాడతారు.',
        },
      },
      {
        title: { en: 'Non-Comparison Sorts: Counting, Radix & Bucket Sort', te: 'Counting Sort, Radix Sort & Bucket Sort' },
        content: {
          en: 'When keys are integers in a small range `[0..K]`, Counting Sort sorts in O(n + K) time without comparisons. Radix Sort sorts digit-by-digit from LSB to MSB using Counting Sort in O(d · (n + b)). Bucket Sort distributes uniform floats/frequencies into buckets and sorts each bucket in O(n) average time.',
          te: 'సంఖ్యలు చిన్న పరిధిలో ఉన్నప్పుడు Counting Sort O(n + K) లో, అంకెలవారీగా Radix Sort O(d·(n+b)) లో sort చేస్తాయి.',
        },
      },
      {
        title: { en: 'Custom Comparators & Strict Weak Ordering', te: 'Custom Comparators & Strict Weak Ordering' },
        content: {
          en: 'In C++ `sort(v.begin(), v.end(), cmp)`, the comparator must return `true` if `a` strictly precedes `b` (`a < b`). Never use `<=` in a comparator—returning `true` for equal elements violates strict weak ordering and can crash `std::sort`.',
          te: 'C++ `std::sort` comparator లో ఎప్పుడూ `<` లేదా `>` మాత్రమే వాడాలి; `<=` వాడితే runtime crash కావచ్చు.',
        },
      },
    ],
    applications: [
      { en: 'Database indexing, binary search preprocessing, interval merging.', te: 'Database indexing, binary search మరియు intervals కలపడం.' },
    ],
    advantages: [
      { en: 'Reduces many O(n²) search/pair problems to O(n log n).', te: 'అనేక O(n²) సమస్యలను O(n log n) కు తగ్గిస్తుంది.' },
    ],
    disadvantages: [
      { en: 'Comparison-based sorting cannot beat Ω(n log n) in the worst case.', te: 'Comparison-based sorting worst case లో Ω(n log n) కంటే వేగంగా చేయలేదు.' },
    ],
    timeComplexity: [
      { operation: 'Bubble / Insertion Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
      { operation: 'Selection Sort', best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
      { operation: 'Merge Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
      { operation: 'Quick Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    ],
    spaceComplexity: {
      en: 'Merge Sort: O(n); Quick Sort: O(log n) recursion stack; Insertion/Bubble/Selection: O(1).',
      te: 'Merge Sort: O(n); Quick Sort: O(log n) stack; Insertion/Bubble/Selection: O(1).',
    },
    commonMistakes: [
      { en: 'Forgetting `low >= high` base case in Merge/Quick Sort causing infinite recursion.', te: 'Merge/Quick Sort లో `low >= high` base case మర్చిపోవడం.' },
      { en: 'Choosing the first element as pivot on an already-sorted array in Quick Sort (triggers O(n²)).', te: 'ఇప్పటికే sort అయిన array లో మొదటి element ను pivot గా తీసుకోవడం (O(n²) అవుతుంది).' },
    ],
    interviewConcepts: [
      { en: 'How C++ std::sort uses Introsort (Quick + Heap + Insertion Sort).', te: 'C++ std::sort లోపల Introsort (Quick + Heap + Insertion) ఎలా పనిచేస్తుంది.' },
      { en: 'Counting inversions using Merge Sort.', te: 'Merge Sort ఉపయోగించి inversions లెక్కించడం.' },
    ],
    faqs: [
      {
        q: { en: 'Why is Quick Sort often faster than Merge Sort in practice?', te: 'ఆచరణలో Quick Sort తరచుగా Merge Sort కంటే వేగంగా ఎందుకు ఉంటుంది?' },
        a: { en: 'Quick Sort works in-place with superior CPU cache locality and no extra array allocation.', te: 'Quick Sort అదనపు memory తీసుకోకుండా cache-friendly గా పనిచేస్తుంది.' },
      },
    ],
  },

  arrays: {
    topicId: 'arrays',
    introduction: {
      en: 'Arrays are the most fundamental and frequently tested data structure in coding interviews. Almost every advanced structure—heaps, hash tables, matrices, DP tables—is built on top of arrays.',
      te: 'Coding interviews లో Arrays అత్యంత ప్రాథమికమైన మరియు ఎక్కువగా అడిగే data structure. Heaps, hash tables, matrices, DP tables వంటివి అన్నీ arrays ఆధారంగానే నిర్మించబడతాయి.',
    },
    definition: {
      en: 'An array stores multiple elements of the same data type in contiguous (adjacent) memory locations, allowing direct O(1) access to any element using its index.',
      te: 'Array అనేది ఒకే data type కు చెందిన multiple elements ను వరుస (contiguous) memory locations లో store చేసే data structure. Index ద్వారా ఏ element నైనా O(1) లో నేరుగా పొందవచ్చు.',
    },
    whyNeeded: {
      en: 'Storing 10,000 student marks in separate variables is impossible. An array groups them under one name with instant index access.',
      te: '10,000 మంది విద్యార్థుల మార్కులను వేర్వేరు variables లో store చేయడం అసాధ్యం. Array వాటన్నింటినీ ఒకే పేరుతో వేగంగా access చేయడానికి వీలు కల్పిస్తుంది.',
    },
    realWorldAnalogy: {
      en: 'An array is like a row of numbered lockers in a school hallway: if Locker #0 is at the start, you can jump straight to Locker #42 without opening #1 through #41.',
      te: 'Array అనేది వరుసగా నంబర్లు ఉన్న లాకర్ల లాంటిది: మొదటి లాకర్ స్థానం తెలిస్తే, మధ్యలోవి తెరవకుండానే నేరుగా #42 లాకర్ దగ్గరకు వెళ్ళవచ్చు.',
    },
    howItWorks: {
      en: 'Elements are placed back-to-back in RAM. Address of `arr[i]` = `base_address + i * sizeof(element)`. That simple arithmetic is why indexing is O(1).',
      te: 'RAM లో elements పక్కపక్కనే ఉంటాయి. `arr[i]` address = `base_address + i * sizeof(element)`. ఈ చిన్న గణితమే O(1) access కు కారణం.',
    },
    internalWorking: {
      en: 'Static arrays (`int arr[100]`) have fixed size at compile time. `std::vector<int>` is a dynamic array that doubles its capacity when full, giving O(1) amortized `push_back`.',
      te: 'Static arrays (`int arr[100]`) కు స్థిరమైన size ఉంటుంది. `std::vector<int>` నిండినప్పుడు తన capacity ని రెట్టింపు చేసుకుంటూ O(1) amortized `push_back` ఇస్తుంది.',
    },
    memoryRepresentation: {
      en: 'For `int a[4] = {10, 20, 30, 40}` starting at address 1000: a[0]@1000, a[1]@1004, a[2]@1008, a[3]@1012 (4 bytes each).',
      te: 'Address 1000 వద్ద మొదలయ్యే `int a[4]` లో: a[0]@1000, a[1]@1004, a[2]@1008, a[3]@1012 (ప్రతి int కు 4 bytes).',
    },
    terminology: [
      { term: 'Index', meaning: { en: 'Zero-based position (0 to n-1) of an element.', te: 'Element యొక్క స్థానం (0 నుండి n-1 వరకు).' } },
      { term: 'Subarray', meaning: { en: 'A contiguous slice of elements from an array.', te: 'Array లోని వరుస elements యొక్క భాగం.' } },
      { term: 'Prefix Sum', meaning: { en: 'Array where prefix[i] stores sum of elements from 0 to i for O(1) range sum queries.', te: '0 నుండి i వరకు గల మొత్తాన్ని store చేసే array.' } },
    ],
    cppSyntax: `#include <vector>
using namespace std;

int arr[5] = {1, 2, 3, 4, 5};     // Fixed-size array
vector<int> v = {10, 20, 30};    // Dynamic array
v.push_back(40);                 // O(1) amortized`,
    basicImplementation: {
      title: 'Kadane’s Algorithm (Maximum Subarray Sum) & Prefix Sum',
      code: `#include <vector>
#include <algorithm>
using namespace std;

int maxSubArray(const vector<int>& nums) {
    int currentSum = nums[0];
    int maxSum = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        currentSum = max(nums[i], currentSum + nums[i]);
        maxSum = max(maxSum, currentSum);
    }
    return maxSum;
}`,
      explanation: {
        en: 'At each index, decide whether to extend the previous subarray or start fresh from `nums[i]`. Runs in O(n) time and O(1) space.',
        te: 'ప్రతి index వద్ద పాత subarray ను కొనసాగించాలా లేదా `nums[i]` నుండి కొత్తగా మొదలుపెట్టాలా అని నిర్ణయిస్తాము. ఇది O(n) సమయం మరియు O(1) space తీసుకుంటుంది.',
      },
    },
    visualType: 'array',
    stepByStepExamples: [
      {
        title: { en: 'Prefix Sum Query', te: 'Prefix Sum Query' },
        input: 'arr = [2, 4, 1, 5, 3], query sum(1..3)',
        steps: [
          { en: 'Build prefix = [2, 6, 7, 12, 15]', te: 'prefix = [2, 6, 7, 12, 15] నిర్మించండి' },
          { en: 'sum(1..3) = prefix[3] - prefix[0] = 12 - 2 = 10', te: 'sum(1..3) = prefix[3] - prefix[0] = 12 - 2 = 10' },
        ],
        output: '10 (4 + 1 + 5)',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Insertion, Deletion & 2D Arrays', te: 'Insertion, Deletion & 2D Arrays' },
        content: {
          en: 'Inserting or deleting at index i requires shifting n - i elements → O(n). 2D arrays `matrix[r][c]` are stored in row-major order in C++, so iterating row-by-row is much faster due to CPU cache hits.',
          te: 'మధ్యలో insert లేదా delete చేయడానికి elements ను జరపాలి కాబట్టి O(n) పడుతుంది. 2D arrays row-major order లో store అవుతాయి, కాబట్టి row-by-row loop వేగంగా ఉంటుంది.',
        },
      },
      {
        title: { en: 'Hashing + Prefix Sum Pattern', te: 'Hashing + Prefix Sum Pattern' },
        content: {
          en: 'To count subarrays with sum K (even with negative numbers), store `prefixSum` frequencies in an `unordered_map`. If `prefixSum - K` appeared before, those many valid subarrays end at the current index.',
          te: 'Sum K వచ్చే subarrays ను లెక్కించడానికి `unordered_map` లో `prefixSum` frequencies store చేస్తాము. `prefixSum - K` ముందే ఉంటే, అన్ని valid subarrays ఇక్కడ ముగుస్తాయి.',
        },
      },
      {
        title: { en: 'Difference Arrays & Matrix Operations', te: 'Difference Arrays & Matrix Operations' },
        content: {
          en: 'A Difference Array `diff[l] += val; diff[r+1] -= val;` performs range-add updates in O(1), reconstructed via prefix sum in O(n). For 2D Matrix rotation by 90° clockwise: transpose (`swap(m[i][j], m[j][i])`) then reverse each row.',
          te: 'Difference Array ద్వారా `[l, r]` range updates ను O(1) లో చేయవచ్చు. 2D Matrix ను 90° rotate చేయడానికి transpose చేసి ప్రతి row ను reverse చేస్తాము.',
        },
      },
    ],
    applications: [
      { en: 'Image pixel grids (2D arrays), lookup tables, DP tables, sliding windows.', te: 'Image pixels (2D arrays), lookup tables, DP tables.' },
    ],
    advantages: [
      { en: 'O(1) random access and excellent CPU cache locality.', te: 'O(1) random access మరియు అద్భుతమైన CPU cache వేగం.' },
    ],
    disadvantages: [
      { en: 'Fixed size for static arrays; O(n) insertion/deletion in the middle.', te: 'Static arrays కు స్థిర size ఉంటుంది; మధ్యలో insertion/deletion O(n).' },
    ],
    timeComplexity: [
      { operation: 'Access by Index', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'Linear Search', best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
      { operation: 'Insert / Delete at Middle', best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
      { operation: 'Push Back (vector)', best: 'O(1)', average: 'O(1)', worst: 'O(n)' },
    ],
    spaceComplexity: {
      en: 'O(n) to store n elements; 2D array of R×C takes O(R × C).',
      te: 'n elements store చేయడానికి O(n); R×C 2D array కు O(R × C).',
    },
    commonMistakes: [
      { en: 'Off-by-one out-of-bounds access (`arr[n]` instead of `arr[n - 1]`).', te: '`arr[n]` వంటి out-of-bounds access చేయడం (చివరి index `n - 1`).' },
      { en: 'Using `nums.size() - 1` directly when `nums` might be empty (`size()` is unsigned!).', te: '`nums` ఖాళీగా ఉన్నప్పుడు `nums.size() - 1` వాడటం (unsigned underflow వస్తుంది).' },
    ],
    interviewConcepts: [
      { en: 'Two Pointers, Dutch National Flag (3-way partitioning), Moore’s Voting Algorithm, Kadane’s Algorithm.', te: 'Two Pointers, Dutch National Flag, Moore’s Voting, Kadane’s Algorithm.' },
    ],
    faqs: [
      {
        q: { en: 'What is the difference between a subarray and a subsequence?', te: 'Subarray మరియు Subsequence మధ్య తేడా ఏమిటి?' },
        a: { en: 'A subarray must be contiguous, whereas a subsequence can skip elements while preserving relative order.', te: 'Subarray వరుసగా ఉండాలి; Subsequence క్రమం మారకుండా మధ్యలో కొన్ని elements ను వదిలేయవచ్చు.' },
      },
    ],
  },

  'binary-search': {
    topicId: 'binary-search',
    introduction: {
      en: 'Binary Search reduces search time from linear O(n) to logarithmic O(log n) by cutting the search space in half at every step. Beyond sorted arrays, it solves optimization problems via "Binary Search on Answers".',
      te: 'Binary Search ప్రతి దశలో శోధన పరిధిని సగానికి తగ్గిస్తూ సమయాన్ని O(n) నుండి O(log n) కు తగ్గిస్తుంది. ఇది కేవలం sorted arrays కే కాకుండా "Binary Search on Answers" ద్వారా అనేక optimization సమస్యలను పరిష్కరిస్తుంది.',
    },
    definition: {
      en: 'A divide-and-conquer search algorithm that works on any monotonic search space—where if a condition holds at x, it holds for all values on one side of x.',
      te: 'ఏదైనా monotonic search space పై పనిచేసే divide-and-conquer శోధన పద్ధతి.',
    },
    whyNeeded: {
      en: 'Searching 1 billion sorted items linearly takes 1 billion checks; Binary Search finds the target in at most 30 checks!',
      te: '100 కోట్ల items ను linear గా వెతకడానికి 100 కోట్ల checks పడతాయి; Binary Search గరిష్టంగా 30 checks లోనే కనుగొంటుంది!',
    },
    realWorldAnalogy: {
      en: 'Looking up a word in a physical dictionary: you open the middle page, check if your word comes before or after, and discard the entire wrong half.',
      te: 'నిఘంటువులో (dictionary) ఒక పదం వెతకడం లాంటిది: మధ్య పేజీ తెరిచి, మన పదం ముందుందో వెనుకందో చూసి, సగం పుస్తకాన్ని వదిలేస్తాము.',
    },
    howItWorks: {
      en: 'Maintain `low` and `high` bounds. Compute `mid = low + (high - low) / 2`. Compare `arr[mid]` with target and discard either `[low..mid]` or `[mid..high]`.',
      te: '`low` మరియు `high` సరిహద్దులను ఉంచి, `mid = low + (high - low) / 2` లెక్కించి, `arr[mid]` ఆధారంగా ఒక సగాన్ని తొలగిస్తాము.',
    },
    internalWorking: {
      en: 'Each iteration halves `high - low + 1`. After k steps, size is n / 2^k. Stopping at size 1 gives k = log₂(n).',
      te: 'ప్రతి iteration లో పరిధి సగానికి తగ్గుతుంది కాబట్టి గరిష్టంగా log₂(n) దశలు పడతాయి.',
    },
    memoryRepresentation: {
      en: 'Iterative Binary Search uses only 3 integer variables (low, high, mid) → O(1) space.',
      te: 'Iterative Binary Search కేవలం 3 variables (low, high, mid) మాత్రమే వాడుతుంది → O(1) space.',
    },
    terminology: [
      { term: 'Lower Bound', meaning: { en: 'Smallest index `i` such that `arr[i] >= target`.', te: '`arr[i] >= target` అయ్యే అతి చిన్న index `i`.' } },
      { term: 'Upper Bound', meaning: { en: 'Smallest index `i` such that `arr[i] > target`.', te: '`arr[i] > target` అయ్యే అతి చిన్న index `i`.' } },
      { term: 'Monotonic Predicate', meaning: { en: 'A boolean function `f(x)` that transitions from false to true (or true to false) once.', te: 'ఒకసారి మాత్రమే false నుండి true కు మారే boolean నియమం.' } },
    ],
    cppSyntax: `int mid = low + (high - low) / 2; // Overflow-safe midpoint
auto it = lower_bound(arr.begin(), arr.end(), target);`,
    basicImplementation: {
      title: 'Overflow-Safe Binary Search in C++',
      code: `int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      explanation: {
        en: 'Using `low + (high - low) / 2` prevents integer overflow when `low + high` exceeds INT_MAX.',
        te: '`low + (high - low) / 2` వాడటం వల్ల `low + high` INT_MAX దాటి overflow కాకుండా ఉంటుంది.',
      },
    },
    visualType: 'binary-search',
    stepByStepExamples: [
      {
        title: { en: 'Search 23 in [3, 8, 15, 23, 42, 56]', te: '[3, 8, 15, 23, 42, 56] లో 23 వెతకడం' },
        input: 'target = 23',
        steps: [
          { en: 'low=0, high=5 → mid=2 (arr[2]=15 < 23) → low=3', te: 'low=0, high=5 → mid=2 (15 < 23) → low=3' },
          { en: 'low=3, high=5 → mid=4 (arr[4]=42 > 23) → high=3', te: 'low=3, high=5 → mid=4 (42 > 23) → high=3' },
          { en: 'low=3, high=3 → mid=3 (arr[3]=23 == 23) → return 3', te: 'low=3, high=3 → mid=3 (23 == 23) → return 3' },
        ],
        output: 'Index 3',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Binary Search on Answers', te: 'Binary Search on Answers' },
        content: {
          en: 'When asked for the "minimum possible maximum" or "maximum possible minimum" (e.g., Koko Eating Bananas, Aggressive Cows, Book Allocation), define `canDo(mid)` and binary search over the answer range `[minAns, maxAns]`.',
          te: '"Minimum possible maximum" లేదా "Maximum possible minimum" అడిగినప్పుడు (Koko Eating Bananas, Aggressive Cows), `canDo(mid)` function రాసి answer range పై Binary Search చేస్తాము.',
        },
      },
      {
        title: { en: 'Lower Bound, Upper Bound & 2D Matrix Search', te: 'Lower Bound, Upper Bound & 2D Matrix Binary Search' },
        content: {
          en: '`lower_bound` finds the first index with `arr[i] >= x`; `upper_bound` finds the first index with `arr[i] > x`. Count of `x` = `upper_bound - lower_bound`. On a fully sorted M×N matrix, treat `[0 .. M*N - 1]` as a virtual 1D array using `row = mid / N, col = mid % N` in O(log(M·N)). On a row-and-column-wise sorted matrix, start at top-right `(0, N-1)` in O(M + N).',
          te: '`upper_bound - lower_bound` ద్వారా `x` ఎన్నిసార్లు వచ్చిందో O(log n) లో తెలుస్తుంది. Sorted 2D matrix లో `mid / N, mid % N` తో Binary Search చేయవచ్చు.',
        },
      },
    ],
    applications: [
      { en: 'Database B-tree lookups, git bisect, finding square roots, capacity allocation.', te: 'Database lookups, git bisect, square roots మరియు capacity allocation.' },
    ],
    advantages: [
      { en: 'Blazingly fast O(log n) search with O(1) space.', te: 'చాలా వేగవంతమైన O(log n) శోధన, O(1) space.' },
    ],
    disadvantages: [
      { en: 'Requires sorted or monotonic structure.', te: 'Data తప్పనిసరిగా sorted లేదా monotonic గా ఉండాలి.' },
    ],
    timeComplexity: [
      { operation: 'Standard Binary Search', best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
      { operation: 'BS on Answers (check = O(n))', best: 'O(n)', average: 'O(n log R)', worst: 'O(n log R)' },
    ],
    spaceComplexity: {
      en: 'O(1) for iterative; O(log n) stack frames for recursive.',
      te: 'Iterative కు O(1); recursive కు O(log n) stack space.',
    },
    commonMistakes: [
      { en: 'Infinite loop when `low = mid` or `high = mid` without careful rounding.', te: '`low = mid` లేదా `high = mid` వాడినప్పుడు infinite loop లో పడటం.' },
      { en: 'Writing `(low + high) / 2` which can overflow 32-bit `int`.', te: '`(low + high) / 2` రాయడం వల్ల int overflow రావడం.' },
    ],
    interviewConcepts: [
      { en: 'Rotated Sorted Array search, Peak Element, Median of Two Sorted Arrays.', te: 'Rotated Sorted Array, Peak Element, Median of Two Sorted Arrays.' },
    ],
    faqs: [
      {
        q: { en: 'When should I use `while (low <= high)` vs `while (low < high)`?', te: '`low <= high` మరియు `low < high` ఎప్పుడు వాడాలి?' },
        a: { en: '`low <= high` with `ans = mid` is safest and easiest to reason about for most problems.', te: 'చాలా సమస్యలకు `low <= high` మరియు `ans = mid` పద్ధతి సురక్షితమైనది మరియు సులభమైనది.' },
      },
    ],
  },

  strings: {
    topicId: 'strings',
    introduction: {
      en: 'Strings represent text as sequences of characters. In C++, `std::string` is a mutable dynamic character array with rich STL support.',
      te: 'Strings అనేవి అక్షరాల (characters) వరుస. C++ లో `std::string` అనేది మార్చగలిగే (mutable) dynamic character array.',
    },
    definition: {
      en: 'A sequence of characters (ASCII or UTF-8) terminated by `\\0` in C-strings or managed with explicit length in `std::string`.',
      te: 'అక్షరాల సమూహం; C++ లో `std::string` దీని పొడవును మరియు memory ని స్వయంగా నిర్వహిస్తుంది.',
    },
    whyNeeded: {
      en: 'Text parsing, URL routing, DNA sequence matching, and compiler tokenization all rely on string algorithms.',
      te: 'Text parsing, URL routing, DNA matching మరియు compilers లో string algorithms కీలకం.',
    },
    realWorldAnalogy: {
      en: 'A string is like a beaded necklace where each bead is a character and its ASCII code is the bead’s number.',
      te: 'String అనేది పూసల దండ లాంటిది: ప్రతి పూస ఒక అక్షరం, దాని ASCII విలువ ఆ పూస సంఖ్య.',
    },
    howItWorks: {
      en: 'Characters map to integers via ASCII (`\'a\'` = 97, `\'A\'` = 65, `\'0\'` = 48). Subtraction like `ch - \'a\'` maps lowercase letters to 0..25 for O(1) frequency arrays.',
      te: 'అక్షరాలు ASCII సంఖ్యలకు map అవుతాయి (`\'a\'` = 97). `ch - \'a\'` ద్వారా చిన్న అక్షరాలను 0..25 indices గా మార్చి frequency array లో వాడతాము.',
    },
    internalWorking: {
      en: 'Modern C++ `std::string` uses Small String Optimization (SSO): short strings (≤ 15 chars) live directly inside the string object on the stack without heap allocation.',
      te: 'ఆధునిక C++ `std::string` చిన్న strings కోసం Small String Optimization (SSO) వాడి heap allocation ను తప్పిస్తుంది.',
    },
    memoryRepresentation: {
      en: 'Each `char` occupies 1 byte in contiguous memory.',
      te: 'ప్రతి `char` వరుస memory లో 1 byte తీసుకుంటుంది.',
    },
    terminology: [
      { term: 'Palindrome', meaning: { en: 'A string that reads the same forwards and backwards (e.g., "racecar").', te: 'ముందు నుండి వెనుకకు, వెనుక నుండి ముందుకు ఒకేలా ఉండే పదం.' } },
      { term: 'Anagram', meaning: { en: 'Two strings with the exact same character frequencies.', te: 'ఒకే అక్షరాలు సమాన సంఖ్యలో ఉన్న రెండు పదాలు.' } },
      { term: 'Substring', meaning: { en: 'A contiguous slice of a string.', te: 'String లోని వరుస అక్షరాల భాగం.' } },
    ],
    cppSyntax: `string s = "hello";
s.push_back('!');          // O(1) amortized
string sub = s.substr(1, 3); // "ell"`,
    basicImplementation: {
      title: 'Check Valid Anagram in C++',
      code: `bool isAnagram(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    int freq[26] = {0};
    for (char c : s) freq[c - 'a']++;
    for (char c : t) freq[c - 'a']--;
    for (int f : freq) {
        if (f != 0) return false;
    }
    return true;
}`,
      explanation: {
        en: 'Counts character frequencies in a fixed 26-element array in O(n) time and O(1) space.',
        te: '26 size గల స్థిర array లో అక్షరాల సంఖ్యను లెక్కించి O(n) సమయం మరియు O(1) space లో anagram ను తనిఖీ చేస్తుంది.',
      },
    },
    visualType: 'string',
    stepByStepExamples: [
      {
        title: { en: 'Two-Pointer Palindrome Check', te: 'Two-Pointer Palindrome తనిఖీ' },
        input: 's = "madam"',
        steps: [
          { en: 'l=0 (\'m\'), r=4 (\'m\') → match, move inward', te: 'l=0 (\'m\'), r=4 (\'m\') → సమానం' },
          { en: 'l=1 (\'a\'), r=3 (\'a\') → match, move inward', te: 'l=1 (\'a\'), r=3 (\'a\') → సమానం' },
          { en: 'l=2 == r=2 → stop, return true', te: 'l=2 == r=2 → true' },
        ],
        output: 'true',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Avoid O(n²) String Concatenation in Loops', te: 'Loops లో O(n²) String Concatenation ను నివారించండి' },
        content: {
          en: 'In C++, `res = res + ch` inside a loop creates a new string copy each time (O(n²)). Always use `res += ch` or `res.push_back(ch)` which mutates in-place in O(1) amortized.',
          te: 'Loop లో `res = res + ch` రాస్తే ప్రతిసారి కొత్త copy తయారై O(n²) అవుతుంది. ఎప్పుడూ `res += ch` లేదా `res.push_back(ch)` వాడండి.',
        },
      },
      {
        title: { en: 'Expand Around Center & String Tokenization', te: 'Expand Around Center & String Tokenization' },
        content: {
          en: 'To find the Longest Palindromic Substring in O(n²) time and O(1) space, treat each index `i` (odd length) and gap `(i, i+1)` (even length) as a center and expand outward while `s[l] == s[r]`. For splitting space-separated words in C++, `stringstream ss(s); while (ss >> word)` skips extra spaces cleanly.',
          te: 'Longest Palindromic Substring కోసం ప్రతి అక్షరాన్ని కేంద్రంగా తీసుకుని రెండు వైపులా విస్తరించడం (Expand Around Center) O(1) space లో పనిచేస్తుంది.',
        },
      },
    ],
    applications: [
      { en: 'Search engines, text editors, JSON/XML parsers, compression.', te: 'Search engines, text editors, JSON parsers.' },
    ],
    advantages: [
      { en: 'O(1) character access and mutability in C++.', te: 'C++ లో O(1) access మరియు మార్పులు చేసుకునే వీలు.' },
    ],
    disadvantages: [
      { en: 'Naive substring search is O(n × m); requires KMP/Z for O(n + m).', te: 'సాధారణ substring వెతుకులాట O(n × m) తీసుకుంటుంది.' },
    ],
    timeComplexity: [
      { operation: 'Access s[i]', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'substr(pos, len)', best: 'O(len)', average: 'O(len)', worst: 'O(len)' },
      { operation: 'Sort string', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    ],
    spaceComplexity: {
      en: 'O(n) for storing string of length n; O(1) for 26-char frequency array.',
      te: 'n పొడవు string కు O(n); 26-char frequency array కు O(1).',
    },
    commonMistakes: [
      { en: 'Using `res = res + c` instead of `res += c`.', te: '`res += c` బదులు `res = res + c` వాడటం.' },
      { en: 'Forgetting `stoi` throws exceptions on overflow or invalid input.', te: 'పెద్ద సంఖ్యలపై `stoi` overflow అవుతుందని మర్చిపోవడం.' },
    ],
    interviewConcepts: [
      { en: 'Expand Around Center for palindromes, Sliding Window on strings, String-to-Integer (atoi) edge cases.', te: 'Expand Around Center, Sliding Window, String-to-Integer (atoi) edge cases.' },
    ],
    faqs: [
      {
        q: { en: 'Is `std::string` mutable in C++?', te: 'C++ లో `std::string` ని మార్చవచ్చా (mutable)?' },
        a: { en: 'Yes! Unlike Java/Python strings, C++ `std::string` can be modified in-place.', te: 'అవును! Java/Python లలా కాకుండా C++ లో `std::string` ని నేరుగా మార్చవచ్చు.' },
      },
    ],
  },

  'linked-list': {
    topicId: 'linked-list',
    introduction: {
      en: 'A Linked List stores elements in dynamically allocated nodes connected via pointers. Unlike arrays, nodes do not need contiguous memory.',
      te: 'Linked List అనేది pointers ద్వారా అనుసంధానించబడిన nodes లో data ను store చేస్తుంది. Arrays లాగా దీనికి వరుస memory అవసరం లేదు.',
    },
    definition: {
      en: 'A linear data structure where each node contains data and a pointer (`next`, and optionally `prev` in Doubly Linked List) to the adjacent node.',
      te: 'ప్రతి node లో data మరియు తదుపరి node యొక్క address (`next` pointer) ఉండే linear data structure.',
    },
    whyNeeded: {
      en: 'Inserting or deleting at the front or middle (given a node pointer) takes O(1) without shifting elements, and memory grows dynamically.',
      te: 'Elements ను జరపకుండానే మొదట లేదా మధ్యలో O(1) లో insert/delete చేయవచ్చు.',
    },
    realWorldAnalogy: {
      en: 'A treasure hunt: each clue card tells you a value and the exact address of the next clue card.',
      te: 'నిధి అన్వేషణ (treasure hunt) లాంటిది: ప్రతి చీటీలో విలువతో పాటు తదుపరి చీటీ ఎక్కడ ఉందో address ఉంటుంది.',
    },
    howItWorks: {
      en: 'We hold a `head` pointer to the first node. Traversal follows `curr = curr->next` until `curr == nullptr`.',
      te: 'మొదటి node ను సూచించే `head` pointer ఉంటుంది. `curr == nullptr` అయ్యే వరకు `curr = curr->next` ద్వారా ముందుకు వెళ్తాము.',
    },
    internalWorking: {
      en: 'Each `new ListNode(val)` allocates a separate block on the Heap. Rewiring pointers changes the list structure without moving data.',
      te: 'ప్రతి `new ListNode(val)` Heap లో ఒక block తీసుకుంటుంది. కేవలం pointers మార్చడం ద్వారా list నిర్మాణాన్ని మార్చవచ్చు.',
    },
    memoryRepresentation: {
      en: 'Singly LL node: `[data (4B) | next* (8B)]`. Doubly LL node: `[prev* (8B) | data (4B) | next* (8B)]`. Circular LL: last node’s `next` points back to `head`.',
      te: 'Singly LL node: `[data | next*]`. Doubly LL node: `[prev* | data | next*]`. Circular LL లో చివరి node `head` ను సూచిస్తుంది.',
    },
    terminology: [
      { term: 'Head', meaning: { en: 'Pointer to the first node of the linked list.', te: 'మొదటి node యొక్క pointer.' } },
      { term: 'Dummy Node', meaning: { en: 'A temporary sentinel node before head that simplifies edge-case handling.', te: 'Head ముందు ఉంచే తాత్కాలిక node; edge cases ను సులభతరం చేస్తుంది.' } },
      { term: 'Slow & Fast Pointers', meaning: { en: 'Two pointers moving 1 step and 2 steps per iteration to find middle or detect cycles.', te: 'మధ్య node లేదా cycle ను కనుగొనడానికి 1 అడుగు మరియు 2 అడుగులు వేసే pointers.' } },
    ],
    cppSyntax: `struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};`,
    basicImplementation: {
      title: 'Iterative Linked List Reversal in C++',
      code: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextTemp = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`,
      explanation: {
        en: 'Saves `curr->next` before reversing the link to `prev`, then advances both pointers in O(n) time and O(1) space.',
        te: 'Link ను `prev` కు తిప్పే ముందు `curr->next` ను భద్రపరుచుకుని, ఆపై pointers ను ముందుకు జరుపుతాము. O(n) time, O(1) space.',
      },
    },
    visualType: 'linked-list',
    stepByStepExamples: [
      {
        title: { en: 'Reverse 1 → 2 → 3 → NULL', te: '1 → 2 → 3 → NULL ను Reverse చేయడం' },
        input: '1 → 2 → 3 → NULL',
        steps: [
          { en: 'prev=NULL, curr=1: 1→NULL, prev=1, curr=2', te: '1→NULL, prev=1, curr=2' },
          { en: 'prev=1, curr=2: 2→1→NULL, prev=2, curr=3', te: '2→1→NULL, prev=2, curr=3' },
          { en: 'prev=2, curr=3: 3→2→1→NULL, return prev (3)', te: '3→2→1→NULL, return 3' },
        ],
        output: '3 → 2 → 1 → NULL',
      },
    ],
    subtopicDeepDives: [
      {
        title: { en: 'Floyd’s Cycle Detection & Merging Lists', te: 'Floyd’s Cycle Detection & Merging Lists' },
        content: {
          en: 'Move `slow` by 1 and `fast` by 2. If they meet, a cycle exists. To find the cycle start, reset `slow = head` and move both by 1 until they meet again. For merging two sorted lists, use a `dummy` node and attach the smaller node at each step.',
          te: '`slow` 1 అడుగు, `fast` 2 అడుగులు వేస్తాయి; అవి కలిస్తే cycle ఉన్నట్లు. రెండు sorted lists ను కలపడానికి `dummy` node వాడటం సులభమైన పద్ధతి.',
        },
      },
      {
        title: { en: 'Circular Singly/Doubly LL, Sort LL & Flatten LL', te: 'Circular LL, Sort LL & Flatten LL' },
        content: {
          en: 'Circular Singly LL connects `tail->next = head` (used in round-robin scheduling). Circular Doubly LL connects `head->prev = tail` and `tail->next = head`. Sort LL uses Merge Sort (find mid via slow/fast, split, merge in O(n log n) time and O(log n) stack). Flatten LL merges `bottom` sorted sublists using 2-way merge.',
          te: 'Circular LL లో చివరి node తిరిగి `head` ను సూచిస్తుంది. Linked List ను O(n log n) లో sort చేయడానికి Merge Sort వాడతాము.',
        },
      },
      {
        title: { en: 'Insertion, Deletion & Searching in Singly & Doubly LL', te: 'Singly & Doubly LL లో Insertion, Deletion & Searching' },
        content: {
          en: 'Insertion at Head: `newNode->next = head; head = newNode` in O(1). Insertion at Tail or k-th position: traverse to `(k-1)`-th node in O(n) and rewire `newNode->next = prev->next; prev->next = newNode`. Deletion at Head: `temp = head; head = head->next; delete temp` in O(1). In Doubly LL, deleting a known node `cur` takes O(1) by wiring `cur->prev->next = cur->next` and `cur->next->prev = cur->prev`. Searching takes O(n) linear traversal.',
          te: 'Head వద్ద insertion/deletion O(1) లో జరుగుతాయి. మధ్యలో లేదా చివరలో చేయడానికి O(n) traversal అవసరం. Doubly LL లో node pointer తెలిస్తే O(1) లో delete చేయవచ్చు.',
        },
      },
      {
        title: { en: 'Recursive Reversal, Cycle Removal & Intersection of Two LLs', te: 'Recursive Reversal, Cycle తొలగింపు & Intersection' },
        content: {
          en: 'Recursive Reversal: `newHead = reverse(head->next); head->next->next = head; head->next = nullptr;` in O(n) time and O(n) stack. Cycle Removal: detect meeting point with slow/fast, reset `slow = head`, advance both 1 step to find cycle start `S`, then walk around cycle to find the node whose `next == S` and set it to `nullptr`. Intersection of Two LLs: advance `p1` and `p2`; when one hits `nullptr`, redirect it to the other list’s `head`—they meet at the intersection in O(n+m) time and O(1) space.',
          te: 'Recursive reversal లో `head->next->next = head` ద్వారా links ను వెనుక నుండి తిప్పుతాము. రెండు LLs కలిసే node ను O(n+m) time, O(1) space లో two-pointer redirection ద్వారా కనుగొనవచ్చు.',
        },
      },
      {
        title: { en: 'Clone LL with Random Pointer & LRU Cache Fundamentals', te: 'Clone LL with Random Pointer & LRU Cache' },
        content: {
          en: 'To clone a LL where each node has `next` and `random` pointers in O(1) extra space: (1) interleave copied nodes `A -> A\' -> B -> B\'`, (2) set `A\'->random = A->random->next`, (3) separate original and cloned lists. LRU Cache pairs a Doubly Linked List (O(1) move-to-front & tail eviction) with an `unordered_map<key, Node*>` (O(1) lookup).',
          te: 'Random pointer ఉన్న LL ను O(1) space లో copy చేయడానికి interleaved nodes పద్ధతి వాడతారు. LRU Cache లో Doubly LL + HashMap కలిసి O(1) get/put ఇస్తాయి.',
        },
      },
    ],
    applications: [
      { en: 'LRU Cache (DLL + HashMap), browser history, undo/redo stacks, OS task queues.', te: 'LRU Cache, browser history, undo/redo, OS queues.' },
    ],
    advantages: [
      { en: 'O(1) insertion/deletion when node pointer is known; dynamic size.', te: 'Pointer తెలిస్తే O(1) లో insertion/deletion; dynamic size.' },
    ],
    disadvantages: [
      { en: 'No O(1) random access; extra pointer memory; poor cache locality.', te: 'O(1) random access లేదు; అదనపు pointer memory.' },
    ],
    timeComplexity: [
      { operation: 'Access k-th element', best: 'O(1)', average: 'O(n)', worst: 'O(n)' },
      { operation: 'Insert at Head', best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
      { operation: 'Reverse / Detect Cycle', best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    ],
    spaceComplexity: {
      en: 'O(n) for nodes; iterative pointer algorithms use O(1) auxiliary space.',
      te: 'Nodes కు O(n); iterative algorithms కు O(1) auxiliary space.',
    },
    commonMistakes: [
      { en: 'Dereferencing `nullptr` (`fast->next->next` without checking `fast && fast->next`).', te: '`fast && fast->next` తనిఖీ చేయకుండా `fast->next->next` వాడటం.' },
      { en: 'Losing the rest of the list by overwriting `curr->next` before saving it.', te: '`curr->next` ను సేవ్ చేయకుండానే మార్చేయడం.' },
    ],
    interviewConcepts: [
      { en: 'Dummy node pattern, Tortoise & Hare, Reverse in K-groups, Clone LL with Random Pointer.', te: 'Dummy node, Tortoise & Hare, Reverse in K-groups, Clone LL.' },
    ],
    faqs: [
      {
        q: { en: 'When should I use a Doubly Linked List over a Singly Linked List?', te: 'Singly LL కంటే Doubly LL ఎప్పుడు వాడాలి?' },
        a: { en: 'When you need O(1) deletion of a given node without knowing its predecessor (e.g., LRU Cache).', te: 'ముందు node తెలియకుండానే ఇచ్చిన node ను O(1) లో delete చేయాలంటే (ఉదా: LRU Cache).' },
      },
    ],
  },
};
