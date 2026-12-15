/* ============================================================
   PYTHON QUEST — app logic
   - 90 스테이지 (World 1 · 2 · 3) + 자유 코딩 놀이터
   - 자물쇠 없음: 어느 단계든 바로 입장
   - 스테이지 타일: 흰색(미완료) → 초록색 + '학습완료' 도장
   - 힌트 1단계 / 2단계 / 3단계(전체 답)
   - 실행 결과 전체 표시 + [다음 단계로 →]
   ============================================================ */
(function () {
  'use strict';

  const LEVELS = window.LEVELS || [];
  const BY_ID = {};
  LEVELS.forEach((l, i) => { l.index = i; BY_ID[l.id] = l; });

  /* 🏆 도전 미션 10종 — 90 스테이지와 똑같은 실행·채점·힌트를 그대로 씁니다. */
  /* 채점에 쓰는 파이썬 실행기는 앱을 켜는 순간의 것을 잡아 둡니다.
     (콘솔에서 하필 window.PyLite.run 을 바꿔치기해도 채점이 속지 않게) */
  const RUN_PYTHON = (function () {
    const P = window.PyLite;
    if (P && typeof P.run === 'function') return P.run.bind(P);
    return function () {
      return { ok: false, error: { message: '파이썬 실행기를 찾지 못했어요.' }, output: [], turtle: { cmds: [], report: null }, features: [] };
    };
  })();

  const CHALLENGES = window.CHALLENGES || [];
  CHALLENGES.forEach((c, i) => { c.index = i; c.mission = true; c.kind = 'mission'; BY_ID[c.id] = c; });

  /* ✍️ 문장 만들기 5종 — input → 계산 → 문장 출력. 미션과 똑같은 방식으로 풉니다. */
  const SENTENCES = window.SENTENCES || [];
  SENTENCES.forEach((s, i) => { s.index = i; s.mission = true; s.kind = 'sentence'; BY_ID[s.id] = s; });

  const WORLDS = {
    1: { name: '기초 마을', icon: '🌱', tag: 'WORLD 1' },
    2: { name: '거북이 그래픽 섬', icon: '🐢', tag: 'WORLD 2' },
    3: { name: '실전 퀘스트 성', icon: '🏰', tag: 'WORLD 3' }
  };

  const STORAGE_KEY = 'python-quest-v1';

  const state = {
    cleared: {},          // { '1-1': true }
    coins: 0,
    sound: true,
    code: {},             // saved editor text per stage
    inputs: {},           // saved test inputs per stage
    freeCode: null,       // saved free-coding editor text
    current: null,
    hintStep: -1
  };

  /* 미션 완료 팝업 예약 타이머 (실행 결과를 먼저 보여 준 뒤 1.5초 후에 띄웁니다) */
  let clearPopupTimer = null;

  /* ---------------- storage ----------------
     2026-11-30 성희 님 요청: 창(탭)을 닫거나 새로고침하면 진행도가 초기화돼야 해요.
     그래서 진행도(완료 표시·코인)를 localStorage 에 저장하지 않고,
     예전에 브라우저에 남아 있던 기록도 앱을 켤 때 지웁니다.
     한 번 연 창 안에서는 풀면서 '학습완료' 표시가 보이고, 닫으면 사라져요. */

  function clearSavedProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (e) { /* storage may be blocked */ }
  }

  function load() {
    /* 저장하지 않기로 했으므로 읽는 것도 하지 않아요. (한 창 안에서만 기억) */
  }

  function save() {
    /* 진행도·코드를 브라우저에 저장하지 않습니다. (창을 닫으면 초기화) */
  }

  const starCount = () => LEVELS.reduce((n, l) => n + (state.cleared[l.id] ? 1 : 0), 0);
  const missionCount = () => CHALLENGES.reduce((n, c) => n + (state.cleared[c.id] ? 1 : 0), 0);
  const sentenceCount = () => SENTENCES.reduce((n, s) => n + (state.cleared[s.id] ? 1 : 0), 0);

  /* ---------------- dom helpers ---------------- */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  /* ---------------- 8-bit sound ---------------- */

  const Sfx = {
    ctx: null,
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try { this.ctx = new AC(); } catch (e) { this.ctx = null; }
    },
    tone(freq, start, dur, type, vol) {
      if (!state.sound) return;
      this.init();
      if (!this.ctx) return;
      const ctx = this.ctx;
      if (ctx.state === 'suspended') ctx.resume();
      const t0 = ctx.currentTime + start;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'square';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.09, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    },
    click() { this.tone(620, 0, 0.05, 'square', 0.05); },
    key() { this.tone(880, 0, 0.02, 'square', 0.02); },
    coin() { this.tone(988, 0, 0.07); this.tone(1319, 0.07, 0.12); },
    error() { this.tone(196, 0, 0.12, 'sawtooth', 0.07); this.tone(147, 0.1, 0.18, 'sawtooth', 0.07); },
    clear() {
      [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.09, 0.14, 'square', 0.08));
      this.tone(1319, 0.4, 0.3, 'square', 0.07);
    },
    hint() { this.tone(740, 0, 0.06, 'triangle', 0.06); this.tone(988, 0.06, 0.08, 'triangle', 0.05); }
  };

  /* ---------------- navigation ---------------- */

  function showScreen(name) {
    // 화면을 옮기면(월드맵·자유 코딩·다른 스테이지) 예약된 완료 팝업은 취소합니다.
    cancelClearPopup();
    $$('.screen').forEach(s => s.classList.remove('is-active'));
    const target = $('#screen-' + name);
    if (target) target.classList.add('is-active');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function updateHud() {
    $('#hud-coins').textContent = state.coins;
    $('#hud-stars').textContent = starCount();
    $('#hud-progress').textContent = starCount() + '/' + LEVELS.length;
    for (let w = 1; w <= 3; w++) {
      const total = LEVELS.filter(l => l.world === w).length;
      const done = LEVELS.filter(l => l.world === w && state.cleared[l.id]).length;
      const node = $('#wc-stars-' + w);
      if (node) node.textContent = '★ ' + done + '/' + total;
    }
    const snd = $('#btn-sound');
    snd.textContent = state.sound ? '🔊' : '🔇';
    snd.classList.toggle('is-off', !state.sound);
    const missionStars = $('#wc-missions');
    if (missionStars) missionStars.textContent = '🏆 ' + missionCount() + '/' + CHALLENGES.length;
    const missionCounter = $('#challenge-cleared');
    if (missionCounter) missionCounter.textContent = missionCount() + ' / ' + CHALLENGES.length;
    const sentenceStars = $('#wc-sentences');
    if (sentenceStars) sentenceStars.textContent = '✍️ ' + sentenceCount() + '/' + SENTENCES.length;
    const sentenceCounter = $('#sentence-cleared');
    if (sentenceCounter) sentenceCounter.textContent = sentenceCount() + ' / ' + SENTENCES.length;
  }

  /* 단계 이동: 90 스테이지는 월드 경계를 넘어 1-1 … 3-30 순서로,
     도전 미션은 미션끼리(MISSION 1 → 10), 문장 만들기는 문장 문제끼리(1 → 5) 이동합니다. */
  function stepLevel(lv, dir) {
    if (!lv) return null;
    if (lv.kind === 'sentence') return SENTENCES[(lv.index || 0) + dir] || null;
    if (lv.mission) return CHALLENGES[(lv.index || 0) + dir] || null;
    return LEVELS[(lv.index || 0) + dir] || null;
  }

  /* ---------------- world map ---------------- */

  function renderMap(focusWorld) {
    const host = $('#map-worlds');
    host.innerHTML = '';
    [1, 2, 3].forEach(w => {
      const levels = LEVELS.filter(l => l.world === w);
      const done = levels.filter(l => state.cleared[l.id]).length;
      const section = el('section', 'world-section');
      section.dataset.world = String(w);
      section.id = 'world-' + w;

      const head = el('div', 'world-head');
      head.appendChild(el('span', 'world-icon', WORLDS[w].icon));
      head.appendChild(el('span', 'world-tag', WORLDS[w].tag));
      head.appendChild(el('h3', null, WORLDS[w].name + (w === 2 ? ' — 거북이 코딩 기초부터' : '')));
      head.appendChild(el('span', 'world-count', '★ ' + done + ' / ' + levels.length));
      section.appendChild(head);

      const grid = el('div', 'stage-grid');
      levels.forEach(lv => {
        const cleared = !!state.cleared[lv.id];
        const tile = el('button', 'stage-tile ' + (cleared ? 'is-cleared' : 'is-todo'));
        tile.type = 'button';
        tile.dataset.stage = lv.id;
        tile.title = lv.id + ' ' + lv.title + (cleared ? ' (학습완료)' : ' (바로 들어가기)');
        if (lv.no === levels.length) tile.classList.add('is-boss');
        if (state.current === lv.id) tile.classList.add('is-current');

        tile.appendChild(el('span', 'tile-id', lv.id));
        tile.appendChild(el('span', 'tile-no', String(lv.no)));
        tile.appendChild(el('span', 'tile-tag', lv.title));
        if (cleared) {
          const stamp = el('span', 'tile-stamp', '학습완료');
          stamp.setAttribute('aria-hidden', 'true');
          tile.appendChild(stamp);
        } else {
          tile.appendChild(el('span', 'tile-mark', lv.world === 2 ? '🐢' : lv.world === 3 ? '⚔' : '▶'));
        }

        tile.addEventListener('click', () => {
          Sfx.click();
          openStage(lv.id);
        });
        grid.appendChild(tile);
      });
      section.appendChild(grid);
      host.appendChild(section);
    });

    $('#map-title').textContent = 'STAGE MAP · 90 스테이지';
    $('#map-cleared').textContent = starCount() + ' / ' + LEVELS.length;

    if (focusWorld) {
      const sec = $('#world-' + focusWorld);
      if (sec) {
        setTimeout(() => sec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }

  /* ---------------- 🏆 도전 미션 목록 ---------------- */

  function renderChallenges() {
    const host = $('#challenge-grid');
    if (!host) return;
    host.innerHTML = '';

    CHALLENGES.forEach(c => {
      const cleared = !!state.cleared[c.id];
      const card = el('button', 'challenge-card' + (cleared ? ' is-cleared' : ''));
      card.type = 'button';
      card.dataset.stage = c.id;
      card.title = c.title + (cleared ? ' (미션 완료)' : ' (도전하기)');

      const top = el('div', 'challenge-top');
      top.appendChild(el('span', 'challenge-no', 'MISSION ' + c.no));
      top.appendChild(el('span', 'challenge-level', '★'.repeat(c.level || 1) + '☆'.repeat(Math.max(0, 3 - (c.level || 1)))));
      card.appendChild(top);

      card.appendChild(el('span', 'challenge-icon', c.icon));
      card.appendChild(el('span', 'challenge-title', c.title));
      card.appendChild(el('span', 'challenge-tag', c.tag));

      const bottom = el('div', 'challenge-bottom');
      const coin = el('span', 'challenge-coin');
      const coinIco = el('span', 'hud-ico coin-ico');
      coinIco.setAttribute('aria-hidden', 'true');
      coin.appendChild(coinIco);
      coin.appendChild(document.createTextNode(' +30'));
      bottom.appendChild(coin);
      if (cleared) bottom.appendChild(el('span', 'challenge-stamp', '완료'));
      else bottom.appendChild(el('span', 'challenge-go', '도전 ▶'));
      card.appendChild(bottom);

      card.addEventListener('click', () => { Sfx.click(); openStage(c.id); });
      host.appendChild(card);
    });

    const done = missionCount();
    const counter = $('#challenge-cleared');
    if (counter) counter.textContent = done + ' / ' + CHALLENGES.length;
  }

  /* ---------------- ✍️ 문장 만들기 목록 ---------------- */

  function renderSentences() {
    const host = $('#sentence-grid');
    if (!host) return;
    host.innerHTML = '';

    SENTENCES.forEach(s => {
      const cleared = !!state.cleared[s.id];
      const card = el('button', 'challenge-card challenge-card--sentence' + (cleared ? ' is-cleared' : ''));
      card.type = 'button';
      card.dataset.stage = s.id;
      card.title = s.title + (cleared ? ' (문장 완성)' : ' (도전하기)');

      const top = el('div', 'challenge-top');
      top.appendChild(el('span', 'challenge-no', 'STEP ' + s.no));
      top.appendChild(el('span', 'challenge-level', '★'.repeat(s.level || 1) + '☆'.repeat(Math.max(0, 3 - (s.level || 1)))));
      card.appendChild(top);

      card.appendChild(el('span', 'challenge-icon', s.icon));
      card.appendChild(el('span', 'challenge-title', s.title));
      card.appendChild(el('span', 'challenge-tag', s.tag));

      const bottom = el('div', 'challenge-bottom');
      const coin = el('span', 'challenge-coin');
      const coinIco = el('span', 'hud-ico coin-ico');
      coinIco.setAttribute('aria-hidden', 'true');
      coin.appendChild(coinIco);
      coin.appendChild(document.createTextNode(' +30'));
      bottom.appendChild(coin);
      if (cleared) bottom.appendChild(el('span', 'challenge-stamp', '완성'));
      else bottom.appendChild(el('span', 'challenge-go', '도전 ▶'));
      card.appendChild(bottom);

      card.addEventListener('click', () => { Sfx.click(); openStage(s.id); });
      host.appendChild(card);
    });

    const counter = $('#sentence-cleared');
    if (counter) counter.textContent = sentenceCount() + ' / ' + SENTENCES.length;
  }

  /* ---------------- turtle basics (거북이 코딩 기초) ---------------- */

  /* 2026-11-20: 카드도 '핵심만 2~3줄'로 다듬었습니다. (영어 단어 뜻은 그대로 유지) */
  const TURTLE_WORDS = [
    ['import turtle', 'import = 불러오다 · 거북이 도구 상자를 꺼내요'],
    ['t = turtle.Turtle()', 'Turtle = 거북이 · 거북이 한 마리를 만들고 이름 t'],
    ['t.forward(100)', 'forward = 앞으로 (= fd) · 앞으로 100 걸어요'],
    ['t.backward(50)', 'backward = 뒤로 (= bk) · 뒤로 50 걸어요'],
    ['t.right(90)', 'right = 오른쪽 (= rt) · 오른쪽으로 90도 돌아요'],
    ['t.left(90)', 'left = 왼쪽 (= lt) · 왼쪽으로 90도 돌아요'],
    ['t.penup()', 'pen = 펜, up = 위로 (= pu) · 펜을 들어요'],
    ['t.pendown()', 'down = 아래로 (= pd) · 펜을 내려요'],
    ['t.goto(x, y)', 'go to = ~로 가다 · 그 자리로 이동'],
    ['t.circle(50)', 'circle = 원 · 반지름 50 원을 그려요'],
    ['t.dot(20)', 'dot = 점 · 지금 자리에 점을 찍어요'],
    ['t.pencolor("red")', 'pen + color = 펜 색 · 선 색을 빨강으로'],
    ['t.pensize(5)', 'pen + size = 펜 굵기 · 굵기를 5로'],
    ['t.begin_fill() / t.end_fill()', 'fill = 채우다 · 도형 안을 색으로 채워요'],
    ['t.setheading(90)', 'set + heading = 방향 정하기 (0=오른쪽, 90=위)'],
    ['t.hideturtle()', 'hide = 숨기다 · 거북이 모양을 숨겨요'],
    ['t.write("안녕")', 'write = 쓰다 · 그 자리에 글자를 써요']
  ];

  function buildTurtleBasics(extraClass) {
    const box = el('div', 'basics' + (extraClass ? ' ' + extraClass : ''));
    const head = el('div', 'basics-head');
    head.innerHTML = '🐢 <b>거북이 코딩 기초</b> — 이 두 줄은 꼭 먼저!';
    box.appendChild(head);

    const code = el('pre', 'basics-code');
    code.textContent =
      'import turtle         # ① 도구 상자 불러오기\n' +
      't = turtle.Turtle()   # ② 거북이 만들고 이름 t\n' +
      't.forward(100)        # ③ 앞으로 100!';
    box.appendChild(code);

    const dot = el('p', 'basics-dot');
    dot.innerHTML = '<b>점(.)은 왜?</b> <code>t.forward(100)</code> = "t 거북아, forward 해!" — ' +
      '거북이와 명령 사이에 점을 찍어요. <code>tforward</code> 는 못 알아들어요.';
    box.appendChild(dot);

    const wrap = el('div', 'basics-table-wrap');
    const list = el('ul', 'basics-list');
    TURTLE_WORDS.forEach(row => {
      const li = el('li');
      const cmd = el('code', 'basics-cmd', row[0]);
      li.appendChild(cmd);
      li.appendChild(el('span', 'basics-mean', row[1]));
      list.appendChild(li);
    });
    wrap.appendChild(list);
    box.appendChild(wrap);

    const tip = el('p', 'basics-tip');
    tip.innerHTML = '거북이는 <b>오른쪽(→)</b>을 보고 태어나요. 90도를 네 번 = 한 바퀴! ' +
      '그림이 안 보이면 <b>🐢 거북이 그림</b> 탭을 눌러요.';
    box.appendChild(tip);
    return box;
  }

  function fillBasics(node, extraClass) {
    if (!node) return;
    node.innerHTML = '';
    node.appendChild(buildTurtleBasics(extraClass));
    node.classList.remove('is-hidden');
  }

  /* ---------------- stage screen ---------------- */

  const editor = $('#editor');
  const gutter = $('#line-numbers');
  const consoleEl = $('#console');
  const feedbackEl = $('#feedback');
  const hintPanel = $('#hint-panel');
  const hintList = $('#hint-list');
  const outputCount = $('#output-count');

  /* ============================================================
     🔒 입력 방어 (2026-12-15 강화)
     - 붙여넣기 · 끌어다 놓기 · 개발자 도구로 코드를 통째로 넣는 것을 막습니다.
     - 정상 동작(스테이지 이동·초기화·한글 IME·문장 만들기·도전 미션)은
       안쪽 통로인 setEditorValue() 로만 값을 넣어서 방해받지 않습니다.
     ============================================================ */

  const PASTE_TOAST = '직접 손으로 입력해 보세요! ⌨️';
  const COPY_TOAST = '복사는 안 돼요! 직접 타이핑해 보세요 ⌨️';
  const DEVTOOLS_TOAST = '개발자 도구는 막혀 있어요! 코드는 손으로 ⌨️';
  const MENU_TOAST = '오른쪽 클릭은 안 돼요! 코드는 손으로 ⌨️';

  let toastTimer = null;

  function showTypeToast(message) {
    const toast = $('#no-paste-toast');
    if (!toast) return;
    const msg = $('.toast-msg', toast);
    if (msg && message) msg.textContent = message;
    toast.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-show');
      toastTimer = null;
    }, 2400);
  }

  /* 브라우저가 주는 진짜 value 접근자 — 우리가 직접 부를 때만 씁니다. */
  const NATIVE_VALUE = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');

  /* 에디터별 '마지막 정상 값' — 이 클로저 안에만 있어서 콘솔에서 꺼낼 수 없습니다. */
  const guardStates = new WeakMap();

  /* 앱 안에서 코드를 넣는 유일한 통로:
     스테이지 이동 · 초기화 · 자유 코딩 예제 · 빈칸 지우기 · Tab/Enter 자동 들여쓰기 */
  function setEditorValue(ta, value) {
    if (!ta) return;
    const text = (value === undefined || value === null) ? '' : String(value);
    try {
      NATIVE_VALUE.set.call(ta, text);
    } catch (err) {
      return;
    }
    const st = guardStates.get(ta);
    if (st) st.lastValid = NATIVE_VALUE.get.call(ta);
  }

  /* 앞·뒤에서 겹치는 부분을 빼고 '몇 글자가 늘고 줄었는지'만 셉니다. */
  function diffParts(prev, cur) {
    const a = (prev === undefined || prev === null) ? '' : String(prev);
    const b = (cur === undefined || cur === null) ? '' : String(cur);
    let p = 0;
    const max = Math.min(a.length, b.length);
    while (p < max && a.charAt(p) === b.charAt(p)) p++;
    let s = 0;
    while (s < (a.length - p) && s < (b.length - p) &&
           a.charAt(a.length - 1 - s) === b.charAt(b.length - 1 - s)) s++;
    return { added: b.length - p - s, removed: a.length - p - s, before: a };
  }

  /* 마지막 정상 값으로 되돌리고 안내 토스트를 띄웁니다. */
  function revertEditor(ta, st) {
    if (NATIVE_VALUE.get.call(ta) === st.lastValid) return;
    const selStart = ta.selectionStart;
    const selEnd = ta.selectionEnd;
    NATIVE_VALUE.set.call(ta, st.lastValid);
    try {
      ta.setSelectionRange(Math.min(selStart, st.lastValid.length), Math.min(selEnd, st.lastValid.length));
    } catch (err) { /* ignore */ }
    /* 줄번호·저장된 코드도 되돌린 값으로 맞춥니다. */
    try { ta.dispatchEvent(new Event('input')); } catch (err) { /* ignore */ }
    showTypeToast(PASTE_TOAST);
  }

  function installEditorGuard(ta) {
    if (!ta || guardStates.has(ta)) return;
    const st = { lastValid: NATIVE_VALUE.get.call(ta) || '', composing: false, timer: 0 };
    guardStates.set(ta, st);

    /* ① 콘솔에서 editor.value = '...' 로 넣기 → 값이 바뀌지 않게 막습니다.
       configurable:false 라서 지우거나 다시 정의할 수도 없어요. */
    try {
      Object.defineProperty(ta, 'value', {
        configurable: false,
        enumerable: false,
        get: function () { return NATIVE_VALUE.get.call(ta); },
        set: function () {
          revertEditor(ta, st);
          showTypeToast(PASTE_TOAST);
        }
      });
    } catch (err) { /* 아주 오래된 브라우저는 아래 감시가 대신 잡습니다 */ }

    /* ② 한글 IME 조합 중에는 절대 건드리지 않습니다. */
    ta.addEventListener('compositionstart', function () { st.composing = true; }, true);
    ta.addEventListener('compositionupdate', function () {
      st.composing = true;
      st.lastValid = NATIVE_VALUE.get.call(ta);
    }, true);
    ta.addEventListener('compositionend', function () {
      st.composing = false;
      st.lastValid = NATIVE_VALUE.get.call(ta);
    }, true);

    /* ③ 입력 직후: 한 번에 4글자 이상 늘거나, 거의 전체가 바뀌면 되돌립니다.
       (한 글자 타이핑·엔터·들여쓰기·백스페이스 삭제는 그대로 통과) */
    ta.addEventListener('input', function (e) {
      const cur = NATIVE_VALUE.get.call(ta);
      if (cur === st.lastValid) return;
      const type = (e && e.inputType) || '';
      if (st.composing || (e && e.isComposing) || type.indexOf('Composition') === 0) {
        st.lastValid = cur;
        return;
      }
      if (type === 'historyUndo' || type === 'historyRedo') {
        st.lastValid = cur;
        return;
      }
      const d = diffParts(st.lastValid, cur);
      const wholeSwap = d.added >= 2 && d.removed >= 8 &&
        d.removed >= Math.floor(d.before.length * 0.6);
      if (d.added >= 4 || wholeSwap) {
        revertEditor(ta, st);
        return;
      }
      st.lastValid = cur;
    }, true);

    /* ④ 150ms 감시: input 이벤트 없이 값이 바뀌었다면(콘솔·스크립트 대입) 즉시 되돌립니다. */
    st.timer = setInterval(function () {
      if (st.composing) {
        st.lastValid = NATIVE_VALUE.get.call(ta);
        return;
      }
      if (NATIVE_VALUE.get.call(ta) !== st.lastValid) revertEditor(ta, st);
    }, 150);
  }

  /* 실행 직전 검사: 마지막 정상 값과 다르면 되돌리고 실행하지 않습니다.
     (감시 주기 150ms 사이에 콘솔로 값을 넣고 바로 실행하는 것까지 막아 줍니다) */
  function safeEditorValue(ta) {
    if (!ta) return '';
    const st = guardStates.get(ta);
    const current = NATIVE_VALUE.get.call(ta);
    if (st && current !== st.lastValid) {
      revertEditor(ta, st);
      return null;
    }
    return current;
  }

  /* 에디터 안에서 복사·잘라내기 막기 */
  function guardCopyCut(ta) {
    if (!ta) return;
    const block = function (msg) {
      return function (e) {
        e.preventDefault();
        e.stopPropagation();
        showTypeToast(msg);
      };
    };
    ta.addEventListener('copy', block(COPY_TOAST), true);
    ta.addEventListener('cut', block(COPY_TOAST), true);
    ta.addEventListener('keydown', function (e) {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const k = (e.key || '').toLowerCase();
      if (k === 'c' || k === 'x') {
        e.preventDefault();
        e.stopPropagation();
        showTypeToast(COPY_TOAST);
      }
    }, true);
  }

  /* 페이지 전체 방어 — window 캡처 단계라서 textarea 쪽 리스너를 지워도 그대로 막힙니다. */
  (function guardWholePage() {
    const stop = function (msg) {
      return function (e) {
        if (!e) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        showTypeToast(msg);
      };
    };
    const blockPaste = stop(PASTE_TOAST);
    const blockCopy = stop(COPY_TOAST);
    const blockDev = stop(DEVTOOLS_TOAST);
    const blockMenu = stop(MENU_TOAST);

    /* 붙여넣기 · 끌어다 놓기 */
    window.addEventListener('paste', blockPaste, true);
    window.addEventListener('drop', blockPaste, true);
    window.addEventListener('dragover', function (e) { e.preventDefault(); }, true);
    window.addEventListener('beforeinput', function (e) {
      const type = (e && e.inputType) || '';
      if (type === 'insertFromPaste' || type === 'insertFromPasteAsQuotation' ||
          type === 'insertFromDrop' || type === 'insertFromYank') {
        blockPaste(e);
      } else if (type === 'deleteByCut' || type === 'deleteByDrag') {
        blockCopy(e);
      }
    }, true);

    /* 개발자 도구 · 소스 보기 · 붙여넣기 단축키 */
    window.addEventListener('keydown', function (e) {
      const k = (e.key || '').toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (e.key === 'F12' ||
          (ctrl && e.shiftKey && (k === 'i' || k === 'j' || k === 'c' || k === 'k')) ||
          (ctrl && e.altKey && (k === 'i' || k === 'j' || k === 'c')) ||
          (ctrl && !e.shiftKey && !e.altKey && k === 'u')) {
        blockDev(e);
        return;
      }
      if (e.shiftKey && !ctrl && k === 'insert') { blockPaste(e); return; }
      if (!ctrl || e.altKey) return;
      if (k === 'v' || (e.shiftKey && k === 'insert')) blockPaste(e);
    }, true);

    /* 오른쪽 클릭 메뉴(검사·붙여넣기) */
    window.addEventListener('contextmenu', blockMenu, true);
  })();

  installEditorGuard(editor);
  guardCopyCut(editor);

  function openStage(id) {
    const lv = BY_ID[id];
    if (!lv) return;
    state.current = id;
    state.hintStep = -1;
    hideHints();

    $('#stage-code').textContent = lv.kind === 'sentence' ? '✍️ ' + lv.no : (lv.mission ? '🏆 ' + lv.no : lv.id);
    $('#stage-code').classList.toggle('stage-code--mission', !!lv.mission);
    $('#stage-name').textContent = (lv.mission ? lv.icon + ' ' : '') + lv.title;
    $('#concept-text').textContent = lv.concept;
    $('#concept-syntax').textContent = lv.syntax;
    $('#task-text').textContent = lv.task;

    const backBtn = $('#btn-back');
    backBtn.textContent = lv.kind === 'sentence' ? '◀ 문장 만들기' : (lv.mission ? '◀ 도전 미션' : '◀ 월드맵');
    backBtn.title = lv.kind === 'sentence' ? '문장 만들기 목록' : (lv.mission ? '도전 미션 목록' : '월드맵');

    const isTurtle = lv.check.type === 'turtle';

    /* World 2 와 거북이 미션 = 거북이 코딩 기초 카드 상시 표시 */
    const basicsHost = $('#turtle-basics');
    if (lv.world === 2 || isTurtle) fillBasics(basicsHost);
    else { basicsHost.classList.add('is-hidden'); basicsHost.innerHTML = ''; }
    $('#goal-label').textContent = isTurtle ? '목표 그림' : '목표 출력';
    $('#goal-text').textContent = isTurtle
      ? lv.goal
      : (lv.check.expect || []).join('\n');

    const inputWrap = $('#input-wrap');
    if (lv.inputs && lv.inputs.length) {
      inputWrap.classList.remove('is-hidden');
      $('#stage-inputs').value = state.inputs[id] !== undefined ? state.inputs[id] : lv.inputs.join('\n');
    } else {
      inputWrap.classList.add('is-hidden');
      $('#stage-inputs').value = '';
    }

    setEditorValue(editor, state.code[id] !== undefined ? state.code[id] : lv.starter);
    updateGutter(editor, gutter);
    setFeedback(state.cleared[id]
      ? (lv.kind === 'sentence'
        ? '✅ 이미 완성한 문장 문제예요. 코드를 바꿔 다시 실험해 보세요!'
        : (lv.mission
          ? '✅ 이미 통과한 도전 미션이에요. 코드를 바꿔 다시 실험해 보세요!'
          : '✅ 이미 학습완료한 단계예요. 다시 실행해서 코드를 실험해 보세요!'))
      : '코드를 작성하고 [▶ 실행하기]를 눌러 보세요. (Ctrl+Enter)', state.cleared[id] ? 'is-ok' : '');

    switchTab(isTurtle ? 'turtle' : 'console');
    clearConsole();
    resetCanvas(STAGE_TURTLE);
    if (isTurtle) {
      sayTo(consoleEl, '🐢 거북이가 기다리고 있어요. 코드를 실행하면 그림이 나타납니다.', 'hintline');
    } else {
      sayTo(consoleEl, '▶ 실행하기를 누르면 여기에 결과가 출력됩니다.', 'hintline');
    }
    setOutputCount(outputCount, 0);

    const prev = stepLevel(lv, -1);
    const next = stepLevel(lv, 1);
    $('#btn-prev').disabled = !prev;
    $('#btn-next').disabled = !next;
    $('#btn-prev').title = prev ? prev.id + ' ' + prev.title : '첫 스테이지';
    $('#btn-next').title = next ? next.id + ' ' + next.title : '마지막 스테이지';

    showScreen('stage');
    if (lv.kind === 'sentence') renderSentences();
    else if (lv.mission) renderChallenges();
    else renderMap();
    updateHud();
    setTimeout(() => editor.focus(), 80);
  }

  /* ---------------- editor behaviour ---------------- */

  function updateGutter(ta, g) {
    const lines = ta.value.split('\n').length;
    let out = '';
    for (let i = 1; i <= Math.max(lines, 1); i++) out += i + '\n';
    g.textContent = out;
    g.scrollTop = ta.scrollTop;
  }

  function bindEditor(ta, g, onInput, onRun) {
    ta.addEventListener('input', () => {
      updateGutter(ta, g);
      if (onInput) onInput(ta.value);
    });
    ta.addEventListener('scroll', () => { g.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        setEditorValue(ta, ta.value.slice(0, start) + '    ' + ta.value.slice(end));
        ta.selectionStart = ta.selectionEnd = start + 4;
        updateGutter(ta, g);
        if (onInput) onInput(ta.value);
      } else if (e.key === 'Enter') {
        const start = ta.selectionStart;
        const before = ta.value.slice(0, start);
        const line = before.split('\n').pop();
        const indent = (line.match(/^ */) || [''])[0];
        const extra = /:\s*$/.test(line) ? '    ' : '';
        if (indent || extra) {
          e.preventDefault();
          const insert = '\n' + indent + extra;
          setEditorValue(ta, ta.value.slice(0, start) + insert + ta.value.slice(ta.selectionEnd));
          ta.selectionStart = ta.selectionEnd = start + insert.length;
          updateGutter(ta, g);
          if (onInput) onInput(ta.value);
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (onRun) onRun();
      }
    });
  }

  bindEditor(editor, gutter, (value) => {
    if (state.current) {
      state.code[state.current] = value;
      save();
    }
  }, () => runCurrent());

  /* ---------------- console & tabs ---------------- */

  function clearConsole() { consoleEl.innerHTML = ''; }

  function sayTo(target, text, cls) {
    const span = el('span', cls || '', text + '\n');
    target.appendChild(span);
    target.scrollTop = target.scrollHeight;
  }

  function setOutputCount(node, n) {
    if (!node) return;
    if (!n) { node.textContent = ''; return; }
    node.textContent = n + '줄 출력';
  }

  /* 실행 결과(콘솔/거북이 그림)가 화면에 다 보이도록 부드럽게 스크롤 */
  function revealPane(pane) {
    if (!pane) return;
    try { pane.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { /* older browsers */ }
  }

  function setFeedback(text, cls, extraNodes) {
    feedbackEl.className = 'feedback' + (cls ? ' ' + cls : '');
    feedbackEl.innerHTML = '';
    if (text) feedbackEl.appendChild(el('span', 'feedback-text', text));
    if (extraNodes && extraNodes.length) {
      const row = el('div', 'feedback-actions');
      extraNodes.forEach(n => row.appendChild(n));
      feedbackEl.appendChild(row);
    }
  }

  function switchTab(name) {
    $$('.tab[data-tab]').forEach(t => t.classList.toggle('is-active', t.dataset.tab === name));
    $('#pane-console').classList.toggle('is-hidden', name !== 'console');
    $('#pane-turtle').classList.toggle('is-hidden', name !== 'turtle');
  }

  $$('.tab[data-tab]').forEach(t => {
    t.addEventListener('click', () => { Sfx.click(); switchTab(t.dataset.tab); });
  });

  $('#btn-reset-code').addEventListener('click', () => {
    const lv = BY_ID[state.current];
    if (!lv) return;
    setEditorValue(editor, lv.starter);
    updateGutter(editor, gutter);
    state.code[lv.id] = lv.starter;
    save();
    Sfx.click();
  });

  /* ---------------- turtle canvas ---------------- */

  function makeSurface(canvasId, overlayId) {
    const cv = document.getElementById(canvasId);
    const ov = document.getElementById(overlayId);
    return { cv: cv, ov: ov, ctx: cv.getContext('2d'), ctxO: ov.getContext('2d'), raf: null };
  }

  const STAGE_TURTLE = makeSurface('turtle-canvas', 'turtle-overlay');
  const FREE_TURTLE = makeSurface('free-canvas', 'free-overlay');

  /* ---------------- 파이썬 거북이 모양 ---------------- */

  /* 파이썬 표준 turtle 모듈의 기본 도형 좌표를 그대로 옮겼습니다.
     (CPython Lib/turtle.py 의 _shapes 와 같은 값) — 머리가 +y(앞), 등껍질이 가운데예요. */
  const PY_TURTLE_POLY = [
    [0, 16], [-2, 14], [-1, 10], [-4, 7], [-7, 9], [-9, 8], [-6, 5], [-7, 1], [-5, -3], [-8, -6],
    [-6, -8], [-4, -5], [0, -7], [4, -5], [6, -8], [8, -6], [5, -3], [7, 1], [6, 5], [9, 8],
    [7, 9], [4, 7], [1, 10], [2, 14]
  ];
  const PY_SHAPES = {
    turtle: PY_TURTLE_POLY,
    arrow: [[-10, 0], [10, 0], [0, 10]],
    classic: [[0, 0], [-5, -9], [0, -7], [5, -9]],
    triangle: [[10, -5.77], [0, 11.55], [-10, -5.77]],
    square: [[10, -10], [10, 10], [-10, 10], [-10, -10]],
    circle: [[10, 0], [9.51, 3.09], [8.09, 5.88], [5.88, 8.09], [3.09, 9.51], [0, 10],
             [-3.09, 9.51], [-5.88, 8.09], [-8.09, 5.88], [-9.51, 3.09], [-10, 0],
             [-9.51, -3.09], [-8.09, -5.88], [-5.88, -8.09], [-3.09, -9.51], [0, -10],
             [3.09, -9.51], [5.88, -8.09], [8.09, -5.88], [9.51, -3.09]]
  };
  const TURTLE_MARK_SCALE = 2.4;   // 거북이 기준 1 = 화면 2.4px

  /* 거북이 모양으로 캔버스에 그립니다. (x, y = 캔버스 좌표, heading = 파이썬 각도)
     모양 좌표는 (x, y) → (y, x) 로 돌려 머리가 늘 heading 쪽을 보게 합니다. */
  function drawTurtleMark(ctx, x, y, headingDeg, scale, shapeName, alpha) {
    const key = PY_SHAPES[shapeName] ? shapeName : 'turtle';
    const poly = PY_SHAPES[key];
    const S = scale || TURTLE_MARK_SCALE;
    ctx.save();
    ctx.globalAlpha = alpha === undefined ? 1 : alpha;
    ctx.translate(x, y);
    ctx.rotate(-headingDeg * Math.PI / 180);
    ctx.transform(0, S, S, 0, 0, 0);   // 거북이 기준 (x,y) → 화면 (S*y, S*x)

    function trace(points) {
      ctx.beginPath();
      points.forEach((p, i) => { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.closePath();
    }

    ctx.shadowColor = 'rgba(0, 40, 10, .28)';
    ctx.shadowBlur = 1.8;
    ctx.shadowOffsetX = 0.5;
    ctx.shadowOffsetY = 0.8;

    if (key === 'turtle') {
      // 몸통(등껍질 + 네 다리 + 머리 + 꼬리)
      const grad = ctx.createRadialGradient(0, 1, 1, 0, 1, 12);
      grad.addColorStop(0, '#9ef0a3');
      grad.addColorStop(0.62, '#57c96b');
      grad.addColorStop(1, '#2f9e44');
      trace(poly);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 1.15;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#155e2b';
      ctx.stroke();

      // 등껍질 (둥근 테두리 + 밝은 판)
      ctx.beginPath();
      ctx.ellipse(0, 1.2, 6.1, 7.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,.32)';
      ctx.fill();
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = 'rgba(21,94,43,.75)';
      ctx.stroke();

      // 등껍질 가운데 무늬 (작은 육각형)
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        const px = Math.cos(a) * 2.5, py = 1.2 + Math.sin(a) * 2.9;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(21,94,43,.18)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(21,94,43,.5)';
      ctx.lineWidth = 0.45;
      ctx.stroke();

      // 눈 두 개 (머리 쪽)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-1.05, 12.0, 0.85, 0, Math.PI * 2);
      ctx.arc(1.05, 12.0, 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#12351f';
      ctx.beginPath();
      ctx.arc(-1.05, 12.25, 0.42, 0, Math.PI * 2);
      ctx.arc(1.05, 12.25, 0.42, 0, Math.PI * 2);
      ctx.fill();
    } else {
      trace(poly);
      ctx.fillStyle = 'rgba(46,164,79,.95)';
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 1.1;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#155e2b';
      ctx.stroke();
    }
    ctx.restore();
  }

  function resetCanvas(surf) {
    if (surf.raf) cancelAnimationFrame(surf.raf);
    surf.raf = null;
    surf.ctx.setTransform(1, 0, 0, 1, 0, 0);
    surf.ctx.fillStyle = '#ffffff';
    surf.ctx.fillRect(0, 0, surf.cv.width, surf.cv.height);
    surf.ctxO.clearRect(0, 0, surf.ov.width, surf.ov.height);
    drawStartMarker(surf);
  }

  function drawStartMarker(surf) {
    const cx = surf.cv.width / 2, cy = surf.cv.height / 2;
    surf.ctx.save();
    surf.ctx.globalAlpha = 0.25;
    surf.ctx.strokeStyle = '#2b6cff';
    surf.ctx.lineWidth = 2;
    surf.ctx.beginPath();
    surf.ctx.moveTo(cx - 8, cy);
    surf.ctx.lineTo(cx + 8, cy);
    surf.ctx.moveTo(cx, cy - 8);
    surf.ctx.lineTo(cx, cy + 8);
    surf.ctx.stroke();
    surf.ctx.restore();
    surf.ctxO.clearRect(0, 0, surf.ov.width, surf.ov.height);
    // 실행 전에도 거북이가 오른쪽(→)을 보고 기다리는 모습이 보이게 합니다.
    drawTurtleMark(surf.ctxO, cx, cy, 0, TURTLE_MARK_SCALE * 0.92, 'turtle', 0.9);
  }

  function bboxOfCmds(cmds) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const add = (x, y) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    };
    cmds.forEach(c => {
      if (c.k === 'line') { add(c.x1, c.y1); add(c.x2, c.y2); }
      else if (c.k === 'dot') { add(c.x - c.r, c.y - c.r); add(c.x + c.r, c.y + c.r); }
      else if (c.k === 'fill') { c.pts.forEach(p => add(p.x, p.y)); }
      else if (c.k === 'text') add(c.x, c.y);
    });
    add(0, 0);
    if (!isFinite(minX)) { minX = -50; maxX = 50; minY = -50; maxY = 50; }
    return { minX, maxX, minY, maxY };
  }

  function makeTransform(surf, cmds) {
    const b = bboxOfCmds(cmds);
    const W = surf.cv.width, H = surf.cv.height;
    const pad = 30;
    const w = Math.max(1, b.maxX - b.minX);
    const h = Math.max(1, b.maxY - b.minY);
    const scale = Math.min((W - pad * 2) / w, (H - pad * 2) / h);
    const s = Math.min(scale, 6);
    const cx = (b.minX + b.maxX) / 2;
    const cy = (b.minY + b.maxY) / 2;
    return {
      x: (wx) => W / 2 + (wx - cx) * s,
      y: (wy) => H / 2 - (wy - cy) * s,
      s: s
    };
  }

  function paintBackground(surf, bg) {
    surf.ctx.fillStyle = bg || '#ffffff';
    surf.ctx.fillRect(0, 0, surf.cv.width, surf.cv.height);
    surf.ctxO.clearRect(0, 0, surf.ov.width, surf.ov.height);
  }

  function animateTurtle(surf, cmds, turtleState, level) {
    if (surf.raf) cancelAnimationFrame(surf.raf);
    const T = makeTransform(surf, cmds);
    paintBackground(surf, turtleState && turtleState.bgcolor);
    const total = cmds.length;
    if (!total) {
      drawStartMarker(surf);
      return;
    }
    const perFrame = Math.max(1, Math.ceil(total / 110));
    let i = 0;
    let px = 0, py = 0, heading = 0, visible = true;
    let shapeName = (turtleState && turtleState.shape) || 'turtle';

    function drawTurtleMarker() {
      surf.ctxO.clearRect(0, 0, surf.ov.width, surf.ov.height);
      if (!visible) return;
      drawTurtleMark(surf.ctxO, T.x(px), T.y(py), heading, TURTLE_MARK_SCALE, shapeName, 1);
    }

    function step() {
      const end = Math.min(total, i + perFrame);
      for (; i < end; i++) {
        const c = cmds[i];
        if (c.k === 'line') {
          const x1 = T.x(c.x1), y1 = T.y(c.y1), x2 = T.x(c.x2), y2 = T.y(c.y2);
          surf.ctx.strokeStyle = c.color || '#111';
          surf.ctx.lineWidth = Math.max(1.2, (c.w || 2) * T.s * 0.8);
          surf.ctx.lineCap = 'round';
          surf.ctx.lineJoin = 'round';
          surf.ctx.beginPath();
          surf.ctx.moveTo(x1, y1);
          surf.ctx.lineTo(x2, y2);
          surf.ctx.stroke();
          px = c.x2; py = c.y2;
          heading = Math.atan2(c.y2 - c.y1, c.x2 - c.x1) * 180 / Math.PI;
        } else if (c.k === 'dot') {
          surf.ctx.fillStyle = c.color || '#111';
          surf.ctx.beginPath();
          surf.ctx.arc(T.x(c.x), T.y(c.y), Math.max(1.5, c.r * T.s), 0, Math.PI * 2);
          surf.ctx.fill();
          px = c.x; py = c.y;
        } else if (c.k === 'fill') {
          if (c.pts && c.pts.length > 2) {
            surf.ctx.fillStyle = c.color || '#ffd23f';
            surf.ctx.globalAlpha = 0.92;
            surf.ctx.beginPath();
            c.pts.forEach((p, idx) => {
              const X = T.x(p.x), Y = T.y(p.y);
              if (idx === 0) surf.ctx.moveTo(X, Y); else surf.ctx.lineTo(X, Y);
            });
            surf.ctx.closePath();
            surf.ctx.fill();
            surf.ctx.globalAlpha = 1;
          }
        } else if (c.k === 'text') {
          surf.ctx.fillStyle = c.color || '#111';
          surf.ctx.font = '14px Galmuri11, monospace';
          surf.ctx.fillText(c.text, T.x(c.x), T.y(c.y));
        } else if (c.k === 'turtle') {
          px = c.x; py = c.y; heading = c.heading; visible = c.visible;
          if (c.shape) shapeName = c.shape;
        } else if (c.k === 'shape') {
          shapeName = c.name || 'turtle';
        }
      }
      drawTurtleMarker();
      if (i < total) {
        surf.raf = requestAnimationFrame(step);
      } else {
        surf.raf = null;
        Sfx.tone(1046, 0, 0.06, 'square', 0.03);
      }
    }
    Sfx.tone(660, 0, 0.05, 'square', 0.03);
    step();
  }

  /* ---------------- checking ---------------- */

  function normLine(s) {
    return String(s).replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').trim();
  }
  function looseLine(s) {
    return normLine(s).replace(/\s+/g, '');
  }

  function checkOutput(spec, output) {
    /* stripToColon: input() 안내 문구(프롬프트)는 조금 달라도 통과하게 해 주는 옵션.
       (문장 만들기 문제용) 마지막 ':' 앞의 안내 문구를 떼고 숫자·문장만 비교합니다. */
    const strip = spec.stripToColon
      ? (s) => { const t = normLine(s); const i = t.lastIndexOf(':'); return i >= 0 ? t.slice(i + 1).trim() : t; }
      : normLine;
    const expect = (spec.expect || []).map(strip);
    const got = output.map(strip);
    while (got.length && got[got.length - 1] === '') got.pop();
    while (expect.length && expect[expect.length - 1] === '') expect.pop();

    if (!got.length) {
      return { pass: false, reason: '아직 아무것도 출력되지 않았어요. print()를 사용했는지 확인해 보세요.' };
    }
    const max = Math.max(expect.length, got.length);
    for (let i = 0; i < max; i++) {
      const e = expect[i];
      const g = got[i];
      if (e === undefined) {
        return { pass: false, reason: '출력이 목표보다 ' + (got.length - expect.length) + '줄 더 많아요.\n' + (i + 1) + '번째 줄: ' + got[i] };
      }
      if (g === undefined) {
        return { pass: false, reason: (i + 1) + '번째 줄이 출력되지 않았어요.\n기대한 값: ' + e };
      }
      if (e !== g && looseLine(e) !== looseLine(g)) {
        return {
          pass: false,
          reason: (i + 1) + '번째 줄이 목표와 달라요.\n목표: ' + e + '\n지금: ' + g + '\n(따옴표, 띄어쓰기, 순서를 다시 확인해 보세요)'
        };
      }
    }
    return { pass: true };
  }

  function checkTurtle(spec, report, features, output) {
    if (!report) return { pass: false, reason: '거북이 그림 정보를 읽지 못했어요. 다시 실행해 보세요.' };
    const lines = report.segments;
    const longest = report.longest;

    if (spec.minSegments && lines < spec.minSegments) {
      if (lines === 0) {
        return { pass: false, reason: '거북이가 아무것도 그리지 않았어요. forward(), circle() 같은 명령을 사용했는지 확인해 보세요.' };
      }
      return { pass: false, reason: '선이 ' + spec.minSegments + '개 이상 필요해요. 지금은 ' + lines + '개예요. 반복 횟수를 늘려 보세요.' };
    }
    if (spec.maxSegments && lines > spec.maxSegments) {
      return { pass: false, reason: '선이 너무 많아요. 목표는 ' + spec.maxSegments + '개 이하인데 지금 ' + lines + '개예요.' };
    }
    if (spec.strokeCountMin && report.strokeCount < spec.strokeCountMin) {
      return { pass: false, reason: '떨어진 선(획)이 ' + spec.strokeCountMin + '개 이상 필요해요. 지금은 ' + report.strokeCount + '개예요. penup()/goto()로 자리를 옮겨 보세요.' };
    }
    if (spec.closedStrokes) {
      const closed = report.strokes.filter(s => s.closed).length;
      if (closed < spec.closedStrokes) {
        return { pass: false, reason: '도형이 닫히지 않았어요. 시작한 곳으로 정확히 돌아와야 해요. (닫힌 도형 ' + closed + '/' + spec.closedStrokes + ')' };
      }
    }
    if (spec.sides && longest) {
      const sides = longest.pts ? longest.pts.length - 1 : longest.segments;
      if (Math.abs(sides - spec.sides) > 1) {
        return { pass: false, reason: '도형의 변이 ' + spec.sides + '개여야 해요. 지금은 ' + sides + '개예요. 반복 횟수와 도는 각도를 확인해 보세요.' };
      }
    }
    if (spec.minWidth && report.width < spec.minWidth) {
      return { pass: false, reason: '그림의 가로 길이가 ' + spec.minWidth + ' 이상이어야 해요. 지금은 ' + Math.round(report.width) + '이에요. forward()의 거리를 늘려 보세요.' };
    }
    if (spec.minHeight && report.height < spec.minHeight) {
      return { pass: false, reason: '그림의 세로 길이가 ' + spec.minHeight + ' 이상이어야 해요. 지금은 ' + Math.round(report.height) + '이에요.' };
    }
    if (spec.minLength && report.totalLength < spec.minLength) {
      return { pass: false, reason: '선의 길이가 ' + spec.minLength + ' 이상이어야 해요. 지금은 ' + Math.round(report.totalLength) + '이에요.' };
    }
    if (spec.colorsMin && report.colorCount < spec.colorsMin) {
      return { pass: false, reason: '색을 ' + spec.colorsMin + '가지 이상 사용해야 해요. 지금은 ' + report.colorCount + '가지예요. pencolor()나 color()로 색을 바꿔 보세요.' };
    }
    if (spec.fillsMin && report.fills < spec.fillsMin) {
      return { pass: false, reason: '색으로 채운 도형이 ' + spec.fillsMin + '개 필요해요. begin_fill()과 end_fill()을 사용해 보세요.' };
    }
    if (spec.dotsMin && report.dots < spec.dotsMin) {
      return { pass: false, reason: '점을 ' + spec.dotsMin + '개 이상 찍어야 해요. 지금은 ' + report.dots + '개예요. dot()을 사용해 보세요.' };
    }
    if (spec.minLineWidth && (!report.lineWidths.length || Math.min.apply(null, report.lineWidths) > spec.minLineWidth)) {
      return { pass: false, reason: '얇은 선(pensize 2 정도)도 하나 그려야 해요. pensize()로 굵기를 바꿔 보세요.' };
    }
    if (spec.maxLineWidth && (!report.lineWidths.length || Math.max.apply(null, report.lineWidths) < spec.maxLineWidth)) {
      return { pass: false, reason: '굵은 선(pensize ' + spec.maxLineWidth + ' 이상)도 하나 그려야 해요. pensize()로 굵기를 바꿔 보세요.' };
    }
    if (spec.features) {
      for (const f of spec.features) {
        if ((features || []).indexOf(f) < 0) {
          const name = f === 'For' ? 'for 반복문' : f === 'While' ? 'while 반복문' : f === 'Def' ? 'def 함수' : f === 'If' ? 'if 조건문' : f;
          return { pass: false, reason: name + '을(를) 꼭 사용해야 하는 스테이지예요. 코드에 ' + name + '을 넣어 보세요.' };
        }
      }
    }
    if (lines === 0 && !(report.dots > 0) && !(report.fills > 0)) {
      return { pass: false, reason: '거북이가 아무것도 그리지 않았어요. forward() 같은 명령을 사용해 보세요.' };
    }
    return { pass: true };
  }

  function checkLevel(level, result) {
    if (!result.ok) {
      return { pass: false, error: true, reason: result.error && result.error.message ? result.error.message : '코드를 실행하지 못했어요.' };
    }
    if (level.check.type === 'output') return checkOutput(level.check, result.output);
    if (level.check.type === 'turtle') {
      return checkTurtle(level.check, result.turtle.report, result.features, result.output);
    }
    return { pass: false, reason: '이 스테이지의 채점 기준이 없어요.' };
  }

  /* ---------------- run ---------------- */

  let lastResult = null;

  function parseInputs(text) {
    if (!text) return [];
    const rows = text.split('\n');
    while (rows.length && rows[rows.length - 1].trim() === '') rows.pop();
    return rows;
  }

  function runCurrent() {
    const lv = BY_ID[state.current];
    if (!lv) return;
    // 다시 실행하면 직전에 예약된 완료 팝업은 취소합니다.
    cancelClearPopup();
    const code = safeEditorValue(editor);
    if (code === null) return;   // 콘솔·스크립트로 넣은 값 → 되돌리고 실행 안 함
    state.code[lv.id] = code;
    const inputEl = $('#stage-inputs');
    if (lv.inputs && lv.inputs.length) state.inputs[lv.id] = inputEl.value;
    save();

    const inputs = parseInputs(inputEl.value);
    clearConsole();
    setFeedback('실행 중…', '');

    let result;
    try {
      result = RUN_PYTHON(code, { inputs: inputs.slice() });
    } catch (e) {
      result = { ok: false, error: { message: '실행 중 문제가 생겼어요: ' + e.message }, output: [], turtle: { cmds: [], report: null }, features: [] };
    }
    lastResult = result;

    result.output.forEach(line => {
      consoleEl.appendChild(el('span', '', line + '\n'));
    });
    if (result.error) {
      sayTo(consoleEl, '⛔ ' + result.error.message + (result.error.line ? '  (줄 ' + result.error.line + ')' : ''), 'err');
    } else if (!result.output.length) {
      sayTo(consoleEl, '(출력 없음)', 'empty');
    }
    setOutputCount(outputCount, result.output.length);

    const isTurtle = lv.check.type === 'turtle';
    if (isTurtle) {
      switchTab('turtle');
      animateTurtle(STAGE_TURTLE, result.turtle.cmds, result.turtle.state, lv);
      revealPane($('#pane-turtle'));
    } else {
      switchTab('console');
    }
    setOutputCount(outputCount, result.output.length);

    const verdict = checkLevel(lv, result);
    if (verdict.pass) {
      onCleared(lv, result);
    } else {
      setFeedback((verdict.error ? '⛔ ' : '🤔 ') + verdict.reason, 'is-err');
      Sfx.error();
      if (isTurtle && result.ok) switchTab('turtle');
    }
  }

  /* ---------------- clear & rewards ---------------- */

  /* 실행 결과(출력 결과 / 거북이 그림)를 먼저 보여 주고, 그 뒤 1.5초 뒤에 축하 팝업을 띄웁니다.
     기다리는 동안 다른 스테이지로 이동하거나 [실행]을 다시 누르면 clearTimeout으로 취소해
     엉뚱한 팝업이 뜨지 않게 합니다. */
  const CLEAR_POPUP_DELAY = 1500;

  function cancelClearPopup() {
    if (clearPopupTimer !== null) {
      clearTimeout(clearPopupTimer);
      clearPopupTimer = null;
    }
  }

  function scheduleClearPopup(lv, reward) {
    cancelClearPopup();
    const stageScreen = $('#screen-stage');
    clearPopupTimer = setTimeout(function () {
      clearPopupTimer = null;
      if (state.current !== lv.id) return;                       // 그 사이 다른 스테이지로 이동함
      if (!stageScreen || !stageScreen.classList.contains('is-active')) return;  // 무대 화면을 벗어남
      burstCoins();
      Sfx.coin();
      showModal(lv, reward);
    }, CLEAR_POPUP_DELAY);
  }

  /* 문제 목록(월드맵 · 도전 미션 · 문장 만들기)으로 돌아가기 */
  function backToList(lv) {
    if (lv && lv.kind === 'sentence') { showScreen('sentence'); renderSentences(); return; }
    if (lv && lv.mission) { showScreen('challenge'); renderChallenges(); return; }
    showScreen('map');
    renderMap(lv ? lv.world : 1);
  }

  function onCleared(lv, result) {
    const firstTime = !state.cleared[lv.id];
    const reward = lv.mission ? 30 : (lv.no === 30 ? 50 : (lv.world === 3 ? 20 : 10));
    if (firstTime) {
      state.cleared[lv.id] = true;
      state.coins += reward;
      save();
    }

    const next = stepLevel(lv, 1);
    const actions = [];
    const nextBtn = el('button', 'btn btn--sm btn--gold',
      lv.kind === 'sentence'
        ? (next ? '다음 문제 →' : '문장 만들기 목록')
        : (lv.mission
          ? (next ? '다음 미션 →' : '도전 미션 목록')
          : (next ? (next.world === lv.world ? '다음 단계로 →' : '다음 월드로 →') : '월드맵으로')));
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', () => {
      Sfx.click();
      if (next) openStage(next.id);
      else backToList(lv);
    });
    actions.push(nextBtn);
    const mapBtn = el('button', 'btn btn--sm btn--ghost',
      lv.kind === 'sentence' ? '문장 만들기 보기' : (lv.mission ? '도전 미션 보기' : '월드맵 보기'));
    mapBtn.type = 'button';
    mapBtn.addEventListener('click', () => {
      Sfx.click();
      backToList(lv);
    });
    actions.push(mapBtn);

    setFeedback(
      firstTime
        ? (lv.kind === 'sentence' ? '🎉 문장 완성! 완료 도장을 찍었어요. 코인 +' + reward
          : (lv.mission ? '🎉 미션 통과! 완료 도장을 찍었어요. 코인 +' + reward
                        : '🎉 정답이에요! 학습완료 도장을 찍었어요. 코인 +' + reward))
        : (lv.kind === 'sentence' ? '🎉 또 통과! 이미 완성한 문장 문제예요. (코드는 저장됐어요)'
          : (lv.mission ? '🎉 또 통과! 이미 완료한 미션이에요. (코드는 저장됐어요)'
                        : '🎉 또 통과! 이미 학습완료한 단계예요. (코드는 저장됐어요)')),
      'is-ok', actions
    );
    Sfx.clear();
    updateHud();

    if (firstTime) {
      if (lv.kind === 'sentence') renderSentences();
      else if (lv.mission) renderChallenges();
      else renderMap();
      stampTile(lv.id);
      scheduleClearPopup(lv, reward);   // 결과가 먼저 보이도 1.5초 뒤에 팝업
    }
  }

  function stampTile(id) {
    const tile = $('[data-stage="' + id + '"]');
    if (tile) tile.classList.add('is-just-cleared');
  }

  function burstCoins() {
    const layer = $('#coin-layer');
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    for (let i = 0; i < 14; i++) {
      const c = el('div', 'flying-coin');
      const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
      const dist = 120 + Math.random() * 180;
      c.style.left = (cx - 11) + 'px';
      c.style.top = (cy - 11) + 'px';
      c.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      c.style.setProperty('--dy', (Math.sin(ang) * dist - 100) + 'px');
      c.style.animationDelay = (i * 20) + 'ms';
      layer.appendChild(c);
      setTimeout(() => c.remove(), 1300);
    }
  }

  function showModal(lv, reward) {
    const next = stepLevel(lv, 1);
    const stamp = $('.modal-stamp');
    if (stamp) stamp.textContent = lv.kind === 'sentence' ? '문장 완성' : (lv.mission ? '미션 완료' : '학습완료');
    const starReward = $('#modal-star-reward');
    if (starReward) starReward.textContent = lv.mission ? '🏆 +1' : '🌟 +1';
    const modalMapBtn = $('#btn-modal-map');
    if (modalMapBtn) modalMapBtn.textContent = lv.kind === 'sentence' ? '문장 만들기' : (lv.mission ? '도전 미션' : '월드맵');

    if (lv.kind === 'sentence') {
      $('#modal-title').textContent = '문장 완성!';
      $('#modal-sub').textContent = '✍️ "' + lv.title + '" 완성! 입력·계산·문장 출력을 한 번에 해냈어요. ' +
        (next ? '다음 문장 문제에 도전해 볼까요?' : '문장 만들기 5개를 모두 만났어요!');
    } else if (lv.mission) {
      $('#modal-title').textContent = '도전 미션 클리어!';
      $('#modal-sub').textContent = '🏆 "' + lv.title + '" 통과! 정말 멋져요. ' +
        (next ? '다음 미션에 도전해 볼까요?' : '도전 미션 10개를 모두 만났어요!');
    } else {
      $('#modal-title').textContent = lv.no === 30 ? (WORLDS[lv.world].tag + ' 클리어!') : '스테이지 클리어!';
      $('#modal-sub').textContent = lv.no === 30
        ? WORLDS[lv.world].name + '의 마지막 단계를 통과했어요! 대단해요 🏆'
        : '"' + lv.title + '" 학습완료! ' + (next && next.world !== lv.world ? '다음 월드로 가 볼까요?' : '다음 단계에 도전해 볼까요?');
    }

    $('#modal-coins').textContent = reward;
    const btnNext = $('#btn-modal-next');
    btnNext.disabled = false;
    btnNext.textContent = lv.kind === 'sentence'
      ? (next ? '다음 문제 →' : '문장 만들기 목록')
      : (lv.mission
        ? (next ? '다음 미션 →' : '도전 미션 목록')
        : (next ? (next.world === lv.world ? '다음 단계로 →' : '다음 월드로 →') : '월드맵으로'));
    btnNext.dataset.next = next ? next.id : '';
    btnNext.dataset.mission = lv.mission ? '1' : '';
    btnNext.dataset.sentence = lv.kind === 'sentence' ? '1' : '';
    $('#modal').classList.remove('is-hidden');
  }

  $('#btn-modal-map').addEventListener('click', () => {
    Sfx.click();
    $('#modal').classList.add('is-hidden');
    backToList(BY_ID[state.current]);
  });

  $('#btn-modal-close').addEventListener('click', () => {
    Sfx.click();
    $('#modal').classList.add('is-hidden');
  });

  $('#btn-modal-next').addEventListener('click', () => {
    Sfx.click();
    const btn = $('#btn-modal-next');
    const next = btn.dataset.next;
    const fromList = btn.dataset.mission === '1' || btn.dataset.sentence === '1';
    const lv = BY_ID[state.current];
    $('#modal').classList.add('is-hidden');
    if (next) openStage(next);
    else if (fromList) backToList(lv);
    else { showScreen('map'); renderMap(); }
  });

  /* ---------------- hints (1 · 2 · 3단계) ---------------- */

  const HINT_LABELS = [
    '힌트 1단계 · 첫 단어 / 첫 문장',
    '힌트 2단계 · 중간 답안 (빈칸을 채워 보세요)',
    '힌트 3단계 · 전체 답 (정답 코드)'
  ];

  function hideHints() {
    hintPanel.classList.add('is-hidden');
    hintList.innerHTML = '';
    $$('.hint-tab').forEach(t => t.classList.remove('is-active'));
    state.hintStep = -1;
  }

  function openHints(step) {
    const lv = BY_ID[state.current];
    if (!lv) return;
    hintPanel.classList.remove('is-hidden');
    renderHintStep(lv, typeof step === 'number' ? step : 0);
    Sfx.hint();
  }

  function renderHintStep(lv, step) {
    state.hintStep = step;
    $$('.hint-tab').forEach(t => t.classList.toggle('is-active', Number(t.dataset.hintStep) === step));
    hintList.innerHTML = '';

    const card = el('div', 'hint-card');
    card.appendChild(el('h4', null, HINT_LABELS[step]));

    if (step === 0) {
      card.appendChild(el('p', 'hint-text', lv.hints[0] || '힌트가 없어요. 3단계 정답을 확인해 보세요.'));
    } else if (step === 1) {
      const pre = el('pre', 'hint-code', lv.hints[1] || '');
      card.appendChild(pre);
      card.appendChild(el('p', 'hint-note', '밑줄 ____ 자리에 들어갈 값을 생각해 보세요.'));
    } else {
      card.appendChild(el('p', 'hint-note', '아래 코드는 그대로 실행해도 통과하는 전체 답이에요. 읽어 보며 어떤 순서로 하는지 확인해 보세요.'));
      card.appendChild(el('pre', 'hint-code hint-code--answer', lv.answer));

      /* 예전의 [⌨ 에디터에 넣기] · [▶ 넣고 바로 실행] 버튼은 없앴습니다.
         학생이 힌트를 보면서 직접 타이핑해야 하므로, 이 창은 그대로 두고
         옆 에디터에 한 줄씩 따라 치라고 안내만 합니다. */
      const notice = el('div', 'hint-type-notice');
      notice.appendChild(el('span', 'hint-type-emoji', '⌨️'));
      const copyWrap = el('div', 'hint-type-copy');
      copyWrap.appendChild(el('strong', null, '힌트를 보고 직접 에디터에 입력해 보세요!'));
      copyWrap.appendChild(el('span', null, '이 힌트 창은 옆으로 옮길 수 있어요. 창을 띄워 둔 채 에디터에 한 줄씩 따라 쳐 보세요.'));
      notice.appendChild(copyWrap);
      card.appendChild(notice);

      const btnRow = el('div', 'hint-actions');
      const okBtn = el('button', 'btn btn--sm btn--gold', '✓ 알겠어요, 직접 칠게요');
      okBtn.type = 'button';
      okBtn.addEventListener('click', () => {
        Sfx.click();
        hideHints();
        setFeedback('좋아요! 방금 본 힌트를 기억하며 직접 입력해 보세요 ⌨️', 'is-tip');
        editor.focus();
      });
      btnRow.appendChild(okBtn);
      card.appendChild(btnRow);
    }

    hintList.appendChild(card);
    if (step < 2) {
      hintList.appendChild(el('p', 'hint-foot', '⌨️ 힌트는 복사할 수 없어요. 보고 직접 에디터에 입력해 보세요!'));
    }
    hintList.scrollTop = 0;
  }

  /* ---------------- free coding playground (자유 코딩) ---------------- */

  const FREE_DEFAULT = [
    '# 여기는 정답이 없는 자유 코딩 놀이터예요.',
    '# 파이썬 코드도, 거북이 그림도 마음대로!',
    '',
    'import turtle',
    't = turtle.Turtle()',
    '',
    'for i in range(3):',
    '    t.forward(100)',
    '    t.right(120)',
    '',
    'print("삼각형 완성!")'
  ].join('\n');

  const FREE_EXAMPLES = [
    {
      label: '👋 인사 출력',
      code: 'print("안녕하세요!")\nprint("나는 파이썬을 배우는 중이에요.")\nfor i in range(3):\n    print(i + 1, "번째 도전")'
    },
    {
      label: '🧮 구구단 2단',
      code: 'for i in range(1, 10):\n    print("2 x", i, "=", 2 * i)'
    },
    {
      label: '⭐ 별 피라미드',
      code: 'for i in range(1, 6):\n    print("★" * i)'
    },
    {
      label: '🐢 거북이 사각형',
      code: 'import turtle\nt = turtle.Turtle()\n\nfor i in range(4):\n    t.forward(120)\n    t.right(90)'
    },
    {
      label: '🐢 무지개 별',
      code: 'import turtle\nt = turtle.Turtle()\nt.pensize(3)\ncolors = ["red", "orange", "green", "blue", "purple"]\n\nfor i in range(5):\n    t.pencolor(colors[i])\n    t.forward(140)\n    t.right(144)'
    },
    {
      label: '🐢 꽃 그리기',
      code: 'import turtle\nt = turtle.Turtle()\nt.speed(0)\nt.pencolor("hotpink")\n\nfor i in range(12):\n    t.circle(60, 90)\n    t.right(90)'
    },
    {
      label: '🐢 색 채운 집',
      code: 'import turtle\nt = turtle.Turtle()\nt.speed(0)\n\n# 벽\nt.color("black", "skyblue")\nt.begin_fill()\nfor i in range(4):\n    t.forward(120)\n    t.left(90)\nt.end_fill()\n\n# 지붕\nt.penup()\nt.goto(0, 120)\nt.pendown()\nt.color("black", "tomato")\nt.begin_fill()\nfor i in range(3):\n    t.forward(120)\n    t.left(120)\nt.end_fill()'
    }
  ];

  const freeEditor = $('#free-editor');
  const freeGutter = $('#free-line-numbers');
  const freeConsole = $('#free-console');
  const freeFeedback = $('#free-feedback');
  const freeOutputCount = $('#free-output-count');

  /* 자유 코딩 놀이터 에디터에도 같은 방어를 검니다. */
  installEditorGuard(freeEditor);
  guardCopyCut(freeEditor);

  function setFreeFeedback(text, cls) {
    freeFeedback.className = 'feedback' + (cls ? ' ' + cls : '');
    freeFeedback.textContent = text;
  }

  function switchFreeTab(name) {
    $$('[data-free-tab]').forEach(t => t.classList.toggle('is-active', t.dataset.freeTab === name));
    $('#free-pane-console').classList.toggle('is-hidden', name !== 'console');
    $('#free-pane-turtle').classList.toggle('is-hidden', name !== 'turtle');
  }

  $$('[data-free-tab]').forEach(t => {
    t.addEventListener('click', () => { Sfx.click(); switchFreeTab(t.dataset.freeTab); });
  });

  function openFree() {
    if (state.freeCode === null) {
      state.freeCode = FREE_DEFAULT;
    }
    setEditorValue(freeEditor, state.freeCode);
    updateGutter(freeEditor, freeGutter);
    fillBasics($('#free-basics'), 'basics--free');
    if (!freeConsole.textContent.trim()) {
      sayTo(freeConsole, '▶ 실행하기를 누르면 여기에 결과가 출력됩니다.', 'hintline');
    }
    resetCanvas(FREE_TURTLE);
    showScreen('free');
    setTimeout(() => freeEditor.focus(), 80);
  }

  function runFree() {
    const code = safeEditorValue(freeEditor);
    if (code === null) return;   // 콘솔·스크립트로 넣은 값 → 되돌리고 실행 안 함
    state.freeCode = code;
    save();

    freeConsole.innerHTML = '';
    setFreeFeedback('실행 중…', '');

    let result;
    try {
      result = RUN_PYTHON(code, { inputs: [] });
    } catch (e) {
      result = { ok: false, error: { message: '실행 중 문제가 생겼어요: ' + e.message }, output: [], turtle: { cmds: [], report: null }, features: [] };
    }

    result.output.forEach(line => { freeConsole.appendChild(el('span', '', line + '\n')); });
    if (result.error) {
      sayTo(freeConsole, '⛔ ' + result.error.message + (result.error.line ? '  (줄 ' + result.error.line + ')' : ''), 'err');
    } else if (!result.output.length) {
      sayTo(freeConsole, '(출력 없음)', 'empty');
    }
    setOutputCount(freeOutputCount, result.output.length);

    const draws = result.turtle && result.turtle.cmds && result.turtle.cmds.length > 0;
    if (draws) {
      switchFreeTab('turtle');
      animateTurtle(FREE_TURTLE, result.turtle.cmds, result.turtle.state, null);
      revealPane($('#free-pane-turtle'));
    } else {
      switchFreeTab('console');
      resetCanvas(FREE_TURTLE);
    }

    if (result.error) {
      setFreeFeedback('⛔ ' + result.error.message + (result.error.line ? '  (줄 ' + result.error.line + ')' : ''), 'is-err');
      Sfx.error();
    } else if (draws) {
      setFreeFeedback('🎨 멋진 그림이에요! [🐢 거북이 그림] 탭에서 확인하고, 코드를 바꿔 다시 실행해 보세요.', 'is-ok');
      Sfx.clear();
    } else {
      setFreeFeedback('✅ 잘 실행됐어요! 값을 바꾸거나 반복 횟수를 바꿔서 다시 도전해 보세요.', 'is-ok');
      Sfx.coin();
    }
  }

  bindEditor(freeEditor, freeGutter, (value) => {
    state.freeCode = value;
    save();
  }, () => runFree());

  /* ---------------- ⌨️ 복사 · 붙여넣기 방지 ---------------- */
  /* 붙여넣기·끌어다 놓기·개발자 도구 방어는 위쪽 "🔒 입력 방어"에서 한 번에 걸어 둡니다.
     여기에는 힌트 창·읽기 전용 영역의 복사 방어가 남아 있습니다.
     문제 설명 · 힌트 · 정답 예시 영역은 드래그 선택·복사도 되지 않습니다. */

  /* 힌트 창(1·2·3단계 텍스트·코드 블록): 드래그 선택·복사·잘라내기·오른쪽 클릭·끌어가기를
     모두 막습니다. user-select:none 이 안 먹는 브라우저(iOS 사파리 등)에서도
     이벤트 단계에서 한 번 더 막습니다. */
  (function guardHints() {
    const blockCopy = (e) => {
      e.preventDefault();
      e.stopPropagation();
      showTypeToast(COPY_TOAST);
    };
    hintPanel.addEventListener('copy', blockCopy, true);
    hintPanel.addEventListener('cut', blockCopy, true);
    hintPanel.addEventListener('contextmenu', blockCopy, true);
    hintPanel.addEventListener('dragstart', blockCopy, true);
    hintPanel.addEventListener('paste', (e) => {
      e.preventDefault();
      showTypeToast(PASTE_TOAST);
    }, true);
    hintPanel.addEventListener('selectstart', (e) => {
      if (e.target && e.target.closest && e.target.closest('.hint-head')) return;
      e.preventDefault();
    }, true);
  })();

  /* 힌트 창은 마우스·손가락으로 옆으로 옮겨서 에디터와 나란히 볼 수 있습니다. */
  (function dragHintPanel() {
    const head = $('.hint-head', hintPanel);
    if (!head) return;
    let acting = false;
    let offX = 0;
    let offY = 0;

    function clamp() {
      const w = hintPanel.offsetWidth;
      const h = hintPanel.offsetHeight;
      const maxLeft = Math.max(6, window.innerWidth - w - 6);
      const maxTop = Math.max(6, window.innerHeight - h - 6);
      const left = Math.min(maxLeft, Math.max(6, parseFloat(hintPanel.style.left) || 0));
      const top = Math.min(maxTop, Math.max(6, parseFloat(hintPanel.style.top) || 0));
      hintPanel.style.left = left + 'px';
      hintPanel.style.top = top + 'px';
      hintPanel.style.right = 'auto';
      hintPanel.style.bottom = 'auto';
    }

    head.addEventListener('pointerdown', (e) => {
      if (e.target.closest && e.target.closest('button')) return;
      const r = hintPanel.getBoundingClientRect();
      acting = true;
      offX = e.clientX - r.left;
      offY = e.clientY - r.top;
      hintPanel.style.left = r.left + 'px';
      hintPanel.style.top = r.top + 'px';
      hintPanel.style.right = 'auto';
      hintPanel.style.bottom = 'auto';
      hintPanel.classList.add('is-dragging');
      if (head.setPointerCapture) { try { head.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
      e.preventDefault();
    });
    const move = (e) => {
      if (!acting) return;
      hintPanel.style.left = (e.clientX - offX) + 'px';
      hintPanel.style.top = (e.clientY - offY) + 'px';
      clamp();
    };
    const stop = () => {
      if (!acting) return;
      acting = false;
      hintPanel.classList.remove('is-dragging');
    };
    head.addEventListener('pointermove', move);
    head.addEventListener('pointerup', stop);
    head.addEventListener('pointercancel', stop);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);

    /* 좁은 화면에서는 원래 자리(화면 아래 전체 폭)로 되돌립니다. */
    window.addEventListener('resize', () => {
      if (window.innerWidth < 760) {
        hintPanel.style.left = '';
        hintPanel.style.top = '';
        hintPanel.style.right = '';
        hintPanel.style.bottom = '';
        return;
      }
      if (hintPanel.style.left) clamp();
    });
  })();

  /* 문제 설명 · 힌트 · 정답 예시처럼 "읽기만 하는" 영역은 드래그 선택도 막습니다. */
  const NO_COPY_SELECTOR = '#concept-text, #concept-syntax, #task-text, #goal-text, ' +
    '#hint-list, #turtle-basics, #free-basics, .example-box, .basics';

  document.addEventListener('copy', (e) => {
    const sel = document.getSelection ? document.getSelection() : (window.getSelection ? window.getSelection() : null);
    if (!sel || sel.isCollapsed) return;
    const node = sel.anchorNode;
    const elem = node && (node.nodeType === 1 ? node : node.parentElement);
    if (elem && elem.closest && elem.closest(NO_COPY_SELECTOR)) {
      e.preventDefault();
      showTypeToast(COPY_TOAST);
    }
  });

  (function renderExamples() {
    const host = $('#free-examples');
    FREE_EXAMPLES.forEach(ex => {
      const btn = el('button', 'example-btn', ex.label);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        Sfx.click();
        setEditorValue(freeEditor, ex.code);
        state.freeCode = ex.code;
        save();
        updateGutter(freeEditor, freeGutter);
        setFreeFeedback('예제 코드를 넣었어요. [▶ 실행하기]를 눌러 보세요!', 'is-tip');
        freeEditor.focus();
      });
      host.appendChild(btn);
    });
  })();

  $('#btn-free-run').addEventListener('click', () => { Sfx.click(); runFree(); });
  $('#btn-free-clear').addEventListener('click', () => {
    Sfx.click();
    setEditorValue(freeEditor, '');
    state.freeCode = '';
    save();
    updateGutter(freeEditor, freeGutter);
    freeEditor.focus();
  });
  $('#btn-free-home').addEventListener('click', () => { Sfx.click(); showScreen('title'); updateHud(); });
  $('#btn-nav-free').addEventListener('click', () => { Sfx.click(); openFree(); });
  $('#btn-free-card').addEventListener('click', () => { Sfx.coin(); openFree(); });

  /* 🏆 도전 미션 */
  function openChallenges() {
    showScreen('challenge');
    renderChallenges();
    updateHud();
  }
  $('#btn-nav-challenge').addEventListener('click', () => { Sfx.click(); openChallenges(); });
  $('#btn-challenge-card').addEventListener('click', () => { Sfx.coin(); openChallenges(); });
  $('#btn-challenge-home').addEventListener('click', () => { Sfx.click(); showScreen('title'); updateHud(); });

  /* ✍️ 문장 만들기 */
  function openSentences() {
    showScreen('sentence');
    renderSentences();
    updateHud();
  }
  $('#btn-nav-sentence').addEventListener('click', () => { Sfx.click(); openSentences(); });
  $('#btn-sentence-card').addEventListener('click', () => { Sfx.coin(); openSentences(); });
  $('#btn-sentence-home').addEventListener('click', () => { Sfx.click(); showScreen('title'); updateHud(); });
  $('#btn-free-hint').addEventListener('click', () => {
    Sfx.click();
    const box = $('#free-basics');
    if (box.classList.contains('is-hidden')) fillBasics(box, 'basics--free');
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#btn-nav-map').addEventListener('click', () => { Sfx.click(); showScreen('map'); renderMap(); });

  /* ---------------- wiring ---------------- */

  $('#btn-run').addEventListener('click', () => { Sfx.click(); runCurrent(); });

  $('#btn-hint').addEventListener('click', () => {
    if (hintPanel.classList.contains('is-hidden')) openHints(state.hintStep >= 0 ? state.hintStep : 0);
    else hideHints();
  });
  $('#btn-hint-close').addEventListener('click', () => { Sfx.click(); hideHints(); });
  $$('.hint-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const lv = BY_ID[state.current];
      if (!lv) return;
      Sfx.click();
      renderHintStep(lv, Number(tab.dataset.hintStep));
    });
  });

  $('#btn-start').addEventListener('click', () => { Sfx.coin(); showScreen('map'); renderMap(); });
  $('#btn-home').addEventListener('click', () => { Sfx.click(); showScreen('title'); updateHud(); });
  $('#btn-map-home').addEventListener('click', () => { Sfx.click(); showScreen('title'); });
  $('#btn-back').addEventListener('click', () => {
    Sfx.click();
    backToList(BY_ID[state.current]);
  });
  $('#btn-prev').addEventListener('click', () => {
    const lv = BY_ID[state.current];
    const prev = stepLevel(lv, -1);
    if (prev) { Sfx.click(); openStage(prev.id); }
  });
  $('#btn-next').addEventListener('click', () => {
    const lv = BY_ID[state.current];
    const next = stepLevel(lv, 1);
    if (next) { Sfx.click(); openStage(next.id); }
  });

  $$('[data-goto-world]').forEach(btn => {
    btn.addEventListener('click', () => {
      Sfx.click();
      showScreen('map');
      renderMap(Number(btn.dataset.gotoWorld));
    });
  });

  $('#btn-sound').addEventListener('click', () => {
    state.sound = !state.sound;
    save();
    updateHud();
    if (state.sound) Sfx.coin();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('#modal').classList.contains('is-hidden')) return;
      hideHints();
    }
  });

  /* ---------------- boot ---------------- */

  const params = new URLSearchParams(location.search);

  /* 창을 새로 열 때마다 예전 진행 기록을 지워 '학습완료' 표시가 남지 않게 합니다. */
  clearSavedProgress();
  load();
  updateHud();
  renderMap();
  showScreen('title');

  if (params.get('stage') && BY_ID[params.get('stage')]) {
    openStage(params.get('stage'));
  } else if (params.get('screen') === 'map') {
    showScreen('map');
  } else if (params.get('screen') === 'free') {
    openFree();
  } else if (params.get('screen') === 'challenge') {
    openChallenges();
  } else if (params.get('screen') === 'sentence') {
    openSentences();
  }

  /* 테스트·디버깅용 바깥 창구 — 코드를 에디터에 넣는 통로(setCode)는 일부러 빼두었습니다.
     state 는 복사본으로만 보여 줍니다. */
  window.PQ = {
    levels: LEVELS,
    challenges: CHALLENGES,
    sentences: SENTENCES,
    byId: BY_ID,
    openStage: openStage,
    openFree: openFree,
    openChallenges: openChallenges,
    openSentences: openSentences,
    renderChallenges: renderChallenges,
    renderSentences: renderSentences,
    runCurrent: runCurrent,
    runFree: runFree,
    showTypeToast: showTypeToast,
    checkLevel: checkLevel
  };
  Object.defineProperty(window.PQ, 'state', {
    enumerable: true,
    get: function () {
      return {
        cleared: Object.assign({}, state.cleared),
        coins: state.coins,
        sound: state.sound,
        current: state.current,
        code: Object.assign({}, state.code),
        freeCode: state.freeCode
      };
    }
  });
})();
