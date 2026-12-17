import type { Problem } from '../../types/dsa';

export const STRIVER_BATCH5_TEN: Problem[] = [
  {
    id: 'a2z-7-3',
    order: 3,
    title: 'Permutations',
    topicId: 'recursion',
    subtopic: 'Backtracking',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/permutations/',
    tags: ['Recursion', 'Backtracking'],
    prerequisites: ['recursion'],
    statement: {
      summary: {
        en: 'Given an array `nums` of distinct integers, return all possible permutations in any order.',
        te: 'వేర్వేరు పూర్ణాంకాలు గల array `nums` ఇచ్చినప్పుడు, సాధ్యమయ్యే అన్ని permutations ను return చేయండి.',
      },
      given: { en: 'Distinct integer array nums.', te: 'Array nums.' },
      find: { en: 'All n! permutations.', te: 'మొత్తం n! permutations.' },
      inputFormat: 'nums = [1, 2, 3]',
      outputFormat: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
      constraints: ['1 <= nums.length <= 6'],
      examples: [{ input: '[1, 2]', output: '[[1,2],[2,1]]', explanation: { en: '2! = 2 permutations.', te: '2! = 2 permutations.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use a `used[]` boolean array to pick unused elements into `ds`.', te: '`used[]` array సహాయంతో వాడని elements ను తీసుకోండి.' },
        logic: { en: 'Backtrack by unmarking `used[i] = false` and `ds.pop_back()`.', te: '`used[i] = false` మరియు `ds.pop_back()` తో backtrack చేయండి.' },
        algorithm: ['if ds.size()==n add ds', 'for i=0..n-1: if !used[i]: mark, push, recurse, unmark, pop'],
        cppCode: `void permBrute(vector<int>& nums, vector<bool>& used, vector<int>& ds, vector<vector<int>>& ans) {
    if (ds.size() == nums.size()) { ans.push_back(ds); return; }
    for (int i = 0; i < (int)nums.size(); i++) {
        if (used[i]) continue;
        used[i] = true; ds.push_back(nums[i]);
        permBrute(nums, used, ds, ans);
        ds.pop_back(); used[i] = false;
    }
}`,
        codeByLang: {
          cpp: `void permBrute(vector<int>& nums, vector<bool>& used, vector<int>& ds, vector<vector<int>>& ans) {
    if (ds.size() == nums.size()) { ans.push_back(ds); return; }
    for (int i = 0; i < (int)nums.size(); i++) {
        if (used[i]) continue;
        used[i] = true; ds.push_back(nums[i]);
        permBrute(nums, used, ds, ans);
        ds.pop_back(); used[i] = false;
    }
}`,
          java: `void permBrute(int[] nums, boolean[] used, List<Integer> ds, List<List<Integer>> ans) {
    if (ds.size() == nums.length) { ans.add(new ArrayList<>(ds)); return; }
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        used[i] = true; ds.add(nums[i]);
        permBrute(nums, used, ds, ans);
        ds.remove(ds.size() - 1); used[i] = false;
    }
}`,
          python: `def perm_brute(nums, used, ds, ans):
    if len(ds) == len(nums): ans.append(ds[:]); return
    for i in range(len(nums)):
        if used[i]: continue
        used[i] = True; ds.append(nums[i])
        perm_brute(nums, used, ds, ans)
        ds.pop(); used[i] = False`,
          javascript: `function permBrute(nums, used, ds, ans) {
  if (ds.length === nums.length) { ans.push([...ds]); return; }
  for (let i = 0; i < nums.length; i++) {
    if (used[i]) continue;
    used[i] = true; ds.push(nums[i]);
    permBrute(nums, used, ds, ans);
    ds.pop(); used[i] = false;
  }
}`,
        },
        timeComplexity: 'O(n · n!)',
        spaceComplexity: 'O(n) + O(n) used array',
      },
      betterNote: {
        en: 'In-place swapping eliminates the `used[]` array and extra `ds` vector.',
        te: 'In-place swap విధానం `used[]` మరియు `ds` లను తొలగిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'At position `idx`, swap `nums[idx]` with every `nums[i]` (`i >= idx`), recurse `idx + 1`, then swap back to restore.', te: '`idx` స్థానంలో `i >= idx` ఉన్న ప్రతి element తో swap చేసి `idx + 1` కు వెళ్ళి, తర్వాత తిరిగి swap చేయండి.' },
        logic: { en: 'In-place backtracking in O(n) stack space.', te: 'In-place backtracking.' },
        algorithm: ['if idx == n: ans.push_back(nums); return', 'for i=idx..n-1: swap(nums[idx], nums[i]); dfs(idx+1); swap back'],
        cppCode: `void dfsPerm(int idx, vector<int>& nums, vector<vector<int>>& ans) {
    if (idx == (int)nums.size()) { ans.push_back(nums); return; }
    for (int i = idx; i < (int)nums.size(); i++) {
        swap(nums[idx], nums[i]);
        dfsPerm(idx + 1, nums, ans);
        swap(nums[idx], nums[i]);
    }
}
vector<vector<int>> permute(vector<int>& nums) {
    vector<vector<int>> ans;
    dfsPerm(0, nums, ans);
    return ans;
}`,
        codeByLang: {
          cpp: `void dfsPerm(int idx, vector<int>& nums, vector<vector<int>>& ans) {
    if (idx == (int)nums.size()) { ans.push_back(nums); return; }
    for (int i = idx; i < (int)nums.size(); i++) {
        swap(nums[idx], nums[i]);
        dfsPerm(idx + 1, nums, ans);
        swap(nums[idx], nums[i]);
    }
}
vector<vector<int>> permute(vector<int>& nums) {
    vector<vector<int>> ans;
    dfsPerm(0, nums, ans);
    return ans;
}`,
          java: `public List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    dfs(0, nums, ans);
    return ans;
}
private void dfs(int idx, int[] nums, List<List<Integer>> ans) {
    if (idx == nums.length) {
        List<Integer> list = new ArrayList<>();
        for (int x : nums) list.add(x);
        ans.add(list); return;
    }
    for (int i = idx; i < nums.length; i++) {
        int t = nums[idx]; nums[idx] = nums[i]; nums[i] = t;
        dfs(idx + 1, nums, ans);
        t = nums[idx]; nums[idx] = nums[i]; nums[i] = t;
    }
}`,
          python: `def permute(nums: list[int]) -> list[list[int]]:
    ans = []
    def dfs(idx: int) -> None:
        if idx == len(nums):
            ans.append(nums[:]); return
        for i in range(idx, len(nums)):
            nums[idx], nums[i] = nums[i], nums[idx]
            dfs(idx + 1)
            nums[idx], nums[i] = nums[i], nums[idx]
    dfs(0)
    return ans`,
          javascript: `function permute(nums) {
  const ans = [];
  function dfs(idx) {
    if (idx === nums.length) { ans.push([...nums]); return; }
    for (let i = idx; i < nums.length; i++) {
      [nums[idx], nums[i]] = [nums[i], nums[idx]];
      dfs(idx + 1);
      [nums[idx], nums[i]] = [nums[i], nums[idx]];
    }
  }
  dfs(0);
  return ans;
}`,
        },
        timeComplexity: 'O(n · n!)',
        spaceComplexity: 'O(n) stack',
        correctnessProof: { en: 'Fixes each of the n remaining choices at `idx` and recursively permutes the remaining `n - idx - 1` elements.', te: 'ప్రతి `idx` వద్ద మిగిలిన అన్ని ఎంపికలను ప్రయత్నిస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'swap(nums[idx], nums[i]); dfsPerm(idx + 1, nums, ans); swap(nums[idx], nums[i]);', explanation: { en: 'Chooses `nums[i]` for slot `idx` and restores after returning.', te: '`idx` స్థానానికి `nums[i]` ను ఎంచుకుని తర్వాత తిరిగి మారుస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [1, 2]',
      headers: ['idx', 'i', 'nums', 'Output'],
      rows: [
        ['0', '0', '[1,2]', 'dfs(1) → [1,2]'],
        ['0', '1', '[2,1]', 'dfs(1) → [2,1]'],
      ],
      summary: { en: 'Produces [[1,2], [2,1]].', te: '[[1,2], [2,1]] వస్తాయి.' },
    },
    complexity: {
      time: 'O(n · n!)',
      timeReason: { en: 'n! permutations, each taking O(n) to copy.', te: 'n! permutations ను copy చేయడానికి O(n).' },
      space: 'O(n)',
      spaceReason: { en: 'Recursion depth n.', te: 'Recursion లోతు n.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element `[1]` → `[[1]]`.', te: 'ఒకే element కు `[[1]]`.' }],
      commonMistakes: [{ en: 'Forgetting to swap back after recursive call.', te: 'తిరిగి swap చేయడం మర్చిపోవడం.' }],
      observations: [{ en: 'For Permutations II (with duplicates), sort and skip duplicate values at the same recursion level.', te: 'Duplicates ఉంటే ఒకే స్థాయిలో పునరావృత విలువలను దాటవేయాలి.' }],
      relatedPatterns: ['Permutations II', 'Next Permutation'],
      followUps: [{ en: 'Find the k-th permutation in O(n²) without generating all n!.', te: 'అన్నింటినీ తయారుచేయకుండా k-వ permutation ఎలా కనుగొనాలి?' }],
    },
    relatedProblemIds: ['a2z-7-1', 'a2z-7-4'],
  },

  {
    id: 'a2z-7-4',
    order: 4,
    title: 'N-Queens',
    topicId: 'recursion',
    subtopic: 'Hard Backtracking',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/n-queens/',
    tags: ['Recursion', 'Backtracking', 'Matrix'],
    prerequisites: ['recursion'],
    statement: {
      summary: {
        en: 'Place `n` queens on an `n × n` chessboard such that no two queens attack each other (same row, column, or diagonal). Return all distinct board configurations.',
        te: '`n × n` చదరంగం బోర్డుపై ఏ రెండు రాణులు ఒకదానికొకటి అడ్డుపడకుండా `n` రాణులను ఉంచే అన్ని మార్గాలను కనుగొనండి.',
      },
      given: { en: 'Integer n (1 <= n <= 9).', te: 'పూర్ణాంకం n.' },
      find: { en: 'All valid n × n boards.', te: 'అన్ని సరైన బోర్డులు.' },
      inputFormat: 'n = 4',
      outputFormat: '2 valid boards',
      constraints: ['1 <= n <= 9'],
      examples: [{ input: 'n = 4', output: '2 solutions', explanation: { en: 'Columns [1,3,0,2] and [2,0,3,1].', te: 'రెండు మార్గాలు ఉన్నాయి.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check safety by scanning up, up-left, and up-right in O(n) per cell.', te: 'ప్రతి గడి వద్ద పైకి, ఎడమ-మూలకు, కుడి-మూలకు O(n) లో తనిఖీ చేయండి.' },
        logic: { en: 'Row-by-row placement with O(n) `isSafe()` check.', te: 'O(n) `isSafe()` తో row-by-row placement.' },
        algorithm: ['For col=0..n-1: if isSafe(row, col): place, recurse(row+1), remove'],
        cppCode: `// O(n) isSafe scan; optimal uses O(1) hash arrays for col & diagonals`,
        codeByLang: {
          cpp: `// O(n) isSafe scan; optimal uses O(1) hash arrays for col & diagonals`,
          java: `// O(n) isSafe scan; optimal uses O(1) boolean arrays for col & diagonals`,
          python: `# O(n) isSafe scan; optimal uses O(1) sets for col & diagonals`,
          javascript: `// O(n) isSafe scan; optimal uses O(1) arrays for col & diagonals`,
        },
        timeComplexity: 'O(n! · n)',
        spaceComplexity: 'O(n²)',
      },
      betterNote: {
        en: 'Tracking `cols`, `diag1 (r - c + n - 1)`, and `diag2 (r + c)` makes safety checks O(1).',
        te: '`cols`, `diag1`, `diag2` arrays వాడటం వల్ల safety check O(1) లో జరుగుతుంది.',
      },
      optimal: {
        intuition: { en: 'Place 1 queen per row. Check column `c`, main diagonal `r - c + n - 1`, and anti-diagonal `r + c` in O(1) using boolean arrays!', te: 'ప్రతి row లో ఒక రాణిని ఉంచి `cols[c]`, `d1[r - c + n - 1]`, `d2[r + c]` ద్వారా O(1) లో సురక్షితమో కాదో చూడండి!' },
        logic: { en: 'Mark boolean flags on placement, recurse `r + 1`, unmark on backtrack.', te: 'Flags mark చేసి `r + 1` కు వెళ్ళండి, తిరిగి వచ్చాక unmark చేయండి.' },
        algorithm: ['If r == n: save board', 'For c=0..n-1: if !col[c] && !d1[r-c+n-1] && !d2[r+c]: place, recurse, remove'],
        cppCode: `void solveNQ(int r, int n, vector<string>& board, vector<bool>& col, vector<bool>& d1, vector<bool>& d2, vector<vector<string>>& ans) {
    if (r == n) { ans.push_back(board); return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r - c + n - 1] || d2[r + c]) continue;
        board[r][c] = 'Q'; col[c] = d1[r - c + n - 1] = d2[r + c] = true;
        solveNQ(r + 1, n, board, col, d1, d2, ans);
        board[r][c] = '.'; col[c] = d1[r - c + n - 1] = d2[r + c] = false;
    }
}
vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> ans;
    vector<string> board(n, string(n, '.'));
    vector<bool> col(n, false), d1(2 * n, false), d2(2 * n, false);
    solveNQ(0, n, board, col, d1, d2, ans);
    return ans;
}`,
        codeByLang: {
          cpp: `void solveNQ(int r, int n, vector<string>& board, vector<bool>& col, vector<bool>& d1, vector<bool>& d2, vector<vector<string>>& ans) {
    if (r == n) { ans.push_back(board); return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r - c + n - 1] || d2[r + c]) continue;
        board[r][c] = 'Q'; col[c] = d1[r - c + n - 1] = d2[r + c] = true;
        solveNQ(r + 1, n, board, col, d1, d2, ans);
        board[r][c] = '.'; col[c] = d1[r - c + n - 1] = d2[r + c] = false;
    }
}
vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> ans;
    vector<string> board(n, string(n, '.'));
    vector<bool> col(n, false), d1(2 * n, false), d2(2 * n, false);
    solveNQ(0, n, board, col, d1, d2, ans);
    return ans;
}`,
          java: `public List<List<String>> solveNQueens(int n) {
    List<List<String>> ans = new ArrayList<>();
    char[][] b = new char[n][n];
    for (char[] row : b) Arrays.fill(row, '.');
    dfs(0, n, b, new boolean[n], new boolean[2*n], new boolean[2*n], ans);
    return ans;
}
private void dfs(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> ans) {
    if (r == n) {
        List<String> list = new ArrayList<>();
        for (char[] row : b) list.add(new String(row));
        ans.add(list); return;
    }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r - c + n - 1] || d2[r + c]) continue;
        b[r][c] = 'Q'; col[c] = d1[r - c + n - 1] = d2[r + c] = true;
        dfs(r + 1, n, b, col, d1, d2, ans);
        b[r][c] = '.'; col[c] = d1[r - c + n - 1] = d2[r + c] = false;
    }
}`,
          python: `def solveNQueens(n: int) -> list[list[str]]:
    ans, board = [], [['.'] * n for _ in range(n)]
    col, d1, d2 = set(), set(), set()
    def dfs(r: int) -> None:
        if r == n:
            ans.append([''.join(row) for row in board]); return
        for c in range(n):
            if c in col or (r - c) in d1 or (r + c) in d2: continue
            board[r][c] = 'Q'; col.add(c); d1.add(r - c); d2.add(r + c)
            dfs(r + 1)
            board[r][c] = '.'; col.remove(c); d1.remove(r - c); d2.remove(r + c)
    dfs(0)
    return ans`,
          javascript: `function solveNQueens(n) {
  const ans = [], board = Array.from({ length: n }, () => Array(n).fill('.'));
  const col = new Set(), d1 = new Set(), d2 = new Set();
  function dfs(r) {
    if (r === n) { ans.push(board.map((row) => row.join(''))); return; }
    for (let c = 0; c < n; c++) {
      if (col.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
      board[r][c] = 'Q'; col.add(c); d1.add(r - c); d2.add(r + c);
      dfs(r + 1);
      board[r][c] = '.'; col.delete(c); d1.delete(r - c); d2.delete(r + c);
    }
  }
  dfs(0);
  return ans;
}`,
        },
        timeComplexity: 'O(n!)',
        spaceComplexity: 'O(n²)',
        correctnessProof: { en: 'Every cell on a `\\` diagonal shares `r - c`, and every cell on a `/` diagonal shares `r + c`.', te: 'ప్రతి diagonal లో `r - c` లేదా `r + c` విలువలు స్థిరంగా ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (col[c] || d1[r - c + n - 1] || d2[r + c]) continue;', explanation: { en: 'Prunes attacked columns and diagonals in O(1).', te: 'Column మరియు diagonals ను O(1) లో తనిఖీ చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'n = 4',
      headers: ['Row', 'Placed Col', 'Next'],
      rows: [
        ['0', '1', 'row 1'],
        ['1', '3', 'row 2'],
        ['2', '0', 'row 3'],
        ['3', '2', 'Valid board!'],
      ],
      summary: { en: 'Finds 2 valid boards for n = 4.', te: 'n = 4 కు 2 మార్గాలు వస్తాయి.' },
    },
    complexity: {
      time: 'O(n!)',
      timeReason: { en: 'At most n choices in row 0, n-1 in row 1, etc., pruned heavily by diagonals.', te: 'Backtracking pruning తో O(n!).' },
      space: 'O(n²)',
      spaceReason: { en: 'n × n board + O(n) helper arrays.', te: 'n × n బోర్డు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'n = 2 and n = 3 have 0 solutions.', te: 'n = 2, 3 లకు సమాధానాలు లేవు.' }],
      commonMistakes: [{ en: 'Negative index `r - c` without `+ (n - 1)` offset.', te: '`r - c` negative అవుతుందని offset మర్చిపోవడం.' }],
      observations: [{ en: 'Can also use 3 bitmasks for ultra-fast O(1) checks.', te: '3 bitmasks తో ఇంకా వేగంగా చేయవచ్చు.' }],
      relatedPatterns: ['Sudoku Solver', 'Rat in a Maze'],
      followUps: [{ en: 'Return only the count of solutions (N-Queens II).', te: 'కేవలం సంఖ్య మాత్రమే return చేయండి (N-Queens II).' }],
    },
    relatedProblemIds: ['a2z-7-3'],
  },

  {
    id: 'a2z-8-3',
    order: 3,
    title: 'Power of Two',
    topicId: 'bit-manipulation',
    subtopic: 'Bit Manipulation Basics',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/power-of-two/',
    tags: ['Bit Manipulation', 'Math'],
    prerequisites: ['bit-manipulation'],
    statement: {
      summary: {
        en: 'Given an integer `n`, return `true` if it is a power of two (`2^x`), otherwise `false`, in O(1) time without loops.',
        te: 'పూర్ణాంకం `n` ఇచ్చినప్పుడు, అది `2` యొక్క ఘాతం (`2^x`) అవునో కాదో loop లేకుండా O(1) లో చెప్పండి.',
      },
      given: { en: 'Signed 32-bit integer n.', te: 'పూర్ణాంకం n.' },
      find: { en: 'true if n = 2^x, else false.', te: '2^x అయితే true, లేకపోతే false.' },
      inputFormat: 'n = 16',
      outputFormat: 'true',
      constraints: ['-2^31 <= n <= 2^31 - 1'],
      examples: [{ input: 'n = 18', output: 'false', explanation: { en: '18 = 10010₂ has two set bits.', te: '18 లో రెండు 1-bits ఉన్నాయి.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Repeatedly divide by 2 while even.', te: 'సరి సంఖ్య అయినంతవరకు 2 తో భాగించండి.' },
        logic: { en: 'Check if final result == 1.', te: 'చివరలో 1 మిగిలితే true.' },
        algorithm: ['if n <= 0 return false', 'while n % 2 == 0: n /= 2', 'return n == 1'],
        cppCode: `bool isPowerOfTwoBrute(int n) {
    if (n <= 0) return false;
    while (n % 2 == 0) n /= 2;
    return n == 1;
}`,
        codeByLang: {
          cpp: `bool isPowerOfTwoBrute(int n) {
    if (n <= 0) return false;
    while (n % 2 == 0) n /= 2;
    return n == 1;
}`,
          java: `boolean isPowerOfTwoBrute(int n) {
    if (n <= 0) return false;
    while (n % 2 == 0) n /= 2;
    return n == 1;
}`,
          python: `def is_power_of_two_brute(n: int) -> bool:
    if n <= 0: return False
    while n % 2 == 0: n //= 2
    return n == 1`,
          javascript: `function isPowerOfTwoBrute(n) {
  if (n <= 0) return false;
  while (n % 2 === 0) n /= 2;
  return n === 1;
}`,
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Bitwise `n > 0 && (n & (n - 1)) == 0` checks in O(1) time.',
        te: 'Bitwise `n > 0 && (n & (n - 1)) == 0` O(1) లో పనిచేస్తుంది.',
      },
      optimal: {
        intuition: { en: 'A power of 2 has exactly ONE `1` bit in binary. Clearing its lowest `1` bit with `n & (n - 1)` must yield `0`!', te: '`2` ఘాతాలకు binary లో ఒకే ఒక్క `1` bit ఉంటుంది. కాబట్టి `n & (n - 1) == 0` అవుతుంది!' },
        logic: { en: 'Check `n > 0 && (n & (n - 1)) == 0`.', te: '`n > 0 && (n & (n - 1)) == 0`.' },
        algorithm: ['return n > 0 && (n & (n - 1)) == 0'],
        cppCode: `bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}`,
        codeByLang: {
          cpp: `bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}`,
          java: `public boolean isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}`,
          python: `def isPowerOfTwo(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0`,
          javascript: `function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}`,
        },
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Positive integers with exactly one set bit are precisely powers of 2.', te: 'ఒకే ఒక్క `1` bit ఉన్న ధన సంఖ్యలు మాత్రమే `2` ఘాతాలు.' },
      },
    },
    codeExplanation: [
      { line: '(n & (n - 1)) == 0', explanation: { en: 'Parentheses are mandatory because `==` has higher precedence than `&`.', te: '`==` కు ఎక్కువ ప్రాధాన్యత ఉంటుంది కాబట్టి brackets తప్పనిసరి.' } },
    ],
    dryRun: {
      input: 'n = 16 (10000₂)',
      headers: ['n', 'n - 1', 'n & (n - 1)'],
      rows: [['10000', '01111', '00000 → true']],
      summary: { en: 'Returns true.', te: 'True return అవుతుంది.' },
    },
    complexity: {
      time: 'O(1)',
      timeReason: { en: 'Single CPU bitwise instruction.', te: 'ఒకే bitwise ఆపరేషన్.' },
      space: 'O(1)',
      spaceReason: { en: 'No extra memory.', te: 'అదనపు memory లేదు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'n <= 0 (0 and negatives must return false).', te: 'n <= 0 కు false.' }],
      commonMistakes: [{ en: 'Forgetting `n > 0` check (0 and `INT_MIN` traps).', te: '`n > 0` తనిఖీ మర్చిపోవడం.' }],
      observations: [{ en: 'No loops or recursion needed.', te: 'Loops అవసరం లేదు.' }],
      relatedPatterns: ['Number of 1 Bits', 'Power of Four'],
      followUps: [{ en: 'Check Power of Four: `n > 0 && (n & (n - 1)) == 0 && (n & 0x55555555) != 0`.', te: 'Power of Four ఎలా తనిఖీ చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-8-2'],
  },

  {
    id: 'a2z-9-3',
    order: 3,
    title: 'Min Stack',
    topicId: 'stack-queues',
    subtopic: 'Stack Design',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/min-stack/',
    tags: ['Stack', 'Design'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Design a stack supporting `push`, `pop`, `top`, and retrieving the minimum element `getMin` all in O(1) time.',
        te: '`push`, `pop`, `top` మరియు కనిష్ట విలువ `getMin` అన్నీ O(1) సమయంలో ఇచ్చే Min Stack ను నిర్మించండి.',
      },
      given: { en: 'Sequence of stack operations.', te: 'Stack operations.' },
      find: { en: 'O(1) results for top and getMin.', te: 'O(1) లో top మరియు getMin.' },
      inputFormat: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()',
      outputFormat: '-3, 0, -2',
      constraints: ['Methods pop, top, getMin always called on non-empty stacks'],
      examples: [{ input: 'push(-2), push(0), push(-3), getMin()', output: '-3', explanation: { en: 'Min so far is -3.', te: 'కనిష్ట విలువ -3.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Store `{val, currentMin}` pairs in the stack.', te: 'ప్రతి push లో `{val, currentMin}` జతను store చేయండి.' },
        logic: { en: 'O(1) time, O(2n) space.', te: 'O(1) time, O(2n) space.' },
        algorithm: ['push(x): st.push({x, st.empty() ? x : min(x, st.top().second)})'],
        cppCode: `class MinStackPair {
    stack<pair<int,int>> st;
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);
        st.push({val, mn});
    }
    void pop() { st.pop(); }
    int top() { return st.top().first; }
    int getMin() { return st.top().second; }
};`,
        codeByLang: {
          cpp: `class MinStackPair {
    stack<pair<int,int>> st;
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);
        st.push({val, mn});
    }
    void pop() { st.pop(); }
    int top() { return st.top().first; }
    int getMin() { return st.top().second; }
};`,
          java: `class MinStackPair {
    Deque<int[]> st = new ArrayDeque<>();
    public void push(int val) {
        int mn = st.isEmpty() ? val : Math.min(val, st.peek()[1]);
        st.push(new int[]{val, mn});
    }
    public void pop() { st.pop(); }
    public int top() { return st.peek()[0]; }
    public int getMin() { return st.peek()[1]; }
}`,
          python: `class MinStackPair:
    def __init__(self): self.st = []
    def push(self, val: int) -> None:
        mn = val if not self.st else min(val, self.st[-1][1])
        self.st.append((val, mn))
    def pop(self) -> None: self.st.pop()
    def top(self) -> int: return self.st[-1][0]
    def getMin(self) -> int: return self.st[-1][1]`,
          javascript: `class MinStackPair {
  constructor() { this.st = []; }
  push(val) {
    const mn = this.st.length === 0 ? val : Math.min(val, this.st[this.st.length - 1][1]);
    this.st.push([val, mn]);
  }
  pop() { this.st.pop(); }
  top() { return this.st[this.st.length - 1][0]; }
  getMin() { return this.st[this.st.length - 1][1]; }
}`,
        },
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(2n)',
      },
      betterNote: {
        en: 'Using a secondary `minSt` that only pushes when `val <= minSt.top()` saves space on average.',
        te: 'రెండవ `minSt` లో కేవలం `val <= minSt.top()` అయినప్పుడే push చేస్తే space తగ్గుతుంది.',
      },
      optimal: {
        intuition: { en: 'Use a separate `minSt` that only pushes `val` when `minSt.empty() || val <= minSt.top()`. On `pop()`, pop `minSt` only if `st.top() == minSt.top()`.', te: '`val <= minSt.top()` అయినప్పుడు మాత్రమే `minSt` లో వేసి, `pop` చేసేటప్పుడు సమానమైతేనే `minSt` నుండి తీసేయండి.' },
        logic: { en: 'Clean, overflow-free O(1) operations.', te: 'Overflow లేని O(1) పద్ధతి.' },
        algorithm: ['push: st.push(val); if minSt.empty() || val <= minSt.top(): minSt.push(val)', 'pop: if st.top() == minSt.top() minSt.pop(); st.pop()'],
        cppCode: `class MinStack {
    stack<int> st, minSt;
public:
    void push(int val) {
        st.push(val);
        if (minSt.empty() || val <= minSt.top()) minSt.push(val);
    }
    void pop() {
        if (st.top() == minSt.top()) minSt.pop();
        st.pop();
    }
    int top() { return st.top(); }
    int getMin() { return minSt.top(); }
};`,
        codeByLang: {
          cpp: `class MinStack {
    stack<int> st, minSt;
public:
    void push(int val) {
        st.push(val);
        if (minSt.empty() || val <= minSt.top()) minSt.push(val);
    }
    void pop() {
        if (st.top() == minSt.top()) minSt.pop();
        st.pop();
    }
    int top() { return st.top(); }
    int getMin() { return minSt.top(); }
};`,
          java: `class MinStack {
    Deque<Integer> st = new ArrayDeque<>(), minSt = new ArrayDeque<>();
    public void push(int val) {
        st.push(val);
        if (minSt.isEmpty() || val <= minSt.peek()) minSt.push(val);
    }
    public void pop() {
        if (st.peek().equals(minSt.peek())) minSt.pop();
        st.pop();
    }
    public int top() { return st.peek(); }
    public int getMin() { return minSt.peek(); }
}`,
          python: `class MinStack:
    def __init__(self):
        self.st, self.min_st = [], []
    def push(self, val: int) -> None:
        self.st.append(val)
        if not self.min_st or val <= self.min_st[-1]:
            self.min_st.append(val)
    def pop(self) -> None:
        if self.st.pop() == self.min_st[-1]:
            self.min_st.pop()
    def top(self) -> int: return self.st[-1]
    def getMin(self) -> int: return self.min_st[-1]`,
          javascript: `class MinStack {
  constructor() { this.st = []; this.minSt = []; }
  push(val) {
    this.st.push(val);
    if (this.minSt.length === 0 || val <= this.minSt[this.minSt.length - 1]) this.minSt.push(val);
  }
  pop() {
    if (this.st.pop() === this.minSt[this.minSt.length - 1]) this.minSt.pop();
  }
  top() { return this.st[this.st.length - 1]; }
  getMin() { return this.minSt[this.minSt.length - 1]; }
}`,
        },
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: '`minSt.top()` always holds the minimum of all elements currently in `st`.', te: '`minSt.top()` లో ఎల్లప్పుడూ ప్రస్తుత కనిష్ట విలువ ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (minSt.empty() || val <= minSt.top())', explanation: { en: 'Uses `<=` (not `<`) so duplicate minimums are tracked accurately.', te: 'Duplicate కనిష్ట విలువల కోసం `<=` వాడతాము.' } },
    ],
    dryRun: {
      input: 'push(-2), push(0), push(-3), pop()',
      headers: ['Op', 'st', 'minSt'],
      rows: [
        ['push(-2)', '[-2]', '[-2]'],
        ['push(0)', '[-2,0]', '[-2]'],
        ['push(-3)', '[-2,0,-3]', '[-2,-3]'],
        ['pop()', '[-2,0]', '[-2] → getMin=-2'],
      ],
      summary: { en: 'getMin() updates cleanly in O(1).', te: 'O(1) లో getMin() లభిస్తుంది.' },
    },
    complexity: {
      time: 'O(1) per operation',
      timeReason: { en: 'All 4 methods do constant-time stack operations.', te: 'అన్ని operations O(1).' },
      space: 'O(n)',
      spaceReason: { en: 'Worst-case decreasing sequence stores n items in `minSt`.', te: 'తగ్గుతున్న క్రమం అయితే O(n).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Duplicate minimum values pushed twice.', te: 'ఒకే కనిష్ట విలువ రెండుసార్లు రావడం.' }],
      commonMistakes: [{ en: 'Using `<` instead of `<=` when pushing to `minSt` (or `==` on Java `Integer` instead of `.equals()`).', te: 'Java లో `Integer` పోలికకు `.equals()` మర్చిపోవడం.' }],
      observations: [{ en: 'O(1) space encoding `2*val - min` exists using `long long`.', te: '`2*val - min` ద్వారా O(1) space లో కూడా చేయవచ్చు.' }],
      relatedPatterns: ['Max Stack', 'Sliding Window Maximum'],
      followUps: [{ en: 'Implement MinStack in O(1) extra space using `2*val - min`.', te: 'O(1) extra space లో MinStack రాయండి.' }],
    },
    relatedProblemIds: ['a2z-9-1', 'a2z-9-2'],
  },

  {
    id: 'a2z-9-4',
    order: 4,
    title: 'Largest Rectangle in Histogram',
    topicId: 'stack-queues',
    subtopic: 'Monotonic Stack',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
    tags: ['Stack', 'Monotonic Stack', 'Arrays'],
    prerequisites: ['stack-queues', 'arrays'],
    statement: {
      summary: {
        en: 'Given an array of integers `heights` representing histogram bar heights where each bar has width 1, return the area of the largest rectangle in the histogram.',
        te: 'Histogram లోని బార్‌ల ఎత్తులు `heights` ఇచ్చినప్పుడు, అందులో ఏర్పడే అతి పెద్ద దీర్ఘచతురస్రం (rectangle) వైశాల్యాన్ని O(n) లో కనుగొనండి.',
      },
      given: { en: 'Array heights.', te: 'Array heights.' },
      find: { en: 'Maximum rectangular area.', te: 'గరిష్ట వైశాల్యం.' },
      inputFormat: 'heights = [2,1,5,6,2,3]',
      outputFormat: '10',
      constraints: ['1 <= heights.length <= 10^5'],
      examples: [{ input: '[2,1,5,6,2,3]', output: '10', explanation: { en: 'Bars 5 and 6 form 5 × 2 = 10.', te: '5 మరియు 6 బార్లు కలిసి 5 × 2 = 10.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'For each bar `i`, expand left and right while `heights[j] >= heights[i]`.', te: 'ప్రతి బార్ నుండి ఎడమ, కుడి వైపులకు విస్తరించండి.' },
        logic: { en: 'O(n²) expansion.', te: 'O(n²) సమయం.' },
        algorithm: ['For i=0..n-1: find left & right boundaries; area = h[i] * (r - l - 1)'],
        cppCode: `int largestRectBrute(vector<int>& h) {
    int n = h.size(), best = 0;
    for (int i = 0; i < n; i++) {
        int l = i, r = i;
        while (l >= 0 && h[l] >= h[i]) l--;
        while (r < n && h[r] >= h[i]) r++;
        best = max(best, h[i] * (r - l - 1));
    }
    return best;
}`,
        codeByLang: {
          cpp: `int largestRectBrute(vector<int>& h) {
    int n = h.size(), best = 0;
    for (int i = 0; i < n; i++) {
        int l = i, r = i;
        while (l >= 0 && h[l] >= h[i]) l--;
        while (r < n && h[r] >= h[i]) r++;
        best = max(best, h[i] * (r - l - 1));
    }
    return best;
}`,
          java: `int largestRectBrute(int[] h) {
    int n = h.length, best = 0;
    for (int i = 0; i < n; i++) {
        int l = i, r = i;
        while (l >= 0 && h[l] >= h[i]) l--;
        while (r < n && h[r] >= h[i]) r++;
        best = Math.max(best, h[i] * (r - l - 1));
    }
    return best;
}`,
          python: `def largest_rect_brute(h: list[int]) -> int:
    n, best = len(h), 0
    for i in range(n):
        l = r = i
        while l >= 0 and h[l] >= h[i]: l -= 1
        while r < n and h[r] >= h[i]: r += 1
        best = max(best, h[i] * (r - l - 1))
    return best`,
          javascript: `function largestRectBrute(h) {
  let best = 0;
  for (let i = 0; i < h.length; i++) {
    let l = i, r = i;
    while (l >= 0 && h[l] >= h[i]) l--;
    while (r < h.length && h[r] >= h[i]) r++;
    best = Math.max(best, h[i] * (r - l - 1));
  }
  return best;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Single-pass Monotonic Increasing Stack computes both PSE and NSE on the fly in O(n).',
        te: 'ఒకే Monotonic Stack pass లో PSE మరియు NSE రెండూ O(n) లో వస్తాయి.',
      },
      optimal: {
        intuition: { en: 'Maintain an increasing stack of indices. When a shorter bar `h[i]` arrives (or sentinel `0` at `i == n`), pop taller bars: for each popped bar `height`, `i` is its Next Smaller Element and the new `st.top()` is its Previous Smaller Element!', te: 'పెరుగుతున్న క్రమంలో ఉండే stack వాడండి. తక్కువ ఎత్తు బార్ రాగానే పొడవైన బార్లను pop చేసి, వాటి వెడల్పు `i - st.top() - 1` తో వైశాల్యం లెక్కించండి!' },
        logic: { en: 'Iterate `i = 0..n` using `curH = (i == n ? 0 : heights[i])`.', te: '`i = 0..n` వరకు sentinel `0` తో చివరి బార్లను కూడా ఖాళీ చేయండి.' },
        algorithm: ['stack<int> st', 'For i=0..n: curH = (i==n ? 0 : h[i]); while !st.empty() && h[st.top()] >= curH: pop & compute area; st.push(i)'],
        cppCode: `int largestRectangleArea(vector<int>& heights) {
    stack<int> st;
    int n = heights.size(), best = 0;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : heights[i];
        while (!st.empty() && heights[st.top()] >= curH) {
            int h = heights[st.top()]; st.pop();
            int width = st.empty() ? i : (i - st.top() - 1);
            best = max(best, h * width);
        }
        st.push(i);
    }
    return best;
}`,
        codeByLang: {
          cpp: `int largestRectangleArea(vector<int>& heights) {
    stack<int> st;
    int n = heights.size(), best = 0;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : heights[i];
        while (!st.empty() && heights[st.top()] >= curH) {
            int h = heights[st.top()]; st.pop();
            int width = st.empty() ? i : (i - st.top() - 1);
            best = max(best, h * width);
        }
        st.push(i);
    }
    return best;
}`,
          java: `public int largestRectangleArea(int[] heights) {
    Deque<Integer> st = new ArrayDeque<>();
    int n = heights.length, best = 0;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : heights[i];
        while (!st.isEmpty() && heights[st.peek()] >= curH) {
            int h = heights[st.pop()];
            int width = st.isEmpty() ? i : (i - st.peek() - 1);
            best = Math.max(best, h * width);
        }
        st.push(i);
    }
    return best;
}`,
          python: `def largestRectangleArea(heights: list[int]) -> int:
    st, best, n = [], 0, len(heights)
    for i in range(n + 1):
        cur_h = 0 if i == n else heights[i]
        while st and heights[st[-1]] >= cur_h:
            h = heights[st.pop()]
            w = i if not st else i - st[-1] - 1
            best = max(best, h * w)
        st.append(i)
    return best`,
          javascript: `function largestRectangleArea(heights) {
  const st = [];
  let best = 0, n = heights.length;
  for (let i = 0; i <= n; i++) {
    const curH = i === n ? 0 : heights[i];
    while (st.length && heights[st[st.length - 1]] >= curH) {
      const h = heights[st.pop()];
      const w = st.length === 0 ? i : i - st[st.length - 1] - 1;
      best = Math.max(best, h * w);
    }
    st.push(i);
  }
  return best;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Every bar is pushed once and popped once; when popped, its left and right boundaries are exact.', te: 'ప్రతి బార్ ఒక్కసారి push, ఒక్కసారి pop అవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'int width = st.empty() ? i : (i - st.top() - 1);', explanation: { en: 'If stack is empty, no smaller bar exists to the left, so width spans `[0..i-1]` = `i`.', te: 'Stack ఖాళీగా ఉంటే ఎడమవైపు చిన్న బార్ లేదు కాబట్టి వెడల్పు `i`.' } },
    ],
    dryRun: {
      input: '[2, 1, 5, 6, 2, 3]',
      headers: ['i', 'curH', 'Popped h × w', 'best'],
      rows: [
        ['1', '1', '2 × 1 = 2', '2'],
        ['4', '2', '6 × 1 = 6, 5 × 2 = 10', '10'],
        ['6', '0', '3 × 1 = 3, 2 × 4 = 8, 1 × 6 = 6', '10'],
      ],
      summary: { en: 'Largest area = 10.', te: 'గరిష్ట వైశాల్యం = 10.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass with amortized O(1) stack ops.', te: 'ఒకే pass లో amortized O(1).' },
      space: 'O(n)',
      spaceReason: { en: 'Stack holds at most n indices.', te: 'Stack లో గరిష్టంగా n indices.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Strictly increasing heights (sentinel `0` at `i == n` flushes them all).', te: 'వరుసగా పెరిగే ఎత్తులకు `i == n` వద్ద sentinel `0` అవసరం.' }],
      commonMistakes: [{ en: 'Forgetting the `i == n` flush pass.', te: 'చివరలో `i == n` flush మర్చిపోవడం.' }],
      observations: [{ en: 'Directly powers Maximal Rectangle in a 2D Binary Matrix!', te: 'Maximal Rectangle in 2D Matrix కు ఇదే ఆధారం!' }],
      relatedPatterns: ['Maximal Rectangle', 'Trapping Rain Water'],
      followUps: [{ en: 'Solve Maximal Rectangle in a 2D matrix of 0s and 1s.', te: '2D matrix లో Maximal Rectangle చేయండి.' }],
    },
    relatedProblemIds: ['a2z-9-2', 'int-1'],
  },

  {
    id: 'a2z-10-3',
    order: 3,
    title: 'Fruit Into Baskets (Longest Subarray with <= 2 Distinct)',
    topicId: 'sliding-window',
    subtopic: 'Medium Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
    tags: ['Sliding Window', 'Hashing'],
    prerequisites: ['sliding-window'],
    statement: {
      summary: {
        en: 'Given an integer array `fruits` representing tree types, find the length of the longest contiguous subarray containing at most 2 distinct values.',
        te: '`fruits` array లో గరిష్టంగా 2 వేర్వేరు రకాల పండ్లు మాత్రమే ఉన్న అత్యంత పొడవైన వరుస subarray పొడవును కనుగొనండి.',
      },
      given: { en: 'Array fruits.', te: 'Array fruits.' },
      find: { en: 'Max length with <= 2 distinct elements.', te: 'గరిష్ట పొడవు.' },
      inputFormat: 'fruits = [1, 2, 1, 2, 3]',
      outputFormat: '4',
      constraints: ['1 <= fruits.length <= 10^5'],
      examples: [{ input: '[1,2,3,2,2]', output: '4', explanation: { en: '[2,3,2,2] has only types 2 and 3.', te: '[2,3,2,2] లో కేవలం 2 రకాలే ఉన్నాయి.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check every subarray with a set until size > 2.', te: 'ప్రతి subarray లో distinct elements <= 2 ఉన్నాయో చూడండి.' },
        logic: { en: 'O(n²) nested loop.', te: 'O(n²) సమయం.' },
        algorithm: ['For i=0..n-1: set s; for j=i..n-1: insert, if s.size()>2 break'],
        cppCode: `int totalFruitBrute(vector<int>& fruits) {
    int best = 0, n = fruits.size();
    for (int i = 0; i < n; i++) {
        unordered_set<int> s;
        for (int j = i; j < n; j++) {
            s.insert(fruits[j]);
            if (s.size() > 2) break;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
        codeByLang: {
          cpp: `int totalFruitBrute(vector<int>& fruits) {
    int best = 0, n = fruits.size();
    for (int i = 0; i < n; i++) {
        unordered_set<int> s;
        for (int j = i; j < n; j++) {
            s.insert(fruits[j]);
            if (s.size() > 2) break;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
          java: `int totalFruitBrute(int[] fruits) {
    int best = 0;
    for (int i = 0; i < fruits.length; i++) {
        Set<Integer> s = new HashSet<>();
        for (int j = i; j < fruits.length; j++) {
            s.add(fruits[j]);
            if (s.size() > 2) break;
            best = Math.max(best, j - i + 1);
        }
    }
    return best;
}`,
          python: `def total_fruit_brute(fruits: list[int]) -> int:
    best = 0
    for i in range(len(fruits)):
        s = set()
        for j in range(i, len(fruits)):
            s.add(fruits[j])
            if len(s) > 2: break
            best = max(best, j - i + 1)
    return best`,
          javascript: `function totalFruitBrute(fruits) {
  let best = 0;
  for (let i = 0; i < fruits.length; i++) {
    const s = new Set();
    for (let j = i; j < fruits.length; j++) {
      s.add(fruits[j]);
      if (s.size > 2) break;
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
        en: 'Sliding window + frequency map solves it in O(n) time and O(1) space (map size <= 3).',
        te: 'Sliding window + frequency map O(n) time మరియు O(1) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Maintain `unordered_map<int, int> cnt` for the window `[left..right]`. While `cnt.size() > 2`, decrement `cnt[fruits[left]]` and erase if 0.', te: '`cnt.size() > 2` అయినప్పుడల్లా `left` నుండి పండ్లను తగ్గిస్తూ window ను సర్దండి.' },
        logic: { en: 'Standard variable sliding window with at most 2 distinct keys.', te: 'గరిష్టంగా 2 keys తో sliding window.' },
        algorithm: ['left = 0, best = 0', 'For right=0..n-1: cnt[fruits[right]]++; while cnt.size()>2: shrink left; best = max(best, right-left+1)'],
        cppCode: `int totalFruit(vector<int>& fruits) {
    unordered_map<int, int> cnt;
    int left = 0, best = 0;
    for (int right = 0; right < (int)fruits.size(); right++) {
        cnt[fruits[right]]++;
        while (cnt.size() > 2) {
            if (--cnt[fruits[left]] == 0) cnt.erase(fruits[left]);
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}`,
        codeByLang: {
          cpp: `int totalFruit(vector<int>& fruits) {
    unordered_map<int, int> cnt;
    int left = 0, best = 0;
    for (int right = 0; right < (int)fruits.size(); right++) {
        cnt[fruits[right]]++;
        while (cnt.size() > 2) {
            if (--cnt[fruits[left]] == 0) cnt.erase(fruits[left]);
            left++;
        }
        best = max(best, right - left + 1);
    }
    return best;
}`,
          java: `public int totalFruit(int[] fruits) {
    Map<Integer, Integer> cnt = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < fruits.length; right++) {
        cnt.put(fruits[right], cnt.getOrDefault(fruits[right], 0) + 1);
        while (cnt.size() > 2) {
            int f = fruits[left++];
            if (cnt.put(f, cnt.get(f) - 1) == 1) cnt.remove(f);
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
          python: `def totalFruit(fruits: list[int]) -> int:
    from collections import defaultdict
    cnt = defaultdict(int)
    left = best = 0
    for right, f in enumerate(fruits):
        cnt[f] += 1
        while len(cnt) > 2:
            lf = fruits[left]
            cnt[lf] -= 1
            if cnt[lf] == 0: del cnt[lf]
            left += 1
        best = max(best, right - left + 1)
    return best`,
          javascript: `function totalFruit(fruits) {
  const cnt = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < fruits.length; right++) {
    cnt.set(fruits[right], (cnt.get(fruits[right]) || 0) + 1);
    while (cnt.size > 2) {
      const f = fruits[left++];
      if (cnt.get(f) === 1) cnt.delete(f);
      else cnt.set(f, cnt.get(f) - 1);
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Map never holds more than 3 keys at any instant, so space is O(1) and total pointer steps <= 2n.', te: 'Map లో ఎప్పుడూ 3 కంటే ఎక్కువ keys ఉండవు కాబట్టి space O(1).' },
      },
    },
    codeExplanation: [
      { line: 'if (--cnt[fruits[left]] == 0) cnt.erase(fruits[left]);', explanation: { en: 'Must erase keys with 0 count so `cnt.size()` accurately reflects distinct types.', te: '0 అయిన keys ను erase చేస్తేనే `cnt.size()` ఖచ్చితంగా ఉంటుంది.' } },
    ],
    dryRun: {
      input: '[1, 2, 3, 2, 2]',
      headers: ['right', 'left', 'cnt.size()', 'best'],
      rows: [
        ['0 (1)', '0', '1', '1'],
        ['1 (2)', '0', '2', '2'],
        ['2 (3)', '1', '2 ({2,3})', '2'],
        ['4 (2)', '1', '2 ({2,3})', '4'],
      ],
      summary: { en: 'Returns 4.', te: '4 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each element added/removed once.', te: 'ప్రతి element ఒక్కసారి మాత్రమే చేరి/తొలగిపోతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'At most 3 entries in `cnt`.', te: 'గరిష్టంగా 3 entries.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Only 1 distinct fruit type in entire array.', te: 'మొత్తం array లో ఒకే రకం పండు ఉన్నప్పుడు.' }],
      commonMistakes: [{ en: 'Forgetting `cnt.erase()` when count hits 0.', te: 'Count 0 అయినప్పుడు erase చేయడం మర్చిపోవడం.' }],
      observations: [{ en: 'Identical to "Longest Substring with At Most K Distinct Characters" for K=2.', te: 'K=2 తో At Most K Distinct Characters సమస్య లాంటిదే.' }],
      relatedPatterns: ['Max Consecutive Ones III', 'Subarrays with K Different Integers'],
      followUps: [{ en: 'Generalize to `K` baskets.', te: '`K` బుట్టలకు విస్తరించండి.' }],
    },
    relatedProblemIds: ['a2z-10-1', 'a2z-10-2'],
  },

  {
    id: 'a2z-11-3',
    order: 3,
    title: 'Merge K Sorted Lists',
    topicId: 'heaps',
    subtopic: 'Hard Problems',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    tags: ['Heaps', 'Linked List', 'Divide and Conquer'],
    prerequisites: ['heaps', 'linked-list'],
    statement: {
      summary: {
        en: 'Given an array of `k` sorted linked lists `lists`, merge all of them into one sorted linked list in O(N log k) time.',
        te: '`k` sorted linked lists ఇచ్చినప్పుడు, వాటన్నింటినీ O(N log k) సమయంలో ఒకే sorted linked list గా కలపండి.',
      },
      given: { en: 'Array of k sorted list heads.', te: 'k sorted list heads.' },
      find: { en: 'Head of merged sorted list.', te: 'కలిపిన sorted list head.' },
      inputFormat: 'lists = [[1,4,5],[1,3,4],[2,6]]',
      outputFormat: '[1,1,2,3,4,4,5,6]',
      constraints: ['0 <= k <= 10^4', 'Total nodes N <= 10^4'],
      examples: [{ input: '[[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]', explanation: { en: 'Min-Heap always extracts the smallest current head.', te: 'Min-Heap ఎప్పుడూ అతి చిన్న head ను ఇస్తుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Collect all N values, sort, and build a new list.', te: 'అన్ని విలువలను sort చేసి కొత్త list నిర్మించండి.' },
        logic: { en: 'O(N log N) time, O(N) space.', te: 'O(N log N) సమయం.' },
        algorithm: ['Collect N vals', 'Sort', 'Build list'],
        cppCode: `// O(N log N) + O(N) extra nodes; Min-Heap gives O(N log k) + O(k) space`,
        codeByLang: {
          cpp: `// O(N log N) + O(N) extra nodes; Min-Heap gives O(N log k) + O(k) space`,
          java: `// O(N log N) + O(N) extra nodes; Min-Heap gives O(N log k) + O(k) space`,
          python: `# O(N log N) + O(N) extra nodes; Min-Heap gives O(N log k) + O(k) space`,
          javascript: `// O(N log N) + O(N) extra nodes; Divide & Conquer gives O(N log k)`,
        },
        timeComplexity: 'O(N log N)',
        spaceComplexity: 'O(N)',
      },
      betterNote: {
        en: 'A Min-Heap of size k maintains the k frontier heads in O(N log k) time and O(k) space.',
        te: 'k size Min-Heap O(N log k) time మరియు O(k) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Push the head of each non-empty list into a Min-Heap. Repeatedly pop the smallest node, attach it to `tail`, and push `node->next` if non-null!', te: 'ప్రతి list యొక్క head ను Min-Heap లో వేసి, అతి చిన్న node ను బయటకు తీసి `tail` కు జత చేస్తూ దాని `next` ను heap లో వేయండి!' },
        logic: { en: 'Custom comparator orders `ListNode*` by `a->val > b->val`.', te: '`a->val > b->val` comparator తో Min-Heap వాడండి.' },
        algorithm: ['Push non-null list heads to Min-Heap', 'While !pq.empty(): pop min node, attach to tail, push node->next if exists'],
        cppCode: `struct CmpNode {
    bool operator()(ListNode* a, ListNode* b) const { return a->val > b->val; }
};
ListNode* mergeKLists(vector<ListNode*>& lists) {
    priority_queue<ListNode*, vector<ListNode*>, CmpNode> pq;
    for (auto* head : lists) if (head) pq.push(head);
    ListNode dummy(0), *tail = &dummy;
    while (!pq.empty()) {
        ListNode* node = pq.top(); pq.pop();
        tail->next = node;
        tail = tail->next;
        if (node->next) pq.push(node->next);
    }
    return dummy.next;
}`,
        codeByLang: {
          cpp: `struct CmpNode {
    bool operator()(ListNode* a, ListNode* b) const { return a->val > b->val; }
};
ListNode* mergeKLists(vector<ListNode*>& lists) {
    priority_queue<ListNode*, vector<ListNode*>, CmpNode> pq;
    for (auto* head : lists) if (head) pq.push(head);
    ListNode dummy(0), *tail = &dummy;
    while (!pq.empty()) {
        ListNode* node = pq.top(); pq.pop();
        tail->next = node;
        tail = tail->next;
        if (node->next) pq.push(node->next);
    }
    return dummy.next;
}`,
          java: `public ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
    for (ListNode h : lists) if (h != null) pq.offer(h);
    ListNode dummy = new ListNode(0), tail = dummy;
    while (!pq.isEmpty()) {
        ListNode node = pq.poll();
        tail.next = node; tail = tail.next;
        if (node.next != null) pq.offer(node.next);
    }
    return dummy.next;
}`,
          python: `import heapq
def mergeKLists(lists):
    pq = []
    for idx, h in enumerate(lists):
        if h: heapq.heappush(pq, (h.val, idx, h))
    dummy = tail = ListNode(0)
    while pq:
        _, idx, node = heapq.heappop(pq)
        tail.next = node; tail = tail.next
        if node.next: heapq.heappush(pq, (node.next.val, idx, node.next))
    return dummy.next`,
          javascript: `function mergeKLists(lists) {
  function merge2(a, b) {
    const d = new ListNode(0); let t = d;
    while (a && b) {
      if (a.val <= b.val) { t.next = a; a = a.next; }
      else { t.next = b; b = b.next; }
      t = t.next;
    }
    t.next = a || b;
    return d.next;
  }
  if (!lists.length) return null;
  let interval = 1;
  while (interval < lists.length) {
    for (let i = 0; i + interval < lists.length; i += interval * 2) {
      lists[i] = merge2(lists[i], lists[i + interval]);
    }
    interval *= 2;
  }
  return lists[0];
}`,
        },
        timeComplexity: 'O(N log k)',
        spaceComplexity: 'O(k) / O(1) D&C',
        correctnessProof: { en: 'Heap always holds the smallest unmerged node from each of the <= k active lists.', te: 'Heap లో ఎల్లప్పుడూ ప్రతి list యొక్క ప్రస్తుత కనిష్ట node ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (node->next) pq.push(node->next);', explanation: { en: 'Replenishes the heap with the next candidate from the same list.', te: 'తీసిన list నుండి తదుపరి node ను heap లో వేస్తుంది.' } },
    ],
    dryRun: {
      input: '[[1,4], [1,3], [2,6]]',
      headers: ['Popped', 'Heap (vals)', 'Merged'],
      rows: [
        ['1 (L0)', '[1, 2, 4]', '1'],
        ['1 (L1)', '[2, 3, 4]', '1->1'],
        ['2 (L2)', '[3, 4, 6]', '1->1->2'],
      ],
      summary: { en: 'Produces sorted merged list.', te: 'క్రమంలో కలిపిన list వస్తుంది.' },
    },
    complexity: {
      time: 'O(N log k)',
      timeReason: { en: 'N heap pops/pushes of size at most k.', te: 'k size heap పై N operations.' },
      space: 'O(k)',
      spaceReason: { en: 'Min-Heap stores at most k pointers.', te: 'Heap లో గరిష్టంగా k pointers.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty `lists` or lists containing `null` entries.', te: 'ఖాళీ `lists` లేదా `null` ఉన్నప్పుడు.' }],
      commonMistakes: [{ en: 'In Python `heapq`, comparing `ListNode` directly on tie values without a tiebreaker `idx`.', te: 'Python లో tiebreaker `idx` లేకపోతే `ListNode` పోలికలో error వస్తుంది.' }],
      observations: [{ en: 'Divide & Conquer pairwise merge achieves O(N log k) with O(1) space.', te: 'Divide & Conquer O(1) space ఇస్తుంది.' }],
      relatedPatterns: ['Merge Two Sorted Lists', 'Smallest Range Covering Elements from K Lists'],
      followUps: [{ en: 'Solve in O(1) auxiliary space using Divide & Conquer.', te: 'O(1) space లో Divide & Conquer తో చేయండి.' }],
    },
    relatedProblemIds: ['a2z-6-4', 'a2z-11-1'],
  },

  {
    id: 'a2z-12-3',
    order: 3,
    title: 'Assign Cookies',
    topicId: 'greedy',
    subtopic: 'Easy',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/assign-cookies/',
    tags: ['Greedy', 'Sorting', 'Two Pointers'],
    prerequisites: ['greedy', 'sorting'],
    statement: {
      summary: {
        en: 'Given children’s greed factors `g` and cookie sizes `s`, each child `i` is content if given a cookie `j` with `s[j] >= g[i]`. Maximize content children.',
        te: 'పిల్లల కోరికలు `g` మరియు బిస్కెట్ సైజులు `s` ఇచ్చినప్పుడు, `s[j] >= g[i]` ఉండేలా గరిష్టంగా ఎంతమంది పిల్లలను సంతోషపెట్టగలరో కనుగొనండి.',
      },
      given: { en: 'Arrays g and s.', te: 'Arrays g మరియు s.' },
      find: { en: 'Maximum number of content children.', te: 'సంతోషపడే పిల్లల గరిష్ట సంఖ్య.' },
      inputFormat: 'g = [1,2,3], s = [1,1]',
      outputFormat: '1',
      constraints: ['1 <= g.length <= 3 * 10^4'],
      examples: [{ input: 'g=[1,2], s=[1,2,3]', output: '2', explanation: { en: 'Both children get cookies.', te: 'ఇద్దరికీ బిస్కెట్లు అందుతాయి.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Sort `g` and `s`, then match smallest sufficient cookie.', te: 'రెండింటినీ sort చేసి చిన్న సరిపోయే బిస్కెట్ ఇవ్వండి.' },
        logic: { en: 'Greedy two-pointer matching.', te: 'Greedy two-pointer.' },
        algorithm: ['Sort g and s', 'Two pointers i=0, j=0'],
        cppCode: `int findContentChildren(vector<int>& g, vector<int>& s) {
    sort(g.begin(), g.end());
    sort(s.begin(), s.end());
    int i = 0, j = 0;
    while (i < (int)g.size() && j < (int)s.size()) {
        if (s[j] >= g[i]) i++;
        j++;
    }
    return i;
}`,
        codeByLang: {
          cpp: `int findContentChildren(vector<int>& g, vector<int>& s) {
    sort(g.begin(), g.end());
    sort(s.begin(), s.end());
    int i = 0, j = 0;
    while (i < (int)g.size() && j < (int)s.size()) {
        if (s[j] >= g[i]) i++;
        j++;
    }
    return i;
}`,
          java: `public int findContentChildren(int[] g, int[] s) {
    Arrays.sort(g); Arrays.sort(s);
    int i = 0, j = 0;
    while (i < g.length && j < s.length) {
        if (s[j] >= g[i]) i++;
        j++;
    }
    return i;
}`,
          python: `def findContentChildren(g: list[int], s: list[int]) -> int:
    g.sort(); s.sort()
    i = j = 0
    while i < len(g) and j < len(s):
        if s[j] >= g[i]:
            i += 1
        j += 1
    return i`,
          javascript: `function findContentChildren(g, s) {
  g.sort((a, b) => a - b); s.sort((a, b) => a - b);
  let i = 0, j = 0;
  while (i < g.length && j < s.length) {
    if (s[j] >= g[i]) i++;
    j++;
  }
  return i;
}`,
        },
        timeComplexity: 'O(n log n + m log m)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Sorting + Two Pointers is already optimal for arbitrary unsorted inputs.',
        te: 'Sorting + Two Pointers నేరుగా optimal.',
      },
      optimal: {
        intuition: { en: 'Give the least-greedy child the smallest cookie that satisfies them—saving larger cookies for greedier children!', te: 'తక్కువ కోరిక ఉన్న పిల్లవాడికి సరిపోయే అతి చిన్న బిస్కెట్ ఇవ్వడం వల్ల పెద్ద బిస్కెట్లు మిగతావారికి మిగులుతాయి!' },
        logic: { en: 'Sort `g` and `s`; advance cookie `j` always, advance child `i` when `s[j] >= g[i]`.', te: '`g`, `s` sort చేసి `s[j] >= g[i]` అయితే `i++`, ఎప్పుడూ `j++`.' },
        algorithm: ['sort(g), sort(s)', 'i=0, j=0; while i<g.size() && j<s.size(): if s[j]>=g[i] i++; j++', 'return i'],
        cppCode: `int findContentChildrenOptimal(vector<int>& g, vector<int>& s) {
    sort(g.begin(), g.end());
    sort(s.begin(), s.end());
    int i = 0, j = 0;
    while (i < (int)g.size() && j < (int)s.size()) {
        if (s[j] >= g[i]) i++;
        j++;
    }
    return i;
}`,
        codeByLang: {
          cpp: `int findContentChildrenOptimal(vector<int>& g, vector<int>& s) {
    sort(g.begin(), g.end());
    sort(s.begin(), s.end());
    int i = 0, j = 0;
    while (i < (int)g.size() && j < (int)s.size()) {
        if (s[j] >= g[i]) i++;
        j++;
    }
    return i;
}`,
          java: `public int findContentChildrenOptimal(int[] g, int[] s) {
    Arrays.sort(g); Arrays.sort(s);
    int i = 0, j = 0;
    while (i < g.length && j < s.length) {
        if (s[j] >= g[i]) i++;
        j++;
    }
    return i;
}`,
          python: `def findContentChildrenOptimal(g: list[int], s: list[int]) -> int:
    g.sort(); s.sort()
    i = j = 0
    while i < len(g) and j < len(s):
        if s[j] >= g[i]: i += 1
        j += 1
    return i`,
          javascript: `function findContentChildrenOptimal(g, s) {
  g.sort((a, b) => a - b); s.sort((a, b) => a - b);
  let i = 0, j = 0;
  while (i < g.length && j < s.length) {
    if (s[j] >= g[i]) i++;
    j++;
  }
  return i;
}`,
        },
        timeComplexity: 'O(n log n + m log m)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Exchange argument: satisfying the smallest greed with the smallest valid cookie never reduces future matches.', te: 'చిన్న బిస్కెట్‌ను చిన్న కోరికకు ఇవ్వడం వల్ల భవిష్యత్తులో ఏ అవకాశం కోల్పోము.' },
      },
    },
    codeExplanation: [
      { line: 'if (s[j] >= g[i]) i++; j++;', explanation: { en: 'Satisfies child `i` if cookie `j` is big enough; otherwise discards too-small cookie `j`.', te: '`s[j]` సరిపోతే `i++`, లేకపోతే చిన్న బిస్కెట్ `j` ను వదిలేస్తుంది.' } },
    ],
    dryRun: {
      input: 'g=[1,2,3], s=[1,1]',
      headers: ['i', 'j', 's[j] >= g[i]?', 'Action'],
      rows: [
        ['0', '0', '1 >= 1 (Yes)', 'i=1, j=1'],
        ['1', '1', '1 >= 2 (No)', 'j=2 (stop) → return 1'],
      ],
      summary: { en: 'Returns 1.', te: '1 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n log n + m log m)',
      timeReason: { en: 'Sorting both arrays.', te: 'రెండు arrays ను sort చేయడం.' },
      space: 'O(1)',
      spaceReason: { en: 'Two pointer indices.', te: 'రెండు pointers.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty `s` → 0.', te: 'బిస్కెట్లు లేకపోతే 0.' }],
      commonMistakes: [{ en: 'Trying largest cookie on smallest child.', te: 'పెద్ద బిస్కెట్ ను చిన్న కోరికకు ఇవ్వడం.' }],
      observations: [{ en: 'Greedy matching template.', te: 'Greedy matching template.' }],
      relatedPatterns: ['Boats to Save People', 'Two City Scheduling'],
      followUps: [{ en: 'What if two cookies can be combined? (Different problem!).', te: 'రెండు బిస్కెట్లను కలపగలిగితే ఎలా ఉంటుంది?' }],
    },
    relatedProblemIds: ['a2z-12-1', 'a2z-12-2'],
  },

  {
    id: 'a2z-12-4',
    order: 4,
    title: 'Jump Game II (Minimum Jumps)',
    topicId: 'greedy',
    subtopic: 'Medium/Hard',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/jump-game-ii/',
    tags: ['Greedy', 'BFS', 'Arrays'],
    prerequisites: ['greedy'],
    statement: {
      summary: {
        en: 'Given `nums` where `nums[i]` is max jump length from `i`, return the minimum number of jumps to reach `nums[n - 1]` (guaranteed reachable).',
        te: '`nums[i]` గరిష్ట జంప్ పొడవు అయితే, చివరి index కు చేరుకోవడానికి పట్టే కనీస జంప్‌ల సంఖ్యను O(n) లో కనుగొనండి.',
      },
      given: { en: 'Array nums.', te: 'Array nums.' },
      find: { en: 'Minimum jumps to reach index n - 1.', te: 'కనీస జంప్‌ల సంఖ్య.' },
      inputFormat: 'nums = [2,3,1,1,4]',
      outputFormat: '2',
      constraints: ['1 <= nums.length <= 10^4'],
      examples: [{ input: '[2,3,1,1,4]', output: '2', explanation: { en: '0 → 1 → 4 takes 2 jumps.', te: '0 → 1 → 4 మొత్తం 2 జంప్‌లు.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'DP `dp[i] = 1 + min(dp[j])` for reachable `j`.', te: 'DP తో ప్రతి index కు కనీస జంప్‌లు లెక్కించండి.' },
        logic: { en: 'O(n²) DP.', te: 'O(n²) సమయం.' },
        algorithm: ['dp[n-1]=0; fill right-to-left'],
        cppCode: `int jumpDP(vector<int>& nums) {
    int n = nums.size();
    vector<int> dp(n, 1e9); dp[n - 1] = 0;
    for (int i = n - 2; i >= 0; i--)
        for (int j = i + 1; j <= min(n - 1, i + nums[i]); j++)
            dp[i] = min(dp[i], 1 + dp[j]);
    return dp[0];
}`,
        codeByLang: {
          cpp: `int jumpDP(vector<int>& nums) {
    int n = nums.size();
    vector<int> dp(n, 1e9); dp[n - 1] = 0;
    for (int i = n - 2; i >= 0; i--)
        for (int j = i + 1; j <= min(n - 1, i + nums[i]); j++)
            dp[i] = min(dp[i], 1 + dp[j]);
    return dp[0];
}`,
          java: `int jumpDP(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n]; Arrays.fill(dp, 1_000_000); dp[n - 1] = 0;
    for (int i = n - 2; i >= 0; i--)
        for (int j = i + 1; j <= Math.min(n - 1, i + nums[i]); j++)
            dp[i] = Math.min(dp[i], 1 + dp[j]);
    return dp[0];
}`,
          python: `def jump_dp(nums: list[int]) -> int:
    n = len(nums); dp = [10**9]*n; dp[-1] = 0
    for i in range(n-2, -1, -1):
        for j in range(i+1, min(n, i+nums[i]+1)):
            dp[i] = min(dp[i], 1 + dp[j])
    return dp[0]`,
          javascript: `function jumpDP(nums) {
  const n = nums.length, dp = Array(n).fill(1e9); dp[n - 1] = 0;
  for (let i = n - 2; i >= 0; i--)
    for (let j = i + 1; j <= Math.min(n - 1, i + nums[i]); j++)
      dp[i] = Math.min(dp[i], 1 + dp[j]);
  return dp[0];
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Greedy BFS-by-levels tracks `[currEnd, farthest]` in O(n) time and O(1) space.',
        te: 'Greedy BFS-level పద్ధతి O(n) time మరియు O(1) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Think of each jump as a BFS level `[l..r]`. While scanning up to `currEnd`, compute `farthest = max(farthest, i + nums[i])`. When `i == currEnd`, take a jump (`jumps++`) and set `currEnd = farthest`!', te: 'ప్రతి జంప్‌ను ఒక BFS level లాగా భావించండి. `currEnd` చేరుకోగానే `jumps++` చేసి `currEnd = farthest` పెట్టండి!' },
        logic: { en: 'Loop `i = 0..n-2` (stop before last index).', te: '`i = 0..n-2` వరకు loop.' },
        algorithm: ['jumps = 0, currEnd = 0, farthest = 0', 'for i=0..n-2: farthest = max(farthest, i+nums[i]); if i==currEnd: jumps++; currEnd=farthest'],
        cppCode: `int jump(vector<int>& nums) {
    int jumps = 0, currEnd = 0, farthest = 0;
    for (int i = 0; i < (int)nums.size() - 1; i++) {
        farthest = max(farthest, i + nums[i]);
        if (i == currEnd) {
            jumps++;
            currEnd = farthest;
        }
    }
    return jumps;
}`,
        codeByLang: {
          cpp: `int jump(vector<int>& nums) {
    int jumps = 0, currEnd = 0, farthest = 0;
    for (int i = 0; i < (int)nums.size() - 1; i++) {
        farthest = max(farthest, i + nums[i]);
        if (i == currEnd) {
            jumps++;
            currEnd = farthest;
        }
    }
    return jumps;
}`,
          java: `public int jump(int[] nums) {
    int jumps = 0, currEnd = 0, farthest = 0;
    for (int i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        if (i == currEnd) { jumps++; currEnd = farthest; }
    }
    return jumps;
}`,
          python: `def jump(nums: list[int]) -> int:
    jumps = curr_end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == curr_end:
            jumps += 1
            curr_end = farthest
    return jumps`,
          javascript: `function jump(nums) {
  let jumps = 0, currEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currEnd) { jumps++; currEnd = farthest; }
  }
  return jumps;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Range `[prevEnd+1, currEnd]` is the exact set of indices reachable in `jumps` jumps.', te: 'ప్రతి `currEnd` సరిహద్దు `jumps` జంప్‌లలో చేరగల గరిష్ట పరిధిని చూపుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'for (int i = 0; i < (int)nums.size() - 1; i++)', explanation: { en: 'Stops at `n - 2` so reaching `n - 1` does not trigger an extra jump.', te: 'చివరి index కు చేరిన తర్వాత అదనపు జంప్ లెక్కించకుండా `n - 2` వద్దే ఆగుతుంది.' } },
    ],
    dryRun: {
      input: '[2, 3, 1, 1, 4]',
      headers: ['i', 'farthest', 'currEnd', 'jumps'],
      rows: [
        ['0', '2', '2', '1'],
        ['1', '4', '2', '1'],
        ['2', '4', '4', '2 → stop'],
      ],
      summary: { en: 'Minimum jumps = 2.', te: 'కనీస జంప్‌లు = 2.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single linear pass.', te: 'ఒకే linear pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Three scalar variables.', te: 'మూడు variables మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element `[0]` → 0 jumps.', te: 'ఒకే element కు 0 జంప్‌లు.' }],
      commonMistakes: [{ en: 'Looping up to `n - 1` instead of `n - 2`.', te: '`n - 1` వరకు loop తిప్పడం.' }],
      observations: [{ en: 'Implicit BFS on 1D intervals.', te: '1D intervals పై BFS లాంటిది.' }],
      relatedPatterns: ['Jump Game', 'Minimum Number of Taps to Open to Water a Garden'],
      followUps: [{ en: 'Return -1 if last index is unreachable.', te: 'చేరలేకపోతే -1 return చేయండి.' }],
    },
    relatedProblemIds: ['a2z-12-1'],
  },

  {
    id: 'a2z-13-4',
    order: 4,
    title: 'Symmetric Tree',
    topicId: 'binary-trees',
    subtopic: 'Medium Problems',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/symmetric-tree/',
    tags: ['Binary Trees', 'DFS', 'BFS'],
    prerequisites: ['binary-trees', 'recursion'],
    statement: {
      summary: {
        en: 'Given the `root` of a binary tree, check whether it is a mirror of itself (symmetric around its center).',
        te: 'Binary tree యొక్క `root` ఇచ్చినప్పుడు, అది తనకు తాను అద్దం ప్రతిబింబంలా (symmetric) ఉందో లేదో తనిఖీ చేయండి.',
      },
      given: { en: 'Root of binary tree.', te: 'Binary tree root.' },
      find: { en: 'true if symmetric, else false.', te: 'Symmetric అయితే true, లేకపోతే false.' },
      inputFormat: 'root = [1,2,2,3,4,4,3]',
      outputFormat: 'true',
      constraints: ['1 <= nodes <= 1000'],
      examples: [{ input: '[1,2,2,null,3,null,3]', output: 'false', explanation: { en: 'Not mirror images.', te: 'ప్రతిబింబంలా లేదు.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Level-order BFS checking if each level array is a palindrome (including nulls).', te: 'ప్రతి level palindrome గా ఉందో లేదో BFS తో చూడండి.' },
        logic: { en: 'Queue pushing pairs `(left, right)`.', te: 'Queue లో `(left, right)` జతలను వేసి పోల్చండి.' },
        algorithm: ['Push (root->left, root->right)', 'While !q.empty(): pop pair, compare, push mirror pairs'],
        cppCode: `bool isSymmetricBFS(TreeNode* root) {
    queue<pair<TreeNode*, TreeNode*>> q;
    q.push({root->left, root->right});
    while (!q.empty()) {
        auto [a, b] = q.front(); q.pop();
        if (!a && !b) continue;
        if (!a || !b || a->val != b->val) return false;
        q.push({a->left, b->right});
        q.push({a->right, b->left});
    }
    return true;
}`,
        codeByLang: {
          cpp: `bool isSymmetricBFS(TreeNode* root) {
    queue<pair<TreeNode*, TreeNode*>> q;
    q.push({root->left, root->right});
    while (!q.empty()) {
        auto [a, b] = q.front(); q.pop();
        if (!a && !b) continue;
        if (!a || !b || a->val != b->val) return false;
        q.push({a->left, b->right});
        q.push({a->right, b->left});
    }
    return true;
}`,
          java: `boolean isSymmetricBFS(TreeNode root) {
    Queue<TreeNode[]> q = new LinkedList<>();
    q.offer(new TreeNode[]{root.left, root.right});
    while (!q.isEmpty()) {
        TreeNode[] p = q.poll();
        if (p[0] == null && p[1] == null) continue;
        if (p[0] == null || p[1] == null || p[0].val != p[1].val) return false;
        q.offer(new TreeNode[]{p[0].left, p[1].right});
        q.offer(new TreeNode[]{p[0].right, p[1].left});
    }
    return true;
}`,
          python: `from collections import deque
def is_symmetric_bfs(root) -> bool:
    q = deque([(root.left, root.right)])
    while q:
        a, b = q.popleft()
        if not a and not b: continue
        if not a or not b or a.val != b.val: return False
        q.append((a.left, b.right)); q.append((a.right, b.left))
    return True`,
          javascript: `function isSymmetricBFS(root) {
  const q = [[root.left, root.right]];
  while (q.length) {
    const [a, b] = q.shift();
    if (!a && !b) continue;
    if (!a || !b || a.val !== b.val) return false;
    q.push([a.left, b.right], [a.right, b.left]);
  }
  return true;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(W)',
      },
      betterNote: {
        en: 'Recursive mirror DFS is concise and uses O(H) stack space.',
        te: 'Recursive mirror DFS చాలా స్పష్టంగా మరియు O(H) space లో పనిచేస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Two subtrees `a` and `b` are mirrors iff `a->val == b->val`, `a->left` mirrors `b->right`, and `a->right` mirrors `b->left`.', te: '`a->val == b->val`, `a->left` తో `b->right`, మరియు `a->right` తో `b->left` సమానమైతే అవి mirror trees!' },
        logic: { en: 'Helper `isMirror(a, b)`.', te: '`isMirror(a, b)` helper వాడండి.' },
        algorithm: ['if !a && !b return true', 'if !a || !b || a->val != b->val return false', 'return isMirror(a->left, b->right) && isMirror(a->right, b->left)'],
        cppCode: `bool isMirror(TreeNode* a, TreeNode* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return isMirror(a->left, b->right) && isMirror(a->right, b->left);
}
bool isSymmetric(TreeNode* root) {
    return !root || isMirror(root->left, root->right);
}`,
        codeByLang: {
          cpp: `bool isMirror(TreeNode* a, TreeNode* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return isMirror(a->left, b->right) && isMirror(a->right, b->left);
}
bool isSymmetric(TreeNode* root) {
    return !root || isMirror(root->left, root->right);
}`,
          java: `public boolean isSymmetric(TreeNode root) {
    return root == null || isMirror(root.left, root.right);
}
private boolean isMirror(TreeNode a, TreeNode b) {
    if (a == null && b == null) return true;
    if (a == null || b == null || a.val != b.val) return false;
    return isMirror(a.left, b.right) && isMirror(a.right, b.left);
}`,
          python: `def isSymmetric(root) -> bool:
    def is_mirror(a, b) -> bool:
        if not a and not b: return True
        if not a or not b or a.val != b.val: return False
        return is_mirror(a.left, b.right) and is_mirror(a.right, b.left)
    return not root or is_mirror(root.left, root.right)`,
          javascript: `function isSymmetric(root) {
  function isMirror(a, b) {
    if (!a && !b) return true;
    if (!a || !b || a.val !== b.val) return false;
    return isMirror(a.left, b.right) && isMirror(a.right, b.left);
  }
  return !root || isMirror(root.left, root.right);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(H)',
        correctnessProof: { en: 'Structural induction checks every mirrored node pair once.', te: 'ప్రతి mirror node జత ఒక్కసారి మాత్రమే తనిఖీ చేయబడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'return isMirror(a->left, b->right) && isMirror(a->right, b->left);', explanation: { en: 'Outer pair `(a->left, b->right)` and inner pair `(a->right, b->left)` must both mirror.', te: 'బయటి జత మరియు లోపలి జత రెండూ mirror కావాలి.' } },
    ],
    dryRun: {
      input: '[1,2,2,3,4,4,3]',
      headers: ['Call', 'Result'],
      rows: [
        ['isMirror(2, 2)', 'checks (3,3) and (4,4)'],
        ['isMirror(3, 3) & isMirror(4, 4)', 'true'],
      ],
      summary: { en: 'Returns true.', te: 'True return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Visits each node once.', te: 'ప్రతి node ఒక్కసారి సందర్శించబడుతుంది.' },
      space: 'O(H)',
      spaceReason: { en: 'Recursion stack height H.', te: 'Recursion stack ఎత్తు H.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single node `[1]` → true.', te: 'ఒకే node కు true.' }],
      commonMistakes: [{ en: 'Comparing `a->left` with `b->left` instead of `b->right`.', te: '`b->right` బదులు `b->left` తో పోల్చడం.' }],
      observations: [{ en: 'Same Tree checks `left==left && right==right`, whereas Symmetric checks `left==right && right==left`.', te: 'Same Tree మరియు Symmetric Tree మధ్య చిన్న తేడా మాత్రమే ఉంది.' }],
      relatedPatterns: ['Same Tree', 'Invert Binary Tree'],
      followUps: [{ en: 'Write the iterative BFS solution.', te: 'Iterative BFS విధానం రాయండి.' }],
    },
    relatedProblemIds: ['a2z-13-1', 'a2z-13-2'],
  },
];
