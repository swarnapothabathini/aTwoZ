export type TracerLang = 'cpp' | 'java' | 'python' | 'javascript';

export interface CallFrameSnapshot {
  fn: string;
  args: string;
  locals: Record<string, number | string | boolean>;
}

export interface TraceStats {
  iterations: number;
  comparisons: number;
  swaps: number;
  writes: number;
}

export interface TraceEvent {
  step: number;
  line: number;
  event:
    | 'init'
    | 'variable_update'
    | 'array_update'
    | 'matrix_update'
    | 'container_update'
    | 'loop_check'
    | 'branch'
    | 'call'
    | 'return'
    | 'output'
    | 'complete';
  variable?: string;
  oldValue?: string | number;
  newValue?: string | number;
  vars: Record<string, number | string | boolean>;
  changedVars: string[];
  arrays: Record<string, number[]>;
  matrices: Record<string, number[][]>;
  stacks: Record<string, number[]>;
  queues: Record<string, number[]>;
  maps: Record<string, Record<string, number>>;
  callStack: CallFrameSnapshot[];
  highlights: number[];
  changedCell?: { name: string; r: number; c?: number };
  stats: TraceStats;
  output: string[];
  explanation: string;
}

export interface TraceResult {
  ok: boolean;
  events: TraceEvent[];
  error?: string;
}

const MAX_STEPS = 450;

interface BlockNode {
  kind:
    | 'assign'
    | 'array_set'
    | 'matrix_set'
    | 'swap'
    | 'container_op'
    | 'map_set'
    | 'print'
    | 'if'
    | 'for'
    | 'while'
    | 'return'
    | 'expr';
  line: number;
  raw: string;
  target?: string;
  indexExpr?: string;
  indexExpr2?: string;
  expr?: string;
  condExpr?: string;
  initRaw?: string;
  updateRaw?: string;
  containerKind?: 'stack' | 'queue' | 'map';
  containerOp?: 'init' | 'push' | 'pop';
  swapA?: { arr: string; idx: string };
  swapB?: { arr: string; idx: string };
  body?: BlockNode[];
  elseBody?: BlockNode[];
}

interface FuncDef {
  name: string;
  params: string[];
  body: BlockNode[];
  line: number;
}

interface ParsedProgram {
  functions: Record<string, FuncDef>;
  topLevel: BlockNode[];
}

class ReturnSignal {
  value: number | string | boolean;
  constructor(value: number | string | boolean) {
    this.value = value;
  }
}

function splitTopLevelArgs(str: string): string[] {
  const res: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of str) {
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (ch === ',' && depth === 0) {
      if (cur.trim()) res.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) res.push(cur.trim());
  return res;
}

