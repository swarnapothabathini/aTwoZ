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
  {
    id: 'lc-2',
    order: 2,
    title: '3Sum (All Unique Triplets Summing to Zero)',
    topicId: 'arrays',
    subtopic: 'Two Pointers',
    track: 'leetcode-extra',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/3sum/',
    tags: ['Arrays', 'Two Pointers', 'Sorting'],
    interviewBadge: 'Frequently asked pattern',
    prerequisites: ['arrays', 'sorting'],
    statement: {
      summary: {
        en: 'Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, `j != k`, and `nums[i] + nums[j] + nums[k] == 0`.',
        te: 'పూర్ణాంకాల array `nums` ఇచ్చినప్పుడు, మొత్తం `0` అయ్యేలా ఉండే అన్ని unique త్రికోణాలను (triplets) కనుగొనండి.',
      },
      given: { en: 'Integer array nums.', te: 'Array nums.' },
      find: { en: 'List of unique triplets summing to 0.', te: 'మొత్తం 0 అయ్యే unique triplets.' },
      inputFormat: 'nums = [-1, 0, 1, 2, -1, -4]',
      outputFormat: '[[-1, -1, 2], [-1, 0, 1]]',
      constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5'],
      examples: [
        {
          input: 'nums = [-1, 0, 1, 2, -1, -4]',
          output: '[[-1, -1, 2], [-1, 0, 1]]',
          explanation: { en: 'Sorted: [-4, -1, -1, 0, 1, 2]. Two unique triplets sum to 0.', te: 'Sort చేసిన తర్వాత రెండు unique triplets 0 ఇస్తాయి.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check all triplets `(i, j, k)` and store sorted triplets in a set to deduplicate.', te: 'అన్ని triplets ను పరీక్షించి set లో store చేయండి.' },
        logic: { en: '3 nested loops + set.', te: '3 nested loops + set.' },
        algorithm: ['For i, j, k: if sum==0 insert sorted triplet into set'],
        cppCode: `vector<vector<int>> threeSumBrute(vector<int>& nums) {
    set<vector<int>> st;
    int n = nums.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                if (nums[i] + nums[j] + nums[k] == 0) {
                    vector<int> t = {nums[i], nums[j], nums[k]};
                    sort(t.begin(), t.end());
                    st.insert(t);
                }
    return {st.begin(), st.end()};
}`,
        codeByLang: {
          cpp: `vector<vector<int>> threeSumBrute(vector<int>& nums) {
    set<vector<int>> st;
    int n = nums.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                if (nums[i] + nums[j] + nums[k] == 0) {
                    vector<int> t = {nums[i], nums[j], nums[k]};
                    sort(t.begin(), t.end());
                    st.insert(t);
                }
    return {st.begin(), st.end()};
}`,
          java: `List<List<Integer>> threeSumBrute(int[] nums) {
    Set<List<Integer>> st = new HashSet<>();
    int n = nums.length;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                if (nums[i] + nums[j] + nums[k] == 0) {
                    List<Integer> t = Arrays.asList(nums[i], nums[j], nums[k]);
                    Collections.sort(t);
                    st.add(t);
                }
    return new ArrayList<>(st);
}`,
          python: `def three_sum_brute(nums: list[int]) -> list[list[int]]:
    st = set()
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if nums[i] + nums[j] + nums[k] == 0:
                    st.add(tuple(sorted([nums[i], nums[j], nums[k]])))
    return [list(t) for t in st]`,
          javascript: `function threeSumBrute(nums) {
  const st = new Set();
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++)
      for (let k = j + 1; k < nums.length; k++)
        if (nums[i] + nums[j] + nums[k] === 0) {
          st.add(JSON.stringify([nums[i], nums[j], nums[k]].sort((a, b) => a - b)));
        }
  return [...st].map((s) => JSON.parse(s));
}`,
        },
        timeComplexity: 'O(n³ log M)',
        spaceComplexity: 'O(M)',
        limitations: { en: 'Cubic time TLEs for n = 3000.', te: 'O(n³) సమయం TLE ఇస్తుంది.' },
      },
      betterNote: {
        en: 'Sorting first allows Two Pointers to find pairs in O(n) per fixed `i`, yielding O(n²) time and O(1) auxiliary space.',
        te: 'ముందుగా sort చేస్తే ప్రతి `i` కు Two Pointers తో O(n) లో జతలను కనుగొనవచ్చు (మొత్తం O(n²)).',
      },
      optimal: {
        intuition: { en: 'Sort `nums`. Fix `i` and run Two Pointers (`l = i+1, r = n-1`) while skipping duplicate values for `i`, `l`, and `r`.', te: '`nums` ను sort చేసి `i` ని స్థిరంగా ఉంచి, `l = i+1`, `r = n-1` లతో duplicate విలువలను దాటుతూ వెతకండి.' },
        logic: { en: 'If `sum == 0`, record triplet and advance `l++`, `r--` past duplicates.', te: '`sum == 0` అయితే triplet సేవ్ చేసి duplicates ను దాటి `l++`, `r--` చేయండి.' },
        algorithm: ['sort(nums)', 'For i=0..n-3: skip duplicate i; two-pointer l=i+1, r=n-1'],
        cppCode: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> ans;
    int n = nums.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) l++;
            else if (s > 0) r--;
            else {
                ans.push_back({nums[i], nums[l], nums[r]});
                while (l < r && nums[l] == nums[l + 1]) l++;
                while (l < r && nums[r] == nums[r - 1]) r--;
                l++; r--;
            }
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> ans;
    int n = nums.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) l++;
            else if (s > 0) r--;
            else {
                ans.push_back({nums[i], nums[l], nums[r]});
                while (l < r && nums[l] == nums[l + 1]) l++;
                while (l < r && nums[r] == nums[r - 1]) r--;
                l++; r--;
            }
        }
    }
    return ans;
}`,
          java: `public List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> ans = new ArrayList<>();
    int n = nums.length;
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) l++;
            else if (s > 0) r--;
            else {
                ans.add(Arrays.asList(nums[i], nums[l], nums[r]));
                while (l < r && nums[l] == nums[l + 1]) l++;
                while (l < r && nums[r] == nums[r - 1]) r--;
                l++; r--;
            }
        }
    }
    return ans;
}`,
          python: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    ans = []
    n = len(nums)
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, n - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                ans.append([nums[i], nums[l], nums[r]])
                while l < r and nums[l] == nums[l + 1]: l += 1
                while l < r and nums[r] == nums[r - 1]: r -= 1
                l += 1; r -= 1
    return ans`,
          javascript: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const ans = [], n = nums.length;
  for (let i = 0; i < n - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = n - 1;
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r];
      if (s < 0) l++;
      else if (s > 0) r--;
      else {
        ans.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++; r--;
      }
    }
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1) auxiliary',
        correctnessProof: { en: 'Sorting orders elements so Two Pointers exhaustively finds all pairs for each fixed `i`, while duplicate-skipping guarantees uniqueness.', te: 'Sort చేయడం వల్ల Two Pointers అన్ని జతలను కనుగొంటుంది మరియు duplicates ను నివారిస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (i > 0 && nums[i] == nums[i - 1]) continue;', explanation: { en: 'Prevents duplicate triplets starting with the same first number.', te: 'ఒకే మొదటి సంఖ్యతో మొదలయ్యే duplicate triplets రాకుండా ఆపుతుంది.' } },
    ],
    dryRun: {
      input: 'sorted = [-4, -1, -1, 0, 1, 2]',
      headers: ['i', 'l', 'r', 'sum', 'Action'],
      rows: [
        ['1 (-1)', '2 (-1)', '5 (2)', '0', 'Add [-1,-1,2], l=3, r=4'],
        ['1 (-1)', '3 (0)', '4 (1)', '0', 'Add [-1,0,1], l=4, r=3 (stop)'],
      ],
      summary: { en: 'Finds [[-1,-1,2], [-1,0,1]].', te: '[[-1,-1,2], [-1,0,1]] లభిస్తాయి.' },
    },
    complexity: {
      time: 'O(n²)',
      timeReason: { en: 'O(n log n) sort + O(n²) two-pointer outer/inner loops.', te: 'Sorting O(n log n) + Two Pointers O(n²).' },
      space: 'O(1) auxiliary',
      spaceReason: { en: 'No extra hash set needed.', te: 'అదనపు hash set అవసరం లేదు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All zeros `[0, 0, 0, 0]` → `[[0, 0, 0]]`.', te: 'అన్నీ సున్నాలు ఉన్నప్పుడు `[[0, 0, 0]]`.' }],
      commonMistakes: [{ en: 'Not skipping duplicate `nums[l]` and `nums[r]` after finding a match.', te: 'సరిపోలిన తర్వాత `nums[l]`, `nums[r]` duplicates ను దాటకపోవడం.' }],
      observations: [{ en: 'Early break if `nums[i] > 0` since sorted remaining elements are all positive.', te: '`nums[i] > 0` అయితే loop ఆపేయవచ్చు.' }],
      relatedPatterns: ['Two Sum', '4Sum', '3Sum Closest'],
      followUps: [{ en: 'How to solve 4Sum? Fix two pointers `i, j` and run Two Pointers in O(n³).', te: '4Sum ను O(n³) లో ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-3-2'],
  },
];
