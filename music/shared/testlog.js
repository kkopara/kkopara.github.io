/* Test log (Dec 26, 2026): flag a problem inside the real game, the moment it happens.
   One file for every game. Load it first in <head>, before the game's own scripts:
     <script src="../shared/testlog.js" data-game="carwash"></script>
   Copies: tools/playtest/README.md, "Test log in the real games". Grew out of the Heretic tester overlay (overlay.js).

   HOLD, any time, in any game:
     controller   both sticks pressed in (L3 + R3) for 1.2 seconds, on any player's controller. Only that controller works the panel.
     keyboard     F9 for one second
     touch        three fingers down together, held still for three seconds
   A thin bar fills in the corner while you hold. No shoulder buttons: games throw, shield and dash with those.
   The game freezes, a small panel opens, and one press on "This felt wrong" (or another word) saves and goes back to play.

   A note keeps: game, build, where in the game, what was on screen (words and a small picture), time, who pressed.
   It is stored on the device first (IndexedDB "testlog"), then sent to the page's own database (collection "testlog")
   when the page runs as an artifact with a database. Nothing here touches a game's saves, scores or rules.

   A game may help, all optional:
     window.__testlogWhere = () => 'race · lap 2'    where he is, for the note
     window.__testlogResumed = () => {}              called just before the first frame after the panel, for a short count back in
     data-build="..." on the script tag              which build this is */