function parseBraceProgram(source: string): ParsedProgram {
  const rawLines = source.split('\n');
  const tokens: Array<{ line: number; text: string }> = [];

  for (let i = 0; i < rawLines.length; i++) {
    const clean = rawLines[i].replace(/\/\/.*$/, '').trim();
    if (!clean) continue;
    if (clean.startsWith('#include') || clean.startsWith('using namespace') || clean.startsWith('import ')) continue;
    tokens.push({ line: i + 1, text: clean });
  }

  let idx = 0;
  const functions: Record<string, FuncDef> = {};

  function parseSingle(line: number, stmt: string): BlockNode {
    const s = stmt.replace(/;$/, '').trim();

    if (s.startsWith('return')) {
      const expr = s.replace(/^return\b/, '').trim() || '0';
      return { kind: 'return', line, raw: s, expr };
    }

    // swap(a[i], a[j])
    const swapMatch = s.match(/^swap\(\s*([a-zA-Z_]\w*)\[([^\]]+)\]\s*,\s*([a-zA-Z_]\w*)\[([^\]]+)\]\s*\)$/);
    if (swapMatch) {
      return {
        kind: 'swap',
        line,
        raw: s,
        swapA: { arr: swapMatch[1], idx: swapMatch[2] },
        swapB: { arr: swapMatch[3], idx: swapMatch[4] },
      };
    }

    // cout / console.log / System.out.println
    if (s.startsWith('cout')) {
      const parts = s.replace(/^cout\s*<<\s*/, '').replace(/<<\s*endl$/, '').trim();
      return { kind: 'print', line, raw: s, expr: parts.split('<<')[0].trim() };
    }
    const clog = s.match(/^(?:console\.log|System\.out\.println|System\.out\.print)\((.*)\)$/);
    if (clog) {
      return { kind: 'print', line, raw: s, expr: clog[1].trim() };
    }

    // Stack / Queue / Map declarations
    const stackDecl = s.match(/^(?:stack<int>|ArrayDeque<Integer>|Deque<Integer>)\s+([a-zA-Z_]\w*)(?:\s*=.*)?$/);
    if (stackDecl) {
      return { kind: 'container_op', line, raw: s, target: stackDecl[1], containerKind: 'stack', containerOp: 'init' };
    }
    const queueDecl = s.match(/^(?:queue<int>|Queue<Integer>)\s+([a-zA-Z_]\w*)(?:\s*=.*)?$/);
    if (queueDecl) {
      return { kind: 'container_op', line, raw: s, target: queueDecl[1], containerKind: 'queue', containerOp: 'init' };
    }
    const mapDecl = s.match(/^(?:unordered_map<[^>]+>|map<[^>]+>|HashMap<[^>]+>|Map<[^>]+>)\s+([a-zA-Z_]\w*)(?:\s*=.*)?$/);
    if (mapDecl) {
      return { kind: 'container_op', line, raw: s, target: mapDecl[1], containerKind: 'map', containerOp: 'init' };
    }

    // Container push/offer/pop/poll
    const pushOp = s.match(/^([a-zA-Z_]\w*)\.(?:push|offer|add)\((.+)\)$/);
    if (pushOp) {
      return { kind: 'container_op', line, raw: s, target: pushOp[1], containerOp: 'push', expr: pushOp[2] };
    }
    const popOp = s.match(/^([a-zA-Z_]\w*)\.(?:pop|poll)\(\)$/);
    if (popOp) {
      return { kind: 'container_op', line, raw: s, target: popOp[1], containerOp: 'pop' };
    }

    // 2D Matrix declaration: vector<vector<int>> dp(R, vector<int>(C, val)) OR int[][] dp = new int[R][C]
    const matFillCpp = s.match(
      /^vector<vector<int>>\s+([a-zA-Z_]\w*)\(\s*([^,]+)\s*,\s*vector<int>\(\s*([^,]+)\s*(?:,\s*([^)]+))?\)\s*\)$/
    );
    if (matFillCpp) {
      return {
        kind: 'assign',
        line,
        raw: s,
        target: `__MAT_FILL__${matFillCpp[1]}`,
        indexExpr: matFillCpp[2].trim(),
        indexExpr2: matFillCpp[3].trim(),
        expr: (matFillCpp[4] ?? '0').trim(),
      };
    }
    const matFillJava = s.match(/^int\[\]\[\]\s+([a-zA-Z_]\w*)\s*=\s*new\s+int\[([^\]]+)\]\[([^\]]+)\]$/);
    if (matFillJava) {
      return {
        kind: 'assign',
        line,
        raw: s,
        target: `__MAT_FILL__${matFillJava[1]}`,
        indexExpr: matFillJava[2].trim(),
        indexExpr2: matFillJava[3].trim(),
        expr: '0',
      };
    }
    const matLit = s.match(/^(?:vector<vector<int>>|int\[\]\[\]|let|const|var)\s+([a-zA-Z_]\w*)\s*=\s*[{[](.+)[}\]]$/);
    if (matLit && (matLit[2].includes('{') || matLit[2].includes('['))) {
      return { kind: 'assign', line, raw: s, target: `__MAT_LIT__${matLit[1]}`, expr: matLit[2] };
    }

    // 1D Array declaration
    const arrFillCpp = s.match(/^vector<int>\s+([a-zA-Z_]\w*)\(\s*([^,]+)\s*(?:,\s*([^)]+))?\)$/);
    if (arrFillCpp) {
      return {
        kind: 'assign',
        line,
        raw: s,
        target: `__ARR_FILL__${arrFillCpp[1]}`,
        indexExpr: arrFillCpp[2].trim(),
        expr: (arrFillCpp[3] ?? '0').trim(),
      };
    }
    const arrDecl = s.match(
      /^(?:vector<int>|int\[\]|int|let|const|var)\s+([a-zA-Z_]\w*)(?:\[\d*\])?\s*=\s*(?:new\s+int\[\]\s*)?[{[]([^}\]]*)[}\]]$/
    );
    if (arrDecl) {
      return { kind: 'assign', line, raw: s, target: `__ARR__${arrDecl[1]}`, expr: arrDecl[2] };
    }

    // Matrix cell set: dp[r][c] = expr or += expr
    const matSet = s.match(/^([a-zA-Z_]\w*)\[([^\]]+)\]\[([^\]]+)\]\s*=\s*(.+)$/);
    if (matSet) {
      return { kind: 'matrix_set', line, raw: s, target: matSet[1], indexExpr: matSet[2], indexExpr2: matSet[3], expr: matSet[4] };
    }

    // Array / Map set: arr[idx] = expr or mp[k]++
    const arrInc = s.match(/^([a-zA-Z_]\w*)\[([^\]]+)\](\+\+|--)$/);
    if (arrInc) {
      const op = arrInc[3] === '++' ? '+' : '-';
      return { kind: 'array_set', line, raw: s, target: arrInc[1], indexExpr: arrInc[2], expr: `${arrInc[1]}[${arrInc[2]}] ${op} 1` };
    }
    const arrSet = s.match(/^([a-zA-Z_]\w*)\[([^\]]+)\]\s*=\s*(.+)$/);
    if (arrSet) {
      return { kind: 'array_set', line, raw: s, target: arrSet[1], indexExpr: arrSet[2], expr: arrSet[3] };
    }

    // i++ / i--
    const inc = s.match(/^([a-zA-Z_]\w*)(\+\+|--)$/);
    if (inc) {
      return { kind: 'assign', line, raw: s, target: inc[1], expr: `${inc[1]} ${inc[2] === '++' ? '+' : '-'} 1` };
    }

    // Compound assignment x += y
    const comp = s.match(/^(?:int|long|let|var|const)?\s*([a-zA-Z_]\w*)\s*(\+=|-=|\*=)\s*(.+)$/);
    if (comp) {
      const op = comp[2][0];
      return { kind: 'assign', line, raw: s, target: comp[1], expr: `${comp[1]} ${op} (${comp[3]})` };
    }

    // Standard assignment
    const assign = s.match(/^(?:int|long long|long|double|boolean|bool|let|const|var)?\s*([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (assign) {
      return { kind: 'assign', line, raw: s, target: assign[1], expr: assign[2] };
    }

    // Standalone function call e.g. solve(0);
    if (/^[a-zA-Z_]\w*\(.*\)$/.test(s)) {
      return { kind: 'expr', line, raw: s, expr: s };
    }

    throw new Error(`Line ${line}: Unsupported statement "${s}" in safe tracer subset.`);
  }

  function parseBlock(stopOnBrace: boolean): BlockNode[] {
    const nodes: BlockNode[] = [];
    while (idx < tokens.length) {
      const cur = tokens[idx];
      if (stopOnBrace && cur.text === '}') {
        idx++;
        return nodes;
      }
      if (cur.text === '{') {
        idx++;
        continue;
      }

      // Function definition: int fib(int n) { or function fib(n) { or static int fib(int n) {
      const fnMatch = cur.text.match(
        /^(?:public\s+|private\s+|static\s+)*(?:int|long|void|boolean|bool|function)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{?$/
      );
      if (fnMatch && !stopOnBrace) {
        const fnName = fnMatch[1];
        const params = fnMatch[2]
          .split(',')
          .map((p) => p.trim().split(/\s+/).pop() || '')
          .filter(Boolean);
        idx++;
        const body = parseBlock(true);
        if (fnName === 'main') {
          nodes.push(...body);
        } else {
          functions[fnName] = { name: fnName, params, body, line: cur.line };
        }
        continue;
      }

      // for (...) {
      const forMatch = cur.text.match(/^for\s*\(([^;]*);([^;]*);([^)]*)\)\s*\{?$/);
      if (forMatch) {
        idx++;
        const body = parseBlock(true);
        nodes.push({
          kind: 'for',
          line: cur.line,
          raw: cur.text,
          initRaw: forMatch[1].trim(),
          condExpr: forMatch[2].trim(),
          updateRaw: forMatch[3].trim(),
          body,
        });
        continue;
      }

      // while (...) {
      const whileMatch = cur.text.match(/^while\s*\((.+)\)\s*\{?$/);
      if (whileMatch) {
        idx++;
        const body = parseBlock(true);
        nodes.push({ kind: 'while', line: cur.line, raw: cur.text, condExpr: whileMatch[1].trim(), body });
        continue;
      }

      // if (...) {
      const ifMatch = cur.text.match(/^if\s*\((.+)\)\s*\{?$/);
      if (ifMatch) {
        idx++;
        const body = parseBlock(true);
        let elseBody: BlockNode[] | undefined;
        if (idx < tokens.length && /^else\s*\{?$/.test(tokens[idx].text)) {
          idx++;
          elseBody = parseBlock(true);
        }
        nodes.push({ kind: 'if', line: cur.line, raw: cur.text, condExpr: ifMatch[1].trim(), body, elseBody });
        continue;
      }

      idx++;
      nodes.push(parseSingle(cur.line, cur.text));
    }
    return nodes;
  }

  const topLevel = parseBlock(false);
  return { functions, topLevel };
}

function parsePythonProgram(source: string): ParsedProgram {
  const rawLines = source.split('\n');
  const items: Array<{ line: number; indent: number; text: string }> = [];
  for (let i = 0; i < rawLines.length; i++) {
    const noComment = rawLines[i].replace(/#.*$/, '');
    if (!noComment.trim()) continue;
    const indent = noComment.search(/\S/);
    items.push({ line: i + 1, indent, text: noComment.trim() });
  }

  let idx = 0;
  const functions: Record<string, FuncDef> = {};

  function parseBlock(minIndent: number): BlockNode[] {
    const nodes: BlockNode[] = [];
    while (idx < items.length && items[idx].indent >= minIndent) {
      const cur = items[idx];

      const defM = cur.text.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*:$/);
      if (defM && cur.indent === 0) {
        idx++;
        const params = defM[2].split(',').map((s) => s.trim()).filter(Boolean);
        const body = idx < items.length && items[idx].indent > cur.indent ? parseBlock(items[idx].indent) : [];
        functions[defM[1]] = { name: defM[1], params, body, line: cur.line };
        continue;
      }

      const forRange = cur.text.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+range\(([^)]+)\)\s*:$/);
      if (forRange) {
        idx++;
        const args = forRange[2].split(',').map((s) => s.trim());
        const start = args.length > 1 ? args[0] : '0';
        const end = args.length > 1 ? args[1] : args[0];
        const body = idx < items.length && items[idx].indent > cur.indent ? parseBlock(items[idx].indent) : [];
        nodes.push({
          kind: 'for',
          line: cur.line,
          raw: cur.text,
          initRaw: `${forRange[1]} = ${start}`,
          condExpr: `${forRange[1]} < ${end}`,
          updateRaw: `${forRange[1]}++`,
          body,
        });
        continue;
      }

      const whileM = cur.text.match(/^while\s+(.+):$/);
      if (whileM) {
        idx++;
        const body = idx < items.length && items[idx].indent > cur.indent ? parseBlock(items[idx].indent) : [];
        nodes.push({ kind: 'while', line: cur.line, raw: cur.text, condExpr: whileM[1], body });
        continue;
      }

      const ifM = cur.text.match(/^if\s+(.+):$/);
      if (ifM) {
        idx++;
        const body = idx < items.length && items[idx].indent > cur.indent ? parseBlock(items[idx].indent) : [];
        let elseBody: BlockNode[] | undefined;
        if (idx < items.length && items[idx].indent === cur.indent && items[idx].text === 'else:') {
          idx++;
          elseBody = idx < items.length && items[idx].indent > cur.indent ? parseBlock(items[idx].indent) : [];
        }
        nodes.push({ kind: 'if', line: cur.line, raw: cur.text, condExpr: ifM[1], body, elseBody });
        continue;
      }

      idx++;
      if (cur.text.startsWith('return')) {
        nodes.push({ kind: 'return', line: cur.line, raw: cur.text, expr: cur.text.replace(/^return\b/, '').trim() || '0' });
        continue;
      }
      const pM = cur.text.match(/^print\((.*)\)$/);
      if (pM) {
        nodes.push({ kind: 'print', line: cur.line, raw: cur.text, expr: pM[1] });
        continue;
      }
      const matComp = cur.text.match(/^([a-zA-Z_]\w*)\s*=\s*\[\[([^\]]+)\]\s*\*\s*([^\s]+)\s+for\s+_\s+in\s+range\(([^)]+)\)\]$/);
      if (matComp) {
        nodes.push({
          kind: 'assign',
          line: cur.line,
          raw: cur.text,
          target: `__MAT_FILL__${matComp[1]}`,
          indexExpr: matComp[4].trim(),
          indexExpr2: matComp[3].trim(),
          expr: matComp[2].trim(),
        });
        continue;
      }
      const arrDecl = cur.text.match(/^([a-zA-Z_]\w*)\s*=\s*\[([^\]]*)\]$/);
      if (arrDecl) {
        nodes.push({ kind: 'assign', line: cur.line, raw: cur.text, target: `__ARR__${arrDecl[1]}`, expr: arrDecl[2] });
        continue;
      }
      const matSet = cur.text.match(/^([a-zA-Z_]\w*)\[([^\]]+)\]\[([^\]]+)\]\s*=\s*(.+)$/);
      if (matSet) {
        nodes.push({ kind: 'matrix_set', line: cur.line, raw: cur.text, target: matSet[1], indexExpr: matSet[2], indexExpr2: matSet[3], expr: matSet[4] });
        continue;
      }
      const arrSet = cur.text.match(/^([a-zA-Z_]\w*)\[([^\]]+)\]\s*=\s*(.+)$/);
      if (arrSet) {
        nodes.push({ kind: 'array_set', line: cur.line, raw: cur.text, target: arrSet[1], indexExpr: arrSet[2], expr: arrSet[3] });
        continue;
      }
      const comp = cur.text.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=)\s*(.+)$/);
      if (comp) {
        nodes.push({ kind: 'assign', line: cur.line, raw: cur.text, target: comp[1], expr: `${comp[1]} ${comp[2][0]} (${comp[3]})` });
        continue;
      }
      const assign = cur.text.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (assign) {
        nodes.push({ kind: 'assign', line: cur.line, raw: cur.text, target: assign[1], expr: assign[2] });
        continue;
      }
      if (/^[a-zA-Z_]\w*\(.*\)$/.test(cur.text)) {
        nodes.push({ kind: 'expr', line: cur.line, raw: cur.text, expr: cur.text });
        continue;
      }
      throw new Error(`Line ${cur.line}: Unsupported Python statement "${cur.text}".`);
    }
    return nodes;
  }

  const topLevel = parseBlock(0);
  return { functions, topLevel };
}

