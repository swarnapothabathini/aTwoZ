import type { Problem } from '../../types/dsa';

export const STRIVER_STEPS_1_TO_4_EXTRA: Problem[] = [
  {
    id: 'a2z-1-3',
    order: 3,
    title: 'Check Palindrome Number',
    topicId: 'basics',
    subtopic: 'Basic Maths',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/palindrome-number/',
    tags: ['Math', 'Digits'],
    prerequisites: ['basics'],
    statement: {
      summary: {
        en: 'Given an integer x, return true if x is a palindrome (reads the same forward and backward), and false otherwise.',
        te: 'పూర్ణాంకం x ఇచ్చినప్పుడు, అది ముందు నుండి వెనుకకు మరియు వెనుక నుండి ముందుకు ఒకేలా ఉంటే (palindrome) true, లేకపోతే false return చేయండి.',
      },
      given: { en: 'An integer x.', te: 'పూర్ణాంకం x.' },
      find: { en: 'Boolean indicating whether x is a palindrome.', te: 'x palindrome అవునో కాదో తెలిపే boolean.' },
      inputFormat: 'x = 121',
      outputFormat: 'true',
      constraints: ['-2^31 <= x <= 2^31 - 1'],
      examples: [
        {
          input: 'x = 121',
          output: 'true',
          explanation: { en: '121 reversed is 121.', te: '121 ను తిరగరాస్తే 121 వస్తుంది.' },
        },
        {
          input: 'x = -121',
          output: 'false',
          explanation: { en: 'Negative numbers are never palindromes due to the minus sign.', te: 'రుణాత్మక సంఖ్యలు `-` గుర్తు వల్ల palindromes కావు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Convert the integer to a string and compare with its reverse.', te: 'సంఖ్యను string గా మార్చి, దాని reverse తో పోల్చండి.' },
        logic: { en: 'Negative numbers return false; convert to string and use two pointers.', te: 'String గా మార్చి రెండు వైపుల నుండి పోల్చండి.' },
        algorithm: ['If x < 0 return false', 's = to_string(x)', 'Compare s with reversed s'],
        cppCode: `bool isPalindromeBrute(int x) {
    if (x < 0) return false;
    string s = to_string(x);
    string r = s;
    reverse(r.begin(), r.end());
    return s == r;
}`,
        codeByLang: {
          cpp: `bool isPalindromeBrute(int x) {
    if (x < 0) return false;
    string s = to_string(x);
    string r = s;
    reverse(r.begin(), r.end());
    return s == r;
}`,
          java: `boolean isPalindromeBrute(int x) {
    if (x < 0) return false;
    String s = Integer.toString(x);
    return s.equals(new StringBuilder(s).reverse().toString());
}`,
          python: `def is_palindrome_brute(x: int) -> bool:
    if x < 0:
        return False
    s = str(x)
    return s == s[::-1]`,
          javascript: `function isPalindromeBrute(x) {
  if (x < 0) return false;
  const s = String(x);
  return s === s.split('').reverse().join('');
}`,
        },
        timeComplexity: 'O(log10(x))',
        spaceComplexity: 'O(log10(x))',
        limitations: { en: 'Allocates extra string memory.', te: 'String కోసం అదనపు memory తీసుకుంటుంది.' },
      },
      betterNote: {
        en: 'Reversing only half of the digits in-place achieves O(1) space and avoids integer overflow.',
        te: 'సగం అంకెలను మాత్రమే reverse చేయడం వల్ల O(1) space మరియు overflow లేకుండా సమాధానం వస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Reverse only the second half of the digits and compare with the remaining first half.', te: 'సగం అంకెలను మాత్రమే reverse చేసి మొదటి సగంతో పోల్చండి.' },
        logic: { en: 'If `x < 0` or `(x % 10 == 0 && x != 0)`, return false. Loop while `x > rev`: push `x % 10` to `rev`, divide `x /= 10`.', te: '`x > rev` ఉన్నంతవరకు చివరి అంకెను `rev` లోకి చేర్చుతూ `x /= 10` చేయండి.' },
        algorithm: ['If x < 0 || (x % 10 == 0 && x != 0) return false', 'rev = 0; while x > rev: rev = rev*10 + x%10; x /= 10', 'return x == rev || x == rev/10'],
        cppCode: `bool isPalindrome(int x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    int rev = 0;
    while (x > rev) {
        rev = rev * 10 + (x % 10);
        x /= 10;
    }
    return x == rev || x == rev / 10;
}`,
        codeByLang: {
          cpp: `bool isPalindrome(int x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    int rev = 0;
    while (x > rev) {
        rev = rev * 10 + (x % 10);
        x /= 10;
    }
    return x == rev || x == rev / 10;
}`,
          java: `public boolean isPalindrome(int x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    int rev = 0;
    while (x > rev) {
        rev = rev * 10 + (x % 10);
        x /= 10;
    }
    return x == rev || x == rev / 10;
}`,
          python: `def isPalindrome(x: int) -> bool:
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    rev = 0
    while x > rev:
        rev = rev * 10 + (x % 10)
        x //= 10
    return x == rev or x == rev // 10`,
          javascript: `function isPalindrome(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let rev = 0;
  while (x > rev) {
    rev = rev * 10 + (x % 10);
    x = Math.floor(x / 10);
  }
  return x === rev || x === Math.floor(rev / 10);
}`,
        },
        timeComplexity: 'O(log10(x))',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'For odd-length palindromes, the middle digit ends up as the last digit of `rev`, so `x == rev / 10` strips it cleanly.', te: 'బేసి సంఖ్య పొడవు గల palindromes లో మధ్య అంకె `rev / 10` ద్వారా తొలగించబడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (x < 0 || (x % 10 == 0 && x != 0)) return false;', explanation: { en: 'Rejects negatives and trailing-zero numbers (e.g., 10) immediately.', te: 'రుణాత్మక సంఖ్యలు మరియు 0 తో ముగిసే సంఖ్యలను (10 వంటివి) వెంటనే తిరస్కరిస్తుంది.' } },
    ],
    dryRun: {
      input: 'x = 1221',
      headers: ['Step', 'x', 'rev', 'x > rev?'],
      rows: [
        ['init', '1221', '0', 'Yes'],
        ['1', '122', '1', 'Yes'],
        ['2', '12', '12', 'No (stop) → x == rev → true'],
      ],
      summary: { en: 'Stops at halfway point and returns true.', te: 'సగంలో ఆగి true return చేస్తుంది.' },
    },
    complexity: {
      time: 'O(log10(x))',
      timeReason: { en: 'Processes half of the decimal digits.', te: 'సగం అంకెలను మాత్రమే ప్రాసెస్ చేస్తుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant scalar variables.', te: 'స్థిర variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'x = 0 → true; x = 10 → false.', te: 'x = 0 కు true; x = 10 కు false.' }],
      commonMistakes: [{ en: 'Reversing the entire 32-bit integer (can overflow on 2147483647).', te: 'మొత్తం సంఖ్యను reverse చేస్తే overflow రావచ్చు.' }],
      observations: [{ en: 'Half-reversal is both overflow-safe and O(1) space.', te: 'సగం reverse చేయడం overflow నుండి రక్షిస్తుంది.' }],
      relatedPatterns: ['Reverse Integer', 'Palindrome Linked List'],
      followUps: [{ en: 'How to check palindrome in a Linked List in O(1) space?', te: 'Linked List లో O(1) space లో palindrome ఎలా తనిఖీ చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-1-1'],
  },

  {
    id: 'a2z-3-4',
    order: 4,
    title: 'Sort an Array of 0s, 1s and 2s (Dutch National Flag)',
    topicId: 'arrays',
    subtopic: 'Medium',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/sort-colors/',
    tags: ['Arrays', 'Two Pointers', 'Dutch National Flag'],
    prerequisites: ['arrays', 'sorting'],
    statement: {
      summary: {
        en: 'Given an array containing only 0s, 1s, and 2s, sort it in-place in a single pass without using built-in sort.',
        te: 'కేవలం 0లు, 1లు మరియు 2లు మాత్రమే ఉన్న array ను built-in sort వాడకుండా ఒకే pass లో in-place sort చేయండి.',
      },
      given: { en: 'Array nums with values in {0, 1, 2}.', te: '{0, 1, 2} విలువలు గల array nums.' },
      find: { en: 'In-place sorted array.', te: 'Sort అయిన array.' },
      inputFormat: 'nums = [2, 0, 2, 1, 1, 0]',
      outputFormat: '[0, 0, 1, 1, 2, 2]',
      constraints: ['1 <= nums.length <= 300', 'nums[i] in {0, 1, 2}'],
      examples: [
        {
          input: 'nums = [2, 0, 2, 1, 1, 0]',
          output: '[0, 0, 1, 1, 2, 2]',
          explanation: { en: 'All 0s first, then 1s, then 2s.', te: 'ముందు 0లు, తర్వాత 1లు, చివరగా 2లు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use standard sorting in O(n log n).', te: 'సాధారణ sorting వాడండి.' },
        logic: { en: 'Call sort().', te: 'sort() వాడండి.' },
        algorithm: ['sort(nums.begin(), nums.end())'],
        cppCode: `void sortColorsBrute(vector<int>& nums) {
    sort(nums.begin(), nums.end());
}`,
        codeByLang: {
          cpp: `void sortColorsBrute(vector<int>& nums) {
    sort(nums.begin(), nums.end());
}`,
          java: `void sortColorsBrute(int[] nums) {
    Arrays.sort(nums);
}`,
          python: `def sort_colors_brute(nums: list[int]) -> None:
    nums.sort()`,
          javascript: `function sortColorsBrute(nums) {
  nums.sort((a, b) => a - b);
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)',
      },
      better: {
        intuition: { en: 'Count occurrences of 0, 1, and 2 in pass 1, then overwrite array in pass 2.', te: '0, 1, 2 ల సంఖ్యను లెక్కించి, రెండవ pass లో array ను నింపండి.' },
        logic: { en: 'Two passes, O(2n) time, O(1) space.', te: 'రెండు passes లో O(n) సమయం.' },
        algorithm: ['Count c0, c1, c2', 'Fill c0 zeros, c1 ones, c2 twos'],
        cppCode: `void sortColorsBetter(vector<int>& nums) {
    int c0 = 0, c1 = 0, c2 = 0;
    for (int x : nums) {
        if (x == 0) c0++; else if (x == 1) c1++; else c2++;
    }
    int idx = 0;
    while (c0--) nums[idx++] = 0;
    while (c1--) nums[idx++] = 1;
    while (c2--) nums[idx++] = 2;
}`,
        codeByLang: {
          cpp: `void sortColorsBetter(vector<int>& nums) {
    int c0 = 0, c1 = 0, c2 = 0;
    for (int x : nums) {
        if (x == 0) c0++; else if (x == 1) c1++; else c2++;
    }
    int idx = 0;
    while (c0--) nums[idx++] = 0;
    while (c1--) nums[idx++] = 1;
    while (c2--) nums[idx++] = 2;
}`,
          java: `void sortColorsBetter(int[] nums) {
    int c0 = 0, c1 = 0, c2 = 0;
    for (int x : nums) {
        if (x == 0) c0++; else if (x == 1) c1++; else c2++;
    }
    int idx = 0;
    while (c0-- > 0) nums[idx++] = 0;
    while (c1-- > 0) nums[idx++] = 1;
    while (c2-- > 0) nums[idx++] = 2;
}`,
          python: `def sort_colors_better(nums: list[int]) -> None:
    c0 = nums.count(0)
    c1 = nums.count(1)
    c2 = nums.count(2)
    nums[:] = [0]*c0 + [1]*c1 + [2]*c2`,
          javascript: `function sortColorsBetter(nums) {
  let c0 = 0, c1 = 0, c2 = 0;
  for (const x of nums) x === 0 ? c0++ : x === 1 ? c1++ : c2++;
  let i = 0;
  while (c0--) nums[i++] = 0;
  while (c1--) nums[i++] = 1;
  while (c2--) nums[i++] = 2;
}`,
        },
        timeComplexity: 'O(2n)',
        spaceComplexity: 'O(1)',
      },
      optimal: {
        intuition: { en: 'Maintain three regions with `low`, `mid`, `high`: `[0..low-1]` = 0s, `[low..mid-1]` = 1s, `[mid..high]` = unsorted, `[high+1..n-1]` = 2s.', te: '`low`, `mid`, `high` అనే మూడు pointers తో 0లు, 1లు, 2లను ఒకే pass లో వేరు చేయండి.' },
        logic: { en: 'If `nums[mid] == 0`, swap with `low`, `low++`, `mid++`. If `1`, `mid++`. If `2`, swap with `high`, `high--` (do NOT increment `mid` because swapped value is uninspected!).', te: '`0` వస్తే `low` తో swap చేసి `low++, mid++`; `1` వస్తే `mid++`; `2` వస్తే `high` తో swap చేసి `high--`.' },
        algorithm: ['low = 0, mid = 0, high = n - 1', 'While mid <= high: partition 0/1/2'],
        cppCode: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = (int)nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums[low++], nums[mid++]);
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            swap(nums[mid], nums[high--]);
        }
    }
}`,
        codeByLang: {
          cpp: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = (int)nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums[low++], nums[mid++]);
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            swap(nums[mid], nums[high--]);
        }
    }
}`,
          java: `public void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            int tmp = nums[low]; nums[low] = nums[mid]; nums[mid] = tmp;
            low++; mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            int tmp = nums[mid]; nums[mid] = nums[high]; nums[high] = tmp;
            high--;
        }
    }
}`,
          python: `def sortColors(nums: list[int]) -> None:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1`,
          javascript: `function sortColors(nums) {
  let low = 0, mid = 0, high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Every iteration shrinks `high - mid + 1` by 1 while preserving the 3-way partition invariant.', te: 'ప్రతి దశలో unsorted భాగం `high - mid + 1` తగ్గుతూ సరైన క్రమాన్ని కాపాడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'swap(nums[mid], nums[high--]);', explanation: { en: '`mid` is NOT incremented here because the element brought from `high` has not been inspected yet.', te: '`high` నుండి వచ్చిన కొత్త element ను ఇంకా చూడలేదు కాబట్టి `mid` ను పెంచము.' } },
    ],
    dryRun: {
      input: 'nums = [2, 0, 1]',
      headers: ['low', 'mid', 'high', 'nums', 'Action'],
      rows: [
        ['0', '0', '2', '[2, 0, 1]', 'nums[0]=2 → swap(0,2), high=1'],
        ['0', '0', '1', '[1, 0, 2]', 'nums[0]=1 → mid=1'],
        ['0', '1', '1', '[1, 0, 2]', 'nums[1]=0 → swap(0,1), low=1, mid=2'],
        ['1', '2', '1', '[0, 1, 2]', 'mid > high → stop'],
      ],
      summary: { en: 'Sorted to [0, 1, 2] in one pass.', te: 'ఒకే pass లో [0, 1, 2] వచ్చింది.' },
    },
    visualization: {
      type: 'two-pointers',
      title: 'Dutch National Flag 3-Way Partition',
      defaultInput: '[2, 0, 2, 1, 1, 0]',
      steps: [
        { line: 2, array: [2, 0, 2, 1, 1, 0], pointers: { low: 0, mid: 0, high: 5 }, variables: { low: 0, mid: 0, high: 5 }, highlight: [0, 5], explanation: 'nums[mid]=2 → swap with high (5) and high--.' },
        { line: 8, array: [0, 0, 2, 1, 1, 2], pointers: { low: 0, mid: 0, high: 4 }, variables: { low: 0, mid: 0, high: 4 }, highlight: [0], explanation: 'nums[mid]=0 → swap with low, low++, mid++.' },
        { line: 4, array: [0, 0, 2, 1, 1, 2], pointers: { low: 1, mid: 1, high: 4 }, variables: { low: 1, mid: 1, high: 4 }, highlight: [1], explanation: 'nums[mid]=0 → swap with low, low++, mid++.' },
        { line: 8, array: [0, 0, 2, 1, 1, 2], pointers: { low: 2, mid: 2, high: 4 }, variables: { low: 2, mid: 2, high: 4 }, highlight: [2, 4], explanation: 'nums[mid]=2 → swap with high (4) and high--.' },
        { line: 6, array: [0, 0, 1, 1, 2, 2], pointers: { low: 2, mid: 2, high: 3 }, variables: { low: 2, mid: 2, high: 3 }, highlight: [2], explanation: 'nums[mid]=1 → mid++.' },
        { line: 6, array: [0, 0, 1, 1, 2, 2], pointers: { low: 2, mid: 4, high: 3 }, variables: { low: 2, mid: 4, high: 3 }, found: [0, 1, 2, 3, 4, 5], explanation: 'mid > high → Sorted [0, 0, 1, 1, 2, 2]!' },
      ],
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass where each element is inspected at most once.', te: 'ప్రతి element గరిష్టంగా ఒక్కసారి మాత్రమే పరిశీలించబడుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'In-place swaps using 3 integer pointers.', te: '3 pointers తో in-place లో పూర్తవుతుంది.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All elements identical (`[1,1,1]`) or already sorted.', te: 'అన్నీ ఒకే సంఖ్యలు లేదా ముందే sorted.' }],
      commonMistakes: [{ en: 'Incrementing `mid++` after swapping `nums[mid]` with `nums[high]`.', te: '`high` తో swap చేసిన తర్వాత `mid++` చేయడం.' }],
      observations: [{ en: 'Classic 3-way Quicksort partitioning.', te: '3-way Quicksort partitioning కు ఉదాహరణ.' }],
      relatedPatterns: ['Move Zeroes', 'Partition Array'],
      followUps: [{ en: 'How to partition into K distinct values?', te: 'K విలువలుంటే ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-3-2', 'a2z-3-3'],
  },

  {
    id: 'a2z-4-3',
    order: 3,
    title: 'Search in Rotated Sorted Array',
    topicId: 'binary-search',
    subtopic: 'BS on 1D Arrays',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
    tags: ['Binary Search', 'Arrays'],
    prerequisites: ['binary-search'],
    statement: {
      summary: {
        en: 'Given a rotated sorted array `nums` of distinct integers and a `target`, return the index of `target` in O(log n) time, or -1 if not found.',
        te: 'రొటేట్ చేయబడిన sorted array `nums` మరియు `target` ఇచ్చినప్పుడు, O(log n) లో `target` index ను కనుగొనండి; లేకపోతే -1.',
      },
      given: { en: 'Rotated sorted array nums and integer target.', te: 'Rotated sorted array nums మరియు target.' },
      find: { en: 'Index of target or -1.', te: 'target index లేదా -1.' },
      inputFormat: 'nums = [4,5,6,7,0,1,2], target = 0',
      outputFormat: '4',
      constraints: ['1 <= nums.length <= 5000', 'All values are unique'],
      examples: [
        {
          input: 'nums = [4,5,6,7,0,1,2], target = 0',
          output: '4',
          explanation: { en: '0 is at index 4.', te: '0 అనేది index 4 వద్ద ఉంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Linear scan from 0 to n-1.', te: '0 నుండి n-1 వరకు linear scan.' },
        logic: { en: 'Compare each element with target.', te: 'ప్రతి element ను target తో పోల్చండి.' },
        algorithm: ['For i=0..n-1: if nums[i]==target return i', 'return -1'],
        cppCode: `int searchBrute(vector<int>& nums, int target) {
    for (int i = 0; i < (int)nums.size(); i++)
        if (nums[i] == target) return i;
    return -1;
}`,
        codeByLang: {
          cpp: `int searchBrute(vector<int>& nums, int target) {
    for (int i = 0; i < (int)nums.size(); i++)
        if (nums[i] == target) return i;
    return -1;
}`,
          java: `int searchBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++)
        if (nums[i] == target) return i;
    return -1;
}`,
          python: `def search_brute(nums: list[int], target: int) -> int:
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1`,
          javascript: `function searchBrute(nums, target) {
  return nums.indexOf(target);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Does not meet O(log n) requirement.', te: 'O(log n) వేగాన్ని ఇవ్వదు.' },
      },
      betterNote: {
        en: 'Modified Binary Search directly identifies the sorted half at every step in O(log n).',
        te: 'Modified Binary Search ప్రతి దశలో sorted సగాన్ని గుర్తించి O(log n) లో పరిష్కరిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'At any `mid`, at least ONE half (`[low..mid]` or `[mid..high]`) is guaranteed to be sorted! Check if `target` lies in the sorted half; if yes, search there, else search the other half.', te: 'ఏ `mid` వద్దనైనా ఎడమ లేదా కుడి సగం ఖచ్చితంగా sorted గా ఉంటుంది. `target` ఆ sorted సగంలో ఉందో లేదో చూసి అటువైపు వెతకండి.' },
        logic: { en: 'If `nums[low] <= nums[mid]`, left is sorted; check `nums[low] <= target && target <= nums[mid]`. Else right is sorted; check `nums[mid] <= target && target <= nums[high]`.', te: '`nums[low] <= nums[mid]` అయితే ఎడమవైపు sorted; లేకపోతే కుడివైపు sorted.' },
        algorithm: ['low=0, high=n-1', 'While low <= high: check mid, identify sorted half, narrow bounds'],
        cppCode: `int search(vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[low] <= nums[mid]) {
            if (nums[low] <= target && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}`,
        codeByLang: {
          cpp: `int search(vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[low] <= nums[mid]) {
            if (nums[low] <= target && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}`,
          java: `public int search(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[low] <= nums[mid]) {
            if (nums[low] <= target && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}`,
          python: `def search(nums: list[int], target: int) -> int:
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return -1`,
          javascript: `function search(nums, target) {
  let low = 0, high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) return mid;
    if (nums[low] <= nums[mid]) {
      if (nums[low] <= target && target < nums[mid]) high = mid - 1;
      else low = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[high]) low = mid + 1;
      else high = mid - 1;
    }
  }
  return -1;
}`,
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'A rotated sorted array has at most one pivot drop, so at least one of `[low..mid]` or `[mid..high]` is strictly monotonic.', te: 'రొటేట్ అయిన array లో ఒకే pivot ఉంటుంది కాబట్టి కనీసం ఒక సగం ఖచ్చితంగా sorted గా ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (nums[low] <= nums[mid])', explanation: { en: 'Uses `<=` so 2-element subarrays (`low == mid`) are handled properly.', te: '2-element subarrays (`low == mid`) కోసం `<=` వాడతాము.' } },
    ],
    dryRun: {
      input: 'nums = [4,5,6,7,0,1,2], target = 0',
      headers: ['low', 'high', 'mid', 'Sorted Half', 'Action'],
      rows: [
        ['0', '6', '3 (7)', 'Left [4..7]', '0 not in [4..7] → low=4'],
        ['4', '6', '5 (1)', 'Left [0..1]', '0 in [0..1) → high=4'],
        ['4', '4', '4 (0)', '-', 'nums[4]==0 → return 4'],
      ],
      summary: { en: 'Found 0 at index 4.', te: 'Index 4 వద్ద 0 దొరికింది.' },
    },
    complexity: {
      time: 'O(log n)',
      timeReason: { en: 'Halves search space every iteration.', te: 'ప్రతి దశలో పరిధి సగానికి తగ్గుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant pointers.', te: 'స్థిర pointers.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Array not rotated at all (`[1,2,3,4]`), or size 1.', te: 'రొటేట్ కాని array లేదా size 1.' }],
      commonMistakes: [{ en: 'Writing `nums[low] < nums[mid]` instead of `<=`.', te: '`<=` బదులు `<` రాయడం.' }],
      observations: [{ en: 'If duplicates are allowed (Rotated II), handle `nums[low] == nums[mid] == nums[high]` by `low++, high--`.', te: 'Duplicates ఉంటే `low++, high--` చేయాలి.' }],
      relatedPatterns: ['Find Minimum in Rotated Sorted Array', 'Search in Rotated Sorted Array II'],
      followUps: [{ en: 'Find the minimum element in a rotated sorted array.', te: 'కనిష్ట సంఖ్యను కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-4-1', 'a2z-4-2'],
  },
];
