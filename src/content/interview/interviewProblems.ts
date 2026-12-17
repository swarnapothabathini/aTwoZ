import type { Problem } from '../../types/dsa';

export const INTERVIEW_PROBLEMS: Problem[] = [
  {
    id: 'int-1',
    order: 1,
    title: 'Trapping Rain Water',
    topicId: 'arrays',
    subtopic: 'Two Pointers',
    track: 'company-interview',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/trapping-rain-water/',
    tags: ['Two Pointers', 'Arrays', 'Stack'],
    interviewBadge: 'Frequently asked pattern',
    companies: ['Product-Based Pattern', 'TCS Digital / Prime Pattern'],
    prerequisites: ['arrays', 'stack-queues'],
    statement: {
      summary: {
        en: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
        te: 'ప్రతి బార్ వెడల్పు 1 ఉండే ఎత్తుల array `height` ఇచ్చినప్పుడు, వర్షం తర్వాత మధ్యలో ఎంత నీరు నిలుస్తుందో లెక్కించండి.',
      },
      given: { en: 'Integer array height of size n.', te: 'Array height.' },
      find: { en: 'Total units of trapped rainwater.', te: 'నిల్వ ఉన్న మొత్తం నీటి యూనిట్లు.' },
      inputFormat: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
      outputFormat: '6',
      constraints: ['1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5'],
      examples: [
        {
          input: 'height = [4,2,0,3,2,5]',
          output: '9',
          explanation: { en: 'Water trapped above each index sums to 9 units.', te: 'ప్రతి index పైన నిలిచిన నీటి మొత్తం 9.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Water above bar `i` is `min(maxLeft[i], maxRight[i]) - height[i]`.', te: 'ప్రతి బార్ `i` పైన నిలిచే నీరు `min(maxLeft[i], maxRight[i]) - height[i]`.' },
        logic: { en: 'Scan left and right for every index `i`.', te: 'ప్రతి `i` కు ఎడమ, కుడి గరిష్ట ఎత్తులు వెతకండి.' },
        algorithm: ['For i = 0..n-1: find leftMax and rightMax', 'Add min(leftMax, rightMax) - height[i]'],
        cppCode: `int trapBrute(vector<int>& h) {
    int n = h.size(), water = 0;
    for (int i = 0; i < n; i++) {
        int lMax = 0, rMax = 0;
        for (int j = 0; j <= i; j++) lMax = max(lMax, h[j]);
        for (int j = i; j < n; j++) rMax = max(rMax, h[j]);
        water += min(lMax, rMax) - h[i];
    }
    return water;
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Quadratic time.', te: 'O(n²) సమయం తీసుకుంటుంది.' },
      },
      better: {
        intuition: { en: 'Precompute `prefixMax` and `suffixMax` arrays.', te: '`prefixMax` మరియు `suffixMax` arrays ను ముందే లెక్కించండి.' },
        logic: { en: 'One pass for prefixMax, one for suffixMax, one to sum water.', te: 'మూడు O(n) passes తో O(n) time మరియు O(n) space.' },
        algorithm: ['Build prefixMax & suffixMax', 'Sum min(prefixMax[i], suffixMax[i]) - h[i]'],
        cppCode: `int trapBetter(vector<int>& h) {
    int n = h.size(), water = 0;
    vector<int> pre(n), suf(n);
    pre[0] = h[0];
    for (int i = 1; i < n; i++) pre[i] = max(pre[i-1], h[i]);
    suf[n-1] = h[n-1];
    for (int i = n - 2; i >= 0; i--) suf[i] = max(suf[i+1], h[i]);
    for (int i = 0; i < n; i++) water += min(pre[i], suf[i]) - h[i];
    return water;
}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      optimal: {
        intuition: { en: 'Use Two Pointers `l=0, r=n-1`. Whichever side has the smaller bar is guaranteed to be the bottleneck (`min(leftMax, rightMax)`), so we can safely finalize it in O(1) space!', te: 'Two Pointers `l`, `r` లో తక్కువ ఎత్తు ఉన్న వైపు ఖచ్చితంగా `min(leftMax, rightMax)` ను నిర్ణయిస్తుంది కాబట్టి O(1) space లోనే లెక్కించవచ్చు!' },
        logic: { en: 'If `h[l] <= h[r]`, update `leftMax` or add `leftMax - h[l]` and `l++`; else handle `r--` symmetrically.', te: '`h[l] <= h[r]` అయితే ఎడమవైపు నీటిని లెక్కించి `l++` చేయండి; లేకపోతే కుడివైపు `r--`.' },
        algorithm: ['l=0, r=n-1, leftMax=0, rightMax=0, water=0', 'While l <= r: process smaller side'],
        cppCode: `int trap(vector<int>& height) {
    int l = 0, r = (int)height.size() - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (l <= r) {
        if (height[l] <= height[r]) {
            if (height[l] >= leftMax) leftMax = height[l];
            else water += leftMax - height[l];
            l++;
        } else {
            if (height[r] >= rightMax) rightMax = height[r];
            else water += rightMax - height[r];
            r--;
        }
    }
    return water;
}`,
        codeByLang: {
          cpp: `int trap(vector<int>& height) {
    int l = 0, r = (int)height.size() - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (l <= r) {
        if (height[l] <= height[r]) {
            if (height[l] >= leftMax) leftMax = height[l];
            else water += leftMax - height[l];
            l++;
        } else {
            if (height[r] >= rightMax) rightMax = height[r];
            else water += rightMax - height[r];
            r--;
        }
    }
    return water;
}`,
          java: `public int trap(int[] height) {
    int l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, water = 0;
    while (l <= r) {
        if (height[l] <= height[r]) {
            if (height[l] >= leftMax) leftMax = height[l];
            else water += leftMax - height[l];
            l++;
        } else {
            if (height[r] >= rightMax) rightMax = height[r];
            else water += rightMax - height[r];
            r--;
        }
    }
    return water;
}`,
          python: `def trap(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    left_max = right_max = water = 0
    while l <= r:
        if height[l] <= height[r]:
            if height[l] >= left_max:
                left_max = height[l]
            else:
                water += left_max - height[l]
            l += 1
        else:
            if height[r] >= right_max:
                right_max = height[r]
            else:
                water += right_max - height[r]
            r -= 1
    return water`,
          javascript: `function trap(height) {
  let l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, water = 0;
  while (l <= r) {
    if (height[l] <= height[r]) {
      if (height[l] >= leftMax) leftMax = height[l];
      else water += leftMax - height[l];
      l++;
    } else {
      if (height[r] >= rightMax) rightMax = height[r];
      else water += rightMax - height[r];
      r--;
    }
  }
  return water;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'When `height[l] <= height[r]`, `rightMax >= height[r] >= height[l]` and `leftMax` is exact, so `min(leftMax, rightMax) = leftMax` when `height[l] < leftMax`.', te: '`height[l] <= height[r]` ఉన్నప్పుడు కుడివైపు కనీసం `height[r]` ఎత్తు ఉంది కాబట్టి `leftMax` ఏ పరిమితి అవుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (height[l] >= leftMax) leftMax = height[l];', explanation: { en: 'Current bar is taller than all bars to its left, so it traps 0 water.', te: 'ప్రస్తుత బార్ ఎడమవైపు అన్నిటికంటే ఎత్తుగా ఉంటే నీరు నిలవదు.' } },
    ],
    dryRun: {
      input: 'height = [4, 2, 0, 3, 5]',
      headers: ['l', 'r', 'leftMax', 'rightMax', 'water'],
      rows: [
        ['0 (4)', '4 (5)', '4', '0', '0'],
        ['1 (2)', '4 (5)', '4', '0', '2'],
        ['2 (0)', '4 (5)', '4', '0', '6'],
        ['3 (3)', '4 (5)', '4', '0', '7'],
        ['4 (5)', '4 (5)', '4', '5', '7'],
      ],
      summary: { en: 'Traps 7 units of water.', te: '7 యూనిట్ల నీరు నిలుస్తుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Pointers `l` and `r` meet after n steps.', te: '`l` మరియు `r` కలిసే వరకు మొత్తం n దశలు.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant extra variables.', te: 'అదనపు memory లేదు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Monotonically increasing or decreasing bars trap 0 water.', te: 'వరుసగా పెరిగే లేదా తగ్గే బార్లు 0 నీటిని నిలుపుతాయి.' }],
      commonMistakes: [{ en: 'Forgetting that `water` can exceed `int`? Actually `2*10^4 * 10^5 = 2*10^9` fits in 32-bit `int`.', te: 'సరిహద్దు విలువలు `int` లో పడతాయి.' }],
      observations: [{ en: 'Very common follow-up: Container With Most Water.', te: 'దీనికి సంబంధించిన ప్రశ్న: Container With Most Water.' }],
      relatedPatterns: ['Container With Most Water', 'Largest Rectangle in Histogram'],
      followUps: [{ en: 'Solve Trapping Rain Water II (2D matrix) using a Min-Heap.', te: '2D Trapping Rain Water ను Min-Heap తో ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['int-2'],
  },

  {
    id: 'int-2',
    order: 2,
    title: 'Container With Most Water',
    topicId: 'sliding-window',
    subtopic: 'Two Pointers',
    track: 'company-interview',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/container-with-most-water/',
    tags: ['Two Pointers', 'Greedy', 'Arrays'],
    interviewBadge: 'Frequently asked pattern',
    prerequisites: ['arrays', 'sliding-window'],
    statement: {
      summary: {
        en: 'Given n vertical lines `height[i]`, find two lines that together with the x-axis form a container holding the maximum amount of water.',
        te: 'n నిలువు గీతలు `height[i]` ఇచ్చినప్పుడు, గరిష్టంగా నీటిని పట్టే రెండు గీతలను కనుగొనండి.',
      },
      given: { en: 'Array height of length n.', te: 'Array height.' },
      find: { en: 'Maximum area `min(h[i], h[j]) * (j - i)`.', te: 'గరిష్ట వైశాల్యం `min(h[i], h[j]) * (j - i)`.' },
      inputFormat: 'height = [1,8,6,2,5,4,8,3,7]',
      outputFormat: '49',
      constraints: ['2 <= n <= 10^5'],
      examples: [
        {
          input: 'height = [1,8,6,2,5,4,8,3,7]',
          output: '49',
          explanation: { en: 'Between index 1 (8) and index 8 (7): min(8,7) * (8-1) = 49.', te: 'Index 1 మరియు 8 మధ్య min(8,7) * 7 = 49.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try every pair (i, j).', te: 'ప్రతి జత (i, j) ను పరీక్షించండి.' },
        logic: { en: 'Compute area for all i < j.', te: 'అన్ని జతల వైశాల్యం లెక్కించండి.' },
        algorithm: ['Nested loops over i and j'],
        cppCode: `int maxAreaBrute(vector<int>& h) {
    int best = 0, n = h.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            best = max(best, min(h[i], h[j]) * (j - i));
    return best;
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'TLE for n = 10^5.', te: 'n = 10^5 కు TLE.' },
      },
      betterNote: {
        en: 'Greedy Two Pointers solves this in a single O(n) pass.',
        te: 'Two Pointers ఒక్కే O(n) pass లో పరిష్కరిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Start widest (`l=0, r=n-1`). Moving the taller pointer inward can NEVER increase height (still capped by the shorter line) while width shrinks—so always move the shorter pointer!', te: 'చివరల నుండి (`l=0, r=n-1`) మొదలెట్టి, తక్కువ ఎత్తు ఉన్న pointer ను మాత్రమే లోపలికి జరపండి; పెద్దదాన్ని జరిపితే ఎత్తు పెరగదు పైగా వెడల్పు తగ్గుతుంది.' },
        logic: { en: 'Compute area, update `best`, then if `h[l] < h[r]` do `l++` else `r--`.', te: 'వైశాల్యం లెక్కించి `h[l] < h[r]` అయితే `l++` లేకపోతే `r--`.' },
        algorithm: ['l=0, r=n-1, best=0', 'while l < r: best = max(best, min(h[l],h[r])*(r-l)); move smaller height'],
        cppCode: `int maxArea(vector<int>& height) {
    int l = 0, r = (int)height.size() - 1, best = 0;
    while (l < r) {
        best = max(best, min(height[l], height[r]) * (r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return best;
}`,
        codeByLang: {
          cpp: `int maxArea(vector<int>& height) {
    int l = 0, r = (int)height.size() - 1, best = 0;
    while (l < r) {
        best = max(best, min(height[l], height[r]) * (r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return best;
}`,
          java: `public int maxArea(int[] height) {
    int l = 0, r = height.length - 1, best = 0;
    while (l < r) {
        best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
        if (height[l] < height[r]) l++;
        else r--;
    }
    return best;
}`,
          python: `def maxArea(height: list[int]) -> int:
    l, r, best = 0, len(height) - 1, 0
    while l < r:
        best = max(best, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
          javascript: `function maxArea(height) {
  let l = 0, r = height.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Eliminating the shorter line never discards a larger area because any pair with it and an inner line has width < r-l and height <= h[shorter].', te: 'చిన్న గీతను వదిలేయడం వల్ల గరిష్ట వైశాల్యాన్ని కోల్పోము.' },
      },
    },
    codeExplanation: [
      { line: 'if (height[l] < height[r]) l++; else r--;', explanation: { en: 'Discards the limiting shorter boundary.', te: 'తక్కువ ఎత్తు ఉన్న సరిహద్దును వదిలేస్తుంది.' } },
    ],
    dryRun: {
      input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
      headers: ['l', 'r', 'area', 'best', 'move'],
      rows: [
        ['0 (1)', '8 (7)', '1*8 = 8', '8', 'l++'],
        ['1 (8)', '8 (7)', '7*7 = 49', '49', 'r--'],
        ['1 (8)', '7 (3)', '3*6 = 18', '49', 'r--'],
      ],
      summary: { en: 'Maximum area is 49.', te: 'గరిష్ట వైశాల్యం 49.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Pointers converge in n-1 steps.', te: 'n-1 దశల్లో pointers కలుస్తాయి.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant variables.', te: 'స్థిర variables.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'n = 2 with 0 height → 0.', te: 'ఎత్తు 0 అయితే 0.' }],
      commonMistakes: [{ en: 'Confusing this with Trapping Rain Water (here we pick TWO walls, not sum over all).', te: 'Trapping Rain Water తో గందరగోళం పడటం.' }],
      observations: [{ en: 'Classic proof-by-elimination two-pointer problem.', te: 'ఇది classic two-pointer సమస్య.' }],
      relatedPatterns: ['Trapping Rain Water', 'Two Sum II'],
      followUps: [{ en: 'Prove why moving the shorter line is always safe.', te: 'చిన్న గీతను ఎందుకు జరపాలో నిరూపించండి.' }],
    },
    relatedProblemIds: ['int-1'],
  },

  {
    id: 'int-3',
    order: 3,
    title: 'Merge Intervals',
    topicId: 'arrays',
    subtopic: 'Intervals',
    track: 'company-interview',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/merge-intervals/',
    tags: ['Arrays', 'Sorting', 'Intervals'],
    interviewBadge: 'Frequently asked pattern',
    prerequisites: ['arrays', 'sorting'],
    statement: {
      summary: {
        en: 'Given an array of intervals `[[start, end], ...]`, merge all overlapping intervals and return the non-overlapping result.',
        te: 'Intervals array ఇచ్చినప్పుడు, ఒకదానిపై ఒకటి పడే (overlapping) intervals అన్నింటినీ కలిపి మిగిలిన వాటిని return చేయండి.',
      },
      given: { en: 'List of [start, end] intervals.', te: '[start, end] intervals జాబితా.' },
      find: { en: 'Merged non-overlapping intervals.', te: 'కలిపిన intervals.' },
      inputFormat: '[[1,3],[2,6],[8,10],[15,18]]',
      outputFormat: '[[1,6],[8,10],[15,18]]',
      constraints: ['1 <= intervals.length <= 10^4'],
      examples: [
        {
          input: '[[1,3],[2,6],[8,10],[15,18]]',
          output: '[[1,6],[8,10],[15,18]]',
          explanation: { en: '[1,3] and [2,6] overlap → [1,6].', te: '[1,3] మరియు [2,6] కలుస్తాయి → [1,6].' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Repeatedly compare every pair of intervals and merge if they overlap.', te: 'ప్రతి జతను పోల్చి కలుపుతూ ఉండండి.' },
        logic: { en: 'O(n²) pairwise merging.', te: 'O(n²) సమయం.' },
        algorithm: ['Sort by start', 'Compare each with remaining'],
        cppCode: `// Pairwise check is O(n^2); sorting makes single pass O(n log n)`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Sorting by start time directly enables a single O(n) merge pass.',
        te: 'Start time ఆధారంగా sort చేస్తే ఒకే O(n) pass సరిపోతుంది.',
      },
      optimal: {
        intuition: { en: 'Sort intervals by start time. Then any interval overlapping the last merged interval must have `curr[0] <= merged.back()[1]`.', te: 'Start time ప్రకారం sort చేస్తే, `curr[0] <= merged.back()[1]` అయినప్పుడల్లా కలపవచ్చు.' },
        logic: { en: 'Sort `intervals`, push first, then either extend `merged.back()[1] = max(..., curr[1])` or push new interval.', te: 'Sort చేసి ఒక్కో interval ను చివరిదానితో పోల్చి కలపండి.' },
        algorithm: ['sort(intervals)', 'Push intervals[0] to ans', 'For each next: if start <= ans.back()[1], update end; else push_back'],
        cppCode: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> ans;
    for (const auto& iv : intervals) {
        if (ans.empty() || iv[0] > ans.back()[1]) {
            ans.push_back(iv);
        } else {
            ans.back()[1] = max(ans.back()[1], iv[1]);
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> ans;
    for (const auto& iv : intervals) {
        if (ans.empty() || iv[0] > ans.back()[1]) {
            ans.push_back(iv);
        } else {
            ans.back()[1] = max(ans.back()[1], iv[1]);
        }
    }
    return ans;
}`,
          java: `public int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> ans = new ArrayList<>();
    for (int[] iv : intervals) {
        if (ans.isEmpty() || iv[0] > ans.get(ans.size() - 1)[1]) ans.add(iv);
        else ans.get(ans.size() - 1)[1] = Math.max(ans.get(ans.size() - 1)[1], iv[1]);
    }
    return ans.toArray(new int[0][]);
}`,
          python: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort()
    ans = []
    for s, e in intervals:
        if not ans or s > ans[-1][1]:
            ans.append([s, e])
        else:
            ans[-1][1] = max(ans[-1][1], e)
    return ans`,
          javascript: `function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const ans = [];
  for (const iv of intervals) {
    if (ans.length === 0 || iv[0] > ans[ans.length - 1][1]) ans.push([...iv]);
    else ans[ans.length - 1][1] = Math.max(ans[ans.length - 1][1], iv[1]);
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Sorting by start ensures overlapping intervals are always adjacent in the sorted order.', te: 'Sort చేయడం వల్ల కలిసే intervals ఎప్పుడూ పక్కపక్కనే ఉంటాయి.' },
      },
    },
    codeExplanation: [
      { line: 'ans.back()[1] = max(ans.back()[1], iv[1]);', explanation: { en: 'Handles cases where `iv` is completely contained inside `ans.back()` (e.g., [1,10] and [2,5]).', te: '[1,10] లోపల [2,5] ఉన్నప్పుడు చివరి విలువ తగ్గకుండా max తీసుకుంటుంది.' } },
    ],
    dryRun: {
      input: '[[1,3],[2,6],[8,10]]',
      headers: ['iv', 'ans (after)', 'Action'],
      rows: [
        ['[1,3]', '[[1,3]]', 'push'],
        ['[2,6]', '[[1,6]]', '2 <= 3 → merge'],
        ['[8,10]', '[[1,6],[8,10]]', '8 > 6 → push'],
      ],
      summary: { en: 'Returns [[1,6],[8,10]].', te: '[[1,6],[8,10]] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n log n)',
      timeReason: { en: 'Dominated by sorting n intervals.', te: 'Sorting కు O(n log n) పడుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Output vector `ans`.', te: 'Output కోసం `ans` vector.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Touching intervals `[1,4]` and `[4,5]` → merge to `[1,5]`.', te: '`[1,4]` మరియు `[4,5]` కలిసి `[1,5]` అవుతాయి.' }],
      commonMistakes: [{ en: 'Setting `ans.back()[1] = iv[1]` without `max()`.', te: '`max()` లేకుండా నేరుగా `iv[1]` పెట్టడం.' }],
      observations: [{ en: 'Foundation for Insert Interval and Meeting Rooms.', te: 'Insert Interval మరియు Meeting Rooms కు పునాది.' }],
      relatedPatterns: ['Insert Interval', 'Non-overlapping Intervals'],
      followUps: [{ en: 'How to insert a new interval into an already sorted non-overlapping list in O(n)?', te: 'O(n) లో కొత్త interval ను ఎలా చేర్చాలి?' }],
    },
    relatedProblemIds: ['a2z-12-1'],
  },

  {
    id: 'int-4',
    order: 4,
    title: 'LRU Cache',
    topicId: 'stack-queues',
    subtopic: 'Design',
    track: 'company-interview',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/lru-cache/',
    tags: ['Design', 'Linked List', 'Hash Map'],
    interviewBadge: 'Interview-level practice',
    prerequisites: ['linked-list', 'stack-queues'],
    statement: {
      summary: {
        en: 'Design a Least Recently Used (LRU) cache supporting O(1) `get(key)` and O(1) `put(key, value)` with a fixed capacity.',
        te: 'స్థిరమైన capacity తో O(1) లో `get(key)` మరియు `put(key, value)` చేసే LRU Cache ను నిర్మించండి.',
      },
      given: { en: 'Capacity and sequence of get/put calls.', te: 'Capacity మరియు get/put calls.' },
      find: { en: 'Values for `get` (-1 if absent) while evicting the least recently used key when full.', te: 'నిండినప్పుడు అతి తక్కువగా వాడిన key ను తొలగించి `get` విలువలు ఇవ్వండి.' },
      inputFormat: 'capacity=2, put(1,1), put(2,2), get(1), put(3,3), get(2)',
      outputFormat: 'get(1)=1, get(2)=-1',
      constraints: ['1 <= capacity <= 3000'],
      examples: [
        {
          input: 'cap=2: put(1,1), put(2,2), get(1), put(3,3), get(2)',
          output: '1, -1',
          explanation: { en: 'get(1) makes key 1 most recent; put(3,3) evicts key 2.', te: 'key 1 తాజాది కావడంతో key 2 తొలగించబడుతుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Store `(key, val, timestamp)` in an array/list and scan for LRU on eviction.', te: 'Array లో timestamp తో store చేసి O(n) లో పాతదాన్ని వెతకండి.' },
        logic: { en: 'O(n) eviction.', te: 'O(n) సమయం.' },
        algorithm: ['Linear scan for oldest timestamp'],
        cppCode: `// O(n) scan violates the O(1) get/put requirement`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(capacity)',
      },
      betterNote: {
        en: 'Combining a Doubly Linked List + Hash Map achieves O(1) for both get and put.',
        te: 'Doubly Linked List + Hash Map కలిపితే O(1) వస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Hash Map gives O(1) lookup by key; Doubly Linked List (`std::list` or custom DLL) gives O(1) move-to-front and O(1) tail eviction!', te: 'Hash Map O(1) lookup ఇస్తుంది; Doubly Linked List O(1) లో node ను ముందుకు తేవడానికి మరియు చివరి నుండి తొలగించడానికి ఉపయోగపడుతుంది!' },
        logic: { en: 'Store `unordered_map<int, list<pair<int,int>>::iterator>`. On `get`/`put`, `splice` node to front; if over capacity, pop back.', te: 'Map లో iterator ఉంచి `splice` తో node ను front కు మార్చండి.' },
        algorithm: ['Map key → list iterator', 'get: splice to front, return val', 'put: update & splice, or push_front & evict back if full'],
        cppCode: `class LRUCache {
    int cap;
    list<pair<int, int>> dll;
    unordered_map<int, list<pair<int, int>>::iterator> mp;
public:
    LRUCache(int capacity) : cap(capacity) {}

    int get(int key) {
        auto it = mp.find(key);
        if (it == mp.end()) return -1;
        dll.splice(dll.begin(), dll, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        auto it = mp.find(key);
        if (it != mp.end()) {
            it->second->second = value;
            dll.splice(dll.begin(), dll, it->second);
            return;
        }
        if ((int)dll.size() == cap) {
            int lruKey = dll.back().first;
            mp.erase(lruKey);
            dll.pop_back();
        }
        dll.emplace_front(key, value);
        mp[key] = dll.begin();
    }
};`,
        codeByLang: {
          cpp: `class LRUCache {
    int cap;
    list<pair<int, int>> dll;
    unordered_map<int, list<pair<int, int>>::iterator> mp;
public:
    LRUCache(int capacity) : cap(capacity) {}

    int get(int key) {
        auto it = mp.find(key);
        if (it == mp.end()) return -1;
        dll.splice(dll.begin(), dll, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        auto it = mp.find(key);
        if (it != mp.end()) {
            it->second->second = value;
            dll.splice(dll.begin(), dll, it->second);
            return;
        }
        if ((int)dll.size() == cap) {
            int lruKey = dll.back().first;
            mp.erase(lruKey);
            dll.pop_back();
        }
        dll.emplace_front(key, value);
        mp[key] = dll.begin();
    }
};`,
          java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;
    public LRUCache(int capacity) { super(capacity, 0.75f, true); this.cap = capacity; }
    public int get(int key) { return super.getOrDefault(key, -1); }
    public void put(int key, int value) { super.put(key, value); }
    @Override protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
        return size() > cap;
    }
}`,
          python: `from collections import OrderedDict
class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = OrderedDict()
    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]
    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)`,
          javascript: `class LRUCache {
  constructor(capacity) { this.cap = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.cap) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
  }
}`,
        },
        timeComplexity: 'O(1) average',
        spaceComplexity: 'O(capacity)',
        correctnessProof: { en: '`dll.splice` moves a node in O(1) without invalidating iterators in `mp`.', te: '`dll.splice` iterators ను మార్చకుండానే O(1) లో node ను కదుపుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'dll.splice(dll.begin(), dll, it->second);', explanation: { en: 'Relinks the existing node to the front in O(1) pointer operations.', te: 'కొత్త memory తీసుకోకుండా O(1) లో node ను మొదటికి తెస్తుంది.' } },
    ],
    dryRun: {
      input: 'cap=2: put(1,1), put(2,2), get(1), put(3,3)',
      headers: ['Op', 'DLL (MRU → LRU)', 'Evicted'],
      rows: [
        ['put(1,1)', '[(1,1)]', '-'],
        ['put(2,2)', '[(2,2), (1,1)]', '-'],
        ['get(1)', '[(1,1), (2,2)]', '-'],
        ['put(3,3)', '[(3,3), (1,1)]', '(2,2)'],
      ],
      summary: { en: 'Key 2 is evicted as least recently used.', te: 'Key 2 తొలగించబడింది.' },
    },
    complexity: {
      time: 'O(1) average',
      timeReason: { en: 'Hash map lookup + doubly linked list splice/pop_back are O(1).', te: 'Hash map మరియు DLL operations O(1).' },
      space: 'O(capacity)',
      spaceReason: { en: 'At most `capacity` entries in map and list.', te: 'గరిష్టంగా `capacity` entries.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '`put` on an existing key must NOT trigger eviction if size == cap.', te: 'ఇప్పటికే ఉన్న key పై `put` చేస్తే eviction జరగకూడదు.' }],
      commonMistakes: [{ en: 'Forgetting to erase `lruKey` from `mp` before `dll.pop_back()`.', te: '`pop_back()` ముందు `mp` నుండి తొలగించడం మర్చిపోవడం.' }],
      observations: [{ en: 'Interviewers love clean custom DLL or `std::list::splice`.', te: 'Interviews లో చాలా ముఖ్యమైన design ప్రశ్న.' }],
      relatedPatterns: ['LFU Cache', 'All O(1) Data Structure'],
      followUps: [{ en: 'How would you make LRU Cache thread-safe? Add a `std::mutex` or `shared_mutex`.', te: 'Thread-safe గా ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-6-1'],
  },

  {
    id: 'int-5',
    order: 5,
    title: 'Coin Change (Minimum Coins)',
    topicId: 'dp',
    subtopic: 'Subsequences DP',
    track: 'company-interview',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/coin-change/',
    tags: ['Dynamic Programming', 'Unbounded Knapsack'],
    interviewBadge: 'Frequently asked pattern',
    prerequisites: ['dp'],
    statement: {
      summary: {
        en: 'Given coin denominations `coins` and a target `amount`, find the fewest number of coins needed to make up that amount (infinite supply of each coin), or -1 if impossible.',
        te: 'నాణేల విలువలు `coins` మరియు `amount` ఇచ్చినప్పుడు, ఆ మొత్తాన్ని తయారుచేయడానికి కావాల్సిన కనీస నాణేల సంఖ్యను కనుగొనండి (సాధ్యం కాకపోతే -1).',
      },
      given: { en: 'Array coins and integer amount.', te: 'Array coins మరియు amount.' },
      find: { en: 'Minimum coin count or -1.', te: 'కనీస నాణేల సంఖ్య లేదా -1.' },
      inputFormat: 'coins = [1, 2, 5], amount = 11',
      outputFormat: '3',
      constraints: ['1 <= coins.length <= 12', '0 <= amount <= 10^4'],
      examples: [
        {
          input: 'coins = [1, 2, 5], amount = 11',
          output: '3',
          explanation: { en: '5 + 5 + 1 = 11 (3 coins).', te: '5 + 5 + 1 = 11 (3 నాణేలు).' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try every coin recursively.', te: 'ప్రతి నాణేన్ని recursion తో ప్రయత్నించండి.' },
        logic: { en: '`solve(rem) = 1 + min(solve(rem - c))` for all coins c <= rem.', te: 'అన్ని నాణేల నుండి కనిష్ట విలువ తీసుకోండి.' },
        algorithm: ['If rem == 0 return 0', 'Try all coins'],
        cppCode: `int coinBrute(vector<int>& coins, int rem) {
    if (rem == 0) return 0;
    int best = 1e9;
    for (int c : coins)
        if (c <= rem) best = min(best, 1 + coinBrute(coins, rem - c));
    return best;
}`,
        timeComplexity: 'O(S^amount)',
        spaceComplexity: 'O(amount)',
        limitations: { en: 'Exponential TLE.', te: 'Exponential TLE వస్తుంది.' },
      },
      betterNote: {
        en: '1D Bottom-Up DP computes every amount from 1 to `amount` once.',
        te: '1D Bottom-Up DP ప్రతి విలువను ఒక్కసారి మాత్రమే లెక్కిస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Let `dp[a]` = minimum coins to form amount `a`. For each `a` from 1 to `amount`, try every coin `c <= a`: `dp[a] = min(dp[a], 1 + dp[a - c])`.', te: '`dp[a]` = `a` మొత్తానికి కనీస నాణేలు. ప్రతి `a` కు `dp[a] = min(dp[a], 1 + dp[a - c])` లెక్కించండి.' },
        logic: { en: 'Initialize `dp(amount + 1, amount + 1)` and `dp[0] = 0`.', te: '`dp[0] = 0`, మిగతావి `amount + 1` (infinity) గా ఉంచండి.' },
        algorithm: ['dp(amount + 1, amount + 1); dp[0] = 0', 'For a = 1..amount: for c in coins: if c <= a, dp[a] = min(dp[a], 1 + dp[a - c])'],
        cppCode: `int coinChange(vector<int>& coins, int amount) {
    const int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) {
                dp[a] = min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
        codeByLang: {
          cpp: `int coinChange(vector<int>& coins, int amount) {
    const int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) {
                dp[a] = min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
          java: `public int coinChange(int[] coins, int amount) {
    int inf = amount + 1;
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, inf);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
          python: `def coinChange(coins: list[int], amount: int) -> int:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return -1 if dp[amount] > amount else dp[amount]`,
          javascript: `function coinChange(coins, amount) {
  const inf = amount + 1;
  const dp = new Array(amount + 1).fill(inf);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}`,
        },
        timeComplexity: 'O(amount · N)',
        spaceComplexity: 'O(amount)',
        correctnessProof: { en: 'Optimal substructure: any optimal coin set for `a` using last coin `c` must use an optimal set for `a - c`.', te: '`a` కు ఉత్తమ సమాధానం `a - c` యొక్క ఉత్తమ సమాధానంపై ఆధారపడుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'const int INF = amount + 1;', explanation: { en: 'Safe sentinel larger than any valid coin count (no `INT_MAX + 1` overflow).', te: '`INT_MAX + 1` overflow రాకుండా `amount + 1` ను sentinel గా వాడతాము.' } },
    ],
    dryRun: {
      input: 'coins = [1, 2, 5], amount = 5',
      headers: ['a', 'dp[a]'],
      rows: [
        ['0', '0'],
        ['1', '1 (1)'],
        ['2', '1 (2)'],
        ['3', '2 (2+1)'],
        ['4', '2 (2+2)'],
        ['5', '1 (5)'],
      ],
      summary: { en: 'dp[5] = 1.', te: 'dp[5] = 1.' },
    },
    complexity: {
      time: 'O(amount · N)',
      timeReason: { en: 'Outer loop `amount` times, inner loop `N` coins.', te: '`amount` × `N` iterations.' },
      space: 'O(amount)',
      spaceReason: { en: '1D DP array of size `amount + 1`.', te: '`amount + 1` size DP array.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'amount = 0 → 0 coins; impossible amount like `[2], 3` → -1.', te: 'amount = 0 కు 0; సాధ్యం కాకపోతే -1.' }],
      commonMistakes: [{ en: 'Using Greedy (largest coin first)—fails for `coins = [1, 3, 4], amount = 6` (Greedy picks 4+1+1=3, DP picks 3+3=2)!', te: 'Greedy వాడటం (ఉదా: `[1,3,4], 6` కు Greedy తప్పు సమాధానం ఇస్తుంది).' }],
      observations: [{ en: 'Classic example of why Greedy fails and DP is needed.', te: 'Greedy ఎందుకు విఫలమవుతుందో చూపే ప్రధాన ఉదాహరణ.' }],
      relatedPatterns: ['Coin Change II (Count Ways)', 'Minimum Cost For Tickets'],
      followUps: [{ en: 'Count total number of combinations instead of minimum coins (Coin Change II).', te: 'కనీస నాణేలకు బదులు మొత్తం మార్గాలను లెక్కించండి.' }],
    },
    relatedProblemIds: ['a2z-16-1'],
  },
];
