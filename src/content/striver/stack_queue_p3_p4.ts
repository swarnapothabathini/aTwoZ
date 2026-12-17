import type { Problem } from '../../types/dsa';

export const STACK_QUEUE_P3_P4: Problem[] = [
  {
    id: 'sq-p3-1',
    order: 12,
    title: 'Daily Temperatures',
    topicId: 'stack-queues',
    subtopic: 'Phase 3: Advanced Stack Patterns',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/daily-temperatures/',
    tags: ['Stack', 'Monotonic Stack', 'Array'],
    prerequisites: ['stack-queues', 'arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `temperatures` representing daily temperatures, return an array `answer` such that `answer[i]` is the number of days you have to wait after the `i`-th day to get a warmer temperature. If there is no future day for which this is possible, keep `answer[i] = 0`.',
        te: '`temperatures` array ఇచ్చినప్పుడు, ప్రతి రోజు `i` తర్వాత ఎక్కువ ఉష్ణోగ్రత వచ్చే రోజు కోసం ఎన్ని రోజులు వేచి ఉండాలో `answer[i]` లో return చేయండి. భవిష్యత్తులో ఎక్కువ ఉష్ణోగ్రత లేకపోతే `0` ఉంచండి.',
      },
      given: { en: 'Integer array `temperatures` of length `n`.', te: '`n` పొడవు గల integer array `temperatures`.' },
      find: { en: 'Array `answer` of wait days for a warmer temperature.', te: 'వేచి ఉండాల్సిన రోజుల సంఖ్య array `answer`.' },
      inputFormat: 'temperatures = [73,74,75,71,69,72,76,73]',
      outputFormat: '[1,1,4,2,1,1,0,0]',
      constraints: ['1 <= temperatures.length <= 10^5', '30 <= temperatures[i] <= 100'],
      examples: [
        {
          input: 'temperatures = [73,74,75,71,69,72,76,73]',
          output: '[1,1,4,2,1,1,0,0]',
          explanation: {
            en: 'Day 0 (73) waits 1 day for 74; Day 2 (75) waits 4 days for 76; Days 6 and 7 have no warmer future day.',
            te: 'Day 0 (73) తర్వాత 74 కోసం 1 రోజు; Day 2 (75) తర్వాత 76 కోసం 4 రోజులు వేచి ఉండాలి.',
          },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'For each day `i`, scan forward `j = i + 1 .. n - 1` until finding `temperatures[j] > temperatures[i]` and record `j - i`.',
          te: 'ప్రతి రోజు `i` కి, తర్వాత రోజులను `j = i + 1` నుండి scan చేసి మొదటి పెద్ద temperature వద్ద `j - i` ని తీసుకోండి.',
        },
        logic: {
          en: 'Nested loops check future days for each index.',
          te: 'రెండు nested loops ద్వారా ప్రతి రోజుకు తర్వాత రోజులను తనిఖీ చేస్తాము.',
        },
        algorithm: ['Initialize ans(n, 0)', 'For i in 0..n-1: for j in i+1..n-1: if temp[j] > temp[i]: ans[i] = j - i; break', 'Return ans'],
        cppCode: `vector<int> dailyTemperaturesBrute(vector<int>& temperatures) {
    int n = temperatures.size();
    vector<int> ans(n, 0);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (temperatures[j] > temperatures[i]) {
                ans[i] = j - i;
                break;
            }
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> dailyTemperaturesBrute(vector<int>& temperatures) {
    int n = temperatures.size();
    vector<int> ans(n, 0);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (temperatures[j] > temperatures[i]) {
                ans[i] = j - i;
                break;
            }
        }
    }
    return ans;
}`,
          java: `public int[] dailyTemperaturesBrute(int[] temperatures) {
    int n = temperatures.length;
    int[] ans = new int[n];
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (temperatures[j] > temperatures[i]) {
                ans[i] = j - i;
                break;
            }
        }
    }
    return ans;
}`,
          python: `def dailyTemperaturesBrute(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    ans = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if temperatures[j] > temperatures[i]:
                ans[i] = j - i
                break
    return ans`,
          javascript: `function dailyTemperaturesBrute(temperatures) {
  const n = temperatures.length;
  const ans = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (temperatures[j] > temperatures[i]) {
        ans[i] = j - i;
        break;
      }
    }
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(1) extra',
      },
      betterNote: {
        en: 'Since temperatures are bounded `[30, 100]`, a reverse pass tracking the earliest index of each temperature value achieves O(n * 71) time, but a monotonic stack is cleaner and independent of value range.',
        te: 'Temperatures `[30, 100]` మధ్యలో ఉన్నందున value-bucket scan O(71n) లో పనిచేస్తుంది, కానీ monotonic stack value range పై ఆధారపడకుండా O(n) ఇస్తుంది.',
      },
      optimal: {
        intuition: {
          en: 'Maintain a monotonic decreasing stack of indices whose warmer day has not yet been found. When day `i` is warmer than `st.top()`, `i` is the first warmer day for `st.top()`, so pop and set `ans[idx] = i - idx`.',
          te: 'ఇంకా warmer day దొరకని indices ను monotonic decreasing stack లో ఉంచండి. ప్రస్తుత రోజు `i` temperature stack top కంటే ఎక్కువైతే, `ans[top] = i - top` అవుతుంది.',
        },
        logic: {
          en: 'Each index is pushed once and popped at most once in a single linear pass.',
          te: 'ప్రతి index గరిష్టంగా ఒకసారి push, ఒకసారి pop అవుతుంది.',
        },
        algorithm: [
          'Create ans(n, 0) and empty stack st of indices',
          'For i from 0 to n - 1: while !st.empty() && temperatures[i] > temperatures[st.back()]: pop idx, set ans[idx] = i - idx',
          'Push i onto st',
          'Return ans',
        ],
        cppCode: `vector<int> dailyTemperatures(vector<int>& temperatures) {
    int n = temperatures.size();
    vector<int> ans(n, 0);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && temperatures[i] > temperatures[st.back()]) {
            int prev = st.back();
            st.pop_back();
            ans[prev] = i - prev;
        }
        st.push_back(i);
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> dailyTemperatures(vector<int>& temperatures) {
    int n = temperatures.size();
    vector<int> ans(n, 0);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && temperatures[i] > temperatures[st.back()]) {
            int prev = st.back();
            st.pop_back();
            ans[prev] = i - prev;
        }
        st.push_back(i);
    }
    return ans;
}`,
          java: `public int[] dailyTemperatures(int[] temperatures) {
    int n = temperatures.length;
    int[] ans = new int[n];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        while (!st.isEmpty() && temperatures[i] > temperatures[st.peek()]) {
            int prev = st.pop();
            ans[prev] = i - prev;
        }
        st.push(i);
    }
    return ans;
}`,
          python: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    ans = [0] * n
    st = []
    for i, t in enumerate(temperatures):
        while st and t > temperatures[st[-1]]:
            prev = st.pop()
            ans[prev] = i - prev
        st.append(i)
    return ans`,
          javascript: `function dailyTemperatures(temperatures) {
  const n = temperatures.length;
  const ans = new Array(n).fill(0);
  const st = [];
  for (let i = 0; i < n; i++) {
    while (st.length && temperatures[i] > temperatures[st[st.length - 1]]) {
      const prev = st.pop();
      ans[prev] = i - prev;
    }
    st.push(i);
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Indices in `st` have non-increasing temperatures. Thus the first time `temperatures[i]` exceeds `temperatures[st.back()]`, `i` must be the earliest warmer day for `st.back()`.',
          te: 'Stack లోని indices తగ్గుతున్న క్రమంలో ఉంటాయి కాబట్టి, మొదటిసారి `temperatures[i]` పెరిగినప్పుడు అదే అతి దగ్గరి warmer day అవుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'while (!st.empty() && temperatures[i] > temperatures[st.back()])', explanation: { en: 'Resolve all earlier cooler days waiting for a warmer temperature.', te: 'ప్రస్తుత రోజు కంటే తక్కువ temperature ఉన్న పాత రోజులన్నింటినీ resolve చేస్తుంది.' } },
      { line: 'ans[prev] = i - prev;', explanation: { en: 'Distance in indices equals the number of days waited.', te: 'రెండు indices మధ్య తేడా వేచి ఉన్న రోజుల సంఖ్య.' } },
    ],
    dryRun: {
      input: '[73, 74, 75, 71, 69, 72, 76, 73]',
      headers: ['i', 'temp[i]', 'popped', 'stack (indices)', 'ans'],
      rows: [
        ['0', '73', '-', '[0]', '[0,0,0,0,0,0,0,0]'],
        ['1', '74', '0 -> ans[0]=1', '[1]', '[1,0,0,0,0,0,0,0]'],
        ['2', '75', '1 -> ans[1]=1', '[2]', '[1,1,0,0,0,0,0,0]'],
        ['3', '71', '-', '[2,3]', '[1,1,0,0,0,0,0,0]'],
        ['4', '69', '-', '[2,3,4]', '[1,1,0,0,0,0,0,0]'],
        ['5', '72', '4(ans=1), 3(ans=2)', '[2,5]', '[1,1,0,2,1,0,0,0]'],
        ['6', '76', '5(ans=1), 2(ans=4)', '[6]', '[1,1,4,2,1,1,0,0]'],
        ['7', '73', '-', '[6,7]', '[1,1,4,2,1,1,0,0]'],
      ],
      summary: { en: 'Returns [1,1,4,2,1,1,0,0].', te: '[1,1,4,2,1,1,0,0] return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each of the `n` indices is pushed once and popped at most once.', te: 'ప్రతి index ఒకసారి push అయి, గరిష్టంగా ఒకసారి pop అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Stack holds at most `n` indices in a strictly decreasing sequence.', te: 'తగ్గుతున్న క్రమంలో ఉన్నప్పుడు stack లో గరిష్టంగా `n` indices ఉంటాయి.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'Strictly decreasing temperatures `[90, 80, 70]` -> all `0`s.', te: 'తగ్గుతున్న క్రమంలో ఉంటే అన్నీ `0` వస్తాయి.' },
        { en: 'Equal temperatures `[70, 70, 71]` -> strictly warmer required (`>` not `>=`).', te: 'సమాన ఉష్ణోగ్రతలు ఉంటే `>` వాడాలి (`>=` కాదు).' },
      ],
      commonMistakes: [
        { en: 'Storing temperature values instead of indices, making `i - prev` impossible.', te: 'Index బదులు temperature value ను stack లో పెడితే రోజుల తేడా లెక్కించలేము.' },
      ],
      observations: [
        { en: 'Direct application of Next Greater Element to the right.', te: 'ఇది Next Greater Element pattern కు ప్రత్యక్ష ఉదాహరణ.' },
      ],
      relatedPatterns: ['Next Greater Element I', 'Online Stock Span', 'Largest Rectangle in Histogram'],
      followUps: [
        { en: 'Can you do this in O(1) extra space (excluding output)? Yes, traverse right-to-left jumping via `ans[j]`.', te: 'O(1) extra space లో చేయగలమా? అవును, కుడి నుండి ఎడమకు `ans` లోని jumps వాడి చేయవచ్చు.' },
      ],
    },
    relatedProblemIds: ['a2z-9-2', 'sq-p3-2', 'a2z-9-4'],
  },

  {
    id: 'sq-p3-2',
    order: 13,
    title: 'Online Stock Span',
    topicId: 'stack-queues',
    subtopic: 'Phase 3: Advanced Stack Patterns',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/online-stock-span/',
    tags: ['Stack', 'Monotonic Stack', 'Design'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Design a `StockSpanner` class that collects daily price quotes and returns the span of the stock price for the current day. The span is the maximum number of consecutive days (starting from today and going backward) for which the stock price was less than or equal to today’s price.',
        te: 'రోజువారీ stock price లను తీసుకుని ప్రస్తుత రోజు span (ఈ రోజుతో సహా వెనుకకు వెళితే ఈ రోజు ధర కంటే తక్కువ లేదా సమానంగా ఉన్న వరుస రోజుల సంఖ్య) ను return చేసే `StockSpanner` ను రూపొందించండి.',
      },
      given: { en: 'Stream of `next(price)` calls.', te: 'వరుసగా వచ్చే `next(price)` calls.' },
      find: { en: 'Consecutive days ending today with `pastPrice <= price`.', te: 'ఈ రోజు ధర కంటే తక్కువ లేదా సమానంగా ఉన్న వరుస రోజుల సంఖ్య.' },
      inputFormat: '["StockSpanner","next","next","next","next","next","next","next"] with [[],[100],[80],[60],[70],[60],[75],[85]]',
      outputFormat: '[null,1,1,1,2,1,4,6]',
      constraints: ['1 <= price <= 10^5', 'At most 10^4 calls to next'],
      examples: [
        {
          input: 'prices = [100, 80, 60, 70, 60, 75, 85]',
          output: '[1, 1, 1, 2, 1, 4, 6]',
          explanation: {
            en: 'At 75, previous consecutive prices <= 75 are [60, 70, 60, 75] -> span 4. At 85, [80, 60, 70, 60, 75, 85] -> span 6.',
            te: '75 వద్ద [60, 70, 60, 75] కనుక span = 4; 85 వద్ద [80, 60, 70, 60, 75, 85] కనుక span = 6.',
          },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Store all past prices in a list. On `next(price)`, walk backward from the end counting elements `<= price`.',
          te: 'వచ్చిన ధరలన్నింటినీ array లో ఉంచి, ప్రతి `next(price)` వద్ద వెనుకకు scan చేసి `<= price` ఉన్నవి లెక్కించండి.',
        },
        logic: {
          en: 'Linear backward scan per query.',
          te: 'ప్రతి query కి వెనుకకు linear scan.',
        },
        algorithm: ['Append price to history', 'Count backward while history[j] <= price', 'Return count'],
        cppCode: `class StockSpannerBrute {
    vector<int> prices;
public:
    int next(int price) {
        prices.push_back(price);
        int span = 0;
        for (int i = (int)prices.size() - 1; i >= 0 && prices[i] <= price; i--) {
            span++;
        }
        return span;
    }
};`,
        codeByLang: {
          cpp: `class StockSpannerBrute {
    vector<int> prices;
public:
    int next(int price) {
        prices.push_back(price);
        int span = 0;
        for (int i = (int)prices.size() - 1; i >= 0 && prices[i] <= price; i--) {
            span++;
        }
        return span;
    }
};`,
          java: `class StockSpannerBrute {
    private final List<Integer> prices = new ArrayList<>();
    public int next(int price) {
        prices.add(price);
        int span = 0;
        for (int i = prices.size() - 1; i >= 0 && prices.get(i) <= price; i--) {
            span++;
        }
        return span;
    }
}`,
          python: `class StockSpannerBrute:
    def __init__(self):
        self.prices = []

    def next(self, price: int) -> int:
        self.prices.append(price)
        span = 0
        for p in reversed(self.prices):
            if p <= price:
                span += 1
            else:
                break
        return span`,
          javascript: `class StockSpannerBrute {
  constructor() {
    this.prices = [];
  }
  next(price) {
    this.prices.push(price);
    let span = 0;
    for (let i = this.prices.length - 1; i >= 0 && this.prices[i] <= price; i--) {
      span++;
    }
    return span;
  }
}`,
        },
        timeComplexity: 'O(n) per next() call, O(n^2) total',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'No intermediate approach needed between storing all prices and compressing consecutive smaller prices into `(price, span)` pairs on a monotonic stack.',
        te: 'అన్ని ధరలను ఉంచే brute force మరియు `(price, span)` జతలను ఉంచే monotonic stack మధ్య వేరే intermediate approach అవసరం లేదు.',
      },
      optimal: {
        intuition: {
          en: 'Maintain a monotonic decreasing stack of `(price, span)` pairs. When a new `price` arrives, pop all pairs with `top.price <= price` and add their accumulated `span` to today’s `span` (starting at 1), then push `(price, span)`.',
          te: '`(price, span)` జతలను monotonic decreasing stack లో ఉంచండి. కొత్త `price` వచ్చినప్పుడు `top.price <= price` ఉన్నవన్నీ pop చేసి వాటి `span` ను ఈ రోజు `span` (ప్రారంభం 1) కు కలపండి.',
        },
        logic: {
          en: 'Compressing popped elements into a single span avoids re-scanning earlier smaller days.',
          te: 'Pop చేసిన రోజుల span ను కలిపేయడం వల్ల పాత రోజులను మళ్లీ scan చేయాల్సిన అవసరం ఉండదు.',
        },
        algorithm: [
          'Initialize span = 1',
          'While !st.empty() && st.back().first <= price: span += st.back().second; st.pop_back()',
          'Push {price, span} and return span',
        ],
        cppCode: `class StockSpanner {
    vector<pair<int, int>> st; // {price, span}
public:
    int next(int price) {
        int span = 1;
        while (!st.empty() && st.back().first <= price) {
            span += st.back().second;
            st.pop_back();
        }
        st.push_back({price, span});
        return span;
    }
};`,
        codeByLang: {
          cpp: `class StockSpanner {
    vector<pair<int, int>> st; // {price, span}
public:
    int next(int price) {
        int span = 1;
        while (!st.empty() && st.back().first <= price) {
            span += st.back().second;
            st.pop_back();
        }
        st.push_back({price, span});
        return span;
    }
};`,
          java: `class StockSpanner {
    private final Deque<int[]> st = new ArrayDeque<>();
    public int next(int price) {
        int span = 1;
        while (!st.isEmpty() && st.peek()[0] <= price) {
            span += st.pop()[1];
        }
        st.push(new int[]{price, span});
        return span;
    }
}`,
          python: `class StockSpanner:
    def __init__(self):
        self.st = []  # (price, span)

    def next(self, price: int) -> int:
        span = 1
        while self.st and self.st[-1][0] <= price:
            span += self.st.pop()[1]
        self.st.append((price, span))
        return span`,
          javascript: `class StockSpanner {
  constructor() {
    this.st = []; // [price, span]
  }
  next(price) {
    let span = 1;
    while (this.st.length && this.st[this.st.length - 1][0] <= price) {
      span += this.st.pop()[1];
    }
    this.st.push([price, span]);
    return span;
  }
}`,
        },
        timeComplexity: 'O(1) amortized per next() call',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Any element popped when `top.price <= price` is also `<=` any future price greater than `price`, so folding its `span` into `(price, span)` loses zero information.',
          te: 'ప్రస్తుత `price` కంటే చిన్నదైన element భవిష్యత్తులో `price` కంటే పెద్ద ధర వచ్చినా దానికి కూడా చిన్నదే అవుతుంది కాబట్టి దాని `span` ను కలపడం పూర్తిగా సరైనది.',
        },
      },
    },
    codeExplanation: [
      { line: 'while (!st.empty() && st.back().first <= price)', explanation: { en: 'Absorb spans of all consecutive previous days whose price is <= current price.', te: 'ప్రస్తుత ధర కంటే తక్కువ లేదా సమానంగా ఉన్న మునుపటి రోజుల spans ను కలుపుతుంది.' } },
    ],
    dryRun: {
      input: '[100, 80, 60, 70, 60, 75, 85]',
      headers: ['price', 'popped', 'stack', 'returned span'],
      rows: [
        ['100', '-', '[(100,1)]', '1'],
        ['80', '-', '[(100,1),(80,1)]', '1'],
        ['60', '-', '[(100,1),(80,1),(60,1)]', '1'],
        ['70', '(60,1)', '[(100,1),(80,1),(70,2)]', '2'],
        ['60', '-', '[(100,1),(80,1),(70,2),(60,1)]', '1'],
        ['75', '(60,1),(70,2)', '[(100,1),(80,1),(75,4)]', '4'],
        ['85', '(75,4),(80,1)', '[(100,1),(85,6)]', '6'],
      ],
      summary: { en: 'Returns [1, 1, 1, 2, 1, 4, 6].', te: '[1, 1, 1, 2, 1, 4, 6] return అవుతుంది.' },
    },
    complexity: {
      time: 'O(1) amortized',
      timeReason: { en: 'Each price pair is pushed once and popped at most once across all `n` calls.', te: 'మొత్తం `n` calls లో ప్రతి జత ఒకసారి push, గరిష్టంగా ఒకసారి pop అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Stack stores at most `n` strictly decreasing prices.', te: 'తగ్గుతున్న ధరల కోసం గరిష్టంగా `n` entries.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'Equal consecutive prices `[50, 50, 50]` -> spans `[1, 2, 3]` because condition is `<=`.', te: 'వరుసగా సమాన ధరలు ఉంటే `<=` వల్ల span పెరుగుతూ పోతుంది.' },
      ],
      commonMistakes: [
        { en: 'Using `<` instead of `<=`, which misses equal-price days.', te: '`<=` బదులు `<` వాడితే సమాన ధర ఉన్న రోజులు లెక్కలోకి రావు.' },
      ],
      observations: [
        { en: 'This is Previous Greater Element on an online stream.', te: 'ఇది stream లో Previous Greater Element సమస్య.' },
      ],
      relatedPatterns: ['Daily Temperatures', 'Next Greater Element I', 'Largest Rectangle in Histogram'],
      followUps: [
        { en: 'Can you also support `peek(k)` for the span k days ago? Store an array of `{index, price}`.', te: 'గత `k` రోజుల క్రితం span కావాలంటే `{index, price}` history ఉంచాలి.' },
      ],
    },
    relatedProblemIds: ['sq-p3-1', 'a2z-9-2', 'a2z-9-4'],
  },

  {
    id: 'sq-p3-3',
    order: 14,
    title: 'Asteroid Collision',
    topicId: 'stack-queues',
    subtopic: 'Phase 3: Advanced Stack Patterns',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/asteroid-collision/',
    tags: ['Stack', 'Simulation', 'Array'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Given an array `asteroids` of integers representing asteroids in a row (absolute value = size, sign = direction: `+` right, `-` left), find out the state of the asteroids after all collisions. When two collide, the smaller one explodes; if equal, both explode.',
        te: 'వరుసలో ఉన్న `asteroids` array (సంఖ్య = పరిమాణం, `+` కుడివైపు, `-` ఎడమవైపు దిశ) ఇచ్చినప్పుడు, అన్ని ఢీకొన్న తర్వాత మిగిలే asteroids ను return చేయండి. చిన్నది పేలిపోతుంది; సమానమైతే రెండూ పేలిపోతాయి.',
      },
      given: { en: 'Integer array `asteroids`.', te: 'Integer array `asteroids`.' },
      find: { en: 'Surviving asteroids in order.', te: 'చివరగా మిగిలే asteroids.' },
      inputFormat: 'asteroids = [5,10,-5]',
      outputFormat: '[5,10]',
      constraints: ['2 <= asteroids.length <= 10^4', '-1000 <= asteroids[i] <= 1000', 'asteroids[i] != 0'],
      examples: [
        {
          input: 'asteroids = [10,2,-5]',
          output: '[10]',
          explanation: {
            en: '2 and -5 collide -> 2 explodes. Then 10 and -5 collide -> -5 explodes. 10 survives.',
            te: '2 మరియు -5 ఢీకొని 2 పేలిపోతుంది. తర్వాత 10 మరియు -5 ఢీకొని -5 పేలిపోతుంది.',
          },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Repeatedly scan the array for adjacent `(positive, negative)` pairs and resolve collisions in-place until no more collisions occur.',
          te: 'ప్రతి pass లో పక్కపక్కనే ఉన్న `(+, -)` జతలను వెతికి ఢీకొట్టిస్తూ మార్పులు ఆగే వరకు పునరావృతం చేయండి.',
        },
        logic: {
          en: 'Each pass resolves at least one collision or terminates.',
          te: 'ప్రతి pass లో కనీసం ఒక collision పరిష్కరించబడుతుంది.',
        },
        algorithm: ['Loop until stable: scan adjacent pairs where left > 0 and right < 0, remove loser(s)'],
        cppCode: `vector<int> asteroidCollisionBrute(vector<int>& asteroids) {
    vector<int> cur = asteroids;
    bool changed = true;
    while (changed) {
        changed = false;
        vector<int> nxt;
        for (int i = 0; i < (int)cur.size(); i++) {
            if (i + 1 < (int)cur.size() && cur[i] > 0 && cur[i + 1] < 0) {
                changed = true;
                if (cur[i] > -cur[i + 1]) nxt.push_back(cur[i]);
                else if (cur[i] < -cur[i + 1]) nxt.push_back(cur[i + 1]);
                i++; // skip both processed
            } else {
                nxt.push_back(cur[i]);
            }
        }
        cur.swap(nxt);
    }
    return cur;
}`,
        codeByLang: {
          cpp: `vector<int> asteroidCollisionBrute(vector<int>& asteroids) {
    vector<int> cur = asteroids;
    bool changed = true;
    while (changed) {
        changed = false;
        vector<int> nxt;
        for (int i = 0; i < (int)cur.size(); i++) {
            if (i + 1 < (int)cur.size() && cur[i] > 0 && cur[i + 1] < 0) {
                changed = true;
                if (cur[i] > -cur[i + 1]) nxt.push_back(cur[i]);
                else if (cur[i] < -cur[i + 1]) nxt.push_back(cur[i + 1]);
                i++;
            } else {
                nxt.push_back(cur[i]);
            }
        }
        cur.swap(nxt);
    }
    return cur;
}`,
          java: `public int[] asteroidCollisionBrute(int[] asteroids) {
    List<Integer> cur = new ArrayList<>();
    for (int a : asteroids) cur.add(a);
    boolean changed = true;
    while (changed) {
        changed = false;
        List<Integer> nxt = new ArrayList<>();
        for (int i = 0; i < cur.size(); i++) {
            if (i + 1 < cur.size() && cur.get(i) > 0 && cur.get(i + 1) < 0) {
                changed = true;
                int l = cur.get(i), r = cur.get(i + 1);
                if (l > -r) nxt.add(l);
                else if (l < -r) nxt.add(r);
                i++;
            } else {
                nxt.add(cur.get(i));
            }
        }
        cur = nxt;
    }
    return cur.stream().mapToInt(Integer::intValue).toArray();
}`,
          python: `def asteroidCollisionBrute(asteroids: list[int]) -> list[int]:
    cur = list(asteroids)
    changed = True
    while changed:
        changed = False
        nxt = []
        i = 0
        while i < len(cur):
            if i + 1 < len(cur) and cur[i] > 0 and cur[i + 1] < 0:
                changed = True
                if cur[i] > -cur[i + 1]:
                    nxt.append(cur[i])
                elif cur[i] < -cur[i + 1]:
                    nxt.append(cur[i + 1])
                i += 2
            else:
                nxt.append(cur[i])
                i += 1
        cur = nxt
    return cur`,
          javascript: `function asteroidCollisionBrute(asteroids) {
  let cur = [...asteroids];
  let changed = true;
  while (changed) {
    changed = false;
    const nxt = [];
    for (let i = 0; i < cur.length; i++) {
      if (i + 1 < cur.length && cur[i] > 0 && cur[i + 1] < 0) {
        changed = true;
        if (cur[i] > -cur[i + 1]) nxt.push(cur[i]);
        else if (cur[i] < -cur[i + 1]) nxt.push(cur[i + 1]);
        i++;
      } else {
        nxt.push(cur[i]);
      }
    }
    cur = nxt;
  }
  return cur;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Using a single stack resolves chained collisions immediately in one left-to-right pass, reducing O(n^2) to O(n).',
        te: 'ఒకే stack వాడితే వరుసగా జరిగే collisions అన్నీ ఒకే pass లో O(n) లో పూర్తవుతాయి.',
      },
      optimal: {
        intuition: {
          en: 'A collision happens ONLY when the stack top is moving right (`> 0`) and the incoming asteroid is moving left (`< 0`). While that holds, pop smaller right-moving asteroids; stop if the incoming asteroid explodes or ties.',
          te: 'Stack top కుడివైపు (`> 0`) వెళుతూ, కొత్త asteroid ఎడమవైపు (`< 0`) వస్తుంటేనే ఢీకొంటాయి. మిగతా సందర్భాల్లో ఢీకొనవు.',
        },
        logic: {
          en: 'Track an `alive` flag for each incoming asteroid `a` while resolving collisions against `st.back()`.',
          te: 'ప్రతి `a` కు `alive` flag ఉంచి stack top తో పోలుస్తాము.',
        },
        algorithm: [
          'For each asteroid a: set alive = true',
          'While alive && !st.empty() && st.back() > 0 && a < 0: compare st.back() vs -a',
          'If st.back() < -a: st.pop_back(); else if st.back() == -a: st.pop_back(), alive = false; else alive = false',
          'If alive: st.push_back(a)',
        ],
        cppCode: `vector<int> asteroidCollision(vector<int>& asteroids) {
    vector<int> st;
    for (int a : asteroids) {
        bool alive = true;
        while (alive && !st.empty() && st.back() > 0 && a < 0) {
            if (st.back() < -a) {
                st.pop_back();
            } else if (st.back() == -a) {
                st.pop_back();
                alive = false;
            } else {
                alive = false;
            }
        }
        if (alive) st.push_back(a);
    }
    return st;
}`,
        codeByLang: {
          cpp: `vector<int> asteroidCollision(vector<int>& asteroids) {
    vector<int> st;
    for (int a : asteroids) {
        bool alive = true;
        while (alive && !st.empty() && st.back() > 0 && a < 0) {
            if (st.back() < -a) {
                st.pop_back();
            } else if (st.back() == -a) {
                st.pop_back();
                alive = false;
            } else {
                alive = false;
            }
        }
        if (alive) st.push_back(a);
    }
    return st;
}`,
          java: `public int[] asteroidCollision(int[] asteroids) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int a : asteroids) {
        boolean alive = true;
        while (alive && !st.isEmpty() && st.peek() > 0 && a < 0) {
            if (st.peek() < -a) st.pop();
            else if (st.peek() == -a) { st.pop(); alive = false; }
            else alive = false;
        }
        if (alive) st.push(a);
    }
    int[] res = new int[st.size()];
    for (int i = res.length - 1; i >= 0; i--) res[i] = st.pop();
    return res;
}`,
          python: `def asteroidCollision(asteroids: list[int]) -> list[int]:
    st = []
    for a in asteroids:
        alive = True
        while alive and st and st[-1] > 0 and a < 0:
            if st[-1] < -a:
                st.pop()
            elif st[-1] == -a:
                st.pop()
                alive = False
            else:
                alive = False
        if alive:
            st.append(a)
    return st`,
          javascript: `function asteroidCollision(asteroids) {
  const st = [];
  for (const a of asteroids) {
    let alive = true;
    while (alive && st.length && st[st.length - 1] > 0 && a < 0) {
      const top = st[st.length - 1];
      if (top < -a) st.pop();
      else if (top === -a) { st.pop(); alive = false; }
      else alive = false;
    }
    if (alive) st.push(a);
  }
  return st;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'All surviving asteroids in `st` have all `-` elements on the left and all `+` elements on the right, so none of them can ever collide with each other.',
          te: 'Stack లో మిగిలిన వాటిలో ఎడమవైపు `-` మరియు కుడివైపు `+` ఉంటాయి కాబట్టి అవి మళ్లీ ఎప్పటికీ ఢీకొనవు.',
        },
      },
    },
    codeExplanation: [
      { line: 'st.back() > 0 && a < 0', explanation: { en: 'Only right-moving followed by left-moving can collide; `(-, +)` moves apart!', te: 'కుడివైపు వెళ్లే దాని తర్వాత ఎడమవైపు వచ్చేది ఉంటేనే ఢీకొంటాయి; `(-, +)` విడిపోతాయి.' } },
    ],
    dryRun: {
      input: '[10, 2, -5]',
      headers: ['a', 'collision check', 'stack after'],
      rows: [
        ['10', '-', '[10]'],
        ['2', '10>0, 2>0 -> no', '[10, 2]'],
        ['-5', '2 < 5 -> pop 2; 10 > 5 -> -5 explodes', '[10]'],
      ],
      summary: { en: 'Returns [10].', te: '[10] return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each asteroid is pushed once and popped at most once.', te: 'ప్రతి asteroid ఒకసారి push, గరిష్టంగా ఒకసారి pop అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Stack holds surviving asteroids.', te: 'మిగిలిన asteroids కోసం O(n) స్థలం.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: '`[-2, -1, 1, 2]` -> no collisions at all because left-movers are already on the left.', te: '`[-2, -1, 1, 2]` లో ఎటువంటి collision జరగదు.' },
        { en: '`[8, -8]` -> both explode, returning `[]`.', te: '`[8, -8]` లో రెండూ పేలిపోయి `[]` వస్తుంది.' },
      ],
      commonMistakes: [
        { en: 'Colliding `st.back() < 0 && a > 0` — asteroids moving away from each other never collide.', te: 'వ్యతిరేక దిశల్లో దూరంగా వెళ్లే `(-, +)` లను ఢీకొట్టించడం.' },
      ],
      observations: [
        { en: 'Using `vector<int>` as a stack avoids reversing the final result.', te: '`vector<int>` వాడితే చివర్లో reverse చేయాల్సిన అవసరం ఉండదు.' },
      ],
      relatedPatterns: ['Remove All Adjacent Duplicates In String', 'Valid Parentheses'],
      followUps: [
        { en: 'What if asteroids have different speeds? Sort collision events using a priority queue.', te: 'వేర్వేరు వేగాలు ఉంటే priority queue తో simulation చేయాలి.' },
      ],
    },
    relatedProblemIds: ['sq-p1-2', 'a2z-9-1'],
  },

  {
    id: 'sq-p4-1',
    order: 15,
    title: 'Simplify Path',
    topicId: 'stack-queues',
    subtopic: 'Phase 4: Advanced Applications',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/simplify-path/',
    tags: ['Stack', 'Strings'],
    prerequisites: ['stack-queues', 'strings'],
    statement: {
      summary: {
        en: 'Given an absolute Unix-style file `path` beginning with `/`, simplify it to its canonical path by resolving `.` (current), `..` (parent), multiple slashes `//`, and removing trailing `/` (unless root).',
        te: 'Unix-style `path` ఇచ్చినప్పుడు `.`, `..`, అదనపు `/` లను సరిచేసి canonical path ను return చేయండి.',
      },
      given: { en: 'String `path` starting with `/`.', te: '`/` తో మొదలయ్యే string `path`.' },
      find: { en: 'Canonical simplified path.', te: 'Canonical simplified path.' },
      inputFormat: 'path = "/home/user/Documents/../Pictures"',
      outputFormat: '"/home/user/Pictures"',
      constraints: ['1 <= path.length <= 3000', 'path consists of English letters, digits, `.`, `/`, or `_`'],
      examples: [
        {
          input: '"/../"',
          output: '"/"',
          explanation: { en: 'Going up from root `/` stays at root `/`.', te: 'Root `/` నుండి పైకి వెళ్ళినా `/` లోనే ఉంటాము.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Split `path` by `/` into tokens, then scan tokens into a dynamic list, deleting the previous token on `".."` and skipping `""` or `"."`.',
          te: '`path` ను `/` తో split చేసి, `""` మరియు `"."` లను వదిలేసి, `".."` వద్ద చివరి directory ని తీసివేయండి.',
        },
        logic: {
          en: 'Two-phase split-then-filter using an array.',
          te: 'Split చేసి stack లోకి filter చేయడం.',
        },
        algorithm: ['Split path on "/"', 'Ignore "" and "."', 'On ".." pop if non-empty; else push', 'Join with "/" prefixed by "/"'],
        cppCode: `string simplifyPathBrute(string path) {
    vector<string> tokens;
    string cur;
    for (char c : path) {
        if (c == '/') {
            if (!cur.empty()) { tokens.push_back(cur); cur.clear(); }
        } else {
            cur.push_back(c);
        }
    }
    if (!cur.empty()) tokens.push_back(cur);
    vector<string> st;
    for (const string& t : tokens) {
        if (t == ".") continue;
        if (t == "..") { if (!st.empty()) st.pop_back(); }
        else st.push_back(t);
    }
    string res;
    for (const string& d : st) res += "/" + d;
    return res.empty() ? "/" : res;
}`,
        codeByLang: {
          cpp: `string simplifyPathBrute(string path) {
    vector<string> tokens;
    string cur;
    for (char c : path) {
        if (c == '/') {
            if (!cur.empty()) { tokens.push_back(cur); cur.clear(); }
        } else {
            cur.push_back(c);
        }
    }
    if (!cur.empty()) tokens.push_back(cur);
    vector<string> st;
    for (const string& t : tokens) {
        if (t == ".") continue;
        if (t == "..") { if (!st.empty()) st.pop_back(); }
        else st.push_back(t);
    }
    string res;
    for (const string& d : st) res += "/" + d;
    return res.empty() ? "/" : res;
}`,
          java: `public String simplifyPathBrute(String path) {
    String[] parts = path.split("/");
    List<String> st = new ArrayList<>();
    for (String p : parts) {
        if (p.isEmpty() || p.equals(".")) continue;
        if (p.equals("..")) { if (!st.isEmpty()) st.remove(st.size() - 1); }
        else st.add(p);
    }
    return "/" + String.join("/", st);
}`,
          python: `def simplifyPathBrute(path: str) -> str:
    st = []
    for part in path.split("/"):
        if not part or part == ".":
            continue
        if part == "..":
            if st:
                st.pop()
        else:
            st.append(part)
    return "/" + "/".join(st)`,
          javascript: `function simplifyPathBrute(path) {
  const st = [];
  for (const part of path.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') st.pop();
    else st.push(part);
  }
  return '/' + st.join('/');
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Instead of allocating an intermediate `tokens` array, stream tokens directly into the directory stack in a single pass.',
        te: 'మధ్యలో `tokens` array లేకుండా ఒకే pass లో నేరుగా stack లోకి ప్రాసెస్ చేయవచ్చు.',
      },
      optimal: {
        intuition: {
          en: 'Parse each `/` segment in a single pass and immediately apply stack rules: skip `""` and `"."`, pop on `".."`, push directory names.',
          te: 'ప్రతి `/` భాగాన్ని ఒకే pass లో చదువుతూ నేరుగా stack నియమాలు వర్తింపజేయండి.',
        },
        logic: {
          en: 'Single-pass index slicing avoids creating an extra tokens list.',
          te: 'అదనపు tokens array లేకుండానే O(n) లో పూర్తవుతుంది.',
        },
        algorithm: [
          'Scan index i from 0 to n-1 skipping "/"',
          'Extract segment up to next "/"',
          'If "..": pop if !st.empty(); else if != ".": push segment',
          'Join stack with "/"',
        ],
        cppCode: `string simplifyPath(string path) {
    vector<string> st;
    int n = path.size(), i = 0;
    while (i < n) {
        while (i < n && path[i] == '/') i++;
        int start = i;
        while (i < n && path[i] != '/') i++;
        if (start < i) {
            string seg = path.substr(start, i - start);
            if (seg == "..") {
                if (!st.empty()) st.pop_back();
            } else if (seg != ".") {
                st.push_back(seg);
            }
        }
    }
    string res;
    for (const string& dir : st) res += "/" + dir;
    return res.empty() ? "/" : res;
}`,
        codeByLang: {
          cpp: `string simplifyPath(string path) {
    vector<string> st;
    int n = path.size(), i = 0;
    while (i < n) {
        while (i < n && path[i] == '/') i++;
        int start = i;
        while (i < n && path[i] != '/') i++;
        if (start < i) {
            string seg = path.substr(start, i - start);
            if (seg == "..") {
                if (!st.empty()) st.pop_back();
            } else if (seg != ".") {
                st.push_back(seg);
            }
        }
    }
    string res;
    for (const string& dir : st) res += "/" + dir;
    return res.empty() ? "/" : res;
}`,
          java: `public String simplifyPath(String path) {
    Deque<String> st = new ArrayDeque<>();
    int n = path.length(), i = 0;
    while (i < n) {
        while (i < n && path.charAt(i) == '/') i++;
        int start = i;
        while (i < n && path.charAt(i) != '/') i++;
        if (start < i) {
            String seg = path.substring(start, i);
            if (seg.equals("..")) {
                if (!st.isEmpty()) st.removeLast();
            } else if (!seg.equals(".")) {
                st.addLast(seg);
            }
        }
    }
    return "/" + String.join("/", st);
}`,
          python: `def simplifyPath(path: str) -> str:
    st = []
    n, i = len(path), 0
    while i < n:
        while i < n and path[i] == '/':
            i += 1
        start = i
        while i < n and path[i] != '/':
            i += 1
        if start < i:
            seg = path[start:i]
            if seg == "..":
                if st:
                    st.pop()
            elif seg != ".":
                st.append(seg)
    return "/" + "/".join(st)`,
          javascript: `function simplifyPath(path) {
  const st = [];
  const n = path.length;
  let i = 0;
  while (i < n) {
    while (i < n && path[i] === '/') i++;
    const start = i;
    while (i < n && path[i] !== '/') i++;
    if (start < i) {
      const seg = path.slice(start, i);
      if (seg === '..') st.pop();
      else if (seg !== '.') st.push(seg);
    }
  }
  return '/' + st.join('/');
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Each directory push and `..` pop mirrors Unix directory traversal from root `/`.',
          te: 'ప్రతి directory push మరియు `..` pop Unix ఫైల్ సిస్టమ్ నియమాలను ఖచ్చితంగా అనుసరిస్తాయి.',
        },
      },
    },
    codeExplanation: [
      { line: 'if (seg == "..") { if (!st.empty()) st.pop_back(); }', explanation: { en: 'Move up one directory unless already at root `/`.', te: 'Root `/` వద్ద లేకపోతే ఒక directory పైకి వెళ్తుంది.' } },
    ],
    dryRun: {
      input: '"/a/./b/../../c/"',
      headers: ['segment', 'action', 'stack'],
      rows: [
        ['"a"', 'push', '["a"]'],
        ['"."', 'skip', '["a"]'],
        ['"b"', 'push', '["a","b"]'],
        ['".."', 'pop', '["a"]'],
        ['".."', 'pop', '[]'],
        ['"c"', 'push', '["c"]'],
      ],
      summary: { en: 'Returns "/c".', te: '"/c" return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each character of `path` is scanned once.', te: 'ప్రతి అక్షరం ఒకేసారి scan అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Stack holds at most O(n) characters across valid segments.', te: 'Stack లో గరిష్టంగా O(n) అక్షరాలు ఉంటాయి.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'Three dots `"/..."` -> valid directory name `...`, NOT parent!', te: '`"/..."` అనేది ఒక directory పేరు, `..` కాదు.' },
        { en: 'Root `"/../"` -> `"/"`.', te: 'Root నుండి `..` చేసినా `"/"` వస్తుంది.' },
      ],
      commonMistakes: [
        { en: 'Treating any segment containing `".."` (like `"...""` or `"..hidden"`) as parent.', te: '`...` వంటి పేర్లను కూడా `..` లాగా తప్పుగా భావించడం.' },
      ],
      observations: [
        { en: 'Using a deque (`addLast`/`removeLast`) in Java lets you build the final path without reversing.', te: 'Java లో `ArrayDeque` ను `addLast`/`removeLast` తో వాడితే reverse చేయాల్సిన అవసరం లేదు.' },
      ],
      relatedPatterns: ['Remove All Adjacent Duplicates In String', 'Decode String'],
      followUps: [
        { en: 'Given current working directory `cwd` and a relative `cd` command, resolve the new path.', te: 'Current working directory `cwd` మరియు relative `cd` ఇస్తే కొత్త path కనుగొనండి.' },
      ],
    },
    relatedProblemIds: ['sq-p1-2', 'sq-p4-2'],
  },

  {
    id: 'sq-p4-2',
    order: 16,
    title: 'Decode String',
    topicId: 'stack-queues',
    subtopic: 'Phase 4: Advanced Applications',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/decode-string/',
    tags: ['Stack', 'Strings', 'Recursion'],
    prerequisites: ['stack-queues', 'recursion'],
    statement: {
      summary: {
        en: 'Given an encoded string `s` where patterns `k[encoded_string]` mean `encoded_string` is repeated `k` times (with arbitrary nesting), return the decoded string.',
        te: '`k[encoded_string]` రూపంలో ఉన్న string `s` లోని లోపలి string ను `k` సార్లు పునరావృతం చేసి decoded string ను return చేయండి.',
      },
      given: { en: 'Encoded string `s`.', te: 'Encoded string `s`.' },
      find: { en: 'Fully decoded string.', te: 'Decoded string.' },
      inputFormat: 's = "3[a2[c]]"',
      outputFormat: '"accaccacc"',
      constraints: ['1 <= s.length <= 30', '1 <= k <= 300', 'Output length <= 10^5'],
      examples: [
        {
          input: 's = "3[a]2[bc]"',
          output: '"aaabcbc"',
          explanation: { en: '"a"*3 + "bc"*2 = "aaabcbc".', te: '"a" 3 సార్లు + "bc" 2 సార్లు.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Use recursion: parse characters until `]`, and whenever a digit `k` followed by `[` is seen, recursively decode the inner substring and append it `k` times.',
          te: 'Recursion వాడి `k[` కనిపించినప్పుడు లోపలి భాగాన్ని మళ్లీ decode చేసి `k` సార్లు కలపండి.',
        },
        logic: {
          en: 'Pass an index `i` by reference across recursive calls.',
          te: 'Index `i` ను reference ద్వారా పంపుతాము.',
        },
        algorithm: ['While i < n && s[i] != "]": if digit build k, skip "[", recurse, repeat k times, skip "]"; else append s[i]'],
        cppCode: `string decodeRec(const string& s, int& i) {
    string res;
    while (i < (int)s.size() && s[i] != ']') {
        if (isdigit(s[i])) {
            int k = 0;
            while (i < (int)s.size() && isdigit(s[i])) k = k * 10 + (s[i++] - '0');
            i++; // skip '['
            string inner = decodeRec(s, i);
            i++; // skip ']'
            while (k-- > 0) res += inner;
        } else {
            res += s[i++];
        }
    }
    return res;
}
string decodeStringRecursive(string s) {
    int i = 0;
    return decodeRec(s, i);
}`,
        codeByLang: {
          cpp: `string decodeRec(const string& s, int& i) {
    string res;
    while (i < (int)s.size() && s[i] != ']') {
        if (isdigit(s[i])) {
            int k = 0;
            while (i < (int)s.size() && isdigit(s[i])) k = k * 10 + (s[i++] - '0');
            i++;
            string inner = decodeRec(s, i);
            i++;
            while (k-- > 0) res += inner;
        } else {
            res += s[i++];
        }
    }
    return res;
}
string decodeStringRecursive(string s) {
    int i = 0;
    return decodeRec(s, i);
}`,
          java: `private int idx = 0;
public String decodeStringRecursive(String s) {
    StringBuilder sb = new StringBuilder();
    while (idx < s.length() && s.charAt(idx) != ']') {
        if (Character.isDigit(s.charAt(idx))) {
            int k = 0;
            while (idx < s.length() && Character.isDigit(s.charAt(idx)))
                k = k * 10 + (s.charAt(idx++) - '0');
            idx++;
            String inner = decodeStringRecursive(s);
            idx++;
            while (k-- > 0) sb.append(inner);
        } else {
            sb.append(s.charAt(idx++));
        }
    }
    return sb.toString();
}`,
          python: `def decodeStringRecursive(s: str) -> str:
    i = 0
    def dfs() -> str:
        nonlocal i
        res = []
        while i < len(s) and s[i] != ']':
            if s[i].isdigit():
                k = 0
                while i < len(s) and s[i].isdigit():
                    k = k * 10 + int(s[i])
                    i += 1
                i += 1  # '['
                inner = dfs()
                i += 1  # ']'
                res.append(inner * k)
            else:
                res.append(s[i])
                i += 1
        return "".join(res)
    return dfs()`,
          javascript: `function decodeStringRecursive(s) {
  let i = 0;
  function dfs() {
    let res = '';
    while (i < s.length && s[i] !== ']') {
      if (s[i] >= '0' && s[i] <= '9') {
        let k = 0;
        while (i < s.length && s[i] >= '0' && s[i] <= '9') {
          k = k * 10 + Number(s[i++]);
        }
        i++; // '['
        const inner = dfs();
        i++; // ']'
        res += inner.repeat(k);
      } else {
        res += s[i++];
      }
    }
    return res;
  }
  return dfs();
}`,
        },
        timeComplexity: 'O(outputLength)',
        spaceComplexity: 'O(outputLength + nestingDepth)',
      },
      betterNote: {
        en: 'Converting the recursive call stack into two explicit stacks (`countStack` and `strStack`) avoids recursion depth limits.',
        te: 'Recursion బదులు రెండు stacks (`countStack`, `strStack`) వాడితే stack overflow ప్రమాదం ఉండదు.',
      },
      optimal: {
        intuition: {
          en: 'Keep `curStr` and `curNum`. On `[`, push both onto stacks and reset them. On `]`, pop `prevStr` and `k`, and set `curStr = prevStr + repeat(curStr, k)`.',
          te: '`curStr`, `curNum` ఉంచండి. `[` వద్ద రెండింటినీ stack లో push చేసి reset చేయండి. `]` వద్ద pop చేసి `prevStr + repeat(curStr, k)` చేయండి.',
        },
        logic: {
          en: 'Iterative stack simulation processes every character once.',
          te: 'Iterative stack విధానంతో ప్రతి అక్షరం ఒకసారి ప్రాసెస్ అవుతుంది.',
        },
        algorithm: [
          'Initialize curNum = 0, curStr = "", countStack, strStack',
          'Digit -> curNum = curNum * 10 + d',
          '"[" -> push curNum & curStr, reset both',
          '"]" -> pop prevStr and k, curStr = prevStr + k * curStr',
          'Letter -> curStr += ch',
        ],
        cppCode: `string decodeString(string s) {
    vector<int> countSt;
    vector<string> strSt;
    string cur;
    int num = 0;
    for (char c : s) {
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '[') {
            countSt.push_back(num);
            strSt.push_back(cur);
            num = 0;
            cur.clear();
        } else if (c == ']') {
            int k = countSt.back(); countSt.pop_back();
            string prev = strSt.back(); strSt.pop_back();
            while (k-- > 0) prev += cur;
            cur = move(prev);
        } else {
            cur.push_back(c);
        }
    }
    return cur;
}`,
        codeByLang: {
          cpp: `string decodeString(string s) {
    vector<int> countSt;
    vector<string> strSt;
    string cur;
    int num = 0;
    for (char c : s) {
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '[') {
            countSt.push_back(num);
            strSt.push_back(cur);
            num = 0;
            cur.clear();
        } else if (c == ']') {
            int k = countSt.back(); countSt.pop_back();
            string prev = strSt.back(); strSt.pop_back();
            while (k-- > 0) prev += cur;
            cur = move(prev);
        } else {
            cur.push_back(c);
        }
    }
    return cur;
}`,
          java: `public String decodeString(String s) {
    Deque<Integer> countSt = new ArrayDeque<>();
    Deque<StringBuilder> strSt = new ArrayDeque<>();
    StringBuilder cur = new StringBuilder();
    int num = 0;
    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '[') {
            countSt.push(num);
            strSt.push(cur);
            num = 0;
            cur = new StringBuilder();
        } else if (c == ']') {
            int k = countSt.pop();
            StringBuilder prev = strSt.pop();
            while (k-- > 0) prev.append(cur);
            cur = prev;
        } else {
            cur.append(c);
        }
    }
    return cur.toString();
}`,
          python: `def decodeString(s: str) -> str:
    count_st, str_st = [], []
    cur, num = [], 0
    for c in s:
        if c.isdigit():
            num = num * 10 + int(c)
        elif c == '[':
            count_st.append(num)
            str_st.append("".join(cur))
            num = 0
            cur = []
        elif c == ']':
            k = count_st.pop()
            prev = str_st.pop()
            cur = [prev + "".join(cur) * k]
        else:
            cur.append(c)
    return "".join(cur)`,
          javascript: `function decodeString(s) {
  const countSt = [];
  const strSt = [];
  let cur = '';
  let num = 0;
  for (const c of s) {
    if (c >= '0' && c <= '9') {
      num = num * 10 + Number(c);
    } else if (c === '[') {
      countSt.push(num);
      strSt.push(cur);
      num = 0;
      cur = '';
    } else if (c === ']') {
      const k = countSt.pop();
      const prev = strSt.pop();
      cur = prev + cur.repeat(k);
    } else {
      cur += c;
    }
  }
  return cur;
}`,
        },
        timeComplexity: 'O(outputLength)',
        spaceComplexity: 'O(outputLength)',
        correctnessProof: {
          en: 'Each `[` saves the outer prefix and repeat count, and matching `]` restores them in LIFO order.',
          te: 'ప్రతి `[` బయటి string మరియు count ను సేవ్ చేసి, దానికి జత అయిన `]` వద్ద తిరిగి కలుపుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'num = num * 10 + (c - \'0\');', explanation: { en: 'Handles multi-digit repeat counts like `100[a]`.', te: '`100[a]` వంటి multi-digit సంఖ్యలను చదువుతుంది.' } },
    ],
    dryRun: {
      input: '"3[a2[c]]"',
      headers: ['char', 'num', 'cur', 'countSt', 'strSt'],
      rows: [
        ['3', '3', '""', '[]', '[]'],
        ['[', '0', '""', '[3]', '[""]'],
        ['a', '0', '"a"', '[3]', '[""]'],
        ['2', '2', '"a"', '[3]', '[""]'],
        ['[', '0', '""', '[3,2]', '["","a"]'],
        ['c', '0', '"c"', '[3,2]', '["","a"]'],
        [']', '0', '"acc"', '[3]', '[""]'],
        [']', '0', '"accaccacc"', '[]', '[]'],
      ],
      summary: { en: 'Returns "accaccacc".', te: '"accaccacc" return అవుతుంది.' },
    },
    complexity: {
      time: 'O(outputLength)',
      timeReason: { en: 'Time is proportional to constructing the decoded string.', te: 'తయారయ్యే decoded string పొడవుకు అనులోమానుపాతంలో సమయం పడుతుంది.' },
      space: 'O(outputLength)',
      spaceReason: { en: 'Stacks store intermediate decoded substrings up to output size.', te: 'మధ్యంతర strings కోసం O(outputLength) స్థలం.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'Multi-digit numbers like `12[a]` or `100[leetcode]`.', te: '`12[a]` వంటి multi-digit సంఖ్యలు.' },
      ],
      commonMistakes: [
        { en: 'Reading only a single digit `c - "0"` instead of accumulating `num = num * 10 + d`.', te: 'ఒకే అంకె మాత్రమే చదివి multi-digit సంఖ్యలను విస్మరించడం.' },
      ],
      observations: [
        { en: 'Same two-stack pattern appears in Basic Calculator and nested expression parsers.', te: 'ఇదే two-stack pattern Basic Calculator లో కూడా కనిపిస్తుంది.' },
      ],
      relatedPatterns: ['Basic Calculator', 'Simplify Path', 'Valid Parentheses'],
      followUps: [
        { en: 'What if the decoded string is too large to materialize and you only need the `k`-th character?', te: 'మొత్తం string నిర్మించకుండా `k`-వ అక్షరం మాత్రమే కావాలంటే reverse pass తో కనుగొనవచ్చు.' },
      ],
    },
    relatedProblemIds: ['sq-p4-4', 'sq-p4-1', 'a2z-9-1'],
  },

  {
    id: 'sq-p4-3',
    order: 17,
    title: 'Maximal Rectangle',
    topicId: 'stack-queues',
    subtopic: 'Phase 4: Advanced Applications',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/maximal-rectangle/',
    tags: ['Stack', 'Monotonic Stack', 'Matrix', 'Dynamic Programming'],
    prerequisites: ['stack-queues', 'arrays'],
    statement: {
      summary: {
        en: 'Given a `rows x cols` binary matrix filled with `"0"`s and `"1"`s, find the largest rectangle containing only `"1"`s and return its area.',
        te: '`"0"` మరియు `"1"` లతో ఉన్న `rows x cols` binary matrix లో కేవలం `"1"` లు మాత్రమే ఉన్న అతి పెద్ద rectangle యొక్క వైశాల్యం (area) కనుగొనండి.',
      },
      given: { en: '2D character matrix `matrix` of `"0"` and `"1"`.', te: '`"0"`, `"1"` లతో కూడిన 2D matrix.' },
      find: { en: 'Maximum area of a rectangle of all `"1"`s.', te: 'అన్ని `"1"` లు ఉన్న అతి పెద్ద rectangle area.' },
      inputFormat: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
      outputFormat: '6',
      constraints: ['1 <= rows, cols <= 200', 'matrix[i][j] is "0" or "1"'],
      examples: [
        {
          input: '4x5 binary matrix above',
          output: '6',
          explanation: { en: 'Rows 1..2, Cols 2..4 form a 2x3 rectangle of 1s with area 6.', te: 'Rows 1..2 మరియు Cols 2..4 వద్ద 2x3 = 6 area వస్తుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Compute consecutive `1`s to the left (`width[r][c]`) for each cell. Treating `(r, c)` as the bottom-right corner, walk upward `k = r .. 0`, tracking minimum width `w` and updating `maxArea = max(maxArea, w * (r - k + 1))`.',
          te: 'ప్రతి cell కు ఎడమవైపు ఎన్ని వరుస `1` లు ఉన్నాయో (`width[r][c]`) లెక్కించి, ప్రతి cell నుండి పైకి వెళ్తూ కనీస వెడల్పుతో rectangle area కనుగొనండి.',
        },
        logic: {
          en: 'O(R * C * R) DP-based height expansion.',
          te: 'ప్రతి cell వద్ద పైకి rows చూస్తూ area లెక్కించడం.',
        },
        algorithm: ['Precompute horizontal consecutive 1s width[r][c]', 'For each (r, c): walk k from r down to 0, minW = min(minW, width[k][c]), update maxArea'],
        cppCode: `int maximalRectangleBrute(vector<vector<char>>& matrix) {
    int R = matrix.size(), C = matrix[0].size(), ans = 0;
    vector<vector<int>> w(R, vector<int>(C, 0));
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (matrix[r][c] == '1') {
                w[r][c] = (c == 0 ? 1 : w[r][c - 1] + 1);
                int minW = w[r][c];
                for (int k = r; k >= 0 && w[k][c] > 0; k--) {
                    minW = min(minW, w[k][c]);
                    ans = max(ans, minW * (r - k + 1));
                }
            }
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `int maximalRectangleBrute(vector<vector<char>>& matrix) {
    int R = matrix.size(), C = matrix[0].size(), ans = 0;
    vector<vector<int>> w(R, vector<int>(C, 0));
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (matrix[r][c] == '1') {
                w[r][c] = (c == 0 ? 1 : w[r][c - 1] + 1);
                int minW = w[r][c];
                for (int k = r; k >= 0 && w[k][c] > 0; k--) {
                    minW = min(minW, w[k][c]);
                    ans = max(ans, minW * (r - k + 1));
                }
            }
        }
    }
    return ans;
}`,
          java: `public int maximalRectangleBrute(char[][] matrix) {
    int R = matrix.length, C = matrix[0].length, ans = 0;
    int[][] w = new int[R][C];
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (matrix[r][c] == '1') {
                w[r][c] = (c == 0 ? 1 : w[r][c - 1] + 1);
                int minW = w[r][c];
                for (int k = r; k >= 0 && w[k][c] > 0; k--) {
                    minW = Math.min(minW, w[k][c]);
                    ans = Math.max(ans, minW * (r - k + 1));
                }
            }
        }
    }
    return ans;
}`,
          python: `def maximalRectangleBrute(matrix: list[list[str]]) -> int:
    R, C = len(matrix), len(matrix[0])
    w = [[0] * C for _ in range(R)]
    ans = 0
    for r in range(R):
        for c in range(C):
            if matrix[r][c] == '1':
                w[r][c] = 1 if c == 0 else w[r][c - 1] + 1
                min_w = w[r][c]
                for k in range(r, -1, -1):
                    if w[k][c] == 0:
                        break
                    min_w = min(min_w, w[k][c])
                    ans = max(ans, min_w * (r - k + 1))
    return ans`,
          javascript: `function maximalRectangleBrute(matrix) {
  const R = matrix.length, C = matrix[0].length;
  const w = Array.from({ length: R }, () => new Array(C).fill(0));
  let ans = 0;
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (matrix[r][c] === '1') {
        w[r][c] = c === 0 ? 1 : w[r][c - 1] + 1;
        let minW = w[r][c];
        for (let k = r; k >= 0 && w[k][c] > 0; k--) {
          minW = Math.min(minW, w[k][c]);
          ans = Math.max(ans, minW * (r - k + 1));
        }
      }
    }
  }
  return ans;
}`,
        },
        timeComplexity: 'O(R^2 * C)',
        spaceComplexity: 'O(R * C)',
      },
      betterNote: {
        en: 'Instead of scanning upward for every cell, treat each row as the base of a histogram of column heights and run Largest Rectangle in Histogram in O(C) per row.',
        te: 'ప్రతి row ను ఒక histogram base లా తీసుకుని Largest Rectangle in Histogram ను O(C) లో నడిపితే O(R * C) లో పూర్తవుతుంది.',
      },
      optimal: {
        intuition: {
          en: 'Maintain a `heights[c]` array across rows: if `matrix[r][c] == "1"`, increment `heights[c]`, else reset `heights[c] = 0`. For each row, compute the Largest Rectangle in Histogram using a monotonic increasing stack.',
          te: 'ప్రతి row కు `heights[c]` ని update చేస్తూ (`"1"` అయితే +1, `"0"` అయితే 0), ప్రతి row పై monotonic stack తో Largest Rectangle in Histogram కనుగొనండి.',
        },
        logic: {
          en: 'Reduces 2D maximal rectangle into `R` instances of 1D Largest Rectangle in Histogram.',
          te: '2D సమస్యను `R` 1D Histogram సమస్యలుగా మారుస్తుంది.',
        },
        algorithm: [
          'Initialize heights(C, 0)',
          'For each row r: update heights[c] = (matrix[r][c] == "1") ? heights[c] + 1 : 0',
          'Run monotonic increasing stack with sentinel 0 at index C to get max histogram area',
          'Return overall max',
        ],
        cppCode: `int maximalRectangle(vector<vector<char>>& matrix) {
    int R = matrix.size(), C = matrix[0].size(), ans = 0;
    vector<int> heights(C, 0);
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            heights[c] = (matrix[r][c] == '1') ? heights[c] + 1 : 0;
        }
        vector<int> st;
        for (int i = 0; i <= C; i++) {
            int h = (i == C) ? 0 : heights[i];
            while (!st.empty() && h < heights[st.back()]) {
                int height = heights[st.back()];
                st.pop_back();
                int width = st.empty() ? i : i - st.back() - 1;
                ans = max(ans, height * width);
            }
            st.push_back(i);
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `int maximalRectangle(vector<vector<char>>& matrix) {
    int R = matrix.size(), C = matrix[0].size(), ans = 0;
    vector<int> heights(C, 0);
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            heights[c] = (matrix[r][c] == '1') ? heights[c] + 1 : 0;
        }
        vector<int> st;
        for (int i = 0; i <= C; i++) {
            int h = (i == C) ? 0 : heights[i];
            while (!st.empty() && h < heights[st.back()]) {
                int height = heights[st.back()];
                st.pop_back();
                int width = st.empty() ? i : i - st.back() - 1;
                ans = max(ans, height * width);
            }
            st.push_back(i);
        }
    }
    return ans;
}`,
          java: `public int maximalRectangle(char[][] matrix) {
    int R = matrix.length, C = matrix[0].length, ans = 0;
    int[] heights = new int[C];
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            heights[c] = matrix[r][c] == '1' ? heights[c] + 1 : 0;
        }
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i <= C; i++) {
            int h = (i == C) ? 0 : heights[i];
            while (!st.isEmpty() && h < heights[st.peek()]) {
                int height = heights[st.pop()];
                int width = st.isEmpty() ? i : i - st.peek() - 1;
                ans = Math.max(ans, height * width);
            }
            st.push(i);
        }
    }
    return ans;
}`,
          python: `def maximalRectangle(matrix: list[list[str]]) -> int:
    C = len(matrix[0])
    heights = [0] * C
    ans = 0
    for row in matrix:
        for c in range(C):
            heights[c] = heights[c] + 1 if row[c] == '1' else 0
        st = []
        for i in range(C + 1):
            h = 0 if i == C else heights[i]
            while st and h < heights[st[-1]]:
                height = heights[st.pop()]
                width = i if not st else i - st[-1] - 1
                ans = max(ans, height * width)
            st.append(i)
    return ans`,
          javascript: `function maximalRectangle(matrix) {
  const C = matrix[0].length;
  const heights = new Array(C).fill(0);
  let ans = 0;
  for (const row of matrix) {
    for (let c = 0; c < C; c++) {
      heights[c] = row[c] === '1' ? heights[c] + 1 : 0;
    }
    const st = [];
    for (let i = 0; i <= C; i++) {
      const h = i === C ? 0 : heights[i];
      while (st.length && h < heights[st[st.length - 1]]) {
        const height = heights[st.pop()];
        const width = st.length === 0 ? i : i - st[st.length - 1] - 1;
        ans = Math.max(ans, height * width);
      }
      st.push(i);
    }
  }
  return ans;
}`,
        },
        timeComplexity: 'O(R * C)',
        spaceComplexity: 'O(C)',
        correctnessProof: {
          en: 'Every maximal rectangle of 1s has some bottom row `r`. At row `r`, its vertical extent is captured in `heights`, so the histogram pass finds it.',
          te: 'ప్రతి 1s rectangle కు ఒక bottom row `r` ఉంటుంది. ఆ row వద్ద `heights` array దాని ఎత్తును సరిగ్గా చూపిస్తుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'int width = st.empty() ? i : i - st.back() - 1;', explanation: { en: 'Right boundary is `i`, left boundary is the new stack top `st.back()`, so width is `i - st.back() - 1`.', te: 'కుడి సరిహద్దు `i`, ఎడమ సరిహద్దు `st.back()` కనుక వెడల్పు `i - st.back() - 1`.' } },
    ],
    dryRun: {
      input: 'row 0: [1,0,1,0,0], row 1: [1,0,1,1,1], row 2: [1,1,1,1,1]',
      headers: ['row', 'heights', 'max histogram area', 'best ans'],
      rows: [
        ['0', '[1,0,1,0,0]', '1', '1'],
        ['1', '[2,0,2,1,1]', '3 (cols 2..4, h=1)', '3'],
        ['2', '[3,1,3,2,2]', '6 (cols 2..4, h=2)', '6'],
        ['3', '[4,0,0,3,0]', '4 (col 0, h=4)', '6'],
      ],
      summary: { en: 'Returns 6.', te: '6 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(R * C)',
      timeReason: { en: 'Each row updates `C` heights and runs an O(C) monotonic stack pass.', te: 'ప్రతి row లో `C` heights update మరియు O(C) histogram pass.' },
      space: 'O(C)',
      spaceReason: { en: 'Only `heights` and `st` of size at most `C` are stored.', te: '`heights` మరియు stack కు O(C) స్థలం మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'All `"0"`s matrix -> returns `0`.', te: 'అన్నీ `"0"` లు ఉంటే `0` వస్తుంది.' },
        { en: 'Matrix entries are chars `"1"`/`"0"`, not ints `1`/`0`.', te: 'Matrix లోని విలువలు integers కాదు, characters `"1"`/`"0"`.' },
      ],
      commonMistakes: [
        { en: 'Forgetting the sentinel `h = 0` at `i == C`, leaving bars unprocessed on the stack.', te: '`i == C` వద్ద sentinel `0` లేకపోతే stack లోని చివరి bars లెక్కించబడవు.' },
      ],
      observations: [
        { en: 'Directly builds on Largest Rectangle in Histogram (`a2z-9-4`).', te: 'ఇది Largest Rectangle in Histogram (`a2z-9-4`) పై ఆధారపడిన సమస్య.' },
      ],
      relatedPatterns: ['Largest Rectangle in Histogram', 'Daily Temperatures'],
      followUps: [
        { en: 'What if we want the largest SQUARE of 1s? Simple 2D DP `dp[r][c] = 1 + min(up, left, diag)` in O(R*C).', te: 'అతి పెద్ద square కావాలంటే 2D DP ద్వారా సులభంగా చేయవచ్చు.' },
      ],
    },
    relatedProblemIds: ['a2z-9-4', 'sq-p3-1'],
  },

  {
    id: 'sq-p4-4',
    order: 18,
    title: 'Basic Calculator',
    topicId: 'stack-queues',
    subtopic: 'Phase 4: Advanced Applications',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/basic-calculator/',
    tags: ['Stack', 'Math', 'Strings'],
    prerequisites: ['stack-queues', 'strings'],
    statement: {
      summary: {
        en: 'Given a string `s` representing a valid mathematical expression containing digits, `+`, `-` (including unary minus), `(`, `)`, and spaces, evaluate it and return the integer result without using `eval`.',
        te: 'అంకెలు, `+`, `-`, `(`, `)`, మరియు ఖాళీలు ఉన్న గణిత expression `s` ను `eval` వాడకుండా evaluate చేసి ఫలితాన్ని return చేయండి.',
      },
      given: { en: 'Valid expression string `s`.', te: 'Expression string `s`.' },
      find: { en: 'Evaluated integer value.', te: 'గణిత ఫలితం.' },
      inputFormat: 's = "(1+(4+5+2)-3)+(6+8)"',
      outputFormat: '23',
      constraints: ['1 <= s.length <= 3 * 10^5', 'Result fits in 32-bit signed integer'],
      examples: [
        {
          input: 's = " 2-1 + 2 "',
          output: '3',
          explanation: { en: '2 - 1 + 2 = 3.', te: '2 - 1 + 2 = 3.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Recursively evaluate sub-expressions inside parentheses `(...)` by passing an index by reference.',
          te: 'Parentheses `(...)` లోపలి భాగాలను recursion ద్వారా evaluate చేయండి.',
        },
        logic: {
          en: 'Track `res`, `num`, and `sign` within each parenthesis scope.',
          te: 'ప్రతి scope లో `res`, `num`, `sign` ఉంచుతాము.',
        },
        algorithm: ['On "(": recurse to evaluate inner, apply sign', 'On ")": flush num and return res'],
        cppCode: `int calcRec(const string& s, int& i) {
    long long res = 0, num = 0, sign = 1;
    while (i < (int)s.size()) {
        char c = s[i++];
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '+' || c == '-') {
            res += sign * num;
            num = 0;
            sign = (c == '+') ? 1 : -1;
        } else if (c == '(') {
            num = calcRec(s, i);
        } else if (c == ')') {
            return (int)(res + sign * num);
        }
    }
    return (int)(res + sign * num);
}
int calculateRecursive(string s) {
    int i = 0;
    return calcRec(s, i);
}`,
        codeByLang: {
          cpp: `int calcRec(const string& s, int& i) {
    long long res = 0, num = 0, sign = 1;
    while (i < (int)s.size()) {
        char c = s[i++];
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '+' || c == '-') {
            res += sign * num;
            num = 0;
            sign = (c == '+') ? 1 : -1;
        } else if (c == '(') {
            num = calcRec(s, i);
        } else if (c == ')') {
            return (int)(res + sign * num);
        }
    }
    return (int)(res + sign * num);
}
int calculateRecursive(string s) {
    int i = 0;
    return calcRec(s, i);
}`,
          java: `private int idx = 0;
public int calculateRecursive(String s) {
    long res = 0, num = 0, sign = 1;
    while (idx < s.length()) {
        char c = s.charAt(idx++);
        if (Character.isDigit(c)) num = num * 10 + (c - '0');
        else if (c == '+' || c == '-') { res += sign * num; num = 0; sign = c == '+' ? 1 : -1; }
        else if (c == '(') num = calculateRecursive(s);
        else if (c == ')') return (int) (res + sign * num);
    }
    return (int) (res + sign * num);
}`,
          python: `def calculateRecursive(s: str) -> int:
    i = 0
    def dfs() -> int:
        nonlocal i
        res, num, sign = 0, 0, 1
        while i < len(s):
            c = s[i]
            i += 1
            if c.isdigit():
                num = num * 10 + int(c)
            elif c in '+-':
                res += sign * num
                num = 0
                sign = 1 if c == '+' else -1
            elif c == '(':
                num = dfs()
            elif c == ')':
                return res + sign * num
        return res + sign * num
    return dfs()`,
          javascript: `function calculateRecursive(s) {
  let i = 0;
  function dfs() {
    let res = 0, num = 0, sign = 1;
    while (i < s.length) {
      const c = s[i++];
      if (c >= '0' && c <= '9') num = num * 10 + Number(c);
      else if (c === '+' || c === '-') { res += sign * num; num = 0; sign = c === '+' ? 1 : -1; }
      else if (c === '(') num = dfs();
      else if (c === ')') return res + sign * num;
    }
    return res + sign * num;
  }
  return dfs();
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(nestingDepth)',
      },
      betterNote: {
        en: 'Converting the recursion into an explicit stack avoids call-stack overflow on deeply nested parentheses.',
        te: 'Recursion కు బదులు explicit stack వాడితే లోతైన parentheses లో కూడా stack overflow రాదు.',
      },
      optimal: {
        intuition: {
          en: 'Maintain `res`, `num`, and `sign` (+1 or -1). On `(`, push `res` and `sign` onto the stack and reset them for the inner scope. On `)`, finish the inner expression, multiply by the popped `sign`, and add to the popped `prevRes`.',
          te: '`res`, `num`, `sign` (+1 లేదా -1) ఉంచండి. `(` వద్ద `res` మరియు `sign` ను stack లో push చేసి reset చేయండి. `)` వద్ద లోపలి విలువను pop చేసిన `sign` తో గుణించి `prevRes` కు కలపండి.',
        },
        logic: {
          en: 'Single linear pass using one stack.',
          te: 'ఒకే stack తో single-pass గణన.',
        },
        algorithm: [
          'Initialize res = 0, num = 0, sign = 1, st = []',
          'Digit -> num = num * 10 + d',
          '"+" / "-" -> res += sign * num; num = 0; sign = (+/-1)',
          '"(" -> push res, push sign; reset res = 0, sign = 1',
          '")" -> res += sign * num; num = 0; res *= pop(sign); res += pop(prevRes)',
          'Return res + sign * num',
        ],
        cppCode: `int calculate(string s) {
    vector<long long> st;
    long long res = 0, num = 0, sign = 1;
    for (char c : s) {
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '+' || c == '-') {
            res += sign * num;
            num = 0;
            sign = (c == '+') ? 1 : -1;
        } else if (c == '(') {
            st.push_back(res);
            st.push_back(sign);
            res = 0;
            sign = 1;
        } else if (c == ')') {
            res += sign * num;
            num = 0;
            long long prevSign = st.back(); st.pop_back();
            long long prevRes = st.back(); st.pop_back();
            res = prevRes + prevSign * res;
        }
    }
    return (int)(res + sign * num);
}`,
        codeByLang: {
          cpp: `int calculate(string s) {
    vector<long long> st;
    long long res = 0, num = 0, sign = 1;
    for (char c : s) {
        if (isdigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '+' || c == '-') {
            res += sign * num;
            num = 0;
            sign = (c == '+') ? 1 : -1;
        } else if (c == '(') {
            st.push_back(res);
            st.push_back(sign);
            res = 0;
            sign = 1;
        } else if (c == ')') {
            res += sign * num;
            num = 0;
            long long prevSign = st.back(); st.pop_back();
            long long prevRes = st.back(); st.pop_back();
            res = prevRes + prevSign * res;
        }
    }
    return (int)(res + sign * num);
}`,
          java: `public int calculate(String s) {
    Deque<Integer> st = new ArrayDeque<>();
    int res = 0, num = 0, sign = 1;
    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) {
            num = num * 10 + (c - '0');
        } else if (c == '+' || c == '-') {
            res += sign * num;
            num = 0;
            sign = (c == '+') ? 1 : -1;
        } else if (c == '(') {
            st.push(res);
            st.push(sign);
            res = 0;
            sign = 1;
        } else if (c == ')') {
            res += sign * num;
            num = 0;
            res = res * st.pop() + st.pop();
        }
    }
    return res + sign * num;
}`,
          python: `def calculate(s: str) -> int:
    st = []
    res, num, sign = 0, 0, 1
    for c in s:
        if c.isdigit():
            num = num * 10 + int(c)
        elif c in '+-':
            res += sign * num
            num = 0
            sign = 1 if c == '+' else -1
        elif c == '(':
            st.append(res)
            st.append(sign)
            res, sign = 0, 1
        elif c == ')':
            res += sign * num
            num = 0
            res = res * st.pop() + st.pop()
    return res + sign * num`,
          javascript: `function calculate(s) {
  const st = [];
  let res = 0, num = 0, sign = 1;
  for (const c of s) {
    if (c >= '0' && c <= '9') {
      num = num * 10 + Number(c);
    } else if (c === '+' || c === '-') {
      res += sign * num;
      num = 0;
      sign = c === '+' ? 1 : -1;
    } else if (c === '(') {
      st.push(res);
      st.push(sign);
      res = 0;
      sign = 1;
    } else if (c === ')') {
      res += sign * num;
      num = 0;
      const prevSign = st.pop();
      const prevRes = st.pop();
      res = prevRes + prevSign * res;
    }
  }
  return res + sign * num;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: 'Unary minus like `"- (3 + 2)"` naturally works because `res` starts at `0`, `sign` flips to `-1`, and `(3+2)` is multiplied by `-1`.',
          te: 'Unary minus `"- (3 + 2)"` వచ్చినా `res = 0`, `sign = -1` వల్ల సరిగ్గా పనిచేస్తుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'st.push_back(res); st.push_back(sign);', explanation: { en: 'Save outer accumulated value and sign before entering `(...)`.', te: '`(...)` లోపలికి వెళ్లే ముందు బయటి `res` మరియు `sign` ను సేవ్ చేస్తుంది.' } },
    ],
    dryRun: {
      input: '"(1-(4+5))"',
      headers: ['char', 'num', 'sign', 'res', 'stack'],
      rows: [
        ['(', '0', '1', '0', '[0, 1]'],
        ['1', '1', '1', '0', '[0, 1]'],
        ['-', '0', '-1', '1', '[0, 1]'],
        ['(', '0', '1', '0', '[0, 1, 1, -1]'],
        ['4+5', '5', '1', '4', '[0, 1, 1, -1]'],
        [')', '0', '1', '1 + (-1)*9 = -8', '[0, 1]'],
        [')', '0', '1', '0 + 1*(-8) = -8', '[]'],
      ],
      summary: { en: 'Returns -8.', te: '-8 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each character is processed once.', te: 'ప్రతి అక్షరం ఒకేసారి ప్రాసెస్ అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Stack holds at most 2 integers per nesting level.', te: 'ప్రతి nesting level కు గరిష్టంగా 2 సంఖ్యలు stack లో ఉంటాయి.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'Unary minus `"-2 + 1"` or `"-(2+3)"`.', te: 'Unary minus `"-2 + 1"` లేదా `"-(2+3)"`.' },
        { en: 'Overflow when parsing `2147483647` -> use `long long` in C++.', te: 'C++ లో `2147483647` వద్ద overflow కాకుండా `long long` వాడండి.' },
      ],
      commonMistakes: [
        { en: 'Forgetting `res += sign * num` at the very end when the string ends with a digit.', te: 'చివర్లో అంకెతో ముగిసినప్పుడు `res += sign * num` కలపడం మర్చిపోవడం.' },
      ],
      observations: [
        { en: 'Because there is no `*` or `/`, we never need operator precedence beyond parentheses.', te: '`*`, `/` లేకపోవడం వల్ల parentheses తప్ప వేరే operator precedence అవసరం లేదు.' },
      ],
      relatedPatterns: ['Evaluate Reverse Polish Notation', 'Decode String', 'Valid Parentheses'],
      followUps: [
        { en: 'Extend to support `*` and `/` as well (Basic Calculator II & III).', te: '`*` మరియు `/` లను కూడా కలిపి Basic Calculator III చేయండి.' },
      ],
    },
    relatedProblemIds: ['sq-p1-3', 'sq-p4-2', 'a2z-9-1'],
  },

  {
    id: 'sq-p4-5',
    order: 19,
    title: 'Shortest Subarray with Sum at Least K',
    topicId: 'stack-queues',
    subtopic: 'Phase 4: Advanced Applications',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/',
    tags: ['Queue', 'Monotonic Queue', 'Prefix Sum', 'Sliding Window'],
    prerequisites: ['stack-queues', 'arrays'],
    statement: {
      summary: {
        en: 'Given an integer array `nums` (which may contain negative numbers) and an integer `k`, return the length of the shortest non-empty subarray of `nums` with a sum of at least `k`. If no such subarray exists, return `-1`.',
        te: 'Negative సంఖ్యలు కూడా ఉండగల `nums` array మరియు `k` ఇచ్చినప్పుడు, మొత్తం కనీసం `k` ఉండే అతి చిన్న non-empty subarray పొడవును return చేయండి. లేకపోతే `-1` return చేయండి.',
      },
      given: { en: 'Integer array `nums` and integer `k`.', te: 'Integer array `nums` మరియు `k`.' },
      find: { en: 'Minimum subarray length with sum >= k, or -1.', te: 'కనీస subarray పొడవు లేదా -1.' },
      inputFormat: 'nums = [2,-1,2], k = 3',
      outputFormat: '3',
      constraints: ['1 <= nums.length <= 10^5', '-10^5 <= nums[i] <= 10^5', '1 <= k <= 10^9'],
      examples: [
        {
          input: 'nums = [2,-1,2], k = 3',
          output: '3',
          explanation: { en: 'Entire array sums to 3 >= 3.', te: 'మొత్తం array sum = 3 >= 3.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Compute prefix sums `P[0..n]` where `sum(i..j-1) = P[j] - P[i]`. Check all pairs `(i, j)` with `i < j` and update `ans = min(ans, j - i)` whenever `P[j] - P[i] >= k`.',
          te: 'Prefix sums `P[0..n]` లెక్కించి, ప్రతి `(i, j)` జతకు `P[j] - P[i] >= k` అయినప్పుడు `min(ans, j - i)` తీసుకోండి.',
        },
        logic: {
          en: 'O(n^2) enumeration of all subarrays using prefix sums.',
          te: 'అన్ని subarrays ను O(n^2) లో తనిఖీ చేయడం.',
        },
        algorithm: ['Build prefix sums P[0..n]', 'For j in 1..n: for i in 0..j-1: if P[j] - P[i] >= k: ans = min(ans, j - i)'],
        cppCode: `int shortestSubarrayBrute(vector<int>& nums, int k) {
    int n = nums.size(), ans = n + 1;
    vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    for (int j = 1; j <= n; j++) {
        for (int i = 0; i < j; i++) {
            if (P[j] - P[i] >= k) ans = min(ans, j - i);
        }
    }
    return ans <= n ? ans : -1;
}`,
        codeByLang: {
          cpp: `int shortestSubarrayBrute(vector<int>& nums, int k) {
    int n = nums.size(), ans = n + 1;
    vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    for (int j = 1; j <= n; j++) {
        for (int i = 0; i < j; i++) {
            if (P[j] - P[i] >= k) ans = min(ans, j - i);
        }
    }
    return ans <= n ? ans : -1;
}`,
          java: `public int shortestSubarrayBrute(int[] nums, int k) {
    int n = nums.length, ans = n + 1;
    long[] P = new long[n + 1];
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    for (int j = 1; j <= n; j++) {
        for (int i = 0; i < j; i++) {
            if (P[j] - P[i] >= k) ans = Math.min(ans, j - i);
        }
    }
    return ans <= n ? ans : -1;
}`,
          python: `def shortestSubarrayBrute(nums: list[int], k: int) -> int:
    n = len(nums)
    P = [0] * (n + 1)
    for i, x in enumerate(nums):
        P[i + 1] = P[i] + x
    ans = n + 1
    for j in range(1, n + 1):
        for i in range(j):
            if P[j] - P[i] >= k:
                ans = min(ans, j - i)
    return ans if ans <= n else -1`,
          javascript: `function shortestSubarrayBrute(nums, k) {
  const n = nums.length;
  const P = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
  let ans = n + 1;
  for (let j = 1; j <= n; j++) {
    for (let i = 0; i < j; i++) {
      if (P[j] - P[i] >= k) ans = Math.min(ans, j - i);
    }
  }
  return ans <= n ? ans : -1;
}`,
        },
        timeComplexity: 'O(n^2)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Standard two-pointer sliding window fails because negative numbers make prefix sums non-monotonic. A min-heap of `(P[i], i)` gives O(n log n), while a monotonic increasing deque achieves O(n).',
        te: 'Negative సంఖ్యల వల్ల సాధారణ sliding window పనిచేయదు. Min-heap తో O(n log n), monotonic deque తో O(n) వస్తుంది.',
      },
      optimal: {
        intuition: {
          en: 'Maintain a deque `dq` of candidate start indices `i` with strictly increasing `P[i]`. For each `j`: (1) while `P[j] - P[dq.front()] >= k`, update `ans` and `pop_front` (any later `j2 > j` with `dq.front()` would only be longer); (2) while `P[dq.back()] >= P[j]`, `pop_back` (since `j` is both smaller in prefix sum and further right, it strictly dominates `dq.back()`).',
          te: '`P[i]` పెరుగుతున్న క్రమంలో ఉండేలా deque `dq` ఉంచండి. `P[j] - P[dq.front()] >= k` అయినప్పుడల్లా `ans` update చేసి `pop_front` చేయండి. అలాగే `P[dq.back()] >= P[j]` అయితే `pop_back` చేయండి.',
        },
        logic: {
          en: 'Two monotonic deque invariants guarantee every valid shortest subarray is discovered in O(n).',
          te: 'రెండు monotonic deque నియమాలు O(n) లో ఖచ్చితమైన అతి చిన్న పొడవును ఇస్తాయి.',
        },
        algorithm: [
          'Build prefix sums P[0..n] using 64-bit ints',
          'For j from 0 to n:',
          '  While !dq.empty() && P[j] - P[dq.front()] >= k: ans = min(ans, j - dq.front()); dq.pop_front()',
          '  While !dq.empty() && P[dq.back()] >= P[j]: dq.pop_back()',
          '  dq.push_back(j)',
        ],
        cppCode: `int shortestSubarray(vector<int>& nums, int k) {
    int n = nums.size(), ans = n + 1;
    vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    deque<int> dq;
    for (int j = 0; j <= n; j++) {
        while (!dq.empty() && P[j] - P[dq.front()] >= k) {
            ans = min(ans, j - dq.front());
            dq.pop_front();
        }
        while (!dq.empty() && P[dq.back()] >= P[j]) {
            dq.pop_back();
        }
        dq.push_back(j);
    }
    return ans <= n ? ans : -1;
}`,
        codeByLang: {
          cpp: `int shortestSubarray(vector<int>& nums, int k) {
    int n = nums.size(), ans = n + 1;
    vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    deque<int> dq;
    for (int j = 0; j <= n; j++) {
        while (!dq.empty() && P[j] - P[dq.front()] >= k) {
            ans = min(ans, j - dq.front());
            dq.pop_front();
        }
        while (!dq.empty() && P[dq.back()] >= P[j]) {
            dq.pop_back();
        }
        dq.push_back(j);
    }
    return ans <= n ? ans : -1;
}`,
          java: `public int shortestSubarray(int[] nums, int k) {
    int n = nums.length, ans = n + 1;
    long[] P = new long[n + 1];
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
    Deque<Integer> dq = new ArrayDeque<>();
    for (int j = 0; j <= n; j++) {
        while (!dq.isEmpty() && P[j] - P[dq.peekFirst()] >= k) {
            ans = Math.min(ans, j - dq.pollFirst());
        }
        while (!dq.isEmpty() && P[dq.peekLast()] >= P[j]) {
            dq.pollLast();
        }
        dq.addLast(j);
    }
    return ans <= n ? ans : -1;
}`,
          python: `from collections import deque

def shortestSubarray(nums: list[int], k: int) -> int:
    n = len(nums)
    P = [0] * (n + 1)
    for i, x in enumerate(nums):
        P[i + 1] = P[i] + x
    dq = deque()
    ans = n + 1
    for j in range(n + 1):
        while dq and P[j] - P[dq[0]] >= k:
            ans = min(ans, j - dq.popleft())
        while dq and P[dq[-1]] >= P[j]:
            dq.pop()
        dq.append(j)
    return ans if ans <= n else -1`,
          javascript: `function shortestSubarray(nums, k) {
  const n = nums.length;
  const P = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];
  const dq = [];
  let head = 0, ans = n + 1;
  for (let j = 0; j <= n; j++) {
    while (head < dq.length && P[j] - P[dq[head]] >= k) {
      ans = Math.min(ans, j - dq[head++]);
    }
    while (head < dq.length && P[dq[dq.length - 1]] >= P[j]) {
      dq.pop();
    }
    dq.push(j);
  }
  return ans <= n ? ans : -1;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: {
          en: '1) Once `dq.front()` forms a valid subarray ending at `j`, any future `j2 > j` would give a strictly longer length `j2 - front > j - front`, so popping `front` is safe. 2) If `i1 < i2` and `P[i1] >= P[i2]`, any `j > i2` with `P[j] - P[i1] >= k` also satisfies `P[j] - P[i2] >= k` with shorter length `j - i2 < j - i1`, so `i1` is never needed.',
          te: '1) `dq.front()` తో `j` వద్ద sum >= k వస్తే భవిష్యత్తులో అంతకంటే చిన్న length రాదు కాబట్టి pop చేయవచ్చు. 2) `P[i1] >= P[i2]` అయితే `i2` ఎప్పుడూ `i1` కంటే మెరుగైన start అవుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'while (!dq.empty() && P[dq.back()] >= P[j]) dq.pop_back();', explanation: { en: 'Keeps `P` values in `dq` strictly increasing by discarding dominated start indices.', te: 'తక్కువ లేదా సమాన prefix sum ఉండి కుడివైపు ఉన్న `j` పాత indices కంటే మెరుగైనది కనుక వాటిని తొలగిస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [2, -1, 2], k = 3',
      headers: ['j', 'P[j]', 'pop_front', 'pop_back', 'dq', 'ans'],
      rows: [
        ['0', '0', '-', '-', '[0]', '4'],
        ['1', '2', '-', '-', '[0,1]', '4'],
        ['2', '1', '-', '1 (P[1]=2 >= 1)', '[0,2]', '4'],
        ['3', '3', '0 (3-0 >= 3 -> len 3)', '-', '[2,3]', '3'],
      ],
      summary: { en: 'Returns 3.', te: '3 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each prefix index `0..n` enters and leaves `dq` at most once.', te: 'ప్రతి prefix index గరిష్టంగా ఒకసారి `dq` లోకి వచ్చి బయటకు వెళ్తుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Prefix array `P` and deque `dq` take O(n) space.', te: 'Prefix array `P` మరియు deque `dq` కు O(n) స్థలం.' },
    },
    interviewPrep: {
      edgeCases: [
        { en: 'Large prefix sums up to `10^10` -> must use 64-bit `long long` / `long`.', te: 'పెద్ద మొత్తాల కోసం 64-bit `long long` వాడాలి.' },
        { en: 'All negative numbers with positive `k` -> returns `-1`.', te: 'అన్నీ negative సంఖ్యలు ఉండి `k > 0` అయితే `-1` వస్తుంది.' },
      ],
      commonMistakes: [
        { en: 'Using a standard two-pointer window (shrinking when sum >= k), which fails when negative numbers appear later.', te: 'సాధారణ two-pointer వాడితే negative సంఖ్యల వద్ద విఫలమవుతుంది.' },
      ],
      observations: [
        { en: 'Classic extension of Sliding Window Maximum (`sq-p2-4`) using monotonic deque on prefix sums.', te: 'Sliding Window Maximum (`sq-p2-4`) లోని monotonic deque ను prefix sums పై వాడే సమస్య.' },
      ],
      relatedPatterns: ['Sliding Window Maximum', 'Kadane’s Algorithm'],
      followUps: [
        { en: 'What if all elements are positive? Standard O(n) space-O(1) two-pointer sliding window works.', te: 'అన్నీ positive సంఖ్యలే అయితే O(1) space sliding window సరిపోతుంది.' },
      ],
    },
    relatedProblemIds: ['sq-p2-4'],
  },
];
