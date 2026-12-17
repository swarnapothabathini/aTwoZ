import type { Problem } from '../../types/dsa';

export const STRIVER_BATCH2_TEN: Problem[] = [
  {
    id: 'a2z-2-2',
    order: 2,
    title: 'Quick Sort',
    topicId: 'sorting',
    subtopic: 'Sorting-II',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'TakeUForward',
    sourceUrl: 'https://takeuforward.org/data-structure/quick-sort-algorithm/',
    tags: ['Sorting', 'Divide and Conquer', 'Recursion'],
    prerequisites: ['sorting', 'recursion'],
    statement: {
      summary: {
        en: 'Sort an array of N integers in ascending order using the in-place Quick Sort algorithm.',
        te: 'Quick Sort ఉపయోగించి N పూర్ణాంకాల array ను ఆరోహణ క్రమంలో (in-place) sort చేయండి.',
      },
      given: { en: 'Integer array arr of size N.', te: 'Array arr.' },
      find: { en: 'Sorted array.', te: 'Sort అయిన array.' },
      inputFormat: 'arr = [4, 1, 7, 9, 3]',
      outputFormat: '[1, 3, 4, 7, 9]',
      constraints: ['1 <= N <= 10^5'],
      examples: [
        {
          input: 'arr = [4, 1, 7, 9, 3]',
          output: '[1, 3, 4, 7, 9]',
          explanation: { en: 'Partition around pivot recursively until sorted.', te: 'Pivot చుట్టూ విభజిస్తూ sort చేస్తుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Insertion/Bubble sort in O(n²).', te: 'Insertion Sort O(n²) లో పనిచేస్తుంది.' },
        logic: { en: 'Nested loop swaps.', te: 'Nested loop swaps.' },
        algorithm: ['For i=1..n-1: shift larger elements right'],
        cppCode: `void insertionSort(vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
        arr[j + 1] = key;
    }
}`,
        codeByLang: {
          cpp: `void insertionSort(vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
        arr[j + 1] = key;
    }
}`,
          java: `void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
        arr[j + 1] = key;
    }
}`,
          python: `def insertion_sort(arr: list[int]) -> None:
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]; j -= 1
        arr[j + 1] = key`,
          javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }
    arr[j + 1] = key;
  }
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Quick Sort partitions in-place to achieve O(n log n) average time with O(log n) stack space.',
        te: 'Quick Sort సగటున O(n log n) సమయం మరియు O(log n) stack space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Pick a pivot (e.g., `arr[low]`), place all elements `<= pivot` to its left and `> pivot` to its right, then recursively sort both sides.', te: 'ఒక pivot ఎంచుకుని, దానికంటే చిన్నవి ఎడమవైపు పెద్దవి కుడివైపు ఉంచి, రెండు భాగాలను మళ్ళీ sort చేయండి.' },
        logic: { en: 'Hoare/Lomuto partition places pivot at its exact final index `pIdx`.', te: 'Partition ద్వారా pivot తన ఖచ్చితమైన స్థానం `pIdx` వద్దకు వెళ్తుంది.' },
        algorithm: ['If low >= high return', 'pIdx = partition(arr, low, high)', 'quickSort(low, pIdx - 1); quickSort(pIdx + 1, high)'],
        cppCode: `int partitionArr(vector<int>& arr, int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) swap(arr[++i], arr[j]);
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}
void quickSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int p = partitionArr(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
}`,
        codeByLang: {
          cpp: `int partitionArr(vector<int>& arr, int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) swap(arr[++i], arr[j]);
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}
void quickSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int p = partitionArr(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
}`,
          java: `int partition(int[] arr, int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++; int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
    }
    int t = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = t;
    return i + 1;
}
void quickSort(int[] arr, int low, int high) {
    if (low >= high) return;
    int p = partition(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
}`,
          python: `def quick_sort(arr: list[int], low: int = 0, high: int | None = None) -> None:
    if high is None: high = len(arr) - 1
    if low >= high: return
    pivot, i = arr[high], low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    p = i + 1
    quick_sort(arr, low, p - 1)
    quick_sort(arr, p + 1, high)`,
          javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low >= high) return;
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  const p = i + 1;
  quickSort(arr, low, p - 1);
  quickSort(arr, p + 1, high);
}`,
        },
        timeComplexity: 'O(n log n) avg / O(n²) worst',
        spaceComplexity: 'O(log n) stack',
        correctnessProof: { en: 'After partitioning, the pivot is in its final sorted position and both subarrays are strictly smaller.', te: 'Partition తర్వాత pivot సరైన స్థానంలో ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (arr[j] <= pivot) swap(arr[++i], arr[j]);', explanation: { en: 'Grows the `<= pivot` region on the left.', te: 'Pivot కంటే చిన్న elements భాగాన్ని పెంచుతుంది.' } },
    ],
    dryRun: {
      input: 'arr = [4, 1, 7, 3]',
      headers: ['Step', 'Pivot', 'Array', 'pIdx'],
      rows: [
        ['partition(0..3)', '3', '[1, 3, 7, 4]', '1'],
        ['partition(2..3)', '4', '[1, 3, 4, 7]', '2'],
      ],
      summary: { en: 'Sorted to [1, 3, 4, 7].', te: '[1, 3, 4, 7] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n log n) average',
      timeReason: { en: 'Balanced partitions create log n recursion levels with O(n) work per level.', te: 'సగటున log n స్థాయిలలో O(n) పని జరుగుతుంది.' },
      space: 'O(log n)',
      spaceReason: { en: 'In-place swaps with O(log n) average call stack.', te: 'In-place swaps, O(log n) call stack.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Already sorted array triggers O(n²) unless pivot is randomized.', te: 'ముందే sorted అయిన array పై randomized pivot వాడాలి.' }],
      commonMistakes: [{ en: 'Forgetting `low >= high` base case.', te: '`low >= high` base case మర్చిపోవడం.' }],
      observations: [{ en: 'Not stable by default, unlike Merge Sort.', te: 'ఇది stable sort కాదు.' }],
      relatedPatterns: ['Quickselect (Kth Largest)', '3-Way Partition'],
      followUps: [{ en: 'How to avoid O(n²) worst case? Pick a random pivot.', te: 'Random pivot ద్వారా O(n²) ను తప్పించవచ్చు.' }],
    },
    relatedProblemIds: ['a2z-2-1'],
  },

  {
    id: 'a2z-3-5',
    order: 5,
    title: 'Majority Element (> N/2 times)',
    topicId: 'arrays',
    subtopic: 'Medium',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/majority-element/',
    tags: ['Arrays', 'Moore Voting', 'Hashing'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an array `nums` of size n, return the majority element that appears more than `floor(n / 2)` times.',
        te: 'n పరిమాణం గల array `nums` లో `n/2` కంటే ఎక్కువసార్లు వచ్చే majority element ను O(n) time మరియు O(1) space లో కనుగొనండి.',
      },
      given: { en: 'Array nums (majority element guaranteed to exist).', te: 'Array nums.' },
      find: { en: 'Majority element.', te: 'Majority element.' },
      inputFormat: 'nums = [2, 2, 1, 1, 1, 2, 2]',
      outputFormat: '2',
      constraints: ['1 <= n <= 5 * 10^4'],
      examples: [
        {
          input: 'nums = [3, 2, 3]',
          output: '3',
          explanation: { en: '3 appears 2 times (> 3/2 = 1).', te: '3 రెండుసార్లు వచ్చింది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Count frequencies in an `unordered_map`.', te: 'Hash map లో frequencies లెక్కించండి.' },
        logic: { en: 'Return element with count > n/2.', te: 'Count > n/2 ఉన్నది return చేయండి.' },
        algorithm: ['Count in map', 'Return key with freq > n/2'],
        cppCode: `int majorityBrute(vector<int>& nums) {
    unordered_map<int, int> mp;
    for (int x : nums) if (++mp[x] > (int)nums.size() / 2) return x;
    return -1;
}`,
        codeByLang: {
          cpp: `int majorityBrute(vector<int>& nums) {
    unordered_map<int, int> mp;
    for (int x : nums) if (++mp[x] > (int)nums.size() / 2) return x;
    return -1;
}`,
          java: `int majorityBrute(int[] nums) {
    Map<Integer, Integer> mp = new HashMap<>();
    for (int x : nums) {
        mp.put(x, mp.getOrDefault(x, 0) + 1);
        if (mp.get(x) > nums.length / 2) return x;
    }
    return -1;
}`,
          python: `def majority_brute(nums: list[int]) -> int:
    from collections import Counter
    for k, v in Counter(nums).items():
        if v > len(nums) // 2:
            return k
    return -1`,
          javascript: `function majorityBrute(nums) {
  const mp = new Map();
  for (const x of nums) {
    const c = (mp.get(x) || 0) + 1;
    if (c > nums.length / 2) return x;
    mp.set(x, c);
  }
  return -1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Moore’s Voting Algorithm eliminates the O(n) hash map to achieve O(1) space.',
        te: 'Moore’s Voting Algorithm O(1) space లోనే సమాధానం ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Pair off different elements so they cancel each other out. Because the majority element appears > n/2 times, it will always be the last survivor!', te: 'వేర్వేరు సంఖ్యలను జతలుగా రద్దు చేస్తూ వెళ్తే, `n/2` కంటే ఎక్కువ ఉన్న majority element చివరకు మిగులుతుంది!' },
        logic: { en: 'Keep `cand` and `cnt = 0`. If `cnt == 0`, set `cand = x`. Increment `cnt` if `x == cand`, else decrement.', te: '`cnt == 0` అయితే `cand = x` పెట్టండి; `x == cand` అయితే `cnt++`, లేకపోతే `cnt--`.' },
        algorithm: ['cand = 0, cnt = 0', 'For x in nums: if cnt==0 cand=x; cnt += (x==cand ? 1 : -1)', 'Return cand'],
        cppCode: `int majorityElement(vector<int>& nums) {
    int cand = 0, cnt = 0;
    for (int x : nums) {
        if (cnt == 0) cand = x;
        cnt += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
        codeByLang: {
          cpp: `int majorityElement(vector<int>& nums) {
    int cand = 0, cnt = 0;
    for (int x : nums) {
        if (cnt == 0) cand = x;
        cnt += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
          java: `public int majorityElement(int[] nums) {
    int cand = 0, cnt = 0;
    for (int x : nums) {
        if (cnt == 0) cand = x;
        cnt += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
          python: `def majorityElement(nums: list[int]) -> int:
    cand, cnt = 0, 0
    for x in nums:
        if cnt == 0:
            cand = x
        cnt += 1 if x == cand else -1
    return cand`,
          javascript: `function majorityElement(nums) {
  let cand = 0, cnt = 0;
  for (const x of nums) {
    if (cnt === 0) cand = x;
    cnt += x === cand ? 1 : -1;
  }
  return cand;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Every cancellation removes at most one majority element and one non-majority element, preserving majority status.', te: 'ప్రతి రద్దులో ఒక majority మరియు ఒక non-majority పోతాయి కాబట్టి majority చివరకు మిగులుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (cnt == 0) cand = x;', explanation: { en: 'Picks a new candidate whenever previous counts balance to zero.', te: 'Counts సున్నా అయినప్పుడు కొత్త candidate ను ఎంచుకుంటుంది.' } },
    ],
    dryRun: {
      input: 'nums = [2, 2, 1, 1, 2]',
      headers: ['x', 'cand', 'cnt'],
      rows: [
        ['2', '2', '1'],
        ['2', '2', '2'],
        ['1', '2', '1'],
        ['1', '2', '0'],
        ['2', '2', '1'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single linear pass.', te: 'ఒకే linear pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Two scalar variables.', te: 'రెండు variables మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'If majority is NOT guaranteed, run a 2nd pass to verify `count(cand) > n/2`.', te: 'Majority ఖచ్చితంగా లేకపోతే 2వ pass లో తనిఖీ చేయాలి.' }],
      commonMistakes: [{ en: 'Skipping verification pass when problem does not guarantee existence.', te: 'Verification pass మర్చిపోవడం.' }],
      observations: [{ en: 'Extended Moore’s Voting finds elements > n/3 using 2 candidates.', te: '2 candidates తో `> n/3` elements కనుగొనవచ్చు.' }],
      relatedPatterns: ['Majority Element II (> n/3)'],
      followUps: [{ en: 'Find all elements appearing > n/3 times.', te: 'n/3 కంటే ఎక్కువసార్లు వచ్చే elements కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-3-1'],
  },

  {
    id: 'a2z-3-6',
    order: 6,
    title: 'Best Time to Buy and Sell Stock',
    topicId: 'arrays',
    subtopic: 'Medium',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    tags: ['Arrays', 'Greedy', 'DP'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given `prices[i]` as stock price on day `i`, maximize profit by choosing a single day to buy and a future day to sell.',
        te: 'రోజువారీ స్టాక్ ధరలు `prices[i]` ఇచ్చినప్పుడు, ఒక రోజు కొని భవిష్యత్తులో ఒక రోజు అమ్మి గరిష్ట లాభం పొందండి.',
      },
      given: { en: 'Array prices of length n.', te: 'Array prices.' },
      find: { en: 'Maximum profit (0 if no profit possible).', te: 'గరిష్ట లాభం.' },
      inputFormat: 'prices = [7, 1, 5, 3, 6, 4]',
      outputFormat: '5',
      constraints: ['1 <= prices.length <= 10^5'],
      examples: [
        {
          input: 'prices = [7, 1, 5, 3, 6, 4]',
          output: '5',
          explanation: { en: 'Buy on day 1 (price=1) and sell on day 4 (price=6) → profit = 5.', te: 'ధర 1 ఉన్నప్పుడు కొని 6 ఉన్నప్పుడు అమ్మితే లాభం 5.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try every buy day `i` and sell day `j > i`.', te: 'ప్రతి `(i, j)` జతకు లాభం లెక్కించండి.' },
        logic: { en: 'O(n²) nested loop.', te: 'O(n²) సమయం.' },
        algorithm: ['For i=0..n-1: for j=i+1..n-1: ans=max(ans, prices[j]-prices[i])'],
        cppCode: `int maxProfitBrute(vector<int>& prices) {
    int ans = 0, n = prices.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            ans = max(ans, prices[j] - prices[i]);
    return ans;
}`,
        codeByLang: {
          cpp: `int maxProfitBrute(vector<int>& prices) {
    int ans = 0, n = prices.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            ans = max(ans, prices[j] - prices[i]);
    return ans;
}`,
          java: `int maxProfitBrute(int[] prices) {
    int ans = 0;
    for (int i = 0; i < prices.length; i++)
        for (int j = i + 1; j < prices.length; j++)
            ans = Math.max(ans, prices[j] - prices[i]);
    return ans;
}`,
          python: `def max_profit_brute(prices: list[int]) -> int:
    ans = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            ans = max(ans, prices[j] - prices[i])
    return ans`,
          javascript: `function maxProfitBrute(prices) {
  let ans = 0;
  for (let i = 0; i < prices.length; i++)
    for (let j = i + 1; j < prices.length; j++)
      ans = Math.max(ans, prices[j] - prices[i]);
  return ans;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Tracking the minimum price seen so far gives O(n) time and O(1) space in one pass.',
        te: 'ఇప్పటివరకు చూసిన కనిష్ట ధరను ఉంచడం వల్ల ఒకే pass లో O(n) వస్తుంది.',
      },
      optimal: {
        intuition: { en: 'To maximize profit selling today, you should have bought at the lowest price seen before today (`minPrice`).', te: 'ఈరోజు అమ్మడం ద్వారా గరిష్ట లాభం రావాలంటే, అంతకుముందు ఉన్న కనిష్ట ధర (`minPrice`) వద్ద కొనుగోలు చేసి ఉండాలి.' },
        logic: { en: 'Track `minPrice = min(minPrice, p)` and `maxProf = max(maxProf, p - minPrice)`.', te: '`minPrice` మరియు `maxProf` లను ఒకే loop లో అప్‌డేట్ చేయండి.' },
        algorithm: ['minPrice = INF, maxProf = 0', 'For p in prices: minPrice = min(minPrice, p); maxProf = max(maxProf, p - minPrice)'],
        cppCode: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, maxProf = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        maxProf = max(maxProf, p - minPrice);
    }
    return maxProf;
}`,
        codeByLang: {
          cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, maxProf = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        maxProf = max(maxProf, p - minPrice);
    }
    return maxProf;
}`,
          java: `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE, maxProf = 0;
    for (int p : prices) {
        minPrice = Math.min(minPrice, p);
        maxProf = Math.max(maxProf, p - minPrice);
    }
    return maxProf;
}`,
          python: `def maxProfit(prices: list[int]) -> int:
    min_price, max_prof = float('inf'), 0
    for p in prices:
        min_price = min(min_price, p)
        max_prof = max(max_prof, p - min_price)
    return max_prof`,
          javascript: `function maxProfit(prices) {
  let minPrice = Infinity, maxProf = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    maxProf = Math.max(maxProf, p - minPrice);
  }
  return maxProf;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Every day `j` is paired with the minimum price in `[0..j]`, covering all valid `(i, j)` pairs.', te: 'ప్రతి రోజు `j` అంతకుముందున్న కనిష్ట ధరతో పోల్చబడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'maxProf = max(maxProf, p - minPrice);', explanation: { en: 'Computes best profit if selling on the current day.', te: 'ప్రస్తుత రోజు అమ్మితే వచ్చే లాభాన్ని లెక్కిస్తుంది.' } },
    ],
    dryRun: {
      input: 'prices = [7, 1, 5, 3, 6, 4]',
      headers: ['p', 'minPrice', 'maxProf'],
      rows: [
        ['7', '7', '0'],
        ['1', '1', '0'],
        ['5', '1', '4'],
        ['3', '1', '4'],
        ['6', '1', '5'],
        ['4', '1', '5'],
      ],
      summary: { en: 'Max profit = 5.', te: 'గరిష్ట లాభం 5.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass.', te: 'ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Two variables.', te: 'రెండు variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Strictly decreasing prices (`[7,6,4,3,1]` → 0).', te: 'ధరలు వరుసగా తగ్గితే లాభం 0.' }],
      commonMistakes: [{ en: 'Buying after selling (picking global max - global min without order).', te: 'అమ్మిన తర్వాత కొనడం (క్రమం పాటించకపోవడం).' }],
      observations: [{ en: 'Equivalent to Kadane’s algorithm on price differences.', te: 'ధరల తేడాలపై Kadane’s algorithm లాంటిది.' }],
      relatedPatterns: ['Buy and Sell Stock II', 'Stock with Cooldown'],
      followUps: [{ en: 'What if you can make unlimited transactions?', te: 'ఎన్నిసార్లైనా కొని అమ్మగలిగితే ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-3-3'],
  },

  {
    id: 'a2z-4-4',
    order: 4,
    title: 'Find Peak Element',
    topicId: 'binary-search',
    subtopic: 'BS on 1D Arrays',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/find-peak-element/',
    tags: ['Binary Search', 'Arrays'],
    prerequisites: ['binary-search'],
    statement: {
      summary: {
        en: 'A peak element is strictly greater than its neighbors. Given `nums`, find any peak element’s index in O(log n) time (assume `nums[-1] = nums[n] = -∞`).',
        te: 'తన పక్కనున్న elements కంటే పెద్దదైన peak element యొక్క index ను O(log n) లో కనుగొనండి.',
      },
      given: { en: 'Integer array nums where `nums[i] != nums[i+1]`.', te: 'Array nums.' },
      find: { en: 'Index of any peak element.', te: 'ఏదైనా ఒక peak index.' },
      inputFormat: 'nums = [1, 2, 1, 3, 5, 6, 4]',
      outputFormat: '5 (or 1)',
      constraints: ['1 <= nums.length <= 1000'],
      examples: [
        {
          input: 'nums = [1, 2, 3, 1]',
          output: '2',
          explanation: { en: '3 at index 2 is greater than both 2 and 1.', te: 'Index 2 వద్ద ఉన్న 3 అనేది 2, 1 కంటే పెద్దది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Linear scan checking `nums[i] > nums[i-1]` and `nums[i] > nums[i+1]`.', te: 'Linear scan తో పక్కనున్న వాటితో పోల్చండి.' },
        logic: { en: 'O(n) scan.', te: 'O(n) scan.' },
        algorithm: ['Return first i greater than neighbors'],
        cppCode: `int findPeakBrute(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        if ((i == 0 || nums[i] > nums[i-1]) && (i == n-1 || nums[i] > nums[i+1])) return i;
    }
    return 0;
}`,
        codeByLang: {
          cpp: `int findPeakBrute(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        if ((i == 0 || nums[i] > nums[i-1]) && (i == n-1 || nums[i] > nums[i+1])) return i;
    }
    return 0;
}`,
          java: `int findPeakBrute(int[] nums) {
    for (int i = 0; i < nums.length; i++) {
        if ((i == 0 || nums[i] > nums[i-1]) && (i == nums.length-1 || nums[i] > nums[i+1])) return i;
    }
    return 0;
}`,
          python: `def find_peak_brute(nums: list[int]) -> int:
    return max(range(len(nums)), key=lambda i: nums[i])`,
          javascript: `function findPeakBrute(nums) {
  for (let i = 0; i < nums.length; i++) {
    if ((i === 0 || nums[i] > nums[i-1]) && (i === nums.length-1 || nums[i] > nums[i+1])) return i;
  }
  return 0;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Binary Search on the slope directly finds a peak in O(log n).',
        te: 'Slope ఆధారంగా Binary Search నేరుగా O(log n) ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'If `nums[mid] < nums[mid + 1]`, we are on an upward slope so a peak MUST exist on the right (`low = mid + 1`); otherwise a peak exists on the left (`high = mid`).', te: '`nums[mid] < nums[mid + 1]` అయితే ఎత్తు పెరుగుతోంది కాబట్టి కుడివైపు ఖచ్చితంగా peak ఉంటుంది (`low = mid + 1`); లేకపోతే ఎడమవైపు (`high = mid`).' },
        logic: { en: 'Binary search with `while (low < high)`.', te: '`while (low < high)` తో Binary Search చేయండి.' },
        algorithm: ['low = 0, high = n - 1', 'while low < high: mid = (low+high)/2; if nums[mid] < nums[mid+1] low=mid+1; else high=mid', 'return low'],
        cppCode: `int findPeakElement(vector<int>& nums) {
    int low = 0, high = (int)nums.size() - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] < nums[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low;
}`,
        codeByLang: {
          cpp: `int findPeakElement(vector<int>& nums) {
    int low = 0, high = (int)nums.size() - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] < nums[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low;
}`,
          java: `public int findPeakElement(int[] nums) {
    int low = 0, high = nums.length - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] < nums[mid + 1]) low = mid + 1;
        else high = mid;
    }
    return low;
}`,
          python: `def findPeakElement(nums: list[int]) -> int:
    low, high = 0, len(nums) - 1
    while low < high:
        mid = (low + high) // 2
        if nums[mid] < nums[mid + 1]:
            low = mid + 1
        else:
            high = mid
    return low`,
          javascript: `function findPeakElement(nums) {
  let low = 0, high = nums.length - 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] < nums[mid + 1]) low = mid + 1;
    else high = mid;
  }
  return low;
}`,
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Since `nums[n] = -∞`, moving toward the higher neighbor always leads to a local maximum.', te: 'పెరుగుతున్న వైపు వెళ్ళడం వల్ల ఖచ్చితంగా ఒక peak వద్దకు చేరుకుంటాము.' },
      },
    },
    codeExplanation: [
      { line: 'while (low < high)', explanation: { en: 'Terminates when `low == high`, which is guaranteed to be a peak.', te: '`low == high` అయినప్పుడు ఆ స్థానమే peak అవుతుంది.' } },
    ],
    dryRun: {
      input: 'nums = [1, 2, 3, 1]',
      headers: ['low', 'high', 'mid', 'nums[mid] < nums[mid+1]', 'Action'],
      rows: [
        ['0', '3', '1 (2)', '2 < 3 (Yes)', 'low = 2'],
        ['2', '3', '2 (3)', '3 < 1 (No)', 'high = 2 → stop → 2'],
      ],
      summary: { en: 'Returns peak index 2.', te: 'Peak index 2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(log n)',
      timeReason: { en: 'Search space halves each step.', te: 'ప్రతి దశలో పరిధి సగానికి తగ్గుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant pointers.', te: 'స్థిర pointers.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element `[1]` → 0; strictly increasing `[1,2,3]` → 2.', te: 'ఒకే element కు 0.' }],
      commonMistakes: [{ en: 'Using `low <= high` and accessing `nums[mid + 1]` out of bounds.', te: '`mid + 1` out-of-bounds కావడం.' }],
      observations: [{ en: 'Works on unsorted arrays too!', te: 'Unsorted arrays పై కూడా పనిచేస్తుంది.' }],
      relatedPatterns: ['Peak Index in Mountain Array', 'Find Peak Element II (2D)'],
      followUps: [{ en: 'Find a peak in a 2D matrix in O(n log m).', te: '2D matrix లో peak ఎలా కనుగొనాలి?' }],
    },
    relatedProblemIds: ['a2z-4-1', 'a2z-4-3'],
  },

  {
    id: 'a2z-5-2',
    order: 2,
    title: 'Valid Anagram',
    topicId: 'strings',
    subtopic: 'Basic Strings',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/valid-anagram/',
    tags: ['Strings', 'Hashing', 'Sorting'],
    prerequisites: ['strings'],
    statement: {
      summary: {
        en: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.',
        te: 'రెండు strings `s` మరియు `t` ఇచ్చినప్పుడు, అవి రెండూ ఒకే అక్షరాలతో (anagram) ఏర్పడ్డాయో లేదో తనిఖీ చేయండి.',
      },
      given: { en: 'Two lowercase strings s and t.', te: 'Strings s మరియు t.' },
      find: { en: 'Boolean indicating anagram.', te: 'Anagram అవునో కాదో తెలిపే boolean.' },
      inputFormat: 's = "anagram", t = "nagaram"',
      outputFormat: 'true',
      constraints: ['1 <= s.length, t.length <= 5 * 10^4'],
      examples: [
        {
          input: 's = "rat", t = "car"',
          output: 'false',
          explanation: { en: 'Character counts differ.', te: 'అక్షరాల సంఖ్య వేరుగా ఉంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Sort both strings and compare.', te: 'రెండు strings ను sort చేసి పోల్చండి.' },
        logic: { en: 'O(n log n) sorting.', te: 'O(n log n) sorting.' },
        algorithm: ['sort(s); sort(t); return s == t'],
        cppCode: `bool isAnagramBrute(string s, string t) {
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    return s == t;
}`,
        codeByLang: {
          cpp: `bool isAnagramBrute(string s, string t) {
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    return s == t;
}`,
          java: `boolean isAnagramBrute(String s, String t) {
    char[] a = s.toCharArray(), b = t.toCharArray();
    Arrays.sort(a); Arrays.sort(b);
    return Arrays.equals(a, b);
}`,
          python: `def is_anagram_brute(s: str, t: str) -> bool:
    return sorted(s) == sorted(t)`,
          javascript: `function isAnagramBrute(s, t) {
  return s.split('').sort().join('') === t.split('').sort().join('');
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1) / O(n)',
      },
      betterNote: {
        en: 'A 26-element frequency array checks anagrams in O(n) time and O(1) space.',
        te: '26 size గల frequency array O(n) time మరియు O(1) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Increment counts for `s` and decrement for `t` in a 26-entry array; all counts must be 0.', te: '26 size array లో `s` కు పెంచి `t` కు తగ్గించండి; అన్నీ 0 అయితే anagram.' },
        logic: { en: 'If lengths differ return false; count `freq[c - \'a\']`.', te: 'పొడవు సమానంగా లేకపోతే false; `freq` లో లెక్కించండి.' },
        algorithm: ['if s.size() != t.size() return false', 'int freq[26]={0}; +1 for s, -1 for t', 'check all 0'],
        cppCode: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int freq[26] = {0};
    for (int i = 0; i < (int)s.size(); i++) {
        freq[s[i] - 'a']++;
        freq[t[i] - 'a']--;
    }
    for (int f : freq) if (f != 0) return false;
    return true;
}`,
        codeByLang: {
          cpp: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int freq[26] = {0};
    for (int i = 0; i < (int)s.size(); i++) {
        freq[s[i] - 'a']++;
        freq[t[i] - 'a']--;
    }
    for (int f : freq) if (f != 0) return false;
    return true;
}`,
          java: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] freq = new int[26];
    for (int i = 0; i < s.length(); i++) {
        freq[s.charAt(i) - 'a']++;
        freq[t.charAt(i) - 'a']--;
    }
    for (int f : freq) if (f != 0) return false;
    return true;
}`,
          python: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    freq = [0] * 26
    for cs, ct in zip(s, t):
        freq[ord(cs) - 97] += 1
        freq[ord(ct) - 97] -= 1
    return all(f == 0 for f in freq)`,
          javascript: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    freq[s.charCodeAt(i) - 97]++;
    freq[t.charCodeAt(i) - 97]--;
  }
  return freq.every((f) => f === 0);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Net frequency 0 for every letter guarantees identical multisets.', te: 'ప్రతి అక్షరం యొక్క నికర సంఖ్య 0 కావడం వల్ల రెండు పదాల్లో సమాన అక్షరాలు ఉన్నాయి.' },
      },
    },
    codeExplanation: [
      { line: 'freq[s[i] - \'a\']++; freq[t[i] - \'a\']--;', explanation: { en: 'Single-pass frequency balance.', te: 'ఒకే loop లో రెండింటి frequencies ను సరిపోలుస్తుంది.' } },
    ],
    dryRun: {
      input: 's = "ab", t = "ba"',
      headers: ['i', 's[i]', 't[i]', 'freq[a], freq[b]'],
      rows: [
        ['0', 'a', 'b', '1, -1'],
        ['1', 'b', 'a', '0, 0 → true'],
      ],
      summary: { en: 'All counts return to 0 → true.', te: 'అన్నీ 0 అయ్యాయి → true.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass over length n.', te: 'n పొడవుపై ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Fixed 26-int array.', te: '26 size స్థిర array.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Unicode characters → use `unordered_map<char32_t, int>` instead of size-26 array.', te: 'Unicode అక్షరాలకు Hash Map వాడాలి.' }],
      commonMistakes: [{ en: 'Forgetting length check first.', te: 'పొడవు తనిఖీ మర్చిపోవడం.' }],
      observations: [{ en: 'Foundation for Group Anagrams.', te: 'Group Anagrams కు పునాది.' }],
      relatedPatterns: ['Group Anagrams', 'Find All Anagrams in a String'],
      followUps: [{ en: 'Group an array of strings by anagram.', te: 'Strings array ను anagrams ప్రకారం group చేయండి.' }],
    },
    relatedProblemIds: ['a2z-5-1'],
  },

  {
    id: 'a2z-6-2',
    order: 2,
    title: 'Reverse a Linked List',
    topicId: 'linked-list',
    subtopic: 'Medium Problems on LL',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/reverse-linked-list/',
    tags: ['Linked List', 'Pointers', 'Recursion'],
    prerequisites: ['linked-list'],
    statement: {
      summary: {
        en: 'Given the `head` of a singly linked list, reverse the list and return the new head.',
        te: 'Singly linked list యొక్క `head` ఇచ్చినప్పుడు, ఆ list ను reverse చేసి కొత్త head ను return చేయండి.',
      },
      given: { en: 'Head of singly linked list.', te: 'Linked list head.' },
      find: { en: 'Head of reversed list.', te: 'Reverse అయిన list head.' },
      inputFormat: '1 -> 2 -> 3 -> 4 -> 5',
      outputFormat: '5 -> 4 -> 3 -> 2 -> 1',
      constraints: ['0 <= nodes <= 5000'],
      examples: [
        {
          input: '1 -> 2 -> 3',
          output: '3 -> 2 -> 1',
          explanation: { en: 'All `next` pointers are reversed.', te: 'అన్ని `next` pointers వెనుకకు తిప్పబడ్డాయి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Push node values onto a stack and rewrite them.', te: 'Stack లో విలువలు వేసి తిరిగి రాయండి.' },
        logic: { en: 'Two passes + O(n) stack space.', te: 'రెండు passes + O(n) stack.' },
        algorithm: ['Push all vals to stack', 'Pop and overwrite list'],
        cppCode: `ListNode* reverseBrute(ListNode* head) {
    stack<int> st;
    for (auto* c = head; c; c = c->next) st.push(c->val);
    for (auto* c = head; c; c = c->next) { c->val = st.top(); st.pop(); }
    return head;
}`,
        codeByLang: {
          cpp: `ListNode* reverseBrute(ListNode* head) {
    stack<int> st;
    for (auto* c = head; c; c = c->next) st.push(c->val);
    for (auto* c = head; c; c = c->next) { c->val = st.top(); st.pop(); }
    return head;
}`,
          java: `ListNode reverseBrute(ListNode head) {
    Deque<Integer> st = new ArrayDeque<>();
    for (ListNode c = head; c != null; c = c.next) st.push(c.val);
    for (ListNode c = head; c != null; c = c.next) c.val = st.pop();
    return head;
}`,
          python: `def reverse_brute(head):
    vals, c = [], head
    while c: vals.append(c.val); c = c.next
    c = head
    while c: c.val = vals.pop(); c = c.next
    return head`,
          javascript: `function reverseBrute(head) {
  const st = [];
  for (let c = head; c; c = c.next) st.push(c.val);
  for (let c = head; c; c = c.next) c.val = st.pop();
  return head;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Iterative 3-pointer reversal rewires pointers in-place in O(1) space.',
        te: 'Iterative 3-pointer విధానం O(1) space లోనే pointers ను తిప్పుతుంది.',
      },
      optimal: {
        intuition: { en: 'Save `curr->next`, point `curr->next = prev`, then advance `prev = curr` and `curr = nextTemp`.', te: '`curr->next` ను భద్రపరిచి, `curr->next = prev` అని మార్చి ముందుకు వెళ్ళండి.' },
        logic: { en: 'Loop until `curr == nullptr`; `prev` becomes the new head.', te: '`curr == nullptr` అయ్యే వరకు loop తిప్పండి; `prev` కొత్త head అవుతుంది.' },
        algorithm: ['prev = null, curr = head', 'while curr: nxt = curr->next; curr->next = prev; prev = curr; curr = nxt', 'return prev'],
        cppCode: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
        codeByLang: {
          cpp: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
          java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
          python: `def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
          javascript: `function reverseList(head) {
  let prev = null, curr = head;
  while (curr !== null) {
    const nxt = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nxt;
  }
  return prev;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'At each step, `[head..prev]` is reversed and `[curr..tail]` is untouched.', te: 'ప్రతి దశలో `prev` వరకు reverse అయి ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'ListNode* nxt = curr->next;', explanation: { en: 'Prevents losing the rest of the list when reversing `curr->next`.', te: 'మిగిలిన list కోల్పోకుండా `curr->next` ను సేవ్ చేస్తుంది.' } },
    ],
    dryRun: {
      input: '1 -> 2 -> 3',
      headers: ['prev', 'curr', 'nxt', 'List'],
      rows: [
        ['NULL', '1', '2', '1->NULL'],
        ['1', '2', '3', '2->1->NULL'],
        ['2', '3', 'NULL', '3->2->1->NULL'],
      ],
      summary: { en: 'Returns 3.', te: 'కొత్త head 3.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Visits each node once.', te: 'ప్రతి node ఒక్కసారి సందర్శించబడుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Three pointers only.', te: 'మూడు pointers మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty list (`nullptr`) or single node.', te: 'ఖాళీ list లేదా ఒకే node.' }],
      commonMistakes: [{ en: 'Forgetting to save `nxt` before overwriting `curr->next`.', te: '`nxt` సేవ్ చేయకుండానే `curr->next` మార్చడం.' }],
      observations: [{ en: 'Recursive version uses O(n) call stack.', te: 'Recursive పద్ధతి O(n) stack వాడుతుంది.' }],
      relatedPatterns: ['Reverse Linked List II', 'Reverse Nodes in k-Group', 'Palindrome LL'],
      followUps: [{ en: 'Write the recursive version.', te: 'Recursive విధానం రాయండి.' }],
    },
    relatedProblemIds: ['a2z-6-1', 'a2z-6-3'],
  },

  {
    id: 'a2z-6-3',
    order: 3,
    title: 'Detect a Cycle in Linked List',
    topicId: 'linked-list',
    subtopic: 'Medium Problems on LL',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/linked-list-cycle/',
    tags: ['Linked List', 'Two Pointers', 'Floyd Cycle'],
    prerequisites: ['linked-list'],
    statement: {
      summary: {
        en: 'Given `head` of a linked list, determine if the linked list has a cycle in it using O(1) extra space.',
        te: 'Linked list యొక్క `head` ఇచ్చినప్పుడు, అందులో cycle ఉందో లేదో O(1) extra space లో కనుగొనండి.',
      },
      given: { en: 'Head of singly linked list.', te: 'Linked list head.' },
      find: { en: 'true if cycle exists, false otherwise.', te: 'Cycle ఉంటే true, లేకపోతే false.' },
      inputFormat: '3 -> 2 -> 0 -> -4 (tail connects to node 2)',
      outputFormat: 'true',
      constraints: ['0 <= nodes <= 10^4'],
      examples: [
        {
          input: '1 -> 2 (2 points back to 1)',
          output: 'true',
          explanation: { en: 'Slow and fast pointers meet inside the cycle.', te: 'Slow మరియు fast pointers cycle లో కలుస్తాయి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Store visited node addresses in a hash set.', te: 'సందర్శించిన node addresses ను hash set లో store చేయండి.' },
        logic: { en: 'If a node is already in the set, return true.', te: 'Node ముందే set లో ఉంటే true.' },
        algorithm: ['unordered_set<ListNode*> vis', 'Walk list; if in set return true'],
        cppCode: `bool hasCycleBrute(ListNode* head) {
    unordered_set<ListNode*> vis;
    while (head) {
        if (vis.count(head)) return true;
        vis.insert(head);
        head = head->next;
    }
    return false;
}`,
        codeByLang: {
          cpp: `bool hasCycleBrute(ListNode* head) {
    unordered_set<ListNode*> vis;
    while (head) {
        if (vis.count(head)) return true;
        vis.insert(head);
        head = head->next;
    }
    return false;
}`,
          java: `boolean hasCycleBrute(ListNode head) {
    Set<ListNode> vis = new HashSet<>();
    while (head != null) {
        if (!vis.add(head)) return true;
        head = head.next;
    }
    return false;
}`,
          python: `def has_cycle_brute(head) -> bool:
    vis = set()
    while head:
        if head in vis: return True
        vis.add(head)
        head = head.next
    return False`,
          javascript: `function hasCycleBrute(head) {
  const vis = new Set();
  while (head) {
    if (vis.has(head)) return true;
    vis.add(head);
    head = head.next;
  }
  return false;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Floyd’s Tortoise & Hare algorithm detects cycles in O(1) space.',
        te: 'Floyd’s Tortoise & Hare O(1) space లో cycle ను గుర్తిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Move `slow` by 1 step and `fast` by 2 steps. Inside a cycle of length C, their relative speed is 1 step/turn, so `fast` is guaranteed to catch `slow`!', te: '`slow` 1 అడుగు, `fast` 2 అడుగులు వేస్తే, cycle ఉంటే `fast` ఖచ్చితంగా `slow` ను పట్టుకుంటుంది!' },
        logic: { en: 'While `fast && fast->next`, advance both; if `slow == fast`, return true.', te: '`slow == fast` అయితే true return చేయండి.' },
        algorithm: ['slow = head, fast = head', 'while fast && fast->next: slow=slow->next; fast=fast->next->next; if slow==fast return true', 'return false'],
        cppCode: `bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
        codeByLang: {
          cpp: `bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
          java: `public boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
          python: `def hasCycle(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
          javascript: `function hasCycle(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Relative distance decreases by 1 modulo C each step, so they must collide within C steps after entering the cycle.', te: 'ప్రతి అడుగులో దూరం 1 తగ్గుతుంది కాబట్టి ఖచ్చితంగా కలుస్తాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (slow == fast) return true;', explanation: { en: 'Compare AFTER moving so initial `slow == fast == head` does not false-trigger.', te: 'కదిలిన తర్వాతే పోల్చడం వల్ల `head` వద్ద తప్పుగా true రాదు.' } },
    ],
    dryRun: {
      input: '1 -> 2 -> 3 -> 2 (cycle)',
      headers: ['Step', 'slow', 'fast'],
      rows: [
        ['1', '2', '3'],
        ['2', '3', '3 → Meet! true'],
      ],
      summary: { en: 'Meet at node 3 → returns true.', te: 'Node 3 వద్ద కలుస్తాయి → true.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'At most n steps to enter and traverse cycle.', te: 'గరిష్టంగా n దశలు.' },
      space: 'O(1)',
      spaceReason: { en: 'Two pointers only.', te: 'రెండు pointers మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty list or single node without self-loop.', te: 'ఖాళీ list లేదా cycle లేని single node.' }],
      commonMistakes: [{ en: 'Checking `slow == fast` before moving pointers.', te: 'కదపకముందే `slow == fast` చూడటం.' }],
      observations: [{ en: 'Also solves Find the Duplicate Number in an array!', te: 'Array లో Duplicate Number కనుగొనడానికి కూడా ఇది వాడతారు.' }],
      relatedPatterns: ['Linked List Cycle II (Find Start)', 'Find the Duplicate Number'],
      followUps: [{ en: 'Find the starting node of the cycle (Cycle II).', te: 'Cycle మొదలయ్యే node ను కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-6-1', 'a2z-6-2'],
  },

  {
    id: 'a2z-7-2',
    order: 2,
    title: 'Combination Sum',
    topicId: 'recursion',
    subtopic: 'Subsequences Pattern',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/combination-sum/',
    tags: ['Recursion', 'Backtracking'],
    prerequisites: ['recursion'],
    statement: {
      summary: {
        en: 'Given distinct integers `candidates` and a `target`, return all unique combinations where chosen numbers sum to `target` (each number may be used unlimited times).',
        te: 'వేర్వేరు సంఖ్యలు `candidates` మరియు `target` ఇచ్చినప్పుడు, మొత్తం `target` వచ్చేలా ఉండే అన్ని unique కలయికలను (ఒకే సంఖ్యను ఎన్నిసార్లైనా వాడవచ్చు) కనుగొనండి.',
      },
      given: { en: 'Array candidates and integer target.', te: 'Array candidates మరియు target.' },
      find: { en: 'All unique combinations summing to target.', te: 'Target వచ్చే అన్ని కలయికలు.' },
      inputFormat: 'candidates = [2,3,6,7], target = 7',
      outputFormat: '[[2,2,3],[7]]',
      constraints: ['1 <= candidates.length <= 30', '1 <= target <= 40'],
      examples: [
        {
          input: 'candidates = [2,3,6,7], target = 7',
          output: '[[2,2,3],[7]]',
          explanation: { en: '2+2+3 = 7 and 7 = 7.', te: '2+2+3 = 7 మరియు 7 = 7.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Explore Pick (stay at index `i`) and Not-Pick (move to `i+1`) without pruning.', te: 'Pick (`i` వద్దే ఉండండి) మరియు Not-Pick (`i+1` కు వెళ్ళండి) ద్వారా ప్రయత్నించండి.' },
        logic: { en: 'Recurse with `rem == 0` base case.', te: '`rem == 0` base case.' },
        algorithm: ['If rem == 0 add curr', 'If candidates[i] <= rem: pick & stay at i', 'Not pick: move to i+1'],
        cppCode: `void combHelper(int i, int rem, vector<int>& c, vector<int>& ds, vector<vector<int>>& ans) {
    if (rem == 0) { ans.push_back(ds); return; }
    if (i == (int)c.size()) return;
    if (c[i] <= rem) {
        ds.push_back(c[i]);
        combHelper(i, rem - c[i], c, ds, ans);
        ds.pop_back();
    }
    combHelper(i + 1, rem, c, ds, ans);
}`,
        codeByLang: {
          cpp: `void combHelper(int i, int rem, vector<int>& c, vector<int>& ds, vector<vector<int>>& ans) {
    if (rem == 0) { ans.push_back(ds); return; }
    if (i == (int)c.size()) return;
    if (c[i] <= rem) {
        ds.push_back(c[i]);
        combHelper(i, rem - c[i], c, ds, ans);
        ds.pop_back();
    }
    combHelper(i + 1, rem, c, ds, ans);
}`,
          java: `void combHelper(int i, int rem, int[] c, List<Integer> ds, List<List<Integer>> ans) {
    if (rem == 0) { ans.add(new ArrayList<>(ds)); return; }
    if (i == c.length) return;
    if (c[i] <= rem) {
        ds.add(c[i]);
        combHelper(i, rem - c[i], c, ds, ans);
        ds.remove(ds.size() - 1);
    }
    combHelper(i + 1, rem, c, ds, ans);
}`,
          python: `def comb_helper(i, rem, c, ds, ans):
    if rem == 0: ans.append(ds[:]); return
    if i == len(c): return
    if c[i] <= rem:
        ds.append(c[i])
        comb_helper(i, rem - c[i], c, ds, ans)
        ds.pop()
    comb_helper(i + 1, rem, c, ds, ans)`,
          javascript: `function combHelper(i, rem, c, ds, ans) {
  if (rem === 0) { ans.push([...ds]); return; }
  if (i === c.length) return;
  if (c[i] <= rem) {
    ds.push(c[i]);
    combHelper(i, rem - c[i], c, ds, ans);
    ds.pop();
  }
  combHelper(i + 1, rem, c, ds, ans);
}`,
        },
        timeComplexity: 'O(2^T · k)',
        spaceComplexity: 'O(T)',
      },
      betterNote: {
        en: 'Sorting `candidates` first lets us prune immediately when `candidates[i] > rem`.',
        te: 'ముందుగా sort చేస్తే `candidates[i] > rem` అయినప్పుడు వెంటనే prune చేయవచ్చు.',
      },
      optimal: {
        intuition: { en: 'Sort `candidates` and use loop-based backtracking from `start`: break early as soon as `candidates[i] > rem`!', te: '`candidates` ను sort చేసి `start` నుండి loop నడుపుతూ, `candidates[i] > rem` కాగానే break చేయండి!' },
        logic: { en: 'Passing `i` (not `i+1`) allows reusing `candidates[i]` while preventing duplicate permutations.', te: '`i` ని పంపడం వల్ల మళ్ళీ వాడవచ్చు కానీ పాత order లో duplicates రావు.' },
        algorithm: ['sort(candidates)', 'dfs(start, rem): if rem==0 add; for i=start..n-1: if c[i]>rem break; push, dfs(i, rem-c[i]), pop'],
        cppCode: `void dfsComb(int start, int rem, vector<int>& c, vector<int>& ds, vector<vector<int>>& ans) {
    if (rem == 0) { ans.push_back(ds); return; }
    for (int i = start; i < (int)c.size(); i++) {
        if (c[i] > rem) break;
        ds.push_back(c[i]);
        dfsComb(i, rem - c[i], c, ds, ans);
        ds.pop_back();
    }
}
vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> ans; vector<int> ds;
    dfsComb(0, target, candidates, ds, ans);
    return ans;
}`,
        codeByLang: {
          cpp: `void dfsComb(int start, int rem, vector<int>& c, vector<int>& ds, vector<vector<int>>& ans) {
    if (rem == 0) { ans.push_back(ds); return; }
    for (int i = start; i < (int)c.size(); i++) {
        if (c[i] > rem) break;
        ds.push_back(c[i]);
        dfsComb(i, rem - c[i], c, ds, ans);
        ds.pop_back();
    }
}
vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> ans; vector<int> ds;
    dfsComb(0, target, candidates, ds, ans);
    return ans;
}`,
          java: `public List<List<Integer>> combinationSum(int[] candidates, int target) {
    Arrays.sort(candidates);
    List<List<Integer>> ans = new ArrayList<>();
    dfs(0, target, candidates, new ArrayList<>(), ans);
    return ans;
}
private void dfs(int start, int rem, int[] c, List<Integer> ds, List<List<Integer>> ans) {
    if (rem == 0) { ans.add(new ArrayList<>(ds)); return; }
    for (int i = start; i < c.length; i++) {
        if (c[i] > rem) break;
        ds.add(c[i]);
        dfs(i, rem - c[i], c, ds, ans);
        ds.remove(ds.size() - 1);
    }
}`,
          python: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    ans, ds = [], []
    def dfs(start: int, rem: int) -> None:
        if rem == 0:
            ans.append(ds[:]); return
        for i in range(start, len(candidates)):
            if candidates[i] > rem:
                break
            ds.append(candidates[i])
            dfs(i, rem - candidates[i])
            ds.pop()
    dfs(0, target)
    return ans`,
          javascript: `function combinationSum(candidates, target) {
  candidates.sort((a, b) => a - b);
  const ans = [], ds = [];
  function dfs(start, rem) {
    if (rem === 0) { ans.push([...ds]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > rem) break;
      ds.push(candidates[i]);
      dfs(i, rem - candidates[i]);
      ds.pop();
    }
  }
  dfs(0, target);
  return ans;
}`,
        },
        timeComplexity: 'O(2^T · k)',
        spaceComplexity: 'O(T)',
        correctnessProof: { en: 'Non-decreasing index `i >= start` ensures each multiset is generated in exactly one canonical order.', te: '`i >= start` నియమం వల్ల ప్రతి కలయిక ఒక్కసారి మాత్రమే వస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (c[i] > rem) break;', explanation: { en: 'Prunes the entire remaining sorted suffix.', te: 'Sorted కాబట్టి పెద్ద సంఖ్యలను వెంటనే ఆపేస్తుంది.' } },
    ],
    dryRun: {
      input: 'candidates = [2,3,7], target = 7',
      headers: ['ds', 'rem', 'Action'],
      rows: [
        ['[2,2,2]', '1', 'c[0]=2 > 1 → backtrack'],
        ['[2,2,3]', '0', 'Add [2,2,3]'],
        ['[7]', '0', 'Add [7]'],
      ],
      summary: { en: 'Finds [[2,2,3], [7]].', te: '[[2,2,3], [7]] వస్తాయి.' },
    },
    complexity: {
      time: 'O(2^T · k)',
      timeReason: { en: 'Exponential in target T / min(candidates), times avg length k.', te: 'Target T ఆధారంగా exponential branches.' },
      space: 'O(T)',
      spaceReason: { en: 'Max recursion depth is target / min(candidates).', te: 'గరిష్ట stack లోతు T.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'No valid combination → returns `[]`.', te: 'సమాధానం లేకపోతే `[]`.' }],
      commonMistakes: [{ en: 'Passing `start = 0` instead of `i` (generates `[2,3,2]` and `[2,2,3]` duplicates).', te: '`i` బదులు `0` పంపడం వల్ల duplicate permutations రావడం.' }],
      observations: [{ en: 'For Combination Sum II (use each once), pass `i + 1` and skip `c[i] == c[i-1]`.', te: 'ఒక్కసారి మాత్రమే వాడాలంటే `i + 1` పంపాలి.' }],
      relatedPatterns: ['Combination Sum II', 'Subsets II'],
      followUps: [{ en: 'Return only the count of combinations? Use Coin Change II DP!', te: 'కేవలం సంఖ్య మాత్రమే కావాలంటే Coin Change II DP వాడండి.' }],
    },
    relatedProblemIds: ['a2z-7-1', 'int-5'],
  },

  {
    id: 'a2z-9-2',
    order: 2,
    title: 'Next Greater Element I',
    topicId: 'stack-queues',
    subtopic: 'Monotonic Stack',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/next-greater-element-i/',
    tags: ['Stack', 'Monotonic Stack', 'Hashing'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'For each element in `nums1` (a subset of `nums2`), find the first greater element to its right in `nums2`, or -1 if none exists.',
        te: '`nums1` లోని ప్రతి సంఖ్యకు `nums2` లో కుడివైపు ఉండే మొదటి పెద్ద సంఖ్యను (Next Greater Element) కనుగొనండి.',
      },
      given: { en: 'Distinct arrays nums1 and nums2.', te: 'Arrays nums1 మరియు nums2.' },
      find: { en: 'Array of next greater elements for nums1.', te: 'nums1 కు Next Greater Elements.' },
      inputFormat: 'nums1 = [4,1,2], nums2 = [1,3,4,2]',
      outputFormat: '[-1, 3, -1]',
      constraints: ['1 <= nums1.length <= nums2.length <= 1000'],
      examples: [
        {
          input: 'nums1 = [4,1,2], nums2 = [1,3,4,2]',
          output: '[-1, 3, -1]',
          explanation: { en: '4→-1, 1→3, 2→-1.', te: '4 కు -1, 1 కు 3, 2 కు -1.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Find `x` in `nums2`, then scan right for the first value `> x`.', te: '`nums2` లో `x` స్థానాన్ని వెతికి కుడివైపు పెద్ద సంఖ్య చూడండి.' },
        logic: { en: 'O(n1 * n2) nested scan.', te: 'O(n1 * n2) సమయం.' },
        algorithm: ['For x in nums1: locate in nums2, scan right'],
        cppCode: `vector<int> ngeBrute(vector<int>& nums1, vector<int>& nums2) {
    vector<int> ans;
    for (int x : nums1) {
        int j = find(nums2.begin(), nums2.end(), x) - nums2.begin(), res = -1;
        for (int k = j + 1; k < (int)nums2.size(); k++) if (nums2[k] > x) { res = nums2[k]; break; }
        ans.push_back(res);
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> ngeBrute(vector<int>& nums1, vector<int>& nums2) {
    vector<int> ans;
    for (int x : nums1) {
        int j = find(nums2.begin(), nums2.end(), x) - nums2.begin(), res = -1;
        for (int k = j + 1; k < (int)nums2.size(); k++) if (nums2[k] > x) { res = nums2[k]; break; }
        ans.push_back(res);
    }
    return ans;
}`,
          java: `int[] ngeBrute(int[] nums1, int[] nums2) {
    int[] ans = new int[nums1.length];
    for (int i = 0; i < nums1.length; i++) {
        int res = -1; boolean seen = false;
        for (int y : nums2) {
            if (y == nums1[i]) seen = true;
            else if (seen && y > nums1[i]) { res = y; break; }
        }
        ans[i] = res;
    }
    return ans;
}`,
          python: `def nge_brute(nums1: list[int], nums2: list[int]) -> list[int]:
    ans = []
    for x in nums1:
        idx = nums2.index(x)
        ans.append(next((y for y in nums2[idx+1:] if y > x), -1))
    return ans`,
          javascript: `function ngeBrute(nums1, nums2) {
  return nums1.map((x) => {
    const idx = nums2.indexOf(x);
    for (let j = idx + 1; j < nums2.length; j++) if (nums2[j] > x) return nums2[j];
    return -1;
  });
}`,
        },
        timeComplexity: 'O(n1 · n2)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'A Monotonic Decreasing Stack + HashMap precomputes all NGEs in O(n1 + n2).',
        te: 'Monotonic Stack + HashMap O(n1 + n2) లో అన్ని NGE లను కనుగొంటుంది.',
      },
      optimal: {
        intuition: { en: 'Scan `nums2` with a decreasing monotonic stack. Whenever `x > st.top()`, `x` is the Next Greater Element for `st.top()`!', te: 'తగ్గుతున్న క్రమంలో ఉండే stack వాడి, `x > st.top()` అయినప్పుడల్లా `st.top()` యొక్క NGE `x` అవుతుంది!' },
        logic: { en: 'Record `nge[st.top()] = x` in an `unordered_map`, then look up each `nums1[i]`.', te: '`unordered_map` లో NGE సేవ్ చేసి `nums1` కు ఇవ్వండి.' },
        algorithm: ['For x in nums2: while !st.empty() && x > st.top(): nge[st.top()]=x; st.pop(); st.push(x)', 'Map nums1 using nge'],
        cppCode: `vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
    unordered_map<int, int> nge;
    stack<int> st;
    for (int x : nums2) {
        while (!st.empty() && x > st.top()) {
            nge[st.top()] = x;
            st.pop();
        }
        st.push(x);
    }
    vector<int> ans;
    for (int x : nums1) ans.push_back(nge.count(x) ? nge[x] : -1);
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
    unordered_map<int, int> nge;
    stack<int> st;
    for (int x : nums2) {
        while (!st.empty() && x > st.top()) {
            nge[st.top()] = x;
            st.pop();
        }
        st.push(x);
    }
    vector<int> ans;
    for (int x : nums1) ans.push_back(nge.count(x) ? nge[x] : -1);
    return ans;
}`,
          java: `public int[] nextGreaterElement(int[] nums1, int[] nums2) {
    Map<Integer, Integer> nge = new HashMap<>();
    Deque<Integer> st = new ArrayDeque<>();
    for (int x : nums2) {
        while (!st.isEmpty() && x > st.peek()) nge.put(st.pop(), x);
        st.push(x);
    }
    int[] ans = new int[nums1.length];
    for (int i = 0; i < nums1.length; i++) ans[i] = nge.getOrDefault(nums1[i], -1);
    return ans;
}`,
          python: `def nextGreaterElement(nums1: list[int], nums2: list[int]) -> list[int]:
    nge, st = {}, []
    for x in nums2:
        while st and x > st[-1]:
            nge[st.pop()] = x
        st.append(x)
    return [nge.get(x, -1) for x in nums1]`,
          javascript: `function nextGreaterElement(nums1, nums2) {
  const nge = new Map(), st = [];
  for (const x of nums2) {
    while (st.length && x > st[st.length - 1]) nge.set(st.pop(), x);
    st.push(x);
  }
  return nums1.map((x) => nge.get(x) ?? -1);
}`,
        },
        timeComplexity: 'O(n1 + n2)',
        spaceComplexity: 'O(n2)',
        correctnessProof: { en: 'Each element in `nums2` is pushed and popped at most once.', te: 'ప్రతి element ఒక్కసారి మాత్రమే push/pop అవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'while (!st.empty() && x > st.top())', explanation: { en: 'Pops all smaller waiting elements and assigns `x` as their NGE.', te: '`x` కంటే చిన్న elements అన్నింటికీ `x` ని NGE గా పెడుతుంది.' } },
    ],
    dryRun: {
      input: 'nums2 = [1, 3, 4, 2]',
      headers: ['x', 'Stack (after)', 'nge map'],
      rows: [
        ['1', '[1]', '{}'],
        ['3', '[3]', '{1:3}'],
        ['4', '[4]', '{1:3, 3:4}'],
        ['2', '[4, 2]', '{1:3, 3:4}'],
      ],
      summary: { en: 'Queries for [4,1,2] → [-1, 3, -1].', te: '[4,1,2] కు [-1, 3, -1] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n1 + n2)',
      timeReason: { en: 'Amortized O(1) per element.', te: 'ప్రతి element కు సగటున O(1).' },
      space: 'O(n2)',
      spaceReason: { en: 'Stack and map hold up to n2 elements.', te: 'Stack మరియు map కోసం O(n2).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Strictly decreasing `nums2` → all `-1`.', te: 'వరుసగా తగ్గే array కు అన్నీ `-1`.' }],
      commonMistakes: [{ en: 'Storing values in `nge` when duplicates exist (Next Greater II uses indices).', te: 'Duplicates ఉన్నప్పుడు indices బదులు values వాడటం.' }],
      observations: [{ en: 'Core Monotonic Stack template.', te: 'ఇది Monotonic Stack కు ప్రధాన template.' }],
      relatedPatterns: ['Next Greater Element II (Circular)', 'Daily Temperatures'],
      followUps: [{ en: 'What if `nums2` is circular? Iterate `2*n` with `i % n`.', te: 'Circular array అయితే `2*n` వరకు loop తిప్పండి.' }],
    },
    relatedProblemIds: ['a2z-9-1'],
  },

  {
    id: 'a2z-10-2',
    order: 2,
    title: 'Max Consecutive Ones III',
    topicId: 'sliding-window',
    subtopic: 'Medium Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/',
    tags: ['Sliding Window', 'Two Pointers', 'Arrays'],
    prerequisites: ['sliding-window', 'arrays'],
    statement: {
      summary: {
        en: 'Given a binary array `nums` and an integer `k`, return the maximum number of consecutive `1`s in the array if you can flip at most `k` `0`s.',
        te: '0లు మరియు 1లు ఉన్న array `nums` మరియు `k` ఇచ్చినప్పుడు, గరిష్టంగా `k` సున్నాలను `1`లుగా మార్చి పొందగల వరుస `1`ల గరిష్ట పొడవును కనుగొనండి.',
      },
      given: { en: 'Binary array nums and integer k.', te: 'Binary array nums మరియు k.' },
      find: { en: 'Maximum window length containing at most k zeros.', te: 'గరిష్టంగా k సున్నాలు ఉన్న window పొడవు.' },
      inputFormat: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2',
      outputFormat: '6',
      constraints: ['1 <= nums.length <= 10^5', '0 <= k <= nums.length'],
      examples: [
        {
          input: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2',
          output: '6',
          explanation: { en: 'Flipping the two 0s at indices 4 and 5 (or 5 and 10) gives 6 consecutive 1s.', te: 'రెండు సున్నాలను మార్చడం ద్వారా గరిష్టంగా 6 వరుస 1లు వస్తాయి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check every subarray `[i..j]` counting zeros.', te: 'ప్రతి subarray లో సున్నాలను లెక్కించండి.' },
        logic: { en: 'Break when `zeros > k`.', te: '`zeros > k` అయితే ఆపండి.' },
        algorithm: ['Nested loop i..j counting zeros <= k'],
        cppCode: `int longestOnesBrute(vector<int>& nums, int k) {
    int best = 0, n = nums.size();
    for (int i = 0; i < n; i++) {
        int z = 0;
        for (int j = i; j < n; j++) {
            if (nums[j] == 0) z++;
            if (z > k) break;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
        codeByLang: {
          cpp: `int longestOnesBrute(vector<int>& nums, int k) {
    int best = 0, n = nums.size();
    for (int i = 0; i < n; i++) {
        int z = 0;
        for (int j = i; j < n; j++) {
            if (nums[j] == 0) z++;
            if (z > k) break;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
          java: `int longestOnesBrute(int[] nums, int k) {
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        int z = 0;
        for (int j = i; j < nums.length; j++) {
            if (nums[j] == 0) z++;
            if (z > k) break;
            best = Math.max(best, j - i + 1);
        }
    }
    return best;
}`,
          python: `def longest_ones_brute(nums: list[int], k: int) -> int:
    best = 0
    for i in range(len(nums)):
        z = 0
        for j in range(i, len(nums)):
            if nums[j] == 0: z += 1
            if z > k: break
            best = max(best, j - i + 1)
    return best`,
          javascript: `function longestOnesBrute(nums, k) {
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let z = 0;
    for (let j = i; j < nums.length; j++) {
      if (nums[j] === 0) z++;
      if (z > k) break;
      best = Math.max(best, j - i + 1);
    }
  }
  return best;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Variable Sliding Window finds the exact maximum window in O(n) time and O(1) space.',
        te: 'Sliding Window O(n) time మరియు O(1) space లో పరిష్కరిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Reframe as: "Find the longest subarray with at most `k` zeros." Expand `right`, and if `zeros > k`, shrink `left` until `zeros <= k`.', te: '"గరిష్టంగా `k` సున్నాలు ఉన్న అత్యంత పొడవైన subarray" ను Sliding Window ద్వారా కనుగొనండి.' },
        logic: { en: 'Track `zeros` in `[left..right]`; shrink `left++` while `zeros > k`, then update `best`.', te: '`zeros > k` ఉన్నప్పుడు `left++` చేస్తూ `best` ను అప్‌డేట్ చేయండి.' },
        algorithm: ['left = 0, zeros = 0, best = 0', 'For right=0..n-1: if nums[right]==0 zeros++; while zeros>k: if nums[left++]==0 zeros--; best=max(best, right-left+1)'],
        cppCode: `int longestOnes(vector<int>& nums, int k) {
    int left = 0, zeros = 0, best = 0;
    for (int right = 0; right < (int)nums.size(); right++) {
        if (nums[right] == 0) zeros++;
        while (zeros > k) {
            if (nums[left++] == 0) zeros--;
        }
        best = max(best, right - left + 1);
    }
    return best;
}`,
        codeByLang: {
          cpp: `int longestOnes(vector<int>& nums, int k) {
    int left = 0, zeros = 0, best = 0;
    for (int right = 0; right < (int)nums.size(); right++) {
        if (nums[right] == 0) zeros++;
        while (zeros > k) {
            if (nums[left++] == 0) zeros--;
        }
        best = max(best, right - left + 1);
    }
    return best;
}`,
          java: `public int longestOnes(int[] nums, int k) {
    int left = 0, zeros = 0, best = 0;
    for (int right = 0; right < nums.length; right++) {
        if (nums[right] == 0) zeros++;
        while (zeros > k) {
            if (nums[left++] == 0) zeros--;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
          python: `def longestOnes(nums: list[int], k: int) -> int:
    left = zeros = best = 0
    for right, x in enumerate(nums):
        if x == 0:
            zeros += 1
        while zeros > k:
            if nums[left] == 0:
                zeros -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
          javascript: `function longestOnes(nums, k) {
  let left = 0, zeros = 0, best = 0;
  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) zeros++;
    while (zeros > k) {
      if (nums[left++] === 0) zeros--;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Both `left` and `right` advance monotonically from 0 to n-1.', te: '`left` మరియు `right` ముందుకు మాత్రమే వెళ్తాయి కాబట్టి మొత్తం సమయం O(n).' },
      },
    },
    codeExplanation: [
      { line: 'while (zeros > k) { if (nums[left++] == 0) zeros--; }', explanation: { en: 'Shrinks window until at most `k` zeros remain.', te: 'Window లో `k` సున్నాలు మాత్రమే ఉండేవరకు ఎడమవైపు నుండి తగ్గిస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [1, 0, 0, 1, 1], k = 1',
      headers: ['right', 'left', 'zeros', 'best'],
      rows: [
        ['0 (1)', '0', '0', '1'],
        ['1 (0)', '0', '1', '2'],
        ['2 (0)', '2', '1', '2'],
        ['4 (1)', '2', '1', '3'],
      ],
      summary: { en: 'Max length = 3.', te: 'గరిష్ట పొడవు 3.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each element enters and leaves the window at most once.', te: 'ప్రతి element గరిష్టంగా ఒక్కసారి మాత్రమే window లోకి వస్తుంది/వెళ్తుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant variables.', te: 'స్థిర variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'k = 0 (no flips allowed); k >= count of zeros (entire array).', te: 'k = 0 లేదా k చాలా పెద్దదైనప్పుడు.' }],
      commonMistakes: [{ en: 'Decrementing `zeros` even when `nums[left] == 1`.', te: '`nums[left] == 1` అయినప్పుడు కూడా `zeros` తగ్గించడం.' }],
      observations: [{ en: 'Replacing `while` with `if` avoids shrinking window size, giving strict O(n) single-step.', te: '`while` బదులు `if` వాడితే window తగ్గదు.' }],
      relatedPatterns: ['Fruit Into Baskets', 'Longest Repeating Character Replacement'],
      followUps: [{ en: 'What if the input is an infinite stream? `while` loop handles it with a queue of zero indices.', te: 'Infinite stream అయితే zero indices ను queue లో ఉంచాలి.' }],
    },
    relatedProblemIds: ['a2z-10-1'],
  },
];
