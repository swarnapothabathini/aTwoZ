import type { Problem } from '../../types/dsa';

interface FaangStringSeed {
  id: string;
  order: number;
  title: string;
  subtopic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  sourceUrl: string;
  tags: string[];
  companies: string[];
  summary: string;
  given: string;
  find: string;
  constraints: string[];
  exampleIn: string;
  exampleOut: string;
  exampleExp: string;
  bruteIntuition: string;
  bruteTime: string;
  bruteSpace: string;
  bruteCpp: string;
  optIntuition: string;
  optLogic: string;
  optAlgo: string[];
  optTime: string;
  optSpace: string;
  cpp: string;
  java: string;
  python: string;
  javascript: string;
  dryHeaders: string[];
  dryRows: string[][];
  drySummary: string;
  edgeCases: string[];
  mistakes: string[];
  followUps: string[];
  patterns: string[];
}

export function buildStringProblem(s: FaangStringSeed): Problem {
  return {
    id: s.id,
    order: s.order,
    title: s.title,
    topicId: 'strings',
    subtopic: s.subtopic,
    track: 'company-interview',
    difficulty: s.difficulty,
    source: 'LeetCode',
    sourceUrl: s.sourceUrl,
    tags: s.tags,
    interviewBadge: 'Company-tagged question (verified)',
    companies: s.companies,
    prerequisites: ['strings', 'basics'],
    statement: {
      summary: { en: s.summary },
      given: { en: s.given },
      find: { en: s.find },
      inputFormat: 'Standard string/array parameters as specified.',
      outputFormat: 'Expected string, integer, boolean, or list.',
      constraints: s.constraints,
      examples: [{ input: s.exampleIn, output: s.exampleOut, explanation: { en: s.exampleExp } }],
    },
    approaches: {
      brute: {
        intuition: { en: s.bruteIntuition },
        logic: { en: s.bruteIntuition },
        algorithm: ['Enumerate all candidates', 'Validate each candidate', 'Track the optimal result'],
        cppCode: s.bruteCpp,
        timeComplexity: s.bruteTime,
        spaceComplexity: s.bruteSpace,
      },
      optimal: {
        intuition: { en: s.optIntuition },
        logic: { en: s.optLogic },
        algorithm: s.optAlgo,
        cppCode: s.cpp,
        codeByLang: { cpp: s.cpp, java: s.java, python: s.python, javascript: s.javascript },
        timeComplexity: s.optTime,
        spaceComplexity: s.optSpace,
      },
    },
    codeExplanation: [
      { line: 'Core Optimal Pass', explanation: { en: s.optLogic } },
    ],
    dryRun: {
      input: s.exampleIn,
      headers: s.dryHeaders,
      rows: s.dryRows,
      summary: { en: s.drySummary },
    },
    complexity: {
      time: s.optTime,
      timeReason: { en: s.optLogic },
      space: s.optSpace,
      spaceReason: { en: 'Auxiliary state proportional to alphabet/window/DP size.' },
    },
    interviewPrep: {
      edgeCases: s.edgeCases.map((e) => ({ en: e })),
      commonMistakes: s.mistakes.map((m) => ({ en: m })),
      observations: [{ en: s.optIntuition }],
      relatedPatterns: s.patterns,
      followUps: s.followUps.map((f) => ({ en: f })),
    },
    relatedProblemIds: [],
  };
}

