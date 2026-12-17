export type TracerLang = 'cpp' | 'python' | 'javascript';

export interface TraceEvent {
  step: number;
  line: number;
  event: 'init' | 'variable_update' | 'array_update' | 'loop_check' | 'branch' | 'output' | 'complete';
  variable?: string;
  oldValue?: string | number;
  newValue?: string | number;
  vars: Record<string, number | string | boolean>;
  arrays: Record<string, number[]>;
  highlights: number[];
  output: string[];
  explanation: string;
}

export interface TraceResult {
  ok: boolean;
  events: TraceEvent[];
  error?: string;
}

const MAX_STEPS = 400;

interface BlockNode {
  kind: 'assign' | 'array_set' | 'swap' | 'print' | 'if' | 'for' | 'while';
  line: number;
  raw: string;
  target?: string;
  indexExpr?: string;
  expr?: string;
  condExpr?: string;
  initRaw?: string;
  updateRaw?: string;
  swapA?: { arr: string; idx: string };
  swapB?: { arr: string; idx: string };
  body?: BlockNode[];
  elseBody?: BlockNode[];
}

function evalExpr(
  expr: string,
  vars: Record<string, number | string | boolean>,
  arrays: Record<string, number[]>
): number | string | boolean {
  let e = expr.trim();
  if (!e) return 0;

  // String literal
  if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'"))) {
    return e.slice(1, -1);
  }

  // Replace .size() / .length / len(x)
  e = e.replace(/([a-zA-Z_]\w*)\.size\(\)/g, (_, name) =>
    String(arrays[name]?.length ?? 0)
  );
  e = e.replace(/([a-zA-Z_]\w*)\.length\b/g, (_, name) =>
    String(arrays[name]?.length ?? 0)
  );
  e = e.replace(/\blen\(([a-zA-Z_]\w*)\)/g, (_, name) =>
    String(arrays[name]?.length ?? 0)
  );

  // Replace array indexing arr[idx]
  e = e.replace(/([a-zA-Z_]\w*)\[([^\]]+)\]/g, (_, arrName, idxStr) => {
    const arr = arrays[arrName];
    if (!arr) throw new Error(`Unknown array "${arrName}"`);
    const idx = Number(evalExpr(idxStr, vars, arrays));
    if (!Number.isInteger(idx) || idx < 0 || idx >= arr.length) {
      throw new Error(`Array index out of bounds: ${arrName}[${idx}]`);
    }
    return String(arr[idx]);
  });

  // Replace max(a,b) / min(a,b) / Math.max / Math.min
  e = e.replace(/\b(?:Math\.)?max\(([^,]+),([^)]+)\)/g, (_, a, b) =>
    String(Math.max(Number(evalExpr(a, vars, arrays)), Number(evalExpr(b, vars, arrays))))
  );
  e = e.replace(/\b(?:Math\.)?min\(([^,]+),([^)]+)\)/g, (_, a, b) =>
    String(Math.min(Number(evalExpr(a, vars, arrays)), Number(evalExpr(b, vars, arrays))))
  );
  e = e.replace(/\bMath\.floor\(([^)]+)\)/g, (_, a) =>
    String(Math.floor(Number(evalExpr(a, vars, arrays))))
  );

  // Python boolean ops
  e = e.replace(/\band\b/g, '&&').replace(/\bor\b/g, '||').replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false');

  // Substitute scalar variables
  e = e.replace(/\b([a-zA-Z_]\w*)\b/g, (full, name) => {
    if (name === 'true' || name === 'false') return name;
    if (name in vars) {
      const v = vars[name];
      return typeof v === 'string' ? JSON.stringify(v) : String(v);
    }
    return full;
  });

  // Safe arithmetic/comparison evaluator (only numbers, booleans, arithmetic & comparison tokens)
  if (/[^0-9+\-*/%<>=!&|().\s"'truefals]/.test(e)) {
    throw new Error(`Unsupported expression or unknown identifier in "${expr}"`);
  }

  // eslint-disable-next-line no-new-func
  const fn = new Function(`"use strict"; return (${e});`);
  return fn();
}

