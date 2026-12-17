import type { Problem } from '../../types/dsa';

export const ARRAYS_HARD_MEDIUM_BATCH: Problem[] = [
  {
    id: 'arr-hm-1',
    order: 20,
    title: 'Rotate Image',
    topicId: 'arrays',
    subtopic: 'Matrix Manipulation',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/rotate-image/',
    tags: ['Array', 'Matrix', 'In-Place'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an `n x n` 2D matrix representing an image, rotate the image by 90 degrees clockwise in-place (without allocating another 2D matrix).',
        te: '`n x n` 2D matrix ఇచ్చినప్పుడు, అదనపు 2D matrix వాడకుండా దానిని 90 డిగ్రీలు clockwise దిశలో in-place గా తిప్పండి.',
      },
      given: { en: 'Square `n x n` integer matrix.', te: '`n x n` చదరపు integer matrix.' },
      find: { en: 'The same matrix rotated 90 degrees clockwise in-place.', te: '90 డిగ్రీలు clockwise తిప్పబడిన matrix.' },
      inputFormat: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]',
      outputFormat: '[[7,4,1],[8,5,2],[9,6,3]]',
      constraints: ['n == matrix.length == matrix[i].length', '1 <= n <= 20', '-1000 <= matrix[i][j] <= 1000'],
      examples: [
        {
          input: '[[1,2,3],[4,5,6],[7,8,9]]',
          output: '[[7,4,1],[8,5,2],[9,6,3]]',
          explanation: {
            en: 'Row 0 `[1,2,3]` becomes the last column, Row 1 becomes the middle column, Row 2 becomes the first column.',
            te: 'మొదటి row `[1,2,3]` చివరి column గా మారుతుంది.',
          },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Allocate a new `n x n` matrix `ans` and place each element `matrix[i][j]` at its rotated destination `ans[j][n - 1 - i]`.',
          te: 'కొత్త `n x n` matrix `ans` తీసుకుని, ప్రతి `matrix[i][j]` ను `ans[j][n - 1 - i]` వద్ద ఉంచండి.',
        },
        logic: {
          en: 'Row `i` moves to column `n - 1 - i`, and column `j` becomes row `j`.',
          te: 'Row `i` అనేది column `n - 1 - i` కి వెళ్తుంది.',
        },
        algorithm: ['Create ans[n][n]', 'For i, j in 0..n-1: ans[j][n-1-i] = matrix[i][j]', 'Copy ans back to matrix'],
        cppCode: `void rotateBrute(vector<vector<int>>& matrix) {
    int n = matrix.size();
    vector<vector<int>> ans(n, vector<int>(n));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            ans[j][n - 1 - i] = matrix[i][j];
        }
    }
    matrix = move(ans);
}`,
        codeByLang: {
          cpp: `void rotateBrute(vector<vector<int>>& matrix) {
    int n = matrix.size();
    vector<vector<int>> ans(n, vector<int>(n));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            ans[j][n - 1 - i] = matrix[i][j];
        }
    }
    matrix = move(ans);
}`,
          java: `public void rotateBrute(int[][] matrix) {
    int n = matrix.length;
    int[][] ans = new int[n][n];
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            ans[j][n - 1 - i] = matrix[i][j];
        }
    }
    for (int i = 0; i < n; i++) matrix[i] = ans[i];
}`,
          python: `def rotateBrute(matrix: list[list[int]]) -> None:
    n = len(matrix)
    ans = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            ans[j][n - 1 - i] = matrix[i][j]
    matrix[:] = ans`,
          javascript: `function rotateBrute(matrix) {
  const n = matrix.length;
  const ans = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      ans[j][n - 1 - i] = matrix[i][j];
    }
  }
  for (let i = 0; i < n; i++) matrix[i] = ans[i];
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n^2)',
      },
      betterNote: {
        en: 'Rotating 4-way cells layer-by-layer in-place works in O(1) space, or even simpler: Transpose + Reverse each row.',
        te: 'అదనపు space లేకుండా in-place లో చేయడానికి Transpose + Reverse ప్రతి row చాలా సులభమైన విధానం.',
      },
      optimal: {
        intuition: {
          en: 'First transpose the matrix across its main diagonal (`swap(matrix[i][j], matrix[j][i])` for `j > i`), then reverse every row. `(i, j) -> (j, i) -> (j, n - 1 - i)`.',
          te: 'ముందుగా matrix ను transpose చేసి (`matrix[i][j]` మరియు `matrix[j][i]` swap), ఆపై ప్రతి row ను reverse చేయండి.',
        },
        logic: {
          en: 'Two simple O(n^2) in-place passes achieve exact 90-degree clockwise rotation with O(1) extra space.',
          te: 'రెండు సులభమైన in-place passes తో O(1) space లో పూర్తవుతుంది.',
        },
        algorithm: [
          'For i in 0..n-1: for j in i+1..n-1: swap(matrix[i][j], matrix[j][i])',
          'For i in 0..n-1: reverse(matrix[i].begin(), matrix[i].end())',
        ],
        cppCode: `void rotate(vector<vector<int>>& matrix) {
    int n = matrix.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            swap(matrix[i][j], matrix[j][i]);
        }
    }
    for (int i = 0; i < n; i++) {
        reverse(matrix[i].begin(), matrix[i].end());
    }
}`,
        codeByLang: {
          cpp: `void rotate(vector<vector<int>>& matrix) {
    int n = matrix.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            swap(matrix[i][j], matrix[j][i]);
        }
    }
    for (int i = 0; i < n; i++) {
        reverse(matrix[i].begin(), matrix[i].end());
    }
}`,
          java: `public void rotate(int[][] matrix) {
    int n = matrix.length;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int tmp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = tmp;
        }
    }
    for (int i = 0; i < n; i++) {
        for (int l = 0, r = n - 1; l < r; l++, r--) {
            int tmp = matrix[i][l];
            matrix[i][l] = matrix[i][r];
            matrix[i][r] = tmp;
        }
    }
}`,
          python: `def rotate(matrix: list[list[int]]) -> None:
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()`,
          javascript: `function rotate(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
  for (const row of matrix) {
    row.reverse();
  }
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
        correctnessProof: {
          en: 'Transpose maps `(i, j) -> (j, i)`. Row reversal maps `(j, i) -> (j, n - 1 - i)`, which is the exact 90° clockwise coordinate transform.',
          te: 'Transpose `(i, j)` ను `(j, i)` కు, row reverse `(j, n-1-i)` కు మారుస్తుంది — ఇదే 90° clockwise formula.',
        },
      },
    },
    codeExplanation: [
      { line: 'for (int j = i + 1; j < n; j++)', explanation: { en: 'Only swap upper triangle with lower triangle so elements are not swapped back.', te: 'కేవలం upper triangle మాత్రమే swap చేయాలి, లేకపోతే మళ్లీ అసలు స్థితికి వస్తుంది.' } },
    ],
    dryRun: {
      input: '[[1,2,3],[4,5,6],[7,8,9]]',
      headers: ['Step', 'Matrix State'],
      rows: [
        ['Initial', '[[1,2,3],[4,5,6],[7,8,9]]'],
        ['After Transpose', '[[1,4,7],[2,5,8],[3,6,9]]'],
        ['After Row Reverse', '[[7,4,1],[8,5,2],[9,6,3]]'],
      ],
      summary: { en: 'Matrix rotated 90° clockwise in-place.', te: 'Matrix 90° clockwise తిప్పబడింది.' },
    },
    complexity: {
      time: 'O(n^2)',
      timeReason: { en: 'Each of the `n^2` cells is visited in transpose and row-reversal.', te: 'మొత్తం `n^2` విలువలను రెండుసార్లు సందర్శిస్తాము.' },
      space: 'O(1)',
      spaceReason: { en: 'Only in-place swaps are performed.', te: 'అదనపు స్థలం లేకుండా in-place లోనే జరుగుతుంది.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '`1 x 1` matrix -> remains unchanged.', te: '`1 x 1` matrix మారదు.' }],
      commonMistakes: [{ en: 'Looping `j` from `0` to `n-1` during transpose, which swaps everything twice.', te: '`j = 0` నుండి loop వేస్తే ప్రతి pair రెండుసార్లు swap అవుతుంది.' }],
      observations: [{ en: 'For 90° counter-clockwise: Reverse each row first, then transpose (or transpose then reverse columns).', te: '90° counter-clockwise కోసం ముందు row reverse చేసి ఆపై transpose చేయండి.' }],
      relatedPatterns: ['Spiral Matrix', 'Set Matrix Zeroes'],
      followUps: [{ en: 'How to rotate a non-square `m x n` matrix? Must allocate an `n x m` result matrix.', te: 'Square కాని `m x n` matrix అయితే కొత్త `n x m` matrix తీసుకోవాలి.' }],
    },
    relatedProblemIds: ['a2z-3-2', 'arr-hm-2'],
  },

  {
    id: 'arr-hm-2',
    order: 21,
    title: 'Longest Consecutive Sequence',
    topicId: 'arrays',
    subtopic: 'Hashing & Sequence Detection',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
    tags: ['Array', 'HashSet', 'Union Find'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence in O(n) time.',
        te: 'Sort చేయని `nums` array ఇచ్చినప్పుడు, వరుస సంఖ్యలతో ఏర్పడే అతి పొడవైన sequence యొక్క పొడవును O(n) సమయంలో కనుగొనండి.',
      },
      given: { en: 'Unsorted integer array `nums`.', te: 'Unsorted integer array `nums`.' },
      find: { en: 'Length of longest consecutive integer sequence.', te: 'అతి పొడవైన వరుస సంఖ్యల sequence పొడవు.' },
      inputFormat: 'nums = [100,4,200,1,3,2]',
      outputFormat: '4',
      constraints: ['0 <= nums.length <= 10^5', '-10^9 <= nums[i] <= 10^9'],
      examples: [
        {
          input: 'nums = [100,4,200,1,3,2]',
          output: '4',
          explanation: { en: 'The longest consecutive sequence is [1, 2, 3, 4], length 4.', te: '[1, 2, 3, 4] అనేది 4 పొడవు గల అతి పొడవైన sequence.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Sort the array and scan linearly while counting consecutive increments `nums[i] == nums[i-1] + 1` and skipping duplicates.',
          te: 'Array ను sort చేసి, వరుసగా `+1` పెరిగే సంఖ్యలను లెక్కించండి (duplicates ను వదిలేయండి).',
        },
        logic: {
          en: 'Sorting takes O(n log n) time.',
          te: 'Sorting కు O(n log n) సమయం పడుతుంది.',
        },
        algorithm: ['If empty return 0', 'Sort nums', 'Scan keeping curLen and bestLen, skipping nums[i] == nums[i-1]'],
        cppCode: `int longestConsecutiveBetter(vector<int>& nums) {
    if (nums.empty()) return 0;
    sort(nums.begin(), nums.end());
    int best = 1, cur = 1;
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] == nums[i - 1]) continue;
        if (nums[i] == nums[i - 1] + 1) cur++;
        else cur = 1;
        best = max(best, cur);
    }
    return best;
}`,
        codeByLang: {
          cpp: `int longestConsecutiveBetter(vector<int>& nums) {
    if (nums.empty()) return 0;
    sort(nums.begin(), nums.end());
    int best = 1, cur = 1;
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] == nums[i - 1]) continue;
        if (nums[i] == nums[i - 1] + 1) cur++;
        else cur = 1;
        best = max(best, cur);
    }
    return best;
}`,
          java: `public int longestConsecutiveBetter(int[] nums) {
    if (nums.length == 0) return 0;
    Arrays.sort(nums);
    int best = 1, cur = 1;
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] == nums[i - 1]) continue;
        if (nums[i] == nums[i - 1] + 1) cur++;
        else cur = 1;
        best = Math.max(best, cur);
    }
    return best;
}`,
          python: `def longestConsecutiveBetter(nums: list[int]) -> int:
    if not nums:
        return 0
    nums.sort()
    best = cur = 1
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            continue
        cur = cur + 1 if nums[i] == nums[i - 1] + 1 else 1
        best = max(best, cur)
    return best`,
          javascript: `function longestConsecutiveBetter(nums) {
  if (nums.length === 0) return 0;
  nums.sort((a, b) => a - b);
  let best = 1, cur = 1;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === nums[i - 1]) continue;
    cur = nums[i] === nums[i - 1] + 1 ? cur + 1 : 1;
    best = Math.max(best, cur);
  }
  return best;
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1) / O(log n)',
      },
      betterNote: {
        en: 'Sorting achieves O(n log n), but the problem asks for O(n) using an `unordered_set` / HashSet.',
        te: 'Sorting O(n log n) ఇస్తుంది; HashSet ద్వారా దీనిని O(n) లో సాధించవచ్చు.',
      },
      optimal: {
        intuition: {
          en: 'Put all numbers into a HashSet. Iterate over unique elements `x` in the set; ONLY start counting `x, x+1, x+2...` if `x - 1` is NOT in the set (meaning `x` is the true start of a sequence).',
          te: 'అన్ని సంఖ్యలను HashSet లో వేయండి. `x - 1` అనేది set లో లేకపోతేనే (`x` sequence ప్రారంభమైతేనే) `x+1, x+2...` లెక్కించండి.',
        },
        logic: {
          en: 'Because we only walk forward from sequence heads, every element in the set is visited at most twice.',
          te: 'ప్రతి sequence యొక్క మొదటి సంఖ్య నుండే లెక్కించడం వల్ల ప్రతి element గరిష్టంగా రెండుసార్లు మాత్రమే చూస్తాము.',
        },
        algorithm: [
          'Insert all nums into HashSet st',
          'For each x in st: if !st.count(x - 1), expand len while st.count(x + len)',
          'Return max len',
        ],
        cppCode: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> st(nums.begin(), nums.end());
    int best = 0;
    for (int x : st) {
        if (st.find(x - 1) == st.end()) {
            int cur = x;
            int len = 1;
            while (st.find(cur + 1) != st.end()) {
                cur++;
                len++;
            }
            best = max(best, len);
        }
    }
    return best;
}`,
        codeByLang: {
          cpp: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> st(nums.begin(), nums.end());
    int best = 0;
    for (int x : st) {
        if (st.find(x - 1) == st.end()) {
            int cur = x;
            int len = 1;
            while (st.find(cur + 1) != st.end()) {
                cur++;
                len++;
            }
            best = max(best, len);
        }
    }
    return best;
}`,
          java: `public int longestConsecutive(int[] nums) {
    Set<Integer> st = new HashSet<>();
    for (int x : nums) st.add(x);
    int best = 0;
    for (int x : st) {
        if (!st.contains(x - 1)) {
            int cur = x, len = 1;
            while (st.contains(cur + 1)) {
                cur++;
                len++;
            }
            best = Math.max(best, len);
        }
    }
    return best;
}`,
          python: `def longestConsecutive(nums: list[int]) -> int:
    st = set(nums)
    best = 0
    for x in st:
        if x - 1 not in st:
            cur = x
            while cur + 1 in st:
                cur += 1
            best = max(best, cur - x + 1)
    return best`,
          javascript: `function longestConsecutive(nums) {
  const st = new Set(nums);
  let best = 0;
  for (const x of st) {
    if (!st.has(x - 1)) {
      let cur = x;
      while (st.has(cur + 1)) cur++;
      best = Math.max(best, cur - x + 1);
    }
  }
  return best;
}`,
        },
        timeComplexity: 'O(n) expected',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Every consecutive run `[a, a+1, ..., b]` has a unique minimum `a` where `a - 1` is absent, so each run is traversed exactly once.',
          te: 'ప్రతి వరుస sequence కు `a - 1` లేని ఒకే ఒక ప్రారంభ విలువ `a` ఉంటుంది కాబట్టి ప్రతి sequence ఒకేసారి లెక్కించబడుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'if (st.find(x - 1) == st.end())', explanation: { en: 'Ensures we only start counting from the beginning of a consecutive streak.', te: 'Sequence యొక్క మొదటి సంఖ్య వద్ద మాత్రమే లెక్కింపు మొదలయ్యేలా చూస్తుంది.' } },
    ],
    dryRun: {
      input: '[100, 4, 200, 1, 3, 2]',
      headers: ['x in set', 'x - 1 in set?', 'while expansion', 'best'],
      rows: [
        ['100', 'No', '100 (len 1)', '1'],
        ['4', 'Yes (3)', 'skip', '1'],
        ['200', 'No', '200 (len 1)', '1'],
        ['1', 'No', '1->2->3->4 (len 4)', '4'],
        ['3', 'Yes (2)', 'skip', '4'],
        ['2', 'Yes (1)', 'skip', '4'],
      ],
      summary: { en: 'Returns 4.', te: '4 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n) expected',
      timeReason: { en: 'Inserting `n` elements and checking `st` takes O(1) expected per operation; `while` loop runs at most `n` times total.', te: 'మొత్తం `while` loop `n` సార్లు మాత్రమే నడుస్తుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'HashSet stores up to `n` distinct elements.', te: 'HashSet లో గరిష్టంగా `n` సంఖ్యలు ఉంటాయి.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty array `[]` -> returns `0`.', te: 'ఖాళీ array `[]` కు `0`.' }],
      commonMistakes: [{ en: 'Iterating over `nums` instead of `st`, which repeats work if `nums` has many duplicates.', te: '`st` పై కాకుండా `nums` పై loop వేస్తే duplicates వల్ల సమయం వృథా అవుతుంది.' }],
      observations: [{ en: 'Checking `x - 1` turns an O(n^2) search into O(n).', te: '`x - 1` తనిఖీ O(n^2) ను O(n) గా మారుస్తుంది.' }],
      relatedPatterns: ['Two Sum', 'Subarray Sum Equals K'],
      followUps: [{ en: 'What if numbers arrive as an online stream? Maintain interval boundaries in a HashMap or Union-Find.', te: 'Stream లో సంఖ్యలు వస్తే Union-Find లేదా HashMap intervals వాడాలి.' }],
    },
    relatedProblemIds: ['a2z-3-2', 'arr-hm-4'],
  },

  {
    id: 'arr-hm-3',
    order: 22,
    title: 'Find the Duplicate Number',
    topicId: 'arrays',
    subtopic: 'Floyd Cycle Detection',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
    tags: ['Array', 'Two Pointers', 'Binary Search', 'Linked List Cycle'],
    prerequisites: ['arrays', 'linked-list'],
    statement: {
      summary: {
        en: 'Given an array `nums` containing `n + 1` integers where each integer is in `[1, n]`, prove there is at least one duplicate and return it without modifying `nums` and using only O(1) extra space.',
        te: '`[1, n]` పరిధిలో `n + 1` సంఖ్యలు ఉన్న `nums` array ను మార్చకుండా, O(1) extra space తో duplicate సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'Array `nums` of length `n + 1` with values in `[1, n]`.', te: '`[1, n]` విలువలతో `n + 1` పొడవు గల array.' },
      find: { en: 'The single repeated number.', te: 'పునరావృతమయ్యే సంఖ్య.' },
      inputFormat: 'nums = [1,3,4,2,2]',
      outputFormat: '2',
      constraints: ['1 <= n <= 10^5', 'nums.length == n + 1', '1 <= nums[i] <= n'],
      examples: [
        {
          input: 'nums = [3,1,3,4,2]',
          output: '3',
          explanation: { en: '3 appears twice.', te: '3 రెండుసార్లు ఉంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Use a HashSet (or boolean `seen` array) to record visited numbers; the first number already in `seen` is the duplicate.',
          te: 'HashSet లో చూసిన సంఖ్యలను ఉంచి, మళ్లీ కనిపించిన మొదటి సంఖ్యను return చేయండి.',
        },
        logic: {
          en: 'O(n) time but uses O(n) extra space, violating the O(1) space constraint.',
          te: 'O(n) సమయం పడుతుంది కానీ O(n) అదనపు స్థలం అవసరం.',
        },
        algorithm: ['Create seen set', 'For x in nums: if x in seen return x; add x'],
        cppCode: `int findDuplicateBrute(vector<int>& nums) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (seen.count(x)) return x;
        seen.insert(x);
    }
    return -1;
}`,
        codeByLang: {
          cpp: `int findDuplicateBrute(vector<int>& nums) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (seen.count(x)) return x;
        seen.insert(x);
    }
    return -1;
}`,
          java: `public int findDuplicateBrute(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return x;
    }
    return -1;
}`,
          python: `def findDuplicateBrute(nums: list[int]) -> int:
    seen = set()
    for x in nums:
        if x in seen:
            return x
        seen.add(x)
    return -1`,
          javascript: `function findDuplicateBrute(nums) {
  const seen = new Set();
  for (const x of nums) {
    if (seen.has(x)) return x;
    seen.add(x);
  }
  return -1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Binary Search on the value range `[1, n]` (counting elements `<= mid`) achieves O(n log n) time and O(1) space without modifying `nums`. Floyd’s Tortoise & Hare improves this to O(n) time and O(1) space.',
        te: 'Value range `[1, n]` పై Binary Search O(n log n) time మరియు O(1) space ఇస్తుంది. Floyd Cycle Detection O(n) time లో పూర్తి చేస్తుంది.',
      },
      optimal: {
        intuition: {
          en: 'Treat `nums` as a linked list where node `i` points to `nums[i]`. Because two indices point to the duplicate value, a cycle exists whose entrance is the duplicate! Use Floyd’s slow/fast pointers.',
          te: '`i -> nums[i]` ను linked list లా ఊహిస్తే duplicate విలువ cycle యొక్క ప్రారంభ బిందువు అవుతుంది. Floyd slow/fast pointers తో కనుగొనండి.',
        },
        logic: {
          en: 'Phase 1: move `slow = nums[slow]`, `fast = nums[nums[fast]]` until they meet. Phase 2: reset `slow = nums[0]` (or `0`) and move both 1 step until they meet at the cycle entrance.',
          te: 'Phase 1 లో slow, fast కలిసే వరకు నడిపి, Phase 2 లో ఒకదానిని 0 వద్ద ఉంచి రెండింటినీ 1 step చొప్పున నడిపితే duplicate వద్ద కలుస్తాయి.',
        },
        algorithm: [
          'slow = nums[0], fast = nums[0]',
          'do { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow != fast)',
          'slow = nums[0]',
          'while (slow != fast) { slow = nums[slow]; fast = nums[fast]; }',
          'return slow',
        ],
        cppCode: `int findDuplicate(vector<int>& nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);
    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
        codeByLang: {
          cpp: `int findDuplicate(vector<int>& nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);
    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
          java: `public int findDuplicate(int[] nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);
    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
          python: `def findDuplicate(nums: list[int]) -> int:
    slow = fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    slow = nums[0]
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow`,
          javascript: `function findDuplicate(nums) {
  let slow = nums[0], fast = nums[0];
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);
  slow = nums[0];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: {
          en: 'Index `0` has in-degree `0` (all values >= 1), so `0` is outside the cycle and leads directly into the cycle entrance (the duplicate value) by Floyd’s theorem.',
          te: 'అన్ని విలువలు `>= 1` కనుక `0` cycle బయట ఉంటుంది; Floyd సిద్ధాంతం ప్రకారం Phase 2 లో రెండూ cycle entrance (duplicate) వద్దే కలుస్తాయి.',
        },
      },
    },
    codeExplanation: [
      { line: 'fast = nums[nums[fast]];', explanation: { en: 'Advances fast pointer by two steps in the implicit functional graph.', te: 'Fast pointer ను రెండు అడుగులు ముందుకు తీసుకెళ్తుంది.' } },
    ],
    dryRun: {
      input: '[1, 3, 4, 2, 2]',
      headers: ['Phase', 'slow', 'fast'],
      rows: [
        ['Start', '1', '1'],
        ['P1 step 1', '3', '2'],
        ['P1 step 2', '2', '2 (meet)'],
        ['P2 reset', '1', '2'],
        ['P2 step 1', '3', '4'],
        ['P2 step 2', '2', '2 (entrance = 2)'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Slow traverses at most `n` steps before meeting, and Phase 2 takes at most `n` steps.', te: 'రెండు దశల్లోనూ గరిష్టంగా `n` అడుగులు మాత్రమే పడతాయి.' },
      space: 'O(1)',
      spaceReason: { en: 'Only two integer pointers `slow` and `fast` are used.', te: 'కేవలం `slow`, `fast` అనే రెండు pointers మాత్రమే వాడాము.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Duplicate can appear more than twice, e.g. `[2,2,2,2,2]` — Floyd’s algorithm still finds `2`.', te: '`[2,2,2,2,2]` లాగా రెండు కంటే ఎక్కువసార్లు ఉన్నా సరిగ్గా పనిచేస్తుంది.' }],
      commonMistakes: [{ en: 'Modifying `nums` via negative marking (`nums[abs(x)] *= -1`) when the problem explicitly forbids modifying `nums`.', te: 'Array ను మార్చకూడదని నిబంధన ఉన్నప్పుడు negative marking వాడకూడదు.' }],
      observations: [{ en: 'Pigeonhole principle guarantees at least one duplicate since `n + 1` values fit into `1..n`.', te: 'Pigeonhole సూత్రం ప్రకారం ఖచ్చితంగా కనీసం ఒక duplicate ఉంటుంది.' }],
      relatedPatterns: ['Detect a Cycle in Linked List', 'First Missing Positive'],
      followUps: [{ en: 'What if the array can have multiple duplicates and you need all of them? Cyclic sort (`arr-hm-6`).', te: 'అనేక duplicates ఉంటే cyclic sort వాడాలి.' }],
    },
    relatedProblemIds: ['a2z-6-2', 'arr-hm-6'],
  },

  {
    id: 'arr-hm-4',
    order: 23,
    title: 'Subarray Sum Equals K',
    topicId: 'arrays',
    subtopic: 'Prefix Sum + HashMap',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
    tags: ['Array', 'HashMap', 'Prefix Sum'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums` (may include negatives and zeros) and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`.',
        te: '`nums` array (negative సంఖ్యలు, సున్నాలు ఉండవచ్చు) మరియు `k` ఇచ్చినప్పుడు, మొత్తం `k` కు సమానమైన వరుస subarrays ఎన్ని ఉన్నాయో లెక్కించండి.',
      },
      given: { en: 'Integer array `nums` and target `k`.', te: 'Integer array `nums` మరియు `k`.' },
      find: { en: 'Count of subarrays with sum `== k`.', te: 'Sum `== k` గల subarrays సంఖ్య.' },
      inputFormat: 'nums = [1,1,1], k = 2',
      outputFormat: '2',
      constraints: ['1 <= nums.length <= 2 * 10^4', '-1000 <= nums[i] <= 1000', '-10^7 <= k <= 10^7'],
      examples: [
        {
          input: 'nums = [1,2,3], k = 3',
          output: '2',
          explanation: { en: '[1,2] and [3] sum to 3.', te: '[1,2] మరియు [3] ల మొత్తం 3.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Fix start index `i` and expand end index `j` from `i` to `n-1`, accumulating the running sum and incrementing count whenever `sum == k`.',
          te: 'ప్రతి start `i` వద్ద నుండి `j` వరకు running sum లెక్కిస్తూ `sum == k` అయినప్పుడు count పెంచండి.',
        },
        logic: {
          en: 'Two nested loops check every subarray in O(n^2) time and O(1) space.',
          te: 'రెండు nested loops తో O(n^2) లో అన్ని subarrays చూస్తాము.',
        },
        algorithm: ['For i in 0..n-1: sum = 0; for j in i..n-1: sum += nums[j]; if sum == k count++'],
        cppCode: `int subarraySumBrute(vector<int>& nums, int k) {
    int n = nums.size(), cnt = 0;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum == k) cnt++;
        }
    }
    return cnt;
}`,
        codeByLang: {
          cpp: `int subarraySumBrute(vector<int>& nums, int k) {
    int n = nums.size(), cnt = 0;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum == k) cnt++;
        }
    }
    return cnt;
}`,
          java: `public int subarraySumBrute(int[] nums, int k) {
    int n = nums.length, cnt = 0;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum == k) cnt++;
        }
    }
    return cnt;
}`,
          python: `def subarraySumBrute(nums: list[int], k: int) -> int:
    n = len(nums)
    cnt = 0
    for i in range(n):
        s = 0
        for j in range(i, n):
            s += nums[j]
            if s == k:
                cnt += 1
    return cnt`,
          javascript: `function subarraySumBrute(nums, k) {
  const n = nums.length;
  let cnt = 0;
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = i; j < n; j++) {
      sum += nums[j];
      if (sum === k) cnt++;
    }
  }
  return cnt;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Sliding window only works when all elements are non-negative. With negatives allowed, Prefix Sum + HashMap is the clean O(n) solution.',
        te: 'Negative సంఖ్యలు ఉన్నప్పుడు sliding window పనిచేయదు; Prefix Sum + HashMap ద్వారా O(n) లో చేయవచ్చు.',
      },
      optimal: {
        intuition: {
          en: 'If `prefixSum` up to `j` is `pref`, a subarray ending at `j` has sum `k` iff an earlier prefix had sum `pref - k`. Store frequencies of seen prefix sums in a HashMap (seeded with `{0: 1}`).',
          te: '`j` వరకు prefix sum `pref` అయితే, అంతకుముందు `pref - k` ఎన్నిసార్లు వచ్చిందో HashMap నుండి తీసుకుని `count` కు కలపండి (`mp[0] = 1` తో ప్రారంభించండి).',
        },
        logic: {
          en: 'Single pass updates `pref`, queries `mp[pref - k]`, and increments `mp[pref]`.',
          te: 'ఒకే pass లో `mp[pref - k]` ను `cnt` కు కలిపి, `mp[pref]` ను పెంచుతాము.',
        },
        algorithm: [
          'Initialize mp = {0: 1}, pref = 0, cnt = 0',
          'For x in nums: pref += x; cnt += mp[pref - k]; mp[pref]++',
          'Return cnt',
        ],
        cppCode: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> mp;
    mp[0] = 1;
    int pref = 0, cnt = 0;
    for (int x : nums) {
        pref += x;
        auto it = mp.find(pref - k);
        if (it != mp.end()) cnt += it->second;
        mp[pref]++;
    }
    return cnt;
}`,
        codeByLang: {
          cpp: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> mp;
    mp[0] = 1;
    int pref = 0, cnt = 0;
    for (int x : nums) {
        pref += x;
        auto it = mp.find(pref - k);
        if (it != mp.end()) cnt += it->second;
        mp[pref]++;
    }
    return cnt;
}`,
          java: `public int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> mp = new HashMap<>();
    mp.put(0, 1);
    int pref = 0, cnt = 0;
    for (int x : nums) {
        pref += x;
        cnt += mp.getOrDefault(pref - k, 0);
        mp.put(pref, mp.getOrDefault(pref, 0) + 1);
    }
    return cnt;
}`,
          python: `from collections import defaultdict

def subarraySum(nums: list[int], k: int) -> int:
    mp = defaultdict(int)
    mp[0] = 1
    pref = cnt = 0
    for x in nums:
        pref += x
        cnt += mp[pref - k]
        mp[pref] += 1
    return cnt`,
          javascript: `function subarraySum(nums, k) {
  const mp = new Map([[0, 1]]);
  let pref = 0, cnt = 0;
  for (const x of nums) {
    pref += x;
    cnt += mp.get(pref - k) || 0;
    mp.set(pref, (mp.get(pref) || 0) + 1);
  }
  return cnt;
}`,
        },
        timeComplexity: 'O(n) expected',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: '`sum(i..j) = P[j+1] - P[i] = k <=> P[i] = P[j+1] - k`. Counting all `i <= j` with `P[i] = pref - k` counts every valid subarray ending at `j`.',
          te: '`P[j+1] - P[i] = k` అంటే `P[i] = pref - k` కావడం; HashMap లో `mp[0] = 1` ఖాళీ prefix ను సూచిస్తుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'mp[0] = 1;', explanation: { en: 'Accounts for subarrays starting at index `0` whose prefix sum equals `k`.', te: 'Index `0` నుండి మొదలై `k` కు సమానమయ్యే subarrays ను లెక్కించడానికి.' } },
    ],
    dryRun: {
      input: 'nums = [1, 1, 1], k = 2',
      headers: ['x', 'pref', 'pref - k', 'cnt', 'mp'],
      rows: [
        ['-', '0', '-', '0', '{0:1}'],
        ['1', '1', '-1', '0', '{0:1, 1:1}'],
        ['1', '2', '0', '1', '{0:1, 1:1, 2:1}'],
        ['1', '3', '1', '2', '{0:1, 1:1, 2:1, 3:1}'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n) expected',
      timeReason: { en: 'O(1) expected HashMap lookup and update per element.', te: 'ప్రతి సంఖ్యకు O(1) HashMap lookup మరియు insert.' },
      space: 'O(n)',
      spaceReason: { en: 'Up to `n + 1` distinct prefix sums stored in `mp`.', te: 'గరిష్టంగా `n + 1` prefix sums.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '`nums = [0, 0, 0], k = 0` -> returns `6` (multiple zero-sum prefixes).', te: '`[0, 0, 0], k = 0` వద్ద `6` వస్తుంది.' }],
      commonMistakes: [{ en: 'Forgetting `mp[0] = 1`, or updating `mp[pref]++` BEFORE querying `mp[pref - k]` (which fails when `k == 0`).', te: '`mp[0] = 1` మర్చిపోవడం లేదా query కంటే ముందే `mp[pref]++` చేయడం (`k == 0` వద్ద తప్పు వస్తుంది).' }],
      observations: [{ en: 'Same pattern solves "Subarray Sums Divisible by K" and "Count of Range Sum".', te: 'ఇదే pattern "Count of Range Sum" కు కూడా పునాది.' }],
      relatedPatterns: ['Two Sum', 'Count of Range Sum', 'Longest Consecutive Sequence'],
      followUps: [{ en: 'What if we need the LONGEST subarray with sum == k? Store the FIRST index of each prefix sum instead of frequency.', te: 'అతి పొడవైన subarray కావాలంటే frequency బదులు మొదటి index ను store చేయాలి.' }],
    },
    relatedProblemIds: ['a2z-3-2', 'arr-hm-8'],
  },

  {
    id: 'arr-hm-5',
    order: 24,
    title: 'Median of Two Sorted Arrays',
    topicId: 'binary-search',
    subtopic: 'Binary Search on Partition',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
    tags: ['Binary Search', 'Array', 'Divide and Conquer'],
    prerequisites: ['binary-search', 'arrays'],
    statement: {
      summary: {
        en: 'Given two sorted arrays `nums1` and `nums2` of sizes `m` and `n`, return the median of the two sorted arrays in `O(log(min(m, n)))` time.',
        te: 'Sort చేయబడిన రెండు arrays `nums1` (పొడవు `m`) మరియు `nums2` (పొడవు `n`) ల యొక్క median ను `O(log(min(m, n)))` సమయంలో కనుగొనండి.',
      },
      given: { en: 'Two sorted arrays `nums1`, `nums2`.', te: 'Sort చేసిన `nums1`, `nums2`.' },
      find: { en: 'Median as a floating-point value.', te: 'Median విలువ.' },
      inputFormat: 'nums1 = [1,3], nums2 = [2]',
      outputFormat: '2.0',
      constraints: ['0 <= m, n <= 1000', '1 <= m + n <= 2000'],
      examples: [
        {
          input: 'nums1 = [1,2], nums2 = [3,4]',
          output: '2.5',
          explanation: { en: 'Merged is [1,2,3,4], median is (2 + 3) / 2 = 2.5.', te: '[1,2,3,4] యొక్క median = (2+3)/2 = 2.5.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Merge `nums1` and `nums2` into a sorted array of size `m + n` using two pointers, then pick the middle element(s).',
          te: 'రెండు arrays ను two pointers తో merge చేసి మధ్య విలువ(ల)ను తీసుకోండి.',
        },
        logic: {
          en: 'Standard merge takes O(m + n) time and O(m + n) space.',
          te: 'Merge చేయడానికి O(m + n) సమయం మరియు స్థలం పడుతుంది.',
        },
        algorithm: ['Merge both sorted arrays into merged[]', 'Return middle if odd, average of two middles if even'],
        cppCode: `double findMedianSortedArraysBrute(vector<int>& a, vector<int>& b) {
    vector<int> m;
    int i = 0, j = 0;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] <= b[j]) m.push_back(a[i++]);
        else m.push_back(b[j++]);
    }
    while (i < (int)a.size()) m.push_back(a[i++]);
    while (j < (int)b.size()) m.push_back(b[j++]);
    int n = m.size();
    if (n % 2 == 1) return m[n / 2];
    return (m[n / 2 - 1] + m[n / 2]) / 2.0;
}`,
        codeByLang: {
          cpp: `double findMedianSortedArraysBrute(vector<int>& a, vector<int>& b) {
    vector<int> m;
    int i = 0, j = 0;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] <= b[j]) m.push_back(a[i++]);
        else m.push_back(b[j++]);
    }
    while (i < (int)a.size()) m.push_back(a[i++]);
    while (j < (int)b.size()) m.push_back(b[j++]);
    int n = m.size();
    if (n % 2 == 1) return m[n / 2];
    return (m[n / 2 - 1] + m[n / 2]) / 2.0;
}`,
          java: `public double findMedianSortedArraysBrute(int[] a, int[] b) {
    int[] m = new int[a.length + b.length];
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) m[k++] = a[i] <= b[j] ? a[i++] : b[j++];
    while (i < a.length) m[k++] = a[i++];
    while (j < b.length) m[k++] = b[j++];
    int n = m.length;
    return n % 2 == 1 ? m[n / 2] : (m[n / 2 - 1] + m[n / 2]) / 2.0;
}`,
          python: `def findMedianSortedArraysBrute(a: list[int], b: list[int]) -> float:
    m = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            m.append(a[i]); i += 1
        else:
            m.append(b[j]); j += 1
    m.extend(a[i:])
    m.extend(b[j:])
    n = len(m)
    return float(m[n // 2]) if n % 2 else (m[n // 2 - 1] + m[n // 2]) / 2.0`,
          javascript: `function findMedianSortedArraysBrute(a, b) {
  const m = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) m.push(a[i] <= b[j] ? a[i++] : b[j++]);
  while (i < a.length) m.push(a[i++]);
  while (j < b.length) m.push(b[j++]);
  const n = m.length;
  return n % 2 ? m[Math.floor(n / 2)] : (m[n / 2 - 1] + m[n / 2]) / 2;
}`,
        },
        timeComplexity: 'O(m + n)',
        spaceComplexity: 'O(m + n)',
      },
      betterNote: {
        en: 'Tracking only two variables during merge reduces space to O(1) while keeping O(m + n) time. Binary search on the smaller array’s partition achieves O(log(min(m, n))) time.',
        te: 'Merge సమయంలో రెండు variables మాత్రమే ఉంచితే O(1) space వస్తుంది. Binary search తో O(log(min(m, n))) సమయం వస్తుంది.',
      },
      optimal: {
        intuition: {
          en: 'Binary search on how many elements `cut1` to take from the smaller array `A` into the left half of size `(m + n + 1) / 2`. Then `cut2 = half - cut1` is forced in `B`. Valid partition iff `l1 <= r2 && l2 <= r1`.',
          te: 'చిన్న array `A` నుండి ఎడమ సగంలోకి ఎన్ని elements (`cut1`) తీసుకోవాలో binary search చేయండి. అప్పుడు `l1 <= r2 && l2 <= r1` అయితే అదే సరైన partition.',
        },
        logic: {
          en: 'Use `INT_MIN` / `INT_MAX` sentinels when a cut sits at index `0` or `len`.',
          te: 'Cut అంచుల వద్ద ఉన్నప్పుడు `INT_MIN` / `INT_MAX` వాడతాము.',
        },
        algorithm: [
          'Ensure A.size() <= B.size()',
          'low = 0, high = m, half = (m + n + 1) / 2',
          'cut1 = (low + high) / 2, cut2 = half - cut1',
          'Check l1 <= r2 && l2 <= r1; else adjust low/high',
        ],
        cppCode: `double findMedianSortedArrays(vector<int>& A, vector<int>& B) {
    if (A.size() > B.size()) return findMedianSortedArrays(B, A);
    int m = A.size(), n = B.size();
    int low = 0, high = m, half = (m + n + 1) / 2;
    while (low <= high) {
        int cut1 = low + (high - low) / 2;
        int cut2 = half - cut1;
        int l1 = (cut1 == 0) ? INT_MIN : A[cut1 - 1];
        int l2 = (cut2 == 0) ? INT_MIN : B[cut2 - 1];
        int r1 = (cut1 == m) ? INT_MAX : A[cut1];
        int r2 = (cut2 == n) ? INT_MAX : B[cut2];
        if (l1 <= r2 && l2 <= r1) {
            if ((m + n) % 2 == 1) return max(l1, l2);
            return (max(l1, l2) + min(r1, r2)) / 2.0;
        } else if (l1 > r2) {
            high = cut1 - 1;
        } else {
            low = cut1 + 1;
        }
    }
    return 0.0;
}`,
        codeByLang: {
          cpp: `double findMedianSortedArrays(vector<int>& A, vector<int>& B) {
    if (A.size() > B.size()) return findMedianSortedArrays(B, A);
    int m = A.size(), n = B.size();
    int low = 0, high = m, half = (m + n + 1) / 2;
    while (low <= high) {
        int cut1 = low + (high - low) / 2;
        int cut2 = half - cut1;
        int l1 = (cut1 == 0) ? INT_MIN : A[cut1 - 1];
        int l2 = (cut2 == 0) ? INT_MIN : B[cut2 - 1];
        int r1 = (cut1 == m) ? INT_MAX : A[cut1];
        int r2 = (cut2 == n) ? INT_MAX : B[cut2];
        if (l1 <= r2 && l2 <= r1) {
            if ((m + n) % 2 == 1) return max(l1, l2);
            return (max(l1, l2) + min(r1, r2)) / 2.0;
        } else if (l1 > r2) {
            high = cut1 - 1;
        } else {
            low = cut1 + 1;
        }
    }
    return 0.0;
}`,
          java: `public double findMedianSortedArrays(int[] A, int[] B) {
    if (A.length > B.length) return findMedianSortedArrays(B, A);
    int m = A.length, n = B.length;
    int low = 0, high = m, half = (m + n + 1) / 2;
    while (low <= high) {
        int cut1 = low + (high - low) / 2;
        int cut2 = half - cut1;
        int l1 = cut1 == 0 ? Integer.MIN_VALUE : A[cut1 - 1];
        int l2 = cut2 == 0 ? Integer.MIN_VALUE : B[cut2 - 1];
        int r1 = cut1 == m ? Integer.MAX_VALUE : A[cut1];
        int r2 = cut2 == n ? Integer.MAX_VALUE : B[cut2];
        if (l1 <= r2 && l2 <= r1) {
            if ((m + n) % 2 == 1) return Math.max(l1, l2);
            return (Math.max(l1, l2) + Math.min(r1, r2)) / 2.0;
        } else if (l1 > r2) high = cut1 - 1;
        else low = cut1 + 1;
    }
    return 0.0;
}`,
          python: `def findMedianSortedArrays(A: list[int], B: list[int]) -> float:
    if len(A) > len(B):
        A, B = B, A
    m, n = len(A), len(B)
    low, high, half = 0, m, (m + n + 1) // 2
    while low <= high:
        cut1 = (low + high) // 2
        cut2 = half - cut1
        l1 = float('-inf') if cut1 == 0 else A[cut1 - 1]
        l2 = float('-inf') if cut2 == 0 else B[cut2 - 1]
        r1 = float('inf') if cut1 == m else A[cut1]
        r2 = float('inf') if cut2 == n else B[cut2]
        if l1 <= r2 and l2 <= r1:
            if (m + n) % 2 == 1:
                return float(max(l1, l2))
            return (max(l1, l2) + min(r1, r2)) / 2.0
        elif l1 > r2:
            high = cut1 - 1
        else:
            low = cut1 + 1
    return 0.0`,
          javascript: `function findMedianSortedArrays(A, B) {
  if (A.length > B.length) return findMedianSortedArrays(B, A);
  const m = A.length, n = B.length;
  let low = 0, high = m;
  const half = Math.floor((m + n + 1) / 2);
  while (low <= high) {
    const cut1 = Math.floor((low + high) / 2);
    const cut2 = half - cut1;
    const l1 = cut1 === 0 ? -Infinity : A[cut1 - 1];
    const l2 = cut2 === 0 ? -Infinity : B[cut2 - 1];
    const r1 = cut1 === m ? Infinity : A[cut1];
    const r2 = cut2 === n ? Infinity : B[cut2];
    if (l1 <= r2 && l2 <= r1) {
      if ((m + n) % 2 === 1) return Math.max(l1, l2);
      return (Math.max(l1, l2) + Math.min(r1, r2)) / 2;
    } else if (l1 > r2) high = cut1 - 1;
    else low = cut1 + 1;
  }
  return 0;
}`,
        },
        timeComplexity: 'O(log(min(m, n)))',
        spaceComplexity: 'O(1)',
        correctnessProof: {
          en: 'Since `A` and `B` are sorted, `l1 <= r1` and `l2 <= r2` always hold. Adding `l1 <= r2` and `l2 <= r1` guarantees every element on the left half is `<=` every element on the right half.',
          te: '`l1 <= r2` మరియు `l2 <= r1` అయినప్పుడు ఎడమ సగంలోని ప్రతి సంఖ్య కుడి సగంలోని ప్రతి సంఖ్య కంటే చిన్నది లేదా సమానం అవుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'if (A.size() > B.size()) return findMedianSortedArrays(B, A);', explanation: { en: 'Guarantees `cut2 = half - cut1` stays within `[0, n]` and minimizes binary search range.', te: '`cut2` సరిహద్దు దాటకుండా ఉండటానికి చిన్న array పైనే binary search చేస్తాము.' } },
    ],
    dryRun: {
      input: 'A = [1, 3], B = [2]',
      headers: ['low', 'high', 'cut1', 'cut2', 'l1,l2 | r1,r2', 'decision'],
      rows: [
        ['0', '2', '1', '1', '1,2 | 3,inf', '1<=inf && 2<=3 -> odd -> max(1,2)=2'],
      ],
      summary: { en: 'Returns 2.0.', te: '2.0 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(log(min(m, n)))',
      timeReason: { en: 'Binary search halves the range `[0, min(m, n)]` each iteration.', te: 'ప్రతి అడుగులో search పరిధి సగానికి తగ్గుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Only constant scalar variables used.', te: 'కేవలం స్థిరమైన variables మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'One array is empty `A = [], B = [1]` -> `cut1 = 0`, `l1 = INT_MIN`, returns `1.0`.', te: 'ఒక array ఖాళీగా ఉన్నా `INT_MIN`/`INT_MAX` వల్ల సరిగ్గా పనిచేస్తుంది.' }],
      commonMistakes: [{ en: 'Searching on the larger array, causing `cut2` to become negative.', te: 'పెద్ద array పై binary search చేస్తే `cut2` negative కావచ్చు.' }],
      observations: [{ en: 'Generalizes directly to "K-th Element of Two Sorted Arrays".', te: '"K-th Element of Two Sorted Arrays" కు కూడా ఇదే logic.' }],
      relatedPatterns: ['Search in Rotated Sorted Array', 'Koko Eating Bananas'],
      followUps: [{ en: 'Find the median of `k` sorted arrays.', te: '`k` sorted arrays యొక్క median కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-4-1', 'a2z-4-2'],
  },

  {
    id: 'arr-hm-6',
    order: 25,
    title: 'First Missing Positive',
    topicId: 'arrays',
    subtopic: 'Cyclic Sort / Index Placement',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/first-missing-positive/',
    tags: ['Array', 'Cyclic Sort', 'In-Place'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an unsorted integer array `nums`, return the smallest positive integer (`>= 1`) that is not present in `nums`, in `O(n)` time and `O(1)` auxiliary space.',
        te: 'Sort చేయని `nums` array లో లేని అతి చిన్న ధన పూర్ణాంకాన్ని (`>= 1`) `O(n)` సమయంలో మరియు `O(1)` అదనపు స్థలంతో కనుగొనండి.',
      },
      given: { en: 'Integer array `nums` of length `n`.', te: '`n` పొడవు గల integer array `nums`.' },
      find: { en: 'Smallest missing positive integer.', te: 'లేని అతి చిన్న positive integer.' },
      inputFormat: 'nums = [3,4,-1,1]',
      outputFormat: '2',
      constraints: ['1 <= nums.length <= 10^5', '-2^31 <= nums[i] <= 2^31 - 1'],
      examples: [
        {
          input: 'nums = [3,4,-1,1]',
          output: '2',
          explanation: { en: '1 is present, 2 is missing.', te: '1 ఉంది, 2 లేదు కాబట్టి 2.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Insert all positive numbers into a HashSet, then check `1, 2, 3, ...` until one is missing.',
          te: 'అన్ని positive సంఖ్యలను HashSet లో ఉంచి, `1, 2, 3...` లలో లేని మొదటి దానిని return చేయండి.',
        },
        logic: {
          en: 'O(n) time, O(n) space.',
          te: 'O(n) సమయం, O(n) స్థలం.',
        },
        algorithm: ['Add all nums to HashSet', 'For x = 1..n+1: if x not in set return x'],
        cppCode: `int firstMissingPositiveBrute(vector<int>& nums) {
    unordered_set<int> st(nums.begin(), nums.end());
    int n = nums.size();
    for (int x = 1; x <= n + 1; x++) {
        if (!st.count(x)) return x;
    }
    return n + 1;
}`,
        codeByLang: {
          cpp: `int firstMissingPositiveBrute(vector<int>& nums) {
    unordered_set<int> st(nums.begin(), nums.end());
    int n = nums.size();
    for (int x = 1; x <= n + 1; x++) {
        if (!st.count(x)) return x;
    }
    return n + 1;
}`,
          java: `public int firstMissingPositiveBrute(int[] nums) {
    Set<Integer> st = new HashSet<>();
    for (int x : nums) st.add(x);
    for (int x = 1; x <= nums.length + 1; x++) {
        if (!st.contains(x)) return x;
    }
    return nums.length + 1;
}`,
          python: `def firstMissingPositiveBrute(nums: list[int]) -> int:
    st = set(nums)
    for x in range(1, len(nums) + 2):
        if x not in st:
            return x
    return len(nums) + 1`,
          javascript: `function firstMissingPositiveBrute(nums) {
  const st = new Set(nums);
  for (let x = 1; x <= nums.length + 1; x++) {
    if (!st.has(x)) return x;
  }
  return nums.length + 1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Since the answer must lie in `[1, n + 1]`, we can use the input array itself as a hash table via index placement (cyclic sort) in O(1) extra space.',
        te: 'సమాధానం `[1, n + 1]` లోనే ఉంటుంది కాబట్టి input array నే index placement తో O(1) space లో వాడవచ్చు.',
      },
      optimal: {
        intuition: {
          en: 'Place every value `v` in `[1, n]` at its home index `v - 1` by swapping `nums[i]` with `nums[nums[i] - 1]` while `1 <= nums[i] <= n` and `nums[i] != nums[nums[i] - 1]`. Then scan for the first index `i` where `nums[i] != i + 1`.',
          te: '`1 <= nums[i] <= n` ఉన్న ప్రతి విలువను దాని సరైన స్థానం `nums[i] - 1` వద్దకు swap చేయండి. ఆపై `nums[i] != i + 1` అయిన మొదటి `i + 1` ను return చేయండి.',
        },
        logic: {
          en: 'Each swap puts at least one number into its final position, so total swaps <= `n`.',
          te: 'ప్రతి swap కనీసం ఒక సంఖ్యను దాని సరైన స్థానంలో ఉంచుతుంది కనుక మొత్తం O(n) లో పూర్తవుతుంది.',
        },
        algorithm: [
          'For i in 0..n-1: while 1 <= nums[i] <= n && nums[nums[i] - 1] != nums[i]: swap(nums[i], nums[nums[i] - 1])',
          'For i in 0..n-1: if nums[i] != i + 1 return i + 1',
          'Return n + 1',
        ],
        cppCode: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
        codeByLang: {
          cpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
          java: `public int firstMissingPositive(int[] nums) {
    int n = nums.length;
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            int j = nums[i] - 1;
            int tmp = nums[i];
            nums[i] = nums[j];
            nums[j] = tmp;
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
          python: `def firstMissingPositive(nums: list[int]) -> int:
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
          javascript: `function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const j = nums[i] - 1;
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: {
          en: 'Any value `<= 0` or `> n` cannot be the first missing positive because at least one of `1..n` must be missing if any `<= 0` or `> n` occupies a slot.',
          te: '`n` స్థానాలలో `1..n` అన్నీ ఉంటే `n + 1` సమాధానం; లేకపోతే `nums[i] != i + 1` అయిన మొదటి `i + 1` సమాధానం.',
        },
      },
    },
    codeExplanation: [
      { line: 'nums[nums[i] - 1] != nums[i]', explanation: { en: 'Prevents infinite swapping when duplicates exist (e.g. `[1, 1]`).', te: 'Duplicates ఉన్నప్పుడు అనంతమైన swap loop రాకుండా ఆపుతుంది.' } },
    ],
    dryRun: {
      input: '[3, 4, -1, 1]',
      headers: ['i', 'swaps', 'nums after'],
      rows: [
        ['0', 'swap(3,-1), then -1 out of range', '[-1, 4, 3, 1]'],
        ['1', 'swap(4,1), swap(1,-1)', '[1, -1, 3, 4]'],
        ['2', '3 at index 2 ok', '[1, -1, 3, 4]'],
        ['3', '4 at index 3 ok', '[1, -1, 3, 4]'],
        ['Scan', 'index 1 has -1 != 2', 'returns 2'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'At most `n` swaps occur across the entire outer loop.', te: 'మొత్తం loop లో గరిష్టంగా `n` swaps మాత్రమే జరుగుతాయి.' },
      space: 'O(1)',
      spaceReason: { en: 'Swaps happen in-place.', te: 'In-place లోనే జరుగుతుంది.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '`[1, 2, 3]` -> all slots filled, returns `n + 1 = 4`.', te: '`[1, 2, 3]` కు `4` వస్తుంది.' }],
      commonMistakes: [{ en: 'In Python, writing `nums[i], nums[nums[i] - 1] = nums[nums[i] - 1], nums[i]` mutates `nums[i]` before evaluating the second target index! Always save `j = nums[i] - 1` first.', te: 'Python లో tuple swap చేసేటప్పుడు ముందు `j = nums[i] - 1` ను save చేయకపోతే bug వస్తుంది.' }],
      observations: [{ en: 'Classic Cyclic Sort / Pigeonhole Principle application.', te: 'Cyclic Sort కు ఇది అద్భుతమైన ఉదాహరణ.' }],
      relatedPatterns: ['Missing Number (0 to N)', 'Find the Duplicate Number'],
      followUps: [{ en: 'Find all missing numbers in `[1..n]` when `nums` has duplicates.', te: '`[1..n]` లో లేని అన్ని సంఖ్యలను కనుగొనండి.' }],
    },
    relatedProblemIds: ['arr-hm-3'],
  },

  {
    id: 'arr-hm-7',
    order: 26,
    title: 'Count of Smaller Numbers After Self',
    topicId: 'sorting',
    subtopic: 'Merge Sort / Fenwick Tree',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/',
    tags: ['Merge Sort', 'Binary Indexed Tree', 'Divide and Conquer'],
    prerequisites: ['sorting', 'arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, return an integer array `counts` where `counts[i]` is the number of smaller elements to the right of `nums[i]`.',
        te: '`nums` array లో ప్రతి `nums[i]` కు కుడివైపు దానికంటే చిన్న సంఖ్యలు ఎన్ని ఉన్నాయో `counts[i]` లో return చేయండి.',
      },
      given: { en: 'Integer array `nums`.', te: 'Integer array `nums`.' },
      find: { en: 'Array `counts` of right-smaller counts per index.', te: 'ప్రతి index కు కుడివైపు ఉన్న చిన్న సంఖ్యల సంఖ్య.' },
      inputFormat: 'nums = [5,2,6,1]',
      outputFormat: '[2,1,1,0]',
      constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
      examples: [
        {
          input: 'nums = [5,2,6,1]',
          output: '[2,1,1,0]',
          explanation: { en: 'To the right of 5: {2, 1} (2); right of 2: {1} (1); right of 6: {1} (1); right of 1: {} (0).', te: '5 కుడివైపు {2,1} (2); 2 కుడివైపు {1} (1); 6 కుడివైపు {1} (1); 1 కుడివైపు 0.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'For each `i`, scan `j = i + 1 .. n - 1` and count how many `nums[j] < nums[i]`.',
          te: 'ప్రతి `i` కి, `j > i` లలో `nums[j] < nums[i]` ఉన్న వాటిని లెక్కించండి.',
        },
        logic: {
          en: 'O(n^2) double loop.',
          te: 'O(n^2) రెండు loops.',
        },
        algorithm: ['For i in 0..n-1: count j > i with nums[j] < nums[i]'],
        cppCode: `vector<int> countSmallerBrute(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 0);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[j] < nums[i]) ans[i]++;
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> countSmallerBrute(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 0);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[j] < nums[i]) ans[i]++;
        }
    }
    return ans;
}`,
          java: `public List<Integer> countSmallerBrute(int[] nums) {
    int n = nums.length;
    List<Integer> ans = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        int c = 0;
        for (int j = i + 1; j < n; j++) if (nums[j] < nums[i]) c++;
        ans.add(c);
    }
    return ans;
}`,
          python: `def countSmallerBrute(nums: list[int]) -> list[int]:
    n = len(nums)
    return [sum(1 for j in range(i + 1, n) if nums[j] < nums[i]) for i in range(n)]`,
          javascript: `function countSmallerBrute(nums) {
  const n = nums.length;
  const ans = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (nums[j] < nums[i]) ans[i]++;
    }
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1) extra',
      },
      betterNote: {
        en: 'Both Fenwick Tree (BIT) with coordinate compression and Merge Sort with `(value, originalIndex)` pairs solve this in O(n log n). Merge Sort needs no coordinate compression.',
        te: 'Fenwick Tree మరియు Merge Sort రెండూ O(n log n) లో పరిష్కరిస్తాయి; Merge Sort కు coordinate compression అవసరం లేదు.',
      },
      optimal: {
        intuition: {
          en: 'Merge-sort pairs `(nums[i], i)`. During the merge of sorted halves `L` and `R`, keep `rightCount` = how many elements from `R` have already been placed before the current `L[i]`. Whenever `L[i]` is placed, add `rightCount` to `ans[L[i].index]`.',
          te: '`(nums[i], i)` జతలపై Merge Sort చేయండి. Merge సమయంలో కుడి భాగం `R` నుండి ఇప్పటికే ఎన్ని చిన్న elements తీసుకున్నామో (`rightCount`) లెక్కించి, `L[i]` ను ఉంచినప్పుడు `ans[L[i].index] += rightCount` కలపండి.',
        },
        logic: {
          en: 'Every element in `R` placed before `L[i]` is strictly smaller than `L[i]` and originally stood to the right of `L[i]`.',
          te: '`L[i]` కంటే ముందుగా `R` నుండి వచ్చిన ప్రతి element దానికంటే చిన్నది మరియు కుడివైపు ఉన్నది.',
        },
        algorithm: [
          'Build pairs (nums[i], i) and ans(n, 0)',
          'Merge sort pairs on [l..r]',
          'During merge: if R[j].val < L[i].val -> take R[j], rightCount++; else ans[L[i].idx] += rightCount, take L[i]',
          'Flush remaining L[i] adding rightCount',
        ],
        cppCode: `void mergeCount(vector<pair<int,int>>& arr, int l, int r, vector<int>& ans) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeCount(arr, l, mid, ans);
    mergeCount(arr, mid + 1, r, ans);
    vector<pair<int,int>> tmp;
    tmp.reserve(r - l + 1);
    int i = l, j = mid + 1, rightCount = 0;
    while (i <= mid && j <= r) {
        if (arr[j].first < arr[i].first) {
            rightCount++;
            tmp.push_back(arr[j++]);
        } else {
            ans[arr[i].second] += rightCount;
            tmp.push_back(arr[i++]);
        }
    }
    while (i <= mid) {
        ans[arr[i].second] += rightCount;
        tmp.push_back(arr[i++]);
    }
    while (j <= r) tmp.push_back(arr[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) arr[l + k] = tmp[k];
}
vector<int> countSmaller(vector<int>& nums) {
    int n = nums.size();
    vector<pair<int,int>> arr(n);
    for (int i = 0; i < n; i++) arr[i] = {nums[i], i};
    vector<int> ans(n, 0);
    mergeCount(arr, 0, n - 1, ans);
    return ans;
}`,
        codeByLang: {
          cpp: `void mergeCount(vector<pair<int,int>>& arr, int l, int r, vector<int>& ans) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeCount(arr, l, mid, ans);
    mergeCount(arr, mid + 1, r, ans);
    vector<pair<int,int>> tmp;
    tmp.reserve(r - l + 1);
    int i = l, j = mid + 1, rightCount = 0;
    while (i <= mid && j <= r) {
        if (arr[j].first < arr[i].first) {
            rightCount++;
            tmp.push_back(arr[j++]);
        } else {
            ans[arr[i].second] += rightCount;
            tmp.push_back(arr[i++]);
        }
    }
    while (i <= mid) {
        ans[arr[i].second] += rightCount;
        tmp.push_back(arr[i++]);
    }
    while (j <= r) tmp.push_back(arr[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) arr[l + k] = tmp[k];
}
vector<int> countSmaller(vector<int>& nums) {
    int n = nums.size();
    vector<pair<int,int>> arr(n);
    for (int i = 0; i < n; i++) arr[i] = {nums[i], i};
    vector<int> ans(n, 0);
    mergeCount(arr, 0, n - 1, ans);
    return ans;
}`,
          java: `public List<Integer> countSmaller(int[] nums) {
    int n = nums.length;
    int[][] arr = new int[n][2];
    for (int i = 0; i < n; i++) { arr[i][0] = nums[i]; arr[i][1] = i; }
    int[] ans = new int[n];
    mergeSort(arr, 0, n - 1, ans);
    List<Integer> res = new ArrayList<>(n);
    for (int c : ans) res.add(c);
    return res;
}
private void mergeSort(int[][] arr, int l, int r, int[] ans) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(arr, l, mid, ans);
    mergeSort(arr, mid + 1, r, ans);
    int[][] tmp = new int[r - l + 1][];
    int i = l, j = mid + 1, k = 0, rightCount = 0;
    while (i <= mid && j <= r) {
        if (arr[j][0] < arr[i][0]) {
            rightCount++;
            tmp[k++] = arr[j++];
        } else {
            ans[arr[i][1]] += rightCount;
            tmp[k++] = arr[i++];
        }
    }
    while (i <= mid) { ans[arr[i][1]] += rightCount; tmp[k++] = arr[i++]; }
    while (j <= r) tmp[k++] = arr[j++];
    System.arraycopy(tmp, 0, arr, l, tmp.length);
}`,
          python: `def countSmaller(nums: list[int]) -> list[int]:
    n = len(nums)
    arr = [(nums[i], i) for i in range(n)]
    ans = [0] * n

    def merge_sort(l: int, r: int) -> None:
        if l >= r:
            return
        mid = (l + r) // 2
        merge_sort(l, mid)
        merge_sort(mid + 1, r)
        tmp = []
        i, j, right_count = l, mid + 1, 0
        while i <= mid and j <= r:
            if arr[j][0] < arr[i][0]:
                right_count += 1
                tmp.append(arr[j])
                j += 1
            else:
                ans[arr[i][1]] += right_count
                tmp.append(arr[i])
                i += 1
        while i <= mid:
            ans[arr[i][1]] += right_count
            tmp.append(arr[i])
            i += 1
        while j <= r:
            tmp.append(arr[j])
            j += 1
        arr[l:r + 1] = tmp

    merge_sort(0, n - 1)
    return ans`,
          javascript: `function countSmaller(nums) {
  const n = nums.length;
  const arr = nums.map((v, i) => [v, i]);
  const ans = new Array(n).fill(0);
  function mergeSort(l, r) {
    if (l >= r) return;
    const mid = (l + r) >> 1;
    mergeSort(l, mid);
    mergeSort(mid + 1, r);
    const tmp = [];
    let i = l, j = mid + 1, rightCount = 0;
    while (i <= mid && j <= r) {
      if (arr[j][0] < arr[i][0]) {
        rightCount++;
        tmp.push(arr[j++]);
      } else {
        ans[arr[i][1]] += rightCount;
        tmp.push(arr[i++]);
      }
    }
    while (i <= mid) {
      ans[arr[i][1]] += rightCount;
      tmp.push(arr[i++]);
    }
    while (j <= r) tmp.push(arr[j++]);
    for (let k = 0; k < tmp.length; k++) arr[l + k] = tmp[k];
  }
  mergeSort(0, n - 1);
  return ans;
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Strict `<` (`arr[j].first < arr[i].first`) ensures equal elements from `R` are NOT counted as smaller than `L[i]`.',
          te: 'Strict `<` వాడటం వల్ల సమాన సంఖ్యలు చిన్నవిగా లెక్కించబడవు.',
        },
      },
    },
    codeExplanation: [
      { line: 'ans[arr[i].second] += rightCount;', explanation: { en: 'Adds the exact number of smaller right-half elements already placed before `arr[i]`.', te: '`arr[i]` కంటే చిన్నవై, కుడి భాగంలో ఉండి ఇప్పటికే merge అయిన వాటి సంఖ్యను కలుపుతుంది.' } },
    ],
    dryRun: {
      input: '[5, 2, 6, 1]',
      headers: ['Merge step', 'L', 'R', 'ans updates'],
      rows: [
        ['[0..1]', '(5,0)', '(2,1)', 'ans[0] += 1 -> [1,0,0,0]'],
        ['[2..3]', '(6,2)', '(1,3)', 'ans[2] += 1 -> [1,0,1,0]'],
        ['[0..3]', '[(2,1),(5,0)]', '[(1,3),(6,2)]', '(1,3) moves -> rightCount=1; ans[1]+=1, ans[0]+=1 -> [2,1,1,0]'],
      ],
      summary: { en: 'Returns [2, 1, 1, 0].', te: '[2, 1, 1, 0] return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n log n)',
      timeReason: { en: 'Standard Merge Sort recurrence `T(n) = 2T(n/2) + O(n)`.', te: 'Merge Sort లోని ప్రతి level కు O(n) సమయం.' },
      space: 'O(n)',
      spaceReason: { en: 'Temporary merge buffer and index-pair array take O(n) space.', te: 'తాత్కాలిక merge array కు O(n) స్థలం.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Duplicate values `[2, 2, 2]` -> returns `[0, 0, 0]` because strict `<` is used.', te: '`[2, 2, 2]` కు `[0, 0, 0]` వస్తుంది.' }],
      commonMistakes: [{ en: 'Using `<=` instead of `<` when comparing `arr[j]` and `arr[i]`, which wrongly counts equal numbers.', te: '`<` బదులు `<=` వాడితే సమాన సంఖ్యలు కూడా లెక్కలోకి వస్తాయి.' }],
      observations: [{ en: 'Same divide-and-conquer inversion counting powers Reverse Pairs and Count of Range Sum.', te: 'ఇదే విధానం Reverse Pairs మరియు Count of Range Sum లో కూడా వాడతారు.' }],
      relatedPatterns: ['Reverse Pairs', 'Count of Range Sum', 'Merge Sort'],
      followUps: [{ en: 'Solve using a Fenwick Tree (BIT) from right to left after coordinate compression.', te: 'Coordinate compression తో Fenwick Tree వాడి కుడి నుండి ఎడమకు పరిష్కరించండి.' }],
    },
    relatedProblemIds: ['a2z-2-1', 'arr-hm-8', 'arr-hm-9'],
  },

  {
    id: 'arr-hm-8',
    order: 27,
    title: 'Count of Range Sum',
    topicId: 'sorting',
    subtopic: 'Prefix Sum + Merge Sort',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/count-of-range-sum/',
    tags: ['Merge Sort', 'Prefix Sum', 'Divide and Conquer'],
    prerequisites: ['sorting', 'arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums` and two integers `lower` and `upper`, return the number of range sums `S(i, j)` (`i <= j`) that lie in `[lower, upper]`.',
        te: '`nums` array మరియు `lower`, `upper` ఇచ్చినప్పుడు, మొత్తం `[lower, upper]` మధ్యలో ఉండే subarrays (`i <= j`) ఎన్ని ఉన్నాయో కనుగొనండి.',
      },
      given: { en: 'Integer array `nums` and bounds `lower <= upper`.', te: '`nums` మరియు `lower`, `upper`.' },
      find: { en: 'Number of subarrays with sum in `[lower, upper]`.', te: 'Sum `[lower, upper]` మధ్య ఉన్న subarrays సంఖ్య.' },
      inputFormat: 'nums = [-2,5,-1], lower = -2, upper = 2',
      outputFormat: '3',
      constraints: ['1 <= nums.length <= 10^5', '-2^31 <= nums[i] <= 2^31 - 1', '-10^5 <= lower <= upper <= 10^5'],
      examples: [
        {
          input: 'nums = [-2,5,-1], lower = -2, upper = 2',
          output: '3',
          explanation: { en: 'Subarrays [0,0] (-2), [2,2] (-1), and [0,2] (2) lie in [-2, 2].', te: '[-2], [-1], మరియు [-2,5,-1] (sum=2) అనే 3 subarrays.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Check all pairs `(i, j)` using 64-bit running sum and count when `lower <= sum <= upper`.',
          te: 'అన్ని `(i, j)` జతలను 64-bit sum తో తనిఖీ చేసి `[lower, upper]` లో ఉన్నవి లెక్కించండి.',
        },
        logic: {
          en: 'O(n^2) nested loops.',
          te: 'O(n^2) రెండు loops.',
        },
        algorithm: ['For i in 0..n-1: sum = 0; for j in i..n-1: sum += nums[j]; if lower <= sum <= upper count++'],
        cppCode: `int countRangeSumBrute(vector<int>& nums, int lower, int upper) {
    int n = nums.size(), cnt = 0;
    for (int i = 0; i < n; i++) {
        long long sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum >= lower && sum <= upper) cnt++;
        }
    }
    return cnt;
}`,
        codeByLang: {
          cpp: `int countRangeSumBrute(vector<int>& nums, int lower, int upper) {
    int n = nums.size(), cnt = 0;
    for (int i = 0; i < n; i++) {
        long long sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum >= lower && sum <= upper) cnt++;
        }
    }
    return cnt;
}`,
          java: `public int countRangeSumBrute(int[] nums, int lower, int upper) {
    int n = nums.length, cnt = 0;
    for (int i = 0; i < n; i++) {
        long sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum >= lower && sum <= upper) cnt++;
        }
    }
    return cnt;
}`,
          python: `def countRangeSumBrute(nums: list[int], lower: int, upper: int) -> int:
    n = len(nums)
    cnt = 0
    for i in range(n):
        s = 0
        for j in range(i, n):
            s += nums[j]
            if lower <= s <= upper:
                cnt += 1
    return cnt`,
          javascript: `function countRangeSumBrute(nums, lower, upper) {
  const n = nums.length;
  let cnt = 0;
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = i; j < n; j++) {
      sum += nums[j];
      if (sum >= lower && sum <= upper) cnt++;
    }
  }
  return cnt;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Transforming `nums` to prefix sums `P[0..n]` turns `lower <= P[j] - P[i] <= upper` into counting pairs across sorted halves in Merge Sort in O(n log n).',
        te: 'Prefix sums `P[0..n]` పై Merge Sort చేయడం వల్ల `lower <= P[j] - P[i] <= upper` జతలను O(n log n) లో లెక్కించవచ్చు.',
      },
      optimal: {
        intuition: {
          en: 'Build `P[0..n]` (`long long`). In `mergeSort(P, l, r)`, before merging the sorted halves `[l..mid]` and `[mid+1..r]`, use two monotonic pointers `k` and `t` on the right half for each `P[i]` in the left half: advance `k` until `P[k] - P[i] >= lower` and `t` until `P[t] - P[i] > upper`, adding `t - k`. Then merge.',
          te: '`P[0..n]` నిర్మించి, Merge Sort లో రెండు sorted భాగాలను merge చేసే ముందు, ఎడమ భాగంలోని ప్రతి `P[i]` కు కుడి భాగంలో `P[k] - P[i] >= lower` మరియు `P[t] - P[i] > upper` అయ్యే `k, t` లను కదిలించి `t - k` కలపండి.',
        },
        logic: {
          en: 'Since both halves are sorted, `k` and `t` only move forward monotonically, keeping the counting step O(r - l).',
          te: 'రెండు భాగాలు sort అయి ఉంటాయి కాబట్టి `k`, `t` pointers ఎప్పుడూ ముందుకు మాత్రమే కదులుతాయి.',
        },
        algorithm: [
          'Compute 64-bit prefix sums P[0..n]',
          'Divide P into [l..mid] and [mid+1..r] recursively',
          'For each i in l..mid: advance k while P[k] - P[i] < lower, advance t while P[t] - P[i] <= upper; count += (t - k)',
          'Standard merge of [l..mid] and [mid+1..r]',
        ],
        cppCode: `int mergeRange(vector<long long>& P, int l, int r, int lower, int upper) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    int cnt = mergeRange(P, l, mid, lower, upper)
            + mergeRange(P, mid + 1, r, lower, upper);
    int k = mid + 1, t = mid + 1;
    for (int i = l; i <= mid; i++) {
        while (k <= r && P[k] - P[i] < lower) k++;
        while (t <= r && P[t] - P[i] <= upper) t++;
        cnt += (t - k);
    }
    vector<long long> tmp;
    tmp.reserve(r - l + 1);
    int i = l, j = mid + 1;
    while (i <= mid && j <= r) tmp.push_back(P[i] <= P[j] ? P[i++] : P[j++]);
    while (i <= mid) tmp.push_back(P[i++]);
    while (j <= r) tmp.push_back(P[j++]);
    for (int p = 0; p < (int)tmp.size(); p++) P[l + p] = tmp[p];
    return cnt;
}
int countRangeSum(vector<int>& nums, int lower, int upper) {
    int n = nums.size();
    vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    return mergeRange(P, 0, n, lower, upper);
}`,
        codeByLang: {
          cpp: `int mergeRange(vector<long long>& P, int l, int r, int lower, int upper) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    int cnt = mergeRange(P, l, mid, lower, upper)
            + mergeRange(P, mid + 1, r, lower, upper);
    int k = mid + 1, t = mid + 1;
    for (int i = l; i <= mid; i++) {
        while (k <= r && P[k] - P[i] < lower) k++;
        while (t <= r && P[t] - P[i] <= upper) t++;
        cnt += (t - k);
    }
    vector<long long> tmp;
    tmp.reserve(r - l + 1);
    int i = l, j = mid + 1;
    while (i <= mid && j <= r) tmp.push_back(P[i] <= P[j] ? P[i++] : P[j++]);
    while (i <= mid) tmp.push_back(P[i++]);
    while (j <= r) tmp.push_back(P[j++]);
    for (int p = 0; p < (int)tmp.size(); p++) P[l + p] = tmp[p];
    return cnt;
}
int countRangeSum(vector<int>& nums, int lower, int upper) {
    int n = nums.size();
    vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    return mergeRange(P, 0, n, lower, upper);
}`,
          java: `public int countRangeSum(int[] nums, int lower, int upper) {
    int n = nums.length;
    long[] P = new long[n + 1];
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    return mergeRange(P, 0, n, lower, upper);
}
private int mergeRange(long[] P, int l, int r, int lower, int upper) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    int cnt = mergeRange(P, l, mid, lower, upper) + mergeRange(P, mid + 1, r, lower, upper);
    int k = mid + 1, t = mid + 1;
    for (int i = l; i <= mid; i++) {
        while (k <= r && P[k] - P[i] < lower) k++;
        while (t <= r && P[t] - P[i] <= upper) t++;
        cnt += (t - k);
    }
    long[] tmp = new long[r - l + 1];
    int i = l, j = mid + 1, p = 0;
    while (i <= mid && j <= r) tmp[p++] = P[i] <= P[j] ? P[i++] : P[j++];
    while (i <= mid) tmp[p++] = P[i++];
    while (j <= r) tmp[p++] = P[j++];
    System.arraycopy(tmp, 0, P, l, tmp.length);
    return cnt;
}`,
          python: `def countRangeSum(nums: list[int], lower: int, upper: int) -> int:
    n = len(nums)
    P = [0] * (n + 1)
    for i, x in enumerate(nums):
        P[i + 1] = P[i] + x

    def merge_range(l: int, r: int) -> int:
        if l >= r:
            return 0
        mid = (l + r) // 2
        cnt = merge_range(l, mid) + merge_range(mid + 1, r)
        k = t = mid + 1
        for i in range(l, mid + 1):
            while k <= r and P[k] - P[i] < lower:
                k += 1
            while t <= r and P[t] - P[i] <= upper:
                t += 1
            cnt += t - k
        P[l:r + 1] = sorted(P[l:r + 1])
        return cnt

    return merge_range(0, n)`,
          javascript: `function countRangeSum(nums, lower, upper) {
  const n = nums.length;
  const P = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
  function mergeRange(l, r) {
    if (l >= r) return 0;
    const mid = (l + r) >> 1;
    let cnt = mergeRange(l, mid) + mergeRange(mid + 1, r);
    let k = mid + 1, t = mid + 1;
    for (let i = l; i <= mid; i++) {
      while (k <= r && P[k] - P[i] < lower) k++;
      while (t <= r && P[t] - P[i] <= upper) t++;
      cnt += t - k;
    }
    const tmp = [];
    let i = l, j = mid + 1;
    while (i <= mid && j <= r) tmp.push(P[i] <= P[j] ? P[i++] : P[j++]);
    while (i <= mid) tmp.push(P[i++]);
    while (j <= r) tmp.push(P[j++]);
    for (let p = 0; p < tmp.length; p++) P[l + p] = tmp[p];
    return cnt;
  }
  return mergeRange(0, n);
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Every subarray `nums[a..b]` corresponds uniquely to a pair `(i=a, j=b+1)` with `i < j` in `P`. Merge Sort counts each such cross-half pair exactly once at its LCA recursion node.',
          te: 'ప్రతి subarray `(a..b)` అనేది `P` లో `i < j` జతకు సమానం; Merge Sort లో ప్రతి జత సరిగ్గా ఒకసారి లెక్కించబడుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'while (k <= r && P[k] - P[i] < lower) k++;', explanation: { en: 'Finds the first right-half prefix sum `P[k]` large enough for `P[k] - P[i] >= lower`.', te: '`P[k] - P[i] >= lower` అయ్యే మొదటి `k` ను కనుగొంటుంది.' } },
    ],
    dryRun: {
      input: 'nums = [-2, 5, -1], lower = -2, upper = 2',
      headers: ['Prefix P', 'Range [l..r]', 'Cross pairs in [-2, 2]', 'Total'],
      rows: [
        ['[0, -2, 3, 2]', '[0..1]', '(0, -2) -> sum -2', '1'],
        ['[0, -2, 3, 2]', '[2..3]', '(3, 2) -> sum -1', '1'],
        ['[0, -2, 3, 2]', '[0..3]', '(-2, 2)? no (4); (0, 2) -> sum 2', '3'],
      ],
      summary: { en: 'Returns 3.', te: '3 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n log n)',
      timeReason: { en: 'Counting pointers `k`, `t` and merging each take O(r - l) per recursion level.', te: 'ప్రతి recursion level లో `k`, `t` మరియు merge O(n) లో పూర్తవుతాయి.' },
      space: 'O(n)',
      spaceReason: { en: 'Prefix sum array `P` and temporary merge buffer take O(n).', te: 'Prefix array మరియు merge buffer కు O(n) స్థలం.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '32-bit integer overflow in `P[i]` when `nums[i]` are `2^31 - 1` -> use 64-bit `long long` / `long`.', te: 'పెద్ద సంఖ్యల వద్ద 32-bit overflow కాకుండా `long long` వాడాలి.' }],
      commonMistakes: [{ en: 'Running `mergeRange(P, 0, n - 1)` instead of `0..n` — missing `P[n]`.', te: '`P` పొడవు `n + 1` కాబట్టి `0..n` పై కాకుండా `0..n-1` పై నడపడం.' }],
      observations: [{ en: 'Counting step MUST happen before sorting/merging the two halves together.', te: 'రెండు భాగాలను కలిపే ముందే లెక్కింపు పూర్తి చేయాలి.' }],
      relatedPatterns: ['Subarray Sum Equals K', 'Reverse Pairs', 'Count of Smaller Numbers After Self'],
      followUps: [{ en: 'Solve using a Segment Tree or Fenwick Tree over compressed prefix sums.', te: 'Coordinate-compressed prefix sums పై Fenwick Tree తో పరిష్కరించండి.' }],
    },
    relatedProblemIds: ['arr-hm-4', 'arr-hm-7', 'arr-hm-9'],
  },

  {
    id: 'arr-hm-9',
    order: 28,
    title: 'Reverse Pairs',
    topicId: 'arrays',
    subtopic: 'Merge Sort / Divide & Conquer',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/reverse-pairs/',
    tags: ['Array', 'Merge Sort', 'Divide and Conquer'],
    prerequisites: ['arrays', 'sorting'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, return the number of important reverse pairs `(i, j)` such that `0 <= i < j < nums.length` and `nums[i] > 2 * nums[j]`.',
        te: '`nums` array లో `i < j` మరియు `nums[i] > 2 * nums[j]` అయ్యే important reverse pairs `(i, j)` ఎన్ని ఉన్నాయో కనుగొనండి.',
      },
      given: { en: 'Integer array `nums`.', te: 'Integer array `nums`.' },
      find: { en: 'Total count of pairs with `i < j` and `nums[i] > 2 * nums[j]`.', te: '`nums[i] > 2 * nums[j]` అయ్యే జతల సంఖ్య.' },
      inputFormat: 'nums = [1,3,2,3,1]',
      outputFormat: '2',
      constraints: ['1 <= nums.length <= 5 * 10^4', '-2^31 <= nums[i] <= 2^31 - 1'],
      examples: [
        {
          input: 'nums = [2,4,3,5,1]',
          output: '3',
          explanation: { en: 'Pairs: (4,1), (3,1), (5,1).', te: '(4,1), (3,1), (5,1) అనే 3 జతలు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Check every pair `(i, j)` with `i < j` using `long long` multiplication `(long long)nums[i] > 2LL * nums[j]`.',
          te: 'ప్రతి `(i, j)` జతకు `nums[i] > 2LL * nums[j]` తనిఖీ చేయండి.',
        },
        logic: {
          en: 'O(n^2) double loop.',
          te: 'O(n^2) రెండు loops.',
        },
        algorithm: ['For i in 0..n-1: for j in i+1..n-1: if nums[i] > 2LL * nums[j] count++'],
        cppCode: `int reversePairsBrute(vector<int>& nums) {
    int n = nums.size(), cnt = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if ((long long)nums[i] > 2LL * nums[j]) cnt++;
        }
    }
    return cnt;
}`,
        codeByLang: {
          cpp: `int reversePairsBrute(vector<int>& nums) {
    int n = nums.size(), cnt = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if ((long long)nums[i] > 2LL * nums[j]) cnt++;
        }
    }
    return cnt;
}`,
          java: `public int reversePairsBrute(int[] nums) {
    int n = nums.length, cnt = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if ((long) nums[i] > 2L * nums[j]) cnt++;
        }
    }
    return cnt;
}`,
          python: `def reversePairsBrute(nums: list[int]) -> int:
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n) if nums[i] > 2 * nums[j])`,
          javascript: `function reversePairsBrute(nums) {
  const n = nums.length;
  let cnt = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (nums[i] > 2 * nums[j]) cnt++;
    }
  }
  return cnt;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Modified Merge Sort counts cross-half reverse pairs in O(r - l) before merging, giving O(n log n) overall.',
        te: 'Merge Sort లో రెండు భాగాలను merge చేసే ముందే రెండు pointers తో O(n log n) లో లెక్కించవచ్చు.',
      },
      optimal: {
        intuition: {
          en: 'In `mergeSort(l, r)`, after sorting `[l..mid]` and `[mid+1..r]`, count pairs before merging: for each `i` in `l..mid`, advance `j` (starting at `mid+1`) while `nums[i] > 2LL * nums[j]`, and add `j - (mid + 1)`. Then perform standard merge.',
          te: 'ఎడమ భాగం `[l..mid]` మరియు కుడి భాగం `[mid+1..r]` sort అయిన తర్వాత, ప్రతి `i` కు `nums[i] > 2LL * nums[j]` అయ్యేంతవరకు `j` ని ముందుకు జరిపి `j - (mid + 1)` కలపండి. ఆపై merge చేయండి.',
        },
        logic: {
          en: 'Because `[l..mid]` and `[mid+1..r]` are both sorted, `j` never moves backward as `i` increases.',
          te: 'రెండు భాగాలు sorted గా ఉంటాయి కాబట్టి `j` వెనుకకు వెళ్లాల్సిన అవసరం లేదు.',
        },
        algorithm: [
          'Recursively count & sort [l..mid] and [mid+1..r]',
          'j = mid + 1; for i in l..mid: while j <= r && nums[i] > 2LL * nums[j]: j++; cnt += j - (mid + 1)',
          'Standard merge of [l..mid] and [mid+1..r]',
        ],
        cppCode: `int mergeReverse(vector<int>& nums, int l, int r) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    int cnt = mergeReverse(nums, l, mid) + mergeReverse(nums, mid + 1, r);
    int j = mid + 1;
    for (int i = l; i <= mid; i++) {
        while (j <= r && (long long)nums[i] > 2LL * nums[j]) j++;
        cnt += (j - (mid + 1));
    }
    vector<int> tmp;
    tmp.reserve(r - l + 1);
    int i = l; j = mid + 1;
    while (i <= mid && j <= r) tmp.push_back(nums[i] <= nums[j] ? nums[i++] : nums[j++]);
    while (i <= mid) tmp.push_back(nums[i++]);
    while (j <= r) tmp.push_back(nums[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) nums[l + k] = tmp[k];
    return cnt;
}
int reversePairs(vector<int>& nums) {
    return mergeReverse(nums, 0, (int)nums.size() - 1);
}`,
        codeByLang: {
          cpp: `int mergeReverse(vector<int>& nums, int l, int r) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    int cnt = mergeReverse(nums, l, mid) + mergeReverse(nums, mid + 1, r);
    int j = mid + 1;
    for (int i = l; i <= mid; i++) {
        while (j <= r && (long long)nums[i] > 2LL * nums[j]) j++;
        cnt += (j - (mid + 1));
    }
    vector<int> tmp;
    tmp.reserve(r - l + 1);
    int i = l; j = mid + 1;
    while (i <= mid && j <= r) tmp.push_back(nums[i] <= nums[j] ? nums[i++] : nums[j++]);
    while (i <= mid) tmp.push_back(nums[i++]);
    while (j <= r) tmp.push_back(nums[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) nums[l + k] = tmp[k];
    return cnt;
}
int reversePairs(vector<int>& nums) {
    return mergeReverse(nums, 0, (int)nums.size() - 1);
}`,
          java: `public int reversePairs(int[] nums) {
    return mergeReverse(nums, 0, nums.length - 1);
}
private int mergeReverse(int[] nums, int l, int r) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    int cnt = mergeReverse(nums, l, mid) + mergeReverse(nums, mid + 1, r);
    int j = mid + 1;
    for (int i = l; i <= mid; i++) {
        while (j <= r && (long) nums[i] > 2L * nums[j]) j++;
        cnt += (j - (mid + 1));
    }
    int[] tmp = new int[r - l + 1];
    int i = l, p = 0; j = mid + 1;
    while (i <= mid && j <= r) tmp[p++] = nums[i] <= nums[j] ? nums[i++] : nums[j++];
    while (i <= mid) tmp[p++] = nums[i++];
    while (j <= r) tmp[p++] = nums[j++];
    System.arraycopy(tmp, 0, nums, l, tmp.length);
    return cnt;
}`,
          python: `def reversePairs(nums: list[int]) -> int:
    def merge_reverse(l: int, r: int) -> int:
        if l >= r:
            return 0
        mid = (l + r) // 2
        cnt = merge_reverse(l, mid) + merge_reverse(mid + 1, r)
        j = mid + 1
        for i in range(l, mid + 1):
            while j <= r and nums[i] > 2 * nums[j]:
                j += 1
            cnt += j - (mid + 1)
        nums[l:r + 1] = sorted(nums[l:r + 1])
        return cnt

    return merge_reverse(0, len(nums) - 1)`,
          javascript: `function reversePairs(nums) {
  function mergeReverse(l, r) {
    if (l >= r) return 0;
    const mid = (l + r) >> 1;
    let cnt = mergeReverse(l, mid) + mergeReverse(mid + 1, r);
    let j = mid + 1;
    for (let i = l; i <= mid; i++) {
      while (j <= r && nums[i] > 2 * nums[j]) j++;
      cnt += j - (mid + 1);
    }
    const tmp = [];
    let i = l; j = mid + 1;
    while (i <= mid && j <= r) tmp.push(nums[i] <= nums[j] ? nums[i++] : nums[j++]);
    while (i <= mid) tmp.push(nums[i++]);
    while (j <= r) tmp.push(nums[j++]);
    for (let k = 0; k < tmp.length; k++) nums[l + k] = tmp[k];
    return cnt;
  }
  return mergeReverse(0, nums.length - 1);
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Separating the counting pass (`nums[i] > 2 * nums[j]`) from the merge pass (`nums[i] <= nums[j]`) avoids any conflict between the two different comparison predicates.',
          te: 'లెక్కింపు (`nums[i] > 2 * nums[j]`) మరియు merge (`nums[i] <= nums[j]`) వేర్వేరుగా చేయడం వల్ల రెండూ ఒకదానికొకటి అడ్డురావు.',
        },
      },
    },
    codeExplanation: [
      { line: 'while (j <= r && (long long)nums[i] > 2LL * nums[j]) j++;', explanation: { en: 'Cast to 64-bit `long long` because `2 * INT_MAX` overflows 32-bit `int`.', te: '`2 * INT_MAX` 32-bit `int` ను దాటుతుంది కనుక `long long` వాడాము.' } },
    ],
    dryRun: {
      input: '[2, 4, 3, 5, 1]',
      headers: ['Subproblem', 'Left', 'Right', 'Cross pairs'],
      rows: [
        ['[0..2]', '[2, 4]', '[3]', '0'],
        ['[3..4]', '[5]', '[1]', '1 (5,1)'],
        ['[0..4]', '[2, 3, 4]', '[1, 5]', '2 (3>2*1, 4>2*1) -> total 3'],
      ],
      summary: { en: 'Returns 3.', te: '3 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n log n)',
      timeReason: { en: 'Each level does O(n) counting + O(n) merging across O(log n) levels.', te: 'ప్రతి level లో O(n) లెక్కింపు మరియు O(n) merge జరుగుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Temporary merge buffer takes up to `n` space.', te: 'Merge buffer కు O(n) స్థలం.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Negative numbers `[-5, -5]` -> `-5 > 2 * (-5) = -10` IS true! Counting pass handles negatives naturally.', te: '`[-5, -5]` లో `-5 > -10` నిజం కనుక 1 pair వస్తుంది.' }],
      commonMistakes: [{ en: '32-bit integer overflow in `2 * nums[j]`.', te: '`2 * nums[j]` వద్ద 32-bit overflow.' }],
      observations: [{ en: 'Unlike simple inversion count, you cannot count inside the `<=` merge loop directly.', te: 'సాధారణ inversions లాగా merge loop లోనే లెక్కించలేము, అందుకే ముందుగా లెక్కిస్తాము.' }],
      relatedPatterns: ['Count of Smaller Numbers After Self', 'Count of Range Sum', 'Merge Sort'],
      followUps: [{ en: 'Count pairs with `nums[i] > k * nums[j]` for any `k >= 1`.', te: 'ఏ `k >= 1` కైనా `nums[i] > k * nums[j]` జతలను లెక్కించండి.' }],
    },
    relatedProblemIds: ['a2z-2-1', 'arr-hm-7', 'arr-hm-8'],
  },

  {
    id: 'arr-hm-10',
    order: 29,
    title: 'Max Chunks To Make Sorted II',
    topicId: 'arrays',
    subtopic: 'Prefix Max & Suffix Min',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/max-chunks-to-make-sorted-ii/',
    tags: ['Array', 'Prefix/Suffix', 'Monotonic Stack'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `arr` (duplicates allowed), split `arr` into the maximum number of chunks such that sorting each chunk individually and concatenating them yields the fully sorted array.',
        te: '`arr` array (duplicates ఉండవచ్చు) ను గరిష్టంగా ఎన్ని chunks గా విభజిస్తే, ప్రతి chunk ను విడిగా sort చేసి కలిపినప్పుడు మొత్తం array sorted గా వస్తుందో కనుగొనండి.',
      },
      given: { en: 'Integer array `arr`.', te: 'Integer array `arr`.' },
      find: { en: 'Maximum number of valid chunks.', te: 'గరిష్ట chunks సంఖ్య.' },
      inputFormat: 'arr = [2,1,3,4,4]',
      outputFormat: '4',
      constraints: ['1 <= arr.length <= 2000', '0 <= arr[i] <= 10^8'],
      examples: [
        {
          input: 'arr = [2,1,3,4,4]',
          output: '4',
          explanation: { en: 'Split into [2, 1], [3], [4], [4].', te: '[2, 1], [3], [4], [4] గా 4 chunks చేయవచ్చు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Sort a copy `sortedArr`. Scan `arr` left-to-right, maintaining a frequency diff or running sums of `arr` vs `sortedArr` — whenever `sum(arr[0..i]) == sum(sortedArr[0..i])` and multisets match (or using prefix/suffix), a chunk can end at `i`.',
          te: 'Sort చేసిన copy తో పోల్చి, `0..i` లోని అంశాలు సమానమైనప్పుడల్లా ఒక chunk ముగించవచ్చు.',
        },
        logic: {
          en: 'Sorting + prefix comparison takes O(n log n) time and O(n) space.',
          te: 'Sorting + prefix పోలికకు O(n log n) సమయం పడుతుంది.',
        },
        algorithm: ['Sort copy sortedArr', 'Track nonzero diff count in HashMap between arr[i] and sortedArr[i]', 'Whenever nonzero == 0, chunks++'],
        cppCode: `int maxChunksToSortedBetter(vector<int>& arr) {
    vector<int> s = arr;
    sort(s.begin(), s.end());
    unordered_map<int, int> diff;
    int nonzero = 0, chunks = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (++diff[arr[i]] == 1) nonzero++;
        else if (diff[arr[i]] == 0) nonzero--;
        if (--diff[s[i]] == -1) nonzero++;
        else if (diff[s[i]] == 0) nonzero--;
        if (nonzero == 0) chunks++;
    }
    return chunks;
}`,
        codeByLang: {
          cpp: `int maxChunksToSortedBetter(vector<int>& arr) {
    vector<int> s = arr;
    sort(s.begin(), s.end());
    unordered_map<int, int> diff;
    int nonzero = 0, chunks = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (++diff[arr[i]] == 1) nonzero++;
        else if (diff[arr[i]] == 0) nonzero--;
        if (--diff[s[i]] == -1) nonzero++;
        else if (diff[s[i]] == 0) nonzero--;
        if (nonzero == 0) chunks++;
    }
    return chunks;
}`,
          java: `public int maxChunksToSortedBetter(int[] arr) {
    int[] s = arr.clone();
    Arrays.sort(s);
    Map<Integer, Integer> diff = new HashMap<>();
    int nonzero = 0, chunks = 0;
    for (int i = 0; i < arr.length; i++) {
        int a = diff.getOrDefault(arr[i], 0) + 1;
        diff.put(arr[i], a);
        if (a == 1) nonzero++; else if (a == 0) nonzero--;
        int b = diff.getOrDefault(s[i], 0) - 1;
        diff.put(s[i], b);
        if (b == -1) nonzero++; else if (b == 0) nonzero--;
        if (nonzero == 0) chunks++;
    }
    return chunks;
}`,
          python: `from collections import defaultdict

def maxChunksToSortedBetter(arr: list[int]) -> int:
    s = sorted(arr)
    diff = defaultdict(int)
    nonzero = chunks = 0
    for a, b in zip(arr, s):
        diff[a] += 1
        if diff[a] == 1: nonzero += 1
        elif diff[a] == 0: nonzero -= 1
        diff[b] -= 1
        if diff[b] == -1: nonzero += 1
        elif diff[b] == 0: nonzero -= 1
        if nonzero == 0:
            chunks += 1
    return chunks`,
          javascript: `function maxChunksToSortedBetter(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const diff = new Map();
  let nonzero = 0, chunks = 0;
  for (let i = 0; i < arr.length; i++) {
    const a = (diff.get(arr[i]) || 0) + 1;
    diff.set(arr[i], a);
    if (a === 1) nonzero++; else if (a === 0) nonzero--;
    const b = (diff.get(s[i]) || 0) - 1;
    diff.set(s[i], b);
    if (b === -1) nonzero++; else if (b === 0) nonzero--;
    if (nonzero === 0) chunks++;
  }
  return chunks;
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Instead of sorting in O(n log n), precomputing `suffixMin[i]` and tracking `prefixMax` finds all valid cut points in O(n) time!',
        te: 'Sorting లేకుండా `suffixMin` మరియు `prefixMax` వాడితే O(n) సమయంలోనే అన్ని cut points కనుగొనవచ్చు!',
      },
      optimal: {
        intuition: {
          en: 'A cut between `i` and `i + 1` is valid if and only if every element in `arr[0..i]` is `<=` every element in `arr[i+1..n-1]`, i.e., `prefixMax[i] <= suffixMin[i + 1]`.',
          te: '`i` మరియు `i + 1` మధ్య cut చేయాలంటే, ఎడమవైపు గరిష్ట విలువ `prefixMax[i]` కుడివైపు కనిష్ట విలువ `suffixMin[i + 1]` కంటే చిన్నది లేదా సమానం (`<=`) ఉండాలి.',
        },
        logic: {
          en: 'Compute `suffixMin[0..n-1]` right-to-left, then scan left-to-right tracking `prefixMax` and counting `prefixMax <= suffixMin[i + 1]`, plus 1 for the final chunk.',
          te: '`suffixMin` ను కుడి నుండి ఎడమకు లెక్కించి, ఆపై ఎడమ నుండి కుడికి `prefixMax <= suffixMin[i+1]` ఉన్న చోట్ల `chunks++` చేయండి (చివరి chunk కోసం `+1`).',
        },
        algorithm: [
          'Build suffixMin[n] from right to left',
          'Track prefMax = arr[0], chunks = 1',
          'For i in 0..n-2: prefMax = max(prefMax, arr[i]); if prefMax <= suffixMin[i+1]: chunks++',
          'Return chunks',
        ],
        cppCode: `int maxChunksToSorted(vector<int>& arr) {
    int n = arr.size();
    vector<int> suffixMin(n);
    suffixMin[n - 1] = arr[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        suffixMin[i] = min(arr[i], suffixMin[i + 1]);
    }
    int prefMax = arr[0], chunks = 1;
    for (int i = 0; i < n - 1; i++) {
        prefMax = max(prefMax, arr[i]);
        if (prefMax <= suffixMin[i + 1]) chunks++;
    }
    return chunks;
}`,
        codeByLang: {
          cpp: `int maxChunksToSorted(vector<int>& arr) {
    int n = arr.size();
    vector<int> suffixMin(n);
    suffixMin[n - 1] = arr[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        suffixMin[i] = min(arr[i], suffixMin[i + 1]);
    }
    int prefMax = arr[0], chunks = 1;
    for (int i = 0; i < n - 1; i++) {
        prefMax = max(prefMax, arr[i]);
        if (prefMax <= suffixMin[i + 1]) chunks++;
    }
    return chunks;
}`,
          java: `public int maxChunksToSorted(int[] arr) {
    int n = arr.length;
    int[] suffixMin = new int[n];
    suffixMin[n - 1] = arr[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        suffixMin[i] = Math.min(arr[i], suffixMin[i + 1]);
    }
    int prefMax = arr[0], chunks = 1;
    for (int i = 0; i < n - 1; i++) {
        prefMax = Math.max(prefMax, arr[i]);
        if (prefMax <= suffixMin[i + 1]) chunks++;
    }
    return chunks;
}`,
          python: `def maxChunksToSorted(arr: list[int]) -> int:
    n = len(arr)
    suffix_min = [0] * n
    suffix_min[-1] = arr[-1]
    for i in range(n - 2, -1, -1):
        suffix_min[i] = min(arr[i], suffix_min[i + 1])
    pref_max = arr[0]
    chunks = 1
    for i in range(n - 1):
        pref_max = max(pref_max, arr[i])
        if pref_max <= suffix_min[i + 1]:
            chunks += 1
    return chunks`,
          javascript: `function maxChunksToSorted(arr) {
  const n = arr.length;
  const suffixMin = new Array(n);
  suffixMin[n - 1] = arr[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    suffixMin[i] = Math.min(arr[i], suffixMin[i + 1]);
  }
  let prefMax = arr[0], chunks = 1;
  for (let i = 0; i < n - 1; i++) {
    prefMax = Math.max(prefMax, arr[i]);
    if (prefMax <= suffixMin[i + 1]) chunks++;
  }
  return chunks;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Sorting each chunk preserves its multiset of values. Concatenated chunks are globally sorted iff `max(left) <= min(right)` at every chunk boundary, i.e., `prefixMax[i] <= suffixMin[i + 1]`.',
          te: 'ప్రతి boundary వద్ద ఎడమ గరిష్టం `<=` కుడి కనిష్టం ఉంటేనే అన్ని chunks ను sort చేసి కలిపినప్పుడు మొత్తం sorted అవుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'if (prefMax <= suffixMin[i + 1]) chunks++;', explanation: { en: 'Valid split point where no element on the left needs to move past `i`.', te: 'ఎడమవైపు ఉన్న ఏ అంశమూ `i` దాటి కుడివైపుకు వెళ్లాల్సిన అవసరం లేని split point.' } },
    ],
    dryRun: {
      input: '[2, 1, 3, 4, 4]',
      headers: ['i', 'arr[i]', 'prefMax', 'suffixMin[i+1]', 'split?'],
      rows: [
        ['0', '2', '2', '1', 'No (2 > 1)'],
        ['1', '1', '2', '3', 'Yes (2 <= 3) -> 2'],
        ['2', '3', '3', '4', 'Yes (3 <= 4) -> 3'],
        ['3', '4', '4', '4', 'Yes (4 <= 4) -> 4'],
      ],
      summary: { en: 'Returns 4.', te: '4 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Two linear passes (one for `suffixMin`, one for `prefMax`).', te: 'రెండు linear passes మాత్రమే.' },
      space: 'O(n)',
      spaceReason: { en: '`suffixMin` array of size `n`.', te: '`suffixMin` array కు O(n) స్థలం.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Strictly decreasing array `[5, 4, 3, 2, 1]` -> returns `1`.', te: 'తగ్గుతున్న array కు `1` chunk మాత్రమే.' }],
      commonMistakes: [{ en: 'Using `<` instead of `<=` on `prefMax <= suffixMin[i + 1]`, which fails on duplicates like `[4, 4]`.', te: '`<=` బదులు `<` వాడితే `[4, 4]` వద్ద తప్పు వస్తుంది.' }],
      observations: [{ en: 'Can also be solved with a monotonic increasing stack keeping chunk maximums.', te: 'Monotonic stack తో కూడా దీనిని చేయవచ్చు.' }],
      relatedPatterns: ['Product of Array Except Self', 'Trapping Rain Water'],
      followUps: [{ en: 'Solve Max Chunks To Make Sorted I (permutation of `0..n-1`) in O(1) space.', te: '`0..n-1` permutation అయితే O(1) space లో ఎలా చేస్తారు?' }],
    },
    relatedProblemIds: ['lc-1', 'int-1'],
  },

  {
    id: 'arr-hm-11',
    order: 30,
    title: 'Maximum Product Subarray',
    topicId: 'arrays',
    subtopic: 'Dynamic Programming / Prefix-Suffix Product',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
    tags: ['Array', 'Dynamic Programming'],
    prerequisites: ['arrays', 'dp'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, find a contiguous non-empty subarray within the array that has the largest product, and return the product.',
        te: '`nums` array ఇచ్చినప్పుడు, గరిష్ట గుణకారం (product) ఇచ్చే వరుస non-empty subarray యొక్క product ను కనుగొనండి.',
      },
      given: { en: 'Integer array `nums` (may contain positives, negatives, and zeros).', te: 'Positive, negative మరియు 0 లు ఉండగల integer array `nums`.' },
      find: { en: 'Maximum product of any contiguous subarray.', te: 'ఏదైనా వరుస subarray యొక్క గరిష్ట product.' },
      inputFormat: 'nums = [2,3,-2,4]',
      outputFormat: '6',
      constraints: ['1 <= nums.length <= 2 * 10^4', '-10 <= nums[i] <= 10', 'Answer fits in 32-bit signed integer'],
      examples: [
        {
          input: 'nums = [2,3,-2,4]',
          output: '6',
          explanation: { en: 'Subarray [2, 3] has product 6.', te: '[2, 3] subarray యొక్క product = 6.' },
        },
        {
          input: 'nums = [-2,0,-1]',
          output: '0',
          explanation: { en: 'Subarray [0] gives 0, while [-2] and [-1] are negative.', te: '[0] వల్ల 0 వస్తుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Try every subarray `[i..j]` by multiplying `prod *= nums[j]` and tracking the maximum product.',
          te: 'ప్రతి subarray `[i..j]` యొక్క product ను `prod *= nums[j]` తో లెక్కించి గరిష్ట విలువను కనుగొనండి.',
        },
        logic: {
          en: 'O(n^2) nested loops.',
          te: 'O(n^2) రెండు nested loops.',
        },
        algorithm: ['For i in 0..n-1: prod = 1; for j in i..n-1: prod *= nums[j]; ans = max(ans, prod)'],
        cppCode: `int maxProductBrute(vector<int>& nums) {
    int n = nums.size(), ans = nums[0];
    for (int i = 0; i < n; i++) {
        int prod = 1;
        for (int j = i; j < n; j++) {
            prod *= nums[j];
            ans = max(ans, prod);
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `int maxProductBrute(vector<int>& nums) {
    int n = nums.size(), ans = nums[0];
    for (int i = 0; i < n; i++) {
        int prod = 1;
        for (int j = i; j < n; j++) {
            prod *= nums[j];
            ans = max(ans, prod);
        }
    }
    return ans;
}`,
          java: `public int maxProductBrute(int[] nums) {
    int n = nums.length, ans = nums[0];
    for (int i = 0; i < n; i++) {
        int prod = 1;
        for (int j = i; j < n; j++) {
            prod *= nums[j];
            ans = Math.max(ans, prod);
        }
    }
    return ans;
}`,
          python: `def maxProductBrute(nums: list[int]) -> int:
    n = len(nums)
    ans = nums[0]
    for i in range(n):
        prod = 1
        for j in range(i, n):
            prod *= nums[j]
            ans = max(ans, prod)
    return ans`,
          javascript: `function maxProductBrute(nums) {
  const n = nums.length;
  let ans = nums[0];
  for (let i = 0; i < n; i++) {
    let prod = 1;
    for (let j = i; j < n; j++) {
      prod *= nums[j];
      ans = Math.max(ans, prod);
    }
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Tracking both `curMax` and `curMin` (because multiplying a negative by `curMin` can become the new `curMax`) solves this in O(n) time and O(1) space.',
        te: 'Negative సంఖ్యతో గుణించినప్పుడు కనిష్ట విలువ గరిష్ట విలువగా మారుతుంది కాబట్టి `curMax` మరియు `curMin` రెండింటినీ ఉంచితే O(n) లో పూర్తవుతుంది.',
      },
      optimal: {
        intuition: {
          en: 'At each element `x = nums[i]`, if `x < 0`, multiplying flips signs so `curMax` and `curMin` swap roles! Update `curMax = max(x, x * curMax)` and `curMin = min(x, x * curMin)` after swapping when `x < 0`.',
          te: 'ప్రతి `x = nums[i]` వద్ద `x < 0` అయితే `curMax` మరియు `curMin` లను swap చేసి, `curMax = max(x, x * curMax)` మరియు `curMin = min(x, x * curMin)` లెక్కించండి.',
        },
        logic: {
          en: 'Kadane-style DP with both max and min products ending at `i`.',
          te: 'Kadane తరహా DP లో `curMax` మరియు `curMin` రెండింటినీ ఉంచుతాము.',
        },
        algorithm: [
          'Initialize curMax = nums[0], curMin = nums[0], ans = nums[0]',
          'For i from 1 to n - 1: if nums[i] < 0 swap(curMax, curMin)',
          'curMax = max(nums[i], curMax * nums[i]); curMin = min(nums[i], curMin * nums[i])',
          'ans = max(ans, curMax)',
        ],
        cppCode: `int maxProduct(vector<int>& nums) {
    int curMax = nums[0], curMin = nums[0], ans = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] < 0) swap(curMax, curMin);
        curMax = max(nums[i], curMax * nums[i]);
        curMin = min(nums[i], curMin * nums[i]);
        ans = max(ans, curMax);
    }
    return ans;
}`,
        codeByLang: {
          cpp: `int maxProduct(vector<int>& nums) {
    int curMax = nums[0], curMin = nums[0], ans = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] < 0) swap(curMax, curMin);
        curMax = max(nums[i], curMax * nums[i]);
        curMin = min(nums[i], curMin * nums[i]);
        ans = max(ans, curMax);
    }
    return ans;
}`,
          java: `public int maxProduct(int[] nums) {
    int curMax = nums[0], curMin = nums[0], ans = nums[0];
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] < 0) {
            int tmp = curMax;
            curMax = curMin;
            curMin = tmp;
        }
        curMax = Math.max(nums[i], curMax * nums[i]);
        curMin = Math.min(nums[i], curMin * nums[i]);
        ans = Math.max(ans, curMax);
    }
    return ans;
}`,
          python: `def maxProduct(nums: list[int]) -> int:
    cur_max = cur_min = ans = nums[0]
    for x in nums[1:]:
        if x < 0:
            cur_max, cur_min = cur_min, cur_max
        cur_max = max(x, cur_max * x)
        cur_min = min(x, cur_min * x)
        ans = max(ans, cur_max)
    return ans`,
          javascript: `function maxProduct(nums) {
  let curMax = nums[0], curMin = nums[0], ans = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < 0) [curMax, curMin] = [curMin, curMax];
    curMax = Math.max(nums[i], curMax * nums[i]);
    curMin = Math.min(nums[i], curMin * nums[i]);
    ans = Math.max(ans, curMax);
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: {
          en: 'Any optimal subarray ending at `i` either starts fresh at `nums[i]` or extends an optimal max/min product subarray ending at `i - 1`.',
          te: '`i` వద్ద ముగిసే గరిష్ట product subarray `nums[i]` తో మొదలవ్వాలి లేదా `i - 1` వద్ద ఉన్న `curMax`/`curMin` ను విస్తరించాలి.',
        },
      },
    },
    codeExplanation: [
      { line: 'if (nums[i] < 0) swap(curMax, curMin);', explanation: { en: 'A negative multiplier turns the smallest (most negative) product into the largest product.', te: 'Negative సంఖ్యతో గుణిస్తే అతి చిన్న విలువ అతి పెద్ద విలువగా మారుతుంది.' } },
    ],
    dryRun: {
      input: '[2, 3, -2, 4]',
      headers: ['i', 'nums[i]', 'curMax', 'curMin', 'ans'],
      rows: [
        ['0', '2', '2', '2', '2'],
        ['1', '3', '6', '3', '6'],
        ['2', '-2', '-2 (after swap)', '-12', '6'],
        ['3', '4', '4', '-48', '6'],
      ],
      summary: { en: 'Returns 6.', te: '6 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single linear pass over `nums`.', te: '`nums` పై ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Only `curMax`, `curMin`, and `ans` are stored.', te: 'కేవలం 3 variables మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'Single negative element `[-5]` -> returns `-5`.', te: '`[-5]` కు `-5` వస్తుంది.' },
        { en: 'Zeros `[-2, 0, -1]` -> `max(0, ...)` resets cleanly at `0`.', te: '`0` వచ్చినప్పుడు product తిరిగి `0` నుండి ప్రారంభమవుతుంది.' },
      ],
      commonMistakes: [
        { en: 'Only tracking `curMax` like standard Kadane’s algorithm, which fails on `[-2, 3, -4]` (answer is `24`, not `3`).', te: '`curMin` ను వదిలేస్తే `[-2, 3, -4]` వద్ద `24` కు బదులు `3` వస్తుంది.' },
      ],
      observations: [
        { en: 'Alternative O(n) O(1) intuition: the answer is always a prefix product or suffix product (resetting to 1 on 0)!', te: 'Prefix మరియు Suffix products తీసుకుని `0` వద్ద 1 కి reset చేసినా ఇదే O(n) O(1) ఫలితం వస్తుంది.' },
      ],
      relatedPatterns: ['Maximum Subarray', 'Product of Array Except Self'],
      followUps: [
        { en: 'Return the actual start and end indices of the maximum product subarray.', te: 'గరిష్ట product ఇచ్చే subarray యొక్క start, end indices ను return చేయండి.' },
      ],
    },
    relatedProblemIds: ['a2z-3-3', 'lc-1'],
  },
];
