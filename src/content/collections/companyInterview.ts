import type { Problem } from '../../types/dsa';

export const COMPANY_INTERVIEW_PROBLEMS: Problem[] = [
  {
    id: 'comp-1',
    order: 1,
    title: 'Rotate Array by K Steps',
    topicId: 'arrays',
    subtopic: 'Array Rotation',
    track: 'company-interview',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/rotate-array/',
    tags: ['Arrays', 'Two Pointers', 'Reversal'],
    interviewBadge: 'Frequently asked pattern',
    companies: ['TCS NQT / Digital Pattern', 'Infosys / Wipro Pattern'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, rotate the array to the right by `k` steps in-place using O(1) extra space.',
        te: 'పూర్ణాంకాల array `nums` ను కుడివైపుకు `k` స్థానాలు O(1) extra space తో rotate చేయండి.',
      },
      given: { en: 'Array nums and non-negative integer k.', te: 'Array nums మరియు k.' },
      find: { en: 'Rotated array in-place.', te: 'Rotate అయిన array.' },
      inputFormat: 'nums = [1,2,3,4,5,6,7], k = 3',
      outputFormat: '[5,6,7,1,2,3,4]',
      constraints: ['1 <= nums.length <= 10^5', '0 <= k <= 10^5'],
      examples: [
        {
          input: 'nums = [1,2,3,4,5,6,7], k = 3',
          output: '[5,6,7,1,2,3,4]',
          explanation: { en: 'Last 3 elements move to the front.', te: 'చివరి 3 సంఖ్యలు ముందుకు వస్తాయి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Rotate by 1 step `k` times, or copy into a temporary array.', te: 'తాత్కాలిక array లోకి `(i + k) % n` వద్ద copy చేయండి.' },
        logic: { en: 'Allocate `temp[n]` and set `temp[(i + k) % n] = nums[i]`.', te: '`temp[(i + k) % n] = nums[i]`.' },
        algorithm: ['k %= n', 'temp[(i+k)%n] = nums[i]', 'nums = temp'],
        cppCode: `void rotateBrute(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    vector<int> temp(n);
    for (int i = 0; i < n; i++) temp[(i + k) % n] = nums[i];
    nums = temp;
}`,
        codeByLang: {
          cpp: `void rotateBrute(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    vector<int> temp(n);
    for (int i = 0; i < n; i++) temp[(i + k) % n] = nums[i];
    nums = temp;
}`,
          java: `void rotateBrute(int[] nums, int k) {
    int n = nums.length;
    k %= n;
    int[] temp = new int[n];
    for (int i = 0; i < n; i++) temp[(i + k) % n] = nums[i];
    System.arraycopy(temp, 0, nums, 0, n);
}`,
          python: `def rotate_brute(nums: list[int], k: int) -> None:
    n = len(nums)
    k %= n
    nums[:] = nums[-k:] + nums[:-k] if k else nums[:]`,
          javascript: `function rotateBrute(nums, k) {
  const n = nums.length;
  k %= n;
  const temp = new Array(n);
  for (let i = 0; i < n; i++) temp[(i + k) % n] = nums[i];
  for (let i = 0; i < n; i++) nums[i] = temp[i];
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        limitations: { en: 'Uses O(n) extra memory.', te: 'O(n) అదనపు memory వాడుతుంది.' },
      },
      betterNote: {
        en: 'The 3-Reversal algorithm achieves O(n) time and O(1) extra space directly.',
        te: '3-Reversal పద్ధతి O(n) time మరియు O(1) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Reverse the entire array, then reverse `[0..k-1]`, then reverse `[k..n-1]`!', te: 'మొత్తం array ను reverse చేసి, ఆపై `[0..k-1]` మరియు `[k..n-1]` లను విడిగా reverse చేయండి!' },
        logic: { en: 'Normalize `k = k % n`, then apply 3 in-place `reverse` calls.', te: '`k %= n` చేసి 3 సార్లు reverse చేయండి.' },
        algorithm: ['k %= n', 'reverse(0, n-1)', 'reverse(0, k-1)', 'reverse(k, n-1)'],
        cppCode: `void rotate(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
        codeByLang: {
          cpp: `void rotate(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
          java: `private void rev(int[] a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}
public void rotate(int[] nums, int k) {
    int n = nums.length;
    k %= n;
    rev(nums, 0, n - 1);
    rev(nums, 0, k - 1);
    rev(nums, k, n - 1);
}`,
          python: `def rotate(nums: list[int], k: int) -> None:
    n = len(nums)
    k %= n
    def rev(l: int, r: int) -> None:
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1
            r -= 1
    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)`,
          javascript: `function rotate(nums, k) {
  const n = nums.length;
  k %= n;
  const rev = (l, r) => {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++; r--;
    }
  };
  rev(0, n - 1);
  rev(0, k - 1);
  rev(k, n - 1);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Reversing `[A | B]` gives `[B_rev | A_rev]`; reversing each segment restores `[B | A]`.', te: '`[A | B]` ను reverse చేస్తే `[B_rev | A_rev]` వస్తుంది; మళ్ళీ విడిగా reverse చేస్తే `[B | A]` వస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'k %= n;', explanation: { en: 'Handles `k >= n` since rotating by `n` returns the same array.', te: '`k >= n` ఉన్నప్పుడు వ్యర్థపు rotations ను తప్పిస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [1,2,3,4,5], k = 2',
      headers: ['Step', 'Array'],
      rows: [
        ['reverse all', '[5, 4, 3, 2, 1]'],
        ['reverse [0..1]', '[4, 5, 3, 2, 1]'],
        ['reverse [2..4]', '[4, 5, 1, 2, 3]'],
      ],
      summary: { en: 'Rotated right by 2 in O(1) space.', te: 'O(1) space లో 2 స్థానాలు rotate అయింది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each element is swapped at most twice.', te: 'ప్రతి element గరిష్టంగా 2 సార్లు swap అవుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'In-place reversals.', te: 'In-place reversal.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'k = 0 or k % n == 0.', te: 'k = 0 లేదా n యొక్క గుణిజం.' }],
      commonMistakes: [{ en: 'Forgetting `k %= n` causing out-of-bounds iterator.', te: '`k %= n` మర్చిపోవడం.' }],
      observations: [{ en: 'To rotate LEFT by k, reverse `[0..k-1]`, `[k..n-1]`, then whole array.', te: 'ఎడమవైపుకు rotate చేయడానికి ముందు `[0..k-1]`, `[k..n-1]` reverse చేసి ఆపై మొత్తం reverse చేయండి.' }],
      relatedPatterns: ['Reverse Words in a String', 'Check if Array is Sorted and Rotated'],
      followUps: [{ en: 'How to rotate a 2D matrix by 90 degrees? Transpose + reverse each row.', te: '2D matrix ను 90 డిగ్రీలు ఎలా rotate చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-5-1'],
  },
];