(function (W) {
  'use strict';
  if (!W || W.__testlog || W.__playtest) return; // the Dev and Qual overlay does this job on its own copies
  const D = W.document, perf = W.performance, TAG = D.currentScript;
  const TL = W.__testlog = { version: '2026-12-26' };
  const HOLD_MS = 1000, PAD_MS = 1200, TOUCH_MS = 3000, HINT_MS = 400, GRACE_MS = 300, LET_GO_MS = 1500;

  // ---- 1. Freeze. While the panel is open, frames, timers, the game clock and sound wait; then they carry on where they were.
  // (A timer's wait keeps running behind the panel; what waits is its turn to act. Date.now() is left alone, so saves get true dates.)
  const realRAF = W.requestAnimationFrame.bind(W), realCAF = W.cancelAnimationFrame.bind(W), realNow = perf.now.bind(perf);
  const realST = W.setTimeout.bind(W), realCT = W.clearTimeout.bind(W), realSI = W.setInterval.bind(W), realCI = W.clearInterval.bind(W);
  let paused = false, pausedAt = 0, offset = 0, nextId = 1e9, afterFrame = null;
  const heldFrames = new Map(), liveFrames = new Map(), heldTimers = new Map();
  try { perf.now = () => (paused ? pausedAt : realNow()) - offset; } catch (e) { /* read-only here: the clock keeps running */ }
  try { // the time stamped on key, touch and MIDI events runs on the same clock, or a drum hit would count as late after a note
    const E = W.Event.prototype, stamp = Object.getOwnPropertyDescriptor(E, 'timeStamp');
    Object.defineProperty(E, 'timeStamp', { ...stamp, get() { return stamp.get.call(this) - offset; } });
  } catch (e) {}
  function frame(id, cb) {
    if (paused) { heldFrames.set(id, cb); return; }
    liveFrames.set(id, realRAF(t => {
      liveFrames.delete(id);
      if (paused) { heldFrames.set(id, cb); return; }
      if (afterFrame && !afterFrame.left) afterFrame.left = new Set([id, ...liveFrames.keys()]); // everything due to draw in this frame
      try { cb(t - offset); } finally { drew(id); }
    }));
  }
  function drew(id) { const f = afterFrame; if (f && f.left && f.left.delete(id) && !f.left.size) f.run(); } // after the last one, still inside the frame, so a 3D picture can be read
  W.requestAnimationFrame = cb => { const id = nextId++; frame(id, cb); return id; };
  W.cancelAnimationFrame = id => { heldFrames.delete(id); const r = liveFrames.get(id); if (r != null) { realCAF(r); liveFrames.delete(id); drew(id); } else if (id < 1e9) realCAF(id); }; // small numbers were handed out before this file loaded
  const timer = start => function (cb, ms, ...args) {
    if (typeof cb !== 'function') return start(cb, ms, ...args);
    const id = start(() => { if (paused) heldTimers.set(id, () => cb(...args)); else cb(...args); }, ms);
    return id;
  };
  W.setTimeout = timer(realST); W.setInterval = timer(realSI);
  W.clearTimeout = id => { heldTimers.delete(id); realCT(id); }; W.clearInterval = id => { heldTimers.delete(id); realCI(id); };
  const contexts = [], media = []; let stopped = [];
  for (const k of ['AudioContext', 'webkitAudioContext']) {
    const C = W[k]; if (typeof C !== 'function' || C.__testlog) continue;
    try { const T = class extends C { constructor(...a) { super(...a); contexts.push(this); }
      resume() { if (!paused) return super.resume(); if (!stopped.includes(this)) stopped.push(this); return W.Promise.resolve(); } // asked for behind the panel (a tab coming back): it waits too
    }; T.__testlog = true; W[k] = T; } catch (e) {}
  }
  const playing = new Set(); // sounds started with play(), most of them never on the page
  try {
    const M = W.HTMLMediaElement.prototype, play = M.play;
    M.play = function () {
      if (paused) { if (!media.includes(this)) media.push(this); return W.Promise.resolve(); }
      if (playing.size > 40) for (const m of playing) if (m.paused) playing.delete(m);
      playing.add(this); return play.call(this);
    };
  } catch (e) {}
  const quietly = f => { try { const r = f(); if (r && r.catch) r.catch(() => {}); } catch (e) {} };
  function pause() {
    if (paused) return; pausedAt = realNow(); paused = true;
    stopped = contexts.filter(c => c.state === 'running'); stopped.forEach(c => quietly(() => c.suspend()));
    media.length = 0; for (const m of new Set([...playing, ...D.querySelectorAll('audio,video')])) if (!m.paused && !m.ended) { quietly(() => m.pause()); media.push(m); }
    playing.clear();
    quietly(() => W.speechSynthesis && W.speechSynthesis.speaking && W.speechSynthesis.pause());
  }
  function resume() {
    if (!paused) return; offset += realNow() - pausedAt; paused = false;
    if (typeof W.__testlogResumed === 'function') quietly(() => W.__testlogResumed());
    stopped.forEach(c => quietly(() => c.resume())); stopped = [];
    media.forEach(m => quietly(() => m.play())); media.length = 0;
    quietly(() => W.speechSynthesis && W.speechSynthesis.paused && W.speechSynthesis.resume());
    const f = [...heldFrames], t = [...heldTimers]; heldFrames.clear(); heldTimers.clear();
    for (const [id, run] of t) { heldTimers.set(id, run); realST(() => { if (heldTimers.get(id) !== run) return; if (paused) return; heldTimers.delete(id); run(); }, 0); } // a clear that comes first still wins
    for (const [id, cb] of f) frame(id, cb);
  }

  // ---- 2. The picture and the words on screen. Canvases are copied; page text, boxes and pictures are drawn over them in
  // page order. A close likeness, good enough to see where you were, not a pixel copy.
  const MAX_SHOT = 170000; // characters; a database document holds 256 KB
  const visible = el => el.checkVisibility ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true }) : !!(el.offsetWidth || el.offsetHeight);
  const solid = c => c && c !== 'transparent' && !/^rgba\(.*,\s*0\)$/.test(c);
  function look(withImages) {
    const vw = W.innerWidth || 1, vh = W.innerHeight || 1, k = Math.min(1, 800 / Math.max(vw, vh)), out = D.createElement('canvas');
    out.width = Math.max(1, Math.round(vw * k)); out.height = Math.max(1, Math.round(vh * k));
    const g = out.getContext('2d'), words = []; let len = 0, seen = 0;
    g.scale(k, k); g.fillStyle = '#111'; g.fillRect(0, 0, vw, vh); g.textBaseline = 'middle';
    const box = (el, cs, r) => {
      const grad = /gradient/.test(cs.backgroundImage) && (cs.backgroundImage.match(/rgba?\([^)]+\)/) || [])[0], bg = solid(cs.backgroundColor) ? cs.backgroundColor : grad;
      const bw = parseFloat(cs.borderTopWidth) || 0; if (!solid(bg) && !(bw && solid(cs.borderTopColor))) return;
      const rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, r.width / 2, r.height / 2);
      g.beginPath(); g.roundRect ? g.roundRect(r.left, r.top, r.width, r.height, rad) : g.rect(r.left, r.top, r.width, r.height);
      if (solid(bg)) { g.fillStyle = bg; g.fill(); } if (bw && solid(cs.borderTopColor)) { g.strokeStyle = cs.borderTopColor; g.lineWidth = bw; g.stroke(); }
    };
    const walk = el => {
      if (seen++ > 2500 || el === host || /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(el.tagName) || !visible(el)) return;
      const r = el.getBoundingClientRect(), on = r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < vh && r.left < vw, cs = W.getComputedStyle(el);
      if (on) {
        g.globalAlpha = Math.min(1, parseFloat(cs.opacity) || 1); box(el, cs, r);
        if (el.tagName === 'CANVAS' || (withImages && (el.tagName === 'IMG' || el.tagName === 'VIDEO'))) try { g.drawImage(el, r.left, r.top, r.width, r.height); } catch (e) {}
      }
      for (const n of el.childNodes) {
        if (n.nodeType === 1) walk(n);
        else if (n.nodeType === 3 && on && n.data.trim()) {
          const rg = D.createRange(); rg.selectNodeContents(n); const rs = [...rg.getClientRects()].filter(q => q.bottom > 0 && q.top < vh && q.width > 0), text = n.data.replace(/\s+/g, ' ').trim();
          if (!rs.length) continue;
          if (len < 600) { words.push(text); len += text.length + 3; }
          g.fillStyle = cs.color; g.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
          const per = Math.ceil(text.length / rs.length); rs.forEach((q, i) => g.fillText(text.slice(i * per, (i + 1) * per), q.left, q.top + q.height / 2, q.width + 2));
        }
      }
    };
    if (D.body) walk(D.body);
    let url = null;
    for (const q of [.62, .45, .3, .15]) { url = out.toDataURL('image/jpeg', q); if (url.length <= MAX_SHOT) break; url = null; }
    return { shot: url, screen: words.join(' · ').slice(0, 600) };
  }
  function grab() {
    try { return look(true); } catch (e) { try { return look(false); } catch (e2) { return { shot: null, screen: '' }; } } // a picture from elsewhere can't be read back: leave pictures out
  }
  function onNextFrame(done) { // right after the game draws; if it isn't drawing, take what is there
    let ran = false; const run = () => { if (ran) return; ran = true; afterFrame = null; done(grab()); };
    afterFrame = { run, left: null }; realST(run, 250);
  }

  // ---- 3. Which game, which build, where in it.
  const tagOf = () => (TAG && TAG.hasAttribute('data-game') ? TAG : D.querySelector('script[data-game][src*="testlog.js"]')); // the fallback copy asks the page's own line
  function game() {
    const t = tagOf(), id = t && t.getAttribute('data-game'); if (id) return id;
    return (W.location.pathname.replace(/\/(index\.html)?$/, '').split('/').pop() || D.title || 'game').toLowerCase();
  }
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function newsDate() { // no build number: the newest dated What's new entry names the build ("Month D, YYYY — Title"; any date if a game writes them another way)
    const html = D.documentElement.innerHTML; let best = '', at = 0, m;
    for (const after of ['(?=\\s*(?:—|&mdash;))', '']) {
      const re = new RegExp('\\b(' + MONTHS.join('|') + ') (\\d{1,2}), (20\\d\\d)' + after, 'g');
      while ((m = re.exec(html))) { const t = +new Date(+m[3], MONTHS.indexOf(m[1]), +m[2]); if (t > at) { at = t; best = m[0]; } }
      if (best) return best;
    }
    return '';
  }
  function build() {
    const t = tagOf(), b = W.__BUILD__, set = [b && b.build, W.HW_BUILD, typeof W.BUILD === 'string' && W.BUILD, t && t.getAttribute('data-build')].filter(Boolean);
    const news = set[0] ? '' : newsDate(); return String(set[0] || (news ? 'news of ' + news : 'not stamped'));
  }
  function where() {
    let s = ''; for (const f of [W.__testlogWhere, W.__playtestWhere]) if (!s && typeof f === 'function') try { s = String(f() || ''); } catch (e) {}
    return [s, W.location.hash.slice(1)].filter(Boolean).join(' · ').slice(0, 200);
  }
  function kidIsPlaying() { // the family site's front door knows who came in; the log is for the grown-ups
    try { const w = W.sessionStorage.getItem('fa-who'); return !!w && w !== 'dad' && w !== 'mom'; } catch (e) { return false; }
  }

  // ---- 4. Keep the note on this device, then send it.
  let store = null; const memory = new Map();
  const openStore = () => store || (store = new W.Promise(res => {
    try {
      const r = W.indexedDB.open('testlog', 1); r.onupgradeneeded = () => r.result.createObjectStore('outbox', { keyPath: 'id' });
      r.onsuccess = () => res(r.result); r.onerror = r.onblocked = () => res(null);
    } catch (e) { res(null); }
  }));
  const tx = (d, mode, f) => new W.Promise(res => { try { const t = d.transaction('outbox', mode), q = f(t.objectStore('outbox')); t.oncomplete = () => res({ ok: true, value: q && q.result }); t.onerror = t.onabort = () => res({ ok: false }); } catch (e) { res({ ok: false }); } });
  async function keep(n) { const d = await openStore(), r = d && await tx(d, 'readwrite', s => s.put(n)); if (!r || !r.ok) { memory.set(n.id, n); return false; } return true; }
  async function drop(id) { memory.delete(id); const d = await openStore(); if (d) await tx(d, 'readwrite', s => s.delete(id)); }
  async function waiting() { const d = await openStore(), r = d && await tx(d, 'readonly', s => s.getAll()); return [...((r && r.value) || []), ...memory.values()].sort((a, b) => a.at < b.at ? -1 : 1); }
  let sending = null;
  function flush() { return sending || (sending = send().catch(() => false).then(ok => { sending = null; return ok; })); }
  async function send() { // true when nothing is left on the device
    const left = await waiting(); if (!left.length) return true;
    const db = W.claude && W.claude.use ? await W.claude.use('db') : null; if (!db) return false;
    let all = true; // one note the database refuses must not hold up the others
    for (const n of left) try { await db.doc('testlog/' + n.id).set(n); await drop(n.id); } catch (e) { all = false; } // same id every time, so a retry never doubles a note
    return all;
  }

  // ---- 5. The panel. In a shadow root and the browser's top layer, so a game's styles, dialogs and full screen can't hide it.
  const KINDS = [['wrong', 'This felt wrong'], ['broke', 'Something broke'], ['controls', 'Controls'], ['looks', 'Looks off'], ['hard', 'Too hard'], ['easy', 'Too easy'], ['sound', 'Sound'], ['good', 'This felt great']];
  const CSS = `*{box-sizing:border-box}
.dim{position:fixed;inset:0;background:rgba(0,0,0,.5);pointer-events:auto}
.p{position:fixed;right:max(16px,3vw);top:50%;transform:translateY(-50%);width:min(440px,calc(100vw - 24px));max-height:calc(100vh - 16px);overflow:auto;background:#f6f4ee;color:#16181c;border-radius:10px;padding:18px;font:500 17px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;display:grid;gap:12px;pointer-events:auto;box-shadow:0 12px 50px rgba(0,0,0,.6)}
h2{font:800 22px/1.1 system-ui,-apple-system,"Segoe UI",sans-serif;margin:0}.at{color:#555b66;font-size:15px;overflow-wrap:anywhere}
img{display:block;width:100%;max-height:22vh;object-fit:contain;background:#16181c;border-radius:6px}
textarea{width:100%;min-height:52px;height:52px;resize:none;font:500 17px/1.35 system-ui,sans-serif;color:#16181c;background:#fff;border:2px solid #8a8f99;border-radius:6px;padding:8px 10px;-webkit-user-select:text;user-select:text;touch-action:manipulation}
textarea:focus{outline:none;border-color:#0b57d0}
.k{display:grid;grid-template-columns:1fr 1fr;gap:8px}
button{font:700 17px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;min-height:48px;padding:8px 10px;border-radius:6px;border:2px solid #8a8f99;background:#fff;color:#16181c;cursor:pointer;touch-action:manipulation}
.k button:first-child{grid-column:1/-1;min-height:60px;font-size:20px}.k button:last-child{grid-column:1/-1}
button.on{background:#0b57d0;border-color:#0b57d0;color:#fff}
.f{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between}.f button{min-height:44px;font-size:16px;background:none}.h{font-size:15px;color:#555b66}
.t{position:fixed;right:16px;top:16px;background:#16181c;color:#fff;border:2px solid #fff;border-radius:8px;padding:8px 14px;font:700 16px/1.3 system-ui,sans-serif;pointer-events:none;max-width:min(300px,90vw)}
@media(min-width:1700px) and (min-height:900px){.p{width:600px;font-size:22px;padding:26px}h2{font-size:30px}.at,.h{font-size:20px}textarea{font-size:22px;height:70px}button{font-size:22px;min-height:62px}.k button:first-child{font-size:26px;min-height:78px}.f button{font-size:20px}.t{font-size:22px}}
@media(max-height:560px){.p{width:min(720px,calc(100vw - 16px));grid-template-columns:1fr 1.6fr;gap:8px;padding:10px;top:8px;transform:none}.p img{max-height:30vh}.p .l,.p .r{align-content:start}.k button,.k button:first-child{min-height:44px;font-size:16px;padding:4px 8px}.k button:first-child,.k button:last-child{grid-column:auto}textarea{height:44px;min-height:44px}}
.l,.r{display:grid;gap:10px}
.b{position:fixed;right:16px;bottom:16px;width:90px;height:6px;background:rgba(0,0,0,.6);outline:1px solid rgba(255,255,255,.7)}.b i{display:block;height:100%;background:#fff;animation:b var(--ms) linear forwards}@keyframes b{from{width:var(--at)}to{width:100%}}`;
  let host = null, root = null, S = null, busy = false, lastFocus = null, draft = '', toastTimer = 0;
  function mount() {
    if (!host) { host = D.createElement('div'); host.id = 'test-log'; host.setAttribute('popover', 'manual'); host.style.cssText = 'all:initial;position:fixed;inset:0;width:100vw;height:100vh;margin:0;padding:0;border:0;background:transparent;overflow:visible;pointer-events:none;z-index:2147483647'; root = host.attachShadow({ mode: 'open' }); }
    let home = D.body; try { home = [...D.querySelectorAll('dialog:modal')].pop() || home; } catch (e) {} // outside an open dialog nothing can be typed
    if (host.parentNode !== home) home.appendChild(host);
    try { if (host.showPopover) { if (host.matches(':popover-open')) host.hidePopover(); host.showPopover(); } } catch (e) {}
  }
  function el(tag, props, ...kids) { const e = D.createElement(tag); Object.assign(e, props || {}); e.append(...kids.filter(Boolean)); return e; }
  function clear() { root.replaceChildren(el('style', { textContent: CSS })); }
  function draw() {
    mount(); clear(); const n = S.note, pad = S.how === 'controller', keys = S.how === 'keyboard';
    S.box = el('textarea', { value: draft, placeholder: 'Add words if you want', maxLength: 2000 }); S.box.setAttribute('aria-label', 'Add words if you want');
    S.buttons = KINDS.map(([id, label], i) => { const b = el('button', { type: 'button', textContent: label }); b.dataset.act = 'save'; b.dataset.i = i; return b; });
    const close = el('button', { type: 'button', textContent: 'Close, no note' }); close.dataset.act = 'close';
    S.info = el('span', { className: 'h', textContent: pad ? 'A saves. B closes.' : keys ? 'Enter saves. Up and down pick. Esc closes.' : 'One tap saves.' });
    S.foot = el('div', { className: 'f' }, S.info, close);
    const p = el('div', { className: 'p' }, el('div', { className: 'l' }, el('h2', { textContent: 'Test note' }), el('div', { className: 'at', textContent: [D.title || n.game, n.where].filter(Boolean).join(' · ') }), n.shot && el('img', { src: n.shot, alt: 'The moment you stopped on' })),
      el('div', { className: 'r' }, S.box, el('div', { className: 'k' }, ...S.buttons), S.foot));
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Test note');
    root.append(el('div', { className: 'dim' }), p); pick(0); if (S.how !== 'touch') S.box.focus({ preventScroll: true });
    waiting().then(list => { if (!S || !list.length || S.copy) return; S.copy = el('button', { type: 'button', textContent: list.length === 1 ? 'Copy 1 unsent note' : `Copy ${list.length} unsent notes` }); S.copy.dataset.act = 'copy'; S.foot.append(S.copy); S.buttons.push(S.copy); });
  }
  function pick(i) { S.sel = (i + S.buttons.length) % S.buttons.length; S.buttons.forEach((b, j) => b.classList.toggle('on', j === S.sel)); S.buttons[S.sel].scrollIntoView({ block: 'nearest' }); }
  function step(dx, dy) { // the grid on screen: first and last are full rows, the six between are pairs (all pairs on a short screen)
    const r = S.buttons.map(b => b.getBoundingClientRect()), c = r[S.sel], cx = c.left + c.width / 2, cy = c.top + c.height / 2; let best = -1, cost = 1e9;
    r.forEach((q, i) => { const x = q.left + q.width / 2 - cx, y = q.top + q.height / 2 - cy, along = dx ? x * dx : y * dy, off = Math.abs(dx ? y : x); if (i !== S.sel && along > 4 && !(dx && off > 4) && along + off * .1 < cost) { cost = along + off * .1; best = i; } });
    if (best >= 0) pick(best); else if (dy) pick(dy > 0 ? 0 : S.buttons.length - 1);
  }
  function toast(text, ms) {
    if (S) return; mount(); clear(); const t = el('div', { className: 't', textContent: text }); t.setAttribute('role', 'status'); root.append(t);
    realCT(toastTimer); toastTimer = realST(() => { if (!S) unmount(); }, ms || 1600);
  }
  let hinting = false;
  function hint(held, need) { // a bar with no words: it tells the one who is holding that it's working, and gives a kid nothing to read
    const on = held >= HINT_MS && held < need && !S && !paused && !busy && !kidIsPlaying() && !!D.body; if (on === hinting) return; hinting = on;
    if (!on) { if (!S && root && root.querySelector('.b')) unmount(); return; }
    mount(); clear(); const b = el('div', { className: 'b' }, el('i')); b.style.setProperty('--ms', need - held + 'ms'); b.style.setProperty('--at', Math.round(held / need * 100) + '%'); root.append(b);
  }
  function unmount() { if (!host) return; try { host.hidePopover && host.hidePopover(); } catch (e) {} host.remove(); }

  function open(how, who, pad) {
    if (S || busy || !D.body || W.__playtest || kidIsPlaying()) return false; busy = true;
    onNextFrame(got => {
      busy = false; if (S) return; const at = new Date(), id = at.toISOString().replace(/\D/g, '').slice(0, 17) + '-' + Math.random().toString(36).slice(2, 6);
      const note = { id, game: game(), build: '', where: where(), screen: got.screen, kind: '', kindText: '', words: '', at: at.toISOString(), playSeconds: Math.round((realNow() - offset) / 1000), by: who || how || '', view: W.innerWidth + 'x' + W.innerHeight, page: W.location.pathname.slice(-120), shot: got.shot, log: TL.version };
      note.build = build(); pause(); realCT(toastTimer);
      S = { note, how: how || 'keyboard', pad: pad == null ? -1 : pad, openedAt: realNow() }; lastFocus = D.activeElement;
      try { D.pointerLockElement && D.exitPointerLock(); } catch (e) {}
      try { draw(); } catch (e) { S = null; unmount(); resume(); } // never leave a game frozen behind a panel that failed
    });
    return true;
  }
  async function save(i) {
    if (!S || realNow() - S.openedAt < GRACE_MS) return; if (i == null) i = S.sel; if (!KINDS[i]) return copy(); const n = S.note, k = KINDS[i];
    n.kind = k[0]; n.kindText = k[1]; n.words = S.box.value.trim(); draft = ''; close();
    const kept = await keep(n); toast('Saved to the test log');
    const sent = await W.Promise.race([flush(), new W.Promise(res => realST(() => res(false), 6000))]);
    if (!sent && (await waiting()).some(x => x.id === n.id)) toast(kept ? 'Saved on this device. It sends itself later' : 'Not sent yet. Keep this page open', 2600);
  }
  function close(keepDraft) {
    if (!S) return; if (keepDraft) draft = S.box.value; leaving = { pad: S.pad, at: realNow() }; S = null; unmount();
    try { lastFocus && lastFocus !== D.body && lastFocus.focus && lastFocus.focus({ preventScroll: true }); } catch (e) {} lastFocus = null;
  }
  async function copy() {
    const list = await waiting(), text = JSON.stringify(list.map(n => Object.assign({}, n, { shot: null })), null, 1); let ok = false;
    try { await W.navigator.clipboard.writeText(text); ok = true; } catch (e) {}
    if (S) S.info.textContent = ok ? 'Copied, without pictures. Paste it in the chat.' : "This browser won't copy here.";
  }
  function act(b) { const a = b.dataset.act; if (a === 'save') save(+b.dataset.i); else if (a === 'close') close(true); else if (a === 'copy') copy(); }

  // ---- 6. Input. While the panel is open the game sees no presses. Releases of things pressed before it opened still reach
  // the game, so nothing sticks; releases of things pressed in the panel don't.
  const mine = new Set(); let f9At = -1;
  const eat = e => e.stopImmediatePropagation();
  W.addEventListener('keydown', e => {
    if (!S) { if (e.code === 'F9' && !e.repeat && f9At < 0) f9At = realNow(); if (paused || (e.repeat && mine.has(e.code))) { if (!e.repeat) mine.add(e.code); eat(e); e.preventDefault(); } return; } // Esc held on after it closed the panel is still ours
    eat(e); if (!e.repeat) mine.add(e.code); else if (!mine.has(e.code)) { e.preventDefault(); return; } // still held from the game: it types nothing here, and its release goes to the game
    if (e.isComposing) return;
    if (e.code === 'Escape' || (e.code === 'F9' && !e.repeat)) { e.preventDefault(); if (!e.repeat) close(true); }
    else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !e.shiftKey) { e.preventDefault(); if (!e.repeat) save(); }
    else if (e.code === 'ArrowDown' || e.code === 'ArrowUp') { e.preventDefault(); step(0, e.code === 'ArrowDown' ? 1 : -1); }
    else if (e.code === 'Tab' || e.code === 'F9') e.preventDefault();
  }, true);
  W.addEventListener('keypress', e => { if (S) eat(e); }, true);
  W.addEventListener('keyup', e => { if (e.code === 'F9') f9At = -1; if (mine.delete(e.code)) eat(e); }, true);
  W.addEventListener('blur', () => { f9At = -1; mine.clear(); });
  let downHere = false;
  const target = e => { for (const x of e.composedPath ? e.composedPath() : []) if (x && x.dataset && x.dataset.act) return x; return null; };
  for (const t of ['pointerdown', 'mousedown', 'touchstart', 'pointermove', 'mousemove', 'touchmove', 'wheel', 'contextmenu', 'dblclick']) W.addEventListener(t, e => {
    if (t === 'touchstart' || t === 'touchmove') fingers(e);
    if (!S && !paused) return; eat(e); if (t === 'pointerdown' || t === 'touchstart' || t === 'mousedown') downHere = true;
    if (t === 'contextmenu') e.preventDefault();
  }, { capture: true, passive: true });
  for (const t of ['pointerup', 'mouseup', 'touchend']) W.addEventListener(t, e => { if (t === 'touchend') fingers(e); if (downHere && (S || paused)) eat(e); }, { capture: true, passive: true });
  W.addEventListener('touchcancel', () => { touch = null; }, { capture: true, passive: true });
  W.addEventListener('click', e => { if (!S && !paused) { downHere = false; return; } eat(e); const b = S && target(e); if (b && downHere) act(b); downHere = false; }, true); // the tap that opened the panel can't press anything in it
  let touch = null;
  function fingers(e) { // exactly three, down within 0.4 s of each other, none moving
    const t = e.touches; if (S || !t || t.length === 0 || t.length > 3) { touch = null; return; }
    if (e.type === 'touchstart') { if (t.length === 1) touch = { first: realNow(), at: 0, p: {} }; if (!touch) return; for (const q of e.changedTouches) touch.p[q.identifier] = [q.clientX, q.clientY]; if (t.length === 3) { if (realNow() - touch.first <= 400) touch.at = realNow(); else touch = null; } }
    else if (e.type === 'touchmove') { if (touch) for (const q of t) { const p = touch.p[q.identifier]; if (!p || Math.hypot(q.clientX - p[0], q.clientY - p[1]) > 24) { touch = null; break; } } }
    else touch = null;
  }

  const COMBO = [10, 11]; let comboAt = {}, prev = {}, leaving = null; // leaving: the panel is gone, the press that closed it isn't up yet
  const nintendo = id => /nintendo|switch|joy-?con|057e|^pro controller/i.test(id || ''); // A is the right-hand button there, the bottom one everywhere else
  function padStep(pads, t) { // what this look at the controllers asks for (no side effects outside its own memory, so it can be tested)
    const out = []; let down = false, longest = 0; const gone = S && S.pad >= 0 && !pads.some(p => p && p.connected && p.index === S.pad); // its battery died: any other may answer
    for (const p of pads) {
      if (!p || !p.connected || !p.buttons) continue; const b = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5)), was = prev[p.index] || [], edge = i => b(i) && !was[i];
      const held = COMBO.every(b);
      if (leaving && leaving.pad === p.index && p.buttons.some((x, i) => b(i))) down = true;
      if (!S && !paused) {
        if (!held) comboAt[p.index] = -1; else if (!(comboAt[p.index] >= 0)) comboAt[p.index] = was.length && comboAt[p.index] === -1 ? t : -2; // held since before it was plugged in, or since the last note: let go first
        else if (t - comboAt[p.index] >= PAD_MS) { comboAt[p.index] = -2; out.push(['open', p.index, p.id]); }
        if (comboAt[p.index] >= 0) longest = Math.max(longest, t - comboAt[p.index]);
      } else if (S && (S.pad === p.index || gone)) { // the one who opened it answers it; the others can press what they like. Fresh presses only
        const A = nintendo(p.id) ? 1 : 0, B = 1 - A;
        if (edge(A)) out.push(['save']); else if (edge(B) || edge(8)) out.push(['close']); else if (edge(12)) out.push(['up']); else if (edge(13)) out.push(['down']); else if (edge(14)) out.push(['left']); else if (edge(15)) out.push(['right']);
      }
      if (S || paused) comboAt[p.index] = held ? -2 : -1; // a hold that began behind the panel doesn't count
      prev[p.index] = Array.from(p.buttons, (x, i) => b(i));
    }
    padStep.holding = longest;
    // back to the game once that controller and the keys pressed in the panel are up, so the closing press never reaches it; never wait long, a button can be stuck
    if (leaving && ((!down && !mine.size) || t - leaving.at >= LET_GO_MS)) { leaving = null; if (!S) out.push(['go']); }
    return out;
  }
  function poll() {
    let pads = []; try { pads = W.navigator.getGamepads ? Array.from(W.navigator.getGamepads()) : []; } catch (e) {}
    const t = realNow();
    for (const [a, i, id] of padStep(pads, t)) {
      if (a === 'open') open('controller', `controller ${i + 1}${nintendo(id) ? ' (Switch)' : ''}`, i);
      else if (a === 'go') resume();
      else if (a === 'save') save(); else if (a === 'close') close(true);
      else step(a === 'left' ? -1 : a === 'right' ? 1 : 0, a === 'up' ? -1 : a === 'down' ? 1 : 0);
    }
    const key = f9At >= 0 ? t - f9At : 0, tap = touch && touch.at ? t - touch.at : 0;
    if (!S && key >= HOLD_MS) { f9At = -2; mine.add('F9'); open('keyboard'); }
    if (!S && tap >= TOUCH_MS) { touch = null; open('touch'); }
    if (padStep.holding) hint(padStep.holding, PAD_MS); else if (key) hint(key, HOLD_MS); else hint(tap, TOUCH_MS);
    realRAF(poll);
  }
  poll.quiet = true; // the quality gate counts the game's frames, not this one
  realRAF(poll);
  realST(flush, 4000); // notes left from last time, once the game has settled

  TL.open = () => open('keyboard'); TL.isOpen = () => !!S; TL.isPaused = () => paused; TL.flush = flush; TL.waiting = waiting;
  TL._t = { padStep, build, where, game, grab, KINDS, reset: () => { comboAt = {}; prev = {}; leaving = null; } };
})(typeof window !== 'undefined' ? window : null);
