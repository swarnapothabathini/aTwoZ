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
  {
    id: 'gfg-2',
    order: 2,
    title: 'Leaders in an Array',
    topicId: 'arrays',
    subtopic: 'Array Traversal',
    track: 'gfg-extra',
    difficulty: 'Easy',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1',
    tags: ['Arrays', 'Traversal'],
    interviewBadge: 'Frequently asked pattern',
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'An element is a Leader if it is greater than or equal to all elements to its right. Return all leaders in the array in left-to-right order.',
        te: 'ఒక సంఖ్య తన కుడివైపు ఉన్న అన్ని సంఖ్యల కంటే పెద్దదిగా లేదా సమానంగా ఉంటే దానిని Leader అంటారు. అన్ని Leaders ను కనుగొనండి.',
      },
      given: { en: 'Integer array arr of size n.', te: 'Array arr.' },
      find: { en: 'List of leaders in original order.', te: 'అసలు క్రమంలో Leaders.' },
      inputFormat: 'arr = [16, 17, 4, 3, 5, 2]',
      outputFormat: '[17, 5, 2]',
      constraints: ['1 <= n <= 10^6'],
      examples: [
        {
          input: 'arr = [16, 17, 4, 3, 5, 2]',
          output: '[17, 5, 2]',
          explanation: { en: '17 >= all to its right; 5 >= 2; 2 is rightmost.', te: '17, 5, 2 కుడివైపు ఉన్నవాటికంటే పెద్దవి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'For each `i`, scan `j = i+1..n-1` to check if any element is strictly greater.', te: 'ప్రతి `i` కు కుడివైపు పెద్ద సంఖ్య ఉందో లేదో చూడండి.' },
        logic: { en: 'O(n²) nested loop.', te: 'O(n²) సమయం.' },
        algorithm: ['For i=0..n-1: check all j>i; if none greater, push arr[i]'],
        cppCode: `vector<int> leadersBrute(vector<int>& arr) {
    vector<int> ans;
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        bool ok = true;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] > arr[i]) { ok = false; break; }
        }
        if (ok) ans.push_back(arr[i]);
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> leadersBrute(vector<int>& arr) {
    vector<int> ans;
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        bool ok = true;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] > arr[i]) { ok = false; break; }
        }
        if (ok) ans.push_back(arr[i]);
    }
    return ans;
}`,
          java: `ArrayList<Integer> leadersBrute(int[] arr) {
    ArrayList<Integer> ans = new ArrayList<>();
    for (int i = 0; i < arr.length; i++) {
        boolean ok = true;
        for (int j = i + 1; j < arr.length; j++) {
            if (arr[j] > arr[i]) { ok = false; break; }
        }
        if (ok) ans.add(arr[i]);
    }
    return ans;
}`,
          python: `def leaders_brute(arr: list[int]) -> list[int]:
    ans = []
    n = len(arr)
    for i in range(n):
        if all(arr[i] >= arr[j] for j in range(i + 1, n)):
            ans.append(arr[i])
    return ans`,
          javascript: `function leadersBrute(arr) {
  const ans = [];
  for (let i = 0; i < arr.length; i++) {
    let ok = true;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] > arr[i]) { ok = false; break; }
    }
    if (ok) ans.push(arr[i]);
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1) auxiliary',
      },
      betterNote: {
        en: 'Scanning right-to-left while tracking `maxRight` solves this in a single O(n) pass.',
        te: 'కుడి నుండి ఎడమకు `maxRight` ను ఉంచుతూ స్కాన్ చేస్తే O(n) లో పూర్తవుతుంది.',
      },
      optimal: {
        intuition: { en: 'Scan from right to left keeping `maxRight`. Any element `>= maxRight` is a Leader! Reverse at the end.', te: 'కుడి నుండి ఎడమకు వెళ్తూ `maxRight` కంటే `>=` ఉన్న ప్రతి సంఖ్యను సేకరించి చివరగా reverse చేయండి.' },
        logic: { en: 'Initialize `maxRight = INT_MIN`, loop `i = n-1..0`, then `reverse(ans)`.', te: '`i = n-1` నుండి `0` వరకు వెళ్లి `reverse` చేయండి.' },
        algorithm: ['maxRight = -INF', 'For i = n-1 down to 0: if arr[i] >= maxRight: ans.push_back(arr[i]); maxRight = arr[i]', 'reverse(ans)'],
        cppCode: `vector<int> leaders(vector<int>& arr) {
    vector<int> ans;
    int maxRight = INT_MIN;
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        if (arr[i] >= maxRight) {
            ans.push_back(arr[i]);
            maxRight = arr[i];
        }
    }
    reverse(ans.begin(), ans.end());
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> leaders(vector<int>& arr) {
    vector<int> ans;
    int maxRight = INT_MIN;
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        if (arr[i] >= maxRight) {
            ans.push_back(arr[i]);
            maxRight = arr[i];
        }
    }
    reverse(ans.begin(), ans.end());
    return ans;
}`,
          java: `static ArrayList<Integer> leaders(int[] arr) {
    ArrayList<Integer> ans = new ArrayList<>();
    int maxRight = Integer.MIN_VALUE;
    for (int i = arr.length - 1; i >= 0; i--) {
        if (arr[i] >= maxRight) {
            ans.add(arr[i]);
            maxRight = arr[i];
        }
    }
    Collections.reverse(ans);
    return ans;
}`,
          python: `def leaders(arr: list[int]) -> list[int]:
    ans = []
    max_right = float('-inf')
    for x in reversed(arr):
        if x >= max_right:
            ans.append(x)
            max_right = x
    ans.reverse()
    return ans`,
          javascript: `function leaders(arr) {
  const ans = [];
  let maxRight = -Infinity;
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] >= maxRight) {
      ans.push(arr[i]);
      maxRight = arr[i];
    }
  }
  return ans.reverse();
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) auxiliary',
        correctnessProof: { en: '`maxRight` holds the exact maximum of `arr[i+1..n-1]`, so `arr[i] >= maxRight` iff `arr[i]` is a leader.', te: '`maxRight` లో `arr[i+1..n-1]` గరిష్ట విలువ ఉంటుంది కాబట్టి `arr[i] >= maxRight` ఖచ్చితంగా leader అవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'reverse(ans.begin(), ans.end());', explanation: { en: 'Restores left-to-right order since we collected leaders from right to left.', te: 'కుడి నుండి సేకరించాము కాబట్టి అసలు క్రమం కోసం reverse చేస్తాము.' } },
    ],
    dryRun: {
      input: 'arr = [16, 17, 4, 3, 5, 2]',
      headers: ['i', 'arr[i]', 'maxRight', 'Leader?'],
      rows: [
        ['5', '2', '-inf', 'Yes → maxRight=2'],
        ['4', '5', '2', 'Yes → maxRight=5'],
        ['3', '3', '5', 'No'],
        ['2', '4', '5', 'No'],
        ['1', '17', '5', 'Yes → maxRight=17'],
        ['0', '16', '17', 'No'],
      ],
      summary: { en: 'Reversed output: [17, 5, 2].', te: 'Reverse తర్వాత: [17, 5, 2].' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single reverse pass + reverse of output.', te: 'ఒకే reverse pass.' },
      space: 'O(1) auxiliary',
      spaceReason: { en: 'Only `maxRight` variable outside output.', te: 'కేవలం `maxRight` variable.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Equal elements (`[5, 5]` → both 5s are leaders under `>=`).', te: 'సమాన విలువలు ఉంటే `>=` ప్రకారం రెండూ leaders అవుతాయి.' }],
      commonMistakes: [{ en: 'Forgetting to reverse `ans` at the end.', te: 'చివరలో `reverse` చేయడం మర్చిపోవడం.' }],
      observations: [{ en: 'Suffix-maximum pattern.', te: 'Suffix-maximum pattern.' }],
      relatedPatterns: ['Next Greater Element', 'Best Time to Buy and Sell Stock'],
      followUps: [{ en: 'Strict leaders (`>` instead of `>=`)? Just change `>=` to `>`.', te: 'Strict leaders కావాలంటే `>` వాడండి.' }],
    },
    relatedProblemIds: ['gfg-1'],
  },
];
