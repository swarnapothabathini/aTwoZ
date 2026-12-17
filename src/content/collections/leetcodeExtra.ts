import type { Problem } from '../../types/dsa';

export const LEETCODE_EXTRA_PROBLEMS: Problem[] = [
  {
    id: 'lc-1',
    order: 1,
    title: 'Product of Array Except Self',
    topicId: 'arrays',
    subtopic: 'Prefix & Suffix',
    track: 'leetcode-extra',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/product-of-array-except-self/',
    tags: ['Arrays', 'Prefix Sum'],
    interviewBadge: 'Frequently asked pattern',
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, return an array `answer` such that `answer[i]` equals the product of all elements of `nums` except `nums[i]`, without using division and in O(n) time.',
        te: 'పూర్ణాంకాల array `nums` ఇచ్చినప్పుడు, భాగహారం (division) వాడకుండా O(n) లో ప్రతి `i` కు `nums[i]` తప్ప మిగతా అన్ని elements లబ్ధం (product) కనుగొనండి.',
      },
      given: { en: 'Integer array nums.', te: 'Array nums.' },
      find: { en: 'Output array of products.', te: 'లబ్ధాల array.' },
      inputFormat: 'nums = [1, 2, 3, 4]',
      outputFormat: '[24, 12, 8, 6]',
      constraints: ['2 <= nums.length <= 10^5', '-30 <= nums[i] <= 30'],
      examples: [
        {
          input: 'nums = [1, 2, 3, 4]',
          output: '[24, 12, 8, 6]',
          explanation: { en: '2*3*4=24, 1*3*4=12, 1*2*4=8, 1*2*3=6.', te: 'ప్రతి index వద్ద మిగతా సంఖ్యల గుణకారం.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Multiply all elements except `i` using a nested loop.', te: 'Nested loop తో `j != i` ఉన్న వాటిని గుణించండి.' },
        logic: { en: 'O(n²) nested loop.', te: 'O(n²) సమయం.' },
        algorithm: ['For i=0..n-1: prod=1; for j=0..n-1: if j!=i prod*=nums[j]'],
        cppCode: `vector<int> productBrute(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (i != j) ans[i] *= nums[j];
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> productBrute(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (i != j) ans[i] *= nums[j];
    return ans;
}`,
          java: `int[] productBrute(int[] nums) {
    int n = nums.length;
    int[] ans = new int[n];
    for (int i = 0; i < n; i++) {
        int p = 1;
        for (int j = 0; j < n; j++) if (i != j) p *= nums[j];
        ans[i] = p;
    }
    return ans;
}`,
          python: `def product_brute(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [1] * n
    for i in range(n):
        for j in range(n):
            if i != j:
                ans[i] *= nums[j]
    return ans`,
          javascript: `function productBrute(nums) {
  return nums.map((_, i) =>
    nums.reduce((acc, v, j) => (i === j ? acc : acc * v), 1)
  );
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'TLE for n = 10^5.', te: 'n = 10^5 కు TLE వస్తుంది.' },
      },
      betterNote: {
        en: 'Storing prefix products directly in `ans` and multiplying by a running suffix product achieves O(n) time and O(1) auxiliary space.',
        te: '`ans` లో prefix లబ్ధాలను store చేసి, suffix వేరియబుల్‌తో గుణిస్తే O(n) time మరియు O(1) extra space వస్తాయి.',
      },
      optimal: {
        intuition: { en: '`ans[i] = (product of left elements) * (product of right elements)`. Compute left products into `ans`, then sweep right-to-left with a running `suffix` scalar.', te: '`ans[i] = ఎడమవైపు లబ్ధం × కుడివైపు లబ్ధం`. ముందుగా `ans` లో ఎడమ లబ్ధాలు నింపి, తర్వాత కుడి నుండి `suffix` తో గుణించండి.' },
        logic: { en: 'Pass 1: `ans[i] = prefix`; `prefix *= nums[i]`. Pass 2 (reverse): `ans[i] *= suffix`; `suffix *= nums[i]`.', te: 'మొదటి pass లో prefix, రెండవ pass లో suffix గుణకారం.' },
        algorithm: ['prefix = 1; for i=0..n-1: ans[i]=prefix; prefix*=nums[i]', 'suffix = 1; for i=n-1..0: ans[i]*=suffix; suffix*=nums[i]'],
        cppCode: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        ans[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;
        suffix *= nums[i];
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        ans[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;
        suffix *= nums[i];
    }
    return ans;
}`,
          java: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] ans = new int[n];
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        ans[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;
        suffix *= nums[i];
    }
    return ans;
}`,
          python: `def productExceptSelf(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [1] * n
    prefix = 1
    for i in range(n):
        ans[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= suffix
        suffix *= nums[i]
    return ans`,
          javascript: `function productExceptSelf(nums) {
  const n = nums.length;
  const ans = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    ans[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    ans[i] *= suffix;
    suffix *= nums[i];
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) auxiliary',
        correctnessProof: { en: 'After pass 1, `ans[i]` holds product of `0..i-1`; pass 2 multiplies by product of `i+1..n-1`.', te: 'Pass 1 తర్వాత `0..i-1` లబ్ధం, Pass 2 తర్వాత `i+1..n-1` లబ్ధం కలుస్తాయి.' },
      },
    },
    codeExplanation: [
      { line: 'ans[i] = prefix; prefix *= nums[i];', explanation: { en: 'Stores left product BEFORE multiplying `nums[i]` so `nums[i]` itself is excluded.', te: '`nums[i]` ని కలపకముందే `prefix` ను store చేయడం వల్ల `nums[i]` మినహాయించబడుతుంది.' } },
    ],
    dryRun: {
      input: 'nums = [1, 2, 3, 4]',
      headers: ['Pass', 'ans'],
      rows: [
        ['After Prefix', '[1, 1, 2, 6]'],
        ['After Suffix', '[24, 12, 8, 6]'],
      ],
      summary: { en: 'Returns [24, 12, 8, 6].', te: '[24, 12, 8, 6] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Two linear passes.', te: 'రెండు linear passes.' },
      space: 'O(1) auxiliary',
      spaceReason: { en: 'Only `prefix` and `suffix` scalars outside the output array.', te: 'Output array కాకుండా కేవలం రెండు scalars మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Contains one zero (`[1, 0, 3]` → `[0, 3, 0]`) or two zeros (all zeros).', te: 'ఒక సున్నా లేదా రెండు సున్నాలు ఉన్నప్పుడు కూడా పనిచేస్తుంది.' }],
      commonMistakes: [{ en: 'Using totalProduct / nums[i] (crashes on zeros and violates no-division rule).', te: 'Division వాడటం.' }],
      observations: [{ en: 'Works seamlessly even with zeros.', te: 'సున్నాలు ఉన్నా సరిగ్గా పనిచేస్తుంది.' }],
      relatedPatterns: ['Prefix Sum', 'Trapping Rain Water'],
      followUps: [{ en: 'What if division WERE allowed? Count zeros first.', te: 'Division అనుమతిస్తే సున్నాలను లెక్కించి చేయవచ్చు.' }],
    },
    relatedProblemIds: ['a2z-3-3'],
  },
];
