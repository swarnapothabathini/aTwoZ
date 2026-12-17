import type { Problem } from '../../types/dsa';

export const GFG_EXTRA_PROBLEMS: Problem[] = [
  {
    id: 'gfg-1',
    order: 1,
    title: 'Equilibrium Point in an Array',
    topicId: 'arrays',
    subtopic: 'Prefix Sum',
    track: 'gfg-extra',
    difficulty: 'Easy',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/equilibrium-point-1587115620/1',
    tags: ['Arrays', 'Prefix Sum'],
    interviewBadge: 'Frequently asked pattern',
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Find the first 0-based index `i` where the sum of elements strictly to its left equals the sum of elements strictly to its right. Return -1 if none exists.',
        te: 'ఎడమవైపు ఉన్న elements మొత్తం మరియు కుడివైపు ఉన్న elements మొత్తం సమానమయ్యే మొదటి index `i` ను కనుగొనండి; లేకపోతే -1.',
      },
      given: { en: 'Integer array arr of size n.', te: 'Array arr.' },
      find: { en: 'First equilibrium index or -1.', te: 'మొదటి equilibrium index లేదా -1.' },
      inputFormat: 'arr = [1, 3, 5, 2, 2]',
      outputFormat: '2',
      constraints: ['1 <= n <= 10^5'],
      examples: [
        {
          input: 'arr = [1, 3, 5, 2, 2]',
          output: '2',
          explanation: { en: 'Left sum (1+3=4) == Right sum (2+2=4) at index 2 (value 5).', te: 'Index 2 వద్ద ఎడమ మొత్తం 4 == కుడి మొత్తం 4.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'For every index `i`, sum left and right sides.', te: 'ప్రతి index `i` కు ఎడమ, కుడి మొత్తాలు లెక్కించండి.' },
        logic: { en: 'O(n²) nested loops.', te: 'O(n²) సమయం.' },
        algorithm: ['For i=0..n-1: compute leftSum & rightSum; if equal return i'],
        cppCode: `int equilibriumBrute(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        int l = 0, r = 0;
        for (int j = 0; j < i; j++) l += arr[j];
        for (int j = i + 1; j < n; j++) r += arr[j];
        if (l == r) return i;
    }
    return -1;
}`,
        codeByLang: {
          cpp: `int equilibriumBrute(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        int l = 0, r = 0;
        for (int j = 0; j < i; j++) l += arr[j];
        for (int j = i + 1; j < n; j++) r += arr[j];
        if (l == r) return i;
    }
    return -1;
}`,
          java: `int equilibriumBrute(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        int l = 0, r = 0;
        for (int j = 0; j < i; j++) l += arr[j];
        for (int j = i + 1; j < n; j++) r += arr[j];
        if (l == r) return i;
    }
    return -1;
}`,
          python: `def equilibrium_brute(arr: list[int]) -> int:
    n = len(arr)
    for i in range(n):
        if sum(arr[:i]) == sum(arr[i+1:]):
            return i
    return -1`,
          javascript: `function equilibriumBrute(arr) {
  for (let i = 0; i < arr.length; i++) {
    let l = 0, r = 0;
    for (let j = 0; j < i; j++) l += arr[j];
    for (let j = i + 1; j < arr.length; j++) r += arr[j];
    if (l === r) return i;
  }
  return -1;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Using `totalSum` avoids a prefix array and solves in O(n) time and O(1) space.',
        te: '`totalSum` వాడటం వల్ల O(n) time మరియు O(1) space లో పూర్తవుతుంది.',
      },
      optimal: {
        intuition: { en: '`rightSum = totalSum - leftSum - arr[i]`. Check if `leftSum == rightSum` while scanning left to right!', te: '`rightSum = totalSum - leftSum - arr[i]`. ఎడమ నుండి కుడికి వెళ్తూ `leftSum == rightSum` తనిఖీ చేయండి.' },
        logic: { en: 'Compute `totalSum`, then track `leftSum` and compare with `totalSum - leftSum - arr[i]`.', te: '`totalSum` లెక్కించి `leftSum` తో పోల్చండి.' },
        algorithm: ['total = sum(arr)', 'left = 0; for i=0..n-1: if left == total - left - arr[i] return i; left += arr[i]'],
        cppCode: `int findEquilibrium(vector<int>& arr) {
    long long total = 0, left = 0;
    for (int x : arr) total += x;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (left == total - left - arr[i]) return i;
        left += arr[i];
    }
    return -1;
}`,
        codeByLang: {
          cpp: `int findEquilibrium(vector<int>& arr) {
    long long total = 0, left = 0;
    for (int x : arr) total += x;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (left == total - left - arr[i]) return i;
        left += arr[i];
    }
    return -1;
}`,
          java: `public int findEquilibrium(int[] arr) {
    long total = 0, left = 0;
    for (int x : arr) total += x;
    for (int i = 0; i < arr.length; i++) {
        if (left == total - left - arr[i]) return i;
        left += arr[i];
    }
    return -1;
}`,
          python: `def findEquilibrium(arr: list[int]) -> int:
    total = sum(arr)
    left = 0
    for i, x in enumerate(arr):
        if left == total - left - x:
            return i
        left += x
    return -1`,
          javascript: `function findEquilibrium(arr) {
  const total = arr.reduce((a, b) => a + b, 0);
  let left = 0;
  for (let i = 0; i < arr.length; i++) {
    if (left === total - left - arr[i]) return i;
    left += arr[i];
  }
  return -1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'At index `i`, `left` equals sum of `0..i-1` and `total - left - arr[i]` equals sum of `i+1..n-1`.', te: 'ప్రతి index `i` వద్ద `left` మరియు `right` మొత్తాలు ఖచ్చితంగా సరిపోల్చబడతాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (left == total - left - arr[i]) return i;', explanation: { en: 'Checks equality before adding `arr[i]` to `left`.', te: '`arr[i]` ను కలపకముందే `left == right` తనిఖీ చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'arr = [1, 3, 5, 2, 2], total = 13',
      headers: ['i', 'arr[i]', 'left', 'right (total-left-arr[i])'],
      rows: [
        ['0', '1', '0', '12'],
        ['1', '3', '1', '9'],
        ['2', '5', '4', '4 → Match! Return 2'],
      ],
      summary: { en: 'Returns index 2.', te: 'Index 2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Two linear passes.', te: 'రెండు linear passes.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant scalar variables.', te: 'స్థిర variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element `[10]` → index 0 (left=0, right=0).', te: 'ఒకే element కు index 0.' }],
      commonMistakes: [{ en: 'Using 1-based vs 0-based indexing without checking problem specification.', te: '0-based vs 1-based indexing గమనించకపోవడం.' }],
      observations: [{ en: 'Same as LeetCode 724 (Find Pivot Index).', te: 'LeetCode 724 (Find Pivot Index) లాంటిదే.' }],
      relatedPatterns: ['Prefix Sum', 'Subarray Sum Equals K'],
      followUps: [{ en: 'Return all equilibrium indices.', te: 'అన్ని equilibrium indices ను return చేయండి.' }],
    },
    relatedProblemIds: ['lc-1'],
  },
];
