import type { Problem } from '../../types/dsa';

export const STRIVER_STEPS_1_TO_4: Problem[] = [
  {
    id: 'a2z-1-1',
    order: 1,
    title: 'Count Digits in a Number',
    topicId: 'basics',
    subtopic: 'Basic Maths',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'TakeUForward',
    sourceUrl: 'https://takeuforward.org/data-structure/count-digits-in-a-number/',
    tags: ['Math', 'Digits'],
    prerequisites: ['basics'],
    statement: {
      summary: {
        en: 'Given a positive integer N, find the total number of digits present in N.',
        te: 'ఒక ధన పూర్ణాంకం N ఇచ్చినప్పుడు, N లో ఉన్న మొత్తం అంకెల (digits) సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'An integer N (N >= 0).', te: 'ఒక పూర్ణాంకం N (N >= 0).' },
      find: { en: 'The count of decimal digits in N.', te: 'N లోని దశాంశ అంకెల సంఖ్య.' },
      inputFormat: 'A single integer N.',
      outputFormat: 'A single integer representing the digit count.',
      constraints: ['0 <= N <= 10^9'],
      examples: [
        {
          input: 'N = 12345',
          output: '5',
          explanation: { en: '12345 has five digits: 1, 2, 3, 4, 5.', te: '12345 లో ఐదు అంకెలు ఉన్నాయి: 1, 2, 3, 4, 5.' },
        },
        {
          input: 'N = 0',
          output: '1',
          explanation: { en: '0 itself has 1 digit.', te: '0 లో 1 అంకె ఉంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: {
          en: 'Repeatedly divide N by 10 until N becomes 0; each division removes the last digit.',
          te: 'N సున్నా అయ్యే వరకు ప్రతిసారి 10 తో భాగించండి; ప్రతి భాగాహారం చివరి అంకెను తొలగిస్తుంది.',
        },
        logic: {
          en: 'Handle N == 0 as 1. Otherwise loop while N > 0, increment counter, and set N = N / 10.',
          te: 'N == 0 అయితే 1 return చేయండి. లేకపోతే N > 0 ఉన్నంతవరకు count పెంచుతూ N /= 10 చేయండి.',
        },
        algorithm: [
          'If n == 0 return 1',
          'Initialize count = 0',
          'While n > 0: count++, n /= 10',
          'Return count',
        ],
        cppCode: `int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}`,
        codeByLang: {
          cpp: `int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}`,
          java: `int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}`,
          python: `def count_digits(n: int) -> int:
    if n == 0:
        return 1
    count = 0
    while n > 0:
        count += 1
        n //= 10
    return count`,
          javascript: `function countDigits(n) {
  if (n === 0) return 1;
  let count = 0;
  while (n > 0) {
    count++;
    n = Math.floor(n / 10);
  }
  return count;
}`,
        },
        timeComplexity: 'O(log10(N))',
        spaceComplexity: 'O(1)',
        limitations: {
          en: 'Requires a loop proportional to number of digits (though at most 10 iterations for 32-bit int).',
          te: 'అంకెల సంఖ్యకు సమానమైన iterations అవసరం.',
        },
      },
      betterNote: {
        en: 'No intermediate approach is needed; the loop is already O(log10 N) and O(1) is achievable with log10.',
        te: 'మధ్యస్థ విధానం అవసరం లేదు; O(log10 N) నుండి నేరుగా O(1) log10 సూత్రానికి వెళ్ళవచ్చు.',
      },
      optimal: {
        intuition: {
          en: 'The base-10 logarithm of N gives the power of 10 just below N; adding 1 yields the exact digit count.',
          te: 'N యొక్క base-10 logarithm విలువకు 1 కలిపితే ఖచ్చితమైన అంకెల సంఖ్య వస్తుంది.',
        },
        logic: {
          en: 'For N > 0, floor(log10(N)) + 1 equals the number of digits. Handle N == 0 explicitly.',
          te: 'N > 0 కు floor(log10(N)) + 1 అంకెల సంఖ్యను ఇస్తుంది. N == 0 కు ప్రత్యేకంగా 1 ఇవ్వండి.',
        },
        algorithm: ['If n == 0 return 1', 'Return (int)log10(n) + 1'],
        cppCode: `#include <cmath>
int countDigitsOptimal(int n) {
    if (n == 0) return 1;
    return static_cast<int>(std::log10(n)) + 1;
}`,
        codeByLang: {
          cpp: `#include <cmath>
int countDigitsOptimal(int n) {
    if (n == 0) return 1;
    return static_cast<int>(std::log10(n)) + 1;
}`,
          java: `int countDigitsOptimal(int n) {
    if (n == 0) return 1;
    return (int) Math.log10(n) + 1;
}`,
          python: `import math
def count_digits_optimal(n: int) -> int:
    if n == 0:
        return 1
    return int(math.log10(n)) + 1`,
          javascript: `function countDigitsOptimal(n) {
  if (n === 0) return 1;
  return Math.floor(Math.log10(n)) + 1;
}`,
        },
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        correctnessProof: {
          en: 'For any k-digit integer N, 10^(k-1) <= N < 10^k, so k-1 <= log10(N) < k, hence floor(log10(N)) + 1 = k.',
          te: 'k అంకెల సంఖ్య N కు 10^(k-1) <= N < 10^k కాబట్టి floor(log10(N)) + 1 = k అవుతుంది.',
        },
      },
    },
    codeExplanation: [
      { line: 'if (n == 0) return 1;', explanation: { en: 'Guards against log10(0) which is undefined (-inf).', te: 'log10(0) నిర్వచించబడదు కాబట్టి n == 0 ను ముందే తనిఖీ చేస్తాము.' } },
      { line: 'static_cast<int>(std::log10(n)) + 1;', explanation: { en: 'Truncates the decimal part of log10(n) and adds 1.', te: 'log10(n) లోని దశాంశ భాగాన్ని తీసివేసి 1 కలుపుతుంది.' } },
    ],
    dryRun: {
      input: 'n = 742 (Iterative)',
      headers: ['Step', 'n (before)', 'count', 'n (after n/=10)'],
      rows: [
        ['1', '742', '1', '74'],
        ['2', '74', '2', '7'],
        ['3', '7', '3', '0 (loop ends)'],
      ],
      summary: { en: 'Loop runs 3 times and returns 3.', te: 'Loop 3 సార్లు తిరిగి 3 return చేస్తుంది.' },
    },
    complexity: {
      time: 'O(1) optimal / O(log10 N) iterative',
      timeReason: { en: 'log10 runs in constant CPU time; iterative division divides by 10 each step.', te: 'log10 స్థిర సమయంలో, division పద్ధతి log10(N) దశల్లో పూర్తవుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Only a single integer variable is used.', te: 'కేవలం ఒకే integer variable వాడబడింది.' },
      bestCase: 'O(1)',
      averageCase: 'O(1)',
      worstCase: 'O(1)',
    },
    interviewPrep: {
      edgeCases: [
        { en: 'N = 0 (must return 1, not 0).', te: 'N = 0 అయినప్పుడు 1 రావాలి.' },
        { en: 'Negative N: take abs((long long)N) first.', te: 'రుణాత్మక సంఖ్యలకు ముందుగా abs() తీసుకోండి.' },
      ],
      commonMistakes: [{ en: 'Calling log10(0) without an early return.', te: 'N = 0 తనిఖీ చేయకుండా log10(0) వాడటం.' }],
      observations: [{ en: 'Dividing by 10 in base-10 is analogous to right-shifting by 1 in base-2.', te: '10 తో భాగించడం binary లో right shift లాంటిది.' }],
      relatedPatterns: ['Digit Extraction', 'Palindrome Number', 'Armstrong Number'],
      followUps: [{ en: 'How to count digits in base B? Use floor(log(N)/log(B)) + 1.', te: 'Base B లో అంకెలు ఎలా లెక్కించాలి?' }],
    },
    relatedProblemIds: ['a2z-1-2'],
  },

  {
    id: 'a2z-1-2',
    order: 2,
    title: 'Check GCD / HCF of Two Numbers',
    topicId: 'basics',
    subtopic: 'Basic Maths',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'TakeUForward',
    sourceUrl: 'https://takeuforward.org/data-structure/find-gcd-of-two-numbers/',
    tags: ['Math', 'Euclidean Algorithm'],
    prerequisites: ['basics'],
    statement: {
      summary: {
        en: 'Given two positive integers a and b, find their Greatest Common Divisor (GCD / HCF).',
        te: 'రెండు ధన పూర్ణాంకాలు a మరియు b ఇచ్చినప్పుడు, వాటి గరిష్ట సామాన్య భాజకం (GCD / HCF) కనుగొనండి.',
      },
      given: { en: 'Two integers a and b.', te: 'రెండు పూర్ణాంకాలు a మరియు b.' },
      find: { en: 'Largest integer that divides both a and b.', te: 'a మరియు b రెండింటినీ నిశ్శేషంగా భాగించే అతి పెద్ద సంఖ్య.' },
      inputFormat: 'Two integers a and b.',
      outputFormat: 'Single integer GCD(a, b).',
      constraints: ['1 <= a, b <= 10^9'],
      examples: [
        {
          input: 'a = 20, b = 15',
          output: '5',
          explanation: { en: 'Divisors of 20: 1,2,4,5,10,20; Divisors of 15: 1,3,5,15. Largest common is 5.', te: '20 మరియు 15 లకు ఉమ్మడి గరిష్ట భాజకం 5.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Check every number from min(a, b) down to 1 until one divides both.', te: 'min(a, b) నుండి 1 వరకు రెండింటినీ భాగించే మొదటి సంఖ్యను వెతకండి.' },
        logic: { en: 'Loop i from min(a, b) down to 1; return the first i where a % i == 0 && b % i == 0.', te: 'a % i == 0 && b % i == 0 అయ్యే మొదటి i ని return చేయండి.' },
        algorithm: ['For i = min(a,b) down to 1', 'If a % i == 0 && b % i == 0 return i'],
        cppCode: `int gcdBrute(int a, int b) {
    for (int i = min(a, b); i >= 1; i--) {
        if (a % i == 0 && b % i == 0) return i;
    }
    return 1;
}`,
        codeByLang: {
          cpp: `int gcdBrute(int a, int b) {
    for (int i = min(a, b); i >= 1; i--) {
        if (a % i == 0 && b % i == 0) return i;
    }
    return 1;
}`,
          java: `int gcdBrute(int a, int b) {
    for (int i = Math.min(a, b); i >= 1; i--) {
        if (a % i == 0 && b % i == 0) return i;
    }
    return 1;
}`,
          python: `def gcd_brute(a: int, b: int) -> int:
    for i in range(min(a, b), 0, -1):
        if a % i == 0 and b % i == 0:
            return i
    return 1`,
          javascript: `function gcdBrute(a, b) {
  for (let i = Math.min(a, b); i >= 1; i--) {
    if (a % i === 0 && b % i === 0) return i;
  }
  return 1;
}`,
        },
        timeComplexity: 'O(min(a, b))',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Too slow when a and b are up to 10^9.', te: '10^9 వంటి పెద్ద సంఖ్యలకు చాలా నెమ్మదిగా ఉంటుంది.' },
      },
      betterNote: {
        en: 'Euclidean algorithm directly jumps from O(min(a, b)) to O(log(min(a, b))).',
        te: 'Euclidean algorithm నేరుగా O(log(min(a, b))) వేగాన్ని ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'GCD(a, b) = GCD(b, a % b). Repeating this shrinks the numbers exponentially.', te: 'GCD(a, b) = GCD(b, a % b) సూత్రంతో సంఖ్యలు వేగంగా తగ్గుతాయి.' },
        logic: { en: 'While b != 0, replace (a, b) with (b, a % b). When b == 0, a is the GCD.', te: 'b != 0 ఉన్నంతవరకు (a, b) ను (b, a % b) తో మార్చండి. చివరికి a సమాధానం.' },
        algorithm: ['While b > 0: rem = a % b; a = b; b = rem', 'Return a'],
        cppCode: `int gcdOptimal(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}`,
        codeByLang: {
          cpp: `int gcdOptimal(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}`,
          java: `int gcdOptimal(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}`,
          python: `def gcd_optimal(a: int, b: int) -> int:
    while b != 0:
        a, b = b, a % b
    return a`,
          javascript: `function gcdOptimal(a, b) {
  while (b !== 0) {
    const rem = a % b;
    a = b;
    b = rem;
  }
  return a;
}`,
        },
        timeComplexity: 'O(log(min(a, b)))',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Any common divisor of a and b also divides a - k*b = a % b.', te: 'a మరియు b లను భాగించే ప్రతి సంఖ్య a % b ను కూడా భాగిస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'while (b != 0)', explanation: { en: 'Continues until remainder becomes 0.', te: 'శేషం 0 అయ్యే వరకు loop నడుస్తుంది.' } },
      { line: 'int rem = a % b; a = b; b = rem;', explanation: { en: 'Shifts (a, b) to (b, a % b).', te: '(a, b) విలువలను (b, a % b) గా మారుస్తుంది.' } },
    ],
    dryRun: {
      input: 'a = 20, b = 15',
      headers: ['Step', 'a', 'b', 'a % b'],
      rows: [
        ['1', '20', '15', '5'],
        ['2', '15', '5', '0'],
        ['3', '5', '0', 'Stop → 5'],
      ],
      summary: { en: 'Returns 5 in 2 iterations.', te: '2 దశల్లో 5 return చేస్తుంది.' },
    },
    complexity: {
      time: 'O(log(min(a, b)))',
      timeReason: { en: 'In every two iterations, the larger number is at least halved.', te: 'ప్రతి రెండు దశల్లో పెద్ద సంఖ్య కనీసం సగానికి తగ్గుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Iterative implementation uses constant memory.', te: 'స్థిరమైన memory మాత్రమే వాడుతుంది.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'One input is 0 → GCD(a, 0) = a.', te: 'ఒక సంఖ్య 0 అయితే రెండవ సంఖ్యే GCD.' }],
      commonMistakes: [{ en: 'Using subtraction `a - b` instead of `%`, which degrades to O(max(a,b)).', te: '`%` బదులు `a - b` వాడటం.' }],
      observations: [{ en: 'LCM(a, b) = (a / GCD(a, b)) * b (divide first to avoid overflow).', te: 'LCM(a, b) = (a / GCD) * b.' }],
      relatedPatterns: ['Euclidean Algorithm', 'LCM', 'Coprime'],
      followUps: [{ en: 'What is C++17 built-in? `std::gcd(a, b)` in `<numeric>`.', te: 'C++17 లో `std::gcd(a, b)` ఉంది.' }],
    },
    relatedProblemIds: ['a2z-1-1'],
  },

  {
    id: 'a2z-2-1',
    order: 1,
    title: 'Merge Sort',
    topicId: 'sorting',
    subtopic: 'Sorting-II',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'TakeUForward',
    sourceUrl: 'https://takeuforward.org/data-structure/merge-sort-algorithm/',
    tags: ['Sorting', 'Divide and Conquer', 'Recursion'],
    prerequisites: ['basics', 'sorting'],
    statement: {
      summary: {
        en: 'Given an array of N integers, sort it in non-decreasing order using the Merge Sort algorithm.',
        te: 'N పూర్ణాంకాలు గల array ఇచ్చినప్పుడు, Merge Sort ఉపయోగించి దానిని ఆరోహణ క్రమంలో (non-decreasing order) అమర్చండి.',
      },
      given: { en: 'An integer array arr of size N.', te: 'N పరిమాణం గల array arr.' },
      find: { en: 'The sorted array in ascending order.', te: 'ఆరోహణ క్రమంలో ఉన్న array.' },
      inputFormat: 'Array arr of length N.',
      outputFormat: 'Sorted array arr.',
      constraints: ['1 <= N <= 10^5', '-10^9 <= arr[i] <= 10^9'],
      examples: [
        {
          input: 'arr = [4, 2, 1, 6, 7]',
          output: '[1, 2, 4, 6, 7]',
          explanation: { en: 'Repeatedly split into halves and merge sorted halves.', te: 'సగానికి విభజించి క్రమంలో కలపడం ద్వారా [1, 2, 4, 6, 7] వస్తుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Selection/Bubble Sort compares pairs in O(n²).', te: 'Selection/Bubble Sort O(n²) లో జతలను పోల్చి sort చేస్తాయి.' },
        logic: { en: 'Nested loops pick minimum and swap.', te: 'Nested loops తో చిన్న విలువను ముందుకు తెస్తాము.' },
        algorithm: ['For i = 0..n-2', 'Find min in i..n-1 and swap with arr[i]'],
        cppCode: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        swap(arr[i], arr[minIdx]);
    }
}`,
        codeByLang: {
          cpp: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        swap(arr[i], arr[minIdx]);
    }
}`,
          java: `void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        int tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp;
    }
}`,
          python: `def selection_sort(arr: list[int]) -> None:
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]`,
          javascript: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'TLE for N = 10^5.', te: 'N = 10^5 కు TLE వస్తుంది.' },
      },
      betterNote: {
        en: 'Divide and Conquer (Merge Sort) directly achieves optimal O(n log n) worst-case comparison sorting.',
        te: 'Merge Sort నేరుగా O(n log n) worst-case సమయాన్ని ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Splitting an array in half until size 1 makes each piece trivially sorted; merging two sorted halves takes linear time.', te: 'ఒక్కో element మిగిలే వరకు విభజించి, రెండు sorted భాగాలను O(n) లో కలపవచ్చు.' },
        logic: { en: 'Recurse on [low..mid] and [mid+1..high], then merge using a temporary vector.', te: '[low..mid] మరియు [mid+1..high] లను sort చేసి temp vector తో కలపండి.' },
        algorithm: ['If low >= high return', 'mid = low + (high - low) / 2', 'mergeSort(low, mid); mergeSort(mid+1, high)', 'merge(low, mid, high)'],
        cppCode: `void merge(vector<int>& arr, int low, int mid, int high) {
    vector<int> temp;
    int left = low, right = mid + 1;
    while (left <= mid && right <= high) {
        if (arr[left] <= arr[right]) temp.push_back(arr[left++]);
        else temp.push_back(arr[right++]);
    }
    while (left <= mid) temp.push_back(arr[left++]);
    while (right <= high) temp.push_back(arr[right++]);
    for (int i = low; i <= high; i++) arr[i] = temp[i - low];
}

void mergeSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
}`,
        codeByLang: {
          cpp: `void merge(vector<int>& arr, int low, int mid, int high) {
    vector<int> temp;
    int left = low, right = mid + 1;
    while (left <= mid && right <= high) {
        if (arr[left] <= arr[right]) temp.push_back(arr[left++]);
        else temp.push_back(arr[right++]);
    }
    while (left <= mid) temp.push_back(arr[left++]);
    while (right <= high) temp.push_back(arr[right++]);
    for (int i = low; i <= high; i++) arr[i] = temp[i - low];
}

void mergeSort(vector<int>& arr, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
}`,
          java: `void merge(int[] arr, int low, int mid, int high) {
    int[] temp = new int[high - low + 1];
    int left = low, right = mid + 1, k = 0;
    while (left <= mid && right <= high) {
        temp[k++] = (arr[left] <= arr[right]) ? arr[left++] : arr[right++];
    }
    while (left <= mid) temp[k++] = arr[left++];
    while (right <= high) temp[k++] = arr[right++];
    System.arraycopy(temp, 0, arr, low, temp.length);
}
void mergeSort(int[] arr, int low, int high) {
    if (low >= high) return;
    int mid = low + (high - low) / 2;
    mergeSort(arr, low, mid);
    mergeSort(arr, mid + 1, high);
    merge(arr, low, mid, high);
}`,
          python: `def merge_sort(arr: list[int], low: int = 0, high: int | None = None) -> None:
    if high is None:
        high = len(arr) - 1
    if low >= high:
        return
    mid = (low + high) // 2
    merge_sort(arr, low, mid)
    merge_sort(arr, mid + 1, high)
    temp = []
    l, r = low, mid + 1
    while l <= mid and r <= high:
        if arr[l] <= arr[r]:
            temp.append(arr[l]); l += 1
        else:
            temp.append(arr[r]); r += 1
    temp.extend(arr[l:mid+1])
    temp.extend(arr[r:high+1])
    arr[low:high+1] = temp`,
          javascript: `function mergeSort(arr, low = 0, high = arr.length - 1) {
  if (low >= high) return;
  const mid = Math.floor((low + high) / 2);
  mergeSort(arr, low, mid);
  mergeSort(arr, mid + 1, high);
  const temp = [];
  let l = low, r = mid + 1;
  while (l <= mid && r <= high) {
    temp.push(arr[l] <= arr[r] ? arr[l++] : arr[r++]);
  }
  while (l <= mid) temp.push(arr[l++]);
  while (r <= high) temp.push(arr[r++]);
  for (let i = low; i <= high; i++) arr[i] = temp[i - low];
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'By induction, if both halves are sorted, the two-pointer merge places the smallest remaining element next.', te: 'రెండు భాగాలు sorted గా ఉంటే, two-pointer merge సరైన క్రమంలో కలుపుతుంది.' },
      },
    },
    codeExplanation: [
      { line: 'if (arr[left] <= arr[right])', explanation: { en: 'Using `<=` preserves stability for equal elements.', te: '`<=` వాడటం వల్ల సమాన elements క్రమం మారదు (stable).' } },
      { line: 'arr[i] = temp[i - low];', explanation: { en: 'Copies merged elements back into original slice.', te: 'కలిపిన elements ను తిరిగి అసలు array లో ఉంచుతుంది.' } },
    ],
    dryRun: {
      input: 'arr = [4, 2, 1, 6]',
      headers: ['Call', 'Left Half', 'Right Half', 'Merged'],
      rows: [
        ['[0..1]', '[4]', '[2]', '[2, 4]'],
        ['[2..3]', '[1]', '[6]', '[1, 6]'],
        ['[0..3]', '[2, 4]', '[1, 6]', '[1, 2, 4, 6]'],
      ],
      summary: { en: 'Recursively merges bottom-up to [1, 2, 4, 6].', te: 'క్రింది నుండి పైకి కలుపుతూ [1, 2, 4, 6] వస్తుంది.' },
    },
    complexity: {
      time: 'O(n log n)',
      timeReason: { en: 'log₂(n) levels of recursion, each doing O(n) total merge work.', te: 'log₂(n) స్థాయిలు, ప్రతి స్థాయిలో O(n) పని.' },
      space: 'O(n)',
      spaceReason: { en: 'Temporary buffer of size up to n during merge.', te: 'Merge సమయంలో n పరిమాణం గల temp array.' },
      bestCase: 'O(n log n)',
      averageCase: 'O(n log n)',
      worstCase: 'O(n log n)',
    },
    interviewPrep: {
      edgeCases: [{ en: 'Empty or single-element array.', te: 'ఖాళీ లేదా ఒకే element ఉన్న array.' }],
      commonMistakes: [{ en: 'Using `arr[i] = temp[i]` instead of `temp[i - low]`.', te: '`temp[i - low]` కు బదులు `temp[i]` రాయడం.' }],
      observations: [{ en: 'Merge sort is preferred for sorting Linked Lists (O(1) extra space).', te: 'Linked Lists ను sort చేయడానికి Merge Sort ఉత్తమం.' }],
      relatedPatterns: ['Count Inversions', 'Reverse Pairs', 'External Sorting'],
      followUps: [{ en: 'Can Merge Sort be done in-place? Yes with O(1) space but complex block-merging.', te: 'In-place Merge Sort సాధ్యమేనా?' }],
    },
    relatedProblemIds: ['a2z-3-1', 'a2z-3-3'],
  },

  {
    id: 'a2z-3-1',
    order: 1,
    title: 'Largest Element in an Array',
    topicId: 'arrays',
    subtopic: 'Easy',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'TakeUForward',
    sourceUrl: 'https://takeuforward.org/data-structure/find-the-largest-element-in-an-array/',
    tags: ['Arrays', 'Traversal'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an array of N integers, find and return the largest element in the array.',
        te: 'N పూర్ణాంకాలు గల array ఇచ్చినప్పుడు, అందులోని అతి పెద్ద సంఖ్యను కనుగొనండి.',
      },
      given: { en: 'Non-empty integer array arr of size N.', te: 'N పరిమాణం గల array arr.' },
      find: { en: 'The maximum value among all elements.', te: 'అన్ని elements లో గరిష్ట విలువ.' },
      inputFormat: 'Array arr of N integers.',
      outputFormat: 'Single integer: maximum element.',
      constraints: ['1 <= N <= 10^5', '-10^9 <= arr[i] <= 10^9'],
      examples: [
        {
          input: 'arr = [2, 5, 1, 3, 0]',
          output: '5',
          explanation: { en: '5 is greater than all other elements.', te: 'మిగతా అన్ని సంఖ్యల కంటే 5 పెద్దది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Sort the array and pick the last element.', te: 'Array ను sort చేసి చివరి element తీసుకోండి.' },
        logic: { en: 'Call std::sort and return arr[n - 1].', te: 'std::sort చేసి arr[n - 1] return చేయండి.' },
        algorithm: ['sort(arr.begin(), arr.end())', 'return arr.back()'],
        cppCode: `int largestBrute(vector<int> arr) {
    sort(arr.begin(), arr.end());
    return arr.back();
}`,
        codeByLang: {
          cpp: `int largestBrute(vector<int> arr) {
    sort(arr.begin(), arr.end());
    return arr.back();
}`,
          java: `int largestBrute(int[] arr) {
    Arrays.sort(arr);
    return arr[arr.length - 1];
}`,
          python: `def largest_brute(arr: list[int]) -> int:
    return sorted(arr)[-1]`,
          javascript: `function largestBrute(arr) {
  return [...arr].sort((a, b) => a - b)[arr.length - 1];
}`,
        },
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Unnecessary O(n log n) sorting just to find one maximum.', te: 'ఒకే గరిష్ట విలువ కోసం O(n log n) sorting అవసరం లేదు.' },
      },
      betterNote: {
        en: 'A single linear scan directly achieves the optimal O(n) lower bound.',
        te: 'ఒకే linear scan నేరుగా O(n) optimal ఫలితాన్ని ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Track the running maximum `maxi` initialized to `arr[0]` while scanning left to right.', te: '`maxi = arr[0]` తో మొదలుపెట్టి ప్రతి element తో పోల్చుతూ అప్‌డేట్ చేయండి.' },
        logic: { en: 'Iterate i from 1 to n-1; if `arr[i] > maxi`, update `maxi = arr[i]`.', te: 'i = 1 నుండి n-1 వరకు `arr[i] > maxi` అయితే `maxi = arr[i]` చేయండి.' },
        algorithm: ['maxi = arr[0]', 'For i = 1..n-1: maxi = max(maxi, arr[i])', 'Return maxi'],
        cppCode: `int maxElement(vector<int>& arr) {
    int maxi = arr[0];
    for (int i = 1; i < (int)arr.size(); i++) {
        maxi = max(maxi, arr[i]);
    }
    return maxi;
}`,
        codeByLang: {
          cpp: `int maxElement(vector<int>& arr) {
    int maxi = arr[0];
    for (int i = 1; i < (int)arr.size(); i++) {
        maxi = max(maxi, arr[i]);
    }
    return maxi;
}`,
          java: `int maxElement(int[] arr) {
    int maxi = arr[0];
    for (int i = 1; i < arr.length; i++) {
        maxi = Math.max(maxi, arr[i]);
    }
    return maxi;
}`,
          python: `def max_element(arr: list[int]) -> int:
    maxi = arr[0]
    for i in range(1, len(arr)):
        if arr[i] > maxi:
            maxi = arr[i]
    return maxi`,
          javascript: `function maxElement(arr) {
  let maxi = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > maxi) maxi = arr[i];
  }
  return maxi;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Every element is compared at least once; `maxi` always holds the max of prefix `arr[0..i]`.', te: 'ప్రతి element పోల్చబడుతుంది కాబట్టి చివరలో గరిష్ట విలువ ఖచ్చితంగా వస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'int maxElement(vector<int>& arr)', explanation: { en: 'Passes vector by reference (&) to avoid copying.', te: 'Copy కాకుండా reference (&) ద్వారా vector ను పంపుతుంది.' } },
      { line: 'int maxi = arr[0];', explanation: { en: 'Initializes with first element (works even when all elements are negative).', te: 'అన్ని సంఖ్యలు negative గా ఉన్నా పనిచేయడానికి `arr[0]` తో మొదలుపెడతాము.' } },
      { line: 'maxi = max(maxi, arr[i]);', explanation: { en: 'Updates `maxi` whenever a larger value is seen.', te: 'పెద్ద విలువ కనిపించినప్పుడు `maxi` ని మారుస్తుంది.' } },
    ],
    dryRun: {
      input: 'arr = [2, 5, 1, 3, 0]',
      headers: ['i', 'arr[i]', 'maxi (before)', 'maxi (after)'],
      rows: [
        ['init', '-', '-', '2'],
        ['1', '5', '2', '5'],
        ['2', '1', '5', '5'],
        ['3', '3', '5', '5'],
        ['4', '0', '5', '5'],
      ],
      summary: { en: 'Final maxi = 5.', te: 'చివరి సమాధానం 5.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single pass over n-1 elements; impossible to beat Ω(n) on unsorted array.', te: 'ఒకేసారి అన్ని elements చూడాలి కాబట్టి O(n).' },
      space: 'O(1)',
      spaceReason: { en: 'Only one integer variable `maxi` is allocated.', te: 'కేవలం `maxi` variable మాత్రమే వాడబడింది.' },
      bestCase: 'O(n)',
      averageCase: 'O(n)',
      worstCase: 'O(n)',
    },
    interviewPrep: {
      edgeCases: [{ en: 'All negative numbers (never initialize `maxi = 0`!).', te: 'అన్నీ negative సంఖ్యలు ఉన్నప్పుడు `maxi = 0` అని పెట్టకూడదు.' }],
      commonMistakes: [{ en: 'Initializing `maxi = 0` instead of `arr[0]` or `INT_MIN`.', te: '`maxi = 0` తో initialize చేయడం.' }],
      observations: [{ en: 'STL equivalent: `*max_element(arr.begin(), arr.end())`.', te: 'STL లో `*max_element` వాడవచ్చు.' }],
      relatedPatterns: ['Second Largest Element', 'Running Max'],
      followUps: [{ en: 'Find Second Largest without sorting in one pass.', te: 'ఒకే pass లో Second Largest కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-3-2', 'a2z-3-3'],
  },

  {
    id: 'a2z-3-2',
    order: 2,
    title: 'Two Sum',
    topicId: 'arrays',
    subtopic: 'Medium',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/two-sum/',
    tags: ['Arrays', 'Hashing', 'Two Pointers'],
    prerequisites: ['basics', 'arrays'],
    statement: {
      summary: {
        en: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.',
        te: 'పూర్ణాంకాల array nums మరియు target ఇచ్చినప్పుడు, వాటి మొత్తం target కు సమానమయ్యే రెండు సంఖ్యల indices ను కనుగొనండి.',
      },
      given: { en: 'Integer array nums and integer target.', te: 'Array nums మరియు target.' },
      find: { en: 'Indices [i, j] with i != j and nums[i] + nums[j] == target.', te: 'nums[i] + nums[j] == target అయ్యే indices [i, j].' },
      inputFormat: 'nums = [2, 7, 11, 15], target = 9',
      outputFormat: '[0, 1]',
      constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9'],
      examples: [
        {
          input: 'nums = [2, 7, 11, 15], target = 9',
          output: '[0, 1]',
          explanation: { en: 'nums[0] + nums[1] = 2 + 7 = 9.', te: '2 + 7 = 9 కాబట్టి [0, 1].' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Try every pair (i, j) with i < j.', te: 'ప్రతి జత (i, j) ను పరీక్షించండి.' },
        logic: { en: 'Two nested loops check if nums[i] + nums[j] == target.', te: 'రెండు nested loops తో nums[i] + nums[j] == target తనిఖీ చేయండి.' },
        algorithm: ['For i = 0..n-1', 'For j = i+1..n-1: if nums[i]+nums[j]==target return {i, j}'],
        cppCode: `vector<int> twoSumBrute(vector<int>& nums, int target) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[i] + nums[j] == target) return {i, j};
        }
    }
    return {};
}`,
        codeByLang: {
          cpp: `vector<int> twoSumBrute(vector<int>& nums, int target) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[i] + nums[j] == target) return {i, j};
        }
    }
    return {};
}`,
          java: `int[] twoSumBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++)
        for (int j = i + 1; j < nums.length; j++)
            if (nums[i] + nums[j] == target) return new int[]{i, j};
    return new int[]{};
}`,
          python: `def two_sum_brute(nums: list[int], target: int) -> list[int]:
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`,
          javascript: `function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
}`,
        },
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Quadratic time for large arrays.', te: 'పెద్ద arrays కు O(n²) నెమ్మదిగా ఉంటుంది.' },
      },
      better: {
        intuition: { en: 'Sort pairs of (value, originalIndex) and use Two Pointers.', te: '(value, index) జతలను sort చేసి Two Pointers వాడండి.' },
        logic: { en: 'Left at 0, right at n-1; move left++ if sum < target, right-- if sum > target.', te: 'sum < target అయితే left++, sum > target అయితే right--.' },
        algorithm: ['Store (nums[i], i)', 'Sort by value', 'Two-pointer scan'],
        cppCode: `vector<int> twoSumTwoPointer(vector<int>& nums, int target) {
    vector<pair<int,int>> arr;
    for (int i = 0; i < (int)nums.size(); i++) arr.push_back({nums[i], i});
    sort(arr.begin(), arr.end());
    int l = 0, r = (int)arr.size() - 1;
    while (l < r) {
        int s = arr[l].first + arr[r].first;
        if (s == target) return {arr[l].second, arr[r].second};
        if (s < target) l++; else r--;
    }
    return {};
}`,
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
      },
      optimal: {
        intuition: { en: 'For each `x = nums[i]`, we only need to check if `target - x` has already been seen!', te: 'ప్రతి `x` కు `target - x` ఇదివరకే వచ్చిందా అని Hash Map లో O(1) లో చూడవచ్చు.' },
        logic: { en: 'Maintain `unordered_map<int, int> seen` mapping value → index. Check `target - nums[i]` before inserting `nums[i]`.', te: '`seen` map లో `target - nums[i]` ఉంటే వెంటనే indices return చేయండి.' },
        algorithm: ['For i = 0..n-1', 'need = target - nums[i]', 'If need in seen: return {seen[need], i}', 'seen[nums[i]] = i'],
        cppCode: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
        codeByLang: {
          cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
          java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
          python: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
          javascript: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        correctnessProof: { en: 'When visiting the second element `j` of the valid pair `(i, j)`, element `i` is guaranteed to already be in `seen`.', te: 'రెండవ element `j` వద్దకు వచ్చినప్పుడు మొదటి element `i` ఖచ్చితంగా `seen` లో ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'int need = target - nums[i];', explanation: { en: 'Computes the exact complement required.', te: 'కావాల్సిన రెండవ సంఖ్యను లెక్కిస్తుంది.' } },
      { line: 'if (seen.count(need))', explanation: { en: 'O(1) average lookup in hash table.', te: 'Hash table లో O(1) సగటు సమయంలో వెతుకుతుంది.' } },
    ],
    dryRun: {
      input: 'nums = [2, 7, 11, 15], target = 9',
      headers: ['i', 'nums[i]', 'need', 'seen (before)', 'Action'],
      rows: [
        ['0', '2', '7', '{}', 'Insert 2→0'],
        ['1', '7', '2', '{2:0}', 'Found 2! Return [0, 1]'],
      ],
      summary: { en: 'Finds [0, 1] on the second element.', te: 'రెండవ దశలోనే [0, 1] దొరుకుతుంది.' },
    },
    complexity: {
      time: 'O(n) average',
      timeReason: { en: 'Single pass with O(1) average hash map lookup per element.', te: 'ప్రతి element కు O(1) hash lookup తో ఒకే pass.' },
      space: 'O(n)',
      spaceReason: { en: 'Hash map stores up to n elements in the worst case.', te: 'గరిష్టంగా n elements map లో ఉంటాయి.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'Same value twice (e.g., `[3, 3], target = 6`): check `seen` BEFORE inserting `nums[i]`.', te: '`[3, 3], target = 6` లాంటి వాటికి insert చేయకముందే check చేయాలి.' }],
      commonMistakes: [{ en: 'Inserting `nums[i]` before checking `need` (reuses the same index).', te: 'Check చేయకముందే `nums[i]` ను map లో వేయడం.' }],
      observations: [{ en: 'If array is already sorted and only yes/no or 1-based indices are needed, Two Pointers uses O(1) space.', te: 'Array ముందే sorted అయితే Two Pointers O(1) space లో పనిచేస్తుంది.' }],
      relatedPatterns: ['3Sum', '4Sum', 'Subarray Sum Equals K'],
      followUps: [{ en: 'Return all unique pairs summing to target.', te: 'అన్ని unique జతలను కనుగొనండి.' }],
    },
    relatedProblemIds: ['a2z-3-3', 'a2z-3-1'],
  },

  {
    id: 'a2z-3-3',
    order: 3,
    title: 'Maximum Subarray (Kadane’s Algorithm)',
    topicId: 'arrays',
    subtopic: 'Medium',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/maximum-subarray/',
    tags: ['Arrays', 'Kadane', 'DP'],
    prerequisites: ['arrays'],
    statement: {
      summary: {
        en: 'Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.',
        te: 'పూర్ణాంకాల array nums ఇచ్చినప్పుడు, గరిష్ట మొత్తం (largest sum) వచ్చే వరుస subarray మొత్తాన్ని కనుగొనండి.',
      },
      given: { en: 'Array nums of length N (may contain negatives).', te: 'N పొడవు గల array nums.' },
      find: { en: 'Maximum possible sum of any non-empty contiguous subarray.', te: 'ఖాళీ కాని వరుస subarray యొక్క గరిష్ట మొత్తం.' },
      inputFormat: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
      outputFormat: '6',
      constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
      examples: [
        {
          input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
          output: '6',
          explanation: { en: 'Subarray [4, -1, 2, 1] has the largest sum = 6.', te: '[4, -1, 2, 1] subarray మొత్తం 6.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Compute sum of every subarray [i..j].', te: 'ప్రతి subarray [i..j] మొత్తాన్ని లెక్కించండి.' },
        logic: { en: 'Two loops for i and j, maintaining running sum from i to j.', te: 'రెండు loops తో i నుండి j వరకు sum లెక్కించండి.' },
        algorithm: ['maxSum = -INF', 'For i=0..n-1: sum=0; For j=i..n-1: sum+=nums[j], maxSum=max(maxSum,sum)'],
        cppCode: `int maxSubArrayBrute(vector<int>& nums) {
    int n = nums.size(), best = INT_MIN;
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            best = max(best, sum);
        }
    }
    return best;
}`,
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'TLE for N = 10^5.', te: 'N = 10^5 కు TLE వస్తుంది.' },
      },
      betterNote: {
        en: 'Kadane’s Algorithm directly optimizes this to O(n) time and O(1) space.',
        te: 'Kadane’s Algorithm నేరుగా O(n) time మరియు O(1) space ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'If the running sum before index `i` becomes negative, carrying it forward only hurts `nums[i]`—so drop it and start fresh at `nums[i]`!', te: 'ముందున్న sum negative అయితే దాన్ని వదిలేసి `nums[i]` నుండి కొత్తగా మొదలుపెట్టడం మంచిది.' },
        logic: { en: '`curr = max(nums[i], curr + nums[i])`, `best = max(best, curr)`.', te: '`curr = max(nums[i], curr + nums[i])`, `best = max(best, curr)`.' },
        algorithm: ['curr = nums[0], best = nums[0]', 'For i = 1..n-1: curr = max(nums[i], curr + nums[i]); best = max(best, curr)', 'Return best'],
        cppCode: `int maxSubArray(vector<int>& nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}`,
        codeByLang: {
          cpp: `int maxSubArray(vector<int>& nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}`,
          java: `public int maxSubArray(int[] nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        curr = Math.max(nums[i], curr + nums[i]);
        best = Math.max(best, curr);
    }
    return best;
}`,
          python: `def maxSubArray(nums: list[int]) -> int:
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
          javascript: `function maxSubArray(nums) {
  let curr = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}`,
        },
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: '`curr` equals the maximum sum of any subarray ending at index `i`.', te: 'ప్రతి index `i` వద్ద ముగిసే గరిష్ట subarray sum `curr` లో ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'curr = max(nums[i], curr + nums[i]);', explanation: { en: 'Chooses between starting a new subarray or extending the current one.', te: 'కొత్త subarray మొదలుపెట్టాలా లేక పాతదాన్ని పెంచాలా అని ఎంచుకుంటుంది.' } },
    ],
    dryRun: {
      input: 'nums = [-2, 1, -3, 4, -1, 2, 1]',
      headers: ['i', 'nums[i]', 'curr', 'best'],
      rows: [
        ['0', '-2', '-2', '-2'],
        ['1', '1', '1', '1'],
        ['2', '-3', '-2', '1'],
        ['3', '4', '4', '4'],
        ['4', '-1', '3', '4'],
        ['5', '2', '5', '5'],
        ['6', '1', '6', '6'],
      ],
      summary: { en: 'Maximum subarray sum is 6.', te: 'గరిష్ట మొత్తం 6.' },
    },
    complexity: {
      time: 'O(n)',
      timeReason: { en: 'Single linear pass.', te: 'ఒకే linear pass.' },
      space: 'O(1)',
      spaceReason: { en: 'Only two integer variables.', te: 'రెండు variables మాత్రమే.' },
    },
    interviewPrep: {
      edgeCases: [{ en: 'All negative elements (e.g. `[-5, -2, -9]` → `-2`).', te: 'అన్నీ negative సంఖ్యలు ఉన్నప్పుడు `-2` రావాలి.' }],
      commonMistakes: [{ en: 'Resetting `best` to 0 when all numbers are negative.', te: 'అన్నీ negative ఉన్నప్పుడు `best = 0` return చేయడం.' }],
      observations: [{ en: 'To also print the subarray indices, track `start` whenever `curr` resets to `nums[i]`.', te: 'Subarray indices కూడా కావాలంటే `start` track చేయవచ్చు.' }],
      relatedPatterns: ['Maximum Product Subarray', 'Circular Subarray Sum'],
      followUps: [{ en: 'What if the array is circular? Max(Kadane, TotalSum - MinKadane).', te: 'Circular array అయితే ఎలా చేయాలి?' }],
    },
    relatedProblemIds: ['a2z-3-2', 'a2z-3-1'],
  },

  {
    id: 'a2z-4-1',
    order: 1,
    title: 'Binary Search to Find X in Sorted Array',
    topicId: 'binary-search',
    subtopic: 'BS on 1D Arrays',
    track: 'striver-a2z',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/binary-search/',
    tags: ['Binary Search', 'Arrays'],
    prerequisites: ['binary-search'],
    statement: {
      summary: {
        en: 'Given a sorted array of distinct integers nums and a target value, return the index of target if found, or -1 otherwise.',
        te: 'Sorted array nums మరియు target ఇచ్చినప్పుడు, target ఉన్న index ను కనుగొనండి; లేకపోతే -1 return చేయండి.',
      },
      given: { en: 'Sorted integer array nums and integer target.', te: 'Sorted array nums మరియు target.' },
      find: { en: 'Index of target or -1.', te: 'target యొక్క index లేదా -1.' },
      inputFormat: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
      outputFormat: '4',
      constraints: ['1 <= nums.length <= 10^4', 'nums is strictly increasing'],
      examples: [
        {
          input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
          output: '4',
          explanation: { en: '9 exists at index 4.', te: '9 అనేది index 4 వద్ద ఉంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Scan from index 0 to n-1.', te: '0 నుండి n-1 వరకు వరుసగా వెతకండి.' },
        logic: { en: 'Compare each element with target.', te: 'ప్రతి element ను target తో పోల్చండి.' },
        algorithm: ['For i = 0..n-1: if nums[i] == target return i', 'Return -1'],
        cppCode: `int linearSearch(vector<int>& nums, int target) {
    for (int i = 0; i < (int)nums.size(); i++)
        if (nums[i] == target) return i;
    return -1;
}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        limitations: { en: 'Ignores the sorted property.', te: 'Sorted నియమాన్ని ఉపయోగించుకోదు.' },
      },
      betterNote: {
        en: 'Binary Search directly halves the search space to O(log n).',
        te: 'Binary Search నేరుగా O(log n) ఇస్తుంది.',
      },
      optimal: {
        intuition: { en: 'Check the middle element; if target is smaller, discard right half, else discard left half.', te: 'మధ్య element తో పోల్చి ఒక సగాన్ని వదిలేయండి.' },
        logic: { en: 'Maintain `low = 0, high = n - 1` while `low <= high`.', te: '`low <= high` ఉన్నంతవరకు `mid` తో పోల్చి `low` లేదా `high` మార్చండి.' },
        algorithm: ['low = 0, high = n - 1', 'While low <= high: mid = low + (high - low)/2', 'Compare nums[mid] with target'],
        cppCode: `int search(vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
        codeByLang: {
          cpp: `int search(vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
          java: `public int search(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
          python: `def search(nums: list[int], target: int) -> int:
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
          javascript: `function search(nums, target) {
  let low = 0, high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
        },
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'If target exists, it always lies within `[low, high]` by sortedness invariant.', te: 'target ఉంటే ఎల్లప్పుడూ `[low, high]` మధ్యలోనే ఉంటుంది.' },
      },
    },
    codeExplanation: [
      { line: 'int mid = low + (high - low) / 2;', explanation: { en: 'Overflow-safe midpoint calculation.', te: 'Overflow రాకుండా మధ్య స్థానం లెక్కిస్తుంది.' } },
    ],
    dryRun: {
      input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
      headers: ['low', 'high', 'mid', 'nums[mid]', 'Decision'],
      rows: [
        ['0', '5', '2', '3', '3 < 9 → low = 3'],
        ['3', '5', '4', '9', '9 == 9 → return 4'],
      ],
      summary: { en: 'Found at index 4 in 2 steps.', te: '2 దశల్లో index 4 దొరికింది.' },
    },
    complexity: {
      time: 'O(log n)',
      timeReason: { en: 'Search interval halves on every comparison.', te: 'ప్రతి పోలికలో పరిధి సగానికి తగ్గుతుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Constant number of pointer variables.', te: 'స్థిర variables మాత్రమే.' },
      bestCase: 'O(1)',
      averageCase: 'O(log n)',
      worstCase: 'O(log n)',
    },
    interviewPrep: {
      edgeCases: [{ en: 'Target smaller than all or larger than all elements.', te: 'Target అన్నిటికంటే చిన్నది లేదా పెద్దది కావడం.' }],
      commonMistakes: [{ en: 'Using `low < high` with `return -1` (misses single-element match).', te: '`low < high` వాడటం వల్ల చివరి element మిస్ కావడం.' }],
      observations: [{ en: 'Foundation for Lower Bound, Upper Bound, and BS on Answers.', te: 'Lower Bound మరియు BS on Answers కు పునాది.' }],
      relatedPatterns: ['Lower Bound', 'Search in Rotated Sorted Array'],
      followUps: [{ en: 'How to find the first occurrence if duplicates exist?', te: 'Duplicates ఉంటే మొదటి స్థానం ఎలా కనుగొనాలి?' }],
    },
    relatedProblemIds: ['a2z-4-2'],
  },

  {
    id: 'a2z-4-2',
    order: 2,
    title: 'Koko Eating Bananas',
    topicId: 'binary-search',
    subtopic: 'BS on Answers',
    track: 'striver-a2z',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
    tags: ['Binary Search', 'BS on Answers'],
    prerequisites: ['binary-search'],
    statement: {
      summary: {
        en: 'Koko has piles of bananas and H hours. Find the minimum integer eating speed K (bananas/hour) so she can finish all piles within H hours.',
        te: 'Koko వద్ద అరటిపండ్ల కుప్పలు మరియు H గంటలు ఉన్నాయి. H గంటల్లో అన్నింటినీ తినడానికి కావాల్సిన కనిష్ట వేగం K ను కనుగొనండి.',
      },
      given: { en: 'Array piles and integer H.', te: 'Array piles మరియు H.' },
      find: { en: 'Minimum integer K >= 1.', te: 'కనిష్ట పూర్ణాంకం K >= 1.' },
      inputFormat: 'piles = [3, 6, 7, 11], H = 8',
      outputFormat: '4',
      constraints: ['1 <= piles.length <= 10^4', 'piles.length <= H <= 10^9'],
      examples: [
        {
          input: 'piles = [3, 6, 7, 11], H = 8',
          output: '4',
          explanation: { en: 'At K=4: ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8 hours.', te: 'K=4 వద్ద 1+2+2+3 = 8 గంటలు పడుతుంది.' },
        },
      ],
    },
    approaches: {
      brute: {
        intuition: { en: 'Test K = 1, 2, 3, ... up to max(piles) and return the first K that works.', te: 'K = 1 నుండి max(piles) వరకు పరీక్షించండి.' },
        logic: { en: 'For each K, sum ceil(pile / K) and check if <= H.', te: 'ప్రతి K కు పట్టే గంటలు <= H అవునో కాదో చూడండి.' },
        algorithm: ['For K = 1..max(piles)', 'If totalHours(K) <= H return K'],
        cppCode: `int minEatingSpeedBrute(vector<int>& piles, int h) {
    int mx = *max_element(piles.begin(), piles.end());
    for (int k = 1; k <= mx; k++) {
        long long hrs = 0;
        for (int p : piles) hrs += (p + k - 1) / k;
        if (hrs <= h) return k;
    }
    return mx;
}`,
        timeComplexity: 'O(N · max(piles))',
        spaceComplexity: 'O(1)',
        limitations: { en: 'TLE when max(piles) = 10^9.', te: 'max(piles) = 10^9 అయినప్పుడు TLE వస్తుంది.' },
      },
      betterNote: {
        en: 'Because feasibility is monotonic in K, Binary Search on [1, max(piles)] is optimal.',
        te: 'K పెరిగేకొద్దీ సమయం తగ్గుతుంది (monotonic) కాబట్టి Binary Search optimal.',
      },
      optimal: {
        intuition: { en: 'If speed K works, any speed > K also works. Binary search the smallest valid K in [1, max(piles)].', te: 'K వేగం సరిపోతే అంతకంటే ఎక్కువ వేగం కూడా సరిపోతుంది. కాబట్టి [1, max(piles)] పై Binary Search చేయండి.' },
        logic: { en: 'Compute `hours` using `(p + mid - 1) / mid` with `long long`. If `hours <= h`, record `ans = mid` and search left (`high = mid - 1`), else `low = mid + 1`.', te: '`hours <= h` అయితే `ans = mid` ఉంచి ఎడమవైపు వెతకండి.' },
        algorithm: ['low = 1, high = max(piles), ans = high', 'While low <= high: check hours for mid', 'If hours <= h: ans = mid, high = mid - 1; else low = mid + 1'],
        cppCode: `int minEatingSpeed(vector<int>& piles, int h) {
    int low = 1, high = *max_element(piles.begin(), piles.end());
    int ans = high;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        long long hrs = 0;
        for (int p : piles) hrs += (p + mid - 1LL) / mid;
        if (hrs <= h) {
            ans = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}`,
        codeByLang: {
          cpp: `int minEatingSpeed(vector<int>& piles, int h) {
    int low = 1, high = *max_element(piles.begin(), piles.end());
    int ans = high;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        long long hrs = 0;
        for (int p : piles) hrs += (p + mid - 1LL) / mid;
        if (hrs <= h) {
            ans = mid;
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}`,
          java: `public int minEatingSpeed(int[] piles, int h) {
    int low = 1, high = 0;
    for (int p : piles) high = Math.max(high, p);
    int ans = high;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        long hrs = 0;
        for (int p : piles) hrs += (p + (long) mid - 1) / mid;
        if (hrs <= h) { ans = mid; high = mid - 1; }
        else low = mid + 1;
    }
    return ans;
}`,
          python: `def minEatingSpeed(piles: list[int], h: int) -> int:
    low, high = 1, max(piles)
    ans = high
    while low <= high:
        mid = (low + high) // 2
        hrs = sum((p + mid - 1) // mid for p in piles)
        if hrs <= h:
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans`,
          javascript: `function minEatingSpeed(piles, h) {
  let low = 1, high = Math.max(...piles), ans = high;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    let hrs = 0;
    for (const p of piles) hrs += Math.ceil(p / mid);
    if (hrs <= h) { ans = mid; high = mid - 1; }
    else low = mid + 1;
  }
  return ans;
}`,
        },
        timeComplexity: 'O(N log(max(piles)))',
        spaceComplexity: 'O(1)',
        correctnessProof: { en: 'Total hours `f(K)` is monotonically non-increasing with K.', te: 'K పెరిగేకొద్దీ `f(K)` తగ్గుతూ ఉంటుంది కాబట్టి Binary Search ఖచ్చితమైన కనిష్ట K ని ఇస్తుంది.' },
      },
    },
    codeExplanation: [
      { line: 'hrs += (p + mid - 1LL) / mid;', explanation: { en: 'Integer ceiling division without floating-point precision errors, using `long long`.', te: 'Floating-point తప్పులు లేకుండా integer ceiling division చేస్తుంది.' } },
    ],
    dryRun: {
      input: 'piles = [3, 6, 7, 11], h = 8',
      headers: ['low', 'high', 'mid', 'hrs', 'Action'],
      rows: [
        ['1', '11', '6', '1+1+2+2 = 6 <= 8', 'ans=6, high=5'],
        ['1', '5', '3', '1+2+3+4 = 10 > 8', 'low=4'],
        ['4', '5', '4', '1+2+2+3 = 8 <= 8', 'ans=4, high=3 (stop)'],
      ],
      summary: { en: 'Minimum speed K = 4.', te: 'కనిష్ట వేగం K = 4.' },
    },
    complexity: {
      time: 'O(N log(max(piles)))',
      timeReason: { en: 'Binary search takes log(max(piles)) iterations, each scanning N piles.', te: 'Binary search log(max) సార్లు N piles ను స్కాన్ చేస్తుంది.' },
      space: 'O(1)',
      spaceReason: { en: 'Only scalar variables used.', te: 'అదనపు memory లేదు.' },
    },
    interviewPrep: {
      edgeCases: [{ en: '`hrs` can exceed 32-bit `int` when `mid = 1` and `piles[i] = 10^9` → use `long long`.', te: '`hrs` int ను దాటవచ్చు కాబట్టి `long long` వాడాలి.' }],
      commonMistakes: [{ en: 'Using `ceil(p / mid)` with integer division `p / mid` before `ceil`.', te: 'Integer division తర్వాత `ceil` వాడటం.' }],
      observations: [{ en: 'Classic "Binary Search on Answers" template.', te: 'ఇది "Binary Search on Answers" కు ప్రధాన ఉదాహరణ.' }],
      relatedPatterns: ['Capacity to Ship Packages', 'Aggressive Cows', 'Book Allocation'],
      followUps: [{ en: 'What if H < piles.length? Impossible since Koko eats at most 1 pile/hour.', te: 'H < piles.length అయితే సాధ్యం కాదు.' }],
    },
    relatedProblemIds: ['a2z-4-1'],
  },
];