export function traceCode(source: string, lang: TracerLang): TraceResult {
  try {
    const program = lang === 'python' ? parsePythonProgram(source) : parseBraceProgram(source);
    const globals: Record<string, number | string | boolean> = {};
    const callStack: CallFrameSnapshot[] = [];
    const arrays: Record<string, number[]> = {};
    const matrices: Record<string, number[][]> = {};
    const stacks: Record<string, number[]> = {};
    const queues: Record<string, number[]> = {};
    const maps: Record<string, Record<string, number>> = {};
    const output: string[] = [];
    const events: TraceEvent[] = [];
    const stats: TraceStats = { iterations: 0, comparisons: 0, swaps: 0, writes: 0 };

    const activeVars = (): Record<string, number | string | boolean> =>
      callStack.length > 0 ? callStack[callStack.length - 1].locals : globals;

    const getVar = (name: string): number | string | boolean | undefined => {
      if (callStack.length > 0 && name in callStack[callStack.length - 1].locals) {
        return callStack[callStack.length - 1].locals[name];
      }
      return globals[name];
    };

    const snapshot = (
      line: number,
      event: TraceEvent['event'],
      explanation: string,
      highlights: number[] = [],
      changedVars: string[] = [],
      extra?: Partial<TraceEvent>
    ) => {
      if (events.length >= MAX_STEPS) {
        throw new Error(`Execution stopped after ${MAX_STEPS} steps (step limit reached).`);
      }
      events.push({
        step: events.length + 1,
        line,
        event,
        vars: { ...activeVars() },
        changedVars,
        arrays: Object.fromEntries(Object.entries(arrays).map(([k, v]) => [k, [...v]])),
        matrices: Object.fromEntries(Object.entries(matrices).map(([k, m]) => [k, m.map((r) => [...r])])),
        stacks: Object.fromEntries(Object.entries(stacks).map(([k, v]) => [k, [...v]])),
        queues: Object.fromEntries(Object.entries(queues).map(([k, v]) => [k, [...v]])),
        maps: Object.fromEntries(Object.entries(maps).map(([k, m]) => [k, { ...m }])),
        callStack: callStack.map((f) => ({ ...f, locals: { ...f.locals } })),
        highlights,
        stats: { ...stats },
        output: [...output],
        explanation,
        ...extra,
      });
    };

    function evalExpr(expr: string): number | string | boolean {
      let e = expr.trim();
      if (!e) return 0;

      if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'"))) {
        return e.slice(1, -1);
      }

      // Function calls inside expressions (handle innermost/simple calls)
      for (const fnName of Object.keys(program.functions)) {
        const fnRegex = new RegExp(`\\b${fnName}\\(([^()]*)\\)`);
        while (fnRegex.test(e)) {
          e = e.replace(fnRegex, (_, argStr) => {
            const argVals = splitTopLevelArgs(argStr).map((a) => evalExpr(a));
            const res = invokeFunction(fnName, argVals, 0);
            return typeof res === 'string' ? JSON.stringify(res) : String(res);
          });
        }
      }

      // Stack / Queue / Map methods in expressions
      e = e.replace(/([a-zA-Z_]\w*)\.(?:top|peek)\(\)/g, (_, n) => {
        if (stacks[n]?.length) return String(stacks[n][stacks[n].length - 1]);
        if (queues[n]?.length) return String(queues[n][0]);
        return '0';
      });
      e = e.replace(/([a-zA-Z_]\w*)\.front\(\)/g, (_, n) => String(queues[n]?.[0] ?? 0));
      e = e.replace(/([a-zA-Z_]\w*)\.(?:empty|isEmpty)\(\)/g, (_, n) => {
        if (stacks[n]) return String(stacks[n].length === 0);
        if (queues[n]) return String(queues[n].length === 0);
        return 'true';
      });
      e = e.replace(/([a-zA-Z_]\w*)\.(?:count|containsKey)\(([^)]+)\)/g, (_, n, kExpr) => {
        const k = String(evalExpr(kExpr));
        return String(maps[n] && k in maps[n] ? 1 : 0);
      });

      // .size() / .length / len(x)
      e = e.replace(/([a-zA-Z_]\w*)\.size\(\)/g, (_, name) =>
        String(arrays[name]?.length ?? matrices[name]?.length ?? stacks[name]?.length ?? queues[name]?.length ?? 0)
      );
      e = e.replace(/([a-zA-Z_]\w*)\.length\b/g, (_, name) => String(arrays[name]?.length ?? matrices[name]?.length ?? 0));
      e = e.replace(/\blen\(([a-zA-Z_]\w*)\)/g, (_, name) => String(arrays[name]?.length ?? matrices[name]?.length ?? 0));

      // 2D matrix indexing mat[r][c]
      e = e.replace(/([a-zA-Z_]\w*)\[([^\]]+)\]\[([^\]]+)\]/g, (_, matName, rStr, cStr) => {
        const mat = matrices[matName];
        if (!mat) throw new Error(`Unknown matrix "${matName}"`);
        const r = Number(evalExpr(rStr));
        const c = Number(evalExpr(cStr));
        if (!mat[r] || c < 0 || c >= mat[r].length) throw new Error(`Matrix out of bounds: ${matName}[${r}][${c}]`);
        return String(mat[r][c]);
      });

      // 1D array or map indexing
      e = e.replace(/([a-zA-Z_]\w*)\[([^\]]+)\]/g, (_, name, idxStr) => {
        if (maps[name]) {
          const k = String(evalExpr(idxStr));
          return String(maps[name][k] ?? 0);
        }
        const arr = arrays[name];
        if (!arr) throw new Error(`Unknown array "${name}"`);
        const i = Number(evalExpr(idxStr));
        if (!Number.isInteger(i) || i < 0 || i >= arr.length) throw new Error(`Array index out of bounds: ${name}[${i}]`);
        return String(arr[i]);
      });

      // max / min / floor
      e = e.replace(/\b(?:Math\.)?max\(([^,]+),([^)]+)\)/g, (_, a, b) =>
        String(Math.max(Number(evalExpr(a)), Number(evalExpr(b))))
      );
      e = e.replace(/\b(?:Math\.)?min\(([^,]+),([^)]+)\)/g, (_, a, b) =>
        String(Math.min(Number(evalExpr(a)), Number(evalExpr(b))))
      );
      e = e.replace(/\bMath\.floor\(([^)]+)\)/g, (_, a) => String(Math.floor(Number(evalExpr(a)))));

      e = e.replace(/\band\b/g, '&&').replace(/\bor\b/g, '||').replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false');

      e = e.replace(/\b([a-zA-Z_]\w*)\b/g, (full, name) => {
        if (name === 'true' || name === 'false') return name;
        const val = getVar(name);
        if (val !== undefined) return typeof val === 'string' ? JSON.stringify(val) : String(val);
        return full;
      });

      if (/[^0-9+\-*/%<>=!&|().\s"'truefals]/.test(e)) {
        throw new Error(`Unsupported expression or unknown identifier in "${expr}"`);
      }

      // eslint-disable-next-line no-new-func
      return new Function(`"use strict"; return (${e});`)();
    }

    function invokeFunction(name: string, argVals: Array<number | string | boolean>, callLine: number): number | string | boolean {
      const def = program.functions[name];
      if (!def) throw new Error(`Unknown function "${name}"`);
      if (callStack.length >= 25) throw new Error('Max recursion depth (25) exceeded.');

      const locals: Record<string, number | string | boolean> = {};
      def.params.forEach((p, idx) => {
        locals[p] = argVals[idx] ?? 0;
      });
      const argsStr = def.params.map((p, idx) => `${p}=${argVals[idx]}`).join(', ');
      callStack.push({ fn: name, args: argsStr, locals });
      snapshot(callLine || def.line, 'call', `Call ${name}(${argsStr})`, [], def.params);

      let retVal: number | string | boolean = 0;
      try {
        runNodes(def.body);
      } catch (sig) {
        if (sig instanceof ReturnSignal) {
          retVal = sig.value;
        } else {
          throw sig;
        }
      }
      callStack.pop();
      snapshot(def.line, 'return', `Return ${retVal} from ${name}(${argsStr})`);
      return retVal;
    }

    function execAssign(line: number, target: string, expr: string, node?: BlockNode) {
      if (target.startsWith('__MAT_FILL__') && node?.indexExpr && node?.indexExpr2) {
        const name = target.slice(12);
        const R = Number(evalExpr(node.indexExpr));
        const C = Number(evalExpr(node.indexExpr2));
        const val = Number(evalExpr(expr));
        matrices[name] = Array.from({ length: R }, () => Array(C).fill(val));
        stats.writes += R * C;
        snapshot(line, 'matrix_update', `Initialized ${R}×${C} matrix ${name} = ${val}`, [], [], { variable: name });
        return;
      }
      if (target.startsWith('__MAT_LIT__')) {
        const name = target.slice(11);
        const rows = expr
          .replace(/\{/g, '[')
          .replace(/\}/g, ']')
          .split(/\],\s*\[/)
          .map((r) =>
            r
              .replace(/^\[|\]$/g, '')
              .split(',')
              .map((x) => Number(evalExpr(x.trim())))
          );
        matrices[name] = rows;
        stats.writes += rows.length;
        snapshot(line, 'matrix_update', `Initialized ${rows.length}×${rows[0]?.length ?? 0} matrix ${name}`, [], [], { variable: name });
        return;
      }
      if (target.startsWith('__ARR_FILL__') && node?.indexExpr) {
        const name = target.slice(12);
        const n = Number(evalExpr(node.indexExpr));
        const val = Number(evalExpr(expr));
        arrays[name] = Array(n).fill(val);
        stats.writes += n;
        snapshot(line, 'array_update', `Initialized array ${name} (${n} elements = ${val})`, [], [], { variable: name });
        return;
      }
      if (target.startsWith('__ARR__')) {
        const name = target.slice(7);
        const vals = expr.trim() ? expr.split(',').map((x) => Number(evalExpr(x.trim()))) : [];
        arrays[name] = vals;
        stats.writes += vals.length;
        snapshot(line, 'array_update', `Initialized array ${name} = [${vals.join(', ')}]`, [], [], { variable: name });
        return;
      }

      const scope = activeVars();
      const oldVal = scope[target];
      const val = evalExpr(expr);
      scope[target] = val;
      stats.writes++;
      snapshot(
        line,
        'variable_update',
        oldVal === undefined ? `Set ${target} = ${val}` : `Updated ${target}: ${oldVal} → ${val}`,
        [],
        [target],
        { variable: target, oldValue: oldVal as string | number, newValue: val as string | number }
      );
    }

    function runNodes(nodes: BlockNode[]) {
      for (const node of nodes) {
        if (node.kind === 'return' && node.expr !== undefined) {
          const val = evalExpr(node.expr);
          throw new ReturnSignal(val);
        } else if (node.kind === 'expr' && node.expr) {
          evalExpr(node.expr);
        } else if (node.kind === 'assign' && node.target && node.expr !== undefined) {
          execAssign(node.line, node.target, node.expr, node);
        } else if (node.kind === 'matrix_set' && node.target && node.indexExpr && node.indexExpr2 && node.expr !== undefined) {
          const r = Number(evalExpr(node.indexExpr));
          const c = Number(evalExpr(node.indexExpr2));
          const val = Number(evalExpr(node.expr));
          matrices[node.target][r][c] = val;
          stats.writes++;
          snapshot(node.line, 'matrix_update', `Set ${node.target}[${r}][${c}] = ${val}`, [], [], {
            variable: `${node.target}[${r}][${c}]`,
            newValue: val,
            changedCell: { name: node.target, r, c },
          });
        } else if (node.kind === 'array_set' && node.target && node.indexExpr && node.expr !== undefined) {
          if (maps[node.target]) {
            const k = String(evalExpr(node.indexExpr));
            const val = Number(evalExpr(node.expr));
            maps[node.target][k] = val;
            stats.writes++;
            snapshot(node.line, 'container_update', `Set ${node.target}[${k}] = ${val}`);
          } else {
            const i = Number(evalExpr(node.indexExpr));
            const val = Number(evalExpr(node.expr));
            arrays[node.target][i] = val;
            stats.writes++;
            snapshot(node.line, 'array_update', `Set ${node.target}[${i}] = ${val}`, [i], [], {
              variable: `${node.target}[${i}]`,
              newValue: val,
              changedCell: { name: node.target, r: i },
            });
          }
        } else if (node.kind === 'swap' && node.swapA && node.swapB) {
          const ia = Number(evalExpr(node.swapA.idx));
          const ib = Number(evalExpr(node.swapB.idx));
          const tmp = arrays[node.swapA.arr][ia];
          arrays[node.swapA.arr][ia] = arrays[node.swapB.arr][ib];
          arrays[node.swapB.arr][ib] = tmp;
          stats.swaps++;
          stats.writes += 2;
          snapshot(node.line, 'array_update', `Swapped indices ${ia} and ${ib}`, [ia, ib]);
        } else if (node.kind === 'container_op' && node.target) {
          if (node.containerOp === 'init') {
            if (node.containerKind === 'stack') stacks[node.target] = [];
            else if (node.containerKind === 'queue') queues[node.target] = [];
            else if (node.containerKind === 'map') maps[node.target] = {};
            snapshot(node.line, 'container_update', `Initialized ${node.containerKind} "${node.target}"`);
          } else if (node.containerOp === 'push' && node.expr !== undefined) {
            const v = Number(evalExpr(node.expr));
            if (stacks[node.target]) stacks[node.target].push(v);
            else if (queues[node.target]) queues[node.target].push(v);
            stats.writes++;
            snapshot(node.line, 'container_update', `Pushed ${v} into ${node.target}`);
          } else if (node.containerOp === 'pop') {
            if (stacks[node.target]) stacks[node.target].pop();
            else if (queues[node.target]) queues[node.target].shift();
            stats.writes++;
            snapshot(node.line, 'container_update', `Popped from ${node.target}`);
          }
        } else if (node.kind === 'print' && node.expr !== undefined) {
          const v = evalExpr(node.expr);
          output.push(String(v));
          snapshot(node.line, 'output', `Printed: ${v}`);
        } else if (node.kind === 'if' && node.condExpr) {
          stats.comparisons++;
          const ok = Boolean(evalExpr(node.condExpr));
          snapshot(node.line, 'branch', `Condition (${node.condExpr}) → ${ok}`);
          if (ok && node.body) runNodes(node.body);
          else if (!ok && node.elseBody) runNodes(node.elseBody);
        } else if (node.kind === 'while' && node.condExpr) {
          while (Boolean(evalExpr(node.condExpr))) {
            stats.iterations++;
            stats.comparisons++;
            snapshot(node.line, 'loop_check', `While (${node.condExpr}) is true`);
            if (node.body) runNodes(node.body);
          }
          stats.comparisons++;
          snapshot(node.line, 'loop_check', `While (${node.condExpr}) is false — exit`);
        } else if (node.kind === 'for') {
          if (node.initRaw) {
            const initAst = parseBraceProgram(node.initRaw + ';').topLevel;
            runNodes(initAst);
          }
          while (!node.condExpr || Boolean(evalExpr(node.condExpr))) {
            stats.iterations++;
            if (node.condExpr) stats.comparisons++;
            snapshot(node.line, 'loop_check', `For (${node.condExpr || 'true'}) is true`);
            if (node.body) runNodes(node.body);
            if (node.updateRaw) {
              const updAst = parseBraceProgram(node.updateRaw + ';').topLevel;
              runNodes(updAst);
            }
          }
          if (node.condExpr) stats.comparisons++;
          snapshot(node.line, 'loop_check', `For (${node.condExpr}) is false — exit`);
        }
      }
    }

    runNodes(program.topLevel);
    snapshot(0, 'complete', 'Execution completed.');
    return { ok: true, events };
  } catch (err) {
    return {
      ok: false,
      events: [],
      error: err instanceof Error ? err.message : 'Unable to trace code.',
    };
  }
}
