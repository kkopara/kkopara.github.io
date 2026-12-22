(() => {
'use strict';
const $ = s => document.querySelector(s), D = self.SW, KM = 1.609344, TZ = 'America/Chicago';
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BUCKET = 'https://unidata-nexrad-level3.s3.amazonaws.com/';
const clock = (t, o) => new Date(t).toLocaleTimeString('en-US', Object.assign({ timeZone: TZ, hour: 'numeric', minute: '2-digit' }, o));

/* ---------- saved on this device only ---------- */
let S = { v: 1, home: null, sound: false };
try { const s = JSON.parse(localStorage.getItem('stormwatch') || '{}'); if (s && typeof s === 'object') { if (s.home && isFinite(s.home.lat) && isFinite(s.home.lon)) S.home = { lat: +s.home.lat, lon: +s.home.lon }; S.sound = s.sound === true; } } catch (e) {}
const save = () => { try { localStorage.setItem('stormwatch', JSON.stringify(S)); } catch (e) {} };
const home = () => S.home || D.home;

/* ---------- state ---------- */
const V = { prod: 'N0B', wide: false, site: 'HGX', replay: false };
let frames = [], fi = 0, gen = 0, radarErr = '';
let alerts = null, alertsAt = 0, areaAlerts = [], areaAt = 0, hours = null, hoursAt = 0;
const cache = new Map();   // key -> parsed scan

/* ---------- radar: list, download, decode ---------- */
let worker = null, wid = 0, inPage = null; const waiting = new Map();
try {
  worker = new Worker('worker.js');
  worker.onmessage = e => { const w = waiting.get(e.data.id); if (!w) return; waiting.delete(e.data.id); e.data.err ? w[1](new Error(e.data.err)) : w[0](e.data.f); };
  worker.onerror = () => { worker = null; waiting.forEach(w => w[1](new Error('radar reader stopped'))); waiting.clear(); };
} catch (e) { worker = null; }
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('missing ' + src)); document.head.append(s); });
const readHere = async url => { inPage = inPage || script('bz2.js').then(() => script('worker.js')); await inPage; return self.SW_READ(url); };
const decode = url => !worker ? readHere(url) : new Promise((ok, no) => { const id = ++wid; waiting.set(id, [ok, no]); worker.postMessage({ id, url }); setTimeout(() => { if (waiting.delete(id)) no(new Error('radar timed out')); }, 45000); });
const p2 = n => String(n).padStart(2, '0');
const keyTime = k => { const m = k.match(/_(\d{4})_(\d\d)_(\d\d)_(\d\d)_(\d\d)_(\d\d)$/); return m ? Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5], m[6]) : 0; };
async function getJSON(url) { const c = new AbortController(), t = setTimeout(() => c.abort(), 20000); try { const r = await fetch(url, { signal: c.signal, cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } finally { clearTimeout(t); } }
async function listHour(site, prod, t) {
  const d = new Date(t), pre = `${site}_${prod}_${d.getUTCFullYear()}_${p2(d.getUTCMonth() + 1)}_${p2(d.getUTCDate())}_${p2(d.getUTCHours())}`;
  const c = new AbortController(), k = setTimeout(() => c.abort(), 20000);
  try { const r = await fetch(`${BUCKET}?list-type=2&prefix=${pre}`, { signal: c.signal, cache: 'no-store' }); if (!r.ok) throw new Error('list ' + r.status); return [...(await r.text()).matchAll(/<Key>([^<]+)<\/Key>/g)].map(m => m[1]); }
  finally { clearTimeout(k); }
}
async function loadRadar() {
  const g = ++gen, { prod, replay } = V, site = replay ? D.replay.site : V.site;
  try {
    const end = replay ? +new Date(D.replay.to) : Date.now(), start = replay ? +new Date(D.replay.from) : end - 50 * 6e4;
    let keys = [];
    for (let t = Math.floor(start / 36e5) * 36e5; t <= end; t += 36e5) keys = keys.concat(await listHour(site, prod, t));
    keys = keys.filter(k => keyTime(k) >= start && (!replay || keyTime(k) <= end)).sort((a, b) => keyTime(a) - keyTime(b));
    if (!keys.length) throw new Error('no scans in the last 50 minutes');
    // newest first, about one every 5 minutes (3 for the replay)
    const pick = [], gap = (replay ? 3 : 4.5) * 6e4;
    for (let i = keys.length - 1; i >= 0; i--) if (!pick.length || keyTime(pick[pick.length - 1]) - keyTime(keys[i]) >= gap) pick.push(keys[i]);
    let got = pick.filter(k => cache.has(k));
    const show = () => { if (g !== gen) return; const atEnd = !paused && fi >= frames.length - 1, cur = frames[fi]; frames = pick.filter(k => cache.has(k)).reverse().map(k => cache.get(k)); fi = atEnd ? frames.length - 1 : Math.max(0, frames.includes(cur) ? frames.indexOf(cur) : paused ? 0 : frames.length - 1); if (replay && !aimed) aim(); if (prod === 'N0B') measure(frames); drawAll(); };
    if (got.length) show();
    let bad = 0;
    for (const k of pick) {
      if (g !== gen) return;
      if (cache.has(k)) continue;
      try { const f = await decode(BUCKET + k); cache.set(k, f); show(); } catch (e) { if (++bad > 2) throw e; }
    }
    if (g !== gen) return;
    if (!frames.length) throw new Error('scans would not open');
    radarErr = '';
    if (prod !== 'N0B' && !replay) await rainForDistance(site, start, end, g);
    if (g !== gen) return;
    const keep = new Set(pick); for (const k of [...cache.keys()]) if (cache.size > 36 && !keep.has(k)) cache.delete(k);
  } catch (e) { if (g !== gen) return; radarErr = 'The radar did not load. Trying again in a minute.'; console.warn('radar:', e.message); }
  drawAll();
}
// on the Spin map the distance sign still needs rain scans: the newest and one from about 15 minutes before
async function rainForDistance(site, start, end, g) {
  let keys = []; for (let t = Math.floor(start / 36e5) * 36e5; t <= end; t += 36e5) keys = keys.concat(await listHour(site, 'N0B', t));
  keys = keys.filter(k => keyTime(k) >= start).sort((a, b) => keyTime(a) - keyTime(b)); if (!keys.length) return;
  const a = keys[keys.length - 1], b = keys.filter(k => keyTime(a) - keyTime(k) >= 12 * 6e4).pop(), out = [];
  for (const k of [b, a]) if (k) { if (!cache.has(k)) cache.set(k, await decode(BUCKET + k)); out.push(cache.get(k)); }
  if (g === gen) measure(out);
}
// the replay opens stopped on the scan where the spin is easiest to see
let aimed = false, paused = false;
function aim() { const w = +new Date(D.replay.look.at), i = frames.findIndex(f => Math.abs(f.time - w) < 9e4); if (i >= 0) { fi = i; aimed = paused = true; drawNav(); } }
function resetRadar() { aimed = false; paused = false; frames = []; fi = 0; radarErr = ''; drawAll(); loadRadar(); }

/* ---------- geometry: everything is km east/north of the radar ---------- */
const R = 6371, rad = Math.PI / 180;
function toXY(c, lat, lon) {
  const a = c.lat * rad, b = lat * rad, dl = (lon - c.lon) * rad;
  const d = Math.acos(Math.min(1, Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(dl))), az = Math.atan2(Math.sin(dl) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(dl));
  return [R * d * Math.sin(az), R * d * Math.cos(az)];
}
const at = (f, x, y) => { const r = Math.hypot(x, y) * 4 | 0; if (r >= f.gates) return 0; let a = Math.atan2(x, y) / rad * 10; if (a < 0) a += 3600; const row = f.az[a | 0]; return row < 0 ? 0 : f.data[row * f.gates + r]; };
const dbz = (f, v) => v < 2 ? -99 : f.min + (v - 2) * f.inc;

/* ---------- where is the storm, and is it coming here ---------- */
let near = null;  // {mi, dir, deg, eta, mph, from, reach}
const N = 200, CELL = 2;
function grid(f, h) { // 2 km cells around home; the 5th strongest of 9 samples ignores speckle
  const g = new Float32Array(N * N), s = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    s.length = 0; const x = h[0] + (i - N / 2) * CELL, y = h[1] + (j - N / 2) * CELL;
    if (Math.hypot(x, y) > 330) continue;
    for (let q = 0; q < 9; q++) s.push(dbz(f, at(f, x + (q % 3 - 1) * .65, y + ((q / 3 | 0) - 1) * .65)));
    s.sort((a, b) => b - a); g[j * N + i] = Math.max(0, s[4]);
  }
  return g;
}
const DIRS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
const dirOf = deg => DIRS[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
let mKey = '';
function measure(frs) {
  if (V.replay || !frs.length) return;
  const f = frs[frs.length - 1], H = home(), h = toXY(f, H.lat, H.lon), k = [f.time, frs.length, h, V.site].join();
  if (k === mKey) return; mKey = k;
  if (Date.now() - f.time > 20 * 6e4 || Math.hypot(h[0], h[1]) > 230) { near = null; return; }
  const G = grid(f, h); let best = 1e9, bi = -1;
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
    const c = j * N + i; if (G[c] < 45) continue;
    if ((G[c - 1] >= 40) + (G[c + 1] >= 40) + (G[c - N] >= 40) + (G[c + N] >= 40) < 2) continue;
    const d = Math.hypot(i - N / 2, j - N / 2); if (d < best) { best = d; bi = c; }
  }
  near = { time: f.time, mi: null, eta: null, reach: Math.round(Math.min(N / 2 * CELL, 230) / KM) };
  if (bi < 0) return;
  const dx = bi % N - N / 2, dy = (bi / N | 0) - N / 2; near.deg = Math.atan2(dx, dy) / rad; near.mi = best * CELL / KM; near.dir = dirOf(near.deg);
  // motion: slide the scan from about 15 minutes ago until it best covers the newest one
  const old = frs.find(o => f.time - o.time <= 21 * 6e4 && f.time - o.time >= 9 * 6e4); if (!old) return;
  const O = grid(old, h), pts = []; for (let c = 0; c < N * N; c++) if (O[c] >= 30) pts.push(c);
  if (pts.length < 60) return;
  const mins = (f.time - old.time) / 6e4, M = Math.ceil(mins * 1.9 / CELL); let top = 0, vx = 0, vy = 0, still = 0;
  for (let sy = -M; sy <= M; sy++) for (let sx = -M; sx <= M; sx++) {
    let hit = 0; for (const c of pts) { const x = c % N + sx, y = (c / N | 0) + sy; if (x >= 0 && y >= 0 && x < N && y < N && G[y * N + x] >= 30) hit++; }
    if (!sx && !sy) still = hit; if (hit > top) { top = hit; vx = sx; vy = sy; }
  }
  if (top / pts.length < .45) return;           // storms changed too much to trust a guess
  near.leaving = dx * vx + dy * vy > 0; vx = vx * CELL / mins; vy = vy * CELL / mins; const sp = Math.hypot(vx, vy); near.mph = sp * 60 / KM; near.from = dirOf(Math.atan2(-vx, -vy) / rad);
  if (near.mph < 5) return;
  for (let t = 0; t <= 90; t += 2) {
    const w = 4 + t * .06; let n = 0;
    for (let q = 0; q < 9; q++) { const x = Math.round((-vx * t + (q % 3 - 1) * w) / CELL + N / 2), y = Math.round((-vy * t + ((q / 3 | 0) - 1) * w) / CELL + N / 2); if (x >= 0 && y >= 0 && x < N && y < N && G[y * N + x] >= 40) n++; }
    if (n >= 2) { near.eta = t; break; }
  }
}

/* ---------- colors ---------- */
const RAIN = [[20, 74, 160, 150], [25, 46, 139, 87], [30, 40, 170, 70], [35, 24, 120, 50], [40, 250, 225, 60], [45, 240, 170, 30], [50, 230, 60, 40], [55, 180, 20, 40], [60, 230, 60, 200], [65, 170, 110, 235], [70, 255, 255, 255]];
function rainRGB(v) { let c = null; for (const s of RAIN) if (v >= s[0]) c = s; return c; }
function lut(f) {
  if (f.lut) return f.lut; const L = new Uint32Array(256), spin = f.code === 154 || f.code === 99;
  for (let i = 2; i < 256; i++) { const v = f.min + (i - 2) * f.inc; let c;
    if (spin) { const a = Math.min(1, Math.abs(v) / 32), k = 60 + 195 * Math.pow(a, .8); c = Math.abs(v) < 1 ? [0, 90, 94, 96] : v < 0 ? [0, k * .1, k, k * .42] : [0, k, k * .16, k * .2]; }
    else c = rainRGB(v);
    if (c) L[i] = (225 << 24 | c[3] << 16 | c[2] << 8 | c[1]) >>> 0; }
  return f.lut = L;
}

/* ---------- drawing ---------- */
const cv = $('#map'), cx = cv.getContext('2d'), base = document.createElement('canvas'), top = document.createElement('canvas'), ras = document.createElement('canvas');
let W = 0, H = 0, dpr = 1, vkey = '', T = null, img = null, view = null;
function size() { const b = $('#mapbox').getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = Math.max(50, Math.round(b.width * dpr)); H = Math.max(50, Math.round(b.height * dpr)); [cv, base, top].forEach(c => { c.width = W; c.height = H; }); vkey = ''; drawAll(); }
const siteLL = () => frames.length ? frames[0] : { HGX: { lat: 29.472, lon: -95.079 } }[V.replay ? D.replay.site : V.site];
function setView() {
  const s = siteLL(); if (!s) return false;
  const C = V.replay ? D.replay.center : V.site === 'HGX' || Math.hypot(...toXY(s, home().lat, home().lon)) < 120 ? home() : s;
  const c = toXY(s, C.lat, C.lon), half = V.replay ? (V.wide ? 90 : 32) : (V.wide ? 230 : 95), k = Math.min(W, H) / 2 / half;
  const key = [W, H, c, k, s.lat, s.lon, home().lat, home().lon].join(); if (key === vkey) return true; vkey = key; view = { s, c, k };
  const X = x => (x - c[0]) * k + W / 2, Y = y => H / 2 - (y - c[1]) * k; view.X = X; view.Y = Y;
  const b = base.getContext('2d'), t = top.getContext('2d'); b.fillStyle = '#17242b'; b.fillRect(0, 0, W, H); t.clearRect(0, 0, W, H);
  b.fillStyle = '#2a3337'; t.strokeStyle = 'rgba(214,226,228,.34)'; t.lineWidth = 1.1 * dpr;
  for (const co of self.SW_COUNTIES) for (const ring of co[2]) {
    let a = 0, o = 0, first = true, ok = false; const p = [];
    for (let i = 0; i < ring.length; i += 2) { a += ring[i]; o += ring[i + 1]; const q = toXY(s, o / 200, a / 200), x = X(q[0]), y = Y(q[1]); if (x > -60 && x < W + 60 && y > -60 && y < H + 60) ok = true; p.push(x, y); }
    if (!ok && !(Math.min(...p.filter((_, i) => !(i % 2))) < 0 && Math.max(...p.filter((_, i) => !(i % 2))) > W)) continue;
    for (const g of [b, t]) { g.beginPath(); for (let i = 0; i < p.length; i += 2) i ? g.lineTo(p[i], p[i + 1]) : g.moveTo(p[i], p[i + 1]); g.closePath(); }
    b.fill(); t.stroke();
  }
  // towns, skipping any that would overlap one already placed
  const fs = Math.max(13 * dpr, Math.min(W, H) / 40), used = []; t.font = `600 ${fs}px Overpass,Arial,sans-serif`; t.textBaseline = 'middle'; t.lineJoin = 'round';
  const hx = toXY(s, home().lat, home().lon), px = X(hx[0]), py = Y(hx[1]); used.push([px - fs * 1.7, py - fs * 1.3, px + fs * 1.7, py + fs * 2], [0, H - fs * 4.2, Math.min(W * .62, fs * 17), H], [W - fs * 13, H - fs * 3.4, W, H]);
  { const rx = X(0), ry = Y(0); used.push([rx - fs * 1.7, ry - fs, rx + fs * 1.7, ry + fs * 1.8]); }
  for (const [n, la, lo, tier] of D.towns) {
    if (tier === 2 && half > 120) continue; const q = toXY(s, la, lo), x = X(q[0]), y = Y(q[1]), w = t.measureText(n).width, bx = [x - 6, y - fs * .7, x + w + 14 * dpr, y + fs * .7];
    if (x < 8 || y < fs * 4.4 || bx[2] > W - 6 || y > H - fs || used.some(u => bx[0] < u[2] && bx[2] > u[0] && bx[1] < u[3] && bx[3] > u[1])) continue; used.push(bx);
    t.fillStyle = '#fff'; t.beginPath(); t.arc(x, y, 2.6 * dpr, 0, 7); t.fill(); t.strokeStyle = 'rgba(12,18,20,.9)'; t.lineWidth = 4 * dpr; t.strokeText(n, x + 8 * dpr, y + 1); t.fillText(n, x + 8 * dpr, y + 1);
  }
  // home: a mileage ring and a marker
  const showHome = px > 0 && px < W && py > 0 && py < H;
  if (showHome) {
    t.setLineDash([6 * dpr, 7 * dpr]); t.lineWidth = 1.6 * dpr; for (const mi of V.replay ? [] : V.wide ? [50, 100] : [25, 50]) { const r = mi * KM * k; t.strokeStyle = 'rgba(255,205,0,.6)'; t.beginPath(); t.arc(px, py, r, 0, 7); t.stroke(); t.fillStyle = '#ffcd00'; t.strokeStyle = 'rgba(12,18,20,.9)'; const l = mi + ' mi'; t.save(); t.setLineDash([]); t.lineWidth = 4 * dpr; t.strokeText(l, px + r * .707 + 5, py + r * .707 + 5); t.fillText(l, px + r * .707 + 5, py + r * .707 + 5); t.restore(); }
    t.setLineDash([]); const z = fs * .75; t.fillStyle = '#ffcd00'; t.strokeStyle = '#12181b'; t.lineWidth = 3 * dpr; t.beginPath(); t.moveTo(px, py - z * 1.25); t.lineTo(px + z * 1.2, py - z * .1); t.lineTo(px + z * .8, py - z * .1); t.lineTo(px + z * .8, py + z); t.lineTo(px - z * .8, py + z); t.lineTo(px - z * .8, py - z * .1); t.lineTo(px - z * 1.2, py - z * .1); t.closePath(); t.stroke(); t.fill();
    t.textAlign = 'center'; t.lineWidth = 4 * dpr; t.strokeText('Us', px, py + z * 1.9); t.fillText('Us', px, py + z * 1.9); t.textAlign = 'left';
  }
  // the radar itself: "toward" and "away" on the Spin map are measured from here
  { const x = X(0), y = Y(0), z = fs * .55; if (x > 0 && x < W && y > 0 && y < H) { t.strokeStyle = '#12181b'; t.fillStyle = '#fff'; t.lineWidth = 3 * dpr; t.beginPath(); t.arc(x, y, z, .25, .25 + Math.PI); t.closePath(); t.stroke(); t.fill(); t.beginPath(); t.arc(x + z * .5, y - z * .8, z * .24, 0, 7); t.stroke(); t.fill(); t.textAlign = 'center'; t.lineWidth = 4 * dpr; t.strokeText('Radar', x, y + z * 2.1); t.fillText('Radar', x, y + z * 2.1); t.textAlign = 'left'; } }
  // lookup table: raster pixel -> (azimuth, gate)
  const q = Math.min(1, 760 / Math.max(W, H)); ras.width = Math.round(W * q); ras.height = Math.round(H * q);
  T = new Int32Array(ras.width * ras.height); let i = 0;
  for (let y = 0; y < ras.height; y++) for (let x = 0; x < ras.width; x++, i++) { const ex = ((x + .5) / q - W / 2) / k + c[0], ny = (H / 2 - (y + .5) / q) / k + c[1]; let a = Math.atan2(ex, ny) / rad * 10; if (a < 0) a += 3600; T[i] = Math.min(3599, a | 0) * 4096 + Math.min(4095, Math.hypot(ex, ny) * 4 | 0); }
  img = ras.getContext('2d').createImageData(ras.width, ras.height); drawn = null; return true;
}
let drawn = null;
function raster(f) { if (drawn === f) return; const px = new Uint32Array(img.data.buffer), L = lut(f); for (let i = 0; i < T.length; i++) { const v = T[i], g = v & 4095, r = f.az[v >> 12]; px[i] = g < f.gates && r >= 0 ? L[f.data[r * f.gates + g]] : 0; } ras.getContext('2d').putImageData(img, 0, 0); drawn = f; }
const WCOL = { 'Tornado Warning': '#ff2d3d', 'Severe Thunderstorm Warning': '#ffcd00', 'Flash Flood Warning': '#35e06a' };
function drawMap() {
  if (!W || !setView()) { cx.fillStyle = '#17242b'; cx.fillRect(0, 0, W, H); return; }
  cx.drawImage(base, 0, 0); const f = frames[fi]; if (f) { raster(f); cx.imageSmoothingEnabled = true; cx.drawImage(ras, 0, 0, W, H); }
  cx.drawImage(top, 0, 0);
  if (V.replay && f && Math.abs(f.time - new Date(D.replay.look.at)) < 9e4) { const q = toXY(view.s, D.replay.look.lat, D.replay.look.lon); for (const [w, c] of [[9, '#12181b'], [5, '#ffcd00']]) { cx.beginPath(); cx.arc(view.X(q[0]), view.Y(q[1]), 7 * view.k, 0, 7); cx.lineWidth = w * dpr; cx.strokeStyle = c; cx.stroke(); } }
  if (!V.replay) for (const a of liveArea()) { const c = WCOL[a.event]; if (!c || !a.geo) continue; for (const poly of a.geo) { cx.beginPath(); poly[0].forEach((p, i) => { const q = toXY(view.s, p[1], p[0]), x = view.X(q[0]), y = view.Y(q[1]); i ? cx.lineTo(x, y) : cx.moveTo(x, y); }); cx.closePath(); cx.lineWidth = 7 * dpr; cx.strokeStyle = '#12181b'; cx.stroke(); cx.lineWidth = 3.6 * dpr; cx.strokeStyle = c; cx.stroke(); } }
}
function drawTop() {
  const f = frames[fi], last = frames[frames.length - 1], site = D.sites.find(s => s.id === V.site), age = $('#age');
  $('#maperr').textContent = !frames.length && radarErr ? radarErr : '';
  if (V.replay) { age.className = 'old'; age.textContent = 'OLD STORM from 2023'; }
  else if (!last) { age.className = ''; age.textContent = radarErr ? 'No radar right now' : 'Loading the ' + site.name + ' radar'; }
  else { const m = Math.max(0, Math.round((Date.now() - last.time) / 6e4)), old = m > 15; age.className = old ? 'old' : ''; age.textContent = old ? `Radar is ${m} minutes old` : `${site.name} radar, ${m < 1 ? 'just now' : m + ' min ago'}`; }
  $('#frame').innerHTML = !f ? '' : esc(clock(f.time)) + `<small>${V.replay ? 'January 24, 2023' : fi === frames.length - 1 ? 'Newest scan' : Math.round((last.time - f.time) / 6e4) + ' min earlier'}</small>`;
}
let lk = '';
function drawLegend() { if (lk === V.prod) return; lk = V.prod;
  $('#legend').innerHTML = V.prod === 'N0B' ? `<i style="background:linear-gradient(90deg,${RAIN.map((c, i) => `rgb(${c.slice(1)}) ${i / RAIN.length * 100}% ${(i + 1) / RAIN.length * 100}%`)})"></i><span><b>Light rain</b><b>Heavy</b><b>Hail likely</b></span>` : '<i style="background:linear-gradient(90deg,#1aff6b,#0a4a22 46%,#5a5e60 48% 52%,#4a0c10 54%,#ff2933)"></i><span><b>Wind toward radar</b><b>Away</b></span><small>Specks close to the radar are often bugs and dust.</small>'; }

/* ---------- side signs ---------- */
function set(el, html, cls) { if (el._h !== html) { el.innerHTML = html; el._h = html; } if (cls != null && el.className !== cls) el.className = cls; }
const rank = a => { const i = D.alerts.findIndex(x => x[0] === a.event); return i < 0 ? 99 : i; };
// a fresh answer from /alerts/active is trusted as is, so a wrong TV clock can't hide a warning
const freshA = () => alertsAt > Date.now() - 5 * 6e4;
const liveArea = () => { const L = areaAt > Date.now() - 5 * 6e4 ? areaAlerts.slice() : [], ids = new Set(L.map(a => a.id)); return L.concat(liveAlerts().filter(a => !ids.has(a.id))); };
const liveAlerts = () => (alerts || []).filter(a => freshA() || a.ends > Date.now()).sort((a, b) => rank(a) - rank(b));
function drawStatus() {
  const el = $('#status'), fresh = freshA(), L = liveAlerts(), now = V.replay ? 'Today, right now: ' : '';
  const a = L[0];
  if (a) { const d = D.alerts[rank(a)] || [a.event, 'yellow', 'From the National Weather Service', a.head || '']; const more = L.slice(1).map(x => x.event).filter((x, i, r) => r.indexOf(x) === i && x !== a.event);
    set(el, `<h2>${now}${esc(a.event)}</h2><p><b>${esc(d[2])}.</b> ${esc(d[3])}</p><small>${isFinite(a.ends) ? 'Until ' + esc(clock(a.ends)) : 'Active now'}${more.length ? '. Also: ' + esc(more.join(', ')) : ''}${fresh ? '' : '. Not refreshed lately, check your phone'}</small>`, 'sign ' + d[1]); }
  else if (!fresh) set(el, alerts === null && !alertTried ? '<h2>Checking for warnings</h2>' : '<h2>Can\'t check warnings</h2><p>The warning feed isn\'t answering. Use your phone alerts until this turns green.</p>', 'sign grey');
  else set(el, `<h2>${now}${now ? 'no' : 'No'} warnings for ${S.home ? 'our spot' : 'west Houston'}</h2><p>${areaAt < Date.now() - 5 * 6e4 ? '' : areaAlerts.some(x => WCOL[x.event]) ? 'Some are active elsewhere in Texas or Louisiana.' : 'No storm warnings anywhere in Texas or Louisiana.'}</p><small>Checked ${esc(clock(alertsAt))}${S.home ? '' : '. Somewhere else? Set our spot in Setup'}</small>`, 'sign');
}
function drawDist() {
  const el = $('#dist');
  if (V.replay) return set(el, `<h2>${esc(D.replay.name)}</h2><p>${esc(V.prod === 'N0G' ? D.replay.note : D.replay.rainNote)}</p>`, 'sign yellow');
  const last = frames[frames.length - 1];
  if (!near || Date.now() - near.time > 20 * 6e4) return set(el, `<h2>Nearest strong storm</h2><p>${!frames.length && !radarErr ? 'Measuring from the radar.' : 'Can\'t measure from this radar right now.'}</p>`, 'sign grey');
  if (near.mi == null) return set(el, `<h2>Nearest strong storm</h2><p>None within ${near.reach} miles of our spot.</p>`, 'sign');
  const here = near.mi < 3, eta = near.eta, m = eta == null ? null : Math.max(5, Math.round(eta / 5) * 5);
  const say = here ? 'Heavy rain is on top of us.' : m != null && near.leaving ? `That one is moving away. More heavy rain is coming from the ${near.from}${m <= 5 ? ', any minute' : ` in about ${m} minutes`}.` : m != null ? (m <= 5 ? 'Heavy rain could be here in minutes.' : `Heavy rain could reach us in about ${m} minutes.`) : near.mph >= 5 ? 'Nothing heavy looks set to reach us in the next 90 minutes.' : 'Too soon to say where it is going.';
  const mv = near.mph >= 5 && !(m != null && near.leaving && !here) ? ` Moving ${Math.round(near.mph / 5) * 5} mph from the ${near.from}.` : '';
  set(el, `<div class="row"><div><b>Nearest strong storm</b><div class="big">${here ? 'Here' : Math.round(near.mi) + ' <small>miles ' + near.dir + '</small>'}</div></div>${here ? '' : `<svg id="arrow" viewBox="-50 -50 100 100" aria-hidden="true"><path transform="rotate(${near.deg.toFixed(0)})" d="M0-46 34-8H13V44H-13V-8H-34Z" fill="currentColor"/><title>Which way to look</title></svg>`}</div><p>${say}${mv}</p>`, 'sign' + (here || (m != null && m <= 45) ? ' yellow' : ''));
}
function drawHours() {
  const b = $('#bars'), h = $('#hours h2'); if (!hours) { h.textContent = hoursTried ? 'The forecast did not load' : 'The next 16 hours'; set(b, ''); return; }
  const L = hours.filter(x => x.t > Date.now() - 36e5).slice(0, 16), st = x => x.storm; if (!L.length) { h.textContent = 'The forecast is out of date'; set(b, ''); return; }
  const i = L.findIndex(st); let t;
  if (i < 0) t = L.some(x => x.p >= 50) ? 'Rain ahead' : 'No storms in the forecast';
  else if (i === 0) { let e = 0; while (e < L.length && st(L[e])) e++; t = e < L.length ? `Storms possible until about ${clock(L[e].t, { minute: undefined })}` : 'Storms possible all through the next hours'; }
  else t = `Next storms around ${clock(L[i].t, { minute: undefined })}`;
  if (i < 0 && liveAlerts().length) t = 'Chance of rain, hour by hour';
  if (Date.now() - hoursAt > 90 * 6e4) t += `, as of ${clock(hoursAt)}`;
  h.textContent = t;
  set(b, L.map((x, k) => `<div class="hr${st(x) ? ' st' : ''}" title="${esc(clock(x.t))}: ${x.p}% rain"><em>${st(x) ? 'ϟ' : ''}</em><i style="height:${Math.max(1, x.p * .62)}%"></i><span>${k % 3 ? '' : esc(clock(x.t, { minute: undefined }).replace(' ', '').toLowerCase())}</span></div>`).join(''));
}

/* ---------- spotter cards ---------- */
const ink = '#16181a', ART = {
  cake: '<path d="M6 40h22v38H6Z" fill="#1c5fa8"/><path d="M6 40h22v11H6Z" fill="#b9c4c6"/><ellipse cx="40" cy="69" rx="7" ry="9.500" fill="#e9c9a0" stroke="#16181a" stroke-width="2"/><path d="M56 58h38v20H56Z" fill="#c8202b"/><path d="M56 58q5 9 9.500 0 5 9 9.500 0 5 9 9.500 0 5 9 9.500 0v-7H56Z" fill="#ffcd00"/><path d="M75 51V38" stroke="#16181a" stroke-width="3"/><path d="M75 36q-5-5 0-11 5 6 0 11Z" fill="#c8202b"/><path d="M2 80h48M53 80h45" stroke="#16181a" stroke-width="4"/><text x="25" y="95" font-size="11.500" font-weight="800" text-anchor="middle">Watch</text><text x="75" y="95" font-size="11.500" font-weight="800" text-anchor="middle">Warning</text>',
  hook: '<path d="M88 12C62 4 34 14 34 38c0 18 8 24 6 36-1 9-14 12-20 4 0 14 24 20 32 4 6-13-2-22 6-32 8-9 28-8 32-22Z" fill="#28aa46"/><path d="M80 20C62 16 46 24 46 40c0 14 6 20 3 34 6-10 0-20 8-30 7-8 21-8 23-24Z" fill="#e63c28"/>',
  spin: '<circle cx="36" cy="50" r="24" fill="#12b256"/><circle cx="66" cy="50" r="24" fill="#d3242f"/><path d="M22 24A38 38 0 0 1 80 24M80 24l-3-14M80 24l-15 1M80 77A38 38 0 0 1 22 77M22 77l3 14M22 77l15-1" fill="none" stroke="#16181a" stroke-width="5"/>',
  bolt: '<path d="M14 34a16 16 0 0 1 18-16 20 20 0 0 1 36 2 15 15 0 0 1 8 29H26a14 14 0 0 1-12-15Z" fill="#5a676d"/><path d="M52 44 34 70h13l-7 24 25-32H51l10-18Z" fill="#ffcd00" stroke="#16181a" stroke-width="2.5"/>',
  shelf: '<path d="M4 14h92v22H4Z" fill="#5a676d"/><path d="M4 36h60c20 0 30 10 32 22-14-9-26-8-40-7-22 1-40 0-52-5Z" fill="#8b999e"/><path d="M14 50v28M26 52v26M38 53v25M50 52v26" stroke="#1c5fa8" stroke-width="4"/><path d="M2 84h96" stroke="#16181a" stroke-width="5"/>',
  hail: '<circle cx="24" cy="66" r="12" fill="#cfe3ee" stroke="#16181a" stroke-width="3"/><circle cx="64" cy="57" r="21" fill="#cfe3ee" stroke="#16181a" stroke-width="3"/><path d="M8 88h84" stroke="#16181a" stroke-width="5"/><text x="24" y="38" font-size="14" font-weight="800" text-anchor="middle">1 in</text><text x="64" y="26" font-size="14" font-weight="800" text-anchor="middle">1.75 in</text>',
  front: '<path d="M4 84C40 84 52 60 56 34L4 34Z" fill="#1c5fa8"/><path d="M66 78C64 56 70 40 80 22M80 22l-13 6M80 22l4 14" fill="none" stroke="#c8202b" stroke-width="6"/><path d="M2 86h96" stroke="#16181a" stroke-width="5"/>',
  beam: '<path d="M2 86Q50 78 98 90" fill="none" stroke="#16181a" stroke-width="5"/><path d="M12 80 96 26v22Z" fill="#ffcd00"/><path d="M12 84V72" stroke="#16181a" stroke-width="6"/><path d="M70 82q6-7 14 1" stroke="#16181a" stroke-width="3" fill="none"/>'
};
let ci = 0, open = false, cardT = 0;
function drawCard() { const c = D.cards[ci]; $('#card').className = open ? 'open' : ''; $('#card').innerHTML = `<h2>${esc(c.t)}</h2><svg viewBox="0 0 100 100" aria-hidden="true">${ART[c.art]}</svg><div class="q">${esc(c.q)}</div>${open ? `<div class="a">${esc(c.a)}</div>` : '<div class="hint">Say your answer, then press the card.</div>'}`; }
$('#card').onclick = () => { if (open) { ci = (ci + 1) % D.cards.length; open = false; } else open = true; cardT = Date.now(); drawCard(); };
function cardTick() { const t = Date.now() - cardT; if (t > (open ? 22000 : 25000)) { if (open) ci = (ci + 1) % D.cards.length; open = !open; cardT = Date.now(); drawCard(); } }

/* ---------- warnings and forecast ---------- */
let alertTried = false, hoursTried = false, seen = new Set(), dismissed = new Set(), hk = 0;
const shape = f => { const p = f.properties, g = f.geometry, P = p.parameters || {}, vt = String((P.VTEC || [])[0] || '').split('.');
  // updates get a new id; the VTEC number stays the same for one warning, and a raised threat level counts as new
  return { id: vt.length > 5 ? vt.slice(2, 6).concat((P.tornadoDamageThreat || []) + '', (P.tornadoDetection || []) + '').join('.') : p.id || f.id, event: String(p.event || ''), head: p.headline, ends: +new Date(p.ends || p.expires), geo: g ? (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : null) : null }; };
const real = f => f && f.properties && (!f.properties.status || f.properties.status === 'Actual') && f.properties.messageType !== 'Cancel';
function sound() { const now = liveAlerts().filter(a => (D.alerts[rank(a)] || [])[1] === 'red'); if (now.some(a => !seen.has(a.id))) { alarm(); wake(); } now.forEach(a => seen.add(a.id)); }
async function loadAlerts() {
  const h = home(), k = ++hk;
  try {
    const here = await getJSON(`https://api.weather.gov/alerts/active?point=${h.lat.toFixed(2)},${h.lon.toFixed(2)}`); if (k !== hk) return;
    if (!Array.isArray(here.features)) throw new Error('odd answer');
    alerts = here.features.filter(real).map(shape); alertsAt = Date.now(); alertTried = true; sound(); drawAll();
    try { const tx = await getJSON('https://api.weather.gov/alerts/active?area=TX,LA'); if (k === hk) { areaAlerts = tx.features.filter(real).map(shape); areaAt = Date.now(); } } catch (e) { console.warn('area warnings:', e.message); }
  } catch (e) { console.warn('warnings:', e.message); }
  if (k !== hk) return; alertTried = true;
  drawAll();
}
async function loadHours() {
  const h = home();
  try { const j = await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${h.lat.toFixed(2)}&longitude=${h.lon.toFixed(2)}&hourly=precipitation_probability,weather_code,cape&forecast_days=3&timeformat=unixtime&timezone=GMT`);
    hours = j.hourly.time.map((t, i) => ({ t: t * 1000, p: j.hourly.precipitation_probability[i] || 0, storm: j.hourly.weather_code[i] >= 95 || ((j.hourly.cape || [])[i] >= 800 && j.hourly.precipitation_probability[i] >= 40) })); hoursAt = Date.now(); } catch (e) { console.warn('forecast:', e.message); if (hoursAt < Date.now() - 6 * 36e5) hours = null; }
  hoursTried = true; drawHours();
}

/* ---------- take over the screen for a tornado warning ---------- */
let drill = false, back = null, takeKey = '';
function drawTake() {
  const a = liveAlerts().find(x => x.event === 'Tornado Warning' && !dismissed.has(x.id)), el = $('#take'), key = a ? a.id : drill ? 'drill' : '';
  if (a) drill = false;
  if (key === takeKey) return;
  const was = takeKey; takeKey = key;
  if (!key) { el.className = ''; $('#app').inert = false; if (back) back.focus(); return; }
  if (a && V.replay) { ACT.replay(); drawNav(); }
  el.className = 'on' + (a ? '' : ' drill');
  $('#taket').textContent = a ? 'Tornado Warning' : 'Not real'; $('#takeh').textContent = a ? 'Go to the safe spot' : 'Practice drill';
  $('#takep').textContent = (a ? '' : 'Everyone to the safe spot. ') + 'A small room in the middle of the house, lowest floor, no windows. Shoes on. Cover your head.';
  $('#takea').textContent = a ? (isFinite(a.ends) ? `In effect until ${clock(a.ends)}. ` : '') + 'Bring a phone.' : 'How fast can everyone get there?';
  const b = $('#takeb'), armed = performance.now() + (a ? 2500 : 0); b.textContent = a ? 'Show the radar' : 'End the drill';
  b.onclick = () => { if (performance.now() < armed) return; if (a) dismissed.add(a.id); else drill = false; drawTake(); }; // a press meant for something else can't close a real warning
  if (!was) { closeDlg(); back = document.activeElement; }
  $('#app').inert = true; b.focus();
}

/* ---------- alarm ---------- */
let ac = null;
function audio() { try { ac = ac || new (self.AudioContext || self.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} }
function alarm() { if (!S.sound || !ac) return; for (let i = 0; i < 6; i++) { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .5; o.type = 'triangle'; o.frequency.value = i % 2 ? 660 : 880; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.35, t + .03); g.gain.linearRampToValueAtTime(0, t + .42); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .45); } }
let lock = null; async function wake() { try { if (navigator.wakeLock && (!lock || lock.released) && !document.hidden) lock = await navigator.wakeLock.request('screen'); } catch (e) {} }

/* ---------- controls ---------- */
const press = (a, on) => { const b = $(`[data-a=${a}]`); b.setAttribute('aria-pressed', on); };
function drawNav() { press('rain', V.prod === 'N0B'); press('spin', V.prod === 'N0G'); press('near', !V.wide); press('wide', V.wide); press('replay', V.replay); $('[data-a=replay]').textContent = V.replay ? 'Back to live' : 'Tornado replay'; press('sound', S.sound); $('[data-a=sound]').textContent = S.sound ? (ac && ac.state === 'running' ? 'Alarm on' : 'Alarm on: press any button') : 'Alarm off'; const sb = $('[data-a=site]'); sb.disabled = V.replay; sb.textContent = D.sites.find(x => x.id === V.site).name + ' radar'; $('[data-a=pause]').textContent = paused ? 'Play' : 'Pause'; $('#app').classList.toggle('replay', V.replay); }
let from = null;
function openDlg(id) { closeDlg(); from = document.activeElement; $('#' + id).classList.add('on'); $('#app').inert = true; $('#' + id + ' button').focus(); }
function closeDlg() { const d = $('.dlg.on'); if (!d) return; d.classList.remove('on'); $('#app').inert = false; if (d.id === 'count') fbReset(); if (from) from.focus(); }
function step(n) { paused = true; if (frames.length) fi = (fi + n + frames.length) % frames.length; drawMap(); drawTop(); }
const ACT = {
  rain() { V.prod = 'N0B'; resetRadar(); }, spin() { V.prod = 'N0G'; resetRadar(); },
  near() { V.wide = false; drawAll(); }, wide() { V.wide = true; drawAll(); },
  site() { openDlg('sites'); }, pause() { paused = !paused; if (!paused && V.replay) aimed = true; }, back() { step(-1); }, next() { step(1); },
  replay() { V.replay = !V.replay; V.wide = false; V.prod = V.replay ? 'N0G' : 'N0B'; mKey = ''; resetRadar(); },
  count() { openDlg('count'); }, more() { drawSetup(); openDlg('more'); },
  drill() { drill = true; drawTake(); }, sound() { S.sound = !S.sound; save(); if (S.sound) { audio(); alarm(); } drawNav(); setTimeout(drawNav, 300); }
};
document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { ACT[b.dataset.a](); drawNav(); });
document.querySelectorAll('[data-close]').forEach(b => b.onclick = closeDlg);
$('#sitel').innerHTML = D.sites.map(s => `<button data-s="${s.id}">${esc(s.name)}</button>`).join('');
$('#sitel').onclick = e => { const id = e.target.dataset.s; if (!id) return; closeDlg(); if (id !== V.site) { V.site = id; near = null; mKey = ''; resetRadar(); } drawNav(); };
addEventListener('pointerdown', () => { wake(); if (S.sound) { audio(); setTimeout(drawNav, 300); } });
addEventListener('keydown', e => {
  wake(); if (S.sound) { audio(); setTimeout(drawNav, 300); }
  if (e.key === 'Escape') { if (drill) { drill = false; drawTake(); } else closeDlg(); return; }
  if (!/^Arrow/.test(e.key)) return;
  // TV remote: arrows move between buttons
  const root = $('#take').classList.contains('on') ? $('#take') : $('.dlg.on') || $('#app'), all = [...root.querySelectorAll('button')].filter(b => b.offsetParent && !b.disabled), c = document.activeElement;
  e.preventDefault(); if (!all.includes(c)) { all[0] && all[0].focus(); return; }
  const r = c.getBoundingClientRect(), dx = (e.key === 'ArrowRight') - (e.key === 'ArrowLeft'), dy = (e.key === 'ArrowDown') - (e.key === 'ArrowUp'); let best = null, bd = 1e9;
  for (const b of all) { if (b === c) continue; const q = b.getBoundingClientRect(), x = q.left + q.width / 2 - r.left - r.width / 2, y = q.top + q.height / 2 - r.top - r.height / 2, al = x * dx + y * dy; if (al <= 4) continue; const d = al + 2.2 * Math.abs(x * dy - y * dx); if (d < bd) { bd = d; best = b; } }
  if (best) best.focus();
});
/* lightning counter */
let fb = 0; function fbReset() { fb = 0; $('#fbn').textContent = '0.0 s'; $('#fbm').textContent = 'Ready for a flash.'; $('#fbgo').textContent = 'I saw a flash'; }
$('#fbgo').onclick = () => {
  if (!fb) { fb = performance.now(); $('#fbm').textContent = 'Listen for the thunder.'; $('#fbgo').textContent = 'I heard thunder'; return; }
  const s = (performance.now() - fb) / 1000, mi = s / 5; fb = 0; $('#fbn').textContent = (mi < 10 ? mi.toFixed(1) : Math.round(mi)) + ' miles'; $('#fbgo').textContent = 'I saw a flash';
  $('#fbm').textContent = `${s.toFixed(1)} seconds ÷ 5 = ${mi.toFixed(1)} miles. ` + (s > 60 ? 'That long usually means it was a different flash. Try again.' : 'Do it again: a smaller number means it is coming closer. If you can hear thunder, stay inside.');
};
/* setup */
function drawSetup() { $('#spot').textContent = S.home ? 'Using the spot saved on this device.' : 'Watching west Houston. Save your own spot for closer warnings. It stays on this device.'; const n = D.news; $('#news').innerHTML = `<p><b>${esc(n.date)}: ${esc(n.title)}</b></p><ul style="padding-left:1.2em">${n.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p><b>Why:</b> ${esc(n.why)}</p>`; }
function moved() { save(); mKey = ''; near = null; alerts = null; alertsAt = 0; alertTried = false; hours = null; hoursTried = false; if (V.prod === 'N0B') measure(frames); else loadRadar(); drawAll(); drawSetup(); loadAlerts(); loadHours(); }
$('#loc').onclick = () => { if (!navigator.geolocation) { $('#spot').textContent = 'This device can\'t share its spot.'; return; } $('#spot').textContent = 'Finding your spot.'; navigator.geolocation.getCurrentPosition(p => { S.home = { lat: +p.coords.latitude.toFixed(2), lon: +p.coords.longitude.toFixed(2) }; moved(); }, () => { $('#spot').textContent = 'The browser said no to sharing your spot. Still watching ' + (S.home ? 'the saved spot.' : 'west Houston.'); }, { timeout: 15000 }); };
$('#unloc').onclick = () => { S.home = null; moved(); };
$('#full').onclick = () => { const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (p) p.catch(() => {}); };

/* ---------- run ---------- */
function drawAll() { drawMap(); drawTop(); drawLegend(); drawStatus(); drawDist(); drawTake(); }
let hold = 0;
setInterval(() => { if (document.hidden) return; cardTick(); if (frames.length > 1 && !paused) { if (fi >= frames.length - 1) { if (++hold > 5) { fi = 0; hold = 0; } } else fi++; drawMap(); drawTop(); } }, 450);
setInterval(() => { drawHours(); drawStatus(); drawDist(); drawTake(); }, 5000);
setInterval(() => { if (!document.hidden && !V.replay) loadRadar(); }, 90000);
setInterval(loadAlerts, 60000); setInterval(loadHours, 30 * 6e4);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { wake(); loadAlerts(); if (!V.replay) loadRadar(); if (Date.now() - hoursAt > 30 * 6e4) loadHours(); } });
new ResizeObserver(size).observe($('#mapbox')); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { vkey = ''; drawAll(); });
drawCard(); cardT = Date.now(); drawNav(); size(); loadRadar(); loadAlerts(); loadHours(); wake();
setInterval(() => { if ($('#take').className === 'on') alarm(); }, 8000);
self.__sw = { V, get frames() { return frames; }, get near() { return near; }, get mode() { return $('#take').classList.contains('on') ? 'take' : ($('.dlg.on') || {}).id || 'live'; }, draw: drawAll };
})();
