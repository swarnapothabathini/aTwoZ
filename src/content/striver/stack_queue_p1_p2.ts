import type { Problem } from '../../types/dsa';

export const STACK_QUEUE_P1_P2: Problem[] = [
  {
    id: 'sq-p1-1',
    order: 5,
    title: 'Baseball Game',
    topicId: 'stack-queues',
    subtopic: 'Phase 1: Stack Fundamentals',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/baseball-game/',
    tags: ['Stack', 'Simulation'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Given a list of string operations (`integer`, `"+"` sum of last 2 scores, `"D"` double last score, `"C"` invalidate last score), return the sum of all valid scores.',
        te: 'బేస్‌బాల్ ఆటలో `operations` (`integer`, `"+"` చివరి రెండు పాయింట్ల మొత్తం, `"D"` చివరి పాయింట్ రెట్టింపు, `"C"` చివరి పాయింట్ రద్దు) ఇచ్చినప్పుడు, మొత్తం స్కోర్ కనుగొనండి.',
      },
      given: { en: 'String array operations.', te: 'String array operations.' },
      find: { en: 'Total sum of remaining scores.', te: 'మిగిలిన స్కోర్ల మొత్తం.' },
      inputFormat: 'ops = ["5","2","C","D","+"]',
      outputFormat: '30',
      constraints: ['1 <= ops.length <= 1000'],
      examples: [{ input: '["5","2","C","D","+"]', output: '30', explanation: { en: '[5] -> [5,2] -> [5] -> [5,10] -> [5,10,15] -> sum=30.', te: '[5, 10, 15] మొత్తం 30.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use a dynamic array/stack to push, pop on `"C"`, and peek top 1 or 2 elements on `"D"` / `"+"`.', te: 'Stack వాడి `"C"` వద్ద pop, `"D"`/`"+"` వద్ద చివరి విలువలను తీసుకోండి.' },
        logic: { en: 'Single pass over `ops`, then sum stack.', te: 'ఒకే pass లో operations పూర్తి చేసి మొత్తం కనుగొనండి.' },
        algorithm: ['For op in ops: handle C, D, +, or stoi(op)', 'Return sum of stack'],
        cppCode: `int calPoints(vector<string>& operations) {
    vector<int> st;
    for (const string& op : operations) {
        if (op == "C") st.pop_back();
        else if (op == "D") st.push_back(2 * st.back());
        else if (op == "+") st.push_back(st.back() + st[st.size() - 2]);
        else st.push_back(stoi(op));
    }
    int sum = 0;
    for (int x : st) sum += x;
    return sum;
}`,
        codeByLang: {
          cpp: `int calPoints(vector<string>& operations) {
    vector<int> st;
    for (const string& op : operations) {
        if (op == "C") st.pop_back();
        else if (op == "D") st.push_back(2 * st.back());
        else if (op == "+") st.push_back(st.back() + st[st.size() - 2]);
        else st.push_back(stoi(op));
    }
    int sum = 0;
    for (int x : st) sum += x;
    return sum;
}`,
          java: `public int calPoints(String[] operations) {
    List<Integer> st = new ArrayList<>();
    for (String op : operations) {
        int n = st.size();
        if (op.equals("C")) st.remove(n - 1);
        else if (op.equals("D")) st.add(2 * st.get(n - 1));
        else if (op.equals("+")) st.add(st.get(n - 1) + st.get(n - 2));
        else st.add(Integer.parseInt(op));
    }
    int sum = 0;
    for (int x : st) sum += x;
    return sum;
}`,
          python: `def calPoints(operations: list[str]) -> int:
    st = []
    for op in operations:
        if op == "C": st.pop()
        elif op == "D": st.append(2 * st[-1])
        elif op == "+": st.append(st[-1] + st[-2])
        else: st.append(int(op))
    return sum(st)`,
          javascript: `function calPoints(operations) {
  const st = [];
  for (const op of operations) {
    if (op === 'C') st.pop();
    else if (op === 'D') st.push(2 * st[st.length - 1]);
    else if (op === '+') st.push(st[st.length - 1] + st[st.length - 2]);
    else st.push(Number(op));
  }
  return st.reduce((a, b) => a + b, 0);
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Tracking a running `sum` alongside the stack avoids the final summation loop, keeping O(n) time.',
        te: 'Stack తో పాటే running `sum` ను update చేస్తే చివరి loop అవసరం లేదు.',
      },
      optimal: {
        intuition: { en: 'Use `vector<int>` as a stack (allowing O(1) access to `st.back()` and `st[size-2]`) and maintain a running `sum` on every push/pop.', te: '`vector<int>` ను stack లా వాడుతూ ప్రతి push/pop వద్ద `sum` ను అప్‌డేట్ చేయండి.' },
        logic: { en: 'O(n) single pass.', te: 'O(n) single pass.' },
        algorithm: ['Maintain st and running sum', 'Update sum on C, D, +, and integer'],
        cppCode: `int calPointsOptimal(vector<string>& operations) {
    vector<int> st;
    int sum = 0;
    for (const string& op : operations) {
        if (op == "C") { sum -= st.back(); st.pop_back(); }
        else if (op == "D") { st.push_back(2 * st.back()); sum += st.back(); }
        else if (op == "+") { st.push_back(st.back() + st[st.size() - 2]); sum += st.back(); }
        else { st.push_back(stoi(op)); sum += st.back(); }
    }
    return sum;
}`,
        codeByLang: {
          cpp: `int calPointsOptimal(vector<string>& operations) {
    vector<int> st;
    int sum = 0;
    for (const string& op : operations) {
        if (op == "C") { sum -= st.back(); st.pop_back(); }
        else if (op == "D") { st.push_back(2 * st.back()); sum += st.back(); }
        else if (op == "+") { st.push_back(st.back() + st[st.size() - 2]); sum += st.back(); }
        else { st.push_back(stoi(op)); sum += st.back(); }
    }
    return sum;
}`,
          java: `public int calPointsOptimal(String[] operations) {
    int[] st = new int[operations.length];
    int top = 0, sum = 0;
    for (String op : operations) {
        if (op.equals("C")) sum -= st[--top];
        else if (op.equals("D")) { st[top] = 2 * st[top - 1]; sum += st[top++]; }
        else if (op.equals("+")) { st[top] = st[top - 1] + st[top - 2]; sum += st[top++]; }
        else { st[top] = Integer.parseInt(op); sum += st[top++]; }
    }
    return sum;
}`,
          python: `def calPointsOptimal(operations: list[str]) -> int:
    st, total = [], 0
    for op in operations:
        if op == "C": total -= st.pop()
        elif op == "D": st.append(2 * st[-1]); total += st[-1]
        elif op == "+": st.append(st[-1] + st[-2]); total += st[-1]
        else: st.append(int(op)); total += st[-1]
    return total`,
          javascript: `function calPointsOptimal(operations) {
  const st = [];
  let sum = 0;
  for (const op of operations) {
    if (op === 'C') sum -= st.pop();
    else if (op === 'D') { const v = 2 * st[st.length - 1]; st.push(v); sum += v; }
    else if (op === '+') { const v = st[st.length - 1] + st[st.length - 2]; st.push(v); sum += v; }
    else { const v = Number(op); st.push(v); sum += v; }
  }
  return sum;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Stack preserves exact valid score history in LIFO order.', te: 'Stack చరిత్రను LIFO క్రమంలో సరిగ్గా ఉంచుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'st.back() + st[st.size() - 2]', explanation: { en: 'Vector-backed stack gives direct O(1) access to the top two scores.', te: 'చివరి రెండు స్కోర్లను O(1) లో పొందుతుంది.' } },
    ],
    dryRun: {
      input: '["5","2","C","D","+"]',
      headers: ['op', 'st', 'sum'],
      rows: [
        ['"5"', '[5]', '5'],
        ['"2"', '[5, 2]', '7'],
        ['"C"', '[5]', '5'],
        ['"D"', '[5, 10]', '15'],
        ['"+"', '[5, 10, 15]', '30'],
      ],
      summary: { en: 'Returns 30.', te: '30 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each operation is O(1).', te: 'ప్రతి operation O(1).' },
      space: 'O(n)',
      spaceReason: { en: 'Stack holds up to n scores.', te: 'Stack లో గరిష్టంగా n విలువలు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Negative integer strings like `"-2"`.', te: '`"-2"` వంటి negative సంఖ్యలు.' }],
      commonMistakes: [{ en: 'Using `std::stack` where accessing 2nd-from-top requires popping.', te: '`std::stack` వాడితే 2వ విలువ చూడటానికి pop చేయాల్సి వస్తుంది.' }],
      observations: [{ en: '`std::vector` is often cleaner than `std::stack` when peeking 2 elements.', te: 'రెండు elements చూడాలంటే `vector` సులభం.' }],
      relatedPatterns: ['Valid Parentheses', 'Evaluate RPN'],
      followUps: [{ en: 'Support an `"U"` (undo cancel) operation.', te: 'Undo cancel ఆపరేషన్ జోడించండి.' }],
    },
    relatedProblemIds: ['a2z-9-1', 'sq-p1-3'],
  },

  {
    id: 'sq-p1-2',
    order: 6,
    title: 'Remove All Adjacent Duplicates In String',
    topicId: 'stack-queues',
    subtopic: 'Phase 1: Stack Fundamentals',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/',
    tags: ['Stack', 'Strings'],
    prerequisites: ['stack-queues', 'strings'],
    statement: {
      summary: {
        en: 'Repeatedly remove adjacent pairs of identical lowercase letters from string `s` until no more adjacent duplicates exist.',
        te: 'String `s` లో పక్కపక్కనే ఉన్న సమాన అక్షరాల జతలను ఇంకేమీ మిగలని వరకు తొలగించి మిగిలిన string ను return చేయండి.',
      },
      given: { en: 'String s.', te: 'String s.' },
      find: { en: 'Final string after all duplicate removals.', te: 'చివరి string.' },
      inputFormat: 's = "abbaca"',
      outputFormat: '"ca"',
      constraints: ['1 <= s.length <= 10^5'],
      examples: [{ input: 's = "abbaca"', output: '"ca"', explanation: { en: 'Remove "bb" → "aaca", remove "aa" → "ca".', te: '"bb" పోయి "aaca", ఆపై "aa" పోయి "ca" మిగులుతుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Repeatedly scan for `s[i] == s[i+1]` and erase them.', te: 'పదేపదే పక్కన ఉన్న సమాన అక్షరాలను erase చేయండి.' },
        logic: { en: 'O(n²) string erasure.', te: 'O(n²) సమయం.' },
        algorithm: ['Loop until no adjacent equal chars found'],
        cppCode: `string removeDupBrute(string s) {
    bool changed = true;
    while (changed) {
        changed = false;
        for (int i = 0; i + 1 < (int)s.size(); i++) {
            if (s[i] == s[i + 1]) { s.erase(i, 2); changed = true; break; }
        }
    }
    return s;
}`,
        codeByLang: {
          cpp: `string removeDupBrute(string s) {
    bool changed = true;
    while (changed) {
        changed = false;
        for (int i = 0; i + 1 < (int)s.size(); i++) {
            if (s[i] == s[i + 1]) { s.erase(i, 2); changed = true; break; }
        }
    }
    return s;
}`,
          java: `String removeDupBrute(String s) {
    StringBuilder sb = new StringBuilder(s);
    boolean changed = true;
    while (changed) {
        changed = false;
        for (int i = 0; i + 1 < sb.length(); i++) {
            if (sb.charAt(i) == sb.charAt(i + 1)) { sb.delete(i, i + 2); changed = true; break; }
        }
    }
    return sb.toString();
}`,
          python: `def remove_dup_brute(s: str) -> str:
    s = list(s)
    changed = True
    while changed:
        changed = False
        for i in range(len(s) - 1):
            if s[i] == s[i+1]: del s[i:i+2]; changed = True; break
    return "".join(s)`,
          javascript: `function removeDupBrute(s) {
  let arr = s.split(''), changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i + 1 < arr.length; i++) {
      if (arr[i] === arr[i + 1]) { arr.splice(i, 2); changed = true; break; }
    }
  }
  return arr.join('');
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Using `std::string` as a character stack solves this in O(n) single pass.',
        te: '`std::string` ని stack లా వాడితే ఒకే pass లో O(n) వస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Use the result string `res` itself as a Stack! For each char `c`, if `!res.empty() && res.back() == c`, `res.pop_back()`, else `res.push_back(c)`.', te: 'ఫలిత string `res` నే stack లా వాడండి: `res.back() == c` అయితే `pop_back()`, లేకపోతే `push_back(c)`!' },
        logic: { en: 'Single linear pass in O(n) time.', te: 'ఒకే pass లో O(n).' },
        algorithm: ['string res', 'for c in s: if !res.empty() && res.back()==c: res.pop_back(); else res.push_back(c)', 'return res'],
        cppCode: `string removeDuplicates(string s) {
    string res;
    for (char c : s) {
        if (!res.empty() && res.back() == c) res.pop_back();
        else res.push_back(c);
    }
    return res;
}`,
        codeByLang: {
          cpp: `string removeDuplicates(string s) {
    string res;
    for (char c : s) {
        if (!res.empty() && res.back() == c) res.pop_back();
        else res.push_back(c);
    }
    return res;
}`,
          java: `public String removeDuplicates(String s) {
    StringBuilder sb = new StringBuilder();
    for (char c : s.toCharArray()) {
        int n = sb.length();
        if (n > 0 && sb.charAt(n - 1) == c) sb.deleteCharAt(n - 1);
        else sb.append(c);
    }
    return sb.toString();
}`,
          python: `def removeDuplicates(s: str) -> str:
    st = []
    for c in s:
        if st and st[-1] == c: st.pop()
        else: st.append(c)
    return "".join(st)`,
          javascript: `function removeDuplicates(s) {
  const st = [];
  for (const c of s) {
    if (st.length && st[st.length - 1] === c) st.pop();
    else st.push(c);
  }
  return st.join('');
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Removing a pair exposes the new top of `res`, immediately catching chain reactions like `"abba"`.', te: 'ఒక జతను తీసేయగానే అంతకుముందు అక్షరం `res.back()` వద్దకు వచ్చి chain reaction ను కూడా వెంటనే పట్టుకుంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (!res.empty() && res.back() == c) res.pop_back();', explanation: { en: 'Cancels the matching adjacent pair in O(1).', te: 'పక్కనున్న సమాన జతను O(1) లో తొలగిస్తుంది.' } },
    ],
    dryRun: {
      input: 's = "abbaca"',
      headers: ['c', 'res (after)'],
      rows: [
        ['a', '"a"'],
        ['b', '"ab"'],
        ['b', '"a"'],
        ['a', '""'],
        ['c', '"c"'],
        ['a', '"ca"'],
      ],
      summary: { en: 'Returns "ca".', te: '"ca" return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each character pushed/popped at most once.', te: 'ప్రతి అక్షరం గరిష్టంగా ఒక్కసారి push/pop అవుతుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Result string `res` holds up to n chars.', te: 'ఫలిత string కు O(n).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All characters cancel (`"abba"` → `""`).', te: 'అన్ని అక్షరాలు రద్దయితే `""`.' }],
      commonMistakes: [{ en: 'Using `std::stack<char>` and then reversing at the end (using `string` directly avoids reversing).', te: '`std::stack` వాడి చివరలో reverse చేయాల్సి రావడం.' }],
      observations: [{ en: 'Two-pointer in-place `s[write]` gives O(1) space in C++.', te: 'C++ లో `s[write]` తో O(1) space కూడా సాధ్యమే.' }],
      relatedPatterns: ['Valid Parentheses', 'Remove All Adjacent Duplicates II (K)'],
      followUps: [{ en: 'Remove K adjacent duplicates instead of 2.', te: '2 కు బదులు K సమాన అక్షరాలను తొలగించండి.' }],
    },
    relatedProblemIds: ['a2z-9-1'],
  },

  {
    id: 'sq-p1-3',
    order: 7,
    title: 'Evaluate Reverse Polish Notation (Postfix)',
    topicId: 'stack-queues',
    subtopic: 'Phase 1: Stack Fundamentals',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/',
    tags: ['Stack', 'Math', 'Expression Evaluation'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Evaluate an arithmetic expression in Reverse Polish Notation (Postfix) with operators `+`, `-`, `*`, `/` (integer division truncating toward zero).',
        te: 'Reverse Polish Notation (Postfix) రూపంలో ఉన్న గణిత సమీకరణాన్ని Stack ఉపయోగించి లెక్కించండి.',
      },
      given: { en: 'Array of string tokens.', te: 'Tokens array.' },
      find: { en: 'Final integer result.', te: 'చివరి పూర్ణాంక విలువ.' },
      inputFormat: 'tokens = ["2","1","+","3","*"]',
      outputFormat: '9',
      constraints: ['1 <= tokens.length <= 10^4'],
      examples: [{ input: '["4","13","5","/","+"]', output: '6', explanation: { en: '4 + (13 / 5) = 4 + 2 = 6.', te: '4 + 2 = 6.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Repeatedly find an operator, replace `(a, b, op)` in the array.', te: 'Array లో operator కనిపించగానే ముందున్న రెండు సంఖ్యలను మార్చండి.' },
        logic: { en: 'O(n²) array shifts.', te: 'O(n²) సమయం.' },
        algorithm: ['Find first operator, evaluate, erase'],
        cppCode: `// O(n^2) array-erasure simulation; Stack solves in O(n) single pass`,
        codeByLang: {
          cpp: `// O(n^2) array-erasure simulation; Stack solves in O(n) single pass`,
          java: `// O(n^2) array-erasure simulation; Stack solves in O(n) single pass`,
          python: `# O(n^2) array-erasure simulation; Stack solves in O(n) single pass`,
          javascript: `// O(n^2) array-erasure simulation; Stack solves in O(n) single pass`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'A single pass with a value stack evaluates Postfix in O(n) time.',
        te: 'Stack తో ఒకే pass లో O(n) సమయం పడుతుంది.',
      },
      optimal: {
        intuition: { en: 'Push numbers onto a stack. When an operator arrives, pop `b` (top) then `a` (second top), compute `a op b`, and push the result back!', te: 'సంఖ్యలను stack లో వేయండి. Operator రాగానే పైనున్న `b`, తర్వాత `a` తీసి `a op b` ఫలితాన్ని మళ్ళీ stack లో వేయండి!' },
        logic: { en: 'Note operand order: `a` is popped second, `b` is popped first (`a - b`, `a / b`).', te: 'క్రమం ముఖ్యం: `a - b` మరియు `a / b`.' },
        algorithm: ['For tok in tokens: if operator, pop b then a, push (a op b); else push stoi(tok)', 'return st.top()'],
        cppCode: `int evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (const string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(stoll(t));
        }
    }
    return (int)st.top();
}`,
        codeByLang: {
          cpp: `int evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (const string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(stoll(t));
        }
    }
    return (int)st.top();
}`,
          java: `public int evalRPN(String[] tokens) {
    Deque<Integer> st = new ArrayDeque<>();
    for (String t : tokens) {
        if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
            int b = st.pop(), a = st.pop();
            if (t.equals("+")) st.push(a + b);
            else if (t.equals("-")) st.push(a - b);
            else if (t.equals("*")) st.push(a * b);
            else st.push(a / b);
        } else st.push(Integer.parseInt(t));
    }
    return st.pop();
}`,
          python: `def evalRPN(tokens: list[str]) -> int:
    st = []
    for t in tokens:
        if t in ("+", "-", "*", "/"):
            b, a = st.pop(), st.pop()
            if t == "+": st.append(a + b)
            elif t == "-": st.append(a - b)
            elif t == "*": st.append(a * b)
            else: st.append(int(a / b))
        else:
            st.append(int(t))
    return st[0]`,
          javascript: `function evalRPN(tokens) {
  const st = [];
  for (const t of tokens) {
    if (t === '+' || t === '-' || t === '*' || t === '/') {
      const b = st.pop(), a = st.pop();
      if (t === '+') st.push(a + b);
      else if (t === '-') st.push(a - b);
      else if (t === '*') st.push(a * b);
      else st.push(Math.trunc(a / b));
    } else st.push(Number(t));
  }
  return st[0];
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Postfix eliminates parentheses by placing each operator right after its two evaluated operands.', te: 'Postfix లో ప్రతి operator తన రెండు operands తర్వాతే వస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'long long b = st.top(); st.pop(); long long a = st.top(); st.pop();', explanation: { en: 'First popped value is the right operand `b`, second is left operand `a`.', te: 'మొదట వచ్చేది `b`, రెండవది `a`.' } },
    ],
    dryRun: {
      input: '["2","1","+","3","*"]',
      headers: ['Token', 'Stack'],
      rows: [
        ['2, 1', '[2, 1]'],
        ['+', '[3]'],
        ['3', '[3, 3]'],
        ['*', '[9]'],
      ],
      summary: { en: 'Returns 9.', te: '9 return అవుతుంది.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single scan of n tokens.', te: 'n tokens పై ఒకే scan.' },
      space: 'O(n)',
      spaceReason: { en: 'Stack holds operands.', te: 'Stack కోసం O(n).' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Negative division in Python (`int(a / b)` truncates toward 0, unlike `a // b`).', te: 'Python లో `a // b` కాకుండా `int(a / b)` వాడాలి.' }],
      commonMistakes: [{ en: 'Computing `b - a` or `b / a` instead of `a - b` or `a / b`.', te: '`a - b` బదులు `b - a` చేయడం.' }],
      observations: [{ en: 'RPN is how JVM/stack-based virtual machines execute bytecode.', te: 'Stack-based VMs ఇలాగే పనిచేస్తాయి.' }],
      relatedPatterns: ['Basic Calculator', 'Infix to Postfix'],
      followUps: [{ en: 'Convert Infix expression to Postfix first (Shunting-yard).', te: 'Infix నుండి Postfix కు మార్చండి.' }],
    },
    relatedProblemIds: ['sq-p1-1', 'sq-p4-4'],
  },

  {
    id: 'sq-p2-1',
    order: 8,
    title: 'Implement Queue using Stacks',
    topicId: 'stack-queues',
    subtopic: 'Phase 2: Queue Fundamentals',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/implement-queue-using-stacks/',
    tags: ['Stack', 'Queue', 'Design'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Implement a FIFO queue using only two LIFO stacks (`push`, `pop`, `peek`, `empty`) with amortized O(1) time per operation.',
        te: 'కేవలం రెండు Stacks ఉపయోగించి FIFO Queue (`push`, `pop`, `peek`, `empty`) ను amortized O(1) లో నిర్మించండి.',
      },
      given: { en: 'Two standard stacks.', te: 'రెండు stacks.' },
      find: { en: 'FIFO behavior.', te: 'FIFO ప్రవర్తన.' },
      inputFormat: 'push(1), push(2), peek(), pop(), empty()',
      outputFormat: '1, 1, false',
      constraints: ['1 <= x <= 9', 'At most 100 calls'],
      examples: [{ input: 'push(1), push(2), peek(), pop()', output: '1, 1', explanation: { en: '1 entered first so 1 exits first.', te: '1 ముందు వచ్చింది కాబట్టి 1 ముందు బయటకు వెళ్తుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'On every `push`, transfer all elements to `s2`, push `x`, transfer back to `s1` (O(n) push).', te: 'ప్రతి `push` లో అన్ని elements ను `s2` లోకి మార్చి మళ్ళీ వెనక్కి తేవడం (O(n) push).' },
        logic: { en: 'O(n) push, O(1) pop.', te: 'O(n) push, O(1) pop.' },
        algorithm: ['Move s1→s2, push x to s1, move s2→s1'],
        cppCode: `// O(n) per push; lazy transfer to out-stack gives O(1) amortized!`,
        codeByLang: {
          cpp: `// O(n) per push; lazy transfer to out-stack gives O(1) amortized!`,
          java: `// O(n) per push; lazy transfer to out-stack gives O(1) amortized!`,
          python: `# O(n) per push; lazy transfer to out-stack gives O(1) amortized!`,
          javascript: `// O(n) per push; lazy transfer to out-stack gives O(1) amortized!`,
        },
        timeComplexity: 'O(n) push',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Two-stack lazy transfer (`in` and `out`) achieves O(1) amortized time for all operations.',
        te: '`in` మరియు `out` stacks తో lazy transfer amortized O(1) ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Push into `in` stack in O(1). For `pop`/`peek`, only when `out` is empty, pour ALL elements from `in` to `out` (reversing order into FIFO)!', te: '`in` stack లో O(1) లో push చేయండి. `out` ఖాళీగా ఉన్నప్పుడే `in` లోనివన్నీ `out` లోకి పోయండి (క్రమం FIFO గా మారుతుంది)!' },
        logic: { en: 'Each element is moved from `in` to `out` at most once → O(1) amortized.', te: 'ప్రతి element గరిష్టంగా ఒక్కసారి మాత్రమే `in` నుండి `out` కు వెళ్తుంది.' },
        algorithm: ['push: in.push(x)', 'peek: if out.empty() pour in→out; return out.top()', 'pop: peek(), out.pop()'],
        cppCode: `class MyQueue {
    stack<int> in, out;
    void transfer() {
        if (out.empty()) {
            while (!in.empty()) { out.push(in.top()); in.pop(); }
        }
    }
public:
    void push(int x) { in.push(x); }
    int pop() { transfer(); int v = out.top(); out.pop(); return v; }
    int peek() { transfer(); return out.top(); }
    bool empty() { return in.empty() && out.empty(); }
};`,
        codeByLang: {
          cpp: `class MyQueue {
    stack<int> in, out;
    void transfer() {
        if (out.empty()) {
            while (!in.empty()) { out.push(in.top()); in.pop(); }
        }
    }
public:
    void push(int x) { in.push(x); }
    int pop() { transfer(); int v = out.top(); out.pop(); return v; }
    int peek() { transfer(); return out.top(); }
    bool empty() { return in.empty() && out.empty(); }
};`,
          java: `class MyQueue {
    Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
    private void transfer() { if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop()); }
    public void push(int x) { in.push(x); }
    public int pop() { transfer(); return out.pop(); }
    public int peek() { transfer(); return out.peek(); }
    public boolean empty() { return in.isEmpty() && out.isEmpty(); }
}`,
          python: `class MyQueue:
    def __init__(self): self.in_st, self.out_st = [], []
    def _transfer(self):
        if not self.out_st:
            while self.in_st: self.out_st.append(self.in_st.pop())
    def push(self, x: int) -> None: self.in_st.append(x)
    def pop(self) -> int: self._transfer(); return self.out_st.pop()
    def peek(self) -> int: self._transfer(); return self.out_st[-1]
    def empty(self) -> bool: return not self.in_st and not self.out_st`,
          javascript: `class MyQueue {
  constructor() { this.in = []; this.out = []; }
  _transfer() { if (!this.out.length) while (this.in.length) this.out.push(this.in.pop()); }
  push(x) { this.in.push(x); }
  pop() { this._transfer(); return this.out.pop(); }
  peek() { this._transfer(); return this.out[this.out.length - 1]; }
  empty() { return !this.in.length && !this.out.length; }
}`,
        },
        timeComplexity: 'O(1) amortized',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Pouring `in` into `out` reverses LIFO into FIFO; pouring only when `out` is empty preserves order.', te: '`out` ఖాళీ అయినప్పుడే మార్చడం వల్ల FIFO క్రమం చెడిపోదు.' },
      },
    },
    codeExplanation: [
      { line: 'if (out.empty()) while (!in.empty()) ...', explanation: { en: 'Only transfers when `out` is empty so existing FIFO elements are not buried.', te: '`out` ఖాళీ అయినప్పుడే `in` నుండి మారుస్తుంది.' } },
    ],
    dryRun: {
      input: 'push(1), push(2), pop()',
      headers: ['Op', 'in', 'out'],
      rows: [
        ['push(1), push(2)', '[1, 2]', '[]'],
        ['pop() → transfer', '[]', '[2, 1] → pop 1'],
      ],
      summary: { en: 'Pops 1 in FIFO order.', te: '1 FIFO క్రమంలో బయటకు వస్తుంది.' },
    },
    complexity: {
      time: 'O(1) amortized',
      timeReason: { en: 'Each element is pushed to `in`, moved to `out`, and popped once (3 ops total).', te: 'ప్రతి element జీవితకాలంలో 3 ops మాత్రమే చేస్తుంది.' },
      space: 'O(n)',
      spaceReason: { en: 'Two stacks store n elements.', te: 'రెండు stacks లో n విలువలు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Calling `push` after `pop` while `out` is still non-empty.', te: '`out` ఖాళీ కాకముందే కొత్త `push` చేయడం.' }],
      commonMistakes: [{ en: 'Transferring from `in` to `out` even when `out` is not empty.', te: '`out` ఖాళీ కాకపోయినా transfer చేయడం.' }],
      observations: [{ en: 'Classic amortized analysis interview question.', te: 'Amortized analysis కు ప్రధాన ఉదాహరణ.' }],
      relatedPatterns: ['Implement Stack using Queues', 'Min Stack'],
      followUps: [{ en: 'Explain worst-case vs amortized time of `pop()`.', te: '`pop()` యొక్క worst-case మరియు amortized సమయం వివరించండి.' }],
    },
    relatedProblemIds: ['sq-p2-2'],
  },

  {
    id: 'sq-p2-2',
    order: 9,
    title: 'Implement Stack using Queues',
    topicId: 'stack-queues',
    subtopic: 'Phase 2: Queue Fundamentals',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/implement-stack-using-queues/',
    tags: ['Stack', 'Queue', 'Design'],
    prerequisites: ['stack-queues'],
    statement: {
      summary: {
        en: 'Implement a LIFO stack (`push`, `pop`, `top`, `empty`) using only FIFO queue operations.',
        te: 'కేవలం FIFO queue operations ఉపయోగించి LIFO Stack ను నిర్మించండి.',
      },
      given: { en: 'Standard queue.', te: 'Queue.' },
      find: { en: 'LIFO stack behavior.', te: 'LIFO stack ప్రవర్తన.' },
      inputFormat: 'push(1), push(2), top(), pop(), empty()',
      outputFormat: '2, 2, false',
      constraints: ['1 <= x <= 9'],
      examples: [{ input: 'push(1), push(2), top()', output: '2', explanation: { en: '2 entered last so 2 is at top.', te: '2 చివరగా వచ్చింది కాబట్టి 2 పైన ఉంటుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use two queues and rotate on every `push`.', te: 'రెండు queues వాడి ప్రతి `push` లో తిప్పండి.' },
        logic: { en: 'O(n) push with 2 queues.', te: '2 queues తో O(n) push.' },
        algorithm: ['Push to q2, move q1→q2, swap q1 and q2'],
        cppCode: `// Two-queue approach; single-queue rotation uses half the memory!`,
        codeByLang: {
          cpp: `// Two-queue approach; single-queue rotation uses half the memory!`,
          java: `// Two-queue approach; single-queue rotation uses half the memory!`,
          python: `# Two-queue approach; single-queue rotation uses half the memory!`,
          javascript: `// Two-queue approach; single-queue rotation uses half the memory!`,
        },
        timeComplexity: 'O(n) push',
        spaceComplexity: 'O(n)',
      },
      betterNote: {
        en: 'Single-queue rotation achieves LIFO using just ONE queue.',
        te: 'కేవలం ఒకే queue ను rotate చేయడం ద్వారా LIFO వస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Push `x` to the back of a single queue `q`, then rotate the previous `sz - 1` elements from front to back so `x` sits at the front!', te: '`q` లోకి `x` వేసి, అంతకుముందున్న `sz - 1` elements ను ముందు నుండి వెనుకకు తిప్పితే `x` మొదటికి వస్తుంది!' },
        logic: { en: 'O(n) `push`, O(1) `pop`, `top`, `empty`.', te: 'O(n) `push`, O(1) `pop`/`top`.' },
        algorithm: ['q.push(x)', 'Repeat q.size() - 1 times: q.push(q.front()); q.pop()'],
        cppCode: `class MyStack {
    queue<int> q;
public:
    void push(int x) {
        int sz = q.size();
        q.push(x);
        while (sz--) { q.push(q.front()); q.pop(); }
    }
    int pop() { int v = q.front(); q.pop(); return v; }
    int top() { return q.front(); }
    bool empty() { return q.empty(); }
};`,
        codeByLang: {
          cpp: `class MyStack {
    queue<int> q;
public:
    void push(int x) {
        int sz = q.size();
        q.push(x);
        while (sz--) { q.push(q.front()); q.pop(); }
    }
    int pop() { int v = q.front(); q.pop(); return v; }
    int top() { return q.front(); }
    bool empty() { return q.empty(); }
};`,
          java: `class MyStack {
    Queue<Integer> q = new ArrayDeque<>();
    public void push(int x) {
        int sz = q.size();
        q.offer(x);
        while (sz-- > 0) q.offer(q.poll());
    }
    public int pop() { return q.poll(); }
    public int top() { return q.peek(); }
    public boolean empty() { return q.isEmpty(); }
}`,
          python: `from collections import deque
class MyStack:
    def __init__(self): self.q = deque()
    def push(self, x: int) -> None:
        sz = len(self.q)
        self.q.append(x)
        for _ in range(sz): self.q.append(self.q.popleft())
    def pop(self) -> int: return self.q.popleft()
    def top(self) -> int: return self.q[0]
    def empty(self) -> bool: return not self.q`,
          javascript: `class MyStack {
  constructor() { this.q = []; }
  push(x) {
    let sz = this.q.length;
    this.q.push(x);
    while (sz-- > 0) this.q.push(this.q.shift());
  }
  pop() { return this.q.shift(); }
  top() { return this.q[0]; }
  empty() { return this.q.length === 0; }
}`,
        },
        timeComplexity: 'O(n) push, O(1) pop/top',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'Rotating `sz - 1` older elements behind `x` keeps the queue ordered newest-to-oldest from front to back.', te: 'పాత elements ను వెనుకకు తిప్పడం వల్ల తాజా element ఎప్పుడూ front వద్ద ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'while (sz--) { q.push(q.front()); q.pop(); }', explanation: { en: 'Moves all prior elements behind the newly pushed `x`.', te: 'పాత విలువలన్నింటినీ కొత్త `x` వెనుకకు పంపుతుంది.' } },
    ],
    dryRun: {
      input: 'push(1), push(2)',
      headers: ['Op', 'Queue (front → back)'],
      rows: [
        ['push(1)', '[1]'],
        ['push(2) + rotate 1', '[2, 1] → top=2'],
      ],
      summary: { en: '2 is at front (LIFO top).', te: '2 ముందు ఉంటుంది.' },
    },
    complexity: {
      time: 'O(n) push, O(1) pop/top',
      timeReason: { en: 'Rotates n-1 elements on push.', te: 'Push లో n-1 elements తిరుగుతాయి.' },
      space: 'O(n)',
      spaceReason: { en: 'Single queue of size n.', te: 'ఒకే queue.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Single element push/pop.', te: 'ఒకే element push/pop.' }],
      commonMistakes: [{ en: 'Using `sz = q.size()` AFTER `q.push(x)` (rotates `x` itself back to the end!).', te: '`q.push(x)` తర్వాత `q.size()` తీసుకోవడం.' }],
      observations: [{ en: 'One-queue solution is preferred over two-queue.', te: 'ఒకే queue పరిష్కారం ఉత్తమం.' }],
      relatedPatterns: ['Implement Queue using Stacks'],
      followUps: [{ en: 'Can you do O(1) push and O(n) pop instead? Yes, rotate on pop.', te: 'O(1) push మరియు O(n) pop తో ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['sq-p2-1'],
  },

  {
    id: 'sq-p2-3',
    order: 10,
    title: 'Design Circular Queue',
    topicId: 'stack-queues',
    subtopic: 'Phase 2: Queue Fundamentals',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/design-circular-queue/',
    tags: ['Queue', 'Design', 'Arrays'],
    prerequisites: ['stack-queues', 'arrays'],
    statement: {
      summary: {
        en: 'Design a fixed-capacity Ring Buffer (Circular Queue) supporting O(1) `enQueue`, `deQueue`, `Front`, `Rear`, `isEmpty`, and `isFull`.',
        te: 'స్థిర capacity గల Circular Queue (Ring Buffer) ను O(1) operations తో నిర్మించండి.',
      },
      given: { en: 'Capacity k.', te: 'Capacity k.' },
      find: { en: 'O(1) circular queue operations.', te: 'O(1) circular queue operations.' },
      inputFormat: 'k=3, enQueue(1), enQueue(2), enQueue(3), enQueue(4)→false',
      outputFormat: 'true, true, true, false',
      constraints: ['1 <= k <= 1000'],
      examples: [{ input: 'k=3, enQueue(1,2,3), deQueue(), enQueue(4)', output: 'Rear()=4', explanation: { en: 'Slot 0 freed by deQueue is reused via modulo.', te: 'Modulo ద్వారా ఖాళీ అయిన slot 0 తిరిగి వాడబడుతుంది.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Use a dynamic array shifting elements on `deQueue` (O(n)).', te: 'Dequeue లో elements ను ఎడమకు జరపడం (O(n)).' },
        logic: { en: 'O(n) dequeue.', te: 'O(n) dequeue.' },
        algorithm: ['Shift on dequeue'],
        cppCode: `// Shifting is O(n); modulo indexing achieves O(1) for all operations`,
        codeByLang: {
          cpp: `// Shifting is O(n); modulo indexing achieves O(1) for all operations`,
          java: `// Shifting is O(n); modulo indexing achieves O(1) for all operations`,
          python: `# Shifting is O(n); modulo indexing achieves O(1) for all operations`,
          javascript: `// Shifting is O(n); modulo indexing achieves O(1) for all operations`,
        },
        timeComplexity: 'O(n) dequeue',
        spaceComplexity: 'O(k)',
      },
      betterNote: {
        en: 'Modulo arithmetic `(head + count) % cap` makes every operation O(1).',
        te: 'Modulo arithmetic ప్రతి operation ను O(1) చేస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Store `head`, `count`, and `cap` in a vector of size `k`. `rear = (head + count - 1) % cap`, and next insert index is `(head + count) % cap`!', te: '`head`, `count`, మరియు `cap` లతో `rear = (head + count - 1) % cap` మరియు insert స్థానం `(head + count) % cap` గా లెక్కించండి!' },
        logic: { en: 'All 6 operations run in O(1) time and O(k) space.', te: 'అన్ని operations O(1) time, O(k) space.' },
        algorithm: ['enQueue: if isFull return false; arr[(head+count)%cap]=val; count++', 'deQueue: if isEmpty return false; head=(head+1)%cap; count--'],
        cppCode: `class MyCircularQueue {
    vector<int> q;
    int head = 0, count = 0, cap;
public:
    MyCircularQueue(int k) : q(k), cap(k) {}
    bool enQueue(int value) {
        if (isFull()) return false;
        q[(head + count) % cap] = value;
        count++;
        return true;
    }
    bool deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % cap;
        count--;
        return true;
    }
    int Front() { return isEmpty() ? -1 : q[head]; }
    int Rear() { return isEmpty() ? -1 : q[(head + count - 1) % cap]; }
    bool isEmpty() { return count == 0; }
    bool isFull() { return count == cap; }
};`,
        codeByLang: {
          cpp: `class MyCircularQueue {
    vector<int> q;
    int head = 0, count = 0, cap;
public:
    MyCircularQueue(int k) : q(k), cap(k) {}
    bool enQueue(int value) {
        if (isFull()) return false;
        q[(head + count) % cap] = value;
        count++;
        return true;
    }
    bool deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % cap;
        count--;
        return true;
    }
    int Front() { return isEmpty() ? -1 : q[head]; }
    int Rear() { return isEmpty() ? -1 : q[(head + count - 1) % cap]; }
    bool isEmpty() { return count == 0; }
    bool isFull() { return count == cap; }
};`,
          java: `class MyCircularQueue {
    private final int[] q;
    private int head = 0, count = 0, cap;
    public MyCircularQueue(int k) { q = new int[k]; cap = k; }
    public boolean enQueue(int v) {
        if (isFull()) return false;
        q[(head + count) % cap] = v; count++; return true;
    }
    public boolean deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % cap; count--; return true;
    }
    public int Front() { return isEmpty() ? -1 : q[head]; }
    public int Rear() { return isEmpty() ? -1 : q[(head + count - 1) % cap]; }
    public boolean isEmpty() { return count == 0; }
    public boolean isFull() { return count == cap; }
}`,
          python: `class MyCircularQueue:
    def __init__(self, k: int):
        self.q, self.head, self.count, self.cap = [0]*k, 0, 0, k
    def enQueue(self, value: int) -> bool:
        if self.isFull(): return False
        self.q[(self.head + self.count) % self.cap] = value
        self.count += 1; return True
    def deQueue(self) -> bool:
        if self.isEmpty(): return False
        self.head = (self.head + 1) % self.cap
        self.count -= 1; return True
    def Front(self) -> int: return -1 if self.isEmpty() else self.q[self.head]
    def Rear(self) -> int: return -1 if self.isEmpty() else self.q[(self.head + self.count - 1) % self.cap]
    def isEmpty(self) -> bool: return self.count == 0
    def isFull(self) -> bool: return self.count == self.cap`,
          javascript: `class MyCircularQueue {
  constructor(k) { this.q = new Array(k); this.head = 0; this.count = 0; this.cap = k; }
  enQueue(v) {
    if (this.isFull()) return false;
    this.q[(this.head + this.count) % this.cap] = v; this.count++; return true;
  }
  deQueue() {
    if (this.isEmpty()) return false;
    this.head = (this.head + 1) % this.cap; this.count--; return true;
  }
  Front() { return this.isEmpty() ? -1 : this.q[this.head]; }
  Rear() { return this.isEmpty() ? -1 : this.q[(this.head + this.count - 1) % this.cap]; }
  isEmpty() { return this.count === 0; }
  isFull() { return this.count === this.cap; }
}`,
        },
        timeComplexity: 'O(1) all ops',
        spaceComplexity: 'O(k)',
        correctnessProof: { en: 'Tracking `count` cleanly distinguishes empty (`count == 0`) from full (`count == cap`) without ambiguity.', te: '`count` ద్వారా empty మరియు full స్థితులను గందరగోళం లేకుండా వేరు చేయవచ్చు.' },
      },
    },
    codeExplanation: [
      { line: 'q[(head + count - 1) % cap]', explanation: { en: 'Computes the exact circular index of the rear element.', te: 'వెనుక element యొక్క circular index ను లెక్కిస్తుంది.' } },
    ],
    dryRun: {
      input: 'k=2, enQueue(1), enQueue(2), deQueue(), enQueue(3)',
      headers: ['Op', 'head', 'count', 'q'],
      rows: [
        ['enQueue(1,2)', '0', '2', '[1, 2]'],
        ['deQueue()', '1', '1', '[1, 2]'],
        ['enQueue(3)', '1', '2', '[3, 2] → Rear=3'],
      ],
      summary: { en: 'Reuses index 0 for 3.', te: 'Index 0 తిరిగి వాడబడింది.' },
    },
    complexity: {
      time: 'O(1)',
      timeReason: { en: 'Direct modulo indexing.', te: 'Modulo indexing O(1).' },
      space: 'O(k)',
      spaceReason: { en: 'Fixed buffer of size k.', te: 'k పరిమాణం గల buffer.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Calling `Front()` or `Rear()` when empty → `-1`.', te: 'ఖాళీగా ఉన్నప్పుడు `-1`.' }],
      commonMistakes: [{ en: 'Confusing empty vs full when using `front == rear` without `count`.', te: '`count` లేకుండా `front == rear` వాడటం.' }],
      observations: [{ en: 'Ring buffers are widely used in OS I/O & audio streaming.', te: 'OS buffers లో వీటిని వాడతారు.' }],
      relatedPatterns: ['Design Circular Deque'],
      followUps: [{ en: 'Extend to Design Circular Deque.', te: 'Circular Deque ను నిర్మించండి.' }],
    },
    relatedProblemIds: ['sq-p2-1', 'sq-p2-2'],
  },

  {
    id: 'sq-p2-4',
    order: 11,
    title: 'Sliding Window Maximum (Monotonic Deque)',
    topicId: 'stack-queues',
    subtopic: 'Phase 2: Queue Fundamentals',
    track: 'striver-a2z',
    difficulty: 'Hard',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
    tags: ['Queue', 'Deque', 'Monotonic Queue', 'Sliding Window'],
    prerequisites: ['stack-queues', 'sliding-window'],
    statement: {
      summary: {
        en: 'Given an integer array `nums` and a sliding window of size `k` moving from left to right, return the maximum value in each window in O(n) time.',
        te: '`nums` array పై `k` పరిమాణం గల sliding window కదులుతున్నప్పుడు, ప్రతి window లోని గరిష్ట విలువను O(n) లో కనుగొనండి.',
      },
      given: { en: 'Array nums and integer k.', te: 'Array nums మరియు k.' },
      find: { en: 'Array of window maximums.', te: 'ప్రతి window గరిష్ట విలువల array.' },
      inputFormat: 'nums = [1,3,-1,-3,5,3,6,7], k = 3',
      outputFormat: '[3,3,5,5,6,7]',
      constraints: ['1 <= nums.length <= 10^5', '1 <= k <= nums.length'],
      examples: [{ input: '[1,3,-1,-3,5,3,6,7], k=3', output: '[3,3,5,5,6,7]', explanation: { en: 'Max of [1,3,-1]=3, [3,-1,-3]=3, [-1,-3,5]=5, etc.', te: 'ప్రతి 3-element window లో గరిష్ట విలువ.' } }],
    },
    approaches: {
      brute: {
        intuition: { en: 'Scan all `k` elements in each window.', te: 'ప్రతి window లో `k` elements ను స్కాన్ చేయండి.' },
        logic: { en: 'O(n · k) nested loop.', te: 'O(n · k) సమయం.' },
        algorithm: ['For i=0..n-k: max over i..i+k-1'],
        cppCode: `vector<int> maxWinBrute(vector<int>& nums, int k) {
    vector<int> ans;
    for (int i = 0; i <= (int)nums.size() - k; i++) {
        ans.push_back(*max_element(nums.begin() + i, nums.begin() + i + k));
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> maxWinBrute(vector<int>& nums, int k) {
    vector<int> ans;
    for (int i = 0; i <= (int)nums.size() - k; i++) {
        ans.push_back(*max_element(nums.begin() + i, nums.begin() + i + k));
    }
    return ans;
}`,
          java: `int[] maxWinBrute(int[] nums, int k) {
    int[] ans = new int[nums.length - k + 1];
    for (int i = 0; i <= nums.length - k; i++) {
        int mx = nums[i];
        for (int j = i; j < i + k; j++) mx = Math.max(mx, nums[j]);
        ans[i] = mx;
    }
    return ans;
}`,
          python: `def max_win_brute(nums: list[int], k: int) -> list[int]:
    return [max(nums[i:i+k]) for i in range(len(nums) - k + 1)]`,
          javascript: `function maxWinBrute(nums, k) {
  const ans = [];
  for (let i = 0; i <= nums.length - k; i++) ans.push(Math.max(...nums.slice(i, i + k)));
  return ans;
}`,
        },
        timeComplexity: 'O(n · k)',
        spaceComplexity: 'O(1)',
      },
      betterNote: {
        en: 'Monotonic Decreasing Deque stores candidate indices in O(n) total time.',
        te: 'Monotonic Decreasing Deque O(n) సమయంలో గరిష్ట విలువలను ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Maintain a `deque<int>` of indices in strictly decreasing order of `nums[idx]`: 1) Pop front if out of window (`dq.front() <= i - k`). 2) Pop back while `nums[dq.back()] <= nums[i]`. 3) Push `i`. Front is the window max!', te: '`deque` లో విలువలు తగ్గుతున్న క్రమంలో indices ఉంచండి: బయటకు వెళ్ళినవి front నుండి, చిన్నవి back నుండి తీసేస్తే, `dq.front()` ఎప్పుడూ window గరిష్ట విలువ అవుతుంది!' },
        logic: { en: 'Each index enters and leaves the deque at most once → O(n).', te: 'ప్రతి index ఒక్కసారి మాత్రమే deque లోకి వస్తుంది/వెళ్తుంది.' },
        algorithm: ['deque<int> dq', 'For i=0..n-1: pop front if <= i-k; pop back while <= nums[i]; push i; if i >= k-1 ans.push(nums[dq.front()])'],
        cppCode: `vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> ans;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}`,
        codeByLang: {
          cpp: `vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> ans;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}`,
          java: `public int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> dq = new ArrayDeque<>();
    int[] ans = new int[nums.length - k + 1];
    for (int i = 0; i < nums.length; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
        dq.offerLast(i);
        if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];
    }
    return ans;
}`,
          python: `from collections import deque
def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    dq, ans = deque(), []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k: dq.popleft()
        while dq and nums[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if i >= k - 1: ans.append(nums[dq[0]])
    return ans`,
          javascript: `function maxSlidingWindow(nums, k) {
  const dq = [], ans = [];
  let head = 0;
  for (let i = 0; i < nums.length; i++) {
    if (head < dq.length && dq[head] <= i - k) head++;
    while (head < dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) ans.push(nums[dq[head]]);
  }
  return ans;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k)',
        correctnessProof: { en: 'Elements smaller than `nums[i]` to its left can never be the max of any future window containing `i`.', te: '`nums[i]` కంటే చిన్న పాత విలువలు భవిష్యత్తులో ఎప్పటికీ గరిష్టం కాలేవు.' },
      },
    },
    codeExplanation: [
      { line: 'if (!dq.empty() && dq.front() <= i - k) dq.pop_front();', explanation: { en: 'Evicts expired index that slid past the left boundary.', te: 'Window దాటి బయటకు వెళ్ళిన index ను తొలగిస్తుంది.' } },
    ],
    dryRun: {
      input: '[1,3,-1,-3,5], k=3',
      headers: ['i', 'dq (vals)', 'Window Max'],
      rows: [
        ['0,1,2', '[3, -1]', '3'],
        ['3', '[3, -1, -3]', '3'],
        ['4', '[5]', '5'],
      ],
      summary: { en: 'Output: [3, 3, 5].', te: 'ఫలితం: [3, 3, 5].' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Each element pushed/popped at most once.', te: 'ప్రతి element గరిష్టంగా ఒక్కసారి push/pop అవుతుంది.' },
      space: 'O(k)',
      spaceReason: { en: 'Deque holds at most k indices.', te: 'Deque లో గరిష్టంగా k indices.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'k = 1 → returns `nums` itself.', te: 'k = 1 అయితే `nums` నే తిరిగి వస్తుంది.' }],
      commonMistakes: [{ en: 'Storing values instead of indices in `dq` (cannot check `<= i - k`!).', te: 'Indices బదులు విలువలు store చేయడం.' }],
      observations: [{ en: 'Also powers Shortest Subarray with Sum at Least K!', te: 'Shortest Subarray with Sum at Least K లో కూడా ఇదే వాడతారు!' }],
      relatedPatterns: ['Shortest Subarray with Sum at Least K', 'Longest Continuous Subarray With Absolute Diff <= Limit'],
      followUps: [{ en: 'Find sliding window minimum.', te: 'Sliding window minimum కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-9-4', 'sq-p4-5'],
  },
];
