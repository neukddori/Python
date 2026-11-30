/* ============================================================
   PyLite - a small, self-contained Python + turtle interpreter
   for the Python Quest learning site.
   No CDN, no dependencies. Runs entirely in the browser.
   Supports: print/input, variables, numbers, strings, f-strings,
   lists, dicts, if/elif/else, for/while, break/continue, functions,
   list comprehensions and the turtle module (animated drawing).
   ============================================================ */
(function (global) {
  'use strict';

  class PyError extends Error {
    constructor(message, line) {
      super(message);
      this.name = 'PyError';
      this.line = line || null;
    }
  }

  const KEYWORDS = new Set([
    'if', 'elif', 'else', 'for', 'while', 'def', 'return', 'break', 'continue',
    'pass', 'import', 'from', 'as', 'in', 'not', 'and', 'or', 'is', 'class',
    'global', 'nonlocal', 'try', 'except', 'finally', 'with', 'lambda', 'del',
    'True', 'False', 'None'
  ]);

  /* ---------------- Tokenizer ---------------- */

  function tokenize(src) {
    const text = String(src).replace(/\r\n?/g, '\n').replace(/\t/g, '    ');
    const tokens = [];
    const indentStack = [0];
    let i = 0;
    let line = 1;
    let depth = 0;
    let atLineStart = true;
    const n = text.length;

    const push = (t, v, extra) => {
      const tok = { t: t, v: v, line: line };
      if (extra) Object.assign(tok, extra);
      tokens.push(tok);
    };

    while (i < n) {
      if (atLineStart && depth === 0) {
        let j = i;
        let ind = 0;
        while (j < n && text[j] === ' ') { ind++; j++; }
        if (j >= n) { i = j; break; }
        if (text[j] === '\n') { i = j + 1; line++; continue; }
        if (text[j] === '#') {
          while (j < n && text[j] !== '\n') j++;
          i = j;
          continue;
        }
        const top = indentStack[indentStack.length - 1];
        if (ind > top) {
          indentStack.push(ind);
          push('INDENT');
        } else if (ind < top) {
          while (indentStack.length > 1 && indentStack[indentStack.length - 1] > ind) {
            indentStack.pop();
            push('DEDENT');
          }
          if (indentStack[indentStack.length - 1] !== ind) {
            throw new PyError('들여쓰기(indent)가 맞지 않아요. 스페이스 4칸으로 똑같이 맞춰 주세요.', line);
          }
        }
        i = j;
        atLineStart = false;
        continue;
      }

      const ch = text[i];

      if (ch === '\n') {
        if (depth === 0) { push('NEWLINE'); atLineStart = true; }
        i++;
        line++;
        continue;
      }
      if (ch === ' ' || ch === '\t') { i++; continue; }
      if (ch === '#') {
        while (i < n && text[i] !== '\n') i++;
        continue;
      }
      if (ch === '\\' && text[i + 1] === '\n') { i += 2; line++; continue; }

      // strings (with optional f prefix)
      if (ch === '"' || ch === "'" || ((ch === 'f' || ch === 'F') && (text[i + 1] === '"' || text[i + 1] === "'"))) {
        let isF = false;
        if (ch === 'f' || ch === 'F') { isF = true; i++; }
        const quote = text[i];
        i++;
        let raw = '';
        let closed = false;
        while (i < n) {
          const c = text[i];
          if (c === '\\') {
            const nx = text[i + 1];
            const map = { n: '\n', t: '\t', '\\': '\\', "'": "'", '"': '"', '0': '\0' };
            raw += (nx in map) ? map[nx] : nx;
            i += 2;
            continue;
          }
          if (c === quote) { closed = true; i++; break; }
          if (c === '\n') line++;
          raw += c;
          i++;
        }
        if (!closed) throw new PyError('문자열 따옴표를 닫아 주세요.', line);
        if (isF) push('FSTRING', raw);
        else push('STRING', raw);
        continue;
      }

      // numbers
      if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(text[i + 1] || ''))) {
        let j = i;
        while (j < n && /[0-9]/.test(text[j])) j++;
        if (text[j] === '.') { j++; while (j < n && /[0-9]/.test(text[j])) j++; }
        if (text[j] === 'e' || text[j] === 'E') {
          let k = j + 1;
          if (text[k] === '+' || text[k] === '-') k++;
          if (/[0-9]/.test(text[k] || '')) { while (k < n && /[0-9]/.test(text[k])) k++; j = k; }
        }
        push('NUMBER', parseFloat(text.slice(i, j)));
        i = j;
        continue;
      }

      // names (unicode letters allowed)
      if (/[\p{L}_]/u.test(ch)) {
        let j = i;
        while (j < n && /[\p{L}\p{N}_]/u.test(text[j])) j++;
        push('NAME', text.slice(i, j));
        i = j;
        continue;
      }

      // operators
      const three = text.substr(i, 3);
      const two = text.substr(i, 2);
      if (['**=', '//='].includes(three)) { push('OP', three); i += 3; continue; }
      if (['==', '!=', '<=', '>=', '**', '//', '+=', '-=', '*=', '/=', '%=', '->'].includes(two)) {
        push('OP', two); i += 2; continue;
      }
      if ('+-*/%<>=()[]{},:.;!&|^~'.includes(ch)) {
        if ('([{'.includes(ch)) depth++;
        if (')]}'.includes(ch)) depth = Math.max(0, depth - 1);
        push('OP', ch); i++; continue;
      }
      throw new PyError('이해할 수 없는 글자예요: "' + ch + '"', line);
    }

    if (!atLineStart && tokens.length && tokens[tokens.length - 1].t !== 'NEWLINE') push('NEWLINE');
    while (indentStack.length > 1) { indentStack.pop(); push('DEDENT'); }
    push('EOF');
    return tokens;
  }

  /* ---------------- Parser ---------------- */

  class Parser {
    constructor(tokens) {
      this.toks = tokens;
      this.pos = 0;
    }
    peek(o) { return this.toks[this.pos + (o || 0)]; }
    next() { return this.toks[this.pos++]; }
    check(t, v) {
      const tok = this.peek();
      if (!tok) return false;
      if (tok.t !== t) return false;
      return v === undefined ? true : tok.v === v;
    }
    eat(t, v) {
      if (this.check(t, v)) return this.next();
      return null;
    }
    expect(t, v, msg) {
      if (this.check(t, v)) return this.next();
      const tok = this.peek();
      throw new PyError(msg || ('여기서는 "' + (v || t) + '" 가 필요해요. 괄호 · 콜론(:) · 따옴표를 확인해 보세요.'), tok && tok.line);
    }
    skipNewlines() { while (this.check('NEWLINE')) this.next(); }

    parseProgram() {
      const body = [];
      this.skipNewlines();
      while (!this.check('EOF')) {
        const st = this.parseStatement();
        if (st) body.push(st);
        this.skipNewlines();
      }
      return { type: 'Program', body: body };
    }

    parseSuite() {
      this.expect('OP', ':');
      if (this.check('NEWLINE')) {
        this.next();
        const body = [];
        if (!this.check('INDENT')) {
          throw new PyError('콜론(:) 다음 줄은 스페이스 4칸으로 들여써야 해요.', this.peek().line);
        }
        this.next();
        while (!this.check('DEDENT') && !this.check('EOF')) {
          const st = this.parseStatement();
          if (st) body.push(st);
          if (this.check('NEWLINE')) this.next();
          else if (this.check('DEDENT') || this.check('EOF')) break;
        }
        this.eat('DEDENT');
        if (!body.length) throw new PyError('들여쓰기 된 코드가 필요해요.', this.peek().line);
        return body;
      }
      const body = [];
      body.push(this.parseStatement());
      while (this.eat('OP', ';')) body.push(this.parseStatement());
      return body;
    }

    parseStatement() {
      const tok = this.peek();
      if (!tok) return null;
      if (tok.t === 'NEWLINE') { this.next(); return null; }

      if (tok.t === 'NAME') {
        switch (tok.v) {
          case 'if': return this.parseIf();
          case 'while': return this.parseWhile();
          case 'for': return this.parseFor();
          case 'def': return this.parseDef();
          case 'import': return this.parseImport();
          case 'from': return this.parseFrom();
          case 'return': {
            this.next();
            let value = null;
            if (!this.check('NEWLINE') && !this.check('DEDENT') && !this.check('EOF') && !this.check('OP', ';')) {
              value = this.parseExprList();
            }
            return { type: 'Return', value: value, line: tok.line };
          }
          case 'break': this.next(); return { type: 'Break', line: tok.line };
          case 'continue': this.next(); return { type: 'Continue', line: tok.line };
          case 'pass': this.next(); return { type: 'Pass', line: tok.line };
          case 'global': case 'nonlocal': {
            this.next();
            const names = [];
            while (this.check('NAME')) { names.push(this.next().v); this.eat('OP', ','); }
            return { type: 'Pass', line: tok.line, names: names };
          }
          case 'class': throw new PyError('class(클래스)는 아직 지원하지 않아요. 함수(def)로 만들어 보세요!', tok.line);
          case 'try': throw new PyError('try/except는 아직 지원하지 않아요.', tok.line);
          case 'lambda': break;
          case 'del': {
            this.next();
            const target = this.parseExpr();
            return { type: 'ExprStmt', expr: { type: 'Del', target: target }, line: tok.line };
          }
        }
      }
      return this.parseSimple();
    }

    parseSimple() {
      const line = this.peek().line;
      const exprs = [this.parseExpr()];
      while (this.check('OP', ',')) { this.next(); exprs.push(this.parseExpr()); }
      let target = exprs.length > 1 ? { type: 'TupleLit', items: exprs, line: line } : exprs[0];

      const aug = ['+=', '-=', '*=', '/=', '%=', '//=', '**='];
      const tok = this.peek();
      if (tok && tok.t === 'OP' && (tok.v === '=' || aug.includes(tok.v))) {
        this.next();
        const value = this.parseExprList();
        if (tok.v === '=') return { type: 'Assign', target: target, value: value, line: line };
        return { type: 'AugAssign', target: target, op: tok.v.slice(0, -1), value: value, line: line };
      }
      return { type: 'ExprStmt', expr: target, line: line };
    }

    parseExprList() {
      const line = this.peek().line;
      const items = [this.parseExpr()];
      while (this.check('OP', ',')) {
        this.next();
        if (this.check('NEWLINE') || this.check('EOF')) break;
        items.push(this.parseExpr());
      }
      return items.length > 1 ? { type: 'TupleLit', items: items, line: line } : items[0];
    }

    parseIf() {
      const line = this.next().line;
      const branches = [];
      let elseBody = null;
      const test = this.parseExprList();
      const body = this.parseSuite();
      branches.push({ test: test, body: body });
      while (true) {
        if (this.check('NAME', 'elif')) {
          this.next();
          const t = this.parseExprList();
          const b = this.parseSuite();
          branches.push({ test: t, body: b });
          continue;
        }
        break;
      }
      if (this.check('NAME', 'else')) {
        this.next();
        elseBody = this.parseSuite();
      }
      return { type: 'If', branches: branches, elseBody: elseBody, line: line };
    }

    parseWhile() {
      const line = this.next().line;
      const test = this.parseExprList();
      const body = this.parseSuite();
      return { type: 'While', test: test, body: body, line: line };
    }

    parseFor() {
      const line = this.next().line;
      const targets = [this.parseTarget()];
      while (this.check('OP', ',')) { this.next(); targets.push(this.parseTarget()); }
      const target = targets.length > 1 ? { type: 'TupleLit', items: targets, line: line } : targets[0];
      this.expect('NAME', 'in', 'for 문에는 "in"이 필요해요. 예: for i in range(5):');
      const iter = this.parseExprList();
      const body = this.parseSuite();
      return { type: 'For', target: target, iter: iter, body: body, line: line };
    }

    // a for-loop / comprehension target: names, tuples, subscripts (never consumes "in")
    parseTarget() {
      let node = this.parsePostfix();
      return node;
    }

    parseDef() {
      const line = this.next().line;
      const nameTok = this.expect('NAME', undefined, 'def 다음에 함수 이름이 필요해요.');
      this.expect('OP', '(');
      const params = [];
      while (!this.check('OP', ')')) {
        const p = this.expect('NAME', undefined, '매개변수 이름이 필요해요.');
        let def = null;
        if (this.eat('OP', '=')) def = this.parseExpr();
        params.push({ name: p.v, def: def });
        if (!this.eat('OP', ',')) break;
      }
      this.expect('OP', ')');
      if (this.check('OP', '->')) { this.next(); this.parseExpr(); }
      const body = this.parseSuite();
      return { type: 'Def', name: nameTok.v, params: params, body: body, line: line };
    }

    parseImport() {
      const line = this.next().line;
      const names = [];
      do {
        const n = this.expect('NAME');
        let alias = null;
        if (this.check('NAME', 'as')) { this.next(); alias = this.expect('NAME').v; }
        names.push({ name: n.v, alias: alias });
      } while (this.eat('OP', ','));
      return { type: 'Import', names: names, line: line };
    }

    parseFrom() {
      const line = this.next().line;
      const mod = this.expect('NAME');
      // from turtle import *  /  from turtle import Turtle, Screen  /  from turtle import Turtle as T
      this.expect('NAME', 'import', 'from ... import 문에는 "import"가 필요해요. 예: from turtle import *');
      const names = [];
      if (this.check('OP', '*')) {
        this.next();
        names.push({ name: '*', alias: null });
      } else {
        do {
          const n = this.expect('NAME');
          let alias = null;
          if (this.check('NAME', 'as')) { this.next(); alias = this.expect('NAME').v; }
          names.push({ name: n.v, alias: alias });
        } while (this.eat('OP', ','));
      }
      return { type: 'Import', names: names, from: mod.v, line: line };
    }

    /* ---- expressions ---- */
    parseExpr() { return this.parseOr(); }

    parseOr() {
      let left = this.parseAnd();
      while (this.check('NAME', 'or')) {
        this.next();
        const right = this.parseAnd();
        left = { type: 'BoolOp', op: 'or', left: left, right: right };
      }
      return left;
    }
    parseAnd() {
      let left = this.parseNot();
      while (this.check('NAME', 'and')) {
        this.next();
        const right = this.parseNot();
        left = { type: 'BoolOp', op: 'and', left: left, right: right };
      }
      return left;
    }
    parseNot() {
      if (this.check('NAME', 'not')) {
        const line = this.next().line;
        return { type: 'UnaryOp', op: 'not', operand: this.parseNot(), line: line };
      }
      return this.parseComparison();
    }
    parseComparison() {
      let left = this.parseAdd();
      while (true) {
        const tok = this.peek();
        let op = null;
        if (tok.t === 'OP' && ['==', '!=', '<', '>', '<=', '>='].includes(tok.v)) { op = tok.v; this.next(); }
        else if (tok.t === 'NAME' && tok.v === 'in') { op = 'in'; this.next(); }
        else if (tok.t === 'NAME' && tok.v === 'is') { op = 'is'; this.next(); }
        else if (tok.t === 'NAME' && tok.v === 'not' && this.peek(1) && this.peek(1).v === 'in') {
          op = 'not in'; this.next(); this.next();
        } else break;
        const right = this.parseAdd();
        left = { type: 'Compare', op: op, left: left, right: right, line: tok.line };
      }
      return left;
    }
    parseAdd() {
      let left = this.parseMul();
      while (this.check('OP', '+') || this.check('OP', '-')) {
        const op = this.next().v;
        const right = this.parseMul();
        left = { type: 'BinOp', op: op, left: left, right: right };
      }
      return left;
    }
    parseMul() {
      let left = this.parseUnary();
      while (this.check('OP', '*') || this.check('OP', '/') || this.check('OP', '//') || this.check('OP', '%')) {
        const op = this.next().v;
        const right = this.parseUnary();
        left = { type: 'BinOp', op: op, left: left, right: right };
      }
      return left;
    }
    parseUnary() {
      if (this.check('OP', '-') || this.check('OP', '+')) {
        const op = this.next().v;
        return { type: 'UnaryOp', op: op, operand: this.parseUnary() };
      }
      return this.parsePower();
    }
    parsePower() {
      const base = this.parsePostfix();
      if (this.check('OP', '**')) {
        this.next();
        const exp = this.parseUnary();
        return { type: 'BinOp', op: '**', left: base, right: exp };
      }
      return base;
    }
    parsePostfix() {
      let node = this.parseAtom();
      while (true) {
        if (this.check('OP', '.')) {
          this.next();
          const name = this.expect('NAME', undefined, '"." 뒤에 이름이 필요해요.');
          node = { type: 'Attribute', obj: node, name: name.v, line: name.line };
        } else if (this.check('OP', '[')) {
          const line = this.next().line;
          const index = this.parseExpr();
          if (this.check('OP', ':')) {
            this.next();
            let end = null;
            if (!this.check('OP', ']')) end = this.parseExpr();
            this.expect('OP', ']');
            node = { type: 'Slice', obj: node, start: index, end: end, line: line };
          } else {
            this.expect('OP', ']');
            node = { type: 'Subscript', obj: node, index: index, line: line };
          }
        } else if (this.check('OP', '(')) {
          const line = this.next().line;
          const args = [];
          const kwargs = [];
          while (!this.check('OP', ')')) {
            if (this.check('NAME') && this.peek(1) && this.peek(1).t === 'OP' && this.peek(1).v === '=') {
              const kw = this.next().v;
              this.next();
              kwargs.push({ name: kw, value: this.parseExpr() });
            } else {
              args.push(this.parseExpr());
            }
            if (!this.eat('OP', ',')) break;
          }
          this.expect('OP', ')');
          node = { type: 'Call', callee: node, args: args, kwargs: kwargs, line: line };
        } else break;
      }
      return node;
    }

    parseAtom() {
      const tok = this.peek();
      if (!tok) throw new PyError('코드가 중간에 끝났어요.', 0);
      if (tok.t === 'NUMBER') { this.next(); return { type: 'Num', value: tok.v, line: tok.line }; }
      if (tok.t === 'STRING') { this.next(); return { type: 'Str', value: tok.v, line: tok.line }; }
      if (tok.t === 'FSTRING') { this.next(); return { type: 'FStr', raw: tok.v, line: tok.line }; }
      if (tok.t === 'NAME') {
        if (tok.v === 'True') { this.next(); return { type: 'Const', value: true, line: tok.line }; }
        if (tok.v === 'False') { this.next(); return { type: 'Const', value: false, line: tok.line }; }
        if (tok.v === 'None') { this.next(); return { type: 'Const', value: null, line: tok.line }; }
        if (tok.v === 'lambda') throw new PyError('lambda는 아직 지원하지 않아요. def로 함수를 만들어 보세요.', tok.line);
        if (KEYWORDS.has(tok.v)) {
          throw new PyError('"' + tok.v + '" 위치가 올바르지 않아요. 콜론(:)과 들여쓰기를 확인해 보세요.', tok.line);
        }
        this.next();
        return { type: 'Name', id: tok.v, line: tok.line };
      }
      if (tok.t === 'OP' && tok.v === '(') {
        this.next();
        if (this.check('OP', ')')) { this.next(); return { type: 'TupleLit', items: [], line: tok.line }; }
        const first = this.parseExpr();
        if (this.check('OP', ',')) {
          const items = [first];
          while (this.eat('OP', ',')) {
            if (this.check('OP', ')')) break;
            items.push(this.parseExpr());
          }
          this.expect('OP', ')');
          return { type: 'TupleLit', items: items, line: tok.line };
        }
        this.expect('OP', ')');
        return first;
      }
      if (tok.t === 'OP' && tok.v === '[') {
        this.next();
        if (this.check('OP', ']')) { this.next(); return { type: 'ListLit', items: [], line: tok.line }; }
        const first = this.parseExpr();
        if (this.check('NAME', 'for')) {
          // list comprehension
          this.next();
          const targets = [this.parseTarget()];
          while (this.check('OP', ',')) { this.next(); targets.push(this.parseTarget()); }
          const target = targets.length > 1 ? { type: 'TupleLit', items: targets, line: tok.line } : targets[0];
          this.expect('NAME', 'in');
          const iter = this.parseOr();
          let cond = null;
          if (this.check('NAME', 'if')) { this.next(); cond = this.parseOr(); }
          this.expect('OP', ']');
          return { type: 'ListComp', expr: first, target: target, iter: iter, cond: cond, line: tok.line };
        }
        const items = [first];
        while (this.eat('OP', ',')) {
          if (this.check('OP', ']')) break;
          items.push(this.parseExpr());
        }
        this.expect('OP', ']');
        return { type: 'ListLit', items: items, line: tok.line };
      }
      if (tok.t === 'OP' && tok.v === '{') {
        this.next();
        const entries = [];
        while (!this.check('OP', '}')) {
          const k = this.parseExpr();
          this.expect('OP', ':');
          const v = this.parseExpr();
          entries.push({ key: k, value: v });
          if (!this.eat('OP', ',')) break;
        }
        this.expect('OP', '}');
        return { type: 'DictLit', entries: entries, line: tok.line };
      }
      throw new PyError('여기서는 올바른 값이 와야 해요.', tok.line);
    }
  }

  /* ---------------- Runtime values ---------------- */

  class PyRange {
    constructor(start, stop, step) {
      this.start = start; this.stop = stop; this.step = step || 1;
      if (this.step === 0) throw new PyError('range()의 세 번째 값은 0이 될 수 없어요.');
    }
    toArray() {
      const out = [];
      if (this.step > 0) {
        for (let v = this.start; v < this.stop; v += this.step) {
          out.push(v);
          if (out.length > 100000) break;
        }
      } else {
        for (let v = this.start; v > this.stop; v += this.step) {
          out.push(v);
          if (out.length > 100000) break;
        }
      }
      return out;
    }
  }

  class PyDict {
    constructor() { this.map = new Map(); }
    key(k) {
      if (typeof k === 'string') return 's:' + k;
      if (typeof k === 'number') return 'n:' + k;
      if (typeof k === 'boolean') return 'n:' + (k ? 1 : 0);
      if (k === null) return 'null';
      return 'o:' + JSON.stringify(k);
    }
    set(k, v) { this.map.set(this.key(k), { k: k, v: v }); }
    get(k) { const e = this.map.get(this.key(k)); return e ? e.v : undefined; }
    has(k) { return this.map.has(this.key(k)); }
    delete(k) { return this.map.delete(this.key(k)); }
    keys() { return Array.from(this.map.values()).map(e => e.k); }
    values() { return Array.from(this.map.values()).map(e => e.v); }
    items() { return Array.from(this.map.values()).map(e => [e.k, e.v]); }
    get size() { return this.map.size; }
  }

  class Env {
    constructor(parent) { this.vars = new Map(); this.parent = parent || null; }
    get(name, line) {
      let e = this;
      while (e) {
        if (e.vars.has(name)) return e.vars.get(name);
        e = e.parent;
      }
      throw new PyError('"' + name + '"이(가) 정의되지 않았어요. 오타가 없는지, 먼저 값을 정했는지 확인해 보세요.', line);
    }
    has(name) {
      let e = this;
      while (e) { if (e.vars.has(name)) return true; e = e.parent; }
      return false;
    }
    setLocal(name, v) { this.vars.set(name, v); }
    assign(name, v) {
      let e = this;
      while (e) {
        if (e.vars.has(name)) { e.vars.set(name, v); return; }
        e = e.parent;
      }
      this.vars.set(name, v);
    }
  }

  const BreakSig = { sig: 'break' };
  class ReturnSig { constructor(v) { this.value = v; } }

  function isNum(v) { return typeof v === 'number' || typeof v === 'boolean'; }
  function num(v) { return typeof v === 'boolean' ? (v ? 1 : 0) : v; }
  function truthy(v) {
    if (v === null || v === undefined || v === false) return false;
    if (v === 0) return false;
    if (typeof v === 'string') return v.length > 0;
    if (Array.isArray(v)) return v.length > 0;
    if (v instanceof PyDict) return v.size > 0;
    if (v instanceof PyRange) return true;
    return true;
  }

  function toStr(v, repr) {
    if (v === null || v === undefined) return 'None';
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (typeof v === 'number') {
      if (Number.isInteger(v)) return String(v);
      let s = String(Math.round(v * 1e10) / 1e10);
      return s;
    }
    if (typeof v === 'string') return repr ? "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'" : v;
    if (Array.isArray(v)) return '[' + v.map(x => toStr(x, true)).join(', ') + ']';
    if (v instanceof PyDict) return '{' + v.items().map(it => toStr(it[0], true) + ': ' + toStr(it[1], true)).join(', ') + '}';
    if (v instanceof PyRange) return 'range(' + v.start + ', ' + v.stop + ')';
    if (typeof v === 'function' || (v && v.__type === 'function')) return '<function ' + (v.name || '') + '>';
    if (v && v.__type === 'builtin') return '<built-in function ' + v.name + '>';
    if (v && v.__type === 'module') return '<module ' + v.name + '>';
    if (v && v.__type === 'turtle') return '<turtle>';
    return String(v);
  }

  function pyEquals(a, b) {
    if (isNum(a) && isNum(b)) return num(a) === num(b);
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      return a.every((x, i) => pyEquals(x, b[i]));
    }
    if (a instanceof PyDict && b instanceof PyDict) {
      if (a.size !== b.size) return false;
      return a.keys().every(k => b.has(k) && pyEquals(a.get(k), b.get(k)));
    }
    return a === b;
  }

  function pyCompare(op, a, b, line) {
    switch (op) {
      case '==': return pyEquals(a, b);
      case '!=': return !pyEquals(a, b);
      case 'is': return a === b;
      case 'in': {
        if (typeof b === 'string') return b.indexOf(toStr(a)) >= 0;
        if (Array.isArray(b)) return b.some(x => pyEquals(x, a));
        if (b instanceof PyDict) return b.has(a);
        if (b instanceof PyRange) return b.toArray().some(x => x === a);
        throw new PyError('in 연산자는 문자열, 리스트, 딕셔너리 뒤에만 쓸 수 있어요.', line);
      }
      case 'not in': return !pyCompare('in', a, b, line);
      case '<': case '>': case '<=': case '>=': {
        if (isNum(a) && isNum(b)) {
          const x = num(a), y = num(b);
          if (op === '<') return x < y;
          if (op === '>') return x > y;
          if (op === '<=') return x <= y;
          return x >= y;
        }
        if (typeof a === 'string' && typeof b === 'string') {
          if (op === '<') return a < b;
          if (op === '>') return a > b;
          if (op === '<=') return a <= b;
          return a >= b;
        }
        throw new PyError('크기 비교는 숫자끼리, 또는 문자열끼리만 할 수 있어요.', line);
      }
    }
    throw new PyError('지원하지 않는 비교 연산자예요: ' + op, line);
  }

  function pyAdd(a, b, line) {
    if (isNum(a) && isNum(b)) return num(a) + num(b);
    if (typeof a === 'string' && typeof b === 'string') return a + b;
    if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
    if (typeof a === 'string' && isNum(b)) throw new PyError('문자열과 숫자는 바로 더할 수 없어요. str(숫자)로 문자열로 바꿔 보세요.', line);
    if (isNum(a) && typeof b === 'string') throw new PyError('숫자와 문자열은 바로 더할 수 없어요. str(숫자)로 문자열로 바꿔 보세요.', line);
    throw new PyError('이 둘은 + 로 더할 수 없어요: ' + toStr(a, true) + ' + ' + toStr(b, true), line);
  }

  function pyMul(a, b, line) {
    if (isNum(a) && isNum(b)) return num(a) * num(b);
    if (typeof a === 'string' && isNum(b)) return a.repeat(Math.max(0, Math.floor(num(b))));
    if (isNum(a) && typeof b === 'string') return b.repeat(Math.max(0, Math.floor(num(a))));
    if (Array.isArray(a) && isNum(b)) {
      const out = [];
      for (let k = 0; k < Math.floor(num(b)); k++) out.push.apply(out, a);
      return out;
    }
    if (isNum(a) && Array.isArray(b)) {
      const out = [];
      for (let k = 0; k < Math.floor(num(a)); k++) out.push.apply(out, b);
      return out;
    }
    throw new PyError('이 둘은 * 로 곱할 수 없어요.', line);
  }

  function pyBinOp(op, a, b, line) {
    switch (op) {
      case '+': return pyAdd(a, b, line);
      case '-': if (isNum(a) && isNum(b)) return num(a) - num(b); break;
      case '*': return pyMul(a, b, line);
      case '/': {
        if (isNum(a) && isNum(b)) {
          if (num(b) === 0) throw new PyError('0으로 나눌 수 없어요.', line);
          return num(a) / num(b);
        }
        break;
      }
      case '//': {
        if (isNum(a) && isNum(b)) {
          if (num(b) === 0) throw new PyError('0으로 나눌 수 없어요.', line);
          return Math.floor(num(a) / num(b));
        }
        break;
      }
      case '%': {
        if (isNum(a) && isNum(b)) {
          if (num(b) === 0) throw new PyError('0으로 나눌 수 없어요.', line);
          return ((num(a) % num(b)) + num(b)) % num(b);
        }
        /* '...' % 값  →  옛날(％) 서식 문자열 만들기 : '%.2f' % jumsu, '%d원' % (a, b) */
        if (typeof a === 'string') return pyPercentFormat(a, b, line);
        break;
      }
      case '**': return Math.pow(num(a), num(b));
    }
    throw new PyError('이 값들에는 "' + op + '" 연산을 할 수 없어요: ' + toStr(a, true) + ' ' + op + ' ' + toStr(b, true), line);
  }

  /* ---------------- 옛날 % 서식 문자열 ----------------
     '%.2f'%jumsu  →  '91.75'
     '%d원 %d개' % (a, b)  →  값 두 개를 순서대로 넣기
     %%  →  글자 그대로의 %  (예: '20%% 할인' → '20% 할인')
     지원: d i u o x X e E f F g s r c %                                        */

  function pyPadNumber(s, width, zeroFill, leftAlign) {
    if (!width || s.length >= width) return s;
    const padLen = width - s.length;
    if (leftAlign) return s + ' '.repeat(padLen);
    if (zeroFill) {
      const sign = (s[0] === '-' || s[0] === '+' || s[0] === ' ') ? s[0] : '';
      const body = sign ? s.slice(1) : s;
      return sign + '0'.repeat(padLen) + body;
    }
    return ' '.repeat(padLen) + s;
  }

  function pyPercentOne(conv, v, width, prec, flags, line) {
    const leftAlign = flags.indexOf('-') >= 0;
    const zeroFill = flags.indexOf('0') >= 0 && !leftAlign;
    const plus = flags.indexOf('+') >= 0;
    let out;
    if (conv === 'd' || conv === 'i' || conv === 'u') {
      if (!isNum(v) && typeof v !== 'string') {
        throw new PyError("'%d' 에는 숫자가 와야 해요. 지금은 " + toStr(v, true) + ' 예요.', line);
      }
      let n = Math.trunc(num(isNum(v) ? v : parseFloat(v)));
      if (isNaN(n)) throw new PyError("'%d' 에 숫자로 바꿀 수 없는 값이 왔어요: " + toStr(v, true), line);
      out = String(Math.abs(n));
      if (n < 0) out = '-' + out;
      else if (plus) out = '+' + out;
      else if (flags.indexOf(' ') >= 0) out = ' ' + out;
      return pyPadNumber(out, width, zeroFill, leftAlign);
    }
    if (conv === 'o' || conv === 'x' || conv === 'X') {
      if (!isNum(v)) throw new PyError("'%" + conv + "' 에는 숫자가 와야 해요. 지금은 " + toStr(v, true) + ' 예요.', line);
      const n = Math.trunc(num(v));
      out = conv === 'o' ? n.toString(8) : n.toString(16);
      if (conv === 'X') out = out.toUpperCase();
      return pyPadNumber(out, width, zeroFill, leftAlign);
    }
    if (conv === 'f' || conv === 'F') {
      if (!isNum(v)) throw new PyError("'%f' 에는 숫자가 와야 해요. 지금은 " + toStr(v, true) + ' 예요. input() 값은 float() 로 바꿔 보세요.', line);
      out = num(v).toFixed(prec === null ? 6 : prec);
      if (conv === 'F') out = out.toUpperCase();
      if (num(v) >= 0) { if (plus) out = '+' + out; else if (flags.indexOf(' ') >= 0) out = ' ' + out; }
      return pyPadNumber(out, width, zeroFill, leftAlign);
    }
    if (conv === 'e' || conv === 'E') {
      if (!isNum(v)) throw new PyError("'%e' 에는 숫자가 와야 해요. 지금은 " + toStr(v, true) + ' 예요. input() 값은 float() 로 바꿔 보세요.', line);
      out = num(v).toExponential(prec === null ? 6 : prec);
      /* 파이썬은 지수를 두 자리로 맞춰요: 1.234500e+3 → 1.234500e+03 */
      out = out.replace(/e([+-])(\d)$/, (m, sign, digit) => 'e' + sign + '0' + digit);
      if (conv === 'E') out = out.toUpperCase();
      if (num(v) >= 0) { if (plus) out = '+' + out; else if (flags.indexOf(' ') >= 0) out = ' ' + out; }
      return pyPadNumber(out, width, zeroFill, leftAlign);
    }
    if (conv === 'g' || conv === 'G') {
      if (!isNum(v)) throw new PyError("'%g' 에는 숫자가 와야 해요. 지금은 " + toStr(v, true) + ' 예요.', line);
      const p = prec === null || prec === 0 ? 6 : prec;
      const n = num(v);
      out = Math.abs(n) !== 0 && (Math.abs(n) < 1e-4 || Math.abs(n) >= Math.pow(10, p)) ? n.toExponential(p - 1) : toStr(Math.round(n * Math.pow(10, p)) / Math.pow(10, p));
      if (conv === 'G') out = out.toUpperCase();
      return pyPadNumber(out, width, zeroFill, leftAlign);
    }
    if (conv === 'c') {
      out = typeof v === 'number' ? String.fromCharCode(num(v)) : toStr(v).charAt(0);
      return pyPadNumber(out, width, false, leftAlign);
    }
    if (conv === 'r') { out = toStr(v, true); return pyPadNumber(out, width, false, leftAlign); }
    if (conv === 's' || conv === '%') {
      out = toStr(v);
      if (conv === '%') {
        const n = num(v);
        out = n.toFixed(prec === null ? 6 : prec) + '%';
      } else if (prec !== null && typeof v !== 'string') {
        out = out.slice(0, prec);
      }
      return pyPadNumber(out, width, false, leftAlign);
    }
    throw new PyError("'%' 서식에서 '%" + conv + "' 은(는) 지원하지 않아요. %d, %f, %s, %.2f 를 써 보세요.", line);
  }

  function pyPercentFormat(fmt, value, line) {
    const args = Array.isArray(value) ? value : [value];
    let used = 0;
    let out = '';
    let i = 0;
    while (i < fmt.length) {
      const ch = fmt[i];
      if (ch !== '%') { out += ch; i++; continue; }
      if (fmt[i + 1] === '%') { out += '%'; i += 2; continue; }
      let j = i + 1;
      let flags = '';
      while (j < fmt.length && '-+ 0#'.indexOf(fmt[j]) >= 0) { flags += fmt[j]; j++; }
      let widthTxt = '';
      while (j < fmt.length && /[0-9]/.test(fmt[j])) { widthTxt += fmt[j]; j++; }
      let prec = null;
      if (fmt[j] === '.') {
        j++;
        let p = '';
        while (j < fmt.length && /[0-9]/.test(fmt[j])) { p += fmt[j]; j++; }
        prec = p === '' ? 0 : parseInt(p, 10);
      }
      if (j >= fmt.length) {
        throw new PyError("'%' 뒤에 서식 글자(d, f, s …)가 없어요. '%.2f' 처럼 써 주세요. (글자 그대로의 %는 '%%')", line);
      }
      const conv = fmt[j];
      j++;
      if ('diouxXeEfFgGsrc%'.indexOf(conv) < 0) {
        throw new PyError("'%" + conv + "' 서식은 몰라요. %d(정수) · %f(실수) · %s(글자) · %%(글자 %) 를 써 보세요.", line);
      }
      if (used >= args.length) {
        throw new PyError("'%' 서식에 넣을 값이 모자라요. '%' 개수와 값을 맞춰 주세요.", line);
      }
      out += pyPercentOne(conv, args[used], widthTxt ? parseInt(widthTxt, 10) : 0, prec, flags, line);
      used++;
      i = j;
    }
    if (used < args.length) {
      throw new PyError("'%' 서식에 값이 남았어요. '%' 기호 " + used + '개에 값 ' + args.length + '개가 왔어요.', line);
    }
    return out;
  }

  /* ---------------- Turtle engine ---------------- */

  function createTurtleEngine() {
    const MAX_TURTLE_CMDS = 6000;
    const st = {
      x: 0, y: 0, heading: 0, pen: true, visible: true,
      pencolor: '#1b1b2f', fillcolor: null, pensize: 3,
      cmds: [], dots: 0, fills: 0, texts: [], turns: 0,
      colors: [], totalLength: 0, moveCount: 0, penMoves: 0,
      lines: [], speed: 5, shape: 'turtle'
    };

    function rememberColor(c) {
      if (typeof c === 'string' && st.colors.indexOf(c) < 0) st.colors.push(c);
    }

    function moveTo(dist, sign) {
      const rad = (st.heading * Math.PI) / 180;
      const nx = st.x + Math.cos(rad) * dist * sign;
      const ny = st.y + Math.sin(rad) * dist * sign;
      const from = { x: st.x, y: st.y };
      st.x = nx; st.y = ny;
      st.moveCount++;
      if (st.pen && Math.abs(dist) > 0.0001) {
        if (st.cmds.length > MAX_TURTLE_CMDS) {
          throw new PyError('그림이 너무 복잡해요! (선 6000개 초과) 반복 횟수를 줄여 보세요.');
        }
        st.cmds.push({ k: 'line', x1: from.x, y1: from.y, x2: nx, y2: ny, color: st.pencolor, w: st.pensize });
        st.totalLength += Math.abs(dist);
        st.penMoves++;
      }
      // 채우기 도형은 펜을 들어 이동한 구간도 외곽선의 일부로 기록합니다(진짜 turtle과 같아요).
      if (st.filling && st.fillPts && Math.abs(dist) > 0.0001) st.fillPts.push({ x: nx, y: ny });
      return { from: from, to: { x: nx, y: ny } };
    }

    function rotate(deg) { st.heading = ((st.heading + deg) % 360 + 360) % 360; st.turns++; }

    function normalizeColor(c) {
      if (Array.isArray(c) && c.length >= 3) {
        const r = Math.max(0, Math.min(255, Math.round(num(c[0]) * (num(c[0]) <= 1 ? 255 : 1))));
        const g = Math.max(0, Math.min(255, Math.round(num(c[1]) * (num(c[1]) <= 1 ? 255 : 1))));
        const b = Math.max(0, Math.min(255, Math.round(num(c[2]) * (num(c[2]) <= 1 ? 255 : 1))));
        return 'rgb(' + r + ',' + g + ',' + b + ')';
      }
      if (typeof c !== 'string') return c;
      const named = {
        red: '#e33', green: '#2ea44f', blue: '#2b6cff', yellow: '#ffd93b', orange: '#ff8c1a',
        purple: '#8e44ff', pink: '#ff7bd5', black: '#111111', white: '#ffffff', gray: '#999999',
        grey: '#999999', brown: '#8b5a2b', gold: '#ffcc33', cyan: '#33e0ff', magenta: '#ff4dd2',
        navy: '#1b2a6b', lime: '#b6ff3b', skyblue: '#87cefa', violet: '#c46bff', turquoise: '#40e0d0'
      };
      const key = c.toLowerCase().replace(/\s/g, '');
      if (named[key]) return named[key];
      return c;
    }

    function turtle(x, y, text, size) {
      st.cmds.push({ k: 'turtle', x: st.x, y: st.y, heading: st.heading, visible: st.visible });
    }

    const api = {
      forward: function (d) { moveTo(toNum(d, 'forward'), 1); return null; },
      fd: function (d) { return api.forward(d); },
      backward: function (d) { moveTo(toNum(d, 'backward'), -1); return null; },
      back: function (d) { return api.backward(d); },
      bk: function (d) { return api.backward(d); },
      right: function (a) { rotate(-toNum(a, 'right')); return null; },
      rt: function (a) { return api.right(a); },
      left: function (a) { rotate(toNum(a, 'left')); return null; },
      lt: function (a) { return api.left(a); },
      goto: function (x, y) {
        if (y === undefined || y === null) {
          if (Array.isArray(x)) { y = x[1]; x = x[0]; }
          else throw new PyError('goto()에는 x, y 두 값이 필요해요. 예: goto(100, 50)');
        }
        const from = { x: st.x, y: st.y };
        st.x = toNum(x, 'goto'); st.y = toNum(y, 'goto');
        st.moveCount++;
        const moved = Math.abs(st.x - from.x) > 0.001 || Math.abs(st.y - from.y) > 0.001;
        if (st.pen && moved) {
          st.cmds.push({ k: 'line', x1: from.x, y1: from.y, x2: st.x, y2: st.y, color: st.pencolor, w: st.pensize });
          st.totalLength += Math.hypot(st.x - from.x, st.y - from.y);
          st.penMoves++;
        }
        if (st.filling && st.fillPts && moved) st.fillPts.push({ x: st.x, y: st.y });
        return null;
      },
      setpos: function (x, y) { return api.goto(x, y); },
      setposition: function (x, y) { return api.goto(x, y); },
      setheading: function (a) { st.heading = ((toNum(a, 'setheading') % 360) + 360) % 360; return null; },
      seth: function (a) { return api.setheading(a); },
      home: function () { api.goto(0, 0); api.setheading(0); return null; },
      penup: function () { st.pen = false; return null; },
      pu: function () { return api.penup(); },
      up: function () { return api.penup(); },
      pendown: function () { st.pen = true; return null; },
      pd: function () { return api.pendown(); },
      down: function () { return api.pendown(); },
      pensize: function (w) { if (w !== undefined) st.pensize = Math.max(1, toNum(w, 'pensize')); return null; },
      width: function (w) { return api.pensize(w); },
      color: function (a, b) {
        if (a === undefined) return st.pencolor;
        if (Array.isArray(a) && !b) { st.pencolor = normalizeColor(a); st.fillcolor = st.pencolor; }
        else {
          st.pencolor = normalizeColor(a);
          rememberColor(st.pencolor);
          if (b !== undefined) { st.fillcolor = normalizeColor(b); rememberColor(st.fillcolor); }
          else st.fillcolor = st.pencolor;
        }
        return null;
      },
      pencolor: function (a) {
        if (a === undefined) return st.pencolor;
        st.pencolor = normalizeColor(a);
        rememberColor(st.pencolor);
        return null;
      },
      fillcolor: function (a) {
        if (a === undefined) return st.fillcolor;
        st.fillcolor = normalizeColor(a);
        rememberColor(st.fillcolor);
        return null;
      },
      begin_fill: function () { st.filling = true; st.fillStart = { x: st.x, y: st.y }; st.fillPts = [{ x: st.x, y: st.y }]; return null; },
      end_fill: function () {
        if (st.filling && st.fillPts && st.fillPts.length > 2) {
          st.fills++;
          st.cmds.push({ k: 'fill', pts: st.fillPts.slice(), color: st.fillcolor || st.pencolor });
        }
        st.filling = false; st.fillPts = [];
        return null;
      },
      circle: function (radius, extent, steps) {
        const r = toNum(radius, 'circle');
        const ext = extent === undefined ? 360 : toNum(extent, 'circle');
        const n = steps ? Math.max(3, Math.floor(toNum(steps, 'circle'))) : Math.max(8, Math.ceil(Math.abs(ext) / 8));
        const stepAngle = ext / n;
        const arcLen = 2 * Math.abs(r) * Math.sin(Math.abs(stepAngle) * Math.PI / 360);
        for (let k = 0; k < n; k++) {
          rotate(r > 0 ? stepAngle : -stepAngle);
          moveTo(arcLen, 1);
        }
        return null;
      },
      dot: function (size, color) {
        const r = size === undefined ? Math.max(6, st.pensize * 2) : toNum(size, 'dot') / 2;
        const c = color === undefined ? st.pencolor : normalizeColor(color);
        rememberColor(c);
        st.dots++;
        st.dots = st.dots;
        st.cmds.push({ k: 'dot', x: st.x, y: st.y, r: Math.max(1.5, r), color: c });
        st.dotCount = (st.dotCount || 0) + 1;
        return null;
      },
      write: function (text, move, align, font) {
        const t = toStr(text);
        st.texts.push(t);
        st.cmds.push({ k: 'text', x: st.x, y: st.y, text: t, color: st.pencolor, size: 12 });
        return null;
      },
      stamp: function () { st.cmds.push({ k: 'stamp', x: st.x, y: st.y, heading: st.heading }); st.dots = st.dots || 0; st.dotCount = (st.dotCount || 0) + 1; return null; },
      speed: function (s) { if (s !== undefined) st.speed = toNum(s, 'speed'); return null; },
      hideturtle: function () { st.visible = false; return null; },
      ht: function () { st.visible = false; return null; },
      showturtle: function () { st.visible = true; return null; },
      st: function () { st.visible = true; return null; },
      shape: function (name) {
        // shape("turtle") 처럼 모양을 바꾸면 캔버스 거북이도 그 모양으로 그립니다.
        if (name === undefined) return st.shape;
        st.shape = toStr(name).toLowerCase();
        st.cmds.push({ k: 'shape', name: st.shape, x: st.x, y: st.y, heading: st.heading });
        return null;
      },
      bgcolor: function (c) { if (c !== undefined) { st.bgcolor = normalizeColor(c); } return null; },
      title: function (t) { if (t !== undefined) st.title = toStr(t); return null; },
      setup: function () { return null; },
      screensize: function () { return [800, 600]; },
      tracer: function () { return null; },
      update: function () { return null; },
      delay: function () { return null; },
      clear: function () { st.cmds = []; st.totalLength = 0; st.penMoves = 0; st.dots = 0; st.dotCount = 0; st.texts = []; st.fills = 0; st.x = 0; st.y = 0; st.heading = 0; return null; },
      reset: function () { return api.clear(); },
      done: function () { return null; },
      mainloop: function () { return null; },
      exitonclick: function () { return null; },
      bye: function () { return null; },
      position: function () { return [st.x, st.y]; },
      pos: function () { return [st.x, st.y]; },
      xcor: function () { return st.x; },
      ycor: function () { return st.y; },
      heading: function () { return st.heading; },
      isdown: function () { return st.pen; },
      distance: function (x, y) { return Math.hypot(st.x - num(x), st.y - (y === undefined ? num(x) : num(y))); }
    };

    // fill points collection on moves
    const origMove = api.forward;
    function toNum(v, fn) {
      if (isNum(v)) return num(v);
      if (typeof v === 'string' && v.trim() !== '' && !isNaN(Number(v))) return Number(v);
      throw new PyError('turtle.' + fn + '()에는 숫자가 들어가야 해요. 지금 받은 값: ' + toStr(v, true));
    }

    api.fd = function (d) { return api.forward(d); };
    api.back = function (d) { return api.backward(d); };
    api.bk = function (d) { return api.backward(d); };
    api.setpos = function (x, y) { return api.goto(x, y); };
    api.setposition = function (x, y) { return api.goto(x, y); };

    st.fillPts = [];
    st.filling = false;
    st.dotCount = 0;

    return { state: st, api: api };
  }

  /* ---------------- Analyzer for turtle drawings ---------------- */

  function analyzeTurtle(state) {
    const lines = state.cmds.filter(c => c.k === 'line');
    const widths = lines.map(c => c.w || 1);
    const strokes = [];
    let cur = null;
    let prevEnd = null;
    for (const c of lines) {
      const sameStart = prevEnd && Math.abs(c.x1 - prevEnd.x) < 0.5 && Math.abs(c.y1 - prevEnd.y) < 0.5;
      if (!cur || !sameStart) {
        cur = { pts: [{ x: c.x1, y: c.y1 }, { x: c.x2, y: c.y2 }], length: 0 };
        strokes.push(cur);
      } else {
        cur.pts.push({ x: c.x2, y: c.y2 });
      }
      cur.length += Math.hypot(c.x2 - c.x1, c.y2 - c.y1);
      prevEnd = { x: c.x2, y: c.y2 };
    }
    strokes.forEach(s => {
      const a = s.pts[0], b = s.pts[s.pts.length - 1];
      s.closed = s.pts.length > 3 && Math.hypot(a.x - b.x, a.y - b.y) < 3;
      s.segments = s.pts.length - 1;
      s.bbox = bboxOf(s.pts);
      s.angles = [];
      for (let i = 0; i < s.pts.length; i++) {
        s.angles.push(turnAngle(s.pts, i));
      }
    });
    const allPts = [];
    lines.forEach(c => { allPts.push({ x: c.x1, y: c.y1 }, { x: c.x2, y: c.y2 }); });
    const longest = strokes.slice().sort((p, q) => q.length - p.length)[0] || null;
    const bbox = bboxOf(allPts);
    return {
      strokes: strokes,
      strokeCount: strokes.length,
      longest: longest,
      segments: lines.length,
      totalLength: Math.round(state.totalLength * 10) / 10,
      bbox: bbox,
      width: bbox ? bbox.maxX - bbox.minX : 0,
      height: bbox ? bbox.maxY - bbox.minY : 0,
      colors: state.colors.slice(),
      colorCount: state.colors.length,
      lineWidths: widths,
      maxLineWidth: widths.length ? Math.max.apply(null, widths) : 0,
      minLineWidth: widths.length ? Math.min.apply(null, widths) : 0,
      turns: state.turns,
      dots: state.dotCount || 0,
      fills: state.fills,
      texts: state.texts.slice(),
      commands: state.cmds.length
    };
  }

  function bboxOf(pts) {
    if (!pts || !pts.length) return null;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(p => {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    });
    return { minX: minX, maxX: maxX, minY: minY, maxY: maxY };
  }

  function turnAngle(pts, i) {
    const n = pts.length;
    if (n < 3) return 0;
    let prev, next;
    if (i === 0) { prev = pts[n - 1]; next = pts[1]; }
    else if (i === n - 1) { prev = pts[n - 2]; next = pts[0]; }
    else { prev = pts[i - 1]; next = pts[i + 1]; }
    const a1 = Math.atan2(pts[i].y - prev.y, pts[i].x - prev.x);
    const a2 = Math.atan2(next.y - pts[i].y, next.x - pts[i].x);
    let d = (a2 - a1) * 180 / Math.PI;
    while (d <= -180) d += 360;
    while (d > 180) d -= 360;
    return d;
  }

  /* ---------------- Interpreter ---------------- */

  function run(code, options) {
    options = options || {};
    const inputs = (options.inputs || []).slice();
    const turtleEngine = createTurtleEngine();
    const turtleModule = { __type: 'module', name: 'turtle', attrs: turtleEngine.api };
    const turtleObj = { __type: 'turtle', api: turtleEngine.api };
    const screenObj = {
      __type: 'module', name: 'screen', attrs: {
        bgcolor: turtleEngine.api.bgcolor,
        setup: turtleEngine.api.setup,
        screensize: turtleEngine.api.screensize,
        title: turtleEngine.api.title,
        tracer: turtleEngine.api.tracer,
        update: turtleEngine.api.update,
        delay: turtleEngine.api.delay,
        exitonclick: function () { return null; },
        bye: function () { return null; }
      }
    };
    // t = turtle.Turtle() : 거북이 객체는 모듈의 명령을 그대로 이어받아 t.forward(...) 처럼 씁니다.
    turtleModule.attrs.Turtle = function () { return turtleObj; };
    turtleModule.attrs.Screen = function () { return screenObj; };
    turtleModule.attrs.screen = function () { return screenObj; };

    const outChunks = [];
    let buffer = '';
    let steps = 0;
    const MAX_STEPS = options.maxSteps || 60000;
    const MAX_OUTPUT_LINES = 500;
    const features = new Set();
    const calls = new Set();
    const MAX_DEPTH = 160;
    let depth = 0;

    const globals = new Env(null);
    globals.setLocal('turtle', turtleModule);
    globals.setLocal('Turtle', builtin('Turtle', turtleModule.attrs.Turtle));
    globals.setLocal('Screen', builtin('Screen', turtleModule.attrs.Screen));
    // turtle 명령을 import 없이 바로 쓸 수 있게 미리 묶어 둡니다 (from turtle import * 효과)
    Object.keys(turtleEngine.api).forEach(function (k) {
      globals.setLocal(k, builtin(k, turtleEngine.api[k]));
    });
    globals.setLocal('True', true);
    globals.setLocal('False', false);
    globals.setLocal('None', null);
    globals.setLocal('math', {
      __type: 'module', name: 'math', attrs: {
        pi: Math.PI,
        sqrt: function (x) { return Math.sqrt(num(x)); },
        floor: function (x) { return Math.floor(num(x)); },
        ceil: function (x) { return Math.ceil(num(x)); },
        abs: function (x) { return Math.abs(num(x)); }
      }
    });

    function write(text) {
      buffer += text;
      let idx;
      while ((idx = buffer.indexOf('\n')) >= 0) {
        outChunks.push(buffer.slice(0, idx));
        buffer = buffer.slice(idx + 1);
        if (outChunks.length > MAX_OUTPUT_LINES) {
          throw new PyError('출력이 너무 많아요! (500줄 초과) 반복 횟수를 줄이거나 print() 위치를 확인해 보세요.');
        }
      }
      if (buffer.length > 20000) {
        throw new PyError('출력이 너무 길어요! print()를 반복문 밖으로 옮겨 보세요.');
      }
    }

    function flushOut() {
      if (buffer.length) { outChunks.push(buffer); buffer = ''; }
      return outChunks.slice();
    }

    function step(line) {
      steps++;
      if (steps > MAX_STEPS) {
        throw new PyError('코드가 너무 오래 걸려요! 무한 반복(while True)에 빠진 것 같아요. 반복이 끝나는 조건을 확인해 보세요.', line);
      }
    }

    function iterableOf(v, line) {
      if (Array.isArray(v)) return v;
      if (typeof v === 'string') return v.split('');
      if (v instanceof PyRange) return v.toArray();
      if (v instanceof PyDict) return v.keys();
      throw new PyError('for 문 뒤에는 리스트, 문자열, range()가 와야 해요. 지금은 ' + toStr(v, true) + ' 이에요.', line);
    }

    function assignTarget(target, value, env, line) {
      if (target.type === 'Name') { env.assign(target.id, value); return; }
      if (target.type === 'TupleLit') {
        const arr = Array.isArray(value) ? value : iterableOf(value, line);
        if (arr.length !== target.items.length) {
          throw new PyError('왼쪽 변수 개수(' + target.items.length + ')와 값 개수(' + arr.length + ')가 맞지 않아요.', line);
        }
        target.items.forEach((t, i) => assignTarget(t, arr[i], env, line));
        return;
      }
      if (target.type === 'Subscript') {
        const obj = evalNode(target.obj, env);
        const key = evalNode(target.index, env);
        if (Array.isArray(obj)) {
          const i = normalizeIndex(num(key), obj.length, line);
          obj[i] = value;
          return;
        }
        if (obj instanceof PyDict) { obj.set(key, value); return; }
        if (typeof obj === 'string') throw new PyError('문자열은 글자 하나를 바꿀 수 없어요.', line);
        throw new PyError('이 값에는 [ ] 로 값을 넣을 수 없어요.', line);
      }
      if (target.type === 'Attribute') {
        const obj = evalNode(target.obj, env);
        if (obj && (obj.__type === 'module' || obj.__type === 'turtle')) {
          obj.api ? (obj.api[target.name] = value) : (obj.attrs[target.name] = value);
          return;
        }
      }
      throw new PyError('왼쪽에는 변수 이름이 와야 해요.', line);
    }

    function normalizeIndex(i, len, line) {
      let idx = Math.trunc(i);
      if (idx < 0) idx += len;
      if (idx < 0 || idx >= len) throw new PyError('인덱스 ' + i + ' 은(는) 범위를 벗어났어요 (길이 ' + len + ').', line);
      return idx;
    }

    function getMember(obj, name, line) {
      if (obj instanceof PyDict) {
        if (name === 'items') return builtin('items', () => obj.items());
        if (name === 'keys') return builtin('keys', () => obj.keys());
        if (name === 'values') return builtin('values', () => obj.values());
        if (name === 'get') return builtin('get', (k, d) => obj.has(k) ? obj.get(k) : (d === undefined ? null : d));
        if (name === 'pop') return builtin('pop', (k) => { const v = obj.get(k); obj.delete(k); return v === undefined ? null : v; });
        if (name === 'update') return builtin('update', (other) => { other.items().forEach(it => obj.set(it[0], it[1])); return null; });
        if (name === 'copy') return builtin('copy', () => { const d = new PyDict(); obj.items().forEach(it => d.set(it[0], it[1])); return d; });
        return undefined;
      }
      if (Array.isArray(obj)) {
        const methods = {
          append: (v) => { obj.push(v); return null; },
          extend: (v) => { iterableOf(v, line).forEach(x => obj.push(x)); return null; },
          insert: (i, v) => { obj.splice(Math.max(0, Math.min(obj.length, Math.trunc(num(i)))), 0, v); return null; },
          remove: (v) => { const i = obj.findIndex(x => pyEquals(x, v)); if (i < 0) throw new PyError('리스트에 ' + toStr(v, true) + ' 이(가) 없어요.', line); obj.splice(i, 1); return null; },
          pop: (i) => { const idx = i === undefined ? obj.length - 1 : Math.trunc(num(i)); const v = obj.splice(idx, 1)[0]; return v === undefined ? null : v; },
          sort: (opt) => {
            const rev = opt && typeof opt === 'object' && (opt.reverse || (opt.__kwargs && opt.__kwargs.reverse));
            obj.sort((a, b) => {
              if (isNum(a) && isNum(b)) return num(a) - num(b);
              return String(toStr(a)).localeCompare(String(toStr(b)));
            });
            if (rev) obj.reverse();
            return null;
          },
          reverse: () => { obj.reverse(); return null; },
          count: (v) => obj.filter(x => pyEquals(x, v)).length,
          index: (v) => { const i = obj.findIndex(x => pyEquals(x, v)); if (i < 0) throw new PyError('리스트에 그 값이 없어요.', line); return i; },
          clear: () => { obj.length = 0; return null; },
          copy: () => obj.slice()
        };
        if (methods[name]) return builtin(name, methods[name]);
        return undefined;
      }
      if (typeof obj === 'string') {
        const methods = {
          upper: () => obj.toUpperCase(),
          lower: () => obj.toLowerCase(),
          strip: () => obj.trim(),
          lstrip: () => obj.replace(/^\s+/, ''),
          rstrip: () => obj.replace(/\s+$/, ''),
          split: (sep) => sep === undefined ? obj.trim().split(/\s+/) : obj.split(toStr(sep)),
          join: (arr) => (Array.isArray(arr) ? arr.map(x => toStr(x)).join(obj) : obj),
          replace: (a, b) => obj.split(toStr(a)).join(toStr(b)),
          find: (s) => obj.indexOf(toStr(s)),
          count: (s) => obj.split(toStr(s)).length - 1,
          startswith: (s) => obj.startsWith(toStr(s)),
          endswith: (s) => obj.endsWith(toStr(s)),
          isdigit: () => /^[0-9]+$/.test(obj),
          title: () => obj.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()),
          format: function () {
            const args = Array.prototype.slice.call(arguments);
            let i = 0;
            return obj.replace(/\{(\d*)\}/g, (m, k) => {
              const idx = k === '' ? i++ : parseInt(k, 10);
              return toStr(args[idx]);
            });
          },
          zfill: (w) => { let s = obj; while (s.length < num(w)) s = '0' + s; return s; },
          isnumeric: () => /^[0-9]+$/.test(obj),
          capitalize: () => obj.charAt(0).toUpperCase() + obj.slice(1).toLowerCase()
        };
        if (methods[name]) return builtin(name, methods[name]);
        return undefined;
      }
      if (isNum(obj)) {
        if (name === 'bit_length') return builtin(name, () => Math.floor(Math.log2(Math.abs(num(obj)) + 1)));
      }
      if (obj && obj.__type === 'module') return wrapMember(obj.attrs[name], name);
      if (obj && obj.__type === 'turtle') return wrapMember(obj.api[name], name);
      return undefined;
    }

    function builtin(name, fn) {
      return { __type: 'builtin', name: name, fn: fn };
    }

    function wrapMember(v, name) {
      if (typeof v === 'function' && !v.__type) return { __type: 'builtin', name: name, fn: v };
      return v;
    }

    const BUILTINS = {
      print: builtin('print', function () {
        const args = Array.prototype.slice.call(arguments);
        let sep = ' ', end = '\n';
        if (args.length && args[args.length - 1] && args[args.length - 1].__kwargs) {
          const kw = args.pop().__kwargs;
          if (kw.sep !== undefined) sep = toStr(kw.sep);
          if (kw.end !== undefined) end = toStr(kw.end);
        }
        write(args.map(a => toStr(a)).join(sep) + end);
        return null;
      }),
      input: builtin('input', function (prompt) {
        if (prompt !== undefined) write(toStr(prompt));
        if (!inputs.length) {
          throw new PyError('입력값이 없어요. 이 스테이지의 "입력값" 칸에 테스트할 값을 적어 주세요.', null);
        }
        const v = inputs.shift();
        write(toStr(v) + '\n');
        return toStr(v);
      }),
      len: builtin('len', function (v) {
        if (typeof v === 'string') return v.length;
        if (Array.isArray(v)) return v.length;
        if (v instanceof PyDict) return v.size;
        if (v instanceof PyRange) return v.toArray().length;
        throw new PyError('len()은 문자열, 리스트, 딕셔너리에만 쓸 수 있어요.');
      }),
      range: builtin('range', function (a, b, c) {
        if (b === undefined) return new PyRange(0, Math.trunc(num(a)), 1);
        if (c === undefined) return new PyRange(Math.trunc(num(a)), Math.trunc(num(b)), 1);
        return new PyRange(Math.trunc(num(a)), Math.trunc(num(b)), Math.trunc(num(c)));
      }),
      int: builtin('int', function (v, base) {
        if (typeof v === 'string') {
          const s = v.trim();
          const p = parseInt(s, base === undefined ? 10 : num(base));
          if (isNaN(p)) throw new PyError('int("' + v + '") : 글자를 숫자로 바꿀 수 없어요. 숫자만 넣어 주세요.');
          return p;
        }
        if (isNum(v)) return Math.trunc(num(v));
        throw new PyError('int()에는 숫자나 숫자 문자열이 필요해요.');
      }),
      float: builtin('float', function (v) {
        const f = typeof v === 'string' ? parseFloat(v) : num(v);
        if (isNaN(f)) throw new PyError('float("' + v + '") : 숫자로 바꿀 수 없어요.');
        return f;
      }),
      str: builtin('str', function (v) { return toStr(v); }),
      bool: builtin('bool', function (v) { return truthy(v); }),
      abs: builtin('abs', function (v) { return Math.abs(num(v)); }),
      round: builtin('round', function (v, d) {
        const x = num(v);
        if (d === undefined) return Math.round(x + (x >= 0 ? 1e-9 : -1e-9));
        const f = Math.pow(10, Math.trunc(num(d)));
        return Math.round(x * f) / f;
      }),
      sum: builtin('sum', function (arr) {
        const a = iterableOf(arr);
        return a.reduce((s, x) => s + num(x), 0);
      }),
      max: builtin('max', function () {
        const args = Array.prototype.slice.call(arguments);
        const a = args.length === 1 ? iterableOf(args[0]) : args;
        if (!a.length) throw new PyError('max()에 빈 리스트를 넣었어요.');
        return a.reduce((m, x) => (num(x) > num(m) ? x : m));
      }),
      min: builtin('min', function () {
        const args = Array.prototype.slice.call(arguments);
        const a = args.length === 1 ? iterableOf(args[0]) : args;
        if (!a.length) throw new PyError('min()에 빈 리스트를 넣었어요.');
        return a.reduce((m, x) => (num(x) < num(m) ? x : m));
      }),
      sorted: builtin('sorted', function (arr, opt) {
        const a = iterableOf(arr).slice();
        const rev = opt && (opt.reverse || (opt.__kwargs && opt.__kwargs.reverse));
        a.sort((x, y) => {
          if (isNum(x) && isNum(y)) return num(x) - num(y);
          return String(toStr(x)).localeCompare(String(toStr(y)));
        });
        if (rev) a.reverse();
        return a;
      }),
      list: builtin('list', function (v) { return v === undefined ? [] : iterableOf(v).slice(); }),
      tuple: builtin('tuple', function (v) { return v === undefined ? [] : iterableOf(v).slice(); }),
      /* map(바꿀함수, 값들) : 값 하나하나를 함수에 넣어 바꾼 결과를 리스트로 돌려줘요.
         예) map(float, ['95', '0.25']) → [95, 0.25]  ·  map(int, ['3', '7']) → [3, 7] */
      map: builtin('map', function (fn) {
        const iters = Array.prototype.slice.call(arguments, 1).map(a => iterableOf(a));
        if (!iters.length) throw new PyError('map()에는 바꿀 함수와 값(리스트)이 필요해요. 예: map(float, 값.split())');
        const len = Math.min.apply(null, iters.map(a => a.length));
        const out = [];
        for (let i = 0; i < len; i++) {
          out.push(callFunction(fn, iters.map(a => a[i]), null, null));
        }
        return out;
      }),
      dict: builtin('dict', function (v) {
        const d = new PyDict();
        if (!v) return d;
        if (v instanceof PyDict) { v.items().forEach(it => d.set(it[0], it[1])); return d; }
        if (Array.isArray(v)) { v.forEach(pair => d.set(pair[0], pair[1])); return d; }
        return d;
      }),
      enumerate: builtin('enumerate', function (arr, start) {
        const s = start === undefined ? 0 : Math.trunc(num(start));
        return iterableOf(arr).map((v, i) => [i + s, v]);
      }),
      zip: builtin('zip', function () {
        const arrs = Array.prototype.slice.call(arguments).map(a => iterableOf(a));
        const len = Math.min.apply(null, arrs.map(a => a.length));
        const out = [];
        for (let i = 0; i < len; i++) out.push(arrs.map(a => a[i]));
        return out;
      }),
      ord: builtin('ord', function (s) { return toStr(s).charCodeAt(0); }),
      chr: builtin('chr', function (n) { return String.fromCharCode(num(n)); }),
      pow: builtin('pow', function (a, b) { return Math.pow(num(a), num(b)); }),
      type: builtin('type', function (v) {
        if (typeof v === 'number') return '<class int>';
        if (typeof v === 'string') return '<class str>';
        if (typeof v === 'boolean') return '<class bool>';
        if (Array.isArray(v)) return '<class list>';
        if (v instanceof PyDict) return '<class dict>';
        if (v === null) return '<class NoneType>';
        return '<class object>';
      }),
      any: builtin('any', function (a) { return iterableOf(a).some(truthy); }),
      all: builtin('all', function (a) { return iterableOf(a).every(truthy); })
    };

    function lookupName(name, env, line) {
      if (env.has(name)) return env.get(name, line);
      if (BUILTINS[name]) return BUILTINS[name];
      if (name === 'turtle') return turtleModule;
      throw new PyError('"' + name + '"이(가) 정의되지 않았어요. 이름 철자를 확인하거나 먼저 값을 정해 주세요.', line);
    }

    function makeFunction(node, env) {
      return {
        __type: 'function', name: node.name, params: node.params, body: node.body,
        env: env, line: node.line
      };
    }

    function callFunction(fn, args, kwargs, line) {
      if (fn && fn.__type === 'builtin') {
        const node = { line: line };
        const packed = args.slice();
        if (kwargs && Object.keys(kwargs).length) {
          packed.push({ __kwargs: kwargs });
        }
        return fn.fn.apply(null, packed);
      }
      if (fn && fn.__type === 'function') {
        if (depth > MAX_DEPTH) throw new PyError('함수가 너무 많이 겹쳐 불렸어요(재귀). 종료 조건을 확인해 보세요.', line);
        const local = new Env(fn.env);
        fn.params.forEach((p, i) => {
          if (i < args.length) local.setLocal(p.name, args[i]);
          else if (kwargs && Object.prototype.hasOwnProperty.call(kwargs, p.name)) local.setLocal(p.name, kwargs[p.name]);
          else if (p.def) local.setLocal(p.name, evalNode(p.def, local));
          else throw new PyError('함수 ' + fn.name + '()에 "' + p.name + '" 값을 넣어 주세요.', line);
        });
        depth++;
        try {
          execBlock(fn.body, local);
        } catch (e) {
          if (e instanceof ReturnSig) return e.value;
          throw e;
        } finally {
          depth--;
        }
        return null;
      }
      if (fn === turtleObj || (fn && fn.__type === 'turtle')) return null;
      throw new PyError('함수가 아닌 값을 호출했어요. "()" 앞에는 함수 이름이 와야 해요.', line);
    }

    function evalCall(node, env) {
      let callee;
      const name = node.callee.type === 'Name' ? node.callee.id : (node.callee.type === 'Attribute' ? node.callee.name : null);
      if (name) calls.add(name);
      if (node.callee.type === 'Attribute') {
        const obj = evalNode(node.callee.obj, env);
        const member = getMember(obj, node.callee.name, node.line);
        if (member === undefined) {
          throw new PyError('"' + node.callee.name + '"이라는 기능을 찾을 수 없어요. 철자와 대소문자를 확인해 보세요.', node.line);
        }
        callee = member;
        features.add('MethodCall');
      } else {
        callee = evalNode(node.callee, env);
      }
      const args = node.args.map(a => evalNode(a, env));
      const kwargs = {};
      node.kwargs.forEach(kw => { kwargs[kw.name] = evalNode(kw.value, env); });
      if (callee && callee.__type === 'builtin' && (callee.name === 'sorted' || callee.name === 'print')) {
        // pass kwargs normally
      }
      return callFunction(callee, args, kwargs, node.line);
    }

    function evalFString(raw, env, line) {
      let out = '';
      let i = 0;
      while (i < raw.length) {
        if (raw.startsWith('{{', i)) { out += '{'; i += 2; continue; }
        if (raw.startsWith('}}', i)) { out += '}'; i += 2; continue; }
        if (raw[i] === '{') {
          let depthB = 1;
          let j = i + 1;
          let exprText = '';
          while (j < raw.length && depthB > 0) {
            if (raw[j] === '{') depthB++;
            else if (raw[j] === '}') { depthB--; if (depthB === 0) break; }
            exprText += raw[j];
            j++;
          }
          let spec = '';
          const colon = findFormatColon(exprText);
          if (colon >= 0) { spec = exprText.slice(colon + 1); exprText = exprText.slice(0, colon); }
          let value;
          try {
            const toks = tokenize(exprText);
            const p = new Parser(toks);
            const ast = p.parseExpr();
            value = evalNode(ast, env);
          } catch (e) {
            throw new PyError('중괄호 { } 안의 값(' + exprText.trim() + ')을 계산할 수 없어요: ' + (e.message || ''), line);
          }
          out += applyFormat(value, spec);
          i = j + 1;
          continue;
        }
        out += raw[i];
        i++;
      }
      return out;
    }

    function findFormatColon(s) {
      let d = 0;
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (c === '(' || c === '[' || c === '{') d++;
        else if (c === ')' || c === ']' || c === '}') d--;
        else if (c === ':' && d === 0) return i;
      }
      return -1;
    }

    function applyFormat(value, spec) {
      let s = toStr(value);
      if (!spec) return s;
      const m = /^([<^>]?)(\d*)(?:\.(\d+))?([dfse%])?$/.exec(spec.trim());
      if (!m) return s;
      const align = m[1];
      const width = m[2] ? parseInt(m[2], 10) : 0;
      const prec = m[3] ? parseInt(m[3], 10) : null;
      const kind = m[4];
      if (prec !== null && (kind === 'f' || kind === 'e' || kind === '%' || (!kind && typeof value === 'number'))) {
        let v = num(value);
        if (kind === '%') v = v * 100;
        s = v.toFixed(prec);
        if (kind === '%') s += '%';
      }
      if (kind === 'd' && typeof value === 'number') s = String(Math.trunc(value));
      if (kind === 's') s = toStr(value);
      if (width > s.length) {
        const pad = ' '.repeat(width - s.length);
        if (align === '<') s = s + pad;
        else if (align === '^') s = pad.slice(0, Math.floor(pad.length / 2)) + s + pad.slice(Math.floor(pad.length / 2));
        else s = pad + s;
      }
      return s;
    }

    function evalNode(node, env) {
      if (!node) return null;
      step(node.line);
      switch (node.type) {
        case 'Num': return node.value;
        case 'Str': return node.value;
        case 'FStr': return evalFString(node.raw, env, node.line);
        case 'Const': return node.value;
        case 'Name': return lookupName(node.id, env, node.line);
        case 'TupleLit': return node.items.map(x => evalNode(x, env));
        case 'ListLit': return node.items.map(x => evalNode(x, env));
        case 'DictLit': {
          const d = new PyDict();
          node.entries.forEach(e => d.set(evalNode(e.key, env), evalNode(e.value, env)));
          return d;
        }
        case 'ListComp': {
          features.add('ListComp');
          const iter = iterableOf(evalNode(node.iter, env), node.line);
          const out = [];
          for (const item of iter) {
            const local = new Env(env);
            assignTarget(node.target, item, local, node.line);
            if (node.cond && !truthy(evalNode(node.cond, local))) continue;
            out.push(evalNode(node.expr, local));
          }
          return out;
        }
        case 'BinOp': {
          const a = evalNode(node.left, env);
          const b = evalNode(node.right, env);
          return pyBinOp(node.op, a, b, node.line);
        }
        case 'UnaryOp': {
          if (node.op === 'not') return !truthy(evalNode(node.operand, env));
          const v = evalNode(node.operand, env);
          if (!isNum(v)) throw new PyError('숫자가 아닌 값에는 - 를 붙일 수 없어요.', node.line);
          return node.op === '-' ? -num(v) : num(v);
        }
        case 'BoolOp': {
          if (node.op === 'and') {
            const a = evalNode(node.left, env);
            return truthy(a) ? evalNode(node.right, env) : a;
          }
          const a = evalNode(node.left, env);
          return truthy(a) ? a : evalNode(node.right, env);
        }
        case 'Compare': {
          const a = evalNode(node.left, env);
          const b = evalNode(node.right, env);
          return pyCompare(node.op, a, b, node.line);
        }
        case 'Subscript': {
          const obj = evalNode(node.obj, env);
          const idx = evalNode(node.index, env);
          if (Array.isArray(obj)) return obj[normalizeIndex(num(idx), obj.length, node.line)];
          if (typeof obj === 'string') {
            const i = normalizeIndex(num(idx), obj.length, node.line);
            return obj[i];
          }
          if (obj instanceof PyDict) {
            if (!obj.has(idx)) throw new PyError('딕셔너리에 "' + toStr(idx) + '" 키가 없어요.', node.line);
            return obj.get(idx);
          }
          throw new PyError('이 값에는 [ ] 를 쓸 수 없어요.', node.line);
        }
        case 'Slice': {
          const obj = evalNode(node.obj, env);
          const start = node.start ? Math.trunc(num(evalNode(node.start, env))) : 0;
          const end = node.end ? Math.trunc(num(evalNode(node.end, env))) : (Array.isArray(obj) ? obj.length : toStr(obj).length);
          if (Array.isArray(obj)) return obj.slice(start, end);
          if (typeof obj === 'string') return obj.slice(start, end);
          throw new PyError('이 값에는 슬라이스를 쓸 수 없어요.', node.line);
        }
        case 'Attribute': {
          const obj = evalNode(node.obj, env);
          const member = getMember(obj, node.name, node.line);
          if (member === undefined) throw new PyError('"' + node.name + '"이라는 기능을 찾을 수 없어요.', node.line);
          return member;
        }
        case 'Call': return evalCall(node, env);
        case 'Del': {
          if (node.target.type === 'Subscript') {
            const obj = evalNode(node.target.obj, env);
            const key = evalNode(node.target.index, env);
            if (Array.isArray(obj)) obj.splice(normalizeIndex(num(key), obj.length, node.line), 1);
            else if (obj instanceof PyDict) obj.delete(key);
          } else if (node.target.type === 'Name') {
            env.vars.delete(node.target.id);
          }
          return null;
        }
      }
      throw new PyError('알 수 없는 코드 형태예요: ' + node.type, node.line);
    }

    function execStmt(node, env) {
      step(node.line);
      switch (node.type) {
        case 'ExprStmt': evalNode(node.expr, env); return;
        case 'Assign': {
          const v = evalNode(node.value, env);
          assignTarget(node.target, v, env, node.line);
          return;
        }
        case 'AugAssign': {
          const cur = evalNode(node.target, env);
          const v = evalNode(node.value, env);
          const res = pyBinOp(node.op, cur, v, node.line);
          assignTarget(node.target, res, env, node.line);
          return;
        }
        case 'If': {
          features.add('If');
          for (const br of node.branches) {
            if (truthy(evalNode(br.test, env))) { execBlock(br.body, env); return; }
          }
          if (node.elseBody) execBlock(node.elseBody, env);
          return;
        }
        case 'While': {
          features.add('While');
          let guard = 0;
          while (truthy(evalNode(node.test, env))) {
            step(node.line);
            if (++guard > 200000) throw new PyError('while 반복이 끝나지 않아요. 조건을 바꾸는 코드가 있는지 확인해 보세요.', node.line);
            try { execBlock(node.body, env); }
            catch (e) {
              if (e === BreakSig) break;
              if (e && e.__continue) continue;
              throw e;
            }
          }
          return;
        }
        case 'For': {
          features.add('For');
          const iter = iterableOf(evalNode(node.iter, env), node.line);
          for (const item of iter) {
            step(node.line);
            assignTarget(node.target, item, env, node.line);
            try { execBlock(node.body, env); }
            catch (e) {
              if (e === BreakSig) break;
              if (e && e.__continue) continue;
              throw e;
            }
          }
          return;
        }
        case 'Def': {
          features.add('Def');
          env.assign(node.name, makeFunction(node, env));
          return;
        }
        case 'Return': {
          throw new ReturnSig(node.value ? evalNode(node.value, env) : null);
        }
        case 'Break': throw BreakSig;
        case 'Continue': throw { __continue: true, sig: 'continue' };
        case 'Pass': return;
        case 'Import': {
          // turtle / math 만 지원합니다.
          // import turtle / import turtle as tu / from turtle import * / from turtle import Turtle 모두 지원.
          const MODULES = { turtle: turtleModule, math: globals.get('math') };
          const srcName = node.from || null;
          node.names.forEach(n => {
            if (n.name === '*') {
              const mod = MODULES[srcName] || turtleModule;
              Object.keys(mod.attrs).forEach(k => env.assign(k, wrapMember(mod.attrs[k], k)));
              return;
            }
            if (srcName === null) {
              const mod = MODULES[n.name];
              if (!mod) throw new PyError('import ' + n.name + ' 은(는) 지원하지 않아요. turtle만 사용할 수 있어요.');
              env.assign(n.alias || n.name, mod);
              return;
            }
            const mod = MODULES[srcName];
            if (!mod) throw new PyError('from ' + srcName + ' import 는 지원하지 않아요. from turtle import * 처럼 써 보세요.');
            if (!(n.name in mod.attrs)) {
              throw new PyError(srcName + ' 모듈에는 "' + n.name + '"이라는 이름이 없어요. 철자를 확인해 보세요.');
            }
            env.assign(n.alias || n.name, wrapMember(mod.attrs[n.name], n.name));
          });
          return;
        }
      }
      throw new PyError('알 수 없는 문장이에요: ' + node.type, node.line);
    }

    function execBlock(stmts, env) {
      for (const s of stmts) execStmt(s, env);
    }

    let error = null;
    try {
      const tokens = tokenize(code);
      const parser = new Parser(tokens);
      const program = parser.parseProgram();
      features.add('Program');
      execBlock(program.body, globals);
    } catch (e) {
      if (e instanceof ReturnSig) {
        error = { message: 'return은 함수(def) 안에서만 쓸 수 있어요.', line: null };
      } else if (e === BreakSig) {
        error = { message: 'break는 반복문 안에서만 쓸 수 있어요.', line: null };
      } else if (e && e.__continue) {
        error = { message: 'continue는 반복문 안에서만 쓸 수 있어요.', line: null };
      } else if (e instanceof PyError) {
        error = { message: e.message, line: e.line };
      } else {
        error = { message: '실행 중 문제가 생겼어요: ' + (e && e.message ? e.message : String(e)), line: null };
      }
    }

    // 그림이 끝난 뒤 거북이가 실제로 바라보는 방향(heading)과 모양을 마지막에 한 번 기록합니다.
    // (마지막 명령이 right()/left() 회전이어도 화면의 거북이가 올바른 방향을 보게 합니다.)
    try {
      const tst = turtleEngine.state;
      if (tst.cmds.length) {
        tst.cmds.push({ k: 'turtle', x: tst.x, y: tst.y, heading: tst.heading, visible: tst.visible, shape: tst.shape || 'turtle' });
      }
    } catch (e) { /* ignore */ }

    let report = null;
    try { report = analyzeTurtle(turtleEngine.state); } catch (e) { report = null; }

    return {
      ok: !error,
      error: error,
      output: flushOut(),
      turtle: {
        cmds: turtleEngine.state.cmds,
        state: {
          x: Math.round(turtleEngine.state.x * 100) / 100,
          y: Math.round(turtleEngine.state.y * 100) / 100,
          heading: turtleEngine.state.heading,
          visible: turtleEngine.state.visible,
          shape: turtleEngine.state.shape || 'turtle',
          bgcolor: turtleEngine.state.bgcolor || null
        },
        report: report
      },
      features: Array.from(features),
      calls: Array.from(calls)
    };
  }

  global.PyLite = {
    run: run,
    version: '1.0'
  };
})(window);
