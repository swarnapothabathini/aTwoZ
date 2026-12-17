import type { Problem } from '../../types/dsa';

export const STRIVER_BATCH3_TEN: Problem[] = [
  {
    id: 'a2z-8-2',
    order: 2,
    title: 'Number of 1 Bits (Count Set Bits)',
    topicId: 'bit-manipulation',
    subtopic: 'Bit Manipulation Basics',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/number-of-1-bits/',
    tags: ['Bit Manipulation'],
    prerequisites: ['bit-manipulation'],
    statement: {
      summary: {
        en: 'Given a positive integer `n`, return the number of set bits (`1`s) in its binary representation (Hamming weight).',
        te: 'ధన పూర్ణాంకం `n` యొక్క binary రూపంలో ఉన్న `1`ల సంఖ్యను (set bits) కనుగొనండి.',
      },
      given: { en: 'Unsigned/positive integer n.', te: 'పూర్ణాంకం n.' },
      find: { en: 'Count of 1 bits.', te: '1 bits సంఖ్య.' },
      inputFormat: 'n = 11 (1011₂)',
      outputFormat: '3',
      constraints: ['1 <= n <= 2^31 - 1'],
      examples: [
        { input: 'n = 11', output: '3', explanation: { en: '11 in binary is 1011, which has three 1s.', te: '11 = 1011₂ లో మూడు 1లు ఉన్నాయి.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check all 32 bit positions using `(n >> i) & 1`.', te: '32 bits ను ఒక్కొక్కటిగా తనిఖీ చేయండి.' },
        logic: { en: 'Loop i = 0..31.', te: 'i = 0..31 loop.' },
        algorithm: ['For i=0..31: cnt += (n >> i) & 1'],
        cppCode: `int hammingBrute(uint32_t n) {
    int cnt = 0;
    for (int i = 0; i < 32; i++) cnt += (n >> i) & 1;
    return cnt;
}`,
        codeByLang: {
          cpp: `int hammingBrute(uint32_t n) {
    int cnt = 0;
    for (int i = 0; i < 32; i++) cnt += (n >> i) & 1;
    return cnt;
}`,
          java: `int hammingBrute(int n) {
    int cnt = 0;
    for (int i = 0; i < 32; i++) cnt += (n >>> i) & 1;
    return cnt;
}`,
          python: `def hamming_brute(n: int) -> int:
    return sum((n >> i) & 1 for i in range(32))`,
          javascript: `function hammingBrute(n) {
  let cnt = 0;
  for (let i = 0; i < 32; i++) cnt += (n >>> i) & 1;
  return cnt;
}`,
        },
        timeComplexity: 'O(32) = O(1)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Brian Kernighan’s `n &= (n - 1)` skips all zero bits and runs in O(number of set bits).',
        te: 'Brian Kernighan యొక్క `n &= (n - 1)` కేవలం 1-bits పైనే నడుస్తుంది.',
      },
      optimal: {
        intuition: { en: '`n & (n - 1)` always clears the rightmost set bit of `n`. Count how many times we can do this before `n` becomes 0!', te: '`n & (n - 1)` ఎప్పుడూ కుడివైపు చివరి `1` bit ను తొలగిస్తుంది. `n` సున్నా అయ్యే వరకు ఎన్నిసార్లు జరుగుతుందో లెక్కించండి.' },
        logic: { en: 'While `n > 0`, `n &= (n - 1); cnt++;`.', te: '`n > 0` ఉన్నంతవరకు `n &= (n - 1)` చేసి `cnt++`.' },
        algorithm: ['cnt = 0', 'while n != 0: n &= (n - 1); cnt++', 'return cnt'],
        cppCode: `int hammingWeight(int n) {
    int cnt = 0;
    while (n != 0) {
        n &= (n - 1);
        cnt++;
    }
    return cnt;
}`,
        codeByLang: {
          cpp: `int hammingWeight(int n) {
    int cnt = 0;
    while (n != 0) {
        n &= (n - 1);
        cnt++;
    }
    return cnt;
}`,
          java: `public int hammingWeight(int n) {
    int cnt = 0;
    while (n != 0) {
        n &= (n - 1);
        cnt++;
    }
    return cnt;
}`,
          python: `def hammingWeight(n: int) -> int:
    cnt = 0
    while n:
        n &= n - 1
        cnt += 1
    return cnt`,
          javascript: `function hammingWeight(n) {
  let cnt = 0;
  while (n !== 0) {
    n &= n - 1;
    cnt++;
  }
  return cnt;
}`,
        },
        timeComplexity: 'O(set bits)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Subtracting 1 flips the lowest 1 to 0 and all trailing 0s to 1; ANDing with `n` clears that lowest 1.', te: '`n - 1` తో AND చేయడం వల్ల చివరి 1-bit తొలగిపోతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'n &= (n - 1);', explanation: { en: 'Clears the lowest set bit in O(1).', te: 'చివరి 1-bit ను O(1) లో తొలగిస్తుంది.' } },
    ],
    dryRun: {
      input: 'n = 11 (1011₂)',
      headers: ['Step', 'n (binary)', 'cnt'],
      rows: [
        ['1', '1011 & 1010 = 1010', '1'],
        ['2', '1010 & 1001 = 1000', '2'],
        ['3', '1000 & 0111 = 0000', '3'],
      ],
      summary: { en: 'Returns 3.', te: '3 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(set bits) <= O(32)',
      timeReason: { en: 'Loop executes once per 1-bit.', te: 'ప్రతి 1-bit కు ఒక్కసారి loop నడుస్తుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'One counter variable.', te: 'ఒకే counter variable.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'n = 0 → 0.', te: 'n = 0 కు 0.' }],
      commonMistakes: [{ en: 'Using `>>` on signed negative ints without unsigned shift.', te: 'Negative ints పై signed shift వాడటం.' }],
      observations: [{ en: 'Power of 2 check is literally `n > 0 && (n & (n - 1)) == 0`.', te: 'Power of 2 పరీక్ష కూడా ఇదే సూత్రం.' }],
      relatedPatterns: ['Counting Bits (0..n)', 'Power of Two'],
      followUps: [{ en: 'Count set bits for all numbers `0..n` in O(n) total.', te: '0 నుండి n వరకు అన్నింటి set bits ను O(n) లో లెక్కించండి.' }],
    },
    relatedProblemIds: ['a2z-8-1'],
  },

  {
    id: 'a2z-11-2',
    order: 2,
    title: 'Top K Frequent Elements',
    topicId: 'heaps',
    subtopic: 'Medium Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
    tags: ['Heaps', 'Hashing', 'Bucket Sort'],
    prerequisites: ['heaps', 'arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums` and an integer `k`, return the `k` most frequent elements.',
        te: 'పూర్ణాంకాల array `nums` మరియు `k` ఇచ్చినప్పుడు, ఎక్కువసార్లు వచ్చిన `k` elements ను కనుగొనండి.',
      },
      given: { en: 'Array nums and integer k.', te: 'Array nums మరియు k.' },
      find: { en: 'Any order of the k most frequent elements.', te: 'ఎక్కువసార్లు వచ్చిన k elements.' },
      inputFormat: 'nums = [1,1,1,2,2,3], k = 2',
      outputFormat: '[1, 2]',
      constraints: ['1 <= nums.length <= 10^5'],
      examples: [
        { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1, 2]', explanation: { en: '1 appears 3 times, 2 appears 2 times.', te: '1 మూడుసార్లు, 2 రెండుసార్లు వచ్చాయి.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Count frequencies in a map, sort pairs by frequency, take top k.', te: 'Map లో frequencies లెక్కించి sort చేయండి.' },
        logic: { en: 'O(n log n) sorting.', te: 'O(n log n) sorting.' },
        algorithm: ['Build freq map', 'Sort by freq descending', 'Take first k'],
        cppCode: `vector<int> topKBrute(vector<int>& nums, int k) {
    unordered_map<int, int> mp;
    for (int x : nums) mp[x]++;
    vector<pair<int,int>> v(mp.begin(), mp.end());
    sort(v.begin(), v.end(), [](auto& a, auto& b){ return a.second > b.second; });
    vector<int> ans;
    for (int i = 0; i < k; i++) ans.push_back(v[i].first);
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> topKBrute(vector<int>& nums, int k) {
    unordered_map<int, int> mp;
    for (int x : nums) mp[x]++;
    vector<pair<int,int>> v(mp.begin(), mp.end());
    sort(v.begin(), v.end(), [](auto& a, auto& b){ return a.second > b.second; });
    vector<int> ans;
    for (int i = 0; i < k; i++) ans.push_back(v[i].first);
    return ans;
}`,
          java: `int[] topKBrute(int[] nums, int k) {
    Map<Integer, Integer> mp = new HashMap<>();
    for (int x : nums) mp.put(x, mp.getOrDefault(x, 0) + 1);
    List<Integer> keys = new ArrayList<>(mp.keySet());
    keys.sort((a, b) -> mp.get(b) - mp.get(a));
    int[] ans = new int[k];
    for (int i = 0; i < k; i++) ans[i] = keys.get(i);
    return ans;
}`,
          python: `def top_k_brute(nums: list[int], k: int) -> list[int]:
    from collections import Counter
    return [x for x, _ in Counter(nums).most_common(k)]`,
          javascript: `function topKBrute(nums, k) {
  const mp = new Map();
  for (const x of nums) mp.set(x, (mp.get(x) || 0) + 1);
  return [...mp.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map((e) => e[0]);
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Bucket Sort by frequency achieves true O(n) linear time!',
        te: 'Frequency ఆధారంగా Bucket Sort చేస్తే O(n) సమయం వస్తుంది!',
      },
      optimal: {
        intuition: { en: 'Since frequency is at most `n`, create `buckets[freq]` lists and collect from `freq = n` down to `1` until `k` elements are gathered.', te: 'గరిష్ట frequency `n` కాబట్టి `buckets[freq]` తయారుచేసి `n` నుండి `1` వరకు మొదటి `k` elements తీసుకోండి.' },
        logic: { en: 'Count freq in map, place into `buckets[freq]`, iterate buckets from back.', te: 'Map తర్వాత `buckets[freq]` లో వేసి వెనుక నుండి సేకరించండి.' },
        algorithm: ['freq map', 'buckets[n+1]', 'collect k elements from buckets[n..1]'],
        cppCode: `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> mp;
    for (int x : nums) mp[x]++;
    int n = nums.size();
    vector<vector<int>> buckets(n + 1);
    for (auto& [val, f] : mp) buckets[f].push_back(val);
    vector<int> ans;
    for (int f = n; f >= 1 && (int)ans.size() < k; f--) {
        for (int val : buckets[f]) {
            ans.push_back(val);
            if ((int)ans.size() == k) break;
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> mp;
    for (int x : nums) mp[x]++;
    int n = nums.size();
    vector<vector<int>> buckets(n + 1);
    for (auto& [val, f] : mp) buckets[f].push_back(val);
    vector<int> ans;
    for (int f = n; f >= 1 && (int)ans.size() < k; f--) {
        for (int val : buckets[f]) {
            ans.push_back(val);
            if ((int)ans.size() == k) break;
        }
    }
    return ans;
}`,
          java: `public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> mp = new HashMap<>();
    for (int x : nums) mp.put(x, mp.getOrDefault(x, 0) + 1);
    List<Integer>[] buckets = new List[nums.length + 1];
    for (int key : mp.keySet()) {
        int f = mp.get(key);
        if (buckets[f] == null) buckets[f] = new ArrayList<>();
        buckets[f].add(key);
    }
    int[] ans = new int[k];
    int idx = 0;
    for (int f = nums.length; f >= 1 && idx < k; f--) {
        if (buckets[f] != null)
            for (int v : buckets[f]) if (idx < k) ans[idx++] = v;
    }
    return ans;
}`,
          python: `def topKFrequent(nums: list[int], k: int) -> list[int]:
    from collections import Counter
    freq = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for val, f in freq.items():
        buckets[f].append(val)
    ans = []
    for f in range(len(nums), 0, -1):
        for val in buckets[f]:
            ans.append(val)
            if len(ans) == k:
                return ans
    return ans`,
          javascript: `function topKFrequent(nums, k) {
  const mp = new Map();
  for (const x of nums) mp.set(x, (mp.get(x) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, f] of mp.entries()) buckets[f].push(val);
  const ans = [];
  for (let f = nums.length; f >= 1 && ans.length < k; f--) {
    for (const val of buckets[f]) {
      ans.push(val);
      if (ans.length === k) return ans;
    }
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'No element can appear more than `n` times, so scanning `buckets[n..1]` visits elements in strictly non-increasing frequency order.', te: 'ఏ సంఖ్య కూడా `n` కంటే ఎక్కువసార్లు రాదు కాబట్టి `buckets[n..1]` సరైన క్రమాన్ని ఇస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'buckets[f].push_back(val);', explanation: { en: 'Groups numbers by their exact frequency.', te: 'సంఖ్యలను వాటి frequency ఆధారంగా groups చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [1,1,1,2,2,3], k = 2',
      headers: ['freq', 'bucket[freq]', 'ans'],
      rows: [
        ['3', '[1]', '[1]'],
        ['2', '[2]', '[1, 2] → size == 2, stop'],
      ],
      summary: { en: 'Returns [1, 2] in O(n).', te: 'O(n) లో [1, 2] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Counting + bucket placement + single scan.', te: 'లెక్కింపు + bucket scan అన్నీ O(n).' },
      space: 'O(n)',
      spaceReason: { en: 'Map and buckets of total size n.', te: 'Map మరియు buckets కు O(n).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'k == unique elements count.', te: 'k మరియు unique elements సమానమైనప్పుడు.' }],
      commonMistakes: [{ en: 'Sorting all elements instead of using O(n log k) heap or O(n) buckets.', te: 'O(n log n) sorting వాడటం.' }],
      observations: [{ en: 'Min-Heap of size k gives O(n log k) when `n` is huge.', te: 'Min-Heap O(n log k) ఇస్తుంది.' }],
      relatedPatterns: ['Kth Largest Element', 'Sort Characters By Frequency'],
      followUps: [{ en: 'Solve using a Min-Heap of size k.', te: 'k size Min-Heap తో చేయండి.' }],
    },
    relatedProblemIds: ['a2z-11-1'],
  },

  {
    id: 'a2z-12-2',
    order: 2,
    title: 'N Meetings in One Room',
    topicId: 'greedy',
    subtopic: 'Medium/Hard',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1',
    tags: ['Greedy', 'Sorting', 'Intervals'],
    prerequisites: ['greedy', 'sorting'],
    statement: {
      summary: {
        en: 'Given `start[i]` and `end[i]` times of N meetings, find the maximum number of non-overlapping meetings that can be held in one room (a meeting cannot start at the exact end time of the previous meeting).',
        te: 'N సమావేశాల `start[i]`, `end[i]` సమయాలు ఇచ్చినప్పుడు, ఒకే గదిలో నిర్వహించగల గరిష్ట సమావేశాల సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'Arrays start and end of size N.', te: 'Arrays start మరియు end.' },
      find: { en: 'Maximum number of meetings.', te: 'గరిష్ట సమావేశాల సంఖ్య.' },
      inputFormat: 'start = [1,3,0,5,8,5], end = [2,4,6,7,9,9]',
      outputFormat: '4',
      constraints: ['1 <= N <= 10^5'],
      examples: [
        { input: 'start=[1,3,0,5,8,5], end=[2,4,6,7,9,9]', output: '4', explanation: { en: 'Meetings (1,2), (3,4), (5,7), (8,9) can be held.', te: '(1,2), (3,4), (5,7), (8,9) మొత్తం 4.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Sort by start time and use recursion/DP to pick or skip.', te: 'DP ద్వారా ప్రతి meeting తీసుకోవాలా వద్దా అని చూడండి.' },
        logic: { en: 'O(n²) DP.', te: 'O(n²) DP.' },
        algorithm: ['Sort by start', 'DP longest chain'],
        cppCode: `// O(n^2) DP is suboptimal; Greedy earliest-finish-time is O(n log n)`,
        codeByLang: {
          cpp: `// O(n^2) DP is suboptimal; Greedy earliest-finish-time is O(n log n)`,
          java: `// O(n^2) DP is suboptimal; Greedy earliest-finish-time is O(n log n)`,
          python: `# O(n^2) DP is suboptimal; Greedy earliest-finish-time is O(n log n)`,
          javascript: `// O(n^2) DP is suboptimal; Greedy earliest-finish-time is O(n log n)`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Sorting by earliest finish time greedily maximizes remaining room availability.',
        te: 'అతి త్వరగా ముగిసే meeting ప్రకారం sort చేయడం ద్వారా O(n log n) లో గరిష్ట ఫలితం వస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Always pick the meeting that finishes earliest! That leaves the maximum possible time for subsequent meetings.', te: 'ఎప్పుడూ త్వరగా ముగిసే meeting ను ఎంచుకుంటే తర్వాతి meetings కు ఎక్కువ సమయం మిగులుతుంది.' },
        logic: { en: 'Pair `(end[i], start[i])`, sort ascending by `end`, then greedily select whenever `start > lastEnd`.', te: '`(end, start)` ప్రకారం sort చేసి `start > lastEnd` అయినప్పుడల్లా ఎంచుకోండి.' },
        algorithm: ['Create pairs (end[i], start[i])', 'Sort by end', 'cnt = 0, lastEnd = -1; for (e, s): if s > lastEnd: cnt++, lastEnd = e'],
        cppCode: `int maxMeetings(vector<int>& start, vector<int>& end) {
    int n = start.size();
    vector<pair<int, int>> m(n);
    for (int i = 0; i < n; i++) m[i] = {end[i], start[i]};
    sort(m.begin(), m.end());
    int cnt = 0, lastEnd = -1;
    for (auto& [e, s] : m) {
        if (s > lastEnd) {
            cnt++;
            lastEnd = e;
        }
    }
    return cnt;
}`,
        codeByLang: {
          cpp: `int maxMeetings(vector<int>& start, vector<int>& end) {
    int n = start.size();
    vector<pair<int, int>> m(n);
    for (int i = 0; i < n; i++) m[i] = {end[i], start[i]};
    sort(m.begin(), m.end());
    int cnt = 0, lastEnd = -1;
    for (auto& [e, s] : m) {
        if (s > lastEnd) {
            cnt++;
            lastEnd = e;
        }
    }
    return cnt;
}`,
          java: `public int maxMeetings(int[] start, int[] end) {
    int n = start.length;
    int[][] m = new int[n][2];
    for (int i = 0; i < n; i++) { m[i][0] = start[i]; m[i][1] = end[i]; }
    Arrays.sort(m, (a, b) -> Integer.compare(a[1], b[1]));
    int cnt = 0, lastEnd = -1;
    for (int[] x : m) {
        if (x[0] > lastEnd) { cnt++; lastEnd = x[1]; }
    }
    return cnt;
}`,
          python: `def maxMeetings(start: list[int], end: list[int]) -> int:
    meetings = sorted(zip(end, start))
    cnt, last_end = 0, -1
    for e, s in meetings:
        if s > last_end:
            cnt += 1
            last_end = e
    return cnt`,
          javascript: `function maxMeetings(start, end) {
  const m = start.map((s, i) => [s, end[i]]).sort((a, b) => a[1] - b[1]);
  let cnt = 0, lastEnd = -1;
  for (const [s, e] of m) {
    if (s > lastEnd) { cnt++; lastEnd = e; }
  }
  return cnt;
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Exchange argument: replacing the first meeting in any optimal schedule with the earliest-ending meeting remains valid and non-overlapping.', te: 'మొదటి meeting ను అతి త్వరగా ముగిసే దానితో మార్చినా మిగతా schedule చెడిపోదు.' },
      },
    },
    codeExplanation: [
      { line: 'if (s > lastEnd)', explanation: { en: 'Strict `>` because a new meeting cannot start at the exact end time.', te: 'పాత meeting ముగిసిన తర్వాతే కొత్తది మొదలవ్వాలి కాబట్టి `>`.' } },
    ],
    dryRun: {
      input: 'sorted by end: (1,2), (3,4), (0,6), (5,7), (8,9)',
      headers: ['Meeting', 'lastEnd', 'Pick?'],
      rows: [
        ['(1,2)', '-1', 'Yes → lastEnd=2, cnt=1'],
        ['(3,4)', '2', 'Yes → lastEnd=4, cnt=2'],
        ['(0,6)', '4', 'No (0 <= 4)'],
        ['(5,7)', '4', 'Yes → lastEnd=7, cnt=3'],
        ['(8,9)', '7', 'Yes → lastEnd=9, cnt=4'],
      ],
      summary: { en: 'Max meetings = 4.', te: 'గరిష్టంగా 4 సమావేశాలు.' },
    },
    complexity: {
      time: 'O(n log n)',
      timeReason: { en: 'Sorting n meetings + O(n) linear scan.', te: 'Sorting O(n log n) + O(n) scan.' },
      space: 'O(n)',
      spaceReason: { en: 'Array of meeting pairs.', te: 'Meetings pairs కోసం O(n).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Meeting starting at time 0 (`lastEnd = -1` handles `0 > -1`).', te: '0 వద్ద మొదలయ్యే meeting కోసం `lastEnd = -1`.' }],
      commonMistakes: [{ en: 'Sorting by start time or duration instead of end time.', te: 'End time బదులు start time తో sort చేయడం.' }],
      observations: [{ en: 'Classic Activity Selection Problem.', te: 'Activity Selection Problem.' }],
      relatedPatterns: ['Non-overlapping Intervals', 'Minimum Platforms'],
      followUps: [{ en: 'How many rooms are needed if ALL meetings must be scheduled? (Meeting Rooms II).', te: 'అన్ని meetings జరపడానికి ఎన్ని గదులు కావాలి?' }],
    },
    relatedProblemIds: ['a2z-12-1', 'int-3'],
  },

  {
    id: 'a2z-13-2',
    order: 2,
    title: 'Binary Tree Level Order Traversal (BFS)',
    topicId: 'binary-trees',
    subtopic: 'Traversals',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    tags: ['Binary Trees', 'BFS', 'Queue'],
    prerequisites: ['binary-trees', 'stack-queues'],
    statement: {
      summary: {
        en: 'Given the `root` of a binary tree, return its level order traversal (values grouped level by level from left to right).',
        te: 'Binary tree యొక్క `root` ఇచ్చినప్పుడు, ప్రతి level లోని విలువలను ఎడమ నుండి కుడికి జాబితాగా return చేయండి.',
      },
      given: { en: 'Root of binary tree.', te: 'Binary tree root.' },
      find: { en: '2D list of level-by-level values.', te: 'Level-by-level 2D జాబితా.' },
      inputFormat: 'root = [3,9,20,null,null,15,7]',
      outputFormat: '[[3],[9,20],[15,7]]',
      constraints: ['0 <= nodes <= 2000'],
      examples: [
        { input: '[3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]', explanation: { en: 'Level 0: [3], Level 1: [9,20], Level 2: [15,7].', te: 'Level 0: [3], Level 1: [9,20], Level 2: [15,7].' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use DFS passing `level` and append to `ans[level]`.', te: 'DFS లో `level` పంపి `ans[level]` లో చేర్చండి.' },
        logic: { en: 'Preorder DFS with depth tracking.', te: 'Depth తో Preorder DFS.' },
        algorithm: ['dfs(node, level): if level == ans.size() ans.push_back({}); ans[level].push_back(val)'],
        cppCode: `void dfsLevel(TreeNode* root, int lvl, vector<vector<int>>& ans) {
    if (!root) return;
    if (lvl == (int)ans.size()) ans.push_back({});
    ans[lvl].push_back(root->val);
    dfsLevel(root->left, lvl + 1, ans);
    dfsLevel(root->right, lvl + 1, ans);
}`,
        codeByLang: {
          cpp: `void dfsLevel(TreeNode* root, int lvl, vector<vector<int>>& ans) {
    if (!root) return;
    if (lvl == (int)ans.size()) ans.push_back({});
    ans[lvl].push_back(root->val);
    dfsLevel(root->left, lvl + 1, ans);
    dfsLevel(root->right, lvl + 1, ans);
}`,
          java: `void dfsLevel(TreeNode root, int lvl, List<List<Integer>> ans) {
    if (root == null) return;
    if (lvl == ans.size()) ans.add(new ArrayList<>());
    ans.get(lvl).add(root.val);
    dfsLevel(root.left, lvl + 1, ans);
    dfsLevel(root.right, lvl + 1, ans);
}`,
          python: `def dfs_level(root, lvl, ans):
    if not root: return
    if lvl == len(ans): ans.append([])
    ans[lvl].append(root.val)
    dfs_level(root.left, lvl + 1, ans)
    dfs_level(root.right, lvl + 1, ans)`,
          javascript: `function dfsLevel(root, lvl, ans) {
  if (!root) return;
  if (lvl === ans.length) ans.push([]);
  ans[lvl].push(root.val);
  dfsLevel(root.left, lvl + 1, ans);
  dfsLevel(root.right, lvl + 1, ans);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(H)',
      },
      betterNote: {
        en: 'Queue-based BFS processes each level cleanly in FIFO order without recursion.',
        te: 'Queue తో చేసే BFS recursion లేకుండా ప్రతి level ను స్పష్టంగా ప్రాసెస్ చేస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Push `root` into a Queue. At each step, `sz = q.size()` equals the exact number of nodes on the current level!', te: 'Queue లో `root` వేసి, ప్రతిసారి `sz = q.size()` ద్వారా ప్రస్తుత level లోని nodes అన్నీ ఒకేసారి తీసుకోండి!' },
        logic: { en: 'Pop `sz` nodes, record their values, and push non-null `left` and `right` children.', te: '`sz` nodes తీసి వాటి children ను queue లో వేయండి.' },
        algorithm: ['if !root return {}', 'q.push(root)', 'while !q.empty(): sz=q.size(); loop sz times'],
        cppCode: `vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> ans;
    if (!root) return ans;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        for (int i = 0; i < sz; i++) {
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        ans.push_back(level);
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> ans;
    if (!root) return ans;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        for (int i = 0; i < sz; i++) {
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        ans.push_back(level);
    }
    return ans;
}`,
          java: `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> ans = new ArrayList<>();
    if (root == null) return ans;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int sz = q.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < sz; i++) {
            TreeNode node = q.poll();
            level.add(node.val);
            if (node.left != null) q.offer(node.left);
            if (node.right != null) q.offer(node.right);
        }
        ans.add(level);
    }
    return ans;
}`,
          python: `from collections import deque
def levelOrder(root) -> list[list[int]]:
    if not root:
        return []
    ans, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        ans.append(level)
    return ans`,
          javascript: `function levelOrder(root) {
  if (!root) return [];
  const ans = [], q = [root];
  while (q.length > 0) {
    const sz = q.length, level = [];
    for (let i = 0; i < sz; i++) {
      const node = q.shift();
      level.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    ans.push(level);
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(W) <= O(n)',
        correctnessProof: { en: 'FIFO order guarantees all depth-d nodes finish before any depth-(d+1) node is dequeued.', te: 'FIFO క్రమం వల్ల ఒక level పూర్తయ్యాకే తర్వాతి level మొదలవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'int sz = q.size();', explanation: { en: 'Snapshots the exact count of nodes at the current depth before pushing children.', te: 'కొత్త children వేయకముందే ప్రస్తుత level size ను తీసుకుంటుంది.' } },
    ],
    dryRun: {
      input: '[3, 9, 20]',
      headers: ['Level', 'Queue', 'Output'],
      rows: [
        ['0', '[3]', '[3]'],
        ['1', '[9, 20]', '[9, 20]'],
      ],
      summary: { en: 'Returns [[3], [9, 20]].', te: '[[3], [9, 20]] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each node enqueued and dequeued once.', te: 'ప్రతి node ఒక్కసారి మాత్రమే queue లోకి వెళ్తుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Queue holds at most max width W <= n/2 nodes.', te: 'Queue లో గరిష్టంగా n/2 nodes ఉంటాయి.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty tree (`root == nullptr` → `[]`).', te: 'ఖాళీ tree కు `[]`.' }],
      commonMistakes: [{ en: 'Calling `q.size()` inside loop condition `i < q.size()` as it grows.', te: '`i < q.size()` అని loop లోపల రాయడం.' }],
      observations: [{ en: 'Basis for Zigzag Level Order, Right Side View, and Bottom-Up Level Order.', te: 'Zigzag మరియు Right View లకు ఇదే ఆధారం.' }],
      relatedPatterns: ['Zigzag Level Order', 'Binary Tree Right Side View'],
      followUps: [{ en: 'Reverse every alternate level for Zigzag traversal.', te: 'Zigzag కోసం సరి/బేసి levels ను reverse చేయండి.' }],
    },
    relatedProblemIds: ['a2z-13-1', 'a2z-13-3'],
  },

  {
    id: 'a2z-13-3',
    order: 3,
    title: 'Lowest Common Ancestor of a Binary Tree',
    topicId: 'binary-trees',
    subtopic: 'Hard Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
    tags: ['Binary Trees', 'DFS', 'LCA'],
    prerequisites: ['binary-trees', 'recursion'],
    statement: {
      summary: {
        en: 'Given a binary tree and two nodes `p` and `q`, find their Lowest Common Ancestor (LCA)—the deepest node that has both `p` and `q` as descendants.',
        te: 'ఒక binary tree లో రెండు nodes `p` మరియు `q` ఇచ్చినప్పుడు, వాటికి ఉమ్మడిగా ఉన్న అత్యంత లోతైన పూర్వీకుడిని (LCA) కనుగొనండి.',
      },
      given: { en: 'Root, node p, node q.', te: 'Root, p మరియు q.' },
      find: { en: 'Pointer to LCA node.', te: 'LCA node.' },
      inputFormat: 'root = [3,5,1,6,2,0,8], p = 5, q = 1',
      outputFormat: 'Node(3)',
      constraints: ['2 <= nodes <= 10^5'],
      examples: [
        { input: 'p=5, q=1', output: '3', explanation: { en: '3 is the deepest ancestor of both 5 and 1.', te: '5 మరియు 1 రెండింటికీ 3 LCA అవుతుంది.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Find root-to-p path and root-to-q path, then return the last common node.', te: 'Root నుండి p మరియు q లకు paths కనుగొని చివరి ఉమ్మడి node తీసుకోండి.' },
        logic: { en: 'Two DFS calls + O(H) path vectors.', te: 'రెండు DFS calls + O(H) paths.' },
        algorithm: ['getPath(root, p, path1); getPath(root, q, path2)', 'Return last matching node'],
        cppCode: `bool getPath(TreeNode* root, TreeNode* target, vector<TreeNode*>& path) {
    if (!root) return false;
    path.push_back(root);
    if (root == target) return true;
    if (getPath(root->left, target, path) || getPath(root->right, target, path)) return true;
    path.pop_back();
    return false;
}`,
        codeByLang: {
          cpp: `bool getPath(TreeNode* root, TreeNode* target, vector<TreeNode*>& path) {
    if (!root) return false;
    path.push_back(root);
    if (root == target) return true;
    if (getPath(root->left, target, path) || getPath(root->right, target, path)) return true;
    path.pop_back();
    return false;
}`,
          java: `boolean getPath(TreeNode root, TreeNode t, List<TreeNode> p) {
    if (root == null) return false;
    p.add(root);
    if (root == t || getPath(root.left, t, p) || getPath(root.right, t, p)) return true;
    p.remove(p.size() - 1);
    return false;
}`,
          python: `def get_path(root, target, path):
    if not root: return False
    path.append(root)
    if root == target or get_path(root.left, target, path) or get_path(root.right, target, path):
        return True
    path.pop()
    return False`,
          javascript: `function getPath(root, target, path) {
  if (!root) return false;
  path.push(root);
  if (root === target || getPath(root.left, target, path) || getPath(root.right, target, path)) return true;
  path.pop();
  return false;
}`,
        },
        timeComplexity: 'O(2n)',
        spaceComplexity: 'O(2H)',
      },
      betterNote: {
        en: 'Single-pass bottom-up DFS finds LCA directly without storing paths.',
        te: 'ఒకే DFS pass లో paths store చేయకుండానే LCA ను కనుగొనవచ్చు.',
      },
      optimal: {
        intuition: { en: 'If `root` is `p` or `q`, return `root`. Recurse left & right: if BOTH return non-null, `root` is the split point (LCA)! Otherwise return whichever side is non-null.', te: '`root` అనేది `p` లేదా `q` అయితే `root` return చేయండి. ఎడమ మరియు కుడి రెండూ non-null ఇస్తే `root` ఏ LCA!' },
        logic: { en: 'Base case: `if (!root || root == p || root == q) return root;`. Combine `left` and `right` results.', te: 'రెండు వైపులా non-null వస్తే `root`, లేకపోతే non-null ఉన్న వైపు return చేయండి.' },
        algorithm: ['if !root || root==p || root==q return root', 'l = lca(left), r = lca(right)', 'if l && r return root; return l ? l : r'],
        cppCode: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}`,
        codeByLang: {
          cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}`,
          java: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    TreeNode left = lowestCommonAncestor(root.left, p, q);
    TreeNode right = lowestCommonAncestor(root.right, p, q);
    if (left != null && right != null) return root;
    return left != null ? left : right;
}`,
          python: `def lowestCommonAncestor(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left and right:
        return root
    return left or right`,
          javascript: `function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(H)',
        correctnessProof: { en: 'If `p` is an ancestor of `q`, returning `p` immediately is valid since `p` is the LCA.', te: '`p` నే `q` కు పూర్వీకుడైతే `p` నే LCA అవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (left && right) return root;', explanation: { en: '`p` and `q` lie in different subtrees, so `root` is their lowest common ancestor.', te: '`p` మరియు `q` వేర్వేరు subtrees లో ఉన్నాయి కాబట్టి `root` LCA అవుతుంది.' } },
    ],
    dryRun: {
      input: 'root=3, left=5, right=1, p=5, q=1',
      headers: ['Node', 'left', 'right', 'Return'],
      rows: [
        ['5', '-', '-', '5 (matches p)'],
        ['1', '-', '-', '1 (matches q)'],
        ['3', '5', '1', '3 (both non-null)'],
      ],
      summary: { en: 'Returns Node(3).', te: 'Node(3) return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Visits each node at most once.', te: 'ప్రతి node ఒక్కసారి సందర్శించబడుతుంది.' },
      space: 'O(H)',
      spaceReason: { en: 'Recursion stack depth equals height H.', te: 'Recursion stack లోతు H.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'One node is an ancestor of the other.', te: 'ఒక node మరొకదానికి పూర్వీకుడైతే.' }],
      commonMistakes: [{ en: 'Assuming a BST property when it is a general Binary Tree.', te: 'సాధారణ Binary Tree లో BST నియమం వాడటం.' }],
      observations: [{ en: 'For multiple LCA queries on static trees, use Binary Lifting in O(log n) per query.', te: 'అనేక queries కు Binary Lifting వాడతారు.' }],
      relatedPatterns: ['LCA in BST', 'Distance Between Two Nodes'],
      followUps: [{ en: 'Find the distance between two nodes `p` and `q`.', te: '`p` మరియు `q` మధ్య దూరం కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-13-1', 'a2z-14-1'],
  },

  {
    id: 'a2z-14-2',
    order: 2,
    title: 'Search in a Binary Search Tree',
    topicId: 'bst',
    subtopic: 'Concepts',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/search-in-a-binary-search-tree/',
    tags: ['BST', 'Trees', 'Binary Search'],
    prerequisites: ['bst'],
    statement: {
      summary: {
        en: 'Given the `root` of a Binary Search Tree and an integer `val`, return the subtree rooted at the node whose value equals `val`, or `null` if not found.',
        te: 'BST యొక్క `root` మరియు `val` ఇచ్చినప్పుడు, `val` ఉన్న node ను return చేయండి; లేకపోతే `null`.',
      },
      given: { en: 'BST root and target val.', te: 'BST root మరియు val.' },
      find: { en: 'Node with value val or null.', te: 'val ఉన్న node లేదా null.' },
      inputFormat: 'root = [4,2,7,1,3], val = 2',
      outputFormat: 'Node(2)',
      constraints: ['1 <= nodes <= 5000'],
      examples: [
        { input: 'root=[4,2,7,1,3], val=2', output: '[2,1,3]', explanation: { en: '2 < 4 → go left → found 2.', te: '2 < 4 → ఎడమవైపు → 2 దొరికింది.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Ignore BST property and traverse every node with DFS.', te: 'BST నియమాన్ని వదిలి అన్ని nodes ను వెతకండి.' },
        logic: { en: 'O(n) full traversal.', te: 'O(n) సమయం.' },
        algorithm: ['If !root || root->val == val return root', 'Search left and right'],
        cppCode: `TreeNode* searchBrute(TreeNode* root, int val) {
    if (!root || root->val == val) return root;
    TreeNode* l = searchBrute(root->left, val);
    return l ? l : searchBrute(root->right, val);
}`,
        codeByLang: {
          cpp: `TreeNode* searchBrute(TreeNode* root, int val) {
    if (!root || root->val == val) return root;
    TreeNode* l = searchBrute(root->left, val);
    return l ? l : searchBrute(root->right, val);
}`,
          java: `TreeNode searchBrute(TreeNode root, int val) {
    if (root == null || root.val == val) return root;
    TreeNode l = searchBrute(root.left, val);
    return l != null ? l : searchBrute(root.right, val);
}`,
          python: `def search_brute(root, val):
    if not root or root.val == val: return root
    return search_brute(root.left, val) or search_brute(root.right, val)`,
          javascript: `function searchBrute(root, val) {
  if (!root || root.val === val) return root;
  return searchBrute(root.left, val) || searchBrute(root.right, val);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(H)',
      },
      betterNote: {
        en: 'Iterative BST search uses the BST ordering to achieve O(H) time and O(1) space.',
        te: 'Iterative BST search O(H) time మరియు O(1) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'At each node, if `val < root->val` move left, else move right—halving a balanced BST every step!', te: 'ప్రతి node వద్ద `val < root->val` అయితే ఎడమవైపు, లేకపోతే కుడివైపు వెళ్ళండి.' },
        logic: { en: 'Loop `while (root && root->val != val)`.', te: '`while (root && root->val != val)` loop.' },
        algorithm: ['while root && root->val != val: root = val < root->val ? root->left : root->right', 'return root'],
        cppCode: `TreeNode* searchBST(TreeNode* root, int val) {
    while (root != nullptr && root->val != val) {
        root = (val < root->val) ? root->left : root->right;
    }
    return root;
}`,
        codeByLang: {
          cpp: `TreeNode* searchBST(TreeNode* root, int val) {
    while (root != nullptr && root->val != val) {
        root = (val < root->val) ? root->left : root->right;
    }
    return root;
}`,
          java: `public TreeNode searchBST(TreeNode root, int val) {
    while (root != null && root.val != val) {
        root = (val < root.val) ? root.left : root.right;
    }
    return root;
}`,
          python: `def searchBST(root, val: int):
    while root and root.val != val:
        root = root.left if val < root.val else root.right
    return root`,
          javascript: `function searchBST(root, val) {
  while (root !== null && root.val !== val) {
    root = val < root.val ? root.left : root.right;
  }
  return root;
}`,
        },
        timeComplexity: 'O(H) (O(log n) balanced)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'BST invariant guarantees `val` cannot exist in the discarded subtree.', te: 'BST నియమం వల్ల వదిలేసిన subtree లో `val` ఉండదు.' },
      },
    },
    codeExplanation: [
      { line: 'root = (val < root->val) ? root->left : root->right;', explanation: { en: 'Discards one entire subtree in O(1).', te: 'ఒక సగం tree ను O(1) లో వదిలేస్తుంది.' } },
    ],
    dryRun: {
      input: 'root = [4,2,7,1,3], val = 2',
      headers: ['Step', 'root->val', 'Decision'],
      rows: [
        ['1', '4', '2 < 4 → go left'],
        ['2', '2', '2 == 2 → return Node(2)'],
      ],
      summary: { en: 'Found in 2 steps.', te: '2 దశల్లో దొరికింది.' },
    },
    complexity: {
      time: 'O(H)',
      timeReason: { en: 'Follows a single root-to-node path of length <= H.', te: 'గరిష్టంగా H ఎత్తు గల ఒకే మార్గంలో వెళ్తుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Iterative loop uses no recursion stack.', te: 'Iterative loop కు stack space లేదు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty tree or value not present.', te: 'ఖాళీ tree లేదా విలువ లేనప్పుడు.' }],
      commonMistakes: [{ en: 'Using O(n) DFS instead of O(H) BST search.', te: 'O(n) DFS వాడటం.' }],
      observations: [{ en: 'Same pattern solves Floor & Ceil in BST.', te: 'ఇదే పద్ధతితో Floor & Ceil చేయవచ్చు.' }],
      relatedPatterns: ['Insert into a BST', 'Delete Node in a BST'],
      followUps: [{ en: 'Implement `insertIntoBST(root, val)`.', te: 'BST లో insertion రాయండి.' }],
    },
    relatedProblemIds: ['a2z-14-1', 'a2z-14-3'],
  },

  {
    id: 'a2z-14-3',
    order: 3,
    title: 'Kth Smallest Element in a BST',
    topicId: 'bst',
    subtopic: 'Practice Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/',
    tags: ['BST', 'Inorder', 'DFS'],
    prerequisites: ['bst', 'binary-trees'],
    statement: {
      summary: {
        en: 'Given the `root` of a BST and an integer `k`, return the `k`-th smallest value (1-indexed) in the tree.',
        te: 'BST యొక్క `root` మరియు `k` ఇచ్చినప్పుడు, అందులోని `k`-వ అతి చిన్న విలువను కనుగొనండి.',
      },
      given: { en: 'BST root and integer k.', te: 'BST root మరియు k.' },
      find: { en: 'k-th smallest node value.', te: 'k-వ అతి చిన్న విలువ.' },
      inputFormat: 'root = [3,1,4,null,2], k = 1',
      outputFormat: '1',
      constraints: ['1 <= k <= n <= 10^4'],
      examples: [
        { input: '[5,3,6,2,4,null,null,1], k = 3', output: '3', explanation: { en: 'Inorder is [1,2,3,4,5,6]. 3rd element is 3.', te: 'Inorder [1,2,3,4,5,6] లో 3వది 3.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Store full inorder traversal in an array and return `arr[k - 1]`.', te: 'పూర్తి inorder ను array లో store చేసి `arr[k - 1]` తీసుకోండి.' },
        logic: { en: 'O(n) time and O(n) space.', te: 'O(n) time మరియు O(n) space.' },
        algorithm: ['Inorder into vector', 'Return vec[k-1]'],
        cppCode: `void inorderAll(TreeNode* r, vector<int>& v) {
    if (!r) return;
    inorderAll(r->left, v); v.push_back(r->val); inorderAll(r->right, v);
}`,
        codeByLang: {
          cpp: `void inorderAll(TreeNode* r, vector<int>& v) {
    if (!r) return;
    inorderAll(r->left, v); v.push_back(r->val); inorderAll(r->right, v);
}`,
          java: `void inorderAll(TreeNode r, List<Integer> v) {
    if (r == null) return;
    inorderAll(r.left, v); v.add(r.val); inorderAll(r.right, v);
}`,
          python: `def inorder_all(r, v):
    if not r: return
    inorder_all(r.left, v); v.append(r.val); inorder_all(r.right, v)`,
          javascript: `function inorderAll(r, v) {
  if (!r) return;
  inorderAll(r.left, v); v.push(r.val); inorderAll(r.right, v);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Iterative Inorder with a counter stops early at the k-th node without storing all n elements.',
        te: 'Iterative Inorder k-వ node వద్దే ఆగిపోతుంది.',
      },
      optimal: {
        intuition: { en: 'Inorder traversal of a BST visits nodes in ascending sorted order! Stop as soon as you visit the k-th node.', te: 'BST యొక్క Inorder traversal ఆరోహణ క్రమంలో ఉంటుంది కాబట్టి k-వ node రాగానే ఆపేయండి!' },
        logic: { en: 'Iterative stack-based Inorder, decrementing `k` on each pop until `k == 0`.', te: 'Stack తో Inorder చేస్తూ `k == 0` అయినప్పుడు return చేయండి.' },
        algorithm: ['Push left spine', 'Pop node, k--; if k==0 return node->val', 'Move to node->right'],
        cppCode: `int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    TreeNode* cur = root;
    while (cur || !st.empty()) {
        while (cur) { st.push(cur); cur = cur->left; }
        cur = st.top(); st.pop();
        if (--k == 0) return cur->val;
        cur = cur->right;
    }
    return -1;
}`,
        codeByLang: {
          cpp: `int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    TreeNode* cur = root;
    while (cur || !st.empty()) {
        while (cur) { st.push(cur); cur = cur->left; }
        cur = st.top(); st.pop();
        if (--k == 0) return cur->val;
        cur = cur->right;
    }
    return -1;
}`,
          java: `public int kthSmallest(TreeNode root, int k) {
    Deque<TreeNode> st = new ArrayDeque<>();
    TreeNode cur = root;
    while (cur != null || !st.isEmpty()) {
        while (cur != null) { st.push(cur); cur = cur.left; }
        cur = st.pop();
        if (--k == 0) return cur.val;
        cur = cur.right;
    }
    return -1;
}`,
          python: `def kthSmallest(root, k: int) -> int:
    st, cur = [], root
    while cur or st:
        while cur:
            st.append(cur); cur = cur.left
        cur = st.pop()
        k -= 1
        if k == 0:
            return cur.val
        cur = cur.right
    return -1`,
          javascript: `function kthSmallest(root, k) {
  const st = [];
  let cur = root;
  while (cur || st.length) {
    while (cur) { st.push(cur); cur = cur.left; }
    cur = st.pop();
    if (--k === 0) return cur.val;
    cur = cur.right;
  }
  return -1;
}`,
        },
        timeComplexity: 'O(H + k)',
        spaceComplexity: 'O(H)',
        correctnessProof: { en: 'Inorder traversal yields elements in strictly ascending order in any valid BST.', te: 'BST యొక్క Inorder ఎప్పుడూ పెరుగుతున్న క్రమంలో ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (--k == 0) return cur->val;', explanation: { en: 'Terminates immediately upon visiting the k-th smallest node.', te: 'k-వ చిన్న node రాగానే వెంటనే ఆగిపోతుంది.' } },
    ],
    dryRun: {
      input: 'root = [3,1,4,null,2], k = 2',
      headers: ['Popped', 'k (remaining)', 'Action'],
      rows: [
        ['1', '1', 'move right to 2'],
        ['2', '0', 'return 2'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(H + k)',
      timeReason: { en: 'Descends height H to smallest node, then pops k nodes.', te: 'H లోతుకు వెళ్లి k nodes ను సందర్శిస్తుంది.' },
      space: 'O(H)',
      spaceReason: { en: 'Stack holds at most H ancestors.', te: 'Stack లో గరిష్టంగా H nodes ఉంటాయి.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'k = 1 (minimum) or k = n (maximum).', te: 'k = 1 లేదా k = n.' }],
      commonMistakes: [{ en: 'Not stopping early after finding the k-th node.', te: 'k-వ node దొరికిన తర్వాత కూడా tree మొత్తం తిరగడం.' }],
      observations: [{ en: 'Morris Inorder gives O(1) space.', te: 'Morris Inorder O(1) space ఇస్తుంది.' }],
      relatedPatterns: ['Validate BST', 'BST Iterator'],
      followUps: [{ en: 'If BST is modified often, store `leftSubtreeSize` in each node for O(H) queries.', te: 'తరచుగా మారే BST లో `leftSubtreeSize` వాడండి.' }],
    },
    relatedProblemIds: ['a2z-14-1', 'a2z-14-2'],
  },

  {
    id: 'a2z-15-2',
    order: 2,
    title: 'Rotting Oranges (Multi-Source BFS)',
    topicId: 'graphs',
    subtopic: 'Problems on BFS/DFS',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/rotting-oranges/',
    tags: ['Graphs', 'BFS', 'Matrix'],
    prerequisites: ['graphs', 'stack-queues'],
    statement: {
      summary: {
        en: 'In an m × n grid (`0`=empty, `1`=fresh orange, `2`=rotten orange), every minute any fresh orange 4-directionally adjacent to a rotten one becomes rotten. Return the minimum minutes until no fresh orange remains, or -1 if impossible.',
        te: 'm × n grid లో (`0`=ఖాళీ, `1`=తాజా నారింజ, `2`=కుళ్ళిన నారింజ) ప్రతి నిమిషానికి పక్కనున్న తాజా పండ్లు కుళ్ళిపోతాయి. అన్నీ కుళ్ళిపోవడానికి పట్టే కనీస నిమిషాలు కనుగొనండి (సాధ్యం కాకపోతే -1).',
      },
      given: { en: '2D grid of 0, 1, 2.', te: '2D grid.' },
      find: { en: 'Minimum minutes or -1.', te: 'కనీస నిమిషాలు లేదా -1.' },
      inputFormat: 'grid = [[2,1,1],[1,1,0],[0,1,1]]',
      outputFormat: '4',
      constraints: ['1 <= m, n <= 10'],
      examples: [
        { input: '[[2,1,1],[1,1,0],[0,1,1]]', output: '4', explanation: { en: 'BFS spreads from (0,0) in 4 minutes.', te: '4 నిమిషాల్లో అన్నీ కుళ్ళిపోతాయి.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Simulate minute-by-minute scanning the entire grid.', te: 'ప్రతి నిమిషానికి grid మొత్తం స్కాన్ చేయండి.' },
        logic: { en: 'O((m·n)²) simulation.', te: 'O((m·n)²) సమయం.' },
        algorithm: ['Repeat until no change: mark new rotten cells'],
        cppCode: `// Multi-source BFS is both simpler and O(m*n) optimal`,
        codeByLang: {
          cpp: `// Multi-source BFS is both simpler and O(m*n) optimal`,
          java: `// Multi-source BFS is both simpler and O(m*n) optimal`,
          python: `# Multi-source BFS is both simpler and O(m*n) optimal`,
          javascript: `// Multi-source BFS is both simpler and O(m*n) optimal`,
        },
        timeComplexity: 'O((m·n)²)',
        spaceComplexity: 'O(m·n)',
      },
      betterNote: {
        en: 'Multi-Source BFS enqueues all initial rotten oranges at t = 0 and computes exact minimum time in O(m · n).',
        te: 'Multi-Source BFS అన్ని కుళ్ళిన పండ్లను t = 0 వద్ద queue లో వేసి O(m · n) లో పరిష్కరిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Because all rotten oranges rot neighbors simultaneously, push ALL initial `2`s into a queue at minute 0 and run level-by-level BFS!', te: 'అన్ని కుళ్ళిన పండ్లు ఒకేసారి వ్యాపిస్తాయి కాబట్టి, t = 0 వద్ద అన్ని `2`లను queue లో వేసి BFS నడపండి!' },
        logic: { en: 'Count `fresh` oranges; each BFS level increments `mins` when at least one orange rots. At the end, return `fresh == 0 ? mins : -1`.', te: '`fresh` లెక్కించి, ప్రతి level లో `mins++` చేయండి. చివరలో `fresh == 0` అయితే `mins`, లేకపోతే `-1`.' },
        algorithm: ['Push all 2s to queue, count fresh', 'BFS level by level: rot neighbors, fresh--', 'return fresh == 0 ? mins : -1'],
        cppCode: `int orangesRotting(vector<vector<int>>& grid) {
    int m = grid.size(), n = grid[0].size(), fresh = 0, mins = 0;
    queue<pair<int, int>> q;
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    }
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!q.empty() && fresh > 0) {
        int sz = q.size();
        mins++;
        for (int i = 0; i < sz; i++) {
            auto [r, c] = q.front(); q.pop();
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    q.push({nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}`,
        codeByLang: {
          cpp: `int orangesRotting(vector<vector<int>>& grid) {
    int m = grid.size(), n = grid[0].size(), fresh = 0, mins = 0;
    queue<pair<int, int>> q;
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    }
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!q.empty() && fresh > 0) {
        int sz = q.size();
        mins++;
        for (int i = 0; i < sz; i++) {
            auto [r, c] = q.front(); q.pop();
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    q.push({nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}`,
          java: `public int orangesRotting(int[][] grid) {
    int m = grid.length, n = grid[0].length, fresh = 0, mins = 0;
    Queue<int[]> q = new ArrayDeque<>();
    for (int r = 0; r < m; r++)
        for (int c = 0; c < n; c++) {
            if (grid[r][c] == 2) q.offer(new int[]{r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    int[][] dirs = {{-1,0},{1,0},{0,-1},{0,1}};
    while (!q.isEmpty() && fresh > 0) {
        int sz = q.size();
        mins++;
        for (int i = 0; i < sz; i++) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2; fresh--; q.offer(new int[]{nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}`,
          python: `from collections import deque
def orangesRotting(grid: list[list[int]]) -> int:
    m, n = len(grid), len(grid[0])
    q, fresh, mins = deque(), 0, 0
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 2: q.append((r, c))
            elif grid[r][c] == 1: fresh += 1
    while q and fresh > 0:
        mins += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                    grid[nr][nc] = 2; fresh -= 1; q.append((nr, nc))
    return mins if fresh == 0 else -1`,
          javascript: `function orangesRotting(grid) {
  const m = grid.length, n = grid[0].length;
  const q = [];
  let fresh = 0, mins = 0;
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) {
      if (grid[r][c] === 2) q.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
  while (q.length > 0 && fresh > 0) {
    const sz = q.length;
    mins++;
    for (let i = 0; i < sz; i++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}`,
        },
        timeComplexity: 'O(m · n)',
        spaceComplexity: 'O(m · n)',
        correctnessProof: { en: 'Multi-source BFS visits every cell at its shortest Manhattan-like distance from the nearest rotten orange.', te: 'Multi-source BFS ప్రతి తాజా పండుకు దగ్గరి కుళ్ళిన పండు నుండి కనీస దూరాన్ని లెక్కిస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'while (!q.empty() && fresh > 0)', explanation: { en: 'Stops immediately once all fresh oranges have rotted, preventing an extra empty-round increment.', te: 'అన్నీ కుళ్ళిపోయిన వెంటనే ఆగి అదనపు నిమిషం పెరగకుండా చూస్తుంది.' } },
    ],
    dryRun: {
      input: '[[2,1],[1,0]]',
      headers: ['min', 'Queue', 'fresh'],
      rows: [
        ['0', '[(0,0)]', '2'],
        ['1', '[(1,0), (0,1)]', '0 → stop → return 1'],
      ],
      summary: { en: 'Returns 1 minute.', te: '1 నిమిషం return అవుతుంది.' },
    },
    complexity: {
      time: 'O(m · n)',
      timeReason: { en: 'Each cell is enqueued at most once.', te: 'ప్రతి cell గరిష్టంగా ఒక్కసారి queue లోకి వెళ్తుంది.' },
      space: 'O(m · n)',
      spaceReason: { en: 'Queue holds up to m·n cells.', te: 'Queue కోసం O(m·n).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Zero fresh oranges initially → return 0.', te: 'మొదట్లో తాజా పండ్లు లేకపోతే 0.' }],
      commonMistakes: [{ en: 'Running DFS instead of BFS (DFS does not give minimum time!).', te: 'BFS బదులు DFS వాడటం.' }],
      observations: [{ en: 'Classic Multi-Source BFS pattern.', te: 'Multi-Source BFS కు ప్రధాన ఉదాహరణ.' }],
      relatedPatterns: ['01 Matrix', 'Walls and Gates'],
      followUps: [{ en: 'What if you cannot mutate `grid`? Use a separate `vis` matrix.', te: '`grid` మార్చకూడదంటే `vis` matrix వాడండి.' }],
    },
    relatedProblemIds: ['a2z-15-1'],
  },

  {
    id: 'a2z-16-2',
    order: 2,
    title: 'House Robber (Max Sum of Non-Adjacent Elements)',
    topicId: 'dp',
    subtopic: '1D DP',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/house-robber/',
    tags: ['Dynamic Programming', '1D DP'],
    prerequisites: ['dp', 'recursion'],
    statement: {
      summary: {
        en: 'Given an integer array `nums` representing money in each house, find the maximum amount you can rob without robbing two adjacent houses.',
        te: 'పక్కపక్కనే ఉన్న ఇళ్ళలో దొంగతనం చేయకుండా, `nums` లోని ఇళ్ళ నుండి పొందగల గరిష్ట మొత్తాన్ని కనుగొనండి.',
      },
      given: { en: 'Non-negative integer array nums.', te: 'Array nums.' },
      find: { en: 'Maximum non-adjacent sum.', te: 'పక్కపక్కనే లేని గరిష్ట మొత్తం.' },
      inputFormat: 'nums = [2, 7, 9, 3, 1]',
      outputFormat: '12',
      constraints: ['1 <= nums.length <= 100'],
      examples: [
        { input: 'nums = [2,7,9,3,1]', output: '12', explanation: { en: 'Rob house 0 (2) + house 2 (9) + house 4 (1) = 12.', te: '2 + 9 + 1 = 12.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Pick `nums[i] + solve(i - 2)` or Not-Pick `solve(i - 1)` recursively.', te: 'Pick (`nums[i] + solve(i-2)`) లేదా Not-Pick (`solve(i-1)`) recursion వాడండి.' },
        logic: { en: 'O(2^n) recursion.', te: 'O(2^n) recursion.' },
        algorithm: ['if i < 0 return 0', 'return max(nums[i] + solve(i-2), solve(i-1))'],
        cppCode: `int robBrute(int i, vector<int>& nums) {
    if (i < 0) return 0;
    return max(nums[i] + robBrute(i - 2, nums), robBrute(i - 1, nums));
}`,
        codeByLang: {
          cpp: `int robBrute(int i, vector<int>& nums) {
    if (i < 0) return 0;
    return max(nums[i] + robBrute(i - 2, nums), robBrute(i - 1, nums));
}`,
          java: `int robBrute(int i, int[] nums) {
    if (i < 0) return 0;
    return Math.max(nums[i] + robBrute(i - 2, nums), robBrute(i - 1, nums));
}`,
          python: `def rob_brute(i: int, nums: list[int]) -> int:
    if i < 0: return 0
    return max(nums[i] + rob_brute(i - 2, nums), rob_brute(i - 1, nums))`,
          javascript: `function robBrute(i, nums) {
  if (i < 0) return 0;
  return Math.max(nums[i] + robBrute(i - 2, nums), robBrute(i - 1, nums));
}`,
        },
        timeComplexity: 'O(2^n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Space-optimized 1D DP uses just two variables `prev2` and `prev1` in O(n) time and O(1) space.',
        te: '`prev2`, `prev1` వేరియబుల్స్‌తో O(n) time మరియు O(1) space వస్తాయి.',
      },
      optimal: {
        intuition: { en: '`dp[i] = max(nums[i] + dp[i-2], dp[i-1])`. Since only `dp[i-1]` and `dp[i-2]` are needed, track `prev1` and `prev2`.', te: '`dp[i] = max(nums[i] + prev2, prev1)` సూత్రంతో ఒకే loop లో లెక్కించండి.' },
        logic: { en: 'Initialize `prev2 = 0, prev1 = 0`, iterate `for (int x : nums)`.', te: '`prev2 = 0, prev1 = 0` తో ప్రతి `x` కు లెక్కించండి.' },
        algorithm: ['prev2 = 0, prev1 = 0', 'for x in nums: curr = max(x + prev2, prev1); prev2 = prev1; prev1 = curr', 'return prev1'],
        cppCode: `int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int curr = max(x + prev2, prev1);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
        codeByLang: {
          cpp: `int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int curr = max(x + prev2, prev1);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
          java: `public int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int curr = Math.max(x + prev2, prev1);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
          python: `def rob(nums: list[int]) -> int:
    prev2 = prev1 = 0
    for x in nums:
        prev2, prev1 = prev1, max(x + prev2, prev1)
    return prev1`,
          javascript: `function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) {
    const curr = Math.max(x + prev2, prev1);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: '`prev1` holds the optimal loot up to the previous house; `prev2` holds the optimal loot up to two houses ago.', te: '`prev1` లో ముందు ఇంటి వరకు గరిష్ట మొత్తం, `prev2` లో రెండు ఇళ్ళ ముందు వరకు గరిష్ట మొత్తం ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'int curr = max(x + prev2, prev1);', explanation: { en: 'Chooses between robbing current house (+ prev2) or skipping it (prev1).', te: 'ప్రస్తుత ఇంటిని ఎంచుకోవాలా లేక వదిలేయాలా అని నిర్ణయిస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [2, 7, 9, 3, 1]',
      headers: ['x', 'prev2', 'prev1', 'curr'],
      rows: [
        ['2', '0', '0', '2'],
        ['7', '0', '2', '7'],
        ['9', '2', '7', '11'],
        ['3', '7', '11', '11'],
        ['1', '11', '11', '12'],
      ],
      summary: { en: 'Max loot = 12.', te: 'గరిష్ట మొత్తం = 12.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single linear pass.', te: 'ఒకే linear pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Two scalar state variables.', te: 'రెండు variables మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single house `[5]` → 5.', te: 'ఒకే ఇల్లు ఉంటే 5.' }],
      commonMistakes: [{ en: 'Using Greedy (odd vs even indices)—fails on `[2, 1, 1, 2]` (optimal is 2+2=4).', te: 'Greedy గా odd/even indices తీసుకోవడం.' }],
      observations: [{ en: 'House Robber II (circular) = `max(rob(0..n-2), rob(1..n-1))`.', te: 'Circular ఇళ్ళు ఉంటే మొదటి లేదా చివరి ఇంటిని వదిలి రెండుసార్లు లెక్కించండి.' }],
      relatedPatterns: ['House Robber II', 'Delete and Earn'],
      followUps: [{ en: 'Solve House Robber II where first and last houses are adjacent.', te: 'Circular House Robber II ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-16-1', 'a2z-16-3'],
  },

  {
    id: 'a2z-16-3',
    order: 3,
    title: 'Longest Common Subsequence (LCS)',
    topicId: 'dp',
    subtopic: 'DP on Strings',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-common-subsequence/',
    tags: ['Dynamic Programming', 'String DP'],
    prerequisites: ['dp', 'strings'],
    statement: {
      summary: {
        en: 'Given two strings `text1` and `text2`, return the length of their longest common subsequence (LCS).',
        te: 'రెండు strings `text1` మరియు `text2` ఇచ్చినప్పుడు, వాటి మధ్య గల అత్యంత పొడవైన ఉమ్మడి subsequence (LCS) పొడవును కనుగొనండి.',
      },
      given: { en: 'Strings text1 (len m) and text2 (len n).', te: 'Strings text1 మరియు text2.' },
      find: { en: 'Length of LCS.', te: 'LCS పొడవు.' },
      inputFormat: 'text1 = "abcde", text2 = "ace"',
      outputFormat: '3',
      constraints: ['1 <= text1.length, text2.length <= 1000'],
      examples: [
        { input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: { en: '"ace" is the longest common subsequence.', te: '"ace" పొడవు 3.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Compare `text1[i]` and `text2[j]` recursively.', te: 'Recursion తో అక్షరాలను పోల్చండి.' },
        logic: { en: 'If match `1 + f(i-1, j-1)`, else `max(f(i-1, j), f(i, j-1))`.', te: 'సరిపోలితే `1 + f(i-1, j-1)`, లేకపోతే `max`.' },
        algorithm: ['Base: i<0 || j<0 return 0', 'Match/mismatch recursion'],
        cppCode: `int lcsBrute(int i, int j, string& a, string& b) {
    if (i < 0 || j < 0) return 0;
    if (a[i] == b[j]) return 1 + lcsBrute(i - 1, j - 1, a, b);
    return max(lcsBrute(i - 1, j, a, b), lcsBrute(i, j - 1, a, b));
}`,
        codeByLang: {
          cpp: `int lcsBrute(int i, int j, string& a, string& b) {
    if (i < 0 || j < 0) return 0;
    if (a[i] == b[j]) return 1 + lcsBrute(i - 1, j - 1, a, b);
    return max(lcsBrute(i - 1, j, a, b), lcsBrute(i, j - 1, a, b));
}`,
          java: `int lcsBrute(int i, int j, String a, String b) {
    if (i < 0 || j < 0) return 0;
    if (a.charAt(i) == b.charAt(j)) return 1 + lcsBrute(i - 1, j - 1, a, b);
    return Math.max(lcsBrute(i - 1, j, a, b), lcsBrute(i, j - 1, a, b));
}`,
          python: `def lcs_brute(i: int, j: int, a: str, b: str) -> int:
    if i < 0 or j < 0: return 0
    if a[i] == b[j]: return 1 + lcs_brute(i - 1, j - 1, a, b)
    return max(lcs_brute(i - 1, j, a, b), lcs_brute(i, j - 1, a, b))`,
          javascript: `function lcsBrute(i, j, a, b) {
  if (i < 0 || j < 0) return 0;
  if (a[i] === b[j]) return 1 + lcsBrute(i - 1, j - 1, a, b);
  return Math.max(lcsBrute(i - 1, j, a, b), lcsBrute(i, j - 1, a, b));
}`,
        },
        timeComplexity: 'O(2^(m+n))',
        spaceComplexity: 'O(m + n)',
      },
      betterNote: {
        en: 'Space-optimized 2-row DP computes LCS in O(m · n) time and O(n) space.',
        te: '2-row DP తో O(m · n) time మరియు O(n) space లభిస్తాయి.',
      },
      optimal: {
        intuition: { en: 'Tabulate `dp[i][j]` = LCS of `text1[0..i-1]` and `text2[0..j-1]`, using only `prev` and `curr` rows of size `n + 1`.', te: 'కేవలం `prev`, `curr` rows ఉపయోగించి O(n) space లో LCS పట్టికను నిర్మించండి.' },
        logic: { en: 'If `text1[i-1] == text2[j-1]`, `curr[j] = 1 + prev[j-1]`; else `curr[j] = max(prev[j], curr[j-1])`.', te: 'అక్షరాలు సమానమైతే `1 + prev[j-1]`, లేకపోతే `max(prev[j], curr[j-1])`.' },
        algorithm: ['prev(n+1, 0), curr(n+1, 0)', 'For i=1..m: for j=1..n: fill curr[j]; prev = curr', 'return prev[n]'],
        cppCode: `int longestCommonSubsequence(string text1, string text2) {
    int m = text1.size(), n = text2.size();
    vector<int> prev(n + 1, 0), curr(n + 1, 0);
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) curr[j] = 1 + prev[j - 1];
            else curr[j] = max(prev[j], curr[j - 1]);
        }
        prev = curr;
    }
    return prev[n];
}`,
        codeByLang: {
          cpp: `int longestCommonSubsequence(string text1, string text2) {
    int m = text1.size(), n = text2.size();
    vector<int> prev(n + 1, 0), curr(n + 1, 0);
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) curr[j] = 1 + prev[j - 1];
            else curr[j] = max(prev[j], curr[j - 1]);
        }
        prev = curr;
    }
    return prev[n];
}`,
          java: `public int longestCommonSubsequence(String text1, String text2) {
    int m = text1.length(), n = text2.length();
    int[] prev = new int[n + 1], curr = new int[n + 1];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) curr[j] = 1 + prev[j - 1];
            else curr[j] = Math.max(prev[j], curr[j - 1]);
        }
        int[] tmp = prev; prev = curr; curr = tmp;
    }
    return prev[n];
}`,
          python: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    prev = [0] * (n + 1)
    for i in range(1, m + 1):
        curr = [0] * (n + 1)
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                curr[j] = 1 + prev[j - 1]
            else:
                curr[j] = max(prev[j], curr[j - 1])
        prev = curr
    return prev[n]`,
          javascript: `function longestCommonSubsequence(text1, text2) {
  const m = text1.length, n = text2.length;
  let prev = new Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    const curr = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) curr[j] = 1 + prev[j - 1];
      else curr[j] = Math.max(prev[j], curr[j - 1]);
    }
    prev = curr;
  }
  return prev[n];
}`,
        },
        timeComplexity: 'O(m · n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: '1-based indexing cleanly encodes empty-prefix base cases `dp[0][*] = dp[*][0] = 0`.', te: '1-based indexing తో empty-prefix base cases సులభంగా నిర్వహించబడతాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (text1[i - 1] == text2[j - 1]) curr[j] = 1 + prev[j - 1];', explanation: { en: 'Matching characters extend the LCS of both shorter prefixes by 1.', te: 'సరిపోలిన అక్షరం LCS పొడవును 1 పెంచుతుంది.' } },
    ],
    dryRun: {
      input: 'text1 = "abc", text2 = "ac"',
      headers: ['i (char)', 'curr[0..2]'],
      rows: [
        ['1 (a)', '[0, 1, 1]'],
        ['2 (b)', '[0, 1, 1]'],
        ['3 (c)', '[0, 1, 2] → return 2'],
      ],
      summary: { en: 'LCS length = 2 ("ac").', te: 'LCS పొడవు = 2.' },
    },
    complexity: {
      time: 'O(m · n)',
      timeReason: { en: 'Fills m × n DP states.', te: 'm × n DP states లెక్కిస్తుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Two 1D arrays of size n + 1.', te: 'n + 1 size గల రెండు arrays.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'No common characters → 0.', te: 'ఉమ్మడి అక్షరాలు లేకపోతే 0.' }],
      commonMistakes: [{ en: 'Confusing Subsequence with Substring (Substring resets `curr[j] = 0` on mismatch).', te: 'Subsequence ను Substring తో గందరగోళం పడటం.' }],
      observations: [{ en: 'Longest Palindromic Subsequence = `LCS(s, reverse(s))`.', te: 'Longest Palindromic Subsequence = `LCS(s, reverse(s))`.' }],
      relatedPatterns: ['Edit Distance', 'Longest Palindromic Subsequence', 'Shortest Common Supersequence'],
      followUps: [{ en: 'Reconstruct and print the actual LCS string from the 2D table.', te: '2D table నుండి అసలు LCS string ను print చేయండి.' }],
    },
    relatedProblemIds: ['a2z-16-2', 'adv-1'],
  },
];
