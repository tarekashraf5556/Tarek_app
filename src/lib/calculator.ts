/**
 * Tariq calculator engine.
 * A small, dependency-free expression evaluator (shunting-yard) so the app
 * never relies on eval/Function, which is unsafe and unreliable on Hermes.
 */

export type Token = { type: 'num'; value: string } | { type: 'op'; value: Op };
export type Op = '+' | '-' | '*' | '/';

const PRECEDENCE: Record<Op, number> = { '+': 1, '-': 1, '*': 2, '/': 2 };

export function isOp(ch: string): ch is Op {
  return ch === '+' || ch === '-' || ch === '*' || ch === '/';
}

/** Split a raw expression string into numbers and operators. */
export function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let num = '';
  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    if (/[0-9.]/.test(ch)) {
      num += ch;
    } else if (isOp(ch)) {
      if (num) {
        tokens.push({ type: 'num', value: num });
        num = '';
      }
      tokens.push({ type: 'op', value: ch });
    }
  }
  if (num) tokens.push({ type: 'num', value: num });
  return tokens;
}

/** Evaluate tokens. Returns null when the expression is incomplete or invalid. */
export function evaluateTokens(tokens: Token[]): number | null {
  if (tokens.length === 0) return null;
  if (tokens[tokens.length - 1].type === 'op') return null;

  const values: number[] = [];
  const ops: Op[] = [];

  const apply = (): boolean => {
    const op = ops.pop();
    const b = values.pop();
    const a = values.pop();
    if (op === undefined || a === undefined || b === undefined) return false;
    if (op === '/' && b === 0) return false;
    let r = 0;
    if (op === '+') r = a + b;
    else if (op === '-') r = a - b;
    else if (op === '*') r = a * b;
    else r = a / b;
    values.push(r);
    return true;
  };

  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    if (t.type === 'num') {
      const n = Number(t.value);
      if (!Number.isFinite(n)) return null;
      values.push(n);
      continue;
    }
    // Unary minus / plus at the start or right after another operator.
    const prev = tokens[i - 1];
    const unary = !prev || prev.type === 'op';
    if (unary) {
      if (t.value === '-') {
        const next = tokens[i + 1];
        if (!next || next.type !== 'num') return null;
        values.push(-Number(next.value));
        i += 1;
        continue;
      }
      if (t.value === '+') continue;
      return null;
    }
    while (ops.length > 0 && PRECEDENCE[ops[ops.length - 1]] >= PRECEDENCE[t.value]) {
      if (!apply()) return null;
    }
    ops.push(t.value);
  }

  while (ops.length > 0) {
    if (!apply()) return null;
  }
  if (values.length !== 1) return null;
  const result = values[0];
  return Number.isFinite(result) ? result : null;
}

/** Evaluate a raw expression string. */
export function evaluate(expr: string): number | null {
  return evaluateTokens(tokenize(expr));
}

/** Format a number for the display, trimming floating-point noise. */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return 'خطأ';
  const rounded = Math.round(n * 1e10) / 1e10;
  const s = String(rounded);
  if (s.length > 14) return rounded.toExponential(6);
  return s;
}

/** Pretty-print an expression with the calculator symbols. */
export function pretty(expr: string): string {
  return expr.replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
}