export const FAANG_STRINGS_PART_1: Problem[] = [
  buildStringProblem({
    id: 'str-faang-1',
    order: 201,
    title: 'Longest Substring Without Repeating Characters',
    subtopic: 'Sliding Window',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    companies: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Apple'],
    summary: 'Given a string s, find the length of the longest substring without repeating characters.',
    given: 'A string s of ASCII characters.',
    find: 'Maximum length of a contiguous substring with all distinct characters.',
    constraints: ['0 <= s.length <= 5 * 10^4'],
    exampleIn: 's = "abcabcbb"',
    exampleOut: '3',
    exampleExp: 'The answer is "abc", with length 3.',
    bruteIntuition: 'Check all O(n²) substrings using a set to verify uniqueness in O(n³) or O(n²).',
    bruteTime: 'O(n²)',
    bruteSpace: 'O(min(n, Σ))',
    bruteCpp: `int lengthOfLongestSubstring(string s) {
    int ans = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        bool seen[128] = {};
        for (int j = i; j < (int)s.size(); j++) {
            if (seen[s[j]]) break;
            seen[s[j]] = true;
            ans = max(ans, j - i + 1);
        }
    }
    return ans;
}`,
    optIntuition: 'Store the last seen index of each character; jump `left` directly past any duplicate inside the current window.',
    optLogic: 'Maintain `lastIdx[128]` initialized to -1. For each `right`, if `lastIdx[s[right]] >= left`, move `left = lastIdx[s[right]] + 1`.',
    optAlgo: ['Init lastIdx[128] = -1, left = 0, ans = 0', 'For right = 0..n-1: jump left if char seen inside [left, right]', 'Update lastIdx[s[right]] = right and ans = max(ans, right - left + 1)'],
    optTime: 'O(n)',
    optSpace: 'O(1) (128 ASCII)',
    cpp: `int lengthOfLongestSubstring(const string& s) {
    vector<int> last(128, -1);
    int left = 0, ans = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        if (last[s[right]] >= left) left = last[s[right]] + 1;
        last[s[right]] = right;
        ans = max(ans, right - left + 1);
    }
    return ans;
}`,
    java: `public int lengthOfLongestSubstring(String s) {
    int[] last = new int[128];
    Arrays.fill(last, -1);
    int left = 0, ans = 0;
    for (int r = 0; r < s.length(); r++) {
        char c = s.charAt(r);
        if (last[c] >= left) left = last[c] + 1;
        last[c] = r;
        ans = Math.max(ans, r - left + 1);
    }
    return ans;
}`,
    python: `def length_of_longest_substring(s: str) -> int:
    last = {}
    left = ans = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = r
        ans = max(ans, r - left + 1)
    return ans`,
    javascript: `function lengthOfLongestSubstring(s) {
  const last = new Map();
  let left = 0, ans = 0;
  for (let r = 0; r < s.length; r++) {
    if (last.has(s[r]) && last.get(s[r]) >= left) {
      left = last.get(s[r]) + 1;
    }
    last.set(s[r], r);
    ans = Math.max(ans, r - left + 1);
  }
  return ans;
}`,
    dryHeaders: ['right', 'char', 'left', 'window', 'ans'],
    dryRows: [
      ['0', 'a', '0', '"a"', '1'],
      ['1', 'b', '0', '"ab"', '2'],
      ['2', 'c', '0', '"abc"', '3'],
      ['3', 'a', '1', '"bca"', '3'],
    ],
    drySummary: 'Jumping left past last[ch] keeps the window duplicate-free in O(n).',
    edgeCases: ['Empty string "" → 0', 'All identical "bbbb" → 1', 'Spaces and symbols'],
    mistakes: ['Moving `left` backward when encountering an old duplicate before `left` (`last[ch] < left`).'],
    followUps: ['What if Unicode characters are allowed? Use `unordered_map<int, int>` instead of `int[128]`.'],
    patterns: ['Sliding Window', 'Hash Map'],
  }),

  buildStringProblem({
    id: 'str-faang-2',
    order: 202,
    title: 'Longest Palindromic Substring',
    subtopic: 'Expand Around Center',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
    tags: ['String', 'Two Pointers', 'DP'],
    companies: ['Amazon', 'Microsoft', 'Meta', 'Google'],
    summary: 'Given a string s, return the longest palindromic substring in s.',
    given: 'A string s of length 1 to 1000.',
    find: 'The longest contiguous substring that reads the same forwards and backwards.',
    constraints: ['1 <= s.length <= 1000'],
    exampleIn: 's = "babad"',
    exampleOut: '"bab"',
    exampleExp: '"aba" is also a valid answer.',
    bruteIntuition: 'Check all O(n²) substrings for palindrome in O(n) each → O(n³).',
    bruteTime: 'O(n³)',
    bruteSpace: 'O(1)',
    bruteCpp: `// Check every pair (i, j) with isPal(s, i, j) -> O(n^3)`,
    optIntuition: 'Every palindrome mirrors around its center. There are 2n - 1 possible centers (n odd, n-1 even).',
    optLogic: 'For each index i, expand `(i, i)` for odd length and `(i, i+1)` for even length, tracking `bestStart` and `bestLen`.',
    optAlgo: ['Loop i from 0 to n-1', 'Expand around (i, i) and (i, i+1)', 'Update bestStart & bestLen whenever r - l - 1 > bestLen'],
    optTime: 'O(n²)',
    optSpace: 'O(1)',
    cpp: `string longestPalindrome(const string& s) {
    int n = (int)s.size(), start = 0, bestLen = 1;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
        if (r - l - 1 > bestLen) { bestLen = r - l - 1; start = l + 1; }
    };
    for (int i = 0; i < n; i++) { expand(i, i); expand(i, i + 1); }
    return s.substr(start, bestLen);
}`,
    java: `public String longestPalindrome(String s) {
    int start = 0, maxLen = 1, n = s.length();
    for (int i = 0; i < n; i++) {
        for (int[] p : new int[][]{{i, i}, {i, i + 1}}) {
            int l = p[0], r = p[1];
            while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) { l--; r++; }
            if (r - l - 1 > maxLen) { maxLen = r - l - 1; start = l + 1; }
        }
    }
    return s.substring(start, start + maxLen);
}`,
    python: `def longest_palindrome(s: str) -> str:
    start, best = 0, 1
    def expand(l: int, r: int):
        nonlocal start, best
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1; r += 1
        if r - l - 1 > best:
            best = r - l - 1; start = l + 1
    for i in range(len(s)):
        expand(i, i); expand(i, i + 1)
    return s[start:start + best]`,
    javascript: `function longestPalindrome(s) {
  let start = 0, best = 1;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    if (r - l - 1 > best) { best = r - l - 1; start = l + 1; }
  };
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return s.slice(start, start + best);
}`,
    dryHeaders: ['center', 'l,r final', 'len', 'substring'],
    dryRows: [
      ['0 (b)', '-1, 1', '1', '"b"'],
      ['1 (a)', '-1, 3', '3', '"bab"'],
      ['2 (b)', '0, 4', '3', '"aba"'],
    ],
    drySummary: 'Expanding from 2n-1 centers avoids O(n²) DP table space.',
    edgeCases: ['Single character "a"', 'Even-length palindrome "cbbd" → "bb"'],
    mistakes: ['Forgetting even-length centers `(i, i + 1)`.'],
    followUps: ['Can this be solved in O(n) time? Yes, Manacher’s Algorithm!'],
    patterns: ['Expand Around Center', 'Two Pointers'],
  }),

  buildStringProblem({
    id: 'str-faang-3',
    order: 203,
    title: 'Minimum Window Substring',
    subtopic: 'Sliding Window',
    difficulty: 'Hard',
    sourceUrl: 'https://leetcode.com/problems/minimum-window-substring/',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    companies: ['Meta', 'Google', 'Uber', 'Airbnb', 'Amazon'],
    summary: 'Given strings s and t, return the minimum window substring of s such that every character in t (including duplicates) is included.',
    given: 'Strings s and t.',
    find: 'Smallest substring of s containing all characters of t, or "" if none.',
    constraints: ['1 <= s.length, t.length <= 10^5'],
    exampleIn: 's = "ADOBECODEBANC", t = "ABC"',
    exampleOut: '"BANC"',
    exampleExp: '"BANC" is the shortest substring containing A, B, and C.',
    bruteIntuition: 'Test all O(n²) substrings and verify frequency counts.',
    bruteTime: 'O(n²)',
    bruteSpace: 'O(1)',
    bruteCpp: `// Enumerate all substrings [i..j] and check freq(sub) >= freq(t)`,
    optIntuition: 'Expand `right` until all required characters are satisfied (`formed == required`), then shrink `left` greedily to minimize length.',
    optLogic: 'Track `need[128]` for t and `missing` count. Decrement `missing` when `need[c] > 0` on right expansion; when `missing == 0`, shrink `left` until a needed char leaves.',
    optAlgo: ['Build need[128] from t, missing = t.size()', 'Expand right; if need[s[right]]-- > 0 then missing--', 'While missing == 0: update best window, then advance left restoring need'],
    optTime: 'O(|s| + |t|)',
    optSpace: 'O(1) (128 ASCII)',
    cpp: `string minWindow(const string& s, const string& t) {
    vector<int> need(128, 0);
    for (char c : t) need[c]++;
    int missing = (int)t.size(), left = 0, bestStart = 0, bestLen = INT_MAX;
    for (int right = 0; right < (int)s.size(); right++) {
        if (need[s[right]]-- > 0) missing--;
        while (missing == 0) {
            if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
            if (++need[s[left++]] > 0) missing++;
        }
    }
    return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
}`,
    java: `public String minWindow(String s, String t) {
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    int missing = t.length(), left = 0, start = 0, best = Integer.MAX_VALUE;
    for (int r = 0; r < s.length(); r++) {
        if (need[s.charAt(r)]-- > 0) missing--;
        while (missing == 0) {
            if (r - left + 1 < best) { best = r - left + 1; start = left; }
            if (++need[s.charAt(left++)] > 0) missing++;
        }
    }
    return best == Integer.MAX_VALUE ? "" : s.substring(start, start + best);
}`,
    python: `from collections import Counter
def min_window(s: str, t: str) -> str:
    need = Counter(t)
    missing = len(t)
    left = start = 0
    best = float('inf')
    for r, c in enumerate(s):
        if need[c] > 0:
            missing -= 1
        need[c] -= 1
        while missing == 0:
            if r - left + 1 < best:
                best = r - left + 1
                start = left
            need[s[left]] += 1
            if need[s[left]] > 0:
                missing += 1
            left += 1
    return "" if best == float('inf') else s[start:start + best]`,
    javascript: `function minWindow(s, t) {
  const need = new Array(128).fill(0);
  for (const c of t) need[c.charCodeAt(0)]++;
  let missing = t.length, left = 0, start = 0, best = Infinity;
  for (let r = 0; r < s.length; r++) {
    if (need[s.charCodeAt(r)]-- > 0) missing--;
    while (missing === 0) {
      if (r - left + 1 < best) { best = r - left + 1; start = left; }
      if (++need[s.charCodeAt(left++)] > 0) missing++;
    }
  }
  return best === Infinity ? "" : s.slice(start, start + best);
}`,
    dryHeaders: ['right', 'missing', 'left', 'best'],
    dryRows: [
      ['5 (C)', '0', '0', '"ADOBEC" (6)'],
      ['10 (A)', '0', '5', '"CODEBA" (6)'],
      ['12 (C)', '0', '9', '"BANC" (4)'],
    ],
    drySummary: 'Both pointers traverse s at most once → O(|s| + |t|).',
    edgeCases: ['t longer than s → ""', 't has duplicate chars like "AA"'],
    mistakes: ['Not tracking duplicate counts in t (using a Set instead of frequency counts).'],
    followUps: ['What if s has millions of irrelevant chars? Store filtered `(index, char)` pairs for chars in t.'],
    patterns: ['Sliding Window', 'Frequency Map'],
  }),

  buildStringProblem({
    id: 'str-faang-4',
    order: 204,
    title: 'Group Anagrams',
    subtopic: 'Hashing & Grouping',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/group-anagrams/',
    tags: ['String', 'Hash Map', 'Sorting'],
    companies: ['Amazon', 'Meta', 'Google', 'Apple'],
    summary: 'Given an array of strings strs, group the anagrams together in any order.',
    given: 'An array of lowercase strings.',
    find: 'List of grouped anagram lists.',
    constraints: ['1 <= strs.length <= 10^4', '0 <= strs[i].length <= 100'],
    exampleIn: 'strs = ["eat","tea","tan","ate","nat","bat"]',
    exampleOut: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
    exampleExp: 'Words with identical character frequencies share the same canonical key.',
    bruteIntuition: 'Compare every pair of strings for anagram equivalence in O(N² · K).',
    bruteTime: 'O(N² · K)',
    bruteSpace: 'O(N · K)',
    bruteCpp: `// Pairwise comparison of frequency arrays`,
    optIntuition: 'Map each string to a canonical key: either its sorted form O(K log K) or a 26-char frequency signature O(K).',
    optLogic: 'Compute a delimited frequency key `"1#0#2..."` in O(K) per string and group into `unordered_map<string, vector<string>>`.',
    optAlgo: ['For each word, count 26 letter frequencies', 'Encode counts as canonical string key', 'Append word to map[key]'],
    optTime: 'O(N · K)',
    optSpace: 'O(N · K)',
    cpp: `vector<vector<string>> groupAnagrams(const vector<string>& strs) {
    unordered_map<string, vector<string>> mp;
    for (const string& s : strs) {
        int cnt[26] = {0};
        for (char c : s) cnt[c - 'a']++;
        string key;
        for (int i = 0; i < 26; i++) key += to_string(cnt[i]) + '#';
        mp[key].push_back(s);
    }
    vector<vector<string>> res;
    for (auto& [k, v] : mp) res.push_back(move(v));
    return res;
}`,
    java: `public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> mp = new HashMap<>();
    for (String s : strs) {
        int[] cnt = new int[26];
        for (char c : s.toCharArray()) cnt[c - 'a']++;
        StringBuilder sb = new StringBuilder();
        for (int x : cnt) sb.append(x).append('#');
        mp.computeIfAbsent(sb.toString(), k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(mp.values());
}`,
    python: `from collections import defaultdict
def group_anagrams(strs: list[str]) -> list[list[str]]:
    mp = defaultdict(list)
    for s in strs:
        cnt = [0] * 26
        for c in s:
            cnt[ord(c) - ord('a')] += 1
        mp[tuple(cnt)].append(s)
    return list(mp.values())`,
    javascript: `function groupAnagrams(strs) {
  const mp = new Map();
  for (const s of strs) {
    const cnt = new Array(26).fill(0);
    for (const c of s) cnt[c.charCodeAt(0) - 97]++;
    const key = cnt.join('#');
    if (!mp.has(key)) mp.set(key, []);
    mp.get(key).push(s);
  }
  return [...mp.values()];
}`,
    dryHeaders: ['word', 'key', 'group'],
    dryRows: [
      ['"eat"', 'sorted "aet"', '["eat"]'],
      ['"tea"', 'sorted "aet"', '["eat","tea"]'],
      ['"tan"', 'sorted "ant"', '["tan"]'],
    ],
    drySummary: 'Frequency-key hashing avoids O(K log K) sorting per string.',
    edgeCases: ['Empty strings [""]', 'Single string'],
    mistakes: ['Omitting `#` delimiter in `"110"` vs `"1#10"` (11 vs 1,10).'],
    followUps: ['What if strings contain Unicode? Use sorted string or `map<char,int>` key.'],
    patterns: ['Hash Map', 'Counting Signature'],
  }),

  buildStringProblem({
    id: 'str-faang-5',
    order: 205,
    title: 'Valid Palindrome II (At Most One Deletion)',
    subtopic: 'Two Pointers',
    difficulty: 'Easy',
    sourceUrl: 'https://leetcode.com/problems/valid-palindrome-ii/',
    tags: ['String', 'Two Pointers', 'Greedy'],
    companies: ['Meta', 'Apple', 'Microsoft'],
    summary: 'Given a string s, return true if s can be a palindrome after deleting at most one character.',
    given: 'A lowercase string s.',
    find: 'Boolean indicating if s is a palindrome with ≤ 1 deletion.',
    constraints: ['1 <= s.length <= 10^5'],
    exampleIn: 's = "abca"',
    exampleOut: 'true',
    exampleExp: 'Deleting "c" (or "b") leaves "aba" or "aca".',
    bruteIntuition: 'Try deleting each of the n characters and check palindrome in O(n²).',
    bruteTime: 'O(n²)',
    bruteSpace: 'O(1)',
    bruteCpp: `// Delete index i for i=0..n-1 and check isPal`,
    optIntuition: 'Use two pointers from both ends. On the FIRST mismatch `s[l] != s[r]`, we must delete either `s[l]` or `s[r]`—check if `[l+1..r]` or `[l..r-1]` is a strict palindrome!',
    optLogic: 'At the first mismatch, branch once into `isPal(l+1, r) || isPal(l, r-1)`.',
    optAlgo: ['l = 0, r = n - 1', 'While l < r: if s[l] != s[r] return isPal(l+1, r) || isPal(l, r-1)', 'Return true'],
    optTime: 'O(n)',
    optSpace: 'O(1)',
    cpp: `bool isPal(const string& s, int l, int r) {
    while (l < r) if (s[l++] != s[r--]) return false;
    return true;
}
bool validPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) return isPal(s, l + 1, r) || isPal(s, l, r - 1);
        l++; r--;
    }
    return true;
}`,
    java: `boolean isPal(String s, int l, int r) {
    while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
    return true;
}
public boolean validPalindrome(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        if (s.charAt(l) != s.charAt(r)) return isPal(s, l + 1, r) || isPal(s, l, r - 1);
        l++; r--;
    }
    return true;
}`,
    python: `def valid_palindrome(s: str) -> bool:
    def is_pal(l: int, r: int) -> bool:
        while l < r:
            if s[l] != s[r]: return False
            l += 1; r -= 1
        return True
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return is_pal(l + 1, r) or is_pal(l, r - 1)
        l += 1; r -= 1
    return True`,
    javascript: `function validPalindrome(s) {
  const isPal = (l, r) => {
    while (l < r) if (s[l++] !== s[r--]) return false;
    return true;
  };
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return isPal(l + 1, r) || isPal(l, r - 1);
    l++; r--;
  }
  return true;
}`,
    dryHeaders: ['l', 'r', 's[l], s[r]', 'action'],
    dryRows: [
      ['0', '3', 'a, a', 'match → l=1, r=2'],
      ['1', '2', 'b, c', 'mismatch → check isPal(2,2) || isPal(1,1) → true'],
    ],
    drySummary: 'Only one mismatch branch is ever checked → strict O(n) time, O(1) space.',
    edgeCases: ['Already a palindrome', 'Mismatch at ends'],
    mistakes: ['Greedily picking only `l+1` without checking `r-1` (fails on `"aguokepatgbnvfqmgmlcupuufxoohdfpgjdmysgvhmvffcnqxjjxqncffvmhvgsymdjgpfdhooxfuupuculmgmqfvnbgtapekouga"`).'],
    followUps: ['What if K deletions are allowed? (Valid Palindrome III → Longest Palindromic Subsequence DP).'],
    patterns: ['Two Pointers'],
  }),

  buildStringProblem({
    id: 'str-faang-6',
    order: 206,
    title: 'Palindromic Substrings (Count All)',
    subtopic: 'Expand Around Center',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/palindromic-substrings/',
    tags: ['String', 'Two Pointers', 'DP'],
    companies: ['Meta', 'Google', 'Amazon'],
    summary: 'Given a string s, return the number of palindromic substrings in it.',
    given: 'A string s.',
    find: 'Total count of contiguous palindromic substrings (different start/end indices count separately).',
    constraints: ['1 <= s.length <= 1000'],
    exampleIn: 's = "aaa"',
    exampleOut: '6',
    exampleExp: '"a", "a", "a", "aa", "aa", "aaa" → 6 palindromic substrings.',
    bruteIntuition: 'Check all O(n²) substrings in O(n) → O(n³).',
    bruteTime: 'O(n³)',
    bruteSpace: 'O(1)',
    bruteCpp: `// Loop i, j and verify isPal(s, i, j)`,
    optIntuition: 'Expand around each of the 2n - 1 centers; every successful step `s[l] == s[r]` adds 1 to the palindrome count.',
    optLogic: 'Run `expand(i, i)` and `expand(i, i+1)` incrementing `cnt++` on each matching pair.',
    optAlgo: ['Init cnt = 0', 'For i = 0..n-1: cnt += countFrom(i, i) + countFrom(i, i+1)', 'Return cnt'],
    optTime: 'O(n²)',
    optSpace: 'O(1)',
    cpp: `int countSubstrings(const string& s) {
    int n = (int)s.size(), cnt = 0;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { cnt++; l--; r++; }
    };
    for (int i = 0; i < n; i++) { expand(i, i); expand(i, i + 1); }
    return cnt;
}`,
    java: `public int countSubstrings(String s) {
    int n = s.length(), cnt = 0;
    for (int i = 0; i < n; i++) {
        for (int[] p : new int[][]{{i, i}, {i, i + 1}}) {
            int l = p[0], r = p[1];
            while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) { cnt++; l--; r++; }
        }
    }
    return cnt;
}`,
    python: `def count_substrings(s: str) -> int:
    cnt = 0
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]:
                cnt += 1; l -= 1; r += 1
    return cnt`,
    javascript: `function countSubstrings(s) {
  let cnt = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { cnt++; l--; r++; }
  };
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return cnt;
}`,
    dryHeaders: ['center', 'palindromes found', 'total'],
    dryRows: [
      ['i=0', '"a" (0,0), "aa" (0,1)', '2'],
      ['i=1', '"a" (1,1), "aaa" (0,2), "aa" (1,2)', '5'],
      ['i=2', '"a" (2,2)', '6'],
    ],
    drySummary: 'Center expansion counts all palindromic substrings in O(n²) time and O(1) space.',
    edgeCases: ['Single character → 1'],
    mistakes: ['Deduplicating identical strings—different positions count as separate substrings!'],
    followUps: ['Solve in O(n) using Manacher’s Algorithm.'],
    patterns: ['Expand Around Center'],
  }),

  buildStringProblem({
    id: 'str-faang-7',
    order: 207,
    title: 'Longest Repeating Character Replacement',
    subtopic: 'Sliding Window',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
    tags: ['String', 'Sliding Window'],
    companies: ['Google', 'Amazon', 'Meta'],
    summary: 'Given uppercase string s and integer k, you can replace at most k characters with any uppercase letter. Find the longest substring containing the same letter.',
    given: 'Uppercase string s and integer k.',
    find: 'Max length of a uniform-character substring achievable with ≤ k replacements.',
    constraints: ['1 <= s.length <= 10^5', '0 <= k <= s.length'],
    exampleIn: 's = "AABABBA", k = 1',
    exampleOut: '4',
    exampleExp: 'Replace the one "A" in "ABBA" (or "B" in "AABA") to get 4.',
    bruteIntuition: 'Check all O(n²) substrings for `(len - maxFreq) <= k`.',
    bruteTime: 'O(n²)',
    bruteSpace: 'O(1)',
    bruteCpp: `// Loop i..j and check (j - i + 1) - maxFreq <= k`,
    optIntuition: 'A window `[left, right]` is valid iff `windowLen - maxFreq <= k` (we replace everything except the most frequent char). We don’t even need to decrement `maxFreq` on shrink!',
    optLogic: 'Track `freq[26]` and `maxFreq`. When `(right - left + 1) - maxFreq > k`, shrink `left++` by 1.',
    optAlgo: ['Expand right, increment freq[s[right]], update maxFreq', 'If (right - left + 1) - maxFreq > k, decrement freq[s[left++]]', 'Update ans = max(ans, right - left + 1)'],
    optTime: 'O(n)',
    optSpace: 'O(1) (26 letters)',
    cpp: `int characterReplacement(const string& s, int k) {
    int freq[26] = {0}, left = 0, maxF = 0, ans = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        maxF = max(maxF, ++freq[s[right] - 'A']);
        if ((right - left + 1) - maxF > k) {
            freq[s[left++] - 'A']--;
        }
        ans = max(ans, right - left + 1);
    }
    return ans;
}`,
    java: `public int characterReplacement(String s, int k) {
    int[] freq = new int[26];
    int left = 0, maxF = 0, ans = 0;
    for (int r = 0; r < s.length(); r++) {
        maxF = Math.max(maxF, ++freq[s.charAt(r) - 'A']);
        if ((r - left + 1) - maxF > k) freq[s.charAt(left++) - 'A']--;
        ans = Math.max(ans, r - left + 1);
    }
    return ans;
}`,
    python: `def character_replacement(s: str, k: int) -> int:
    freq = [0] * 26
    left = max_f = ans = 0
    for r, ch in enumerate(s):
        idx = ord(ch) - 65
        freq[idx] += 1
        max_f = max(max_f, freq[idx])
        if (r - left + 1) - max_f > k:
            freq[ord(s[left]) - 65] -= 1
            left += 1
        ans = max(ans, r - left + 1)
    return ans`,
    javascript: `function characterReplacement(s, k) {
  const freq = new Array(26).fill(0);
  let left = 0, maxF = 0, ans = 0;
  for (let r = 0; r < s.length; r++) {
    maxF = Math.max(maxF, ++freq[s.charCodeAt(r) - 65]);
    if (r - left + 1 - maxF > k) freq[s.charCodeAt(left++) - 65]--;
    ans = Math.max(ans, r - left + 1);
  }
  return ans;
}`,
    dryHeaders: ['right', 'window', 'maxF', 'ans'],
    dryRows: [
      ['3', '"AABA"', '3', '4'],
      ['4', '"AABAB" -> shrink "ABAB"', '3', '4'],
    ],
    drySummary: 'Non-shrinking max window stays O(n) without rescanning the 26-char array.',
    edgeCases: ['k = 0 (longest consecutive identical chars)', 'k >= n → n'],
    mistakes: ['Recomputing max(freq) on every shrink unnecessarily.'],
    followUps: ['Why is not decrementing `maxF` still correct? Because `ans` only grows when a LARGER `maxF` appears!'],
    patterns: ['Sliding Window'],
  }),

  buildStringProblem({
    id: 'str-faang-8',
    order: 208,
    title: 'Find All Anagrams in a String',
    subtopic: 'Fixed Sliding Window',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
    tags: ['String', 'Sliding Window', 'Hashing'],
    companies: ['Meta', 'Amazon', 'Microsoft'],
    summary: 'Given strings s and p, return an array of all the start indices of p’s anagrams in s.',
    given: 'Lowercase strings s and p.',
    find: 'All start indices i where s[i..i+|p|-1] is an anagram of p.',
    constraints: ['1 <= s.length, p.length <= 3 * 10^4'],
    exampleIn: 's = "cbaebabacd", p = "abc"',
    exampleOut: '[0, 6]',
    exampleExp: '"cba" at 0 and "bac" at 6 are anagrams of "abc".',
    bruteIntuition: 'Sort every substring of length |p| in O(N · K log K).',
    bruteTime: 'O(N · K log K)',
    bruteSpace: 'O(K)',
    bruteCpp: `// Sort p and each window of size |p|`,
    optIntuition: 'Slide a fixed window of size |p| over s, maintaining a 26-element frequency vector.',
    optLogic: 'Compare `win[26] == need[26]` in O(26) = O(1) at each step.',
    optAlgo: ['Build need[26] from p', 'Slide window of size |p| across s updating win[26]', 'If win == need, push start index i - |p| + 1'],
    optTime: 'O(N)',
    optSpace: 'O(1)',
    cpp: `vector<int> findAnagrams(const string& s, const string& p) {
    vector<int> res;
    if (s.size() < p.size()) return res;
    vector<int> need(26, 0), win(26, 0);
    for (char c : p) need[c - 'a']++;
    int k = (int)p.size();
    for (int i = 0; i < (int)s.size(); i++) {
        win[s[i] - 'a']++;
        if (i >= k) win[s[i - k] - 'a']--;
        if (win == need) res.push_back(i - k + 1);
    }
    return res;
}`,
    java: `public List<Integer> findAnagrams(String s, String p) {
    List<Integer> res = new ArrayList<>();
    if (s.length() < p.length()) return res;
    int[] need = new int[26], win = new int[26];
    for (char c : p.toCharArray()) need[c - 'a']++;
    int k = p.length();
    for (int i = 0; i < s.length(); i++) {
        win[s.charAt(i) - 'a']++;
        if (i >= k) win[s.charAt(i - k) - 'a']--;
        if (Arrays.equals(win, need)) res.add(i - k + 1);
    }
    return res;
}`,
    python: `def find_anagrams(s: str, p: str) -> list[int]:
    if len(s) < len(p): return []
    need, win, res = [0]*26, [0]*26, []
    for c in p: need[ord(c) - 97] += 1
    k = len(p)
    for i, c in enumerate(s):
        win[ord(c) - 97] += 1
        if i >= k: win[ord(s[i - k]) - 97] -= 1
        if win == need: res.append(i - k + 1)
    return res`,
    javascript: `function findAnagrams(s, p) {
  if (s.length < p.length) return [];
  const need = new Array(26).fill(0), win = new Array(26).fill(0), res = [];
  for (const c of p) need[c.charCodeAt(0) - 97]++;
  const k = p.length;
  for (let i = 0; i < s.length; i++) {
    win[s.charCodeAt(i) - 97]++;
    if (i >= k) win[s.charCodeAt(i - k) - 97]--;
    if (i >= k - 1 && win.every((v, idx) => v === need[idx])) res.push(i - k + 1);
  }
  return res;
}`,
    dryHeaders: ['i', 'window', 'match?'],
    dryRows: [
      ['2', '"cba"', 'true → push 0'],
      ['8', '"bac"', 'true → push 6'],
    ],
    drySummary: 'Fixed-size sliding window compares 26-int arrays in O(1) per character.',
    edgeCases: ['|s| < |p| → []'],
    mistakes: ['Not checking `s.size() < p.size()` first.'],
    followUps: ['Permutation in String (LC 567) uses this exact same template returning `true` on first match!'],
    patterns: ['Fixed Sliding Window'],
  }),

  buildStringProblem({
    id: 'str-faang-9',
    order: 209,
    title: 'String Compression (In-Place Run-Length Encoding)',
    subtopic: 'Two Pointers',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/string-compression/',
    tags: ['String', 'Two Pointers'],
    companies: ['Microsoft', 'Amazon', 'Apple'],
    summary: 'Compress an array of characters in-place using run-length encoding (`["a","a","b"]` → `["a","2","b"]`) and return the new length.',
    given: 'Character array `chars` modified in-place.',
    find: 'New compressed length (use O(1) extra space).',
    constraints: ['1 <= chars.length <= 2000'],
    exampleIn: 'chars = ["a","a","b","b","c","c","c"]',
    exampleOut: '6 (["a","2","b","2","c","3"])',
    exampleExp: 'Groups of length 1 are NOT followed by "1"; multi-digit counts are split into characters.',
    bruteIntuition: 'Build a new string and copy it back in O(n) extra space.',
    bruteTime: 'O(n)',
    bruteSpace: 'O(n)',
    bruteCpp: `// Append to a separate string then overwrite chars`,
    optIntuition: 'Use a `read` pointer to count consecutive runs and a `write` pointer to overwrite `chars` in-place.',
    optLogic: 'Since compressed length is always ≤ original length, `write` never overtakes `read`.',
    optAlgo: ['write = 0, i = 0', 'Count run length while j < n && chars[j] == chars[i]', 'Write chars[i], and if count > 1 write digits of to_string(count)'],
    optTime: 'O(n)',
    optSpace: 'O(1)',
    cpp: `int compress(vector<char>& chars) {
    int write = 0, i = 0, n = (int)chars.size();
    while (i < n) {
        int j = i;
        while (j < n && chars[j] == chars[i]) j++;
        chars[write++] = chars[i];
        if (j - i > 1) {
            for (char d : to_string(j - i)) chars[write++] = d;
        }
        i = j;
    }
    return write;
}`,
    java: `public int compress(char[] chars) {
    int write = 0, i = 0, n = chars.length;
    while (i < n) {
        int j = i;
        while (j < n && chars[j] == chars[i]) j++;
        chars[write++] = chars[i];
        if (j - i > 1) {
            for (char d : String.valueOf(j - i).toCharArray()) chars[write++] = d;
        }
        i = j;
    }
    return write;
}`,
    python: `def compress(chars: list[str]) -> int:
    write = i = 0
    n = len(chars)
    while i < n:
        j = i
        while j < n and chars[j] == chars[i]:
            j += 1
        chars[write] = chars[i]; write += 1
        if j - i > 1:
            for d in str(j - i):
                chars[write] = d; write += 1
        i = j
    return write`,
    javascript: `function compress(chars) {
  let write = 0, i = 0, n = chars.length;
  while (i < n) {
    let j = i;
    while (j < n && chars[j] === chars[i]) j++;
    chars[write++] = chars[i];
    if (j - i > 1) {
      for (const d of String(j - i)) chars[write++] = d;
    }
    i = j;
  }
  return write;
}`,
    dryHeaders: ['i..j', 'char', 'count', 'write'],
    dryRows: [
      ['0..2', 'a', '2', '2 ("a2")'],
      ['2..4', 'b', '2', '4 ("b2")'],
      ['4..7', 'c', '3', '6 ("c3")'],
    ],
    drySummary: 'Two pointers compress runs in-place in O(n) time and O(1) space.',
    edgeCases: ['Count >= 10 (e.g., 12 → "1", "2")', 'All unique chars'],
    mistakes: ['Writing "1" when run length is 1.'],
    followUps: ['How to decode a compressed string when digits can be arbitrary?'],
    patterns: ['Two Pointers', 'In-Place'],
  }),

  buildStringProblem({
    id: 'str-faang-10',
    order: 210,
    title: 'Decode String (Nested Brackets 3[a2[c]])',
    subtopic: 'Stack & Recursion',
    difficulty: 'Medium',
    sourceUrl: 'https://leetcode.com/problems/decode-string/',
    tags: ['String', 'Stack', 'Recursion'],
    companies: ['Google', 'Meta', 'Amazon', 'Bloomberg'],
    summary: 'Given an encoded string like `3[a2[c]]`, return its decoded string `accaccacc`.',
    given: 'Encoded string s with nested `k[encoded_string]` patterns.',
    find: 'Fully decoded string.',
    constraints: ['1 <= s.length <= 30', '1 <= k <= 300'],
    exampleIn: 's = "3[a2[c]]"',
    exampleOut: '"accaccacc"',
    exampleExp: 'Innermost `2[c]` → `"cc"`, then `3["acc"]` → `"accaccacc"`.',
    bruteIntuition: 'Repeatedly find innermost `[...]` and expand in O(output²).',
    bruteTime: 'O(N · output)',
    bruteSpace: 'O(output)',
    bruteCpp: `// Regex/loop innermost bracket expansion`,
    optIntuition: 'Push `(prevString, repeatCount)` onto a Stack whenever `[` is seen; on `]`, pop and append `curString * repeatCount` to `prevString`.',
    optLogic: 'Single linear pass using two stacks (`countSt`, `strSt`) handles arbitrary nesting depth cleanly.',
    optAlgo: ['Build num on digits', 'On "[": push num & curStr, reset both', 'On "]": pop k & prev, curStr = prev + repeat(curStr, k)', 'On letter: curStr += ch'],
    optTime: 'O(output length)',
    optSpace: 'O(output length)',
    cpp: `string decodeString(const string& s) {
    stack<int> counts;
    stack<string> strs;
    string cur = "";
    int k = 0;
    for (char c : s) {
        if (isdigit(c)) k = k * 10 + (c - '0');
        else if (c == '[') { counts.push(k); strs.push(cur); cur = ""; k = 0; }
        else if (c == ']') {
            int rep = counts.top(); counts.pop();
            string prev = strs.top(); strs.pop();
            while (rep--) prev += cur;
            cur = prev;
        } else cur += c;
    }
    return cur;
}`,
    java: `public String decodeString(String s) {
    Deque<Integer> counts = new ArrayDeque<>();
    Deque<StringBuilder> strs = new ArrayDeque<>();
    StringBuilder cur = new StringBuilder();
    int k = 0;
    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) k = k * 10 + (c - '0');
        else if (c == '[') { counts.push(k); strs.push(cur); cur = new StringBuilder(); k = 0; }
        else if (c == ']') {
            int rep = counts.pop();
            StringBuilder prev = strs.pop();
            while (rep-- > 0) prev.append(cur);
            cur = prev;
        } else cur.append(c);
    }
    return cur.toString();
}`,
    python: `def decode_string(s: str) -> str:
    st, cur, k = [], "", 0
    for c in s:
        if c.isdigit():
            k = k * 10 + int(c)
        elif c == '[':
            st.append((cur, k)); cur, k = "", 0
        elif c == ']':
            prev, rep = st.pop()
            cur = prev + cur * rep
        else:
            cur += c
    return cur`,
    javascript: `function decodeString(s) {
  const st = [];
  let cur = "", k = 0;
  for (const c of s) {
    if (c >= '0' && c <= '9') k = k * 10 + Number(c);
    else if (c === '[') { st.push([cur, k]); cur = ""; k = 0; }
    else if (c === ']') {
      const [prev, rep] = st.pop();
      cur = prev + cur.repeat(rep);
    } else cur += c;
  }
  return cur;
}`,
    dryHeaders: ['char', 'stack', 'cur'],
    dryRows: [
      ['3[', '[( "", 3)]', '""'],
      ['a2[', '[("",3), ("a",2)]', '""'],
      ['c]', '[("",3)]', '"acc"'],
      [']', '[]', '"accaccacc"'],
    ],
    drySummary: 'Stack stores outer context before entering each `[...]` frame.',
    edgeCases: ['Multi-digit k like `100[leetcode]`'],
    mistakes: ['Assuming k is always a single digit instead of `k = k * 10 + digit`.'],
    followUps: ['Solve using recursive descent parsing with a shared index pointer.'],
    patterns: ['Stack', 'Parsing'],
  }),
];
