import type { Problem } from '../../types/dsa';

export const ADVANCED_CHALLENGE_PROBLEMS: Problem[] = [
  {
    id: 'adv-1',
    order: 1,
    title: 'Longest Increasing Subsequence (O(n log n) Patience Sorting)',
    topicId: 'dp',
    subtopic: 'LIS Pattern',
    track: 'advanced-challenges',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/',
    tags: ['Dynamic Programming', 'Binary Search', 'LIS'],
    interviewBadge: 'Advanced challenge',
    prerequisites: ['dp', 'binary-search'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, find the length of the longest strictly increasing subsequence in O(n log n) time.',
        te: 'పూర్ణాంకాల array `nums` ఇచ్చినప్పుడు, O(n log n) సమయంలో అత్యంత పొడవైన strictly increasing subsequence పొడవును కనుగొనండి.',
      },
      given: { en: 'Integer array nums.', te: 'Array nums.' },
      find: { en: 'Length of Longest Increasing Subsequence (LIS).', te: 'LIS పొడవు.' },
      inputFormat: 'nums = [10,9,2,5,3,7,101,18]',
      outputFormat: '4',
      constraints: ['1 <= nums.length <= 2500'],
      examples: [
        {
          input: 'nums = [10,9,2,5,3,7,101,18]',
          output: '4',
          explanation: { en: '[2, 3, 7, 101] has length 4.', te: '[2, 3, 7, 101] పొడవు 4.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Standard O(n²) DP: `dp[i] = 1 + max(dp[j])` for `j < i` and `nums[j] < nums[i]`.', te: 'O(n²) DP లో ప్రతి `j < i` తో పోల్చి `dp[i]` లెక్కించండి.' },
        logic: { en: 'Nested loop DP.', te: 'Nested loop DP.' },
        algorithm: ['dp(n, 1)', 'For i=0..n-1: for j=0..i-1: if nums[j]<nums[i] dp[i]=max(dp[i], 1+dp[j])'],
        cppCode: `int lengthOfLIS_DP(vector<int>& nums) {
    int n = nums.size(), best = 1;
    vector<int> dp(n, 1);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) dp[i] = max(dp[i], 1 + dp[j]);
        }
        best = max(best, dp[i]);
    }
    return best;
}`,
        codeByLang: {
          cpp: `int lengthOfLIS_DP(vector<int>& nums) {
    int n = nums.size(), best = 1;
    vector<int> dp(n, 1);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) dp[i] = max(dp[i], 1 + dp[j]);
        }
        best = max(best, dp[i]);
    }
    return best;
}`,
          java: `int lengthOfLIS_DP(int[] nums) {
    int n = nums.length, best = 1;
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++)
            if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], 1 + dp[j]);
        best = Math.max(best, dp[i]);
    }
    return best;
}`,
          python: `def lengthOfLIS_DP(nums: list[int]) -> int:
    n = len(nums)
    dp = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], 1 + dp[j])
    return max(dp)`,
          javascript: `function lengthOfLIS_DP(nums) {
  const dp = new Array(nums.length).fill(1);
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], 1 + dp[j]);
    }
  }
  return Math.max(...dp);
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Binary Search + Tails array directly optimizes O(n²) to O(n log n).',
        te: 'Binary Search + Tails array నేరుగా O(n log n) ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Maintain `tails`, where `tails[k]` is the smallest possible ending value of an increasing subsequence of length `k+1`. For each `x`, replace the first element `>= x` via `lower_bound`, or append if `x` is larger than all.', te: '`tails` array లో `k+1` పొడవు గల subsequence యొక్క అతి చిన్న చివరి విలువను ఉంచి, `lower_bound` తో అప్‌డేట్ చేయండి.' },
        logic: { en: '`tails` stays strictly sorted, enabling binary search in O(log n) per element.', te: '`tails` sorted గా ఉంటుంది కాబట్టి Binary Search వాడవచ్చు.' },
        algorithm: ['tails = []', 'For x in nums: idx = lower_bound(tails, x); if idx == len: push(x); else tails[idx] = x', 'return tails.size()'],
        cppCode: `int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,
        codeByLang: {
          cpp: `int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,
          java: `public int lengthOfLIS(int[] nums) {
    int[] tails = new int[nums.length];
    int size = 0;
    for (int x : nums) {
        int l = 0, r = size;
        while (l < r) {
            int m = (l + r) / 2;
            if (tails[m] < x) l = m + 1;
            else r = m;
        }
        tails[l] = x;
        if (l == size) size++;
    }
    return size;
}`,
          python: `from bisect import bisect_left
def lengthOfLIS(nums: list[int]) -> int:
    tails = []
    for x in nums:
        idx = bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)`,
          javascript: `function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let l = 0, r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < x) l = m + 1;
      else r = m;
    }
    tails[l] = x;
  }
  return tails.length;
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: '`tails` length equals LIS length because replacing with a smaller tail never shrinks existing subsequences and strictly improves future extension potential.', te: 'చిన్న విలువతో మార్చడం వల్ల భవిష్యత్తులో పొడవు పెరిగే అవకాశం మెరుగవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'auto it = lower_bound(tails.begin(), tails.end(), x);', explanation: { en: 'Finds first element `>= x` for strictly increasing subsequence (use `upper_bound` for non-decreasing).', te: 'Strictly increasing కోసం `lower_bound` వాడతాము.' } },
    ],
    dryRun: {
      input: 'nums = [10, 9, 2, 5, 3, 7]',
      headers: ['x', 'tails (after)', 'len'],
      rows: [
        ['10', '[10]', '1'],
        ['9', '[9]', '1'],
        ['2', '[2]', '1'],
        ['5', '[2, 5]', '2'],
        ['3', '[2, 3]', '2'],
        ['7', '[2, 3, 7]', '3'],
      ],
      summary: { en: 'LIS length = 3.', te: 'LIS పొడవు = 3.' },
    },
    complexity: {
      time: 'O(n log n)',
      timeReason: { en: 'n elements × O(log n) binary search.', te: 'n × O(log n) Binary Search.' },
      space: 'O(n)',
      spaceReason: { en: '`tails` vector of size at most n.', te: '`tails` vector.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Note: `tails` itself is NOT always a valid subsequence—only its length is guaranteed!', te: '`tails` లోని అంశాలు అసలు subsequence కాకపోవచ్చు, కేవలం దాని పొడవు మాత్రమే ఖచ్చితమైనది!' }],
      commonMistakes: [{ en: 'Returning `tails` directly when asked to print the actual LIS.', te: '`tails` నే అసలు LIS గా print చేయడం.' }],
      observations: [{ en: 'Patience Sorting technique.', te: 'దీనిని Patience Sorting అంటారు.' }],
      relatedPatterns: ['Russian Doll Envelopes', 'Longest Bitonic Subsequence'],
      followUps: [{ en: 'How to reconstruct the actual LIS in O(n log n)? Track parent pointers.', te: 'అసలు LIS ను ఎలా పొందాలి? Parent pointers వాడాలి.' }],
    },
    relatedProblemIds: ['a2z-16-1', 'int-5'],
  },
];
