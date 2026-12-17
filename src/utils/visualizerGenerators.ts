export type AlgoId =
  | 'array-ops'
  | 'linear-search'
  | 'binary-search'
  | 'bubble-sort'
  | 'selection-sort'
  | 'insertion-sort'
  | 'merge-sort'
  | 'quick-sort'
  | 'linked-list'
  | 'stack'
  | 'queue'
  | 'tree-traversal'
  | 'bst-ops'
  | 'graph-bfs'
  | 'graph-dfs'
  | 'recursion'
  | 'doubly-linked-list'
  | 'circular-linked-list'
  | 'avl-tree'
  | 'segment-tree'
  | 'backtracking'
  | 'dp-table'
  | 'greedy-activity'
  | 'trie-prefix'
  | 'shortest-path';

export interface StepFrame {
  kind: 'bars' | 'list' | 'stack' | 'queue' | 'tree' | 'graph' | 'recursion';
  values: (number | string)[];
  activeIndices: number[];
  secondaryIndices?: number[];
  sortedIndices?: number[];
  foundIndex?: number;
  explanation: string;
  extra?: string;
}

export function generateSteps(algo: AlgoId, targetVal = 23, customArray?: number[]): StepFrame[] {
  const hasCustom = Array.isArray(customArray) && customArray.length >= 2 && customArray.length <= 12;
  switch (algo) {
    case 'array-ops': {
      const arr = hasCustom ? [...customArray!] : [12, 25, 38, 44, 59];
      const midIdx = Math.min(2, arr.length - 1);
      const inserted = [...arr.slice(0, midIdx), 99, ...arr.slice(midIdx)];
      return [
        { kind: 'bars', values: [...arr], activeIndices: [], explanation: `Initial array of ${arr.length} elements in contiguous memory.` },
        { kind: 'bars', values: [...arr], activeIndices: [midIdx], explanation: `Access arr[${midIdx}] = ${arr[midIdx]} in O(1) via base + ${midIdx} * 4 bytes.` },
        { kind: 'bars', values: inserted, activeIndices: [midIdx], secondaryIndices: inserted.slice(midIdx + 1).map((_, k) => midIdx + 1 + k), explanation: `Insert 99 at index ${midIdx}: shift elements right in O(n).` },
        { kind: 'bars', values: [...arr], activeIndices: [midIdx], explanation: `Delete index ${midIdx}: shift elements left to fill the gap in O(n).` },
      ];
    }

    case 'linear-search': {
      const arr = hasCustom ? [...customArray!] : [14, 7, 23, 42, 8, 19];
      const frames: StepFrame[] = [
        { kind: 'bars', values: arr, activeIndices: [], explanation: `Linear Search for target = ${targetVal}.` },
      ];
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] === targetVal) {
          frames.push({
            kind: 'bars',
            values: arr,
            activeIndices: [i],
            foundIndex: i,
            explanation: `arr[${i}] == ${targetVal}! Found at index ${i}.`,
          });
          return frames;
        }
        frames.push({
          kind: 'bars',
          values: arr,
          activeIndices: [i],
          explanation: `Check arr[${i}] = ${arr[i]} != ${targetVal}. Move to next index.`,
        });
      }
      frames.push({ kind: 'bars', values: arr, activeIndices: [], explanation: `Target ${targetVal} not found.` });
      return frames;
    }

    case 'binary-search': {
      const arr = hasCustom ? [...customArray!].sort((x, y) => x - y) : [4, 11, 17, 23, 35, 48, 62, 75];
      const frames: StepFrame[] = [
        { kind: 'bars', values: arr, activeIndices: [], explanation: `Binary Search for ${targetVal} in sorted array.` },
      ];
      let low = 0, high = arr.length - 1;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const range = Array.from({ length: high - low + 1 }, (_, k) => low + k);
        if (arr[mid] === targetVal) {
          frames.push({
            kind: 'bars',
            values: arr,
            activeIndices: [mid],
            foundIndex: mid,
            explanation: `low=${low}, high=${high}, mid=${mid}: arr[mid]=${arr[mid]} == ${targetVal}. Found!`,
          });
          return frames;
        }
        if (arr[mid] < targetVal) {
          frames.push({
            kind: 'bars',
            values: arr,
            activeIndices: [mid],
            secondaryIndices: range,
            explanation: `low=${low}, high=${high}, mid=${mid}: ${arr[mid]} < ${targetVal} → discard left half, low = ${mid + 1}.`,
          });
          low = mid + 1;
        } else {
          frames.push({
            kind: 'bars',
            values: arr,
            activeIndices: [mid],
            secondaryIndices: range,
            explanation: `low=${low}, high=${high}, mid=${mid}: ${arr[mid]} > ${targetVal} → discard right half, high = ${mid - 1}.`,
          });
          high = mid - 1;
        }
      }
      frames.push({ kind: 'bars', values: arr, activeIndices: [], explanation: `${targetVal} not in array.` });
      return frames;
    }

    case 'bubble-sort': {
      const a = hasCustom ? [...customArray!] : [38, 19, 45, 12, 27, 8];
      const frames: StepFrame[] = [{ kind: 'bars', values: [...a], activeIndices: [], explanation: 'Initial array for Bubble Sort.' }];
      const sorted: number[] = [];
      for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - i - 1; j++) {
          frames.push({
            kind: 'bars',
            values: [...a],
            activeIndices: [j, j + 1],
            sortedIndices: [...sorted],
            explanation: `Compare a[${j}]=${a[j]} and a[${j + 1}]=${a[j + 1]}.`,
          });
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            frames.push({
              kind: 'bars',
              values: [...a],
              activeIndices: [j, j + 1],
              sortedIndices: [...sorted],
              explanation: `Swap ${a[j + 1]} and ${a[j]} because left > right.`,
            });
          }
        }
        sorted.push(a.length - 1 - i);
      }
      sorted.push(0);
      frames.push({ kind: 'bars', values: [...a], activeIndices: [], sortedIndices: sorted, explanation: 'Bubble Sort complete!' });
      return frames;
    }

    case 'selection-sort': {
      const a = hasCustom ? [...customArray!] : [42, 15, 33, 9, 27];
      const frames: StepFrame[] = [{ kind: 'bars', values: [...a], activeIndices: [], explanation: 'Initial array for Selection Sort.' }];
      const sorted: number[] = [];
      for (let i = 0; i < a.length - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < a.length; j++) {
          frames.push({
            kind: 'bars',
            values: [...a],
            activeIndices: [minIdx, j],
            sortedIndices: [...sorted],
            explanation: `Scanning for minimum: current min a[${minIdx}]=${a[minIdx]}, checking a[${j}]=${a[j]}.`,
          });
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) [a[i], a[minIdx]] = [a[minIdx], a[i]];
        sorted.push(i);
        frames.push({
          kind: 'bars',
          values: [...a],
          activeIndices: [i],
          sortedIndices: [...sorted],
          explanation: `Placed minimum ${a[i]} at index ${i}.`,
        });
      }
      sorted.push(a.length - 1);
      frames.push({ kind: 'bars', values: [...a], activeIndices: [], sortedIndices: sorted, explanation: 'Selection Sort complete!' });
      return frames;
    }

    case 'insertion-sort': {
      const a = hasCustom ? [...customArray!] : [29, 10, 14, 37, 13];
      const frames: StepFrame[] = [{ kind: 'bars', values: [...a], activeIndices: [], sortedIndices: [0], explanation: 'First element [29] is trivially sorted.' }];
      for (let i = 1; i < a.length; i++) {
        const key = a[i];
        let j = i - 1;
        frames.push({ kind: 'bars', values: [...a], activeIndices: [i], explanation: `Pick key = ${key} at index ${i} to insert into sorted prefix.` });
        while (j >= 0 && a[j] > key) {
          a[j + 1] = a[j];
          j--;
          frames.push({ kind: 'bars', values: [...a], activeIndices: [j + 1], explanation: `Shift ${a[j + 2]} right to make room for ${key}.` });
        }
        a[j + 1] = key;
        frames.push({
          kind: 'bars',
          values: [...a],
          activeIndices: [j + 1],
          sortedIndices: Array.from({ length: i + 1 }, (_, k) => k),
          explanation: `Inserted ${key} at index ${j + 1}.`,
        });
      }
      return frames;
    }

    case 'merge-sort': {
      const a = hasCustom ? [...customArray!] : [38, 27, 43, 3, 9, 82, 10];
      const frames: StepFrame[] = [{ kind: 'bars', values: [...a], activeIndices: [], explanation: 'Initial array for Merge Sort (Divide & Conquer).' }];
      function ms(l: number, r: number) {
        if (l >= r) return;
        const m = Math.floor((l + r) / 2);
        ms(l, m);
        ms(m + 1, r);
        const temp: number[] = [];
        let i = l, j = m + 1;
        while (i <= m && j <= r) temp.push(a[i] <= a[j] ? a[i++] : a[j++]);
        while (i <= m) temp.push(a[i++]);
        while (j <= r) temp.push(a[j++]);
        for (let k = l; k <= r; k++) a[k] = temp[k - l];
        frames.push({
          kind: 'bars',
          values: [...a],
          activeIndices: Array.from({ length: r - l + 1 }, (_, k) => l + k),
          explanation: `Merged sorted halves [${l}..${m}] and [${m + 1}..${r}].`,
        });
      }
      ms(0, a.length - 1);
      frames.push({ kind: 'bars', values: [...a], activeIndices: [], sortedIndices: a.map((_, i) => i), explanation: 'Merge Sort complete!' });
      return frames;
    }

    case 'quick-sort': {
      const a = hasCustom ? [...customArray!] : [24, 9, 29, 14, 19, 27];
      const frames: StepFrame[] = [{ kind: 'bars', values: [...a], activeIndices: [], explanation: 'Initial array for Quick Sort (last element as pivot).' }];
      function qs(low: number, high: number) {
        if (low >= high) return;
        const pivot = a[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
          if (a[j] < pivot) {
            i++;
            [a[i], a[j]] = [a[j], a[i]];
          }
        }
        [a[i + 1], a[high]] = [a[high], a[i + 1]];
        const pIdx = i + 1;
        frames.push({
          kind: 'bars',
          values: [...a],
          activeIndices: [pIdx],
          explanation: `Partitioned around pivot ${pivot}: placed at final index ${pIdx}.`,
        });
        qs(low, pIdx - 1);
        qs(pIdx + 1, high);
      }
      qs(0, a.length - 1);
      frames.push({ kind: 'bars', values: [...a], activeIndices: [], sortedIndices: a.map((_, i) => i), explanation: 'Quick Sort complete!' });
      return frames;
    }

    case 'linked-list':
      return [
        { kind: 'list', values: [10, 20, 30], activeIndices: [], explanation: 'Initial Singly Linked List: 10 → 20 → 30 → NULL.' },
        { kind: 'list', values: [5, 10, 20, 30], activeIndices: [0], explanation: 'Insert 5 at Head: newNode->next = head; head = newNode (O(1)).' },
        { kind: 'list', values: [5, 10, 25, 20, 30], activeIndices: [2], explanation: 'Insert 25 after 10: rewire 10→25→20.' },
        { kind: 'list', values: [5, 10, 25, 30], activeIndices: [2], explanation: 'Delete 20: set 25->next = 30 and free Node(20).' },
      ];

    case 'stack':
      return [
        { kind: 'stack', values: [], activeIndices: [], explanation: 'Empty Stack (LIFO).' },
        { kind: 'stack', values: [10], activeIndices: [0], explanation: 'push(10) → Top is 10.' },
        { kind: 'stack', values: [10, 20], activeIndices: [1], explanation: 'push(20) → Top is 20.' },
        { kind: 'stack', values: [10, 20, 35], activeIndices: [2], explanation: 'push(35) → Top is 35.' },
        { kind: 'stack', values: [10, 20], activeIndices: [1], explanation: 'pop() removes 35 (Last In, First Out) → Top is 20.' },
      ];

    case 'queue':
      return [
        { kind: 'queue', values: [], activeIndices: [], explanation: 'Empty Queue (FIFO).' },
        { kind: 'queue', values: [10], activeIndices: [0], explanation: 'enqueue(10) → Front: 10, Rear: 10.' },
        { kind: 'queue', values: [10, 20], activeIndices: [1], explanation: 'enqueue(20) → Front: 10, Rear: 20.' },
        { kind: 'queue', values: [10, 20, 30], activeIndices: [2], explanation: 'enqueue(30) → Front: 10, Rear: 30.' },
        { kind: 'queue', values: [20, 30], activeIndices: [0], explanation: 'dequeue() removes 10 (First In, First Out) → Front: 20.' },
      ];

    case 'tree-traversal':
      return [
        { kind: 'tree', values: [1, 2, 3, 4, 5, 6, 7], activeIndices: [0], explanation: 'Level Order (BFS) & Inorder Demo on Binary Tree [1,2,3,4,5,6,7].' },
        { kind: 'tree', values: [1, 2, 3, 4, 5, 6, 7], activeIndices: [3], sortedIndices: [3], explanation: 'Inorder (L-Root-R): Visit leftmost leaf 4.' },
        { kind: 'tree', values: [1, 2, 3, 4, 5, 6, 7], activeIndices: [1], sortedIndices: [3, 1], explanation: 'Inorder: Visit parent 2.' },
        { kind: 'tree', values: [1, 2, 3, 4, 5, 6, 7], activeIndices: [4], sortedIndices: [3, 1, 4], explanation: 'Inorder: Visit right child 5.' },
        { kind: 'tree', values: [1, 2, 3, 4, 5, 6, 7], activeIndices: [0], sortedIndices: [3, 1, 4, 0], explanation: 'Inorder: Visit root 1.' },
        { kind: 'tree', values: [1, 2, 3, 4, 5, 6, 7], activeIndices: [5, 2, 6], sortedIndices: [3, 1, 4, 0, 5, 2, 6], explanation: 'Inorder completes right subtree: 6, 3, 7 → [4, 2, 5, 1, 6, 3, 7].' },
      ];

    case 'bst-ops':
      return [
        { kind: 'tree', values: [8, 3, 10, 1, 6, 9, 14], activeIndices: [0], explanation: 'Search 6 in BST: start at root 8.' },
        { kind: 'tree', values: [8, 3, 10, 1, 6, 9, 14], activeIndices: [1], explanation: '6 < 8 → go left to node 3.' },
        { kind: 'tree', values: [8, 3, 10, 1, 6, 9, 14], activeIndices: [4], foundIndex: 4, explanation: '6 > 3 → go right to node 6 → Found in O(H)!' },
      ];

    case 'graph-bfs':
      return [
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [0], extra: 'Queue: [0]', explanation: 'BFS starts at node 0, marks 0 visited.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [1, 2], sortedIndices: [0], extra: 'Queue: [1, 2]', explanation: 'Pop 0 → enqueue unvisited neighbors 1 and 2.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [3, 4], sortedIndices: [0, 1, 2], extra: 'Queue: [3, 4]', explanation: 'Pop 1 → enqueue 3; Pop 2 → enqueue 4.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [5], sortedIndices: [0, 1, 2, 3, 4], extra: 'Queue: [5]', explanation: 'Pop 3 → enqueue 5; Pop 4; Pop 5 → BFS Order: 0,1,2,3,4,5.' },
      ];

    case 'graph-dfs':
      return [
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [0], extra: 'Call Stack: [0]', explanation: 'DFS starts at node 0.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [1], sortedIndices: [0], extra: 'Call Stack: [0, 1]', explanation: 'Recurse deeply to neighbor 1.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [3], sortedIndices: [0, 1], extra: 'Call Stack: [0, 1, 3]', explanation: 'Recurse deeply to neighbor 3.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [5], sortedIndices: [0, 1, 3], extra: 'Call Stack: [0, 1, 3, 5]', explanation: 'Visit 5, backtrack, then explore 4 and 2.' },
      ];

    case 'recursion':
      return [
        { kind: 'recursion', values: ['fact(4)'], activeIndices: [0], explanation: 'Call fact(4) = 4 * fact(3) pushed to Call Stack.' },
        { kind: 'recursion', values: ['fact(4)', 'fact(3)'], activeIndices: [1], explanation: 'Call fact(3) = 3 * fact(2) pushed.' },
        { kind: 'recursion', values: ['fact(4)', 'fact(3)', 'fact(2)'], activeIndices: [2], explanation: 'Call fact(2) = 2 * fact(1) pushed.' },
        { kind: 'recursion', values: ['fact(4)', 'fact(3)', 'fact(2)', 'fact(1) = 1'], activeIndices: [3], foundIndex: 3, explanation: 'Base case fact(1) returns 1! Stack begins unwinding.' },
        { kind: 'recursion', values: ['fact(4)', 'fact(3)', 'fact(2) = 2'], activeIndices: [2], explanation: 'fact(2) returns 2 * 1 = 2.' },
        { kind: 'recursion', values: ['fact(4)', 'fact(3) = 6'], activeIndices: [1], explanation: 'fact(3) returns 3 * 2 = 6.' },
        { kind: 'recursion', values: ['fact(4) = 24'], activeIndices: [0], foundIndex: 0, explanation: 'fact(4) returns 4 * 6 = 24!' },
      ];

    case 'doubly-linked-list':
      return [
        { kind: 'list', values: ['NULL ⇄ 10', '20', '30 ⇄ NULL'], activeIndices: [], explanation: 'Doubly Linked List: every node has prev* and next* pointers.' },
        { kind: 'list', values: ['NULL ⇄ 5', '10', '20', '30 ⇄ NULL'], activeIndices: [0], explanation: 'Insert 5 at Head: newNode->next = head; head->prev = newNode; head = newNode (O(1)).' },
        { kind: 'list', values: ['NULL ⇄ 5', '10', '30 ⇄ NULL'], activeIndices: [1], explanation: 'Delete 20: 10->next = 30; 30->prev = 10 (O(1) given node pointer!).' },
      ];

    case 'circular-linked-list':
      return [
        { kind: 'list', values: ['10', '20', '30 (→10)'], activeIndices: [0, 2], explanation: 'Circular Linked List: tail->next points back to head (10) instead of NULL.' },
        { kind: 'list', values: ['10', '20', '30', '40 (→10)'], activeIndices: [3], explanation: 'Insert 40 at tail: 30->next = 40; 40->next = 10.' },
      ];

    case 'avl-tree':
      return [
        { kind: 'tree', values: [30, 20, ' ', 10, ' ', ' ', ' '], activeIndices: [0, 1, 3], explanation: 'Left-Left (LL) Imbalance at root 30 (Balance Factor = +2) after inserting 10.' },
        { kind: 'tree', values: [20, 10, 30, ' ', ' ', ' ', ' '], activeIndices: [0], foundIndex: 0, explanation: 'Right Rotation around 30: 20 becomes new root, 10 left, 30 right (BF = 0).' },
      ];

    case 'segment-tree':
      return [
        { kind: 'tree', values: [15, 6, 9, 2, 4, 5, 4], activeIndices: [0], explanation: 'Segment Tree for [2, 4, 5, 4]: root stores total sum 15.' },
        { kind: 'tree', values: [15, 6, 9, 2, 4, 5, 4], activeIndices: [1, 4], explanation: 'Query sum(1..2): visits left/right segments and combines 4 + 5 = 9 in O(log n).' },
        { kind: 'tree', values: [18, 9, 9, 2, 7, 5, 4], activeIndices: [4, 1, 0], foundIndex: 0, explanation: 'Point update arr[1] = 7: propagates +3 up to parents 9 and 18 in O(log n).' },
      ];

    case 'backtracking':
      return [
        { kind: 'bars', values: [1, 0, 0, 0], activeIndices: [0], explanation: '4-Queens: Place Queen 0 at Row 0, Col 0.' },
        { kind: 'bars', values: [1, 3, 0, 0], activeIndices: [1], explanation: 'Place Queen 1 at Row 1, Col 2 (safe from Col 0 & diagonals).' },
        { kind: 'bars', values: [2, 4, 1, 3], activeIndices: [], foundIndex: 0, explanation: 'Backtrack from dead-end → valid 4-Queens solution: cols [1, 3, 0, 2]!' },
      ];

    case 'dp-table':
      return [
        { kind: 'bars', values: [1, 1, 0, 0, 0], activeIndices: [0, 1], explanation: 'Climbing Stairs DP Base Cases: dp[0]=1, dp[1]=1.' },
        { kind: 'bars', values: [1, 1, 2, 0, 0], activeIndices: [2], explanation: 'dp[2] = dp[1] + dp[0] = 2.' },
        { kind: 'bars', values: [1, 1, 2, 3, 0], activeIndices: [3], explanation: 'dp[3] = dp[2] + dp[1] = 3.' },
        { kind: 'bars', values: [1, 1, 2, 3, 5], activeIndices: [4], foundIndex: 4, explanation: 'dp[4] = dp[3] + dp[2] = 5 ways!' },
      ];

    case 'greedy-activity':
      return [
        { kind: 'bars', values: [2, 4, 6, 7, 9], activeIndices: [0], explanation: 'Activities sorted by earliest finish time: [1-2, 3-4, 0-6, 5-7, 8-9].' },
        { kind: 'bars', values: [2, 4, 6, 7, 9], activeIndices: [0, 1], explanation: 'Pick [1-2], then [3-4] (3 >= 2). Skip [0-6] (0 < 4).' },
        { kind: 'bars', values: [2, 4, 6, 7, 9], activeIndices: [0, 1, 3, 4], foundIndex: 4, explanation: 'Pick [5-7] and [8-9] → Max 4 non-overlapping activities!' },
      ];

    case 'trie-prefix':
      return [
        { kind: 'tree', values: ['root', 'a', 'b', 'p', 'p(end)', ' ', ' '], activeIndices: [0, 1, 3, 4], explanation: 'Trie insert("app"): walks root → a → p → p (marks isEnd=true) in O(L).' },
        { kind: 'tree', values: ['root', 'a', 'b', 'p', 'p(end)', ' ', ' '], activeIndices: [1, 3], foundIndex: 3, explanation: 'startsWith("ap") → returns true in 2 steps!' },
      ];

    case 'shortest-path':
      return [
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [0], extra: 'dist: [0, ∞, ∞, ∞, ∞, ∞]', explanation: 'Dijkstra starts at source 0 with dist[0] = 0.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [1, 2], sortedIndices: [0], extra: 'dist: [0, 2, 4, ∞, ∞, ∞]', explanation: 'Relax edges from 0: dist[1]=2, dist[2]=4.' },
        { kind: 'graph', values: [0, 1, 2, 3, 4, 5], activeIndices: [3], sortedIndices: [0, 1, 2], extra: 'dist: [0, 2, 4, 5, 7, 9]', explanation: 'Pop min-heap top 1 (d=2) → relax neighbors until all shortest paths finalized.' },
      ];
  }
}