function parseBraceLanguage(source: string): BlockNode[] {
  const rawLines = source.split('\n');
  const tokens: Array<{ line: number; text: string }> = [];

  for (let i = 0; i < rawLines.length; i++) {
    const clean = rawLines[i].replace(/\/\/.*$/, '').trim();
    if (!clean) continue;
    if (clean.startsWith('#include') || clean.startsWith('using namespace')) continue;
    tokens.push({ line: i + 1, text: clean });
  }

  let idx = 0;

  function parseSingle(line: number, stmt: string): BlockNode {
    const s = stmt.replace(/;$/, '').trim();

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

    // cout << ... or console.log(...)
    if (s.startsWith('cout')) {
      const parts = s.replace(/^cout\s*<<\s*/, '').replace(/<<\s*endl$/, '').trim();
      return { kind: 'print', line, raw: s, expr: parts.split('<<')[0].trim() };
    }
    const clog = s.match(/^console\.log\((.*)\)$/);
    if (clog) {
      return { kind: 'print', line, raw: s, expr: clog[1].trim() };
    }

    // Array declaration: vector<int> arr = {1,2,3} OR int arr[] = {1,2,3} OR let/const arr = [1,2,3]
    const arrDecl = s.match(
      /^(?:vector<int>|int|let|const|var)\s+([a-zA-Z_]\w*)(?:\[\d*\])?\s*=\s*[{[]([^}\]]*)[}\]]$/
    );
    if (arrDecl) {
      return { kind: 'assign', line, raw: s, target: `__ARR__${arrDecl[1]}`, expr: arrDecl[2] };
    }

    // arr[idx] = expr
    const arrSet = s.match(/^([a-zA-Z_]\w*)\[([^\]]+)\]\s*=\s*(.+)$/);
    if (arrSet) {
      return { kind: 'array_set', line, raw: s, target: arrSet[1], indexExpr: arrSet[2], expr: arrSet[3] };
    }

    // i++ / i--
    const inc = s.match(/^([a-zA-Z_]\w*)(\+\+|--)$/);
    if (inc) {
      return {
        kind: 'assign',
        line,
        raw: s,
        target: inc[1],
        expr: `${inc[1]} ${inc[2] === '++' ? '+' : '-'} 1`,
      };
    }

    // Compound assignment x += y
    const comp = s.match(/^(?:int|let|var|const)?\s*([a-zA-Z_]\w*)\s*(\+=|-=|\*=)\s*(.+)$/);
    if (comp) {
      const op = comp[2][0];
      return { kind: 'assign', line, raw: s, target: comp[1], expr: `${comp[1]} ${op} (${comp[3]})` };
    }

    // Standard assignment: int x = 5 / let x = 5 / x = 5
    const assign = s.match(/^(?:int|long long|double|bool|let|const|var)?\s*([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (assign) {
      return { kind: 'assign', line, raw: s, target: assign[1], expr: assign[2] };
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

      // Skip function wrapper like `int main() {` or `function solve() {`
      if (/^(?:int|void|function)\s+\w+\s*\([^)]*\)\s*\{?$/.test(cur.text)) {
        idx++;
        continue;
      }
      if (/^return\b/.test(cur.text)) {
        idx++;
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

      // Regular statement (possibly multiple ; on one line)
      idx++;
      nodes.push(parseSingle(cur.line, cur.text));
    }
    return nodes;
  }

  return parseBlock(false);
}

function parsePython(source: string): BlockNode[] {
  const rawLines = source.split('\n');
  const items: Array<{ line: number; indent: number; text: string }> = [];
  for (let i = 0; i < rawLines.length; i++) {
    const noComment = rawLines[i].replace(/#.*$/, '');
    if (!noComment.trim()) continue;
    const indent = noComment.search(/\S/);
    items.push({ line: i + 1, indent, text: noComment.trim() });
  }

  let idx = 0;
  function parseBlock(minIndent: number): BlockNode[] {
    const nodes: BlockNode[] = [];
    while (idx < items.length && items[idx].indent >= minIndent) {
      const cur = items[idx];
      if (cur.text.startsWith('def ') || cur.text.startsWith('return ')) {
        idx++;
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
      const pM = cur.text.match(/^print\((.*)\)$/);
      if (pM) {
        nodes.push({ kind: 'print', line: cur.line, raw: cur.text, expr: pM[1] });
        continue;
      }
      const arrDecl = cur.text.match(/^([a-zA-Z_]\w*)\s*=\s*\[([^\]]*)\]$/);
      if (arrDecl) {
        nodes.push({ kind: 'assign', line: cur.line, raw: cur.text, target: `__ARR__${arrDecl[1]}`, expr: arrDecl[2] });
        continue;
      }
      const arrSet = cur.text.match(/^([a-zA-Z_]\w*)\[([^\]]+)\]\s*=\s*(.+)$/);
      if (arrSet) {
        nodes.push({ kind: 'array_set', line: cur.line, raw: cur.text, target: arrSet[1], indexExpr: arrSet[2], expr: arrSet[3] });
        continue;
      }
      const assign = cur.text.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (assign) {
        nodes.push({ kind: 'assign', line: cur.line, raw: cur.text, target: assign[1], expr: assign[2] });
        continue;
      }
      throw new Error(`Line ${cur.line}: Unsupported Python statement "${cur.text}".`);
    }
    return nodes;
  }

  return parseBlock(0);
}

export function traceCode(source: string, lang: TracerLang): TraceResult {
  try {
    const ast = lang === 'python' ? parsePython(source) : parseBraceLanguage(source);
    const vars: Record<string, number | string | boolean> = {};
    const arrays: Record<string, number[]> = {};
    const output: string[] = [];
    const events: TraceEvent[] = [];

    const snapshot = (
      line: number,
      event: TraceEvent['event'],
      explanation: string,
      highlights: number[] = [],
      extra?: Partial<TraceEvent>
    ) => {
      if (events.length >= MAX_STEPS) {
        throw new Error(`Execution stopped after ${MAX_STEPS} steps (step limit reached).`);
      }
      events.push({
        step: events.length + 1,
        line,
        event,
        vars: { ...vars },
        arrays: Object.fromEntries(Object.entries(arrays).map(([k, v]) => [k, [...v]])),
        highlights,
        output: [...output],
        explanation,
        ...extra,
      });
    };

    function execAssign(line: number, target: string, expr: string) {
      if (target.startsWith('__ARR__')) {
        const name = target.slice(7);
        const vals = expr.trim()
          ? expr.split(',').map((x) => Number(evalExpr(x.trim(), vars, arrays)))
          : [];
        arrays[name] = vals;
        snapshot(line, 'array_update', `Initialized array ${name} = [${vals.join(', ')}]`, [], {
          variable: name,
        });
        return;
      }
      const oldVal = vars[target];
      const val = evalExpr(expr, vars, arrays);
      vars[target] = val;
      snapshot(
        line,
        'variable_update',
        oldVal === undefined ? `Set ${target} = ${val}` : `Updated ${target}: ${oldVal} → ${val}`,
        [],
        { variable: target, oldValue: oldVal as string | number, newValue: val as string | number }
      );
    }

    function runNodes(nodes: BlockNode[]) {
      for (const node of nodes) {
        if (node.kind === 'assign' && node.target && node.expr !== undefined) {
          execAssign(node.line, node.target, node.expr);
        } else if (node.kind === 'array_set' && node.target && node.indexExpr && node.expr !== undefined) {
          const i = Number(evalExpr(node.indexExpr, vars, arrays));
          const val = Number(evalExpr(node.expr, vars, arrays));
          arrays[node.target][i] = val;
          snapshot(node.line, 'array_update', `Set ${node.target}[${i}] = ${val}`, [i], {
            variable: `${node.target}[${i}]`,
            newValue: val,
          });
        } else if (node.kind === 'swap' && node.swapA && node.swapB) {
          const ia = Number(evalExpr(node.swapA.idx, vars, arrays));
          const ib = Number(evalExpr(node.swapB.idx, vars, arrays));
          const tmp = arrays[node.swapA.arr][ia];
          arrays[node.swapA.arr][ia] = arrays[node.swapB.arr][ib];
          arrays[node.swapB.arr][ib] = tmp;
          snapshot(node.line, 'array_update', `Swapped indices ${ia} and ${ib}`, [ia, ib]);
        } else if (node.kind === 'print' && node.expr !== undefined) {
          const v = evalExpr(node.expr, vars, arrays);
          output.push(String(v));
          snapshot(node.line, 'output', `Printed: ${v}`);
        } else if (node.kind === 'if' && node.condExpr) {
          const ok = Boolean(evalExpr(node.condExpr, vars, arrays));
          snapshot(node.line, 'branch', `Condition (${node.condExpr}) evaluated to ${ok}`);
          if (ok && node.body) runNodes(node.body);
          else if (!ok && node.elseBody) runNodes(node.elseBody);
        } else if (node.kind === 'while' && node.condExpr) {
          while (evalExpr(node.condExpr, vars, arrays)) {
            snapshot(node.line, 'loop_check', `While (${node.condExpr}) is true`);
            if (node.body) runNodes(node.body);
          }
          snapshot(node.line, 'loop_check', `While (${node.condExpr}) is false — exit loop`);
        } else if (node.kind === 'for') {
          if (node.initRaw) {
            const initAst = parseBraceLanguage(node.initRaw + ';');
            runNodes(initAst);
          }
          while (!node.condExpr || Boolean(evalExpr(node.condExpr, vars, arrays))) {
            snapshot(node.line, 'loop_check', `For condition (${node.condExpr || 'true'}) is true`);
            if (node.body) runNodes(node.body);
            if (node.updateRaw) {
              const updAst = parseBraceLanguage(node.updateRaw + ';');
              runNodes(updAst);
            }
          }
          snapshot(node.line, 'loop_check', `For condition (${node.condExpr}) is false — exit loop`);
        }
      }
    }

    runNodes(ast);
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
