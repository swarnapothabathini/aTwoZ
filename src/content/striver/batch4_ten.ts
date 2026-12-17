import type { Problem } from '../../types/dsa';

export const STRIVER_BATCH4_TEN: Problem[] = [
  {
    id: 'a2z-1-4',
    order: 4,
    title: 'Reverse Integer',
    topicId: 'basics',
    subtopic: 'Basic Maths',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/reverse-integer/',
    tags: ['Math', 'Digits'],
    prerequisites: ['basics'],
    statement: {
      summary: {
        en: 'Given a signed 32-bit integer `x`, return `x` with its digits reversed. If reversing `x` causes the value to go outside the signed 32-bit integer range `[-2^31, 2^31 - 1]`, return `0`.',
        te: '32-bit పూర్ణాంకం `x` ఇచ్చినప్పుడు, దాని అంకెలను reverse చేయండి. ఫలితం 32-bit పరిధి `[-2^31, 2^31 - 1]` దాటితే `0` return చేయండి.',
      },
      given: { en: 'Signed 32-bit integer x.', te: '32-bit పూర్ణాంకం x.' },
      find: { en: 'Reversed integer or 0 on overflow.', te: 'Reverse అయిన సంఖ్య లేదా overflow అయితే 0.' },
      inputFormat: 'x = -123',
      outputFormat: '-321',
      constraints: ['-2^31 <= x <= 2^31 - 1'],
      examples: [
        { input: 'x = 120', output: '21', explanation: { en: 'Trailing zero drops when reversed.', te: 'చివరి సున్నా తొలగిపోతుంది.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use 64-bit `long long` to reverse digits, then check 32-bit bounds.', te: '64-bit `long long` లో reverse చేసి పరిధి తనిఖీ చేయండి.' },
        logic: { en: 'Extract digits with `% 10` and check `[INT_MIN, INT_MAX]`.', te: '`% 10` తో అంకెలు తీసి పరిధి చూడండి.' },
        algorithm: ['rev = 0 (64-bit)', 'while x != 0: rev = rev*10 + x%10; x /= 10', 'check bounds'],
        cppCode: `int reverseBrute(int x) {
    long long rev = 0;
    while (x != 0) {
        rev = rev * 10 + (x % 10);
        x /= 10;
    }
    if (rev < INT_MIN || rev > INT_MAX) return 0;
    return (int)rev;
}`,
        codeByLang: {
          cpp: `int reverseBrute(int x) {
    long long rev = 0;
    while (x != 0) {
        rev = rev * 10 + (x % 10);
        x /= 10;
    }
    if (rev < INT_MIN || rev > INT_MAX) return 0;
    return (int)rev;
}`,
          java: `int reverseBrute(int x) {
    long rev = 0;
    while (x != 0) { rev = rev * 10 + (x % 10); x /= 10; }
    return (rev < Integer.MIN_VALUE || rev > Integer.MAX_VALUE) ? 0 : (int) rev;
}`,
          python: `def reverse_brute(x: int) -> int:
    sign = -1 if x < 0 else 1
    rev = int(str(abs(x))[::-1]) * sign
    return rev if -2**31 <= rev <= 2**31 - 1 else 0`,
          javascript: `function reverseBrute(x) {
  const sign = x < 0 ? -1 : 1;
  const rev = Number(String(Math.abs(x)).split('').reverse().join('')) * sign;
  return rev < -(2 ** 31) || rev > 2 ** 31 - 1 ? 0 : rev;
}`,
        },
        timeComplexity: 'O(log10(|x|))',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Assumes 64-bit integer type is allowed.', te: '64-bit integer వాడుతుంది.' },
      },
      betterNote: {
        en: 'Pre-checking overflow before `rev * 10 + pop` works strictly within 32-bit integers.',
        te: '32-bit లోనే `rev * 10 + pop` కు ముందే overflow తనిఖీ చేయవచ్చు.',
      },
      optimal: {
        intuition: { en: 'Before computing `rev = rev * 10 + pop`, check if `rev > INT_MAX / 10` (or `== INT_MAX / 10 && pop > 7`) or `rev < INT_MIN / 10` (or `== INT_MIN / 10 && pop < -8`).', te: '`rev * 10 + pop` చేయకముందే `INT_MAX / 10` మరియు `INT_MIN / 10` తో overflow ను తనిఖీ చేయండి.' },
        logic: { en: 'Strictly 32-bit safe digit-by-digit reversal.', te: '32-bit సురక్షిత పద్ధతి.' },
        algorithm: ['rev = 0', 'while x != 0: pop = x % 10; x /= 10; check overflow; rev = rev*10 + pop'],
        cppCode: `int reverse(int x) {
    int rev = 0;
    while (x != 0) {
        int pop = x % 10;
        x /= 10;
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && pop > 7)) return 0;
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && pop < -8)) return 0;
        rev = rev * 10 + pop;
    }
    return rev;
}`,
        codeByLang: {
          cpp: `int reverse(int x) {
    int rev = 0;
    while (x != 0) {
        int pop = x % 10;
        x /= 10;
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && pop > 7)) return 0;
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && pop < -8)) return 0;
        rev = rev * 10 + pop;
    }
    return rev;
}`,
          java: `public int reverse(int x) {
    int rev = 0;
    while (x != 0) {
        int pop = x % 10;
        x /= 10;
        if (rev > Integer.MAX_VALUE / 10 || (rev == Integer.MAX_VALUE / 10 && pop > 7)) return 0;
        if (rev < Integer.MIN_VALUE / 10 || (rev == Integer.MIN_VALUE / 10 && pop < -8)) return 0;
        rev = rev * 10 + pop;
    }
    return rev;
}`,
          python: `def reverse(x: int) -> int:
    sign = -1 if x < 0 else 1
    x = abs(x)
    rev = 0
    while x:
        rev = rev * 10 + (x % 10)
        x //= 10
    rev *= sign
    return rev if -2**31 <= rev <= 2**31 - 1 else 0`,
          javascript: `function reverse(x) {
  const sign = x < 0 ? -1 : 1;
  let n = Math.abs(x), rev = 0;
  while (n > 0) {
    rev = rev * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  rev *= sign;
  return rev < -2147483648 || rev > 2147483647 ? 0 : rev;
}`,
        },
        timeComplexity: 'O(log10(|x|))',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Checking `rev > INT_MAX / 10` before multiplying guarantees `rev * 10 + pop` never overflows.', te: 'గుణించకముందే తనిఖీ చేయడం వల్ల overflow ఎప్పటికీ జరగదు.' },
      },
    },
    codeExplanation: [
      { line: 'if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && pop > 7)) return 0;', explanation: { en: '`INT_MAX` ends in 7 (`2147483647`).', te: '`INT_MAX` చివరి అంకె 7 కాబట్టి `pop > 7` అయితే overflow.' } },
    ],
    dryRun: {
      input: 'x = -123',
      headers: ['x', 'pop', 'rev'],
      rows: [
        ['-123', '-3', '-3'],
        ['-12', '-2', '-32'],
        ['-1', '-1', '-321'],
      ],
      summary: { en: 'Returns -321.', te: '-321 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(log10(|x|))',
      timeReason: { en: 'At most 10 iterations for 32-bit int.', te: 'గరిష్టంగా 10 iterations.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant variables.', te: 'స్థిర variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '`INT_MIN` (`-2147483648`) overflows when reversed → 0.', te: '`INT_MIN` reverse చేస్తే overflow → 0.' }],
      commonMistakes: [{ en: 'Calling `abs(INT_MIN)` in C++ (undefined behavior!).', te: 'C++ లో `abs(INT_MIN)` వాడటం.' }],
      observations: [{ en: 'In C++/Java, `-123 % 10 == -3` preserves sign.', te: 'C++/Java లో `-123 % 10 == -3`.' }],
      relatedPatterns: ['Palindrome Number', 'String to Integer (atoi)'],
      followUps: [{ en: 'How to handle arbitrary-precision integers? Use strings.', te: 'చాలా పెద్ద సంఖ్యలకు strings వాడండి.' }],
    },
    relatedProblemIds: ['a2z-1-1', 'a2z-1-3'],
  },

  {
    id: 'a2z-3-7',
    order: 7,
    title: 'Move Zeroes to End',
    topicId: 'arrays',
    subtopic: 'Easy',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/move-zeroes/',
    tags: ['Arrays', 'Two Pointers'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, move all `0`s to the end while maintaining the relative order of the non-zero elements in-place.',
        te: 'Array `nums` లోని అన్ని `0`లను చివరకు పంపి, మిగతా సంఖ్యల క్రమం మారకుండా in-place లో అమర్చండి.',
      },
      given: { en: 'Array nums.', te: 'Array nums.' },
      find: { en: 'Modified array in-place.', te: 'మార్చిన array.' },
      inputFormat: 'nums = [0, 1, 0, 3, 12]',
      outputFormat: '[1, 3, 12, 0, 0]',
      constraints: ['1 <= nums.length <= 10^4'],
      examples: [
        { input: 'nums = [0, 1, 0, 3, 12]', output: '[1, 3, 12, 0, 0]', explanation: { en: 'Non-zeros [1,3,12] stay in order.', te: '[1, 3, 12] అదే క్రమంలో ముందుంటాయి.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Copy non-zero elements to a temp array and pad with zeros.', te: 'సున్నాలు కాని వాటిని temp array లోకి copy చేయండి.' },
        logic: { en: 'O(n) extra space.', te: 'O(n) అదనపు space.' },
        algorithm: ['Collect non-zeros in temp', 'Copy back and fill 0s'],
        cppCode: `void moveZeroesBrute(vector<int>& nums) {
    vector<int> tmp;
    for (int x : nums) if (x != 0) tmp.push_back(x);
    for (int i = 0; i < (int)nums.size(); i++) nums[i] = (i < (int)tmp.size()) ? tmp[i] : 0;
}`,
        codeByLang: {
          cpp: `void moveZeroesBrute(vector<int>& nums) {
    vector<int> tmp;
    for (int x : nums) if (x != 0) tmp.push_back(x);
    for (int i = 0; i < (int)nums.size(); i++) nums[i] = (i < (int)tmp.size()) ? tmp[i] : 0;
}`,
          java: `void moveZeroesBrute(int[] nums) {
    int[] tmp = new int[nums.length];
    int k = 0;
    for (int x : nums) if (x != 0) tmp[k++] = x;
    System.arraycopy(tmp, 0, nums, 0, nums.length);
}`,
          python: `def move_zeroes_brute(nums: list[int]) -> None:
    nz = [x for x in nums if x != 0]
    nums[:] = nz + [0] * (len(nums) - len(nz))`,
          javascript: `function moveZeroesBrute(nums) {
  const nz = nums.filter((x) => x !== 0);
  for (let i = 0; i < nums.length; i++) nums[i] = i < nz.length ? nz[i] : 0;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Two-pointer swapping places non-zeros in O(1) extra space in a single pass.',
        te: 'Two-pointer swap ఒకే pass లో O(1) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Keep a write pointer `j = 0` for the next non-zero position. Whenever `nums[i] != 0`, swap `nums[i]` with `nums[j++]`.', te: '`j = 0` వద్ద సున్నా కాని వాటిని ఉంచుతూ, `nums[i] != 0` అయినప్పుడల్లా `swap(nums[i], nums[j++])` చేయండి.' },
        logic: { en: 'Single pass with `i` and `j`.', te: '`i`, `j` లతో ఒకే pass.' },
        algorithm: ['j = 0', 'For i = 0..n-1: if nums[i] != 0: swap(nums[i], nums[j++])'],
        cppCode: `void moveZeroes(vector<int>& nums) {
    int j = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] != 0) swap(nums[i], nums[j++]);
    }
}`,
        codeByLang: {
          cpp: `void moveZeroes(vector<int>& nums) {
    int j = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] != 0) swap(nums[i], nums[j++]);
    }
}`,
          java: `public void moveZeroes(int[] nums) {
    int j = 0;
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] != 0) {
            int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
            j++;
        }
    }
}`,
          python: `def moveZeroes(nums: list[int]) -> None:
    j = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[i], nums[j] = nums[j], nums[i]
            j += 1`,
          javascript: `function moveZeroes(nums) {
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[i], nums[j]] = [nums[j], nums[i]];
      j++;
    }
  }
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Elements in `[0..j-1]` are all non-zero in original order; `[j..i]` are all zeros.', te: '`[0..j-1]` లో సున్నా కానివి క్రమంలో ఉంటాయి, `[j..i]` లో సున్నాలు ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (nums[i] != 0) swap(nums[i], nums[j++]);', explanation: { en: 'Shifts non-zeros forward while pushing zeros right.', te: 'సున్నా కాని వాటిని ముందుకు, సున్నాలను వెనుకకు జరుపుతుంది.' } },
    ],
    dryRun: {
      input: '[0, 1, 0, 3]',
      headers: ['i', 'j', 'nums'],
      rows: [
        ['0 (0)', '0', '[0,1,0,3]'],
        ['1 (1)', '1', '[1,0,0,3]'],
        ['2 (0)', '1', '[1,0,0,3]'],
        ['3 (3)', '2', '[1,3,0,0]'],
      ],
      summary: { en: 'Result: [1, 3, 0, 0].', te: 'ఫలితం: [1, 3, 0, 0].' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass.', te: 'ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'In-place swaps.', te: 'In-place swaps.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All zeros or no zeros.', te: 'అన్నీ సున్నాలు లేదా సున్నాలు లేనప్పుడు.' }],
      commonMistakes: [{ en: 'Breaking relative order of non-zeros by swapping with the end.', te: 'చివరి element తో swap చేసి క్రమం మార్చడం.' }],
      observations: [{ en: 'Same-direction two-pointer template.', te: 'Same-direction two-pointer template.' }],
      relatedPatterns: ['Remove Duplicates from Sorted Array', 'Remove Element'],
      followUps: [{ en: 'Minimize total writes? Overwrite `nums[j++] = nums[i]` then fill trailing 0s.', te: 'అతి తక్కువ writes కోసం overwrite చేసి చివర 0లు నింపండి.' }],
    },
    relatedProblemIds: ['a2z-3-4'],
  },

  {
    id: 'a2z-3-8',
    order: 8,
    title: 'Missing Number (0 to N)',
    topicId: 'arrays',
    subtopic: 'Easy',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/missing-number/',
    tags: ['Arrays', 'Math', 'Bit Manipulation'],
    prerequisites: ['arrays', 'bit-manipulation'],
    statement: {
      summary: {
        en: 'Given an array `nums` containing `n` distinct numbers in `[0, n]`, return the only number in the range that is missing.',
        te: '`[0, n]` పరిధిలో `n` వేర్వేరు సంఖ్యలు ఉన్న array `nums` లో తప్పిపోయిన ఒకే ఒక్క సంఖ్యను O(n) time, O(1) space లో కనుగొనండి.',
      },
      given: { en: 'Array nums of length n.', te: 'Array nums.' },
      find: { en: 'The missing integer in [0..n].', te: 'తప్పిపోయిన సంఖ్య.' },
      inputFormat: 'nums = [3, 0, 1]',
      outputFormat: '2',
      constraints: ['1 <= n <= 10^4'],
      examples: [
        { input: 'nums = [9,6,4,2,3,5,7,0,1]', output: '8', explanation: { en: '8 is missing from 0..9.', te: '0..9 లో 8 లేదు.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check each number `0..n` using a hash set.', te: 'Hash set లో `0..n` వరకు వెతకండి.' },
        logic: { en: 'O(n) time and O(n) space.', te: 'O(n) time మరియు O(n) space.' },
        algorithm: ['Insert all into set', 'Find missing 0..n'],
        cppCode: `int missingBrute(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    for (int i = 0; i <= (int)nums.size(); i++) if (!s.count(i)) return i;
    return -1;
}`,
        codeByLang: {
          cpp: `int missingBrute(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    for (int i = 0; i <= (int)nums.size(); i++) if (!s.count(i)) return i;
    return -1;
}`,
          java: `int missingBrute(int[] nums) {
    Set<Integer> s = new HashSet<>();
    for (int x : nums) s.add(x);
    for (int i = 0; i <= nums.length; i++) if (!s.contains(i)) return i;
    return -1;
}`,
          python: `def missing_brute(nums: list[int]) -> int:
    s = set(nums)
    for i in range(len(nums) + 1):
        if i not in s: return i
    return -1`,
          javascript: `function missingBrute(nums) {
  const s = new Set(nums);
  for (let i = 0; i <= nums.length; i++) if (!s.has(i)) return i;
  return -1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'XOR-ing all indices `0..n` with all `nums[i]` finds the missing number in O(1) space with zero overflow risk.',
        te: 'XOR పద్ధతి overflow లేకుండా O(1) space లో సమాధానం ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: '`a ^ a = 0`. XOR all numbers `0..n` and all elements of `nums`; every present number cancels out, leaving only the missing one!', te: '`0..n` మరియు `nums` లోని సంఖ్యలన్నింటినీ XOR చేస్తే, ఉన్న సంఖ్యలన్నీ 0 అయిపోయి తప్పిపోయిన సంఖ్య మిగులుతుంది!' },
        logic: { en: 'Start `xr = n`, then `xr ^= i ^ nums[i]` for `i = 0..n-1`.', te: '`xr = n` తో `xr ^= i ^ nums[i]` చేయండి.' },
        algorithm: ['xr = n', 'For i=0..n-1: xr ^= i ^ nums[i]', 'return xr'],
        cppCode: `int missingNumber(vector<int>& nums) {
    int n = nums.size(), xr = n;
    for (int i = 0; i < n; i++) {
        xr ^= i ^ nums[i];
    }
    return xr;
}`,
        codeByLang: {
          cpp: `int missingNumber(vector<int>& nums) {
    int n = nums.size(), xr = n;
    for (int i = 0; i < n; i++) {
        xr ^= i ^ nums[i];
    }
    return xr;
}`,
          java: `public int missingNumber(int[] nums) {
    int n = nums.length, xr = n;
    for (int i = 0; i < n; i++) xr ^= i ^ nums[i];
    return xr;
}`,
          python: `def missingNumber(nums: list[int]) -> int:
    xr = len(nums)
    for i, x in enumerate(nums):
        xr ^= i ^ x
    return xr`,
          javascript: `function missingNumber(nums) {
  let xr = nums.length;
  for (let i = 0; i < nums.length; i++) xr ^= i ^ nums[i];
  return xr;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'XOR is associative and commutative; all n present numbers appear twice (once in `0..n`, once in `nums`).', te: 'ఉన్న సంఖ్యలన్నీ రెండుసార్లు వచ్చి రద్దైపోతాయి.' },
      },
    },
    codeExplanation: [
      { line: 'xr ^= i ^ nums[i];', explanation: { en: 'Cancels index `i` and element `nums[i]` in a single pass.', te: 'ఒకే loop లో `i` మరియు `nums[i]` లను XOR చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [3, 0, 1], n = 3',
      headers: ['i', 'nums[i]', 'xr'],
      rows: [
        ['init', '-', '3'],
        ['0', '3', '3 ^ 0 ^ 3 = 0'],
        ['1', '0', '0 ^ 1 ^ 0 = 1'],
        ['2', '1', '1 ^ 2 ^ 1 = 2'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass.', te: 'ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Single integer variable.', te: 'ఒకే variable.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Missing 0 or missing n.', te: '0 లేదా n తప్పిపోయినప్పుడు.' }],
      commonMistakes: [{ en: 'Using `n*(n+1)/2` without `long long` for large n (overflows 32-bit int).', te: '`n*(n+1)/2` లో overflow కావడం.' }],
      observations: [{ en: 'XOR never overflows unlike sum formula.', te: 'Sum సూత్రంతో పోలిస్తే XOR లో overflow రాదు.' }],
      relatedPatterns: ['Single Number', 'Find All Numbers Disappeared'],
      followUps: [{ en: 'What if TWO numbers are missing from `1..n`?', te: 'రెండు సంఖ్యలు తప్పిపోతే ఎలా కనుగొనాలి?' }],
    },
    relatedProblemIds: ['a2z-8-1'],
  },

  {
    id: 'a2z-3-9',
    order: 9,
    title: 'Single Element in a Sorted Array',
    topicId: 'binary-search',
    subtopic: 'BS on 1D Arrays',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/single-element-in-a-sorted-array/',
    tags: ['Binary Search', 'Arrays'],
    prerequisites: ['binary-search'],
    statement: {
      summary: {
        en: 'Every element in a sorted array appears twice except for one element that appears once. Find it in O(log n) time and O(1) space.',
        te: 'ఒక సంఖ్య తప్ప మిగతావన్నీ రెండుసార్లు ఉన్న sorted array లో, ఒక్కసారి వచ్చే సంఖ్యను O(log n) లో కనుగొనండి.',
      },
      given: { en: 'Sorted array nums of odd length.', te: 'Sorted array nums.' },
      find: { en: 'The single element.', te: 'ఒక్కసారి వచ్చే సంఖ్య.' },
      inputFormat: 'nums = [1,1,2,3,3,4,4,8,8]',
      outputFormat: '2',
      constraints: ['1 <= nums.length <= 10^5'],
      examples: [
        { input: '[1,1,2,3,3,4,4,8,8]', output: '2', explanation: { en: '2 appears once.', te: '2 ఒక్కసారి మాత్రమే ఉంది.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'XOR all elements in O(n).', te: 'అన్నింటినీ XOR చేయండి (O(n)).' },
        logic: { en: 'O(n) linear pass.', te: 'O(n) సమయం.' },
        algorithm: ['xr = 0; for x in nums: xr ^= x'],
        cppCode: `int singleNonDupBrute(vector<int>& nums) {
    int xr = 0;
    for (int x : nums) xr ^= x;
    return xr;
}`,
        codeByLang: {
          cpp: `int singleNonDupBrute(vector<int>& nums) {
    int xr = 0;
    for (int x : nums) xr ^= x;
    return xr;
}`,
          java: `int singleNonDupBrute(int[] nums) {
    int xr = 0; for (int x : nums) xr ^= x; return xr;
}`,
          python: `def single_non_dup_brute(nums: list[int]) -> int:
    xr = 0
    for x in nums: xr ^= x
    return xr`,
          javascript: `function singleNonDupBrute(nums) {
  return nums.reduce((a, b) => a ^ b, 0);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Does not achieve O(log n).', te: 'O(log n) సాధించదు.' },
      },
      betterNote: {
        en: 'Index-parity Binary Search achieves O(log n) time.',
        te: 'Index-parity Binary Search O(log n) ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Before the single element, pairs start at EVEN indices `(0,1), (2,3)`. After it, pairs start at ODD indices `(3,4), (5,6)`! Using `mid ^ 1` compares `mid` with its pair partner.', te: 'ఒంటరి సంఖ్యకు ముందు జతలు `(even, odd)` indices వద్ద ఉంటాయి; తర్వాత `(odd, even)` వద్ద ఉంటాయి. `mid ^ 1` తో జతను తనిఖీ చేయండి!' },
        logic: { en: 'If `nums[mid] == nums[mid ^ 1]`, single element is to the right (`low = mid + 1`); else `high = mid`.', te: '`nums[mid] == nums[mid ^ 1]` అయితే కుడివైపు (`low = mid + 1`), లేకపోతే `high = mid`.' },
        algorithm: ['low = 0, high = n - 1', 'while low < high: mid = (low+high)/2; if nums[mid] == nums[mid^1] low=mid+1; else high=mid', 'return nums[low]'],
        cppCode: `int singleNonDuplicate(vector<int>& nums) {
    int low = 0, high = (int)nums.size() - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == nums[mid ^ 1]) low = mid + 1;
        else high = mid;
    }
    return nums[low];
}`,
        codeByLang: {
          cpp: `int singleNonDuplicate(vector<int>& nums) {
    int low = 0, high = (int)nums.size() - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == nums[mid ^ 1]) low = mid + 1;
        else high = mid;
    }
    return nums[low];
}`,
          java: `public int singleNonDuplicate(int[] nums) {
    int low = 0, high = nums.length - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == nums[mid ^ 1]) low = mid + 1;
        else high = mid;
    }
    return nums[low];
}`,
          python: `def singleNonDuplicate(nums: list[int]) -> int:
    low, high = 0, len(nums) - 1
    while low < high:
        mid = (low + high) // 2
        if nums[mid] == nums[mid ^ 1]:
            low = mid + 1
        else:
            high = mid
    return nums[low]`,
          javascript: `function singleNonDuplicate(nums) {
  let low = 0, high = nums.length - 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === nums[mid ^ 1]) low = mid + 1;
    else high = mid;
  }
  return nums[low];
}`,
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: '`mid ^ 1` maps even→even+1 and odd→odd-1, testing whether `(even, odd)` pairing still holds.', te: '`mid ^ 1` ద్వారా `(even, odd)` జత నియమం ఉందో లేదో తెలుస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (nums[mid] == nums[mid ^ 1])', explanation: { en: 'Checks partner index (`mid+1` if even, `mid-1` if odd) in one bitwise op.', te: 'Even అయితే `mid+1`, odd అయితే `mid-1` తో పోలుస్తుంది.' } },
    ],
    dryRun: {
      input: '[1,1,2,3,3]',
      headers: ['low', 'high', 'mid', 'mid^1', 'Action'],
      rows: [
        ['0', '4', '2 (2)', '3 (3)', '2 != 3 → high=2'],
        ['0', '2', '1 (1)', '0 (1)', '1 == 1 → low=2 → return 2'],
      ],
      summary: { en: 'Returns 2.', te: '2 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(log n)',
      timeReason: { en: 'Halves search space each step.', te: 'పరిధి సగానికి తగ్గుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant pointers.', te: 'స్థిర pointers.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element array `[5]` → `low == high == 0` returns `5`.', te: 'ఒకే element కు `5`.' }],
      commonMistakes: [{ en: 'Forgetting `high = n - 1` when `mid == n - 1` (actually `low < high` ensures `mid < n - 1`!).', te: '`low <= high` వాడితే out-of-bounds రావచ్చు.' }],
      observations: [{ en: 'Clever use of `mid ^ 1` avoids separate even/odd `if` branches.', te: '`mid ^ 1` code ను చాలా చిన్నదిగా చేస్తుంది.' }],
      relatedPatterns: ['Binary Search on 1D Arrays'],
      followUps: [{ en: 'What if the array is unsorted? Then O(n) XOR is optimal.', te: 'Unsorted అయితే O(n) XOR.' }],
    },
    relatedProblemIds: ['a2z-4-1', 'a2z-8-1'],
  },

  {
    id: 'a2z-4-5',
    order: 5,
    title: 'Find First and Last Position of Element in Sorted Array',
    topicId: 'binary-search',
    subtopic: 'BS on 1D Arrays',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
    tags: ['Binary Search', 'Arrays'],
    prerequisites: ['binary-search'],
    statement: {
      summary: {
        en: 'Given a sorted array `nums` and a `target`, find the starting and ending index of `target` in O(log n) time. Return `[-1, -1]` if not found.',
        te: 'Sorted array `nums` లో `target` యొక్క మొదటి మరియు చివరి స్థానాలను O(log n) లో కనుగొనండి; లేకపోతే `[-1, -1]`.',
      },
      given: { en: 'Sorted array nums and target.', te: 'Sorted array nums మరియు target.' },
      find: { en: '[firstIndex, lastIndex] or [-1, -1].', te: '[firstIndex, lastIndex] లేదా [-1, -1].' },
      inputFormat: 'nums = [5,7,7,8,8,10], target = 8',
      outputFormat: '[3, 4]',
      constraints: ['0 <= nums.length <= 10^5'],
      examples: [
        { input: 'nums = [5,7,7,8,8,10], target = 8', output: '[3, 4]', explanation: { en: '8 starts at index 3 and ends at index 4.', te: '8 అనేది index 3 వద్ద మొదలై 4 వద్ద ముగుస్తుంది.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Linear scan to find first and last occurrence.', te: 'Linear scan తో మొదటి మరియు చివరి స్థానాలను వెతకండి.' },
        logic: { en: 'O(n) scan.', te: 'O(n) సమయం.' },
        algorithm: ['Scan left-to-right for first & last'],
        cppCode: `vector<int> searchRangeBrute(vector<int>& nums, int target) {
    int first = -1, last = -1;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] == target) {
            if (first == -1) first = i;
            last = i;
        }
    }
    return {first, last};
}`,
        codeByLang: {
          cpp: `vector<int> searchRangeBrute(vector<int>& nums, int target) {
    int first = -1, last = -1;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] == target) {
            if (first == -1) first = i;
            last = i;
        }
    }
    return {first, last};
}`,
          java: `int[] searchRangeBrute(int[] nums, int target) {
    int first = -1, last = -1;
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] == target) { if (first == -1) first = i; last = i; }
    }
    return new int[]{first, last};
}`,
          python: `def search_range_brute(nums: list[int], target: int) -> list[int]:
    first = last = -1
    for i, x in enumerate(nums):
        if x == target:
            if first == -1: first = i
            last = i
    return [first, last]`,
          javascript: `function searchRangeBrute(nums, target) {
  return [nums.indexOf(target), nums.lastIndexOf(target)];
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Two binary searches (first occurrence + last occurrence) give O(log n) time.',
        te: 'రెండు Binary Searches ద్వారా O(log n) లో లభిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Run Binary Search twice: once biasing left (`high = mid - 1` on match) for the first occurrence, and once biasing right (`low = mid + 1` on match) for the last occurrence.', te: 'రెండుసార్లు Binary Search చేయండి: మొదటి స్థానం కోసం దొరికినప్పుడు ఎడమవైపు (`high = mid - 1`), చివరి స్థానం కోసం కుడివైపు (`low = mid + 1`) వెతకండి.' },
        logic: { en: 'Helper `findBound(nums, target, isFirst)`.', te: '`findBound` helper వాడండి.' },
        algorithm: ['first = findBound(true)', 'last = findBound(false)', 'return {first, last}'],
        cppCode: `int findBound(vector<int>& nums, int target, bool isFirst) {
    int low = 0, high = (int)nums.size() - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) {
            ans = mid;
            if (isFirst) high = mid - 1;
            else low = mid + 1;
        } else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return ans;
}
vector<int> searchRange(vector<int>& nums, int target) {
    return {findBound(nums, target, true), findBound(nums, target, false)};
}`,
        codeByLang: {
          cpp: `int findBound(vector<int>& nums, int target, bool isFirst) {
    int low = 0, high = (int)nums.size() - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) {
            ans = mid;
            if (isFirst) high = mid - 1;
            else low = mid + 1;
        } else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return ans;
}
vector<int> searchRange(vector<int>& nums, int target) {
    return {findBound(nums, target, true), findBound(nums, target, false)};
}`,
          java: `private int findBound(int[] nums, int target, boolean isFirst) {
    int low = 0, high = nums.length - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) {
            ans = mid;
            if (isFirst) high = mid - 1;
            else low = mid + 1;
        } else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return ans;
}
public int[] searchRange(int[] nums, int target) {
    return new int[]{findBound(nums, target, true), findBound(nums, target, false)};
}`,
          python: `def searchRange(nums: list[int], target: int) -> list[int]:
    def find_bound(is_first: bool) -> int:
        low, high, ans = 0, len(nums) - 1, -1
        while low <= high:
            mid = (low + high) // 2
            if nums[mid] == target:
                ans = mid
                if is_first: high = mid - 1
                else: low = mid + 1
            elif nums[mid] < target: low = mid + 1
            else: high = mid - 1
        return ans
    return [find_bound(True), find_bound(False)]`,
          javascript: `function searchRange(nums, target) {
  function findBound(isFirst) {
    let low = 0, high = nums.length - 1, ans = -1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (nums[mid] === target) {
        ans = mid;
        if (isFirst) high = mid - 1;
        else low = mid + 1;
      } else if (nums[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
    return ans;
  }
  return [findBound(true), findBound(false)];
}`,
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Continuing left on match finds the smallest index; continuing right finds the largest index.', te: 'సరిపోలిన తర్వాత ఎడమ/కుడి వైపు వెతకడం వల్ల ఖచ్చితమైన సరిహద్దులు దొరుకుతాయి.' },
      },
    },
    codeExplanation: [
      { line: 'if (isFirst) high = mid - 1; else low = mid + 1;', explanation: { en: 'Narrows search toward first or last occurrence after recording `ans = mid`.', te: '`ans = mid` సేవ్ చేసి మొదటి లేదా చివరి స్థానం వైపు వెతుకుతుంది.' } },
    ],
    dryRun: {
      input: 'nums = [5,7,7,8,8,10], target = 8',
      headers: ['Pass', 'mid', 'ans'],
      rows: [
        ['isFirst=true', '2(7) → 4(8) → 3(8)', '3'],
        ['isFirst=false', '2(7) → 4(8)', '4'],
      ],
      summary: { en: 'Returns [3, 4].', te: '[3, 4] return అవుతుంది.' },
    },
    complexity: {
      time: 'O(log n)',
      timeReason: { en: 'Two standard O(log n) binary searches.', te: 'రెండు O(log n) Binary Searches.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant variables.', te: 'స్థిర variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty array `[]` → `[-1, -1]`.', te: 'ఖాళీ array కు `[-1, -1]`.' }],
      commonMistakes: [{ en: 'Running second BS even when `first == -1`.', te: '`first == -1` అయినా రెండవ BS నడపడం.' }],
      observations: [{ en: 'Count of occurrences = `last - first + 1`.', te: 'మొత్తం సంఖ్య = `last - first + 1`.' }],
      relatedPatterns: ['Lower Bound / Upper Bound', 'Count Occurrences in Sorted Array'],
      followUps: [{ en: 'Count occurrences of `target` in sorted array.', te: 'Sorted array లో `target` ఎన్నిసార్లు వచ్చిందో లెక్కించండి.' }],
    },
    relatedProblemIds: ['a2z-4-1', 'a2z-4-4'],
  },

  {
    id: 'a2z-5-3',
    order: 3,
    title: 'Longest Common Prefix',
    topicId: 'strings',
    subtopic: 'Basic Strings',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-common-prefix/',
    tags: ['Strings', 'Sorting'],
    prerequisites: ['strings'],
    statement: {
      summary: {
        en: 'Find the longest common prefix string amongst an array of strings `strs`. If none exists, return `""`.',
        te: 'Strings array `strs` లో అన్ని పదాలకు ఉమ్మడిగా ఉన్న అత్యంత పొడవైన prefix ను కనుగొనండి.',
      },
      given: { en: 'Array of strings strs.', te: 'Strings array strs.' },
      find: { en: 'Longest common prefix.', te: 'అత్యంత పొడవైన ఉమ్మడి prefix.' },
      inputFormat: 'strs = ["flower","flow","flight"]',
      outputFormat: '"fl"',
      constraints: ['1 <= strs.length <= 200'],
      examples: [
        { input: '["dog","racecar","car"]', output: '""', explanation: { en: 'No common prefix.', te: 'ఉమ్మడి prefix లేదు.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Compare character-by-character vertically across all strings.', te: 'అన్ని strings లో ప్రతి అక్షరాన్ని నిలువుగా పోల్చండి.' },
        logic: { en: 'Stop at first mismatch or end of shortest string.', te: 'మొదటి తేడా రాగానే ఆపండి.' },
        algorithm: ['For i=0..strs[0].size()-1: check all strs[k][i] == strs[0][i]'],
        cppCode: `string lcpVertical(vector<string>& strs) {
    for (int i = 0; i < (int)strs[0].size(); i++) {
        for (int k = 1; k < (int)strs.size(); k++) {
            if (i >= (int)strs[k].size() || strs[k][i] != strs[0][i]) return strs[0].substr(0, i);
        }
    }
    return strs[0];
}`,
        codeByLang: {
          cpp: `string lcpVertical(vector<string>& strs) {
    for (int i = 0; i < (int)strs[0].size(); i++) {
        for (int k = 1; k < (int)strs.size(); k++) {
            if (i >= (int)strs[k].size() || strs[k][i] != strs[0][i]) return strs[0].substr(0, i);
        }
    }
    return strs[0];
}`,
          java: `String lcpVertical(String[] strs) {
    for (int i = 0; i < strs[0].length(); i++) {
        for (int k = 1; k < strs.length; k++) {
            if (i >= strs[k].length() || strs[k].charAt(i) != strs[0].charAt(i)) return strs[0].substring(0, i);
        }
    }
    return strs[0];
}`,
          python: `def lcp_vertical(strs: list[str]) -> str:
    for i, c in enumerate(strs[0]):
        for s in strs[1:]:
            if i >= len(s) or s[i] != c:
                return strs[0][:i]
    return strs[0]`,
          javascript: `function lcpVertical(strs) {
  for (let i = 0; i < strs[0].length; i++) {
    for (let k = 1; k < strs.length; k++) {
      if (i >= strs[k].length || strs[k][i] !== strs[0][i]) return strs[0].slice(0, i);
    }
  }
  return strs[0];
}`,
        },
        timeComplexity: 'O(N · L)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Sorting `strs` lexicographically lets you compare only the first and last strings.',
        te: '`strs` ను sort చేస్తే కేవలం మొదటి మరియు చివరి పదాలను పోల్చితే సరిపోతుంది.',
      },
      optimal: {
        intuition: { en: 'After sorting lexicographically, the first and last strings differ the most—so their common prefix is the common prefix of ALL strings!', te: 'Lexicographical గా sort చేస్తే మొదటి మరియు చివరి పదాలు అత్యంత భిన్నంగా ఉంటాయి; వాటి ఉమ్మడి prefix ఏ అన్ని పదాల ఉమ్మడి prefix అవుతుంది!' },
        logic: { en: 'Sort `strs`, compare `strs.front()` and `strs.back()`.', te: '`strs` sort చేసి మొదటి, చివరి పదాలను పోల్చండి.' },
        algorithm: ['sort(strs)', 'Compare first = strs[0] and last = strs.back()', 'Return matching prefix'],
        cppCode: `string longestCommonPrefix(vector<string>& strs) {
    sort(strs.begin(), strs.end());
    const string& a = strs.front(), &b = strs.back();
    int i = 0;
    while (i < (int)a.size() && i < (int)b.size() && a[i] == b[i]) i++;
    return a.substr(0, i);
}`,
        codeByLang: {
          cpp: `string longestCommonPrefix(vector<string>& strs) {
    sort(strs.begin(), strs.end());
    const string& a = strs.front(), &b = strs.back();
    int i = 0;
    while (i < (int)a.size() && i < (int)b.size() && a[i] == b[i]) i++;
    return a.substr(0, i);
}`,
          java: `public String longestCommonPrefix(String[] strs) {
    Arrays.sort(strs);
    String a = strs[0], b = strs[strs.length - 1];
    int i = 0;
    while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i)) i++;
    return a.substring(0, i);
}`,
          python: `def longestCommonPrefix(strs: list[str]) -> str:
    strs.sort()
    a, b = strs[0], strs[-1]
    i = 0
    while i < len(a) and i < len(b) and a[i] == b[i]:
        i += 1
    return a[:i]`,
          javascript: `function longestCommonPrefix(strs) {
  strs.sort();
  const a = strs[0], b = strs[strs.length - 1];
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return a.slice(0, i);
}`,
        },
        timeComplexity: 'O(N log N · L)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Every string between `a` and `b` in sorted order must share at least the common prefix of `a` and `b`.', te: 'Sorted క్రమంలో మధ్యనున్న అన్ని పదాలు `a` మరియు `b` ల ఉమ్మడి prefix ను కలిగి ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'sort(strs.begin(), strs.end());', explanation: { en: 'Orders strings so extremes `front()` and `back()` bound all others.', te: 'మొదటి మరియు చివరి పదాలు మిగతా అన్నిటినీ సూచిస్తాయి.' } },
    ],
    dryRun: {
      input: '["flower","flow","flight"]',
      headers: ['Sorted', 'a vs b', 'LCP'],
      rows: [
        ['["flight","flow","flower"]', 'flight vs flower', '"fl"'],
      ],
      summary: { en: 'Returns "fl".', te: '"fl" return అవుతుంది.' },
    },
    complexity: {
      time: 'O(N · L) vertical / O(N log N · L) sorted',
      timeReason: { en: 'Vertical scan visits at most N × L chars.', te: 'Vertical scan గరిష్టంగా N × L అక్షరాలు చూస్తుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'No extra data structures.', te: 'అదనపు memory లేదు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty string `""` in `strs` → returns `""`.', te: 'ఖాళీ string ఉంటే `""`.' }],
      commonMistakes: [{ en: 'Forgetting bounds check `i < b.size()`.', te: '`i < b.size()` మర్చిపోవడం.' }],
      observations: [{ en: 'Trie also solves LCP cleanly.', te: 'Trie తో కూడా LCP చేయవచ్చు.' }],
      relatedPatterns: ['Trie', 'Longest Common Substring'],
      followUps: [{ en: 'Solve using a Trie.', te: 'Trie ఉపయోగించి చేయండి.' }],
    },
    relatedProblemIds: ['a2z-5-1', 'a2z-17-1'],
  },

  {
    id: 'a2z-5-4',
    order: 4,
    title: 'Isomorphic Strings',
    topicId: 'strings',
    subtopic: 'Basic Strings',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/isomorphic-strings/',
    tags: ['Strings', 'Hashing'],
    prerequisites: ['strings'],
    statement: {
      summary: {
        en: 'Two strings `s` and `t` are isomorphic if characters in `s` can be replaced to get `t` with a strict 1-to-1 (bijective) mapping.',
        te: '`s` లోని ప్రతి అక్షరం `t` లోని ఒకే ఒక్క ప్రత్యేక అక్షరానికి map అయితే (1-to-1 mapping), ఆ రెండు strings ను Isomorphic అంటారు.',
      },
      given: { en: 'Equal-length strings s and t.', te: 'సమాన పొడవు గల strings s మరియు t.' },
      find: { en: 'true if isomorphic, else false.', te: 'Isomorphic అయితే true, లేకపోతే false.' },
      inputFormat: 's = "egg", t = "add"',
      outputFormat: 'true',
      constraints: ['1 <= s.length <= 5 * 10^4'],
      examples: [
        { input: 's = "foo", t = "bar"', output: 'false', explanation: { en: 'o cannot map to both a and r.', te: 'o అనేది a మరియు r రెండింటికీ map కాలేదు.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check first-occurrence indices of `s[i]` and `t[i]` using `find`.', te: 'ప్రతి అక్షరం మొదట కనిపించిన స్థానాన్ని పోల్చండి.' },
        logic: { en: 'O(n²) scan.', te: 'O(n²) సమయం.' },
        algorithm: ['For i=0..n-1: if s.find(s[i]) != t.find(t[i]) return false'],
        cppCode: `bool isIsomorphicBrute(string s, string t) {
    for (int i = 0; i < (int)s.size(); i++)
        if (s.find(s[i]) != t.find(t[i])) return false;
    return true;
}`,
        codeByLang: {
          cpp: `bool isIsomorphicBrute(string s, string t) {
    for (int i = 0; i < (int)s.size(); i++)
        if (s.find(s[i]) != t.find(t[i])) return false;
    return true;
}`,
          java: `boolean isIsomorphicBrute(String s, String t) {
    for (int i = 0; i < s.length(); i++)
        if (s.indexOf(s.charAt(i)) != t.indexOf(t.charAt(i))) return false;
    return true;
}`,
          python: `def is_isomorphic_brute(s: str, t: str) -> bool:
    return [s.index(c) for c in s] == [t.index(c) for c in t]`,
          javascript: `function isIsomorphicBrute(s, t) {
  for (let i = 0; i < s.length; i++)
    if (s.indexOf(s[i]) !== t.indexOf(t[i])) return false;
  return true;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Two 256-entry last-seen arrays validate the bijection in O(n) time and O(1) space.',
        te: 'రెండు 256-entry arrays O(n) time మరియు O(1) space ఇస్తాయి.',
      },
      optimal: {
        intuition: { en: 'Track `lastS[s[i]]` and `lastT[t[i]]` (initialized to 0; store `i + 1`). If they differ at any `i`, the 1-to-1 mapping is violated!', te: '`lastS[s[i]]` మరియు `lastT[t[i]]` లలో చివరిగా కనిపించిన index (`i + 1`) ఉంచి పోల్చండి; తేడా వస్తే false!' },
        logic: { en: 'O(n) single pass with two 256-int arrays.', te: 'రెండు 256-int arrays తో O(n) pass.' },
        algorithm: ['int m1[256]={0}, m2[256]={0}', 'For i=0..n-1: if m1[s[i]] != m2[t[i]] return false; m1[s[i]]=m2[t[i]]=i+1', 'return true'],
        cppCode: `bool isIsomorphic(string s, string t) {
    int m1[256] = {0}, m2[256] = {0};
    for (int i = 0; i < (int)s.size(); i++) {
        if (m1[(unsigned char)s[i]] != m2[(unsigned char)t[i]]) return false;
        m1[(unsigned char)s[i]] = m2[(unsigned char)t[i]] = i + 1;
    }
    return true;
}`,
        codeByLang: {
          cpp: `bool isIsomorphic(string s, string t) {
    int m1[256] = {0}, m2[256] = {0};
    for (int i = 0; i < (int)s.size(); i++) {
        if (m1[(unsigned char)s[i]] != m2[(unsigned char)t[i]]) return false;
        m1[(unsigned char)s[i]] = m2[(unsigned char)t[i]] = i + 1;
    }
    return true;
}`,
          java: `public boolean isIsomorphic(String s, String t) {
    int[] m1 = new int[256], m2 = new int[256];
    for (int i = 0; i < s.length(); i++) {
        if (m1[s.charAt(i)] != m2[t.charAt(i)]) return false;
        m1[s.charAt(i)] = m2[t.charAt(i)] = i + 1;
    }
    return true;
}`,
          python: `def isIsomorphic(s: str, t: str) -> bool:
    return len(set(zip(s, t))) == len(set(s)) == len(set(t))`,
          javascript: `function isIsomorphic(s, t) {
  const m1 = new Int32Array(256), m2 = new Int32Array(256);
  for (let i = 0; i < s.length; i++) {
    const a = s.charCodeAt(i), b = t.charCodeAt(i);
    if (m1[a] !== m2[b]) return false;
    m1[a] = m2[b] = i + 1;
  }
  return true;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Both characters must have last appeared at the exact same position to preserve a bijection.', te: 'రెండు అక్షరాలు ఒకే స్థానంలో చివరిసారిగా కనిపిస్తేనే 1-to-1 mapping ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'm1[s[i]] = m2[t[i]] = i + 1;', explanation: { en: 'Stores `i + 1` so index 0 is distinct from uninitialized `0`.', te: '0వ index ను uninitialized `0` నుండి వేరు చేయడానికి `i + 1` store చేస్తాము.' } },
    ],
    dryRun: {
      input: 's = "ab", t = "aa"',
      headers: ['i', 'm1[s[i]]', 'm2[t[i]]', 'Result'],
      rows: [
        ['0', '0', '0', 'set to 1'],
        ['1', '0', '1', '0 != 1 → false'],
      ],
      summary: { en: 'Detects 2-to-1 collision and returns false.', te: 'False return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single linear pass.', te: 'ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Fixed 256-int arrays.', te: 'స్థిర 256-int arrays.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Two chars in `s` mapping to the same char in `t` (`"ab"`, `"aa"`).', te: 'రెండు వేర్వేరు అక్షరాలు ఒకే అక్షరానికి map కావడం.' }],
      commonMistakes: [{ en: 'Checking only one-way mapping (`s -> t`) without `t -> s`.', te: 'కేవలం `s -> t` మాత్రమే తనిఖీ చేయడం.' }],
      observations: [{ en: 'Same pattern as Word Pattern.', te: 'Word Pattern కూడా ఇదే విధానం.' }],
      relatedPatterns: ['Word Pattern', 'Valid Anagram'],
      followUps: [{ en: 'Solve Word Pattern (mapping words to pattern chars).', te: 'Word Pattern సమస్యను చేయండి.' }],
    },
    relatedProblemIds: ['a2z-5-2'],
  },

  {
    id: 'a2z-6-4',
    order: 4,
    title: 'Merge Two Sorted Linked Lists',
    topicId: 'linked-list',
    subtopic: 'Medium Problems on LL',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/merge-two-sorted-lists/',
    tags: ['Linked List', 'Two Pointers'],
    prerequisites: ['linked-list'],
    statement: {
      summary: {
        en: 'Merge two sorted singly linked lists `list1` and `list2` into one sorted linked list by splicing their nodes together.',
        te: 'రెండు sorted linked lists `list1`, `list2` లను ఒకే sorted linked list గా కలపండి.',
      },
      given: { en: 'Heads list1 and list2.', te: 'Heads list1 మరియు list2.' },
      find: { en: 'Head of merged sorted list.', te: 'కలిపిన sorted list head.' },
      inputFormat: 'list1 = [1,2,4], list2 = [1,3,4]',
      outputFormat: '[1,1,2,3,4,4]',
      constraints: ['0 <= nodes <= 50'],
      examples: [
        { input: '1->2->4 and 1->3->4', output: '1->1->2->3->4->4', explanation: { en: 'Pick smaller node at each step.', te: 'ప్రతి దశలో చిన్న node ను ఎంచుకోండి.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Copy all values to a vector, sort it, and build a new list.', te: 'అన్ని విలువలను vector లో వేసి sort చేసి కొత్త list నిర్మించండి.' },
        logic: { en: 'O((n+m) log(n+m)) time, O(n+m) space.', te: 'O((n+m) log(n+m)) సమయం.' },
        algorithm: ['Collect values', 'Sort', 'Create new ListNodes'],
        cppCode: `ListNode* mergeBrute(ListNode* a, ListNode* b) {
    vector<int> v;
    for (; a; a = a->next) v.push_back(a->val);
    for (; b; b = b->next) v.push_back(b->val);
    sort(v.begin(), v.end());
    ListNode dummy(0), *cur = &dummy;
    for (int x : v) { cur->next = new ListNode(x); cur = cur->next; }
    return dummy.next;
}`,
        codeByLang: {
          cpp: `ListNode* mergeBrute(ListNode* a, ListNode* b) {
    vector<int> v;
    for (; a; a = a->next) v.push_back(a->val);
    for (; b; b = b->next) v.push_back(b->val);
    sort(v.begin(), v.end());
    ListNode dummy(0), *cur = &dummy;
    for (int x : v) { cur->next = new ListNode(x); cur = cur->next; }
    return dummy.next;
}`,
          java: `ListNode mergeBrute(ListNode a, ListNode b) {
    List<Integer> v = new ArrayList<>();
    for (; a != null; a = a.next) v.add(a.val);
    for (; b != null; b = b.next) v.add(b.val);
    Collections.sort(v);
    ListNode dummy = new ListNode(0), cur = dummy;
    for (int x : v) { cur.next = new ListNode(x); cur = cur.next; }
    return dummy.next;
}`,
          python: `def merge_brute(a, b):
    v = []
    while a: v.append(a.val); a = a.next
    while b: v.append(b.val); b = b.next
    v.sort()
    dummy = cur = ListNode(0)
    for x in v: cur.next = ListNode(x); cur = cur.next
    return dummy.next`,
          javascript: `function mergeBrute(a, b) {
  const v = [];
  while (a) { v.push(a.val); a = a.next; }
  while (b) { v.push(b.val); b = b.next; }
  v.sort((x, y) => x - y);
  const dummy = new ListNode(0); let cur = dummy;
  for (const x of v) { cur.next = new ListNode(x); cur = cur.next; }
  return dummy.next;
}`,
        },
        timeComplexity: 'O((n+m) log(n+m))',
        spaceComplexity: 'O(n + m)',
      },
      betterNote: {
        en: 'Using a `dummy` sentinel node splices existing nodes in O(n + m) time and O(1) space.',
        te: '`dummy` node వాడి O(n + m) time మరియు O(1) space లో కలపవచ్చు.',
      },
      optimal: {
        intuition: { en: 'Use a `dummy` node and `tail` pointer. Compare `list1->val` and `list2->val`, attach the smaller node to `tail->next`, and advance. Attach any remaining tail at the end.', te: '`dummy` node తీసుకుని `list1`, `list2` లలో చిన్న node ను `tail->next` కు జత చేస్తూ ముందుకు వెళ్ళండి.' },
        logic: { en: 'In-place pointer splicing in O(n + m) time, O(1) extra space.', te: 'O(n + m) సమయం, O(1) space.' },
        algorithm: ['dummy(0), tail = &dummy', 'while l1 && l2: attach smaller', 'tail->next = l1 ? l1 : l2', 'return dummy.next'],
        cppCode: `ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }
        else { tail->next = l2; l2 = l2->next; }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}`,
        codeByLang: {
          cpp: `ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }
        else { tail->next = l2; l2 = l2->next; }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}`,
          java: `public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0), tail = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
        else { tail.next = l2; l2 = l2.next; }
        tail = tail.next;
    }
    tail.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}`,
          python: `def mergeTwoLists(l1, l2):
    dummy = tail = ListNode(0)
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1; l1 = l1.next
        else:
            tail.next = l2; l2 = l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next`,
          javascript: `function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1; l1 = l1.next; }
    else { tail.next = l2; l2 = l2.next; }
    tail = tail.next;
  }
  tail.next = l1 || l2;
  return dummy.next;
}`,
        },
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Every step appends the minimum remaining element, preserving sorted order.', te: 'ప్రతి దశలో మిగిలిన వాటిలో కనిష్ట node జత చేయబడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'tail->next = l1 ? l1 : l2;', explanation: { en: 'Attaches the entire remaining non-empty list in O(1).', te: 'మిగిలిన list ను O(1) లో జత చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'l1 = [1, 4], l2 = [2, 3]',
      headers: ['l1', 'l2', 'Merged'],
      rows: [
        ['1', '2', '1'],
        ['4', '2', '1->2'],
        ['4', '3', '1->2->3'],
        ['4', 'NULL', '1->2->3->4'],
      ],
      summary: { en: 'Merged list: 1->2->3->4.', te: '1->2->3->4.' },
    },
    complexity: {
      time: 'O(n + m)',
      timeReason: { en: 'Visits each node at most once.', te: 'ప్రతి node ఒక్కసారి మాత్రమే సందర్శించబడుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'In-place pointer rewiring.', te: 'అదనపు nodes నిర్మించబడవు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'One or both lists empty.', te: 'ఒకటి లేదా రెండూ ఖాళీగా ఉన్నప్పుడు.' }],
      commonMistakes: [{ en: 'Creating new `ListNode` objects instead of reusing existing ones.', te: 'కొత్త nodes సృష్టించడం.' }],
      observations: [{ en: 'Building block for Merge K Sorted Lists & Sort List.', te: 'Merge K Lists మరియు Sort List కు పునాది.' }],
      relatedPatterns: ['Merge K Sorted Lists', 'Sort List'],
      followUps: [{ en: 'Merge K sorted lists using a Min-Heap.', te: 'Min-Heap తో K lists కలపండి.' }],
    },
    relatedProblemIds: ['a2z-6-2', 'a2z-11-3'],
  },

  {
    id: 'a2z-6-5',
    order: 5,
    title: 'Remove Nth Node From End of List',
    topicId: 'linked-list',
    subtopic: 'Medium Problems on LL',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
    tags: ['Linked List', 'Two Pointers'],
    prerequisites: ['linked-list'],
    statement: {
      summary: {
        en: 'Given the `head` of a linked list, remove the `n`-th node from the end of the list in one pass and return its head.',
        te: 'Linked list లో చివరి నుండి `n`-వ node ను ఒకే pass లో తొలగించి కొత్త head ను return చేయండి.',
      },
      given: { en: 'Head of LL and integer n.', te: 'LL head మరియు n.' },
      find: { en: 'Head after removing n-th node from end.', te: 'Node తొలగించిన తర్వాత head.' },
      inputFormat: 'head = [1,2,3,4,5], n = 2',
      outputFormat: '[1,2,3,5]',
      constraints: ['1 <= length <= 30', '1 <= n <= length'],
      examples: [
        { input: '[1,2,3,4,5], n = 2', output: '[1,2,3,5]', explanation: { en: '2nd node from end is 4.', te: 'చివరి నుండి 2వ node 4 తొలగించబడింది.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Count length `L` in pass 1, then walk `L - n - 1` steps in pass 2.', te: 'మొదట పొడవు `L` లెక్కించి, రెండవసారి `L - n - 1` అడుగులు వెళ్ళండి.' },
        logic: { en: 'Two-pass deletion.', te: 'రెండు passes.' },
        algorithm: ['Find L', 'If n == L return head->next', 'Walk L - n - 1 and bypass'],
        cppCode: `ListNode* removeNthBrute(ListNode* head, int n) {
    int L = 0; for (auto* c = head; c; c = c->next) L++;
    if (n == L) return head->next;
    auto* c = head;
    for (int i = 0; i < L - n - 1; i++) c = c->next;
    c->next = c->next->next;
    return head;
}`,
        codeByLang: {
          cpp: `ListNode* removeNthBrute(ListNode* head, int n) {
    int L = 0; for (auto* c = head; c; c = c->next) L++;
    if (n == L) return head->next;
    auto* c = head;
    for (int i = 0; i < L - n - 1; i++) c = c->next;
    c->next = c->next->next;
    return head;
}`,
          java: `ListNode removeNthBrute(ListNode head, int n) {
    int L = 0; for (ListNode c = head; c != null; c = c.next) L++;
    if (n == L) return head.next;
    ListNode c = head;
    for (int i = 0; i < L - n - 1; i++) c = c.next;
    c.next = c.next.next;
    return head;
}`,
          python: `def remove_nth_brute(head, n):
    L, c = 0, head
    while c: L += 1; c = c.next
    if n == L: return head.next
    c = head
    for _ in range(L - n - 1): c = c.next
    c.next = c.next.next
    return head`,
          javascript: `function removeNthBrute(head, n) {
  let L = 0, c = head;
  while (c) { L++; c = c.next; }
  if (n === L) return head.next;
  c = head;
  for (let i = 0; i < L - n - 1; i++) c = c.next;
  c.next = c.next.next;
  return head;
}`,
        },
        timeComplexity: 'O(2L)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Two pointers separated by `n` steps delete the target in a single pass.',
        te: 'రెండు pointers మధ్య `n` అడుగుల దూరం ఉంచితే ఒకే pass లో delete చేయవచ్చు.',
      },
      optimal: {
        intuition: { en: 'Use a `dummy` node before `head`. Advance `fast` by `n` steps, then move both `slow` and `fast` until `fast->next == nullptr`. Now `slow->next` is the node to delete!', te: '`dummy` node వాడి `fast` ను `n` అడుగులు ముందుకు పంపి, ఆపై `slow`, `fast` లను కలిపి కదిలిస్తే `slow->next` తొలగించాల్సిన node అవుతుంది!' },
        logic: { en: 'Single pass, O(1) space, handles deleting `head` seamlessly.', te: 'ఒకే pass లో O(1) space.' },
        algorithm: ['dummy->next = head; slow = fast = &dummy', 'Advance fast n times', 'While fast->next: slow=slow->next, fast=fast->next', 'slow->next = slow->next->next'],
        cppCode: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode *slow = &dummy, *fast = &dummy;
    for (int i = 0; i < n; i++) fast = fast->next;
    while (fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next;
    }
    slow->next = slow->next->next;
    return dummy.next;
}`,
        codeByLang: {
          cpp: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode *slow = &dummy, *fast = &dummy;
    for (int i = 0; i < n; i++) fast = fast->next;
    while (fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next;
    }
    slow->next = slow->next->next;
    return dummy.next;
}`,
          java: `public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode slow = dummy, fast = dummy;
    for (int i = 0; i < n; i++) fast = fast.next;
    while (fast.next != null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}`,
          python: `def removeNthFromEnd(head, n: int):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,
          javascript: `function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let slow = dummy, fast = dummy;
  for (let i = 0; i < n; i++) fast = fast.next;
  while (fast.next !== null) {
    slow = slow.next;
    fast = fast.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
}`,
        },
        timeComplexity: 'O(L)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Gap of `n` nodes between `slow` and `fast` puts `slow` right before the n-th from end when `fast` reaches the tail.', te: '`slow` మరియు `fast` మధ్య `n` దూరం ఉండటం వల్ల `fast` చివరకు చేరినప్పుడు `slow` సరైన స్థానంలో ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'ListNode dummy(0); dummy.next = head;', explanation: { en: 'Eliminates special-casing deletion of the head node (`n == L`).', te: '`head` ను delete చేయాల్సిన special case ను సులభతరం చేస్తుంది.' } },
    ],
    dryRun: {
      input: '[1,2,3,4], n = 2',
      headers: ['Step', 'slow', 'fast'],
      rows: [
        ['After n=2 steps', 'dummy', '2'],
        ['Move until fast->next==null', '2', '4'],
        ['Delete slow->next (3)', '[1,2,4]', '-'],
      ],
      summary: { en: 'Result: [1, 2, 4].', te: 'ఫలితం: [1, 2, 4].' },
    },
    complexity: {
      time: 'O(L)',
      timeReason: { en: 'Single pass.', te: 'ఒకే pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Two pointers + dummy.', te: 'రెండు pointers మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Removing the head node (`n == length`), or single-node list (`[1], n=1` → `[]`).', te: 'Head node ను తొలగించడం లేదా single node.' }],
      commonMistakes: [{ en: 'Not using a dummy node and crashing when `n == length`.', te: 'Dummy node లేక `n == length` వద్ద crash కావడం.' }],
      observations: [{ en: 'Gap-pointer technique.', te: 'Gap-pointer పద్ధతి.' }],
      relatedPatterns: ['Middle of Linked List', 'Delete Middle Node'],
      followUps: [{ en: 'Delete the middle node in one pass.', te: 'ఒకే pass లో మధ్య node ను delete చేయండి.' }],
    },
    relatedProblemIds: ['a2z-6-1', 'a2z-6-6'],
  },

  {
    id: 'a2z-6-6',
    order: 6,
    title: 'Palindrome Linked List',
    topicId: 'linked-list',
    subtopic: 'Medium Problems on LL',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/palindrome-linked-list/',
    tags: ['Linked List', 'Two Pointers', 'Reversal'],
    prerequisites: ['linked-list'],
    statement: {
      summary: {
        en: 'Given the `head` of a singly linked list, return `true` if it is a palindrome in O(n) time and O(1) extra space.',
        te: 'Singly linked list palindrome అవునో కాదో O(n) time మరియు O(1) extra space లో తనిఖీ చేయండి.',
      },
      given: { en: 'Head of LL.', te: 'LL head.' },
      find: { en: 'true if palindrome, else false.', te: 'Palindrome అయితే true, లేకపోతే false.' },
      inputFormat: '1 -> 2 -> 2 -> 1',
      outputFormat: 'true',
      constraints: ['1 <= nodes <= 10^5'],
      examples: [
        { input: '1 -> 2', output: 'false', explanation: { en: '1 != 2.', te: '1 != 2 కాబట్టి false.' } },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Copy values into a vector and check with two pointers.', te: 'విలువలను vector లో వేసి two pointers తో చూడండి.' },
        logic: { en: 'O(n) time, O(n) space.', te: 'O(n) time, O(n) space.' },
        algorithm: ['Copy to vector', 'Compare front and back'],
        cppCode: `bool isPalinBrute(ListNode* head) {
    vector<int> v;
    for (auto* c = head; c; c = c->next) v.push_back(c->val);
    int l = 0, r = (int)v.size() - 1;
    while (l < r) if (v[l++] != v[r--]) return false;
    return true;
}`,
        codeByLang: {
          cpp: `bool isPalinBrute(ListNode* head) {
    vector<int> v;
    for (auto* c = head; c; c = c->next) v.push_back(c->val);
    int l = 0, r = (int)v.size() - 1;
    while (l < r) if (v[l++] != v[r--]) return false;
    return true;
}`,
          java: `boolean isPalinBrute(ListNode head) {
    List<Integer> v = new ArrayList<>();
    for (ListNode c = head; c != null; c = c.next) v.add(c.val);
    int l = 0, r = v.size() - 1;
    while (l < r) if (!v.get(l++).equals(v.get(r--))) return false;
    return true;
}`,
          python: `def is_palin_brute(head) -> bool:
    v = []
    while head: v.append(head.val); head = head.next
    return v == v[::-1]`,
          javascript: `function isPalinBrute(head) {
  const v = [];
  while (head) { v.push(head.val); head = head.next; }
  let l = 0, r = v.length - 1;
  while (l < r) if (v[l++] !== v[r--]) return false;
  return true;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Find middle + reverse second half + compare achieves O(1) extra space.',
        te: 'మధ్య node కనుగొని రెండవ సగాన్ని reverse చేయడం ద్వారా O(1) space వస్తుంది.',
      },
      optimal: {
        intuition: { en: '1) Find middle via slow/fast pointers. 2) Reverse the second half in-place. 3) Compare first half and reversed second half node-by-node.', te: '1) Slow/fast తో మధ్యకు వెళ్ళండి. 2) రెండవ సగాన్ని reverse చేయండి. 3) రెండు సగాలను పోల్చండి.' },
        logic: { en: 'O(n) time, O(1) auxiliary space.', te: 'O(n) time, O(1) space.' },
        algorithm: ['Find mid with slow/fast', 'Reverse slow->next (or slow)', 'Compare p1 and p2'],
        cppCode: `bool isPalindrome(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    ListNode *prev = nullptr, *curr = slow;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    ListNode *p1 = head, *p2 = prev;
    while (p2) {
        if (p1->val != p2->val) return false;
        p1 = p1->next; p2 = p2->next;
    }
    return true;
}`,
        codeByLang: {
          cpp: `bool isPalindrome(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    ListNode *prev = nullptr, *curr = slow;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    ListNode *p1 = head, *p2 = prev;
    while (p2) {
        if (p1->val != p2->val) return false;
        p1 = p1->next; p2 = p2->next;
    }
    return true;
}`,
          java: `public boolean isPalindrome(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
    ListNode prev = null, curr = slow;
    while (curr != null) {
        ListNode nxt = curr.next; curr.next = prev; prev = curr; curr = nxt;
    }
    ListNode p1 = head, p2 = prev;
    while (p2 != null) {
        if (p1.val != p2.val) return false;
        p1 = p1.next; p2 = p2.next;
    }
    return true;
}`,
          python: `def isPalindrome(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next; fast = fast.next.next
    prev, curr = None, slow
    while curr:
        nxt = curr.next; curr.next = prev; prev = curr; curr = nxt
    p1, p2 = head, prev
    while p2:
        if p1.val != p2.val: return False
        p1 = p1.next; p2 = p2.next
    return True`,
          javascript: `function isPalindrome(head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  let prev = null, curr = slow;
  while (curr) { const nxt = curr.next; curr.next = prev; prev = curr; curr = nxt; }
  let p1 = head, p2 = prev;
  while (p2) {
    if (p1.val !== p2.val) return false;
    p1 = p1.next; p2 = p2.next;
  }
  return true;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Reversing from `slow` compares the exact mirror positions from both ends.', te: '`slow` నుండి reverse చేయడం వల్ల రెండు చివరల నుండి సమాన స్థానాలు పోల్చబడతాయి.' },
      },
    },
    codeExplanation: [
      { line: 'while (p2) { if (p1->val != p2->val) return false; ... }', explanation: { en: 'Stops when `p2` (reversed second half) finishes, which handles odd-length center nodes cleanly.', te: 'బేసి సంఖ్య పొడవు ఉన్నా `p2` వరకు పోల్చడం సరిపోతుంది.' } },
    ],
    dryRun: {
      input: '1 -> 2 -> 2 -> 1',
      headers: ['Stage', 'State'],
      rows: [
        ['Mid', 'slow at 2nd 2'],
        ['Reverse 2nd half', '1 -> 2'],
        ['Compare', '1==1, 2==2 → true'],
      ],
      summary: { en: 'Returns true.', te: 'True return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Three O(n/2) passes.', te: 'మూడు O(n/2) passes.' },
      space: 'O(1)',
      spaceReason: { en: 'In-place reversal.', te: 'In-place reversal.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single node → true.', te: 'ఒకే node కు true.' }],
      commonMistakes: [{ en: 'Not restoring the list if the interviewer requires preserving input.', te: 'అవసరమైతే మళ్ళీ list ను పాత స్థితికి తీసుకురావాలి.' }],
      observations: [{ en: 'Combines Middle of LL + Reverse LL.', te: 'Middle of LL మరియు Reverse LL కలయిక.' }],
      relatedPatterns: ['Middle of Linked List', 'Reverse Linked List'],
      followUps: [{ en: 'Restore the original list before returning.', te: 'Return చేసే ముందు అసలు list ను పునరుద్ధరించండి.' }],
    },
    relatedProblemIds: ['a2z-6-1', 'a2z-6-2'],
  },
];
