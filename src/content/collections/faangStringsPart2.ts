import type { Problem } from '../../types/dsa';
import { buildStringProblem } from './faangStrings';

export const FAANG_STRINGS_PART_2: Problem[] = [
  buildStringProblem({
    id: 'str-faang-11',
    order: 211,
    title: 'Encode and Decode Strings',
    subtopic: 'Chunked Framing',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/encode-and-decode-strings/',
    tags: ['String', 'Design'],
    companies: ['Google', 'Meta', 'Uber'],
    summary: 'Design an algorithm to encode a list of strings to a single string and decode it back, supporting ANY ASCII/Unicode character including delimiters.',
    given: 'List of strings `strs` containing arbitrary characters (even `#`, `/`, newlines).',
    find: '`encode(strs)` and `decode(s)` functions.',
    constraints: ['1 <= strs.length <= 200', '0 <= strs[i].length <= 200'],
    exampleIn: 'strs = ["lint","code","4#love","you"]',
    exampleOut: '["lint","code","4#love","you"]',
    exampleExp: 'Length-prefix framing `4#lint4#code6#4#love3#you` safely handles `#` inside words!',
    bruteIntuition: 'Joining with `,` or `#` fails if strings themselves contain `,` or `#`.',
    bruteTime: 'O(N)',
    bruteSpace: 'O(N)',
    bruteCpp: `// Naive join fails on delimiter collision`,
    optIntuition: 'Prefix each string with `<length>#` (Chunked Transfer Encoding). During decode, read digits until `#`, parse `len`, and slice exact `len` characters!',
    optLogic: 'Because we read exact `len` bytes after `#`, any `#` inside the payload is never misinterpreted.',
    optAlgo: ['Encode: append to_string(s.size()) + "#" + s', 'Decode: find "#" from i, parse len = stoi(s[i..hash-1]), extract s[hash+1 .. hash+len], jump i = hash + 1 + len'],
    optTime: 'O(total chars)',
    optSpace: 'O(total chars)',
    cpp: `string encode(const vector<string>& strs) {
    string out;
    for (const string& s : strs) out += to_string(s.size()) + "#" + s;
    return out;
}
vector<string> decode(const string& s) {
    vector<string> res;
    size_t i = 0;
    while (i < s.size()) {
        size_t j = s.find('#', i);
        int len = stoi(s.substr(i, j - i));
        res.push_back(s.substr(j + 1, len));
        i = j + 1 + len;
    }
    return res;
}`,
    java: `public String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) sb.append(s.length()).append('#').append(s);
    return sb.toString();
}
public List<String> decode(String s) {
    List<String> res = new ArrayList<>();
    int i = 0;
    while (i < s.length()) {
        int j = s.indexOf('#', i);
        int len = Integer.parseInt(s.substring(i, j));
        res.add(s.substring(j + 1, j + 1 + len));
        i = j + 1 + len;
    }
    return res;
}`,
    python: `def encode(strs: list[str]) -> str:
    return "".join(f"{len(s)}#{s}" for s in strs)

def decode(s: str) -> list[str]:
    res, i = [], 0
    while i < len(s):
        j = s.index('#', i)
        length = int(s[i:j])
        res.append(s[j + 1 : j + 1 + length])
        i = j + 1 + length
    return res`,
    javascript: `function encode(strs) {
  return strs.map((s) => s.length + '#' + s).join('');
}
function decode(s) {
  const res = [];
  let i = 0;
  while (i < s.length) {
    const j = s.indexOf('#', i);
    const len = Number(s.slice(i, j));
    res.push(s.slice(j + 1, j + 1 + len));
    i = j + 1 + len;
  }
  return res;
}`,
    dryHeaders: ['i', 'j (#)', 'len', 'decoded'],
    dryRows: [
      ['0', '1', '4', '"lint"'],
      ['6', '7', '4', '"code"'],
      ['12', '13', '6', '"4#love"'],
    ],
    drySummary: 'Length-prefix framing is stateless and handles any character set.',
    edgeCases: ['Empty string `""` → `"0#"`', 'Strings containing `"4#"`'],
    mistakes: ['Scanning payload characters for `#` instead of jumping by `len`.'],
    followUps: ['How does HTTP/1.1 Chunked Transfer Encoding use this exact idea?'],
    patterns: ['Length-Prefix Framing'],
  }),

  buildStringProblem({
    id: 'str-faang-12',
    order: 212,
    title: 'Word Break',
    subtopic: 'DP + String Hashing',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/word-break/',
    tags: ['String', 'DP', 'Hash Set', 'Trie'],
    companies: ['Meta', 'Amazon', 'Google', 'Apple'],
    summary: 'Given a string s and a dictionary `wordDict`, return true if s can be segmented into a space-separated sequence of one or more dictionary words.',
    given: 'String s and list of dictionary words.',
    find: 'Boolean indicating if s can be partitioned into valid dictionary words.',
    constraints: ['1 <= s.length <= 300', '1 <= wordDict.length <= 1000'],
    exampleIn: 's = "leetcode", wordDict = ["leet","code"]',
    exampleOut: 'true',
    exampleExp: '"leet" + "code" are both in wordDict.',
    bruteIntuition: 'Try every prefix split recursively in O(2^n).',
    bruteTime: 'O(2^n)',
    bruteSpace: 'O(n)',
    bruteCpp: `// Recursive split without memoization`,
    optIntuition: '`dp[i]` = true if `s[0..i-1]` can be segmented. `dp[i]` is true if there exists `j < i` such that `dp[j]` is true AND `s[j..i-1]` is in `wordSet`.',
    optLogic: 'Iterate `i = 1..n` and `j = i-1..max(0, i-maxWordLen)` checking `dp[j] && dict.count(s.substr(j, i-j))`.',
    optAlgo: ['Put wordDict into HashSet', 'dp[0] = true', 'For i = 1..n: check valid j < i where dp[j] && dict.has(s[j..i])', 'Return dp[n]'],
    optTime: 'O(n² · L) or O(n · maxLen²)',
    optSpace: 'O(n + total dict)',
    cpp: `bool wordBreak(const string& s, const vector<string>& wordDict) {
    unordered_set<string> dict(wordDict.begin(), wordDict.end());
    int n = (int)s.size();
    vector<bool> dp(n + 1, false);
    dp[0] = true;
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && dict.count(s.substr(j, i - j))) {
                dp[i] = true;
                break;
            }
        }
    }
    return dp[n];
}`,
    java: `public boolean wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    int n = s.length();
    boolean[] dp = new boolean[n + 1];
    dp[0] = true;
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && dict.contains(s.substring(j, i))) { dp[i] = true; break; }
        }
    }
    return dp[n];
}`,
    python: `def word_break(s: str, word_dict: list[str]) -> bool:
    words = set(word_dict)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True; break
    return dp[n]`,
    javascript: `function wordBreak(s, wordDict) {
  const dict = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && dict.has(s.slice(j, i))) { dp[i] = true; break; }
    }
  }
  return dp[s.length];
}`,
    dryHeaders: ['i', 'split j', 'word', 'dp[i]'],
    dryRows: [
      ['4', '0', '"leet"', 'true'],
      ['8', '4', '"code"', 'true'],
    ],
    drySummary: '1D DP caches prefix reachability in polynomial time.',
    edgeCases: ['Reusing the same dictionary word multiple times'],
    mistakes: ['Greedy matching earliest word fails on `"aaaaaaa"` with `["aaaa", "aaa"]`.'],
    followUps: ['Word Break II: return ALL valid sentences using memoized DFS / Backtracking.'],
    patterns: ['1D DP', 'Trie / HashSet'],
  }),

  buildStringProblem({
    id: 'str-faang-13',
    order: 213,
    title: 'Word Ladder (Shortest Transformation Sequence)',
    subtopic: 'BFS on Strings',
    difficulty: 'Hard',
    sourceUrl: 'https://leetcode.com/problems/word-ladder/',
    tags: ['String', 'BFS', 'Hash Set'],
    companies: ['Amazon', 'Meta', 'Google', 'LinkedIn'],
    summary: 'Given `beginWord`, `endWord`, and `wordList`, find the shortest transformation sequence length changing 1 letter at a time so each intermediate word is in `wordList`.',
    given: 'Start word, end word, and dictionary of length-L words.',
    find: 'Minimum number of words in transformation sequence (0 if impossible).',
    constraints: ['1 <= beginWord.length <= 10', '1 <= wordList.length <= 5000'],
    exampleIn: 'begin="hit", end="cog", list=["hot","dot","dog","lot","log","cog"]',
    exampleOut: '5',
    exampleExp: '"hit" → "hot" → "dot" → "dog" → "cog" (5 words).',
    bruteIntuition: 'DFS explores all paths without guaranteeing shortest path.',
    bruteTime: 'Exponential',
    bruteSpace: 'O(N)',
    bruteCpp: `// DFS backtracking over all word transformations`,
    optIntuition: 'Shortest path in an unweighted implicit graph → BFS! For each popped word of length L, mutate each position `0..L-1` through `a..z` (26·L neighbors) and erase visited words from the HashSet.',
    optLogic: 'Erasing from `dict` on push marks words visited in O(1) and prevents revisiting.',
    optAlgo: ['Put wordList in HashSet; if endWord not in set return 0', 'BFS queue starting with (beginWord, steps=1)', 'Try 26 letters at each index; if in set, push and erase from set'],
    optTime: 'O(N · L²)',
    optSpace: 'O(N · L)',
    cpp: `int ladderLength(const string& beginWord, const string& endWord, const vector<string>& wordList) {
    unordered_set<string> dict(wordList.begin(), wordList.end());
    if (!dict.count(endWord)) return 0;
    queue<pair<string, int>> q;
    q.push({beginWord, 1});
    while (!q.empty()) {
        auto [word, steps] = q.front(); q.pop();
        if (word == endWord) return steps;
        for (int i = 0; i < (int)word.size(); i++) {
            char orig = word[i];
            for (char c = 'a'; c <= 'z'; c++) {
                word[i] = c;
                if (dict.count(word)) {
                    dict.erase(word);
                    q.push({word, steps + 1});
                }
            }
            word[i] = orig;
        }
    }
    return 0;
}`,
    java: `public int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> dict = new HashSet<>(wordList);
    if (!dict.contains(endWord)) return 0;
    Queue<String> q = new ArrayDeque<>();
    q.offer(beginWord);
    int steps = 1;
    while (!q.isEmpty()) {
        for (int sz = q.size(); sz > 0; sz--) {
            String cur = q.poll();
            if (cur.equals(endWord)) return steps;
            char[] arr = cur.toCharArray();
            for (int i = 0; i < arr.length; i++) {
                char orig = arr[i];
                for (char c = 'a'; c <= 'z'; c++) {
                    arr[i] = c;
                    String nxt = new String(arr);
                    if (dict.remove(nxt)) q.offer(nxt);
                }
                arr[i] = orig;
            }
        }
        steps++;
    }
    return 0;
}`,
    python: `from collections import deque
def ladder_length(begin_word: str, end_word: str, word_list: list[str]) -> int:
    words = set(word_list)
    if end_word not in words: return 0
    q = deque([(begin_word, 1)])
    while q:
        w, steps = q.popleft()
        if w == end_word: return steps
        for i in range(len(w)):
            for c in "abcdefghijklmnopqrstuvwxyz":
                nxt = w[:i] + c + w[i+1:]
                if nxt in words:
                    words.remove(nxt)
                    q.append((nxt, steps + 1))
    return 0`,
    javascript: `function ladderLength(beginWord, endWord, wordList) {
  const dict = new Set(wordList);
  if (!dict.has(endWord)) return 0;
  const q = [[beginWord, 1]];
  let head = 0;
  while (head < q.length) {
    const [w, steps] = q[head++];
    if (w === endWord) return steps;
    for (let i = 0; i < w.length; i++) {
      for (let c = 97; c <= 122; c++) {
        const nxt = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);
        if (dict.has(nxt)) { dict.delete(nxt); q.push([nxt, steps + 1]); }
      }
    }
  }
  return 0;
}`,
    dryHeaders: ['level', 'words visited'],
    dryRows: [
      ['1', '"hit"'],
      ['2', '"hot"'],
      ['3', '"dot", "lot"'],
      ['4', '"dog", "log"'],
      ['5', '"cog" → found!'],
    ],
    drySummary: 'BFS finds the shortest transformation sequence level-by-level.',
    edgeCases: ['`endWord` not in `wordList` → 0'],
    mistakes: ['Not erasing `word` from `dict` when pushing to queue.'],
    followUps: ['Bidirectional BFS cuts search space from b^d to 2 · b^(d/2)!'],
    patterns: ['BFS', 'Implicit Graph'],
  }),

  buildStringProblem({
    id: 'str-faang-14',
    order: 214,
    title: 'Edit Distance (Levenshtein Distance)',
    subtopic: '2D String DP',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/edit-distance/',
    tags: ['String', 'DP'],
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft'],
    summary: 'Given two strings `word1` and `word2`, return the minimum number of operations (Insert, Delete, Replace) to convert `word1` to `word2`.',
    given: 'Two strings `word1` (len m) and `word2` (len n).',
    find: 'Minimum edit operations.',
    constraints: ['0 <= m, n <= 500'],
    exampleIn: 'word1 = "horse", word2 = "ros"',
    exampleOut: '3',
    exampleExp: 'horse → rorse (replace h→r) → rose (delete r) → ros (delete e).',
    bruteIntuition: 'Recursive branching into 3 choices at every mismatch → O(3^(m+n)).',
    bruteTime: 'O(3^(m+n))',
    bruteSpace: 'O(m+n)',
    bruteCpp: `// Naive recursion min(insert, delete, replace)`,
    optIntuition: '`dp[i][j]` = min edits for `word1[0..i-1]` → `word2[0..j-1]`. If `word1[i-1] == word2[j-1]`, `dp[i][j] = dp[i-1][j-1]`; else `1 + min(dp[i-1][j] (delete), dp[i][j-1] (insert), dp[i-1][j-1] (replace))`.',
    optLogic: '2D DP table (can be space-optimized to 1D row of size n+1).',
    optAlgo: ['Base cases: dp[i][0] = i, dp[0][j] = j', 'Transition over i=1..m, j=1..n', 'Return dp[m][n]'],
    optTime: 'O(m · n)',
    optSpace: 'O(n) optimized / O(m · n)',
    cpp: `int minDistance(const string& a, const string& b) {
    int m = (int)a.size(), n = (int)b.size();
    vector<int> dp(n + 1);
    iota(dp.begin(), dp.end(), 0);
    for (int i = 1; i <= m; i++) {
        int prevDiag = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; j++) {
            int tmp = dp[j];
            if (a[i - 1] == b[j - 1]) dp[j] = prevDiag;
            else dp[j] = 1 + min({dp[j], dp[j - 1], prevDiag});
            prevDiag = tmp;
        }
    }
    return dp[n];
}`,
    java: `public int minDistance(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
        }
    }
    return dp[m][n];
}`,
    python: `def min_distance(a: str, b: str) -> int:
    m, n = len(a), len(b)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev_diag = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            tmp = dp[j]
            if a[i - 1] == b[j - 1]:
                dp[j] = prev_diag
            else:
                dp[j] = 1 + min(dp[j], dp[j - 1], prev_diag)
            prev_diag = tmp
    return dp[n]`,
    javascript: `function minDistance(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prevDiag = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      if (a[i - 1] === b[j - 1]) dp[j] = prevDiag;
      else dp[j] = 1 + Math.min(dp[j], dp[j - 1], prevDiag);
      prevDiag = tmp;
    }
  }
  return dp[n];
}`,
    dryHeaders: ['prefix a', 'prefix b', 'dp'],
    dryRows: [
      ['"hor"', '"ro"', '2'],
      ['"horse"', '"ros"', '3'],
    ],
    drySummary: 'Rolling 1D DP computes Levenshtein Distance in O(m·n) time and O(n) space.',
    edgeCases: ['One empty string → length of the other'],
    mistakes: ['Forgetting `dp[i][0] = i` and `dp[0][j] = j` base cases.'],
    followUps: ['How to reconstruct the exact edit operations? Backtrack through the 2D `dp` table.'],
    patterns: ['2D String DP'],
  }),

  buildStringProblem({
    id: 'str-faang-15',
    order: 215,
    title: 'Find First Occurrence in a String (KMP Algorithm)',
    subtopic: 'Pattern Matching',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
    tags: ['String', 'KMP', 'Two Pointers'],
    companies: ['Google', 'Microsoft', 'Meta'],
    summary: 'Given `haystack` (len N) and `needle` (len M), return the index of the first occurrence of `needle` in `haystack`, or -1 in guaranteed O(N + M) time.',
    given: 'Text `haystack` and pattern `needle`.',
    find: 'Starting index of first match, or -1.',
    constraints: ['1 <= haystack.length, needle.length <= 10^4'],
    exampleIn: 'haystack = "sadbutsad", needle = "sad"',
    exampleOut: '0',
    exampleExp: '"sad" occurs at index 0 and 6; first is 0.',
    bruteIntuition: 'Naive matching takes O(N · M) on repetitive strings like `"aaaa...b"`.',
    bruteTime: 'O(N · M)',
    bruteSpace: 'O(1)',
    bruteCpp: `// Nested loop checking needle at every i`,
    optIntuition: 'KMP precomputes the Longest Prefix Suffix (`lps[]`) array for `needle`, so on mismatch we never move `i` backward—we jump `j = lps[j - 1]`.',
    optLogic: 'LPS[k] = length of longest proper prefix of `needle[0..k]` that is also a suffix.',
    optAlgo: ['Build lps[M] in O(M)', 'Scan haystack with i, needle with j', 'On mismatch with j > 0: j = lps[j - 1]', 'When j == M: return i - M + 1'],
    optTime: 'O(N + M)',
    optSpace: 'O(M)',
    cpp: `int strStr(const string& hay, const string& pat) {
    int n = (int)hay.size(), m = (int)pat.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (hay[i] == pat[j]) { i++; j++; }
        if (j == m) return i - m;
        else if (i < n && hay[i] != pat[j]) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}`,
    java: `public int strStr(String hay, String pat) {
    int n = hay.length(), m = pat.length();
    int[] lps = new int[m];
    for (int i = 1, len = 0; i < m; ) {
        if (pat.charAt(i) == pat.charAt(len)) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (hay.charAt(i) == pat.charAt(j)) { i++; j++; }
        if (j == m) return i - m;
        else if (i < n && hay.charAt(i) != pat.charAt(j)) {
            if (j > 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}`,
    python: `def str_str(hay: str, pat: str) -> int:
    n, m = len(hay), len(pat)
    lps = [0] * m
    i, length = 1, 0
    while i < m:
        if pat[i] == pat[length]:
            length += 1; lps[i] = length; i += 1
        elif length > 0:
            length = lps[length - 1]
        else:
            i += 1
    i = j = 0
    while i < n:
        if hay[i] == pat[j]:
            i += 1; j += 1
        if j == m:
            return i - m
        elif i < n and hay[i] != pat[j]:
            if j > 0: j = lps[j - 1]
            else: i += 1
    return -1`,
    javascript: `function strStr(hay, pat) {
  const n = hay.length, m = pat.length, lps = new Array(m).fill(0);
  for (let i = 1, len = 0; i < m; ) {
    if (pat[i] === pat[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  for (let i = 0, j = 0; i < n; ) {
    if (hay[i] === pat[j]) { i++; j++; }
    if (j === m) return i - m;
    else if (i < n && hay[i] !== pat[j]) {
      if (j > 0) j = lps[j - 1];
      else i++;
    }
  }
  return -1;
}`,
    dryHeaders: ['pat', 'lps', 'result'],
    dryRows: [
      ['"sad"', '[0, 0, 0]', 'match at index 0'],
    ],
    drySummary: 'KMP guarantees linear O(N + M) worst-case string matching.',
    edgeCases: ['`needle` longer than `haystack` → -1'],
    mistakes: ['Incrementing `i` during `j = lps[j - 1]` fallback.'],
    followUps: ['Compare KMP vs Rabin-Karp (Rolling Hash) vs Z-Algorithm.'],
    patterns: ['KMP', 'Prefix Function'],
  }),

  buildStringProblem({
    id: 'str-faang-16',
    order: 216,
    title: 'Integer to Roman',
    subtopic: 'Greedy Value Mapping',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/integer-to-roman/',
    tags: ['String', 'Greedy', 'Math'],
    companies: ['Amazon', 'Google', 'Apple', 'Meta'],
    summary: 'Given an integer `num` (1 to 3999), convert it to a Roman numeral string.',
    given: 'Integer `num` between 1 and 3999.',
    find: 'Valid Roman numeral representation including subtractive forms (`IV`, `IX`, `XL`, `XC`, `CD`, `CM`).',
    constraints: ['1 <= num <= 3999'],
    exampleIn: 'num = 1994',
    exampleOut: '"MCMXCIV"',
    exampleExp: '1000(M) + 900(CM) + 90(XC) + 4(IV) = MCMXCIV.',
    bruteIntuition: 'Nested if/else per decimal digit.',
    bruteTime: 'O(1)',
    bruteSpace: 'O(1)',
    bruteCpp: `// Digit-by-digit switch cases`,
    optIntuition: 'Include the 6 subtractive pairs (`900: CM`, `400: CD`, `90: XC`, `40: XL`, `9: IX`, `4: IV`) in a descending table of 13 symbols, then greedily subtract!',
    optLogic: 'Iterate `(val, sym)` from largest (1000, M) to smallest (1, I): while `num >= val`, append `sym` and `num -= val`.',
    optAlgo: ['Define 13 descending (val, symbol) pairs', 'Greedily subtract val while num >= val', 'Return built string'],
    optTime: 'O(1) (max ~15 chars)',
    optSpace: 'O(1)',
    cpp: `string intToRoman(int num) {
    const pair<int, string> table[] = {
        {1000,"M"},{900,"CM"},{500,"D"},{400,"CD"},{100,"C"},{90,"XC"},
        {50,"L"},{40,"XL"},{10,"X"},{9,"IX"},{5,"V"},{4,"IV"},{1,"I"}
    };
    string res;
    for (const auto& [v, sym] : table) {
        while (num >= v) { res += sym; num -= v; }
    }
    return res;
}`,
    java: `public String intToRoman(int num) {
    int[] vals = {1000,900,500,400,100,90,50,40,10,9,5,4,1};
    String[] syms = {"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < vals.length; i++) {
        while (num >= vals[i]) { sb.append(syms[i]); num -= vals[i]; }
    }
    return sb.toString();
}`,
    python: `def int_to_roman(num: int) -> str:
    table = [(1000,"M"),(900,"CM"),(500,"D"),(400,"CD"),(100,"C"),(90,"XC"),
             (50,"L"),(40,"XL"),(10,"X"),(9,"IX"),(5,"V"),(4,"IV"),(1,"I")]
    res = []
    for v, sym in table:
        while num >= v:
            res.append(sym); num -= v
    return "".join(res)`,
    javascript: `function intToRoman(num) {
  const table = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],
                 [50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
  let res = "";
  for (const [v, sym] of table) {
    while (num >= v) { res += sym; num -= v; }
  }
  return res;
}`,
    dryHeaders: ['num', 'picked', 'remaining'],
    dryRows: [
      ['1994', 'M (1000)', '994'],
      ['994', 'CM (900)', '94'],
      ['94', 'XC (90)', '4'],
      ['4', 'IV (4)', '0'],
    ],
    drySummary: '13-entry greedy table eliminates all special-case branching.',
    edgeCases: ['3999 → "MMMCMXCIX"', '4 → "IV"'],
    mistakes: ['Forgetting the 6 subtractive pairs (4, 9, 40, 90, 400, 900).'],
    followUps: ['How to do Roman to Integer? Scan right-to-left: subtract if `cur < prev`, else add!'],
    patterns: ['Greedy Lookup Table'],
  }),

  buildStringProblem({
    id: 'str-faang-17',
    order: 217,
    title: 'String to Integer (atoi)',
    subtopic: 'Parsing & Overflow',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/string-to-integer-atoi/',
    tags: ['String', 'Parsing'],
    companies: ['Meta', 'Microsoft', 'Amazon'],
    summary: 'Implement `myAtoi(string s)`: skip leading spaces, read optional `+/-` sign, parse digits, stop at non-digit, and clamp to 32-bit signed `[INT_MIN, INT_MAX]`.',
    given: 'Arbitrary string s.',
    find: 'Parsed 32-bit signed integer clamped to `[-2^31, 2^31 - 1]`.',
    constraints: ['0 <= s.length <= 200'],
    exampleIn: 's = "   -042"',
    exampleOut: '-42',
    exampleExp: 'Skip spaces, read "-", parse "042" → -42.',
    bruteIntuition: 'Using `long long` works in 64-bit, but interviews test pre-overflow clamping using 32-bit `int` only!',
    bruteTime: 'O(n)',
    bruteSpace: 'O(1)',
    bruteCpp: `// 64-bit accumulator clamped at the end`,
    optIntuition: 'Check `res > INT_MAX / 10 || (res == INT_MAX / 10 && digit > 7)` BEFORE multiplying by 10!',
    optLogic: '1) Skip spaces. 2) Read single sign. 3) Loop digits with pre-overflow clamp.',
    optAlgo: ['Skip leading whitespace', 'Read optional + or -', 'While isdigit: check overflow before res = res * 10 + d', 'Return sign * res'],
    optTime: 'O(n)',
    optSpace: 'O(1)',
    cpp: `int myAtoi(const string& s) {
    int i = 0, n = (int)s.size(), sign = 1, res = 0;
    while (i < n && s[i] == ' ') i++;
    if (i < n && (s[i] == '+' || s[i] == '-')) sign = (s[i++] == '-') ? -1 : 1;
    while (i < n && isdigit(s[i])) {
        int d = s[i++] - '0';
        if (res > INT_MAX / 10 || (res == INT_MAX / 10 && d > 7)) {
            return sign == 1 ? INT_MAX : INT_MIN;
        }
        res = res * 10 + d;
    }
    return sign * res;
}`,
    java: `public int myAtoi(String s) {
    int i = 0, n = s.length(), sign = 1, res = 0;
    while (i < n && s.charAt(i) == ' ') i++;
    if (i < n && (s.charAt(i) == '+' || s.charAt(i) == '-')) sign = s.charAt(i++) == '-' ? -1 : 1;
    while (i < n && Character.isDigit(s.charAt(i))) {
        int d = s.charAt(i++) - '0';
        if (res > Integer.MAX_VALUE / 10 || (res == Integer.MAX_VALUE / 10 && d > 7)) {
            return sign == 1 ? Integer.MAX_VALUE : Integer.MIN_VALUE;
        }
        res = res * 10 + d;
    }
    return sign * res;
}`,
    python: `def my_atoi(s: str) -> int:
    s = s.lstrip()
    if not s: return 0
    sign, i, res = 1, 0, 0
    if s[0] in ('+', '-'):
        sign = -1 if s[0] == '-' else 1
        i = 1
    while i < len(s) and s[i].isdigit():
        res = res * 10 + int(s[i])
        i += 1
    return max(-2**31, min(2**31 - 1, sign * res))`,
    javascript: `function myAtoi(s) {
  let i = 0, sign = 1, res = 0;
  while (i < s.length && s[i] === ' ') i++;
  if (i < s.length && (s[i] === '+' || s[i] === '-')) sign = s[i++] === '-' ? -1 : 1;
  while (i < s.length && s[i] >= '0' && s[i] <= '9') {
    res = res * 10 + Number(s[i++]);
    if (sign * res >= 2147483647) return 2147483647;
    if (sign * res <= -2147483648) return -2147483648;
  }
  return sign * res;
}`,
    dryHeaders: ['step', 'i', 'res'],
    dryRows: [
      ['skip spaces', '3', '0'],
      ['sign "-"', '4', 'sign = -1'],
      ['digits "042"', '7', '-42'],
    ],
    drySummary: 'Pre-multiplication overflow guard keeps everything strictly within 32-bit int.',
    edgeCases: ['`"+-12"` → 0', '`"-2147483648"` (INT_MIN) → -2147483648'],
    mistakes: ["Trimming tabs/newlines when spec says only space ' '", 'Allowing multiple signs like `"+-12"`.'],
    followUps: ['Extend to parse floating-point numbers (`Valid Number`, LC 65).'],
    patterns: ['State Parsing', 'Overflow Guard'],
  }),

  buildStringProblem({
    id: 'str-faang-18',
    order: 218,
    title: 'Compare Version Numbers',
    subtopic: 'Two Pointers Parsing',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/compare-version-numbers/',
    tags: ['String', 'Two Pointers'],
    companies: ['Apple', 'Microsoft', 'Amazon'],
    summary: 'Compare two version strings `version1` and `version2` (e.g., `"1.01"` vs `"1.001"` → `0`, `"1.0"` vs `"1.0.0"` → `0`). Return -1, 1, or 0.',
    given: 'Two dot-separated revision strings.',
    find: '-1 if version1 < version2, 1 if >, else 0.',
    constraints: ['1 <= version1.length, version2.length <= 500'],
    exampleIn: 'version1 = "1.01", version2 = "1.001"',
    exampleOut: '0',
    exampleExp: 'Leading zeros are ignored: 1 == 1 and 01 == 001.',
    bruteIntuition: 'Split both strings into integer arrays in O(N + M) extra space.',
    bruteTime: 'O(N + M)',
    bruteSpace: 'O(N + M)',
    bruteCpp: `// Split by '.' into vector<int> and compare`,
    optIntuition: 'Use two pointers `i` and `j` directly on `version1` and `version2` to parse one integer chunk at a time in O(1) extra space!',
    optLogic: 'Missing trailing revisions default to `0` (`"1.0"` == `"1.0.0"`).',
    optAlgo: ['While i < n || j < m', 'Parse integer v1 until "." or end; parse v2 until "." or end', 'If v1 != v2 return v1 < v2 ? -1 : 1', 'Skip dots i++, j++'],
    optTime: 'O(N + M)',
    optSpace: 'O(1)',
    cpp: `int compareVersion(const string& a, const string& b) {
    int i = 0, j = 0, n = (int)a.size(), m = (int)b.size();
    while (i < n || j < m) {
        long v1 = 0, v2 = 0;
        while (i < n && a[i] != '.') v1 = v1 * 10 + (a[i++] - '0');
        while (j < m && b[j] != '.') v2 = v2 * 10 + (b[j++] - '0');
        if (v1 != v2) return v1 < v2 ? -1 : 1;
        i++; j++;
    }
    return 0;
}`,
    java: `public int compareVersion(String a, String b) {
    int i = 0, j = 0, n = a.length(), m = b.length();
    while (i < n || j < m) {
        int v1 = 0, v2 = 0;
        while (i < n && a.charAt(i) != '.') v1 = v1 * 10 + (a.charAt(i++) - '0');
        while (j < m && b.charAt(j) != '.') v2 = v2 * 10 + (b.charAt(j++) - '0');
        if (v1 != v2) return v1 < v2 ? -1 : 1;
        i++; j++;
    }
    return 0;
}`,
    python: `def compare_version(a: str, b: str) -> int:
    i = j = 0
    n, m = len(a), len(b)
    while i < n or j < m:
        v1 = v2 = 0
        while i < n and a[i] != '.':
            v1 = v1 * 10 + int(a[i]); i += 1
        while j < m and b[j] != '.':
            v2 = v2 * 10 + int(b[j]); j += 1
        if v1 != v2: return -1 if v1 < v2 else 1
        i += 1; j += 1
    return 0`,
    javascript: `function compareVersion(a, b) {
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    let v1 = 0, v2 = 0;
    while (i < a.length && a[i] !== '.') v1 = v1 * 10 + Number(a[i++]);
    while (j < b.length && b[j] !== '.') v2 = v2 * 10 + Number(b[j++]);
    if (v1 !== v2) return v1 < v2 ? -1 : 1;
    i++; j++;
  }
  return 0;
}`,
    dryHeaders: ['chunk', 'v1', 'v2', 'cmp'],
    dryRows: [
      ['1', '1', '1', 'equal'],
      ['2', '1', '1', 'equal → return 0'],
    ],
    drySummary: 'Two-pointer chunk parsing achieves O(1) space.',
    edgeCases: ['`"1.0"` vs `"1.0.0.0"` → 0'],
    mistakes: ['Stopping when the shorter string ends instead of continuing with 0s.'],
    followUps: ['What if a revision chunk exceeds 64-bit integer? Compare stripped strings by length then lexicographically!'],
    patterns: ['Two Pointers'],
  }),

  buildStringProblem({
    id: 'str-faang-19',
    order: 219,
    title: 'Minimum Remove to Make Valid Parentheses',
    subtopic: 'Stack / Two-Pass',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/',
    tags: ['String', 'Stack'],
    companies: ['Meta', 'Amazon', 'Google'],
    summary: 'Remove the minimum number of `(` or `)` parentheses so the resulting string is valid.',
    given: 'String s of lowercase letters, `(`, and `)`.',
    find: 'Any valid string after minimal parenthesis removals.',
    constraints: ['1 <= s.length <= 10^5'],
    exampleIn: 's = "lee(t(c)o)de)"',
    exampleOut: '"lee(t(c)o)de"',
    exampleExp: 'The trailing unmatched ")" at index 12 is removed.',
    bruteIntuition: 'BFS/DFS removing parentheses level by level → exponential.',
    bruteTime: 'Exponential',
    bruteSpace: 'O(n)',
    bruteCpp: `// BFS over all deletion states`,
    optIntuition: 'Push indices of `(` onto a stack. When `)` arrives: if stack is non-empty, pop; else mark that `)` for deletion! Afterward, mark any leftover `(` indices on the stack for deletion.',
    optLogic: 'Mark invalid positions with `*` (or a boolean array) and build the final string in one clean pass.',
    optAlgo: ['Scan s: push "(" indices; on ")" pop or mark invalid', 'Mark remaining "(" in stack as invalid', 'Build output skipping marked indices'],
    optTime: 'O(n)',
    optSpace: 'O(n)',
    cpp: `string minRemoveToMakeValid(string s) {
    stack<int> st;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == '(') st.push(i);
        else if (s[i] == ')') {
            if (!st.empty()) st.pop();
            else s[i] = '*';
        }
    }
    while (!st.empty()) { s[st.top()] = '*'; st.pop(); }
    string res;
    for (char c : s) if (c != '*') res += c;
    return res;
}`,
    java: `public String minRemoveToMakeValid(String s) {
    char[] arr = s.toCharArray();
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == '(') st.push(i);
        else if (arr[i] == ')') {
            if (!st.isEmpty()) st.pop();
            else arr[i] = '*';
        }
    }
    while (!st.isEmpty()) arr[st.pop()] = '*';
    StringBuilder sb = new StringBuilder();
    for (char c : arr) if (c != '*') sb.append(c);
    return sb.toString();
}`,
    python: `def min_remove_to_make_valid(s: str) -> str:
    arr = list(s)
    st = []
    for i, c in enumerate(arr):
        if c == '(':
            st.append(i)
        elif c == ')':
            if st: st.pop()
            else: arr[i] = ''
    for idx in st:
        arr[idx] = ''
    return "".join(arr)`,
    javascript: `function minRemoveToMakeValid(s) {
  const arr = s.split(''), st = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === '(') st.push(i);
    else if (arr[i] === ')') {
      if (st.length) st.pop();
      else arr[i] = '';
    }
  }
  for (const idx of st) arr[idx] = '';
  return arr.join('');
}`,
    dryHeaders: ['i', 'char', 'stack', 'action'],
    dryRows: [
      ['3', '(', '[3]', 'push 3'],
      ['5', '(', '[3, 5]', 'push 5'],
      ['7', ')', '[3]', 'pop 5'],
      ['9', ')', '[]', 'pop 3'],
      ['12', ')', '[]', 'unmatched → mark *'],
    ],
    drySummary: 'Meta’s #1 most-asked string question—solved cleanly in O(n).',
    edgeCases: ['`"))(( "` → `""`'],
    mistakes: ['Using `s.erase()` inside the loop (O(n²)). Mark and rebuild once!'],
    followUps: ['Can you do it in O(1) extra space (excluding output)? Yes, 2 passes: left-to-right removing excess `)`, then right-to-left removing excess `(`!'],
    patterns: ['Stack', 'Two-Pass Greedy'],
  }),

  buildStringProblem({
    id: 'str-faang-20',
    order: 220,
    title: 'Text Justification',
    subtopic: 'Greedy Line Packing',
    difficulty: 'Hard',
    sourceUrl: 'https://leetcode.com/problems/text-justification/',
    tags: ['String', 'Simulation', 'Greedy'],
    companies: ['Google', 'Airbnb', 'LinkedIn', 'Uber'],
    summary: 'Pack words greedily into lines of width `maxWidth`, distributing extra spaces evenly (extra left-biased) except on the last line or single-word lines (left-justified).',
    given: 'List of words and integer `maxWidth`.',
    find: 'List of fully justified lines of exact length `maxWidth`.',
    constraints: ['1 <= words.length <= 300', '1 <= maxWidth <= 100'],
    exampleIn: 'words = ["This","is","an","example","of","text","justification."], maxWidth = 16',
    exampleOut: '["This    is    an","example  of text","justification.  "]',
    exampleExp: 'Line 1 has 8 extra spaces split 4+4; Line 2 splits 3 spaces as 2+1; Line 3 is left-justified.',
    bruteIntuition: 'Direct greedy line packing is already optimal; the challenge is edge-case precision.',
    bruteTime: 'O(total chars)',
    bruteSpace: 'O(total chars)',
    bruteCpp: `// Same greedy line packing`,
    optIntuition: 'Greedily pack words `[i..j-1]` while `lineLen + (j - i) + words[j].size() <= maxWidth`. Then compute `spaces = maxWidth - wordsLen`, `gaps = j - i - 1`: each gap gets `spaces / gaps` + `(idx < spaces % gaps ? 1 : 0)`.',
    optLogic: 'Handle two special cases as left-justified (1 space between words, pad trailing spaces): `j == n` (last line) OR `gaps == 0` (single word).',
    optAlgo: ['Greedily find range [i, j) fitting in maxWidth', 'If last line or 1 word: left-justify + pad right', 'Else distribute spaces evenly with remainder to left gaps'],
    optTime: 'O(N)',
    optSpace: 'O(N)',
    cpp: `vector<string> fullJustify(const vector<string>& words, int maxWidth) {
    vector<string> res;
    int i = 0, n = (int)words.size();
    while (i < n) {
        int j = i + 1, wordsLen = (int)words[i].size();
        while (j < n && wordsLen + (j - i) + (int)words[j].size() <= maxWidth) {
            wordsLen += (int)words[j].size();
            j++;
        }
        int gaps = j - i - 1;
        string line = words[i];
        if (j == n || gaps == 0) {
            for (int k = i + 1; k < j; k++) line += " " + words[k];
            line += string(maxWidth - (int)line.size(), ' ');
        } else {
            int spaces = maxWidth - wordsLen;
            int base = spaces / gaps, extra = spaces % gaps;
            for (int k = i + 1; k < j; k++) {
                int sp = base + ((k - i - 1) < extra ? 1 : 0);
                line += string(sp, ' ') + words[k];
            }
        }
        res.push_back(line);
        i = j;
    }
    return res;
}`,
    java: `public List<String> fullJustify(String[] words, int maxWidth) {
    List<String> res = new ArrayList<>();
    int i = 0, n = words.length;
    while (i < n) {
        int j = i + 1, wLen = words[i].length();
        while (j < n && wLen + (j - i) + words[j].length() <= maxWidth) wLen += words[j++].length();
        int gaps = j - i - 1;
        StringBuilder sb = new StringBuilder(words[i]);
        if (j == n || gaps == 0) {
            for (int k = i + 1; k < j; k++) sb.append(' ').append(words[k]);
            while (sb.length() < maxWidth) sb.append(' ');
        } else {
            int spaces = maxWidth - wLen, base = spaces / gaps, extra = spaces % gaps;
            for (int k = i + 1; k < j; k++) {
                int sp = base + ((k - i - 1) < extra ? 1 : 0);
                sb.append(" ".repeat(sp)).append(words[k]);
            }
        }
        res.add(sb.toString());
        i = j;
    }
    return res;
}`,
    python: `def full_justify(words: list[str], max_width: int) -> list[str]:
    res, i, n = [], 0, len(words)
    while i < n:
        j, w_len = i + 1, len(words[i])
        while j < n and w_len + (j - i) + len(words[j]) <= max_width:
            w_len += len(words[j]); j += 1
        gaps = j - i - 1
        if j == n or gaps == 0:
            line = " ".join(words[i:j])
            res.append(line + " " * (max_width - len(line)))
        else:
            spaces = max_width - w_len
            base, extra = divmod(spaces, gaps)
            parts = []
            for k in range(i, j - 1):
                parts.append(words[k] + " " * (base + (1 if k - i < extra else 0)))
            parts.append(words[j - 1])
            res.append("".join(parts))
        i = j
    return res`,
    javascript: `function fullJustify(words, maxWidth) {
  const res = [];
  let i = 0, n = words.length;
  while (i < n) {
    let j = i + 1, wLen = words[i].length;
    while (j < n && wLen + (j - i) + words[j].length <= maxWidth) wLen += words[j++].length;
    const gaps = j - i - 1;
    let line = words[i];
    if (j === n || gaps === 0) {
      for (let k = i + 1; k < j; k++) line += ' ' + words[k];
      line += ' '.repeat(maxWidth - line.length);
    } else {
      const spaces = maxWidth - wLen, base = Math.floor(spaces / gaps), extra = spaces % gaps;
      for (let k = i + 1; k < j; k++) {
        line += ' '.repeat(base + (k - i - 1 < extra ? 1 : 0)) + words[k];
      }
    }
    res.push(line);
    i = j;
  }
  return res;
}`,
    dryHeaders: ['line', 'words', 'gaps', 'spaces'],
    dryRows: [
      ['1', 'This, is, an', '2', '8 → 4, 4'],
      ['2', 'example, of, text', '2', '3 → 2, 1'],
      ['3 (last)', 'justification.', '0', '2 trailing'],
    ],
    drySummary: 'Cleanly handles both normal lines and last/single-word left justification.',
    edgeCases: ['Single word equal to `maxWidth`', 'Last line with multiple words'],
    mistakes: ['Distributing spaces evenly on the last line instead of left-justifying it.'],
    followUps: ['How would you minimize raggedness (badness = cube of extra spaces)? Word Wrap DP!'],
    patterns: ['Greedy Line Packing', 'String Formatting'],
  }),
];
