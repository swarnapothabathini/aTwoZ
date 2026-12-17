import type { Problem } from '../../types/dsa';

export const STRIVER_STEPS_5_TO_10: Problem[] = [
  {
    id: 'a2z-5-1',
    order: 1,
    title: 'Reverse Words in a String',
    topicId: 'strings',
    subtopic: 'Basic Strings',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/reverse-words-in-a-string/',
    tags: ['Strings', 'Two Pointers'],
    prerequisites: ['strings'],
    statement: {
      summary: {
        en: 'Given a string s containing words separated by spaces, reverse the order of words and remove leading, trailing, and extra spaces.',
        te: 'ఖాళీలతో (spaces) వేరు చేయబడిన పదాల string s ఇచ్చినప్పుడు, పదాల క్రమాన్ని తిరగరాసి అదనపు spaces ను తొలగించండి.',
      },
      given: { en: 'String s of length N.', te: 'N పొడవు గల string s.' },
      find: { en: 'Single-space separated string with words in reverse order.', te: 'తిరగరాసిన పదాలతో కూడిన string.' },
      inputFormat: 's = "  hello world  "',
      outputFormat: '"world hello"',
      constraints: ['1 <= s.length <= 10^4'],
      examples: [
        {
          input: 's = "the sky is blue"',
          output: '"blue is sky the"',
          explanation: { en: 'Words reversed from end to start.', te: 'చివరి నుండి మొదటి వరకు పదాలు తిరగరాయబడ్డాయి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Extract all words into a vector and concatenate them in reverse.', te: 'అన్ని పదాలను vector లోకి తీసుకుని వెనుక నుండి కలపండి.' },
        logic: { en: 'Use stringstream or manual scan to collect words, then join from back.', te: 'పదాలను సేకరించి వెనుక నుండి join చేయండి.' },
        algorithm: ['Split words skipping spaces', 'Join from last word to first'],
        cppCode: `string reverseWordsBrute(string s) {
    stringstream ss(s);
    vector<string> words;
    string w;
    while (ss >> w) words.push_back(w);
    string res;
    for (int i = (int)words.size() - 1; i >= 0; i--) {
        res += words[i];
        if (i > 0) res += ' ';
    }
    return res;
}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        limitations: { en: 'Uses O(n) extra space for word list.', te: 'పదాల list కోసం O(n) అదనపు space తీసుకుంటుంది.' },
      },
      betterNote: {
        en: 'In-place two-pointer reversal in C++ optimizes auxiliary space to O(1).',
        te: 'C++ లో in-place reversal ద్వారా O(1) space సాధించవచ్చు.',
      },
      optimal: {
        intuition: { en: 'Reverse the entire string, then reverse each individual word while compacting extra spaces.', te: 'మొత్తం string ను reverse చేసి, ఆపై ప్రతి పదాన్ని విడిగా reverse చేయండి.' },
        logic: { en: 'Reverse whole string, then use read/write pointers to copy each word and reverse it in-place.', te: 'Read/write pointers తో spaces తగ్గించి ప్రతి పదాన్ని reverse చేయండి.' },
        algorithm: ['Reverse whole s', 'Use idx=0 write pointer; for each word, copy & reverse word in-place', 'Resize s to idx'],
        cppCode: `string reverseWords(string s) {
    reverse(s.begin(), s.end());
    int n = s.size(), idx = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == ' ') continue;
        if (idx != 0) s[idx++] = ' ';
        int start = idx;
        while (i < n && s[i] != ' ') s[idx++] = s[i++];
        reverse(s.begin() + start, s.begin() + idx);
    }
    s.resize(idx);
    return s;
}`,
        codeByLang: {
          cpp: `string reverseWords(string s) {
    reverse(s.begin(), s.end());
    int n = s.size(), idx = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == ' ') continue;
        if (idx != 0) s[idx++] = ' ';
        int start = idx;
        while (i < n && s[i] != ' ') s[idx++] = s[i++];
        reverse(s.begin() + start, s.begin() + idx);
    }
    s.resize(idx);
    return s;
}`,
          java: `public String reverseWords(String s) {
    String[] parts = s.trim().split("\\\\s+");
    StringBuilder sb = new StringBuilder();
    for (int i = parts.length - 1; i >= 0; i--) {
        sb.append(parts[i]);
        if (i > 0) sb.append(" ");
    }
    return sb.toString();
}`,
          python: `def reverseWords(s: str) -> str:
    return " ".join(reversed(s.split()))`,
          javascript: `function reverseWords(s) {
  return s.trim().split(/\\s+/).reverse().join(' ');
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Double reversal restores character order inside each word while reversing word order globally.', te: 'రెండుసార్లు reverse చేయడం వల్ల పదాల క్రమం మారి, పదంలోని అక్షరాలు సరిగ్గా ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (idx != 0) s[idx++] = \' \';', explanation: { en: 'Adds a single space before every word except the first.', te: 'మొదటి పదం తప్ప మిగతా వాటి ముందు ఒకే ఒక space ఉంచుతుంది.' } },
      { line: 's.resize(idx);', explanation: { en: 'Trims trailing unused characters.', te: 'చివరలో మిగిలిన అదనపు అక్షరాలను కత్తిరిస్తుంది.' } },
    ],
    dryRun: {
      input: 's = "  hi all "',
      headers: ['Step', 'Action', 's (prefix)'],
      rows: [
        ['1', 'Reverse all', '" lla ih  "'],
        ['2', 'Word 1 "lla" → reverse', '"all"'],
        ['3', 'Space + Word 2 "ih" → reverse', '"all hi"'],
      ],
      summary: { en: 'Returns "all hi" in O(1) extra space.', te: 'O(1) space లో "all hi" వస్తుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each character is visited at most 3 times (global reverse, copy, word reverse).', te: 'ప్రతి అక్షరం గరిష్టంగా 3 సార్లు మాత్రమే ప్రాసెస్ అవుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Modified in-place inside `s`.', te: '`s` లోపలే మార్పులు చేయబడ్డాయి.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Only spaces or single word with leading/trailing spaces.', te: 'కేవలం spaces లేదా ముందు/వెనుక spaces.' }],
      commonMistakes: [{ en: 'Leaving a trailing space at the end.', te: 'చివరలో అదనపు space వదిలేయడం.' }],
      observations: [{ en: 'Double-reversal is a classic in-place array/string rotation trick.', te: 'Double-reversal అనేది rotation లో కూడా వాడే ముఖ్యమైన trick.' }],
      relatedPatterns: ['Rotate Array', 'Valid Palindrome'],
      followUps: [{ en: 'How would you do it in Java/Python where strings are immutable? O(n) space is mandatory there.', te: 'Immutable strings ఉన్న భాషల్లో O(n) space తప్పనిసరి.' }],
    },
    relatedProblemIds: ['a2z-10-1'],
  },

  {
    id: 'a2z-6-1',
    order: 1,
    title: 'Middle of the Linked List',
    topicId: 'linked-list',
    subtopic: 'Medium Problems on LL',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/',
    tags: ['Linked List', 'Two Pointers'],
    prerequisites: ['linked-list'],
    statement: {
      summary: {
        en: 'Given the head of a singly linked list, return the middle node. If there are two middle nodes (even length), return the second middle node.',
        te: 'Singly linked list యొక్క head ఇచ్చినప్పుడు, మధ్య node ను return చేయండి. సరి సంఖ్యలో nodes ఉంటే రెండవ మధ్య node ను ఇవ్వండి.',
      },
      given: { en: 'Head of a singly linked list.', te: 'Singly linked list యొక్క head.' },
      find: { en: 'Pointer to the middle node.', te: 'మధ్య node యొక్క pointer.' },
      inputFormat: '1 -> 2 -> 3 -> 4 -> 5',
      outputFormat: 'Node(3)',
      constraints: ['1 <= number of nodes <= 100'],
      examples: [
        {
          input: '1 -> 2 -> 3 -> 4 -> 5 -> 6',
          output: 'Node(4)',
          explanation: { en: 'Two middle nodes 3 and 4; return the second one (4).', te: '3 మరియు 4 లలో రెండవదైన 4 return చేయబడుతుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Count total nodes N in pass 1, then walk N/2 steps in pass 2.', te: 'మొదటిసారి మొత్తం nodes N లెక్కించి, రెండవసారి N/2 అడుగులు ముందుకు వెళ్ళండి.' },
        logic: { en: 'Two passes over the list.', te: 'List పై రెండుసార్లు ప్రయాణించాలి.' },
        algorithm: ['Count N', 'Walk N/2 steps from head and return'],
        cppCode: `ListNode* middleNodeBrute(ListNode* head) {
    int n = 0;
    ListNode* cur = head;
    while (cur) { n++; cur = cur->next; }
    cur = head;
    for (int i = 0; i < n / 2; i++) cur = cur->next;
    return cur;
}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Requires two passes.', te: 'రెండు passes అవసరం.' },
      },
      betterNote: {
        en: 'Tortoise & Hare (Slow/Fast pointers) finds the middle in a single pass.',
        te: 'Slow & Fast pointers ఒక్కే pass లో మధ్య node ను కనుగొంటాయి.',
      },
      optimal: {
        intuition: { en: 'When `fast` moves 2 steps for every 1 step of `slow`, when `fast` reaches the end, `slow` is at the exact middle!', te: '`fast` 2 అడుగులు, `slow` 1 అడుగు వేస్తే `fast` చివరకు చేరినప్పుడు `slow` మధ్యలో ఉంటుంది!' },
        logic: { en: 'Initialize `slow = head, fast = head`. Loop `while (fast && fast->next)`.', te: '`fast && fast->next` ఉన్నంతవరకు `slow` 1, `fast` 2 అడుగులు జరపండి.' },
        algorithm: ['slow = head, fast = head', 'while (fast && fast->next): slow = slow->next; fast = fast->next->next', 'return slow'],
        cppCode: `ListNode* middleNode(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
        codeByLang: {
          cpp: `ListNode* middleNode(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
          java: `public ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`,
          python: `def middleNode(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
          javascript: `function middleNode(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'After k steps, fast is at index 2k and slow is at index k. When 2k >= n-1, k = floor(n/2).', te: 'k దశల తర్వాత fast 2k వద్ద, slow k వద్ద ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'while (fast != nullptr && fast->next != nullptr)', explanation: { en: 'Must check `fast != nullptr` first so `fast->next` never dereferences null.', te: '`fast` null కాదని ముందు తనిఖీ చేస్తాము.' } },
    ],
    dryRun: {
      input: '1 -> 2 -> 3 -> 4 -> 5',
      headers: ['Step', 'slow', 'fast'],
      rows: [
        ['0', '1', '1'],
        ['1', '2', '3'],
        ['2', '3', '5 (fast->next == null, stop)'],
      ],
      summary: { en: 'Returns Node(3).', te: 'Node(3) return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass of n/2 iterations.', te: 'n/2 iterations తో ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Two pointers only.', te: 'రెండు pointers మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single node list → returns head.', te: 'ఒకే node ఉంటే head నే return చేస్తుంది.' }],
      commonMistakes: [{ en: 'Checking `fast->next != nullptr` before `fast != nullptr`.', te: '`fast != nullptr` కంటే ముందు `fast->next` రాయడం.' }],
      observations: [{ en: 'For returning the FIRST middle in even-length lists, initialize `fast = head->next`.', te: 'మొదటి మధ్య node కావాలంటే `fast = head->next` తో మొదలుపెట్టండి.' }],
      relatedPatterns: ['Detect Cycle in LL', 'Palindrome LL', 'Delete Middle Node'],
      followUps: [{ en: 'How to delete the middle node? Maintain `prev` or start `fast` two steps ahead.', te: 'మధ్య node ను ఎలా delete చేయాలి?' }],
    },
    relatedProblemIds: ['int-4'],
  },

  {
    id: 'a2z-7-1',
    order: 1,
    title: 'Subsets (Power Set)',
    topicId: 'recursion',
    subtopic: 'Subsequences Pattern',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/subsets/',
    tags: ['Recursion', 'Backtracking', 'Bit Manipulation'],
    prerequisites: ['recursion'],
    statement: {
      summary: {
        en: 'Given an integer array nums of unique elements, return all possible subsets (the power set).',
        te: 'వేర్వేరు పూర్ణాంకాలు గల array nums ఇచ్చినప్పుడు, సాధ్యమయ్యే అన్ని subsets (power set) ను return చేయండి.',
      },
      given: { en: 'Unique integer array nums.', te: 'Unique integers array nums.' },
      find: { en: 'All 2^n subsets.', te: 'మొత్తం 2^n subsets.' },
      inputFormat: 'nums = [1, 2, 3]',
      outputFormat: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]',
      constraints: ['1 <= nums.length <= 10'],
      examples: [
        {
          input: 'nums = [1, 2]',
          output: '[[], [1], [2], [1, 2]]',
          explanation: { en: 'Each element can either be included or excluded.', te: 'ప్రతి element ను తీసుకోవచ్చు లేదా వదిలేయవచ్చు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Iteratively clone existing subsets and append each new number.', te: 'ఇప్పటికే ఉన్న subsets ను copy చేసి వాటికి కొత్త సంఖ్యను కలపండి.' },
        logic: { en: 'Start with `[[]]`; for each num, duplicate every subset and add num.', te: '`[[]]` తో మొదలుపెట్టి ప్రతి సంఖ్యకు subsets రెట్టింపు చేయండి.' },
        algorithm: ['ans = [[]]', 'For x in nums: for each existing subset, push copy + x'],
        cppCode: `vector<vector<int>> subsetsIterative(vector<int>& nums) {
    vector<vector<int>> ans = {{}};
    for (int x : nums) {
        int sz = ans.size();
        for (int i = 0; i < sz; i++) {
            vector<int> copy = ans[i];
            copy.push_back(x);
            ans.push_back(copy);
        }
    }
    return ans;
}`,
        timeComplexity: 'O(n · 2^n)',
        spaceComplexity: 'O(n · 2^n)',
      },
      betterNote: {
        en: 'Since there are 2^n subsets of average size n/2, O(n · 2^n) is already optimal.',
        te: 'మొత్తం 2^n subsets ఉంటాయి కాబట్టి O(n · 2^n) optimal.',
      },
      optimal: {
        intuition: { en: 'Use Pick / Not-Pick recursion with backtracking to build subsets cleanly.', te: 'Pick / Not-Pick recursion మరియు backtracking ద్వారా అన్ని subsets ను నిర్మించండి.' },
        logic: { en: 'At index `i`, push `nums[i]` and recurse `i+1`, then `pop_back()` and recurse `i+1`.', te: 'Index `i` వద్ద `nums[i]` ని చేర్చి, తర్వాత `pop_back()` చేసి ముందుకు వెళ్ళండి.' },
        algorithm: ['Base: if i == n, ans.push_back(curr); return', 'Pick nums[i] & recurse', 'Pop & recurse (Not Pick)'],
        cppCode: `void dfs(int i, vector<int>& nums, vector<int>& curr, vector<vector<int>>& ans) {
    if (i == (int)nums.size()) {
        ans.push_back(curr);
        return;
    }
    curr.push_back(nums[i]);
    dfs(i + 1, nums, curr, ans);
    curr.pop_back();
    dfs(i + 1, nums, curr, ans);
}

vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> curr;
    dfs(0, nums, curr, ans);
    return ans;
}`,
        codeByLang: {
          cpp: `void dfs(int i, vector<int>& nums, vector<int>& curr, vector<vector<int>>& ans) {
    if (i == (int)nums.size()) {
        ans.push_back(curr);
        return;
    }
    curr.push_back(nums[i]);
    dfs(i + 1, nums, curr, ans);
    curr.pop_back();
    dfs(i + 1, nums, curr, ans);
}

vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> curr;
    dfs(0, nums, curr, ans);
    return ans;
}`,
          java: `public List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    dfs(0, nums, new ArrayList<>(), ans);
    return ans;
}
private void dfs(int i, int[] nums, List<Integer> curr, List<List<Integer>> ans) {
    if (i == nums.length) { ans.add(new ArrayList<>(curr)); return; }
    curr.add(nums[i]);
    dfs(i + 1, nums, curr, ans);
    curr.remove(curr.size() - 1);
    dfs(i + 1, nums, curr, ans);
}`,
          python: `def subsets(nums: list[int]) -> list[list[int]]:
    ans, curr = [], []
    def dfs(i: int) -> None:
        if i == len(nums):
            ans.append(curr[:])
            return
        curr.append(nums[i])
        dfs(i + 1)
        curr.pop()
        dfs(i + 1)
    dfs(0)
    return ans`,
          javascript: `function subsets(nums) {
  const ans = [], curr = [];
  function dfs(i) {
    if (i === nums.length) { ans.push([...curr]); return; }
    curr.push(nums[i]);
    dfs(i + 1);
    curr.pop();
    dfs(i + 1);
  }
  dfs(0);
  return ans;
}`,
        },
        timeComplexity: 'O(n · 2^n)',
        spaceComplexity: 'O(n) auxiliary stack',
        correctnessProof: { en: 'Binary decision tree of depth n has 2^n leaves corresponding 1-to-1 with all subsets.', te: 'n లోతు గల binary tree లో 2^n leaves ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'curr.pop_back();', explanation: { en: 'Restores `curr` before exploring the Not-Pick branch.', te: 'Not-Pick మార్గానికి వెళ్ళే ముందు `curr` ను పాత స్థితికి తెస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [1, 2]',
      headers: ['Call', 'curr', 'Action'],
      rows: [
        ['dfs(0)', '[]', 'Pick 1 → dfs(1)'],
        ['dfs(1)', '[1]', 'Pick 2 → dfs(2) → add [1,2]'],
        ['dfs(1)', '[1]', 'Pop 2, Not Pick → dfs(2) → add [1]'],
        ['dfs(0)', '[]', 'Pop 1, Not Pick → [2], []'],
      ],
      summary: { en: 'Produces [[1,2], [1], [2], []].', te: '[[1,2], [1], [2], []] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n · 2^n)',
      timeReason: { en: '2^n subsets, each taking O(n) to copy into `ans`.', te: '2^n subsets, ప్రతిదాన్ని copy చేయడానికి O(n).' },
      space: 'O(n)',
      spaceReason: { en: 'Recursion stack depth is n (excluding output list).', te: 'Recursion stack లోతు n.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty array `[]` → returns `[[]]`.', te: 'ఖాళీ array కు `[[]]` రావాలి.' }],
      commonMistakes: [{ en: 'Forgetting `curr.pop_back()` when passing `curr` by reference.', te: '`curr.pop_back()` మర్చిపోవడం.' }],
      observations: [{ en: 'Also solvable with bitmasking `0..(1<<n)-1`.', te: 'Bitmasking తో కూడా చేయవచ్చు.' }],
      relatedPatterns: ['Subsets II (with duplicates)', 'Combination Sum', 'Permutations'],
      followUps: [{ en: 'How to handle duplicate numbers in `nums`? Sort first and skip `nums[i] == nums[i-1]`.', te: 'Duplicates ఉంటే ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-16-1'],
  },

  {
    id: 'a2z-8-1',
    order: 1,
    title: 'Single Number (Find Element Appearing Once)',
    topicId: 'bit-manipulation',
    subtopic: 'Bit Manipulation Basics',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/single-number/',
    tags: ['Bit Manipulation', 'XOR'],
    prerequisites: ['bit-manipulation'],
    statement: {
      summary: {
        en: 'Every element in the array appears twice except for one. Find that single element in O(n) time and O(1) extra space.',
        te: 'ఒక element తప్ప మిగతావన్నీ రెండుసార్లు వచ్చే array లో, ఒక్కసారి మాత్రమే వచ్చే సంఖ్యను O(n) time మరియు O(1) space లో కనుగొనండి.',
      },
      given: { en: 'Non-empty array nums.', te: 'Array nums.' },
      find: { en: 'The unique element appearing once.', te: 'ఒక్కసారి వచ్చే సంఖ్య.' },
      inputFormat: 'nums = [4, 1, 2, 1, 2]',
      outputFormat: '4',
      constraints: ['1 <= nums.length <= 3 * 10^4'],
      examples: [
        {
          input: 'nums = [4, 1, 2, 1, 2]',
          output: '4',
          explanation: { en: '1 and 2 appear twice; 4 appears once.', te: '1, 2 రెండుసార్లు, 4 ఒక్కసారి వచ్చింది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use a hash map to count frequencies.', te: 'Hash map లో frequencies లెక్కించండి.' },
        logic: { en: 'Return the key with count == 1.', te: 'Count == 1 ఉన్న సంఖ్యను return చేయండి.' },
        algorithm: ['Count frequencies in unordered_map', 'Find key with count 1'],
        cppCode: `int singleNumberBrute(vector<int>& nums) {
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;
    for (auto& [k, v] : freq) if (v == 1) return k;
    return -1;
}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        limitations: { en: 'Violates O(1) space requirement.', te: 'O(n) అదనపు space వాడుతుంది.' },
      },
      betterNote: {
        en: 'XOR cancels duplicates in O(1) space directly.',
        te: 'XOR నేరుగా O(1) space లో duplicates ను రద్దు చేస్తుంది.',
      },
      optimal: {
        intuition: { en: '`a ^ a = 0` and `a ^ 0 = a`. XOR-ing all elements cancels every pair!', te: '`a ^ a = 0` మరియు `a ^ 0 = a` కాబట్టి అన్నింటినీ XOR చేస్తే జతలు రద్దై మిగిలిన సంఖ్య వస్తుంది.' },
        logic: { en: 'Initialize `ans = 0` and XOR every element into `ans`.', te: '`ans = 0` తో అన్ని elements ను XOR చేయండి.' },
        algorithm: ['ans = 0', 'For x in nums: ans ^= x', 'Return ans'],
        cppCode: `int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
        codeByLang: {
          cpp: `int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
          java: `public int singleNumber(int[] nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
          python: `def singleNumber(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans`,
          javascript: `function singleNumber(nums) {
  let ans = 0;
  for (const x of nums) ans ^= x;
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'XOR is commutative and associative, so pairs reorder next to each other and cancel to 0.', te: 'XOR క్రమంపై ఆధారపడదు కాబట్టి జతలు 0 అయిపోతాయి.' },
      },
    },
    codeExplanation: [
      { line: 'ans ^= x;', explanation: { en: 'Accumulates bitwise XOR across all numbers.', te: 'అన్ని సంఖ్యల XOR ను లెక్కిస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [4, 1, 2, 1, 2]',
      headers: ['x', 'ans (before)', 'ans (after)'],
      rows: [
        ['4', '0', '4'],
        ['1', '4', '5'],
        ['2', '5', '7'],
        ['1', '7', '6'],
        ['2', '6', '4'],
      ],
      summary: { en: 'Returns 4.', te: '4 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single loop over array.', te: 'ఒకే loop.' },
      space: 'O(1)',
      spaceReason: { en: 'Single variable `ans`.', te: 'కేవలం `ans` variable.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Negative numbers work identically with XOR.', te: 'Negative సంఖ్యలకు కూడా XOR పనిచేస్తుంది.' }],
      commonMistakes: [{ en: 'Using hash map when O(1) space is explicitly asked.', te: 'O(1) space అడిగినప్పుడు map వాడటం.' }],
      observations: [{ en: 'Extension: if every element appears 3 times except one, count bits mod 3.', te: 'ప్రతిదీ 3 సార్లు వస్తే bits mod 3 వాడతాము.' }],
      relatedPatterns: ['Missing Number', 'Two Numbers Appearing Once'],
      followUps: [{ en: 'What if TWO elements appear once and others twice?', te: 'రెండు సంఖ్యలు ఒక్కసారి వస్తే ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-3-2'],
  },

  {
    id: 'a2z-9-1',
    order: 1,
    title: 'Valid Parentheses',
    topicId: 'stack-queues',
    subtopic: 'Learning Stack',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/valid-parentheses/',
    tags: ['Stack', 'Strings'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Given a string s containing just `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string has valid, properly nested brackets.',
        te: '`(`, `)`, `{`, `}`, `[`, `]` ఉన్న string s లో brackets సరిగ్గా మూసివేయబడ్డాయో లేదో తనిఖీ చేయండి.',
      },
      given: { en: 'Bracket string s.', te: 'Bracket string s.' },
      find: { en: 'true if valid, false otherwise.', te: 'సరైనదైతే true, లేకపోతే false.' },
      inputFormat: 's = "()[]{}"',
      outputFormat: 'true',
      constraints: ['1 <= s.length <= 10^4'],
      examples: [
        {
          input: 's = "([)]"',
          output: 'false',
          explanation: { en: '`)` closes `[` instead of matching `(`.', te: '`)` అనేది `[` తో సరిపోలదు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Repeatedly erase "()", "{}", "[]" substrings until none remain.', te: '"()", "{}", "[]" జతలను పదేపదే తొలగించండి.' },
        logic: { en: 'Loop replacing pairs; if string becomes empty return true.', te: 'చివరలో ఖాళీ అయితే true.' },
        algorithm: ['While any pair exists, erase it', 'Return s.empty()'],
        cppCode: `bool isValidBrute(string s) {
    while (true) {
        size_t pos = s.find("()");
        if (pos == string::npos) pos = s.find("{}");
        if (pos == string::npos) pos = s.find("[]");
        if (pos == string::npos) break;
        s.erase(pos, 2);
    }
    return s.empty();
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Quadratic due to repeated string shifting.', te: 'పదేపదే erase చేయడం వల్ల O(n²) అవుతుంది.' },
      },
      betterNote: {
        en: 'Using a Stack directly achieves O(n) single-pass validation.',
        te: 'Stack వాడటం ద్వారా ఒకే pass లో O(n) లో పూర్తవుతుంది.',
      },
      optimal: {
        intuition: { en: 'The most recently opened bracket must be closed first — that is exact LIFO order (a Stack)!', te: 'చివరగా తెరిచిన bracket మొదట మూసివేయబడాలి — ఇదే LIFO (Stack) నియమం!' },
        logic: { en: 'Push opening brackets; on a closing bracket, verify stack is non-empty and top matches.', te: 'Opening bracket ను push చేయండి; closing bracket వద్ద stack top సరిపోలుతుందో లేదో చూడండి.' },
        algorithm: ['For c in s: if opening, push; else check !st.empty() & match, then pop', 'Return st.empty()'],
        cppCode: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            char top = st.top();
            if ((c == ')' && top != '(') ||
                (c == '}' && top != '{') ||
                (c == ']' && top != '[')) return false;
            st.pop();
        }
    }
    return st.empty();
}`,
        codeByLang: {
          cpp: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            char top = st.top();
            if ((c == ')' && top != '(') ||
                (c == '}' && top != '{') ||
                (c == ']' && top != '[')) return false;
            st.pop();
        }
    }
    return st.empty();
}`,
          java: `public boolean isValid(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else {
            if (st.isEmpty()) return false;
            char t = st.pop();
            if ((c == ')' && t != '(') || (c == '}' && t != '{') || (c == ']' && t != '[')) return false;
        }
    }
    return st.isEmpty();
}`,
          python: `def isValid(s: str) -> bool:
    st = []
    match = {')': '(', '}': '{', ']': '['}
    for c in s:
        if c in '({[':
            st.append(c)
        else:
            if not st or st[-1] != match[c]:
                return False
            st.pop()
    return len(st) == 0`,
          javascript: `function isValid(s) {
  const st = [];
  const match = { ')': '(', '}': '{', ']': '[' };
  for (const c of s) {
    if (c === '(' || c === '{' || c === '[') st.push(c);
    else {
      if (st.length === 0 || st.pop() !== match[c]) return false;
    }
  }
  return st.length === 0;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Stack invariant maintains unmatched opening brackets in nesting order.', te: 'Stack ఎల్లప్పుడూ తెరిచి ఉన్న brackets ను క్రమంలో ఉంచుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'return st.empty();', explanation: { en: 'Ensures no unclosed opening brackets remain at the end.', te: 'చివరలో మూయని brackets మిగలలేదని నిర్ధారిస్తుంది.' } },
    ],
    dryRun: {
      input: 's = "({[]})"',
      headers: ['char', 'Stack (after)', 'Valid?'],
      rows: [
        ['(', '[(]', 'ok'],
        ['{', '[(,{]', 'ok'],
        ['[', '[(,{,[]', 'ok'],
        [']', '[(,{]', 'matches ['],
        ['}', '[(]', 'matches {'],
        [')', '[]', 'matches (, empty → true'],
      ],
      summary: { en: 'Stack is empty at the end → returns true.', te: 'చివరలో stack ఖాళీ → true.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each character pushed/popped at most once.', te: 'ప్రతి అక్షరం ఒక్కసారి మాత్రమే push/pop అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Worst case all opening brackets `(((`.', te: 'అన్నీ opening brackets అయితే O(n).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Odd length string, starts with `)`, or ends with unclosed `(`.', te: 'బేసి సంఖ్య పొడవు లేదా `)` తో మొదలవడం.' }],
      commonMistakes: [{ en: 'Returning `true` at the end instead of `st.empty()`.', te: 'చివరలో `st.empty()` బదులు `true` return చేయడం.' }],
      observations: [{ en: 'If only one bracket type `()`, a simple integer counter gives O(1) space.', te: 'కేవలం `()` మాత్రమే ఉంటే integer counter తో O(1) space వస్తుంది.' }],
      relatedPatterns: ['Min Stack', 'Next Greater Element', 'Longest Valid Parentheses'],
      followUps: [{ en: 'How to find minimum insertions to make parentheses valid?', te: 'సరైనదిగా మార్చడానికి కనీసం ఎన్ని brackets కలపాలి?' }],
    },
    relatedProblemIds: ['a2z-10-1'],
  },

  {
    id: 'a2z-10-1',
    order: 1,
    title: 'Longest Substring Without Repeating Characters',
    topicId: 'sliding-window',
    subtopic: 'Medium Problems',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    tags: ['Sliding Window', 'Strings', 'Hashing'],
    prerequisites: ['sliding-window', 'strings'],
    statement: {
      summary: {
        en: 'Given a string s, find the length of the longest substring without any repeating characters.',
        te: 'String s ఇచ్చినప్పుడు, పునరావృత అక్షరాలు లేని అత్యంత పొడవైన substring పొడవును కనుగొనండి.',
      },
      given: { en: 'String s.', te: 'String s.' },
      find: { en: 'Integer length of longest unique-character substring.', te: 'గరిష్ట పొడవు.' },
      inputFormat: 's = "abcabcbb"',
      outputFormat: '3',
      constraints: ['0 <= s.length <= 5 * 10^4'],
      examples: [
        {
          input: 's = "abcabcbb"',
          output: '3',
          explanation: { en: '"abc" has length 3.', te: '"abc" పొడవు 3.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check every substring [i..j] for duplicate characters.', te: 'ప్రతి substring [i..j] లో duplicates ఉన్నాయో లేదో చూడండి.' },
        logic: { en: 'Two loops + 256-bool visited array.', te: 'రెండు loops మరియు visited array.' },
        algorithm: ['For i=0..n-1: reset seen[256]', 'For j=i..n-1: if seen[s[j]] break; seen[s[j]]=true; ans=max(ans, j-i+1)'],
        cppCode: `int lengthOfLongestSubstringBrute(string s) {
    int n = s.size(), best = 0;
    for (int i = 0; i < n; i++) {
        bool seen[256] = {false};
        for (int j = i; j < n; j++) {
            if (seen[(unsigned char)s[j]]) break;
            seen[(unsigned char)s[j]] = true;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'O(n²) TLE for n = 5×10^4.', te: 'n = 5×10^4 కు TLE వస్తుంది.' },
      },
      better: {
        intuition: { en: 'Sliding window shrinking `left++` one step at a time using a set.', te: 'Set తో `left++` ను ఒక్కొక్కటిగా జరుపుతూ sliding window వాడండి.' },
        logic: { en: 'While `s[right]` is in set, erase `s[left++]`.', te: '`s[right]` set లో ఉన్నంతవరకు `s[left++]` తొలగించండి.' },
        algorithm: ['Maintain window set', 'Shrink left until unique', 'Update max'],
        cppCode: `int lengthOfLongestSubstringBetter(string s) {
    unordered_set<char> st;
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        while (st.count(s[r])) st.erase(s[l++]);
        st.insert(s[r]);
        best = max(best, r - l + 1);
    }
    return best;
}`,
        timeComplexity: 'O(2n)',
        spaceComplexity: 'O(min(n, 256))',
      },
      optimal: {
        intuition: { en: 'Store each character’s last seen index so `left` jumps directly past the duplicate in one step!', te: 'ప్రతి అక్షరం చివరిగా కనిపించిన index ను store చేసి, duplicate రాగానే `left` ను నేరుగా దాని తర్వాతకు జంప్ చేయండి!' },
        logic: { en: 'If `lastIdx[s[r]] >= left`, set `left = lastIdx[s[r]] + 1`. Update `lastIdx[s[r]] = r` and `best`.', te: '`lastIdx[s[r]] >= left` అయితే `left = lastIdx[s[r]] + 1` చేయండి.' },
        algorithm: ['lastIdx(256, -1), left = 0, best = 0', 'For r = 0..n-1: jump left if needed, update lastIdx, update best'],
        cppCode: `int lengthOfLongestSubstring(string s) {
    vector<int> lastIdx(256, -1);
    int left = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (lastIdx[c] >= left) {
            left = lastIdx[c] + 1;
        }
        lastIdx[c] = r;
        best = max(best, r - left + 1);
    }
    return best;
}`,
        codeByLang: {
          cpp: `int lengthOfLongestSubstring(string s) {
    vector<int> lastIdx(256, -1);
    int left = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (lastIdx[c] >= left) {
            left = lastIdx[c] + 1;
        }
        lastIdx[c] = r;
        best = max(best, r - left + 1);
    }
    return best;
}`,
          java: `public int lengthOfLongestSubstring(String s) {
    int[] lastIdx = new int[256];
    Arrays.fill(lastIdx, -1);
    int left = 0, best = 0;
    for (int r = 0; r < s.length(); r++) {
        char c = s.charAt(r);
        if (lastIdx[c] >= left) left = lastIdx[c] + 1;
        lastIdx[c] = r;
        best = Math.max(best, r - left + 1);
    }
    return best;
}`,
          python: `def lengthOfLongestSubstring(s: str) -> int:
    last_idx = {}
    left = best = 0
    for r, c in enumerate(s):
        if c in last_idx and last_idx[c] >= left:
            left = last_idx[c] + 1
        last_idx[c] = r
        best = max(best, r - left + 1)
    return best`,
          javascript: `function lengthOfLongestSubstring(s) {
  const lastIdx = new Map();
  let left = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    if (lastIdx.has(c) && lastIdx.get(c) >= left) {
      left = lastIdx.get(c) + 1;
    }
    lastIdx.set(c, r);
    best = Math.max(best, r - left + 1);
  }
  return best;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Window `[left, r]` always contains distinct characters and `left` is the smallest valid start for `r`.', te: '`[left, r]` మధ్య ఎప్పుడూ వేర్వేరు అక్షరాలు మాత్రమే ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (lastIdx[c] >= left)', explanation: { en: 'Only jump `left` if the previous occurrence is inside the current window.', te: 'పాత అక్షరం ప్రస్తుత window లోపల ఉంటేనే `left` ను జరుపుతుంది.' } },
    ],
    dryRun: {
      input: 's = "abca"',
      headers: ['r', 's[r]', 'left', 'best'],
      rows: [
        ['0', 'a', '0', '1'],
        ['1', 'b', '0', '2'],
        ['2', 'c', '0', '3'],
        ['3', 'a', '1 (0+1)', '3'],
      ],
      summary: { en: 'Longest unique substring length is 3.', te: 'గరిష్ట పొడవు 3.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Strict single pass over `s`.', te: 'ఒకేసారి `s` పై loop.' },
      space: 'O(1)',
      spaceReason: { en: 'Fixed 256-entry array.', te: '256 size గల స్థిర array.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty string `""` → 0; string with spaces/symbols.', te: 'ఖాళీ string కు 0.' }],
      commonMistakes: [{ en: 'Moving `left` backwards when `lastIdx[c] < left`.', te: '`lastIdx[c] < left` ఉన్నప్పుడు `left` వెనక్కి వెళ్ళడం.' }],
      observations: [{ en: 'Direct-address array `vector<int>(256, -1)` beats `unordered_map` in speed.', te: '256 size array `unordered_map` కంటే వేగంగా పనిచేస్తుంది.' }],
      relatedPatterns: ['Max Consecutive Ones III', 'Fruit Into Baskets'],
      followUps: [{ en: 'Return the actual substring, not just its length.', te: 'పొడవుతో పాటు ఆ substring ను కూడా print చేయండి.' }],
    },
    relatedProblemIds: ['a2z-5-1'],
  },
];
