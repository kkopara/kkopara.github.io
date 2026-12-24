{
const $ = id => document.getElementById(id);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T = window.TARGETS, S = window.SKY;
const LS = 'starpatrol.v1';

// ---------- state ----------
let store = {v:1, log:{}, name:'', scope:Object.assign({}, window.SCOPE_DEFAULT), checks:{}, red:false};
try { const s = JSON.parse(localStorage.getItem(LS)||'null'); if (s && typeof s === 'object') { store = Object.assign(store, s); if (!store.log || typeof store.log !== 'object') store.log = {}; if (!store.checks || typeof store.checks !== 'object') store.checks = {}; store.scope = Object.assign({}, window.SCOPE_DEFAULT, store.scope); store.v = 1; } } catch(e){}
const saveLocal = () => { try { localStorage.setItem(LS, JSON.stringify(store)); } catch(e){} };
let db = null, justWon = null;

// ---------- where the sky is drawn for: this phone's location, the backyard, or a picked place ----------
// Saved on this device only. mode auto = follow the phone. home = the backyard, if it was set on this device.
const LSP = 'starpatrol.place', FIX_MAX = 6*3600e3, NEAR_KM = 2;
let place = {mode:'auto', town:'', fix:null, home:null};
const okSpot = l => l && Number.isFinite(l.lat) && Number.isFinite(l.lon) && Math.abs(l.lat) <= 90 && Math.abs(l.lon) <= 180;
try {
  const s = JSON.parse(localStorage.getItem(LSP)||'null');
  if (s && typeof s === 'object') { if (['auto','home','town'].includes(s.mode)) place.mode = s.mode; if (typeof s.town === 'string') place.town = s.town; if (okSpot(s.fix) && s.fix.at > 0) place.fix = s.fix; if (okSpot(s.home)) place.home = s.home; }
  else { const old = JSON.parse(localStorage.getItem('starpatrol.loc')||'null'); if (okSpot(old)) place.home = {lat:old.lat, lon:old.lon}; } // the spot saved in Setup before Dec 23
} catch(e){}
const savePlace = () => { try { localStorage.setItem(LSP, JSON.stringify(place)); } catch(e){} };
const km = (a,b) => { const r = Math.PI/180, h = Math.sin((b.lat-a.lat)*r/2)**2 + Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lon-a.lon)*r/2)**2; return 12742*Math.asin(Math.sqrt(Math.min(1,h))); };
const bearing = (a,b) => { const r = Math.PI/180, y = Math.sin((b.lon-a.lon)*r)*Math.cos(b.lat*r), x = Math.cos(a.lat*r)*Math.sin(b.lat*r) - Math.sin(a.lat*r)*Math.cos(b.lat*r)*Math.cos((b.lon-a.lon)*r); return (Math.atan2(y,x)/r + 360) % 360; };
const way = (a,b) => S.compass(Math.round(bearing(a,b)/45)*45);
const miles = k => Math.round(k*0.621371);
const homeSpot = () => Object.assign({}, S.home, place.home || {});
const PICKS = window.TOWNS.concat(window.PLACES.map(p => ({name:p.name, lat:p.lat, lon:p.lon, tz:'America/Chicago'})));
let spot = null;      // {kind:'home'|'here'|'town', name, lat, lon, tz}
let finding = '';     // '', 'asking', 'off', 'lost'
// A page inside claude.ai is not allowed to ask for a location, so don't try there
const canLocate = () => { const fp = document.featurePolicy; return !!navigator.geolocation && !window.claude && !(fp && fp.allowsFeature && !fp.allowsFeature('geolocation')); };
function nearName(l){
  const t = window.TOWNS.slice().sort((a,b) => km(l,a) - km(l,b))[0], mi = miles(km(l,t)), nm = t.name.replace('Downtown','downtown');
  return mi <= 2 ? nm : mi <= 150 ? `${mi} miles ${way(t,l)} of ${nm}` : `${Math.abs(l.lat).toFixed(1)}°${l.lat<0?'S':'N'}, ${Math.abs(l.lon).toFixed(1)}°${l.lon<0?'W':'E'}`;
}
function pickSpot(){
  const home = Object.assign({kind:'home', name:'your backyard'}, homeSpot());
  if (place.mode === 'home') return home;
  if (place.mode === 'town') { const t = PICKS.find(x => x.name === place.town); return t ? Object.assign({kind:'town'}, t) : home; }
  const f = place.fix;
  if (!f || Date.now() - f.at > FIX_MAX || km(f, home) <= NEAR_KM) return home;
  return {kind:'here', name:nearName(f), lat:f.lat, lon:f.lon, tz:Intl.DateTimeFormat().resolvedOptions().timeZone};
}
const atHome = () => spot.kind === 'home';
spot = pickSpot(); S.setLoc(spot);

// "Tonight" = the evening date at that spot (after midnight still counts as last night until 6 AM)
const evening = () => S.katyDate(new Date(Date.now() - 6*3600e3));
let eve = evening();
function defaultTime(){
  const n = new Date();
  const set = S.sunset(S.katyTime(eve.y,eve.m,eve.d,12,0));
  const late = S.katyTime(eve.y,eve.m,eve.d,23,59).getTime() + 5*3600e3;
  return (set && n > new Date(set.getTime()-20*60e3) && n.getTime() < late) ? n : S.katyTime(eve.y,eve.m,eve.d,20,0);
}
let selTime = defaultTime();
let viewAz = 180; // which way you face; 180 = south
let zoom = 1, viewAlt = 0; // zoom 1 = the whole sky; viewAlt only counts when zoomed in
const ZMAX = 45, ZOOMED = 1.15;
const RAD = Math.PI/180;
let hits = [], named = [], picked = null, jumpAt = -1, follow = false; // follow = keep the last thing tapped in the middle when the time changes
// what is drawn where, for tapping; picked = {kind, id}; jumpAt = the fly-to button in use
const DIRS = ['north','northeast','east','southeast','south','southwest','west','northwest'];
// ---------- clouds (straight from Open-Meteo where allowed, else the db copy) ----------
let weather = null; // {updated, spot, hours:[[localISO, cloud, low, mid, high, rainPct], ...]}
const spotKey = () => S.loc.lat.toFixed(2)+','+S.loc.lon.toFixed(2);
function cachedWeather(){ try { const w = JSON.parse(localStorage.getItem(LS+'.wx')||'null'); if (w && Array.isArray(w.hours) && w.spot === spotKey()) return w; } catch(e){} return null; }
weather = cachedWeather();
const wxFresh = () => weather && (Date.now() - Date.parse(weather.updated) < 14*3600e3);
const pad2 = n => String(n).padStart(2,'0');
function wxHours(y,m,d){ // 6 PM to midnight on that evening
  if (!weather) return [];
  const key = `${y}-${pad2(m)}-${pad2(d)}T`;
  return weather.hours.filter(h => h[0].startsWith(key) && +h[0].slice(11,13) >= 18).map(h => ({h:+h[0].slice(11,13), c:+h[1], low:+h[2], mid:+h[3], high:+h[4], rain:+h[5]||0}));
}
function clouds(y,m,d){
  const hs = wxHours(y,m,d); if (hs.length < 3) return null;
  const avg = hs.reduce((s,x) => s + x.c, 0) / hs.length;
  const best = hs.slice().sort((a,b) => a.c - b.c || a.h - b.h)[0];
  const rain = Math.max(...hs.map(x => x.rain));
  const word = rain >= 50 ? 'Rain likely' : avg <= 25 ? 'Clear' : avg <= 50 ? 'Some clouds' : avg <= 75 ? 'Mostly cloudy' : 'Cloudy';
  return {avg, best, rain, word, hs, good: rain < 50 && avg <= 40, okHour: best.c <= 30 && rain < 50};
}
const hr12 = h => (h % 12 || 12) + (h >= 12 && h < 24 ? ' PM' : ' AM');
function verdict(n){
  const cl = clouds(n.y, n.m, n.d);
  const sky = [];
  if (n.shower && n.shower.strength >= 4) sky.push(n.shower.name+' meteors');
  if (n.tags.includes('craters')) sky.push('good Moon craters');
  if (n.planets.some(p => p.name==='Saturn')) sky.push('Saturn');
  if (n.tags.includes('jupiter')) sky.push('Jupiter');
  if (n.tags.includes('dark')) sky.push('dark sky for the Orion Nebula');
  const skyTxt = sky.length ? sky.join(', ') : 'the usual stars';
  if (!cl) return {k:'unknown', big:'Check the clouds', line:`Sky has ${skyTxt}. No cloud forecast for this night yet, so look at the National Weather Service link before heading out.`};
  if (cl.good) return {k:'go', big:'Go out tonight', line:`${cl.word} (${Math.round(cl.avg)}% cloud cover after dark). Up there: ${skyTxt}. Best hour: ${hr12(cl.best.h)}.`, cl};
  if (cl.okHour) return {k:'maybe', big:`Try ${hr12(cl.best.h)}`, line:`Clouds come and go (${Math.round(cl.avg)}% on average), but ${hr12(cl.best.h)} looks clearest at ${cl.best.c}%. Up there: ${skyTxt}.`, cl};
  return {k:'stay', big:'Stay in tonight', line:`${cl.word}: ${Math.round(cl.avg)}% cloud cover after dark${cl.rain>=50?`, ${cl.rain}% chance of rain`:''}. You won't see much.`, cl};
}
function nextClear(fromIdx){
  const list = S.nights(8, S.katyTime(eve.y,eve.m,eve.d,12,0));
  return list.slice(fromIdx).find(n => { const c = clouds(n.y,n.m,n.d); return c && c.good; }) || null;
}


// ---------- icons (patches) ----------
function icon(kind, won, size){
  const r = won ? 'var(--acc)' : 'var(--line)', f = won ? 'var(--card)' : 'var(--deep)', g = won ? 'var(--gold)' : 'var(--dim)', w = won ? '#fff' : 'var(--dim)';
  const art = {
    moon:`<circle cx="50" cy="50" r="22" fill="${g}"/><circle cx="60" cy="44" r="20" fill="${f}"/>`,
    crater:`<circle cx="50" cy="50" r="24" fill="${g}"/><circle cx="42" cy="44" r="6" fill="none" stroke="${f}" stroke-width="3"/><circle cx="58" cy="58" r="4" fill="none" stroke="${f}" stroke-width="3"/><circle cx="57" cy="40" r="3" fill="${f}"/>`,
    saturn:`<circle cx="50" cy="50" r="15" fill="${g}"/><ellipse cx="50" cy="50" rx="30" ry="7" fill="none" stroke="${w}" stroke-width="4" transform="rotate(-18 50 50)"/>`,
    titan:`<circle cx="44" cy="52" r="12" fill="${g}"/><ellipse cx="44" cy="52" rx="22" ry="5" fill="none" stroke="${w}" stroke-width="3" transform="rotate(-18 44 52)"/><circle cx="74" cy="40" r="4" fill="${w}"/>`,
    jupiter:`<circle cx="50" cy="50" r="13" fill="${g}"/><circle cx="22" cy="50" r="2.6" fill="${w}"/><circle cx="31" cy="50" r="2.6" fill="${w}"/><circle cx="72" cy="50" r="2.6" fill="${w}"/><circle cx="80" cy="50" r="2.6" fill="${w}"/>`,
    bands:`<circle cx="50" cy="50" r="22" fill="${g}"/><rect x="29" y="42" width="42" height="4" fill="${f}"/><rect x="29" y="54" width="42" height="4" fill="${f}"/><ellipse cx="58" cy="60" rx="5" ry="3" fill="${r}"/>`,
    cluster:[[38,40],[50,34],[60,42],[54,52],[42,54],[64,58],[48,62]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i<2?4:3}" fill="${w}"/>`).join(''),
    nebula:`<ellipse cx="50" cy="52" rx="24" ry="16" fill="${g}" opacity=".45"/><ellipse cx="48" cy="50" rx="13" ry="9" fill="${g}" opacity=".7"/><circle cx="50" cy="50" r="3" fill="${w}"/><circle cx="44" cy="54" r="2" fill="${w}"/>`,
    belt:`<circle cx="32" cy="58" r="4" fill="${w}"/><circle cx="50" cy="50" r="4" fill="${w}"/><circle cx="68" cy="42" r="4" fill="${w}"/><circle cx="34" cy="28" r="4" fill="${g}"/><circle cx="68" cy="74" r="4" fill="${w}"/>`,
    star:`<path d="M50 22 L56 44 L78 50 L56 56 L50 78 L44 56 L22 50 L44 44Z" fill="${w}"/>`,
    galaxy:`<ellipse cx="50" cy="50" rx="30" ry="9" fill="${g}" opacity=".5" transform="rotate(-30 50 50)"/><ellipse cx="50" cy="50" rx="14" ry="5" fill="${g}" transform="rotate(-30 50 50)"/>`,
    meteor:`<path d="M28 28 L64 64" stroke="${g}" stroke-width="4" stroke-linecap="round"/><path d="M38 24 L66 52" stroke="${g}" stroke-width="2" opacity=".6"/><circle cx="66" cy="66" r="6" fill="${w}"/>`
  }[kind] || '';
  return `<svg viewBox="0 0 100 100" ${size?`width="${size}" height="${size}"`:''} aria-hidden="true"><circle cx="50" cy="50" r="45" fill="${f}" stroke="${r}" stroke-width="7"/><circle cx="50" cy="50" r="37" fill="none" stroke="${r}" stroke-width="1.5" stroke-dasharray="3 3" opacity=".7"/>${art}</svg>`;
}


// ---------- "in your telescope" drawings: roughly what a small 70 mm scope shows ----------
function eyeView(kind){
  let s = 7; const rnd = () => (s = s*16807 % 2147483647) / 2147483647;
  const field = (inner, label) => `<svg viewBox="0 0 200 200" class="eye" role="img" aria-label="${label}"><defs><clipPath id="ec-${kind}"><circle cx="100" cy="100" r="92"/></clipPath><radialGradient id="eg-${kind}"><stop offset="0" stop-color="var(--gold)" stop-opacity=".55"/><stop offset="1" stop-color="var(--gold)" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="96" fill="var(--deep)" stroke="var(--line)" stroke-width="4"/><g clip-path="url(#ec-${kind})">${inner}</g></svg>`;
  const bg = n => { let o=''; for (let i=0;i<n;i++) o += `<circle cx="${(rnd()*200).toFixed(1)}" cy="${(rnd()*200).toFixed(1)}" r="${(rnd()*.7+.3).toFixed(2)}" fill="var(--star)" opacity="${(.3+rnd()*.5).toFixed(2)}"/>`; return o; };
  const V = {
    moon: field(`<circle cx="100" cy="100" r="70" fill="var(--gold)"/><path d="M100 30 A70 70 0 0 0 100 170 A30 70 0 0 1 100 30Z" fill="var(--deep)" opacity=".92"/>`+
      [[118,70,14],[132,96,10],[116,118,16],[140,128,8],[124,146,9]].map(([x,y,r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" fill="var(--deep)" opacity=".28"/>`).join('')+
      [[104,60,4],[107,88,5],[103,112,3.5],[109,134,4.5],[105,152,3]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--deep)" stroke-width="1.5" opacity=".7"/>`).join(''), 'The whole Moon at low power, half lit, with gray seas and craters along the edge'),
    crater: field(`<rect x="0" y="0" width="200" height="200" fill="var(--gold)"/><path d="M60 0 Q48 50 62 100 T58 200 H0 V0Z" fill="var(--deep)"/>`+
      [[84,40,14],[96,92,20],[80,140,11],[118,60,9],[130,120,15],[150,165,10],[160,40,7]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--gold)" stroke="var(--deep)" stroke-width="1" opacity=".95"/><path d="M${x-r} ${y} A${r} ${r} 0 0 1 ${x+r} ${y} A${r} ${r*.6} 0 0 0 ${x-r} ${y}Z" fill="var(--deep)" opacity="${x<110?.75:.4}" transform="rotate(-90 ${x} ${y})"/>`).join('')+`<path d="M96 92 l3 -5 l3 5Z" fill="var(--gold)"/>`, 'Close-up of craters on the line between light and dark, with long shadows inside'),
    saturn: field(bg(10)+`<ellipse cx="100" cy="100" rx="30" ry="4.5" fill="none" stroke="var(--gold)" stroke-width="2.4" opacity=".95"/><circle cx="100" cy="100" r="11" fill="var(--gold)"/><path d="M70 100 A30 4.5 0 0 0 130 100" fill="none" stroke="var(--gold)" stroke-width="2.4"/>`, 'Saturn as a small pale ball with thin rings through it'),
    titan: field(bg(10)+`<ellipse cx="80" cy="102" rx="24" ry="3.6" fill="none" stroke="var(--gold)" stroke-width="2"/><circle cx="80" cy="102" r="9" fill="var(--gold)"/><circle cx="160" cy="97" r="2" fill="var(--star)"/><text x="160" y="86" fill="var(--soft)" font-size="13" text-anchor="middle">Titan</text>`, 'Saturn small on the left with Titan as a tiny dot off to the side'),
    jupiter: field(bg(6)+`<circle cx="100" cy="100" r="13" fill="var(--gold)"/><rect x="88" y="95" width="24" height="2.4" fill="var(--deep)" opacity=".5"/><rect x="88" y="103" width="24" height="2.4" fill="var(--deep)" opacity=".5"/>`+[[44],[66],[132],[170]].map(([x]) => `<circle cx="${x}" cy="${100+(x%7-3)*.6}" r="2" fill="var(--star)"/>`).join(''), 'Jupiter as a small bright disk with four tiny moons in a line'),
    bands: field(`<circle cx="100" cy="100" r="42" fill="var(--gold)"/><rect x="58" y="84" width="84" height="7" fill="var(--deep)" opacity=".45"/><rect x="58" y="106" width="84" height="8" fill="var(--deep)" opacity=".45"/><ellipse cx="118" cy="118" rx="7" ry="4" fill="var(--deep)" opacity=".35"/><circle cx="100" cy="100" r="42" fill="none" stroke="var(--deep)" stroke-width="5" opacity=".25"/>`, 'Jupiter at higher power with two darker cloud stripes'),
    cluster: field(bg(26)+[[70,80,3.4],[98,66,3.8],[118,84,3.2],[106,104,3.6],[80,110,2.8],[128,112,3.0],[92,128,2.6],[60,60,1.8],[140,70,1.6],[146,140,1.8],[56,138,1.6],[112,148,1.6]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r*2.6}" fill="url(#eg-${kind})"/><circle cx="${x}" cy="${y}" r="${r}" fill="var(--star)"/>`).join(''), 'The Pleiades as a bunch of bright stars in a tiny dipper shape'),
    nebula: field(bg(14)+`<path d="M60 70 Q90 40 130 64 Q160 90 140 130 Q110 160 76 140 Q46 116 60 70Z" fill="var(--soft)" opacity=".18"/><path d="M78 82 Q100 66 122 84 Q134 104 116 120 Q96 132 82 116 Q70 100 78 82Z" fill="var(--soft)" opacity=".22"/>`+[[96,98],[102,96],[99,103],[105,101]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="var(--star)"/>`).join(''), 'A faint gray glowing cloud with four small stars in the middle'),
    belt: field(`<rect width="200" height="200" fill="var(--deep)"/>`+bg(20)+[[70,58,3.4,'Betelgeuse'],[130,62,2.6,''],[86,104,2.6,''],[100,100,2.6,''],[114,96,2.6,''],[72,150,2.4,''],[134,146,3.2,'Rigel']].map(([x,y,r,n]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--star)"/>${n?`<text x="${x}" y="${y-8}" fill="var(--soft)" font-size="13" text-anchor="middle">${n}</text>`:''}`).join('')+`<path d="M100 108 L100 124" stroke="var(--soft)" stroke-width="1" opacity=".6" stroke-dasharray="2 2"/>`, 'Orion with eyes only: three belt stars in a row, Betelgeuse above and Rigel below'),
    star: field(bg(8)+`<circle cx="100" cy="100" r="22" fill="url(#eg-${kind})"/><circle cx="100" cy="100" r="5" fill="var(--star)"/><path d="M100 76 V124 M76 100 H124" stroke="var(--star)" stroke-width="1" opacity=".6"/>`, 'Sirius as one very bright twinkling point'),
    galaxy: field(bg(14)+`<ellipse cx="100" cy="100" rx="70" ry="16" fill="var(--soft)" opacity=".1" transform="rotate(-35 100 100)"/><ellipse cx="100" cy="100" rx="30" ry="8" fill="var(--soft)" opacity=".2" transform="rotate(-35 100 100)"/><circle cx="100" cy="100" r="4" fill="var(--soft)" opacity=".6"/>`, 'Andromeda as a faint long smudge with a brighter middle'),
    meteor: field(`<rect width="200" height="200" fill="var(--deep)"/>`+bg(30)+`<path d="M40 40 L150 132" stroke="url(#eg-${kind})" stroke-width="5" stroke-linecap="round"/><path d="M60 57 L150 132" stroke="var(--gold)" stroke-width="1.6" stroke-linecap="round"/><circle cx="150" cy="132" r="2.4" fill="var(--star)"/>`, 'A shooting star as a quick bright streak across the stars')
  };
  return V[kind] || '';
}

// ---------- targets: live status ----------
function moonOkFor(t, m){ return !t.phase || (m.frac >= t.phase[0] && m.frac <= t.phase[1]); }
function status(t, date){
  const m = S.moon(date);
  const moonUp = S.horizBody('Moon', date).alt > 0;
  if (t.anyTime) {
    const n = S.night(eve.y, eve.m, eve.d);
    return {ok:true, where: n.shower ? n.shower.name+' night: look anywhere, mostly straight up' : 'Anywhere overhead; about 5 an hour on a normal night', w:null};
  }
  const r = S.ok(t, date, m.frac, moonUp);
  if (!moonOkFor(t, m)) return {ok:false, w:r.w, why:'needs a crescent, half or gibbous moon'};
  if (r.moonWash) return {ok:false, w:r.w, why:'too much moonlight tonight'};
  const where = `${S.compass(r.w.az)}, ${S.height(r.w.alt)} (${S.fistsUp(r.w.alt)})`;
  let why = '';
  if (r.w.alt < (t.minAlt||15)) {
    const rise = t.body ? S.riseSet(t.body, +1, date, 0.6) : null;
    why = r.w.alt < 0 ? (rise && t.body !== 'Moon' ? 'rises '+S.fmtTime(rise)+' in the east' : 'below the horizon now') : 'still too low now';
  }
  return {ok:r.ok, w:r.w, where, dim:r.dim, why};
}

// ---------- sky drawing (looking south) ----------
function drawSky(){
  const svg = $('sky'), W = svg.clientWidth || 360, H = svg.clientHeight || 300;
  const date = selTime;
  const g = geo(W, H), {ground, span} = g;
  const near = zoom > ZOOMED; // zoomed in: every star in the catalog, true shapes, no scenery
  const rel = az => ((az - viewAz + 540) % 360) - 180;
  const X = az => W/2 + rel(az) / span * W;
  const Y = alt => ground - alt/90 * (ground - g.top);
  const at = p => near ? project(g, p) : [X(p.az), Y(p.alt)];
  const vis = (h) => { if (!near) return h.alt > -1 && Math.abs(rel(h.az)) < span/2 + 4; const q = project(g, h); return h.alt > -1 && !!q && q[0] > -20 && q[0] < W+20 && q[1] > -20 && q[1] < H+20; };
  hits = []; named = [];
  const labels = [];
  // (facing badge at top centre is an obstacle)
  // placed last, most important first, never overlapping
  const dots = [near ? {x0:W/2-105, y0:0, x1:W/2+105, y1:40} : {x0:W/2-70, y0:0, x1:W/2+70, y1:40}];
  if (!near) for (let i=0;i<6;i++) { const y0 = H*.3*i/6, y1 = H*.3*(i+1)/6, w = W*.48*(1 - Math.sqrt(1 - (1 - i/6)**2)); dots.push({x0:0, y0, x1:w, y1}, {x0:W-w, y0, x1:W, y1}); } // the dome's rounded corners hide labels
  dots.push({x0:W-(near ? 235 : 64), y0:H-64, x1:W, y1:H}); // the zoom buttons
  const dot = (x, y, r) => dots.push({x0:x-r-1, y0:y-r-1, x1:x+r+1, y1:y+r+1, r});
  const lab = (x, y, text, pri, o) => labels.push(Object.assign({x, y, text, pri, size:12, fill:'var(--soft)', weight:400, font:''}, o||{}));
  let o = '';
  let s = 11; const rnd = () => (s = s*16807 % 2147483647) / 2147483647;
  if (!near) for (let i=0;i<240;i++) { const az = rnd()*360, al = rnd()*88, r = rnd()*.8+.3, op = .15+rnd()*.3; if (Math.abs(rel(az)) < span/2) o += `<circle cx="${X(az).toFixed(1)}" cy="${Y(al).toFixed(1)}" r="${r.toFixed(2)}" fill="var(--star)" opacity="${op.toFixed(2)}"/>`; }
  if (!near) [30,60].forEach(a => { o += `<line x1="0" x2="${W}" y1="${Y(a)}" y2="${Y(a)}" stroke="var(--line)" stroke-dasharray="2 6"/>`; lab(6, Y(a)-4, `${a/10} fists up`, -1, { anchor:'start', guide:true}); });
  const seg = (p, q) => { const u = at(p), v = at(q); if (!u || !v || Math.max(Math.abs(u[0]), Math.abs(v[0]), Math.abs(u[1]), Math.abs(v[1])) > 4000) return ''; return `M${u[0].toFixed(1)} ${u[1].toFixed(1)}L${v[0].toFixed(1)} ${v[1].toFixed(1)}`; };
  if (near) for (let f = 1; f <= 8; f++) { let path = ''; for (let k = -180; k < 180; k += 5) path += seg({az:viewAz+k, alt:f*10}, {az:viewAz+k+5, alt:f*10}); // fist lines, curved like the real sky
    if (path) o += `<path d="${path}" fill="none" stroke="var(--line)" stroke-dasharray="2 6"/>`; const e = at({az:viewAz, alt:f*10}); if (e && e[1] > 44 && e[1] < H-10) lab(6, e[1]-4, `${f} fist${f>1?'s':''} up`, 9, { anchor:'start', guide:true}); }
  const pos = {};
  window.STARS.forEach(([n,ra,dec,mag]) => { pos[n] = Object.assign(S.horizFixed(ra,dec,date), {mag}); });
  if (!near) window.LINES.forEach(([a,b]) => { const p=pos[a], q=pos[b]; if (p && q && vis(p) && vis(q) && p.alt>0 && q.alt>0) o += `<line x1="${X(p.az)}" y1="${Y(p.alt)}" x2="${X(q.az)}" y2="${Y(q.alt)}" stroke="var(--soft)" stroke-opacity=".35" stroke-width="1.2"/>`; });
  if (!near) window.CONST_LABELS.forEach(([n,ra,dec]) => { const p = S.horizFixed(ra,dec,date); if (vis(p) && p.alt>8) lab(X(p.az), Y(p.alt), n, n === 'Orion' ? 2.5 : 6, {size:13, italic:true, anchor:'middle', id: constCode(n) ? {kind:'const', id:constCode(n)} : {kind:'jump', id:window.JUMPS.findIndex(j => j[0] === n)}}); });
  const show = ['Polaris','Betelgeuse','Rigel','Aldebaran','Fomalhaut','Canopus','Procyon','Pollux','Capella'];
  if (near) o += drawCatalog(date, {at, vis, seg, dot, lab, W, H});
  else window.STARS.forEach(([n,ra,dec,mag]) => { const p = pos[n]; if (!vis(p) || p.alt < 0 || (atHome() && Y(p.alt) > ground-16)) return;
    const r = Math.max(1, 3.4 - mag*0.9), x = X(p.az), y = Y(p.alt);
    o += `<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}" fill="var(--star)"/>`; if (r >= 1.4) dot(x, y, r);
    hits.push({x, y, kind:'star', id:nearestStar(ra, dec)});
    if (show.includes(n)) lab(x, y, n==='Polaris' ? 'North Star' : n, n==='Polaris' ? 2 : 5, {dx:6, dy:12, id:{kind:'star', id:nearestStar(ra, dec)}}); });
  T.filter(t => t.ra && !t.eyesOnly).forEach(t => { const p = S.horizFixed(t.ra,t.dec,date); if (!vis(p) || p.alt < 2) return;
    if (near && zoom > 7 && t.id === 'pleiades') return; // close up, the cluster's own stars say it better
    const [x, y] = at(p); if (near && t.icon === 'star') return; // it is in the star catalog already
    if (t.icon !== 'star') hits.push({x, y, kind:'target', id:t.id});
    o += `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="var(--acc)" stroke-width="1.5" stroke-dasharray="3 2"/>`; dot(x, y, 8);
    lab(x, y, t.name.split(',')[0].replace('The ',''), 3, {fill:'var(--acc)', anchor:'middle', dy:-11, line:true, id: t.icon === 'star' ? {kind:'star', id:nearestStar(t.ra, t.dec)} : {kind:'target', id:t.id}}); });
  // scenery first, so a tree never covers a planet or the Moon
  if (near) o += drawHorizon(at, W, H);
  else {
  o += `<path d="M0 ${ground} Q${W*.25} ${ground-6} ${W*.5} ${ground-2} T${W} ${ground} V${H} H0Z" fill="var(--ground)"/>`;
  if (atHome()) { // the fence, trees and house belong to the backyard; anywhere else gets a plain horizon
  let fence = ''; for (let x=0; x<W; x+=14) fence += `<rect x="${x}" y="${ground-16}" width="10" height="20" rx="2" fill="var(--ground)"/>`;
  o += fence;
  // a tree and the house roof sit at fixed directions, so they turn with the sky
  [[250,1],[75,.8]].forEach(([az,s]) => { if (Math.abs(rel(az)) > span/2 + 10) return; const x = X(az);
    o += `<circle cx="${x}" cy="${ground-38*s}" r="${26*s}" fill="var(--ground)"/><circle cx="${x+18*s}" cy="${ground-52*s}" r="${20*s}" fill="var(--ground)"/><rect x="${x}" y="${ground-20}" width="6" height="22" fill="var(--ground)"/>`;
    dots.push({x0:x-28*s, y0:ground-74*s, x1:x+40*s, y1:ground}); });
  if (Math.abs(rel(0)) < span/2 + 30) { const x = X(0); o += `<path d="M${x-70} ${ground} L${x-70} ${ground-30} L${x} ${ground-62} L${x+70} ${ground-30} L${x+70} ${ground}Z" fill="var(--ground)"/>`; dots.push({x0:x-72, y0:ground-64, x1:x+72, y1:ground}); }
  }
  const tx = W*.5, ty = ground+8;
  o += `<g fill="var(--acc)"><rect x="${tx-2}" y="${ty-4}" width="4" height="22" transform="rotate(20 ${tx} ${ty})"/><rect x="${tx-2}" y="${ty-4}" width="4" height="22" transform="rotate(-20 ${tx} ${ty})"/><rect x="${tx-5}" y="${ty-30}" width="10" height="30" rx="3" transform="rotate(35 ${tx} ${ty})"/></g>`;
  [['N',0],['NE',45],['E',90],['SE',135],['S',180],['SW',225],['W',270],['NW',315]].forEach(([l,az]) => { if (Math.abs(rel(az)) < span/2 - 3 && X(az) < W-72) o += `<text x="${X(az)}" y="${H-8}" fill="var(--soft)" font-size="13" font-weight="800" text-anchor="middle">${l}</text>`; });
  }
  window.SKY.planets.forEach(n => { const p = S.horizBody(n, date); if (!vis(p) || p.alt < 1) return;
    if (!near && atHome() && Y(p.alt) > ground-22) return; // behind the fence
    let [x, y] = at(p); if (!near) x = Math.max(9, Math.min(W-9, x)); hits.push({x, y, kind:'body', id:n}); dot(x, y, n==='Saturn' ? 11 : 7);
    if (n==='Saturn') o += `<ellipse cx="${x}" cy="${y}" rx="11" ry="3" fill="none" stroke="var(--gold)" stroke-width="1.6" transform="rotate(-15 ${x} ${y})"/>`;
    o += `<circle cx="${x}" cy="${y}" r="${n==='Venus'||n==='Jupiter'?6:5}" fill="var(--gold)"/>`;
    lab(x, y, n, 1, {id:{kind:'body', id:n}, fill:'var(--gold)', size:15, weight:700, font:'Space Grotesk', dx:14, dy:5}); });
  const mp = S.horizBody('Moon', date), mo = S.moon(date);
  if (vis(mp) && mp.alt > 1) { let [x, y] = at(mp); if (!near) x = Math.max(14, Math.min(W-14, x)); const R = near ? 16 : 13; hits.push({x, y, kind:'body', id:'Moon'}); dot(x, y, R); const k = Math.cos(mo.phase*Math.PI/180);
    const lit = mo.waxing ? 1 : -1;
    o += `<circle cx="${x}" cy="${y}" r="${R}" fill="var(--sky2)" stroke="var(--dim)" stroke-width=".6"/>`;
    o += `<path d="M${x} ${y-R} A${R} ${R} 0 0 ${lit>0?1:0} ${x} ${y+R} A${Math.abs(k*R).toFixed(2)} ${R} 0 0 ${(k>0)===(lit>0)?0:1} ${x} ${y-R}Z" fill="var(--gold)"/>`;
    lab(x, y, 'Moon', 0, {id:{kind:'body', id:'Moon'}, fill:'var(--gold)', line:true, size:15, weight:700, font:'Space Grotesk', dx:near ? 25 : 18, dy:5}); }
  const sel = picked && hits.find(h => h.kind === picked.kind && h.id === picked.id);
  if (sel) o += `<circle cx="${sel.x.toFixed(1)}" cy="${sel.y.toFixed(1)}" r="21" fill="none" stroke="var(--gold)" stroke-width="2.5"/>`;
  // place labels: try a few spots around each point, skip if nothing fits
  const placed = dots.slice();
  const box = (x, y, L, anchor) => { const w = L.text.length * L.size * (L.weight>600?.64:.6), h = L.size*1.15;
    const x0 = anchor==='middle' ? x - w/2 : anchor==='end' ? x - w : x; return {x0, y0:y - h*.85, x1:x0 + w, y1:y + h*.2}; };
  const hit = (b, L) => b.x0 < 10 || b.x1 > W-10 || b.y0 < 2 || b.y1 > (near ? H-4 : ground-4) || placed.some(p => !(L && L.strong && p.r < 2.6) && b.x0 < p.x1 && p.x0 < b.x1 && b.y0 < p.y1 && p.y0 < b.y1);
  // a name must clearly belong to its own star: no other one nearly as close, and no faint one right at either end
  const astray = (b, L, loose) => { if (!L.id) return false; const gap = q => Math.hypot(Math.max(b.x0-q.x, 0, q.x-b.x1), Math.max(b.y0-q.y, 0, q.y-b.y1)), own = gap(L);
    if (L.id.kind === 'const' || L.id.kind === 'jump') return !loose && hits.some(q => q.r > 3 && gap(q) < 13); // leave room to tap the bright stars
    return hits.some(q => { if (q.x === L.x && q.y === L.y || (L.id.kind === 'target' && Math.hypot(q.x-L.x, q.y-L.y) < 18)) return false;
      return (q.r || 5) > 1.8 ? gap(q) < (loose ? own + .5 : Math.max(own*1.4, 4)) : gap(q) < (loose ? own*.6 : own) && (q.x < b.x0 || q.x > b.x1); }); };
  const touches = b => hits.some(q => (q.r || 5) > 1.8 && Math.hypot(Math.max(b.x0-q.x, 0, q.x-b.x1), Math.max(b.y0-q.y, 0, q.y-b.y1)) < 10);
  // a pointer line must not run through another star
  const crosses = (ex, ey, L) => hits.some(q => { if ((q.r || 5) <= 1.8 || Math.hypot(q.x-L.x, q.y-L.y) < 10) return false; const vx = ex-L.x, vy = ey-L.y, t = Math.max(0, Math.min(1, ((q.x-L.x)*vx + (q.y-L.y)*vy)/(vx*vx+vy*vy || 1))); return Math.hypot(L.x+t*vx-q.x, L.y+t*vy-q.y) < 7; });
  labels.sort((a,b) => a.pri - b.pri).forEach(L => {
    const a0 = L.anchor || 'start', dx = L.dx||0, dy = L.dy||0;
    const tries = L.guide ? [[11, L.y, 'start'], [W-11, L.y, 'end']].concat(near ? [] : [[W*.5, L.y, 'middle']]) : [[L.x+dx, L.y+dy, a0], [L.x-Math.abs(dx||8), L.y+dy, 'end'], [L.x, L.y-14, 'middle'], [L.x, L.y+20, 'middle'], [L.x+Math.abs(dx||8), L.y-10, 'start'], [L.x-Math.abs(dx||8), L.y-10, 'end'], [L.x, L.y+28, 'middle'], [L.x, L.y-26, 'middle'], [L.x+12, L.y+4, 'start'], [L.x-12, L.y+4, 'end']];
  if (L.line || (L.pri <= 3 && !near)) for (let r = 34; r <= 70; r += 12) for (let k = 0; k < 8; k++) { const an = k*Math.PI/4; tries.push([L.x + Math.cos(an)*r, L.y + Math.sin(an)*r*.7 + 4, Math.cos(an) > .3 ? 'start' : Math.cos(an) < -.3 ? 'end' : 'middle']); }
    if (L.id && (L.x < 0 || L.x > W || L.y < 0 || L.y > H)) return; // its star is off the picture
    const far = tries.map(([x, y]) => Math.hypot(x-L.x, y-L.y) > 30);
    for (const loose of L.id && L.id.kind === 'target' ? [false] : [false, true]) for (const [i, [x, y, an]] of tries.entries()) { // the clearest spot first, then any fair one
      if (near && L.id && L.id.kind === 'star' && Math.abs(y - L.y) > 20 && !(L.line && far[i])) continue;
      const b = box(x, y, L, an), tied = L.line && far[i]; const ex = Math.max(b.x0, Math.min(b.x1, L.x)), ey = Math.max(b.y0, Math.min(b.y1, L.y)); if (!hit(b, L) && (tied ? !crosses(ex, ey, L) && !touches(b) : !astray(b, L, loose))) { placed.push(b); if (L.guide) named.push(Object.assign({kind:'guide'}, b)); if (L.id) named.push(Object.assign({}, L.id, b));
      if (tied) { o += `<line x1="${L.x.toFixed(1)}" y1="${L.y.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${L.fill}" stroke-opacity=".5"/>`; }
      o += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${L.fill}" font-size="${L.size}" font-weight="${L.weight}"${L.font?` font-family="${L.font}"`:''}${L.italic?' font-style="italic"':''} text-anchor="${an}" paint-order="stroke" stroke="var(--sky2)" stroke-width="3" stroke-linejoin="round">${esc(L.text)}</text>`; return; } }
  });
  svg.innerHTML = o;
  const f = $('facing'); if (f) f.textContent = 'Facing ' + DIRS[Math.round(((viewAz%360)+360)%360/45)%8] + (near ? `, ${S.fistsUp(viewAlt)}` : '');
  $('skyfig').classList.toggle('near', near);
  $('zout').hidden = $('zall').hidden = !near; $('zin').disabled = zoom >= ZMAX;
}
// ---------- zoom: from the flat whole-sky strip to a true-shape view of one patch ----------
function geo(W, H){ const ground = H*0.84, top = 44, k = (ground-top)/90; return {W, H, ground, top, k, span: W < 600 ? 150 : 200, alt0: (ground - H/2)/k}; }
// Stereographic, so constellations keep their real shape; eased in from the strip so zooming doesn't jump
function project(g, p){
  const s = g.k*zoom, d = (((p.az - viewAz + 540) % 360) - 180), a0 = viewAlt*RAD, a = p.alt*RAD, z = d*RAD;
  const c = Math.sin(a0)*Math.sin(a) + Math.cos(a0)*Math.cos(a)*Math.cos(z); if (c < -.2) return null;
  const f = 2/(1+c)/RAD*s, t = Math.min(1, (zoom-1)/.6);
  const x1 = f*Math.cos(a)*Math.sin(z), y1 = f*(Math.cos(a0)*Math.sin(a) - Math.sin(a0)*Math.cos(a)*Math.cos(z));
  return [g.W/2 + t*x1 + (1-t)*d/g.span*g.W*zoom, g.H/2 - t*y1 - (1-t)*(p.alt - viewAlt)*s];
}
const figGeo = () => { const f = $('sky'); return geo(f.clientWidth || 360, f.clientHeight || 300); };
function clampView(g){
  zoom = Math.max(1, Math.min(ZMAX, zoom));
  const t = Math.min(1, (zoom-1)/.6), lo = g.alt0/zoom;
  viewAlt = Math.max(lo, Math.min(g.alt0 + t*(89 - g.alt0), viewAlt)); viewAz = ((viewAz % 360) + 360) % 360;
}
// move the view by screen pixels
function pan(dx, dy){
  const g = figGeo(); if (zoom === 1) viewAlt = g.alt0;
  viewAz -= zoom > ZOOMED ? dx/(g.k*zoom*Math.max(.2, Math.cos(viewAlt*RAD))) : dx/g.W*g.span/zoom;
  if (zoom > 1) viewAlt += dy/(g.k*zoom); clampView(g);
}
// zoom by a factor and keep the spot under (px, py) where it is
function zoomBy(f, px, py){
  const g = figGeo(); if (zoom === 1) viewAlt = g.alt0;
  const z0 = zoom, x = px == null ? 0 : px - g.W/2, y = py == null ? 0 : py - g.H/2;
  zoom = Math.max(1, Math.min(ZMAX, zoom*f)); const q = 1 - z0/zoom; pan(-x*q*zoom/z0, -y*q*zoom/z0); clampView(g);
}
function flyTo(p, z){ zoom = z; viewAz = p.az; viewAlt = p.alt; clampView(figGeo()); drawSky(); }
const CAT = window.CATALOG.stars;
const nearestStar = (ra, dec) => { let b = -1, m = .5; CAT.forEach((s, i) => { if (s[2] > 3.6) return; const e = Math.hypot((s[0]-ra)*15*Math.cos(dec*RAD), s[1]-dec); if (e < m) { m = e; b = i; } }); return b; };
const constName = c => { const n = window.CATALOG.names[c]; if (!n) return ''; const kid = window.CONST_KID[c] || (n[1] !== n[0] ? 'the ' + n[1] : ''); return kid ? `${n[0]}, ${kid}` : n[0]; };
function drawCatalog(date, h){
  let o = '', path = ''; const mid = {};
  const cat = window.CATALOG, H2 = (ra, dec) => S.horizFixed(ra, dec, date);
  Object.keys(cat.lines).forEach(c => { const n = cat.names[c]; if (n) { const m = H2(n[2], n[3]); if (!h.at(m)) return; }
    cat.lines[c].forEach(seg => { let prev = null; for (let i = 0; i < seg.length; i += 2) { const p = H2(seg[i], seg[i+1]); if (h.vis(p) && p.alt > 0) (mid[c] = mid[c] || []).push(h.at(p));
      if (prev && p.alt > 0 && prev.alt > 0) { const u = h.at(p), v = h.at(prev); if (u && v && Math.min(u[0], v[0]) < h.W && Math.max(u[0], v[0]) > 0 && Math.min(u[1], v[1]) < h.H && Math.max(u[1], v[1]) > 0) path += h.seg(prev, p); } prev = p; } }); });
  o += `<path d="${path}" fill="none" stroke="var(--soft)" stroke-opacity=".4" stroke-width="1.3"/>`;
  Object.keys(mid).forEach(c => { let q = mid[c]; if (q.length < 3) return; // name it only when a good part of the figure shows
    let x = q.reduce((s, v) => s + v[0], 0)/q.length, y = q.reduce((s, v) => s + v[1], 0)/q.length;
    if (c === 'UMa') { const b = H2(11.55, 58.2); if (!h.vis(b)) return; [x, y] = h.at(b); } // the bowl, not the bear's legs
    h.lab(x, y, window.CONST_SHORT[c] || cat.names[c][0], 5.3, {italic:true, anchor:'middle', size:14, id:{kind:'const', id:c}}); });
  const lim = 2.6 + 1.5*Math.log2(zoom), nameLim = 1.2 + 1.3*Math.log2(zoom); // the closer you look, the fainter the stars
  CAT.forEach((s, i) => { if (s[2] > lim) return; const p = H2(s[0], s[1]); if (p.alt < 0 || !h.vis(p)) return;
    const [x, y] = h.at(p), r = Math.max(1, Math.min(7, (3.6 - s[2]*.55) * (1 + Math.log2(zoom)*.12)));
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="var(--star)"/>`; if (r >= 1.4) h.dot(x, y, r); hits.push({x, y, r, kind:'star', id:i});
    if (s[6] && s[2] <= nameLim) h.lab(x, y, s[6] === 'Polaris' ? 'North Star' : s[6], 5 + s[2]/10, {size:14, fill:'var(--ink)', dx:r+5, dy:4, strong:s[2] < 2.3, line: zoom > 15 && s[2] < 3, id:{kind:'star', id:i}}); });
  return o;
}
function drawHorizon(at, W, H){
  let d = '', seen = false, o = '';
  for (let k = -80; k <= 80; k += 4) { const q = at({az:viewAz+k, alt:0}); if (!q) continue; if (q[0] > -W && q[0] < 2*W) { d += (d ? 'L' : 'M') + q[0].toFixed(1) + ' ' + Math.min(q[1], H+400).toFixed(1); if (q[1] < H) seen = true; } }
  if (seen) o += `<path d="${d}L${2*W} ${H+400}L${-W} ${H+400}Z" fill="var(--ground)" stroke="var(--line)"/>`;
  [['N',0],['NE',45],['E',90],['SE',135],['S',180],['SW',225],['W',270],['NW',315]].forEach(([l,az]) => { const q = at({az, alt:-20/zoom/2}); if (q && q[0] > 8 && q[0] < W-8 && q[1] < H-2 && q[1] > 0) o += `<text x="${q[0]}" y="${q[1]}" fill="var(--soft)" font-size="13" font-weight="800" text-anchor="middle">${l}</text>`; });
  return o;
}

// ---------- tap a dot: what is it? ----------
const about = n => n >= 1000 ? (Math.round(n/100)*100).toLocaleString('en-US') : n >= 100 ? Math.round(n/10)*10 : Math.round(n);
function starColor(c){ return c == null ? '' : c < 0 ? 'Blue-white, much hotter than our Sun.' : c < .3 ? 'White, hotter than our Sun.' : c < .58 ? 'Yellow-white, a little hotter than our Sun.' : c < .85 ? 'Yellow, about like our Sun.' : c < 1.4 ? 'Orange, cooler than our Sun.' : 'Red-orange, much cooler than our Sun.'; }
function describe(k){
  if (k.kind === 'jump') { const j = window.JUMPS[k.id]; return {name:j[0], where:`${S.compass(whereIs(k).az)}, ${S.fistsUp(whereIs(k).alt)}`, lines:[j[4], 'Tap a star to see what it is.']}; }
  const up = p => p.alt < 0 ? 'Below the horizon now' : `${S.compass(p.az)}, ${S.fistsUp(p.alt)}`;
  if (k.kind === 'const') { const j = window.JUMPS[constJump(k.id)]; return {name:constName(k.id), where:up(constSpot(k.id)), lines:[j ? j[4] : 'A constellation: a picture people made by joining stars.', 'Tap a star to see what it is.']}; }
  if (k.kind === 'star') { const s = CAT[k.id]; if (!s) return null; const p = S.horizFixed(s[0], s[1], selTime);
    return {name: s[6] ? (s[6] === 'Polaris' ? 'Polaris, the North Star' : s[6]) : 'A star with no nickname', where: up(p),
      lines: [`In ${constName(s[5])}.`, starColor(s[3]), s[4] ? `Its light left ${s[4] >= 1000 ? 'roughly' : 'about'} ${about(s[4])} years ago to reach your eye tonight.` : '', s[2] <= 3.3 ? 'Bright enough to see from the city.' : s[2] <= 4.6 ? 'Hard to see from the city. Easier somewhere dark.' : 'Too faint for city eyes. The telescope can show it.']}; }
  if (k.kind === 'body') { const m = S.lightMin(k.id, selTime);
    return {scope:true, name: k.id === 'Moon' ? 'The Moon' : k.id, where: up(S.horizBody(k.id, selTime)), lines: [window.PLANET_FACTS[k.id], k.id === 'Moon' ? 'Its light takes a bit more than 1 second to get here. It\u2019s drawn bigger than life here so you can spot it.' : `A planet, not a star. Its light takes about ${Math.round(m)} minutes to get here.`]}; }
  const t = T.find(x => x.id === k.id); return t && {scope:true, name:t.name, where: up(S.where(t, selTime)), lines:[t.see, t.fact], open:t.id};
}
function showPick(){
  const b = $('pickinfo'), i = picked && describe(picked); b.hidden = !i; if (!i) { b.innerHTML = ''; return; }
  b.innerHTML = `<h3>${esc(i.name)}</h3><p class="sub">${esc(i.where)}</p><p>${i.lines.filter(Boolean).map(esc).join(' ')}</p>${i.open ? `<button data-open="${i.open}">How to find it</button>` : ''}${i.scope ? '<p><a href="#setup" data-aim>Can\u2019t find it in the telescope?</a></p>' : ''}`;
}
function tapSky(x, y){
  const off = h => Math.hypot(h.x-x, h.y-y), inBox = (p, g) => named.find(b => (g || b.kind !== 'guide') && x >= b.x0-p && x <= b.x1+p && y >= b.y0-p && y <= b.y1+p);
  // right on a planet, the Moon or a bright star; a planet wins over a star beside it
  const dot = hits.filter(h => off(h) < 14 && (h.kind === 'body' || (h.kind === 'star' && CAT[h.id] && CAT[h.id][2] < 2.5))).sort((p, q) => (q.kind === 'body') - (p.kind === 'body') || off(p) - off(q))[0];
  let best = dot && off(dot) < 6 ? dot : inBox(0) || dot || inBox(5, true) || null, m = Infinity;
  if (!best) hits.forEach(h => { const d = off(h); if (d > 28) return; const e = d + (h.kind === 'star' ? 5*Math.max(0, CAT[h.id] ? CAT[h.id][2] : 0) : h.kind === 'body' ? -8 : 4); if (e < m) { m = e; best = h; } });
  picked = best && best.kind !== 'guide' && best.id !== -1 ? {kind:best.kind, id:best.id} : null; follow = !!picked; showPick(); drawSky();
}
// where + goes from the whole sky: what is picked, else the nearest fly-to place in view
function aimPoint(){
  if (picked && picked.kind === 'const') return whereIs(picked);
  if (picked && picked.kind !== 'jump') { const h = hits.find(h => h.kind === picked.kind && h.id === picked.id); if (h) return whereIs(picked); }
  const g = figGeo(); viewAlt = g.alt0; let best = null, m = 1e9;
  window.JUMPS.forEach(j => { const p = jumpSpot(j).p, d = Math.abs(((p.az - viewAz + 540) % 360) - 180); if (p.alt < 12 || d > g.span/2 - 8) return; const e = d + Math.abs(p.alt - viewAlt)*.7 - (j[0] === 'Orion' ? 25 : 0); if (e < m) { m = e; best = p; } });
  return best;
}
const constCode = n => Object.keys(window.CATALOG.names).find(c => window.CONST_SHORT[c] === n || window.CATALOG.names[c][0] === n);
const constJump = c => window.JUMPS.findIndex(j => j[0] === (window.CONST_SHORT[c] || window.CATALOG.names[c][0]));
const constSpot = c => { const j = constJump(c), n = window.CATALOG.names[c]; return j >= 0 ? jumpSpot(window.JUMPS[j]).p : S.horizFixed(n[2], n[3], selTime); };
const whereIs = k => k.kind === 'const' ? constSpot(k.id) : k.kind === 'star' ? S.horizFixed(CAT[k.id][0], CAT[k.id][1], selTime) : k.kind === 'body' ? S.horizBody(k.id, selTime) : k.kind === 'jump' ? jumpSpot(window.JUMPS[k.id]).p : S.where(T.find(t => t.id === k.id), selTime);
function jumpSpot(j){ return typeof j[1] === 'string' ? {p:S.horizBody(j[1], selTime), z:j[2]} : {p:S.horizFixed(j[1], j[2], selTime), z:j[3]}; }
function renderJumps(){
  const up = j => jumpSpot(j).p.alt > 8, low = window.JUMPS.filter(j => !up(j)).map(j => j[0]);
  $('jumps').innerHTML = window.JUMPS.map((j, i) => up(j) ? `<button data-jump="${i}" aria-pressed="${i === jumpAt}">${esc(j[0])}</button>` : '').join('');
  $('jumplow').textContent = low.length ? `Too low or not up at ${S.fmtTime(selTime)}: ${low.join(', ')}.` : '';
}

// ---------- good questions, answered for tonight ----------
function renderQuestions(){
  const say = days => { const d = new Date(selTime.getTime() - days*864e5), p = S.horizBody('Moon', d); return p.alt < 0 ? 'not up yet, or already set' : `${S.compass(p.az)}, ${S.fistsUp(p.alt)}`; };
  const star = n => about(CAT.find(s => s[6] === n)[4]);
  const Q = [
    ['Why did the Moon move since last time?', `At ${S.fmtTime(selTime)} tonight the Moon is <b>${esc(say(0))}</b>. At the same time 3 nights ago it was <b>${esc(say(3))}</b>, and a week ago <b>${esc(say(7))}</b>. The Moon goes around Earth about once a month, so each night it slides a bit more than one fist to the east and comes up about 50 minutes later.`],
    ['Why does the Moon look bigger than the stars?', `It\u2019s close. The Moon is about 239,000 miles away and its light gets here in about 1 second. Stars are suns, far bigger than the Moon, but even Sirius is so far that its light takes about 9 years. Things look smaller the farther away they are. Try this: your pinky at arm\u2019s length covers the whole Moon.`],
    ['Are the stars in Orion\u2019s Belt close together?', `They only look that way. They line up from where we stand, like a near street light and a far one. Mintaka is about ${star('Mintaka')} light-years away, Alnitak about ${star('Alnitak')}, and the middle one, Alnilam, is much farther: roughly ${star('Alnilam')}, though it\u2019s so far that it\u2019s hard to measure.`],
    ['How does the fist trick work?', 'Hold your fist straight out. It covers about 10 degrees of sky, and 9 fists go from the horizon to straight overhead. Three middle fingers cover about 5 degrees and a pinky about 1. It works for kids and grown-ups, because small hands come with short arms.']
  ];
  $('questions').innerHTML = Q.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('');
}
const ro = new ResizeObserver(() => drawSky());

// ---------- tonight ----------
function timeChips(){
  const opts = [];
  const n = new Date();
  const set = S.sunset(S.katyTime(eve.y,eve.m,eve.d,12,0));
  const late = S.katyTime(eve.y,eve.m,eve.d,23,59);
  if (n > new Date(set.getTime()-20*60e3) && n.getTime() < late.getTime()+5*3600e3) opts.push(['Now', n]);
  [7,8,9,10,11].forEach(h => opts.push([h+' PM', S.katyTime(eve.y,eve.m,eve.d,h+12,0)]));
  $('times').innerHTML = opts.map(([l,d],i) => `<button data-t="${d.getTime()}" aria-pressed="${Math.abs(d-selTime)<60e3}">${l}</button>`).join('');
}
let drawnFor = '';
function renderTonight(){
  timeChips();
  const noon = S.katyTime(eve.y,eve.m,eve.d,12,0);
  const n = S.night(eve.y,eve.m,eve.d);
  const mo = S.moon(selTime), mAlt = S.horizBody('Moon', selTime).alt;
  $('today').textContent = S.fmtLong(noon);
  const nextRise = S.riseSet('Moon', +1, selTime, 1), nextSet = S.riseSet('Moon', -1, selTime, 1);
  const moonLine = mAlt > 0 ? (nextSet ? 'up, sets '+S.fmtTime(nextSet) : 'up all night')
    : (n.moonSet && n.moonSet < selTime && n.moonSet > n.set ? 'set at '+S.fmtTime(n.moonSet) : nextRise && nextRise - selTime < 9*3600e3 ? 'rises '+S.fmtTime(nextRise) : 'down tonight');
  $('facts').innerHTML = `<div class="fact"><b>${S.fmtTime(n.set)}</b><span>Sunset</span></div><div class="fact"><b>${S.fmtTime(n.dark)}</b><span>Dark enough</span></div><div class="fact"><b>Moon ${Math.round(mo.frac*100)}%</b><span>${esc(moonLine)}</span></div>`;
  const rows = T.map(t => ({t, st: status(t, selTime)})).sort((a,b) => (b.st.ok - a.st.ok) || (a.t.lvl - b.t.lvl));
  const up = rows.filter(r => r.st.ok);
  $('uphead').textContent = up.length ? `Up at ${S.fmtTime(selTime)}: ${up.length} missions` : `Nothing easy at ${S.fmtTime(selTime)}`;
  $('uplist').innerHTML = up.map(({t,st}) => `<div class="item"><span class="patchico">${icon(t.icon, !!store.log[t.id])}</span><div><h3>${esc(t.name)}</h3><p>${esc(st.where)}${st.dim?' · a bit washed out by the Moon':''}</p>${store.log[t.id]?'<span class="got">Patch earned</span>':''}</div><button data-open="${t.id}">Go</button></div>`).join('') || '<p class="sub">Try a later time, or check Best nights.</p>';
  const later = rows.filter(r => !r.st.ok).map(r => `${r.t.name} (${r.st.why||'not up'})`);
  let note = '';
  if (n.shower) note += `<b>${esc(n.shower.name)} tonight.</b> ${esc(n.shower.note)} `;
  note += 'Not now: ' + esc(later.join(', ')) + '.';
  $('tonightnote').innerHTML = note;
  renderVerdict(n);
  const now = [+selTime, S.loc.lat, S.loc.lon].join();
  if (now !== drawnFor && follow && zoom > ZOOMED && picked) { const p = whereIs(picked); if (p.alt > 0) { viewAz = p.az; viewAlt = p.alt; clampView(figGeo()); } }
  drawnFor = now; renderJumps(); renderQuestions(); showPick();
  drawSky();
}


function renderVerdict(n){
  const v = verdict(n), box = $('verdict');
  box.className = 'verdict ' + v.k;
  let html = `<div class="vbig">${esc(v.big)}</div><p>${esc(v.line)}</p>`;
  if (v.cl) html += `<div class="hours">${v.cl.hs.map(h => `<span class="hr${h.c<=30?' clear':h.c>=70?' cloudy':''}"><b>${h.c}%</b>${hr12(h.h).replace(' ','\u00a0')}</span>`).join('')}</div>`;
  if (v.k === 'stay' || v.k === 'unknown') { const nc = nextClear(1); if (nc) html += `<p class="vnext">Next clear night: <b>${esc(S.fmtDay(S.katyTime(nc.y,nc.m,nc.d,12,0)))}</b> (${Math.round(clouds(nc.y,nc.m,nc.d).avg)}% clouds).</p>`; }
  html += `<p class="small">${wxFresh() ? 'Cloud forecast updated ' + esc(new Date(weather.updated).toLocaleString('en-US',{timeZone:S.tz,weekday:'short',hour:'numeric',minute:'2-digit'})) + ' (Open-Meteo).' : weather ? 'Cloud forecast is old. Check the weather service link on the Nights tab.' : 'Cloud forecast not loaded yet.'}</p>`;
  box.innerHTML = html;
}

// ---------- best nights ----------
const TAGTXT = {craters:'Moon craters', bright:'Bright full-ish moon', dark:'Dark sky', jupiter:'Jupiter by 9:30', saturn:'Saturn', meteors:'Meteor shower'};
function moonGlyph(m){ const k = Math.cos(m.phase*Math.PI/180), R = 11, lit = m.waxing ? 1 : -1;
  return `<svg viewBox="-13 -13 26 26" width="26" height="26" aria-label="Moon ${Math.round(m.frac*100)}%"><circle r="${R}" fill="var(--deep)" stroke="var(--dim)" stroke-width=".8"/><path d="M0 ${-R} A${R} ${R} 0 0 ${lit>0?1:0} 0 ${R} A${Math.abs(k*R).toFixed(2)} ${R} 0 0 ${(k>0)===(lit>0)?0:1} 0 ${-R}Z" fill="var(--gold)"/></svg>`; }
function nightWhy(n){
  const out = [];
  if (n.shower) out.push(`${n.shower.name} meteor shower: ${n.shower.rate}.`);
  if (n.tags.includes('craters')) out.push(`${S.moonName(n.moon)} (${Math.round(n.moon.frac*100)}%) up in the evening: great craters.`);
  if (n.tags.includes('dark')) { const ms = n.moonSet && n.moonSet > n.set && n.moonSet < S.katyTime(n.y,n.m,n.d,23,59) ? ', sets '+S.fmtTime(n.moonSet) : '';
    out.push(`Moon out of the way${ms}: best for the Orion Nebula and Pleiades.`); }
  else if (!n.moonEvening && n.moonRise && n.moonRise > n.set) out.push(`${S.moonName(n.moon)} rises ${S.fmtTime(n.moonRise)}, so go out early for faint things.`);
  if (n.tags.includes('bright')) out.push(`Big bright moon (${Math.round(n.moon.frac*100)}%): great for the Moon itself, too bright for faint fuzzies.`);
  const sat = n.planets.find(p=>p.name==='Saturn'); if (sat) out.push(`Saturn ${S.compass(S.horizBody('Saturn', n.look).az)}, sets ${S.fmtTime(sat.set)}.`);
  const jup = n.planets.find(p=>p.name==='Jupiter'); if (jup) out.push(`Jupiter rises ${S.fmtTime(jup.rise)} in the east.`);
  return out;
}
function renderNights(){
  const list = S.nights(42, S.katyTime(eve.y,eve.m,eve.d,12,0));
  list.forEach(n => { const c = clouds(n.y,n.m,n.d); n.cl = c; if (c) n.score += c.good ? 3 : c.okHour ? 0 : -8; });
  const top = list.slice().sort((a,b) => b.score - a.score);
  // pick 3 distinct kinds: best overall, best craters, best dark, spread at least 2 days apart
  const picks = [];
  const add = n => { if (n && !(n.cl && !n.cl.good && !n.cl.okHour) && !picks.some(p => Math.abs(Date.UTC(p.y,p.m-1,p.d) - Date.UTC(n.y,n.m-1,n.d)) < 2.5*864e5)) picks.push(n); };
  // 0) the next night the cloud forecast says is clear
  add(list.find(n => n.cl && n.cl.good));
  // 1) a strong meteor shower in range
  add(top.find(n => n.shower && n.shower.strength >= 4));
  // 2) the NEXT half-moon run: closest to half lit, a Friday/Saturday wins if it is in the run
  const runStart = list.findIndex(n => n.tags.includes('craters') && n.moon.frac >= .35 && n.moon.frac <= .65 && !(n.cl && !n.cl.good));
  if (runStart >= 0) { const run = []; for (let i = runStart; i < list.length && list[i].moon.frac <= .65 && list[i].tags.includes('craters'); i++) run.push(list[i]);
    add(run.find(n => n.dow===5 || n.dow===6) || run.slice().sort((a,b) => Math.abs(a.moon.frac-.5) - Math.abs(b.moon.frac-.5))[0]); }
  // 3) the next dark night with Jupiter up by 9:30 (or any dark night)
  add(list.find(n => n.tags.includes('dark') && n.tags.includes('jupiter') && !picks.includes(n)) || list.find(n => n.tags.includes('dark') && !n.shower));
  top.forEach(n => { if (picks.length < 3) add(n); });
  picks.sort((a,b) => new Date(a.y,a.m-1,a.d) - new Date(b.y,b.m-1,b.d));
  const label = n => n.shower ? `${n.shower.name} night` : n.tags.includes('craters') ? 'Crater night' : n.tags.includes('dark') ? 'Dark-sky night' : n.tags.includes('bright') ? 'Moon night' : 'Saturn night';
  $('picks').innerHTML = picks.map(n => `<div class="pick" role="button" tabindex="0" data-night="${n.y}-${n.m}-${n.d}"><div class="sub">${label(n)}${n.cl?' · '+esc(n.cl.word)+' forecast':' · too far out for a cloud forecast'}</div><div class="when">${S.fmtDay(S.katyTime(n.y,n.m,n.d,12,0))}</div><ul>${nightWhy(n).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  const best = new Set(top.slice(0,8).map(n => n.y*1e4+n.m*100+n.d));
  $('nlist').innerHTML = list.map(n => `<button class="nrow${best.has(n.y*1e4+n.m*100+n.d)?' top':''}" data-night="${n.y}-${n.m}-${n.d}">${moonGlyph(n.moon)}<span class="d">${S.fmtDay(S.katyTime(n.y,n.m,n.d,12,0))}</span><span>${n.cl?`<span class="tag wx${n.cl.good?' ok':n.cl.okHour?'':' bad'}">${esc(n.cl.word)} ${Math.round(n.cl.avg)}%</span>`:''}${n.tags.map(t=>`<span class="tag">${TAGTXT[t]}</span>`).join('')}</span><span class="go">›</span></button>`).join('');
  window.__picks = picks.map(n => `${n.y}-${n.m}-${n.d}`);
}


// ---------- one night in detail: backyard or drive? ----------
function whereToGo(n){
  const faint = n.tags.includes('dark') || (n.shower && n.shower.strength >= 2);
  const brightMoon = n.moon.frac > .6 && (n.moonEvening || n.moonAlt11 > 0);
  const cl = clouds(n.y, n.m, n.d);
  const out = {home:'', go:[], why:''}, yard = atHome();
  if (cl && !cl.good && !cl.okHour) { out.home = `${yard?'Stay home':'Skip it'}: the cloud forecast says no.`; out.why = 'The parks nearby are under the same clouds, so driving won\u2019t help.'; return out; }
  if (brightMoon) { out.home = yard ? 'Your backyard is the best spot tonight.' : 'No need to drive: this spot is fine tonight.'; out.why = `A ${Math.round(n.moon.frac*100)}% moon lights up the sky everywhere, even at dark parks, so driving buys almost nothing. Enjoy the Moon and planets from ${yard?'home':'here'}.`; return out; }
  if (!faint) { out.home = yard ? 'Your backyard is the best spot tonight.' : 'No need to drive: this spot is fine tonight.'; out.why = 'Tonight\u2019s best targets (the Moon, Saturn, Jupiter, bright stars) look the same from the city as from a dark park.'; return out; }
  if (!yard && window.PLACES.some(p => km(S.loc, p) < 8)) { out.home = 'You\u2019re already at a dark spot.'; out.why = 'This is one of the darker skies around Houston, and there\u2019s no bright Moon. Give your eyes 20 minutes and go for the faint ones.'; return out; }
  out.home = `${yard?'Your backyard':'This spot'} works, but a darker sky is a lot better tonight.`;
  out.why = n.shower ? `Away from city lights you can see 2 to 3 times as many ${n.shower.name}.` : 'With no Moon, a darker park shows the Orion Nebula\u2019s glow, the Andromeda Galaxy and the Milky Way, which city light hides.';
  const sat = n.dow === 6;
  out.go = window.PLACES.filter(p => (!p.saturday || sat) && (yard || km(S.loc, p) < 200));
  return out;
}
function openNight(key){
  const [y,m,dd] = key.split('-').map(Number);
  const n = S.night(y,m,dd), cl = clouds(y,m,dd), v = verdict(n), w = whereToGo(n);
  const up = nightWhy(n);
  let h = `<h3 id="ntitle">${esc(S.fmtLong(S.katyTime(y,m,dd,12,0)))}</h3><p class="sub">Sunset ${esc(S.fmtTime(n.set))} · dark by ${esc(S.fmtTime(n.dark))} · ${esc(S.moonName(n.moon))} ${Math.round(n.moon.frac*100)}%</p>`;
  h += `<div class="verdict ${v.k}" style="margin-top:10px"><div class="vbig" style="font-size:24px">${esc(v.big)}</div><p>${esc(cl ? v.line : (weather && weather.hours.length && key > weather.hours[weather.hours.length-1][0].slice(0,10).replace(/-0/g,'-')) ? 'Too far out for a cloud forecast. The app knows about 7 days ahead.' : 'No cloud forecast for this night yet. Check the weather service link before you go.')}</p></div>`;
  h += `<h3>What\u2019s up</h3><ul class="nup">${up.map(x => `<li>${esc(x)}</li>`).join('') || '<li>Bright stars and Orion.</li>'}</ul>`;
  h += `<h3>${atHome()?'Backyard':'Stay here'} or drive?</h3><p><b>${esc(w.home)}</b> ${esc(w.why)}</p>`;
  if (w.go.length) h += w.go.map(p => `<div class="place"><b>${esc(p.name)}</b> <span class="small">${esc(p.town)} · ${atHome() ? esc(p.drive)+` · darkness ${p.bortle} vs your yard ${window.HOME.bortle}` : `about ${miles(km(S.loc,p))} miles ${way(S.loc,p)} of here · darkness ${p.bortle} (1 darkest, 9 city)`}</span><p>${esc(p.note)}</p><a href="${esc(p.url)}" target="_blank" rel="noopener">Park or event page</a></div>`).join('');
  if (n.dow === 6 && (atHome() || km(S.loc, window.PLACES.find(p => p.saturday)) < 200) && !w.go.some(p => p.saturday)) { const g = window.PLACES.find(p => p.saturday); h += `<p class="small">It\u2019s a Saturday: <a href="${esc(g.url)}" target="_blank" rel="noopener">George Observatory</a> has public stargazing with big telescopes (tickets ahead).</p>`; }
  $('nbody').innerHTML = h;
  $('nsheet').classList.add('on'); $('nsheet').querySelector('.box').scrollTop = 0; $('nclose').focus({preventScroll:true});
}

// ---------- targets ----------
function targetCard(t, full){
  const st = status(t, selTime);
  const got = store.log[t.id];
  return `<div class="hd"><span>${icon(t.icon, !!got, 64)}</span><div><h3 id="${full?'shtitle':''}">${esc(t.name)}</h3><div class="lvl">Level ${t.lvl}${t.eyesOnly?' · eyes only':''} · ${st.ok ? 'Up at '+S.fmtTime(selTime)+': '+esc(st.where) : 'Not at '+S.fmtTime(selTime)+': '+esc(st.why||'not up')}</div>${got?`<span class="got" style="color:var(--good);font-weight:800;font-size:13px">Patch earned ${esc(new Date(got.at).toLocaleDateString('en-US',{month:'short',day:'numeric'}))}</span>`:''}</div></div>
  <div class="pics">${t.photo ? `<figure><img src="${esc(t.photo)}" alt="Photo of ${esc(t.name)}" loading="lazy"><figcaption>${esc(t.cap||'')}. Photo: ${esc(t.credit||'NASA')}.</figcaption></figure>` : ''}<figure>${eyeView(t.icon)}<figcaption>${t.eyesOnly ? 'With your eyes' : 'In your telescope (about what a 70 mm scope shows)'}</figcaption></figure></div>
  <dl><dt>How to find it</dt><dd>${esc(t.tip)}${t.yardTip && atHome() ? ' '+esc(t.yardTip) : ''}</dd><dt>Eyepiece</dt><dd>${esc(t.eye)}</dd><dt>What you'll see</dt><dd>${esc(t.see)}</dd><dt>Cool fact</dt><dd>${esc(t.fact)}</dd><dt>Mission question</dt><dd>${esc(t.ask)}</dd></dl>`;
}
function renderTargets(){
  $('tlist').innerHTML = T.map(t => `<div class="tcard">${targetCard(t)}<div class="btnrow"><button data-open="${t.id}">${store.log[t.id]?'Open':'Found it?'}</button></div></div>`).join('');
}

// ---------- patches ----------
const RANKS = [[0,'Cadet'],[3,'Spotter'],[6,'Navigator'],[9,'Pilot'],[12,'Star Commander']];
function renderPatches(){
  const n = T.filter(t => store.log[t.id]).length;
  let ri = 0; RANKS.forEach((r,i) => { if (n >= r[0]) ri = i; });
  const nm = store.name ? store.name+', ' : '';
  $('rank').textContent = `${nm}${RANKS[ri][1]} · ${n} of ${T.length} patches`;
  $('rankbar').style.width = (n/T.length*100)+'%';
  $('ranknext').textContent = RANKS[ri+1] ? `${RANKS[ri+1][0]-n} more to become ${RANKS[ri+1][1]}.` : 'Every patch earned. Amazing work.';
  if (document.activeElement !== $('cadet')) $('cadet').value = store.name || '';
  $('pgrid').innerHTML = T.map(t => `<button class="patch${store.log[t.id]?' won':''}${justWon===t.id?' new':''}" data-open="${t.id}">${icon(t.icon, !!store.log[t.id])}${esc(t.name.replace(' (no telescope)',''))}</button>`).join('');
  const entries = Object.entries(store.log).sort((a,b) => b[1].at - a[1].at);
  $('log').innerHTML = entries.length ? entries.map(([id,e]) => { const t = T.find(x=>x.id===id); return `<li><time>${esc(new Date(e.at).toLocaleString('en-US',{timeZone:S.tz,month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</time><b>${esc(t?t.name:id)}</b>${e.note?': '+esc(e.note):''}</li>`; }).join('') : '<li class="sub">No patches yet. Your first one could be the Moon or Saturn.</li>';
  $('savewhere').textContent = db ? 'Saved to your Claude account, so it is here on any device.' : 'Saved on this device.';
  justWon = null;
}

// ---------- setup ----------
function renderSetup(){
  $('checks').innerHTML = window.CHECKLIST.map((c,i) => `<label class="check"><input type="checkbox" data-ck="${i}" ${store.checks[i]?'checked':''}><span><span style="font-weight:800">${esc(c.t)}</span><p>${esc(c.d)}</p></span></label>`).join('');
  $('aiming').innerHTML = window.AIMING.map(([h, steps]) => `<h3>${esc(h)}</h3><ol>${steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`).join('');
  const sc = store.scope;
  $('focal').value = sc.focal; $('aper').value = sc.aperture; $('eps').value = sc.eyepieces.join(', '); $('barlow').value = sc.barlow;
  renderCalc();
}
// ---------- the "Sky for..." bar and the place picker ----------
function renderSpot(){
  $('spotname').textContent = 'Sky for ' + (spot.kind === 'here' ? 'where you are' : spot.name.replace('Downtown','downtown'));
  const at = place.fix ? S.fmtTime(new Date(place.fix.at)) : '';
  const back = atHome() ? 'Showing your backyard.' : '';
  $('spotsub').textContent = place.mode === 'town' ? 'You picked this place.' : place.mode === 'home' ? 'You picked your backyard.'
    : !canLocate() ? 'This copy can\u2019t see your location. Tap Change.'
    : finding === 'asking' ? 'Finding you\u2026 tap Allow if your phone asks.'
    : finding === 'off' ? `Location is off. ${back} Tap Change.`
    : finding === 'lost' ? (spot.kind === 'here' ? `Near ${spot.name}, last found ${at}.` : `Couldn\u2019t find you. ${back} Tap Change.`)
    : spot.kind === 'here' ? `Near ${spot.name}, found ${at}.` : 'You\u2019re home.';
  const c = S.loc.lat.toFixed(2)+','+S.loc.lon.toFixed(2), us = S.loc.lat > 18 && S.loc.lat < 72 && S.loc.lon > -180 && S.loc.lon < -65;
  const nm = atHome() ? 'your backyard' : spot.kind === 'here' ? 'where you are' : spot.name;
  $('nightsub').textContent = `Picked from real Moon and planet positions for ${nm}, checked at 8 PM and 9:30 PM. The next 7 nights also use the cloud forecast, fetched fresh when you open the app.`;
  $('nlistsub').textContent = `Tap a night: is it worth going out, and is ${atHome() ? 'your backyard' : 'this'} the best spot?`;
  $('wxnote').innerHTML = 'Cloud check: ' + (us ? `<a href="https://forecast.weather.gov/MapClick.php?lat=${S.loc.lat.toFixed(2)}&amp;lon=${S.loc.lon.toFixed(2)}&amp;FcstType=graphical" target="_blank" rel="noopener">National Weather Service hourly sky cover for this spot</a>. ` : '') + `Under about 30% sky cover after dark is a go. <a href="https://clearoutside.com/forecast/${c.replace(',','/')}" target="_blank" rel="noopener">Clear Outside</a> shows low, middle and high clouds by the hour.`;
  $('footspot').textContent = nm;
}
function renderPicker(msg){
  $('pwhere').textContent = $('spotname').textContent + '. ' + $('spotsub').textContent;
  $('phere').hidden = !canLocate();
  $('psite').hidden = canLocate();
  $('pmine').hidden = spot.kind !== 'here';
  $('pforget').hidden = !place.home;
  $('pmsg').textContent = msg || (finding === 'off' && place.mode === 'auto' ? 'Your phone is blocking location for this page. In Chrome, tap the icon to the left of the web address, then Permissions, and turn Location on. Then tap Use where I am.' : '');
  $('ptown').value = place.mode === 'town' ? place.town : '';
}
// Redraw everything for the spot that applies now. fresh = also jump back to the current time.
function applySpot(fresh){
  const oldTz = S.tz, oldKey = spotKey();
  spot = pickSpot(); S.setLoc(spot);
  if (fresh || S.tz !== oldTz) { eve = evening(); selTime = defaultTime(); }
  if (spotKey() !== oldKey) { weather = cachedWeather(); $('nsheet').classList.remove('on'); fetchWeather(); }
  rerender();
}
function locate(){
  if (!canLocate()) { renderSpot(); return; }
  finding = 'asking'; renderSpot(); renderPicker();
  navigator.geolocation.getCurrentPosition(p => {
    const l = {lat:+p.coords.latitude.toFixed(2), lon:+p.coords.longitude.toFixed(2), at:Date.now()};
    finding = '';
    // small wobbles keep the same spot, so the forecast isn't fetched again for every block walked
    place.fix = okSpot(place.fix) && km(place.fix, l) < 1.5 ? Object.assign({}, place.fix, {at:l.at}) : l;
    savePlace(); if (place.mode === 'auto') applySpot(); renderPicker();
  }, e => { finding = e && e.code === 1 ? 'off' : 'lost'; if (place.mode === 'auto') applySpot(); renderPicker(); }, {timeout:20000, maximumAge:0});
}
function setMode(mode, town){ place.mode = mode; place.town = town || ''; savePlace(); applySpot(); renderPicker(); }
$('ptown').innerHTML = '<option value="">Choose a place</option>' + PICKS.map(t => `<option>${esc(t.name)}</option>`).join('');
const closePicker = () => { if (!$('psheet').classList.contains('on')) return; $('psheet').classList.remove('on'); $('spotbtn').focus({preventScroll:true}); };
const openPicker = () => { renderPicker(); $('psheet').classList.add('on'); $('pclose').focus({preventScroll:true}); };
$('spotbtn').onclick = openPicker; $('locopen').onclick = openPicker; $('pclose').onclick = closePicker;
$('psheet').addEventListener('click', e => { if (e.target === $('psheet')) closePicker(); });
$('phere').onclick = () => { setMode('auto'); locate(); };
$('phome').onclick = () => { setMode('home'); closePicker(); };
$('ptown').onchange = () => { if ($('ptown').value) { setMode('town', $('ptown').value); closePicker(); } };
$('pmine').onclick = () => { place.home = {lat:spot.lat, lon:spot.lon}; savePlace(); applySpot(); renderPicker('Saved. When you\u2019re here, the app shows your backyard.'); };
$('pforget').onclick = () => { place.home = null; savePlace(); applySpot(); renderPicker('Forgotten. The backyard is back to the built-in spot.'); };
function renderCalc(){
  const sc = store.scope, max = sc.aperture*2;
  const rows = [];
  sc.eyepieces.forEach(e => { rows.push([e+' mm', sc.focal/e]); if (sc.barlow>1) rows.push([e+' mm + '+sc.barlow+'x Barlow', sc.focal*sc.barlow/e]); });
  rows.sort((a,b) => a[1]-b[1]);
  const use = m => m > max ? 'Too much: blurry and dim' : m < 50 ? 'Finding things, Pleiades, Orion Nebula, whole Moon' : m < 110 ? 'Moon craters, Saturn’s rings, Jupiter’s moons' : 'Moon close-ups on very steady nights';
  $('eptable').innerHTML = `<thead><tr><th>Eyepiece</th><th class="n">Power</th><th>Use it for</th></tr></thead><tbody>${rows.map(([l,m]) => `<tr><td>${esc(l)}</td><td class="n">${Math.round(m)}x</td><td>${use(m)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="3" class="small">Most your telescope can really show: about ${max}x.</td></tr></tfoot>`;
}

// ---------- sheet ----------
let openId = null;
function openSheet(id){
  const t = T.find(x => x.id === id); if (!t) return;
  openId = id;
  $('shbody').innerHTML = targetCard(t, true);
  $('shnote').value = store.log[id] ? (store.log[id].note||'') : '';
  $('shfound').textContent = store.log[id] ? 'Save note' : 'We found it';
  $('shundo').hidden = !store.log[id];
  $('sheet').classList.add('on');
  $('sheet').querySelector('.box').scrollTop = 0;
  $('shfound').focus({preventScroll:true});
}
function closeSheet(){ $('sheet').classList.remove('on'); openId = null; }

// ---------- saving ----------
async function persist(id){
  saveLocal();
  if (!db) return;
  try {
    if (id && store.log[id]) await db.collection('log').doc(id).set({at:store.log[id].at, note:store.log[id].note||''});
    else if (id) await db.collection('log').doc(id).delete();
    else await db.collection('cfg').doc('main').set({name:store.name||'', scope:store.scope});
  } catch(e) { console.warn('save failed', e && e.message); }
}

// ---------- routing ----------
const VIEWS = ['tonight','nights','targets','patches','setup'];
function route(){
  renderSpot();
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'tonight';
  VIEWS.forEach(x => $('v-'+x).classList.toggle('on', x===v));
  document.querySelectorAll('nav a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href')==='#'+v ? 'page' : 'false'));
  if (v==='tonight') renderTonight(); if (v==='nights') renderNights(); if (v==='targets') renderTargets(); if (v==='patches') renderPatches(); if (v==='setup') renderSetup();
}
function rerender(){ route(); }

// ---------- events ----------
document.addEventListener('click', e => {
  if (e.target.closest('[data-aim]')) { e.preventDefault(); location.hash = '#setup'; setTimeout(() => $('aimhead').scrollIntoView(), 60); return; }
  const o = e.target.closest('[data-open]'); if (o) { openSheet(o.dataset.open); return; }
  const nb = e.target.closest('[data-night]'); if (nb) { openNight(nb.dataset.night); return; }
  const tb = e.target.closest('#times button'); if (tb) { selTime = new Date(+tb.dataset.t); renderTonight(); return; }
});
$('shclose').onclick = closeSheet;
$('sheet').addEventListener('click', e => { if (e.target === $('sheet')) closeSheet(); });
document.addEventListener('keydown', e => { if (e.key==='Escape') { if (openId) closeSheet(); $('nsheet').classList.remove('on'); closePicker(); } if ((e.key==='Enter'||e.key===' ') && e.target.dataset && e.target.dataset.night && e.target.tagName!=='BUTTON') { e.preventDefault(); openNight(e.target.dataset.night); } });
$('nclose').onclick = () => $('nsheet').classList.remove('on');
$('nsheet').addEventListener('click', e => { if (e.target === $('nsheet')) $('nsheet').classList.remove('on'); });
$('shfound').onclick = () => {
  const id = openId; const isNew = !store.log[id];
  store.log[id] = {at: isNew ? Date.now() : store.log[id].at, note: $('shnote').value.trim().slice(0,200)};
  if (isNew) justWon = id;
  persist(id); closeSheet();
  if (isNew) location.hash = '#patches';
  rerender();
};
$('shundo').onclick = () => { const id = openId; delete store.log[id]; persist(id); closeSheet(); rerender(); };
const applyMode = () => { document.body.classList.toggle('indoor', !!store.indoor); $('red').setAttribute('aria-pressed', !!store.indoor); $('red').textContent = store.indoor ? 'Red light (outside)' : 'Indoor colors'; };
$('red').onclick = () => { store.indoor = !store.indoor; applyMode(); saveLocal(); drawSky(); };
$('cadet').addEventListener('change', () => { store.name = $('cadet').value.trim().slice(0,24); persist(); renderPatches(); });
$('checks').addEventListener('change', e => { const i = e.target.dataset.ck; if (i==null) return; store.checks[i] = e.target.checked; saveLocal(); });
$('resetchecks').onclick = () => { store.checks = {}; saveLocal(); renderSetup(); };
['focal','aper','eps','barlow'].forEach(id => $(id).addEventListener('input', () => {
  const f = +$('focal').value, a = +$('aper').value, b = +$('barlow').value;
  const eps = $('eps').value.split(/[,\s]+/).map(Number).filter(x => x>=2 && x<=60);
  if (f>=200 && f<=3000) store.scope.focal = f; if (a>=40 && a<=300) store.scope.aperture = a; if (b>=0 && b<=5) store.scope.barlow = b; if (eps.length) store.scope.eyepieces = eps;
  renderCalc(); clearTimeout(window.__st); window.__st = setTimeout(() => persist(), 800);
}));
window.addEventListener('hashchange', route);
// ---------- spin the sky ----------
{
  const fig = $('skyfig'); let raf = 0, moved = 0, pinch = 0; const pts = new Map();
  const draw = () => { fig.style.touchAction = zoom > ZOOMED ? 'none' : ''; if (!raf) raf = requestAnimationFrame(() => { raf = 0; drawSky(); }); };
  const loose = () => { follow = false; if (jumpAt >= 0) { jumpAt = -1; renderJumps(); } }; // the person moved the sky themselves
  const spin = d => { loose(); viewAz = ((viewAz + d) % 360 + 360) % 360; draw(); };
  const local = e => { const b = fig.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  // almost zoomed out counts as zoomed out, so the page scrolls again
  const settle = () => { if (zoom <= ZOOMED && !pts.size) { zoom = 1; clampView(figGeo()); draw(); } };
  let wheelT = 0, tapAt = 0, tapXY = [0, 0];
  const step = f => { if (f > 1 && zoom === 1) { const p = aimPoint(); if (p) { viewAz = p.az; zoom = 1.001; viewAlt = p.alt; } } zoomBy(f); if (f > 1 && zoom < 1.6) viewAlt = Math.max(viewAlt, 0); draw(); settle(); };
  fig.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; if (!pts.size) moved = 0; pts.set(e.pointerId, local(e)); fig.setPointerCapture(e.pointerId); fig.classList.add('drag'); pinch = 0; });
  fig.addEventListener('pointermove', e => { const was = pts.get(e.pointerId); if (!was) return; const q = local(e); pts.set(e.pointerId, q);
    if (pts.size >= 2) { moved = 99; const [a, b] = [...pts.values()], d = Math.max(20, Math.hypot(a[0]-b[0], a[1]-b[1])); if (pinch) { loose(); zoomBy(d/pinch, (a[0]+b[0])/2, (a[1]+b[1])/2); } pinch = d; draw(); return; }
    moved += Math.hypot(q[0]-was[0], q[1]-was[1]); if (moved > 6) { loose(); pan(q[0]-was[0], q[1]-was[1]); draw(); } });
  const end = e => { const q = pts.get(e.pointerId); if (!q) return; pts.delete(e.pointerId); pinch = 0; if (!pts.size) { fig.classList.remove('drag'); settle(); if (e.type === 'pointerup' && moved <= 6) { if (Date.now() - tapAt < 320 && Math.hypot(q[0]-tapXY[0], q[1]-tapXY[1]) < 30) { tapAt = 0; if (picked) { if (jumpAt >= 0 && picked.kind !== 'jump') { jumpAt = -1; renderJumps(); } } if (picked) flyTo(whereIs(picked), zoom*2); else zoomBy(2, q[0], q[1]); draw(); } else { tapAt = Date.now(); tapXY = q; tapSky(q[0], q[1]); } } } };
  fig.addEventListener('pointerup', end); fig.addEventListener('pointercancel', end);
  fig.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey) { const q = local(e); zoomBy(Math.exp(-e.deltaY*.01), q[0], q[1]); draw(); clearTimeout(wheelT); wheelT = setTimeout(settle, 250); } else spin((Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.25 / zoom); }, {passive:false});
  fig.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = {ArrowLeft:() => spin(-15/zoom), ArrowRight:() => spin(15/zoom), ArrowUp:() => { if (zoom > 1) { pan(0, 40); draw(); } }, ArrowDown:() => { if (zoom > 1) { pan(0, -40); draw(); } }, '+':() => step(1.6), '=':() => step(1.6), '-':() => step(1/1.6), '0':() => step(1/ZMAX)}[e.key]; if (k) { k(); e.preventDefault(); } });
  $('zin').onclick = () => step(1.6); $('zout').onclick = () => step(1/1.6); $('zall').onclick = () => { picked = null; jumpAt = -1; showPick(); renderJumps(); step(1/ZMAX); };
  $('jumps').addEventListener('click', e => { const b = e.target.closest('[data-jump]'); if (!b) return; jumpAt = +b.dataset.jump; follow = true; const j = window.JUMPS[jumpAt], s = jumpSpot(j); picked = typeof j[1] === 'string' ? {kind:'body', id:j[1]} : {kind:'jump', id:jumpAt}; showPick(); flyTo(s.p, s.z); document.querySelectorAll('#jumps button').forEach(x => x.setAttribute('aria-pressed', x === b)); fig.style.touchAction = 'none'; });
  document.querySelectorAll('[data-face]').forEach(b => b.addEventListener('click', () => { loose(); picked = null; showPick(); viewAz = +b.dataset.face; zoom = 1; clampView(figGeo()); fig.style.touchAction = ''; drawSky(); }));
  $('turnl').onclick = () => spin(-45/zoom); $('turnr').onclick = () => spin(45/zoom);
}


// ---------- clouds straight from Open-Meteo (free, no key) when the page is allowed to reach it ----------
// The family website can; a claude.ai page can't, so there the forecast comes from the db copy below.
async function fetchWeather(){
  const key = spotKey();
  if (weather && weather.direct && Date.now() - Date.parse(weather.updated) < 3600e3) return; // fetched in the last hour
  try {
    const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + S.loc.lat.toFixed(2) + '&longitude=' + S.loc.lon.toFixed(2) +
      '&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,precipitation_probability&forecast_days=8&timezone=' + encodeURIComponent(S.tz);
    const r = await fetch(u, {cache:'no-store'}); if (!r.ok) return;
    const d = (await r.json()).hourly; if (!d || !Array.isArray(d.time)) return;
    const K = ['cloud_cover','cloud_cover_low','cloud_cover_mid','cloud_cover_high','precipitation_probability'];
    const hours = [];
    d.time.forEach((t, i) => { if (+t.slice(11,13) >= 17) hours.push([t].concat(K.map(k => String(Math.round((d[k]||[])[i]||0))))); });
    if (hours.length < 3 || key !== spotKey()) return; // moved to another spot while this was loading
    weather = {updated:new Date().toISOString(), spot:key, hours, direct:true};
    try { localStorage.setItem(LS+'.wx', JSON.stringify(weather)); } catch(e){}
    rerender();
  } catch(e) { /* blocked or offline: keep the last forecast */ }
}

// ---------- start ----------
applyMode();
ro.observe($('sky'));
route();
// test hook for the critic
window.__sp = {store, tap:tapSky, get eve(){ return eve; }, get spot(){ return spot; }, get weather(){ return weather; }, setTime: d => { selTime = d; renderTonight(); }, face: az => { viewAz = az; drawSky(); }, get zoom(){ return zoom; }, get hits(){ return hits; }, get named(){ return named; }, get picked(){ return picked; }, setWeather: w => { weather = w; rerender(); }, status, T};

fetchWeather();
if (place.mode === 'auto') locate();
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') { hiddenAt = Date.now(); return; }
  // back after a while (say, opened at home and looked at again downtown): move to now, and find the phone again
  if (hiddenAt && Date.now() - hiddenAt > 10*60e3) { applySpot(true); if (place.mode === 'auto' && finding !== 'off') locate(); }
  fetchWeather();
});

// cloud save (Claude account) when available
(async () => {
  try {
    if (!window.claude || !window.claude.use) return;
    const d = await window.claude.use('db'); if (!d) return;
    const [logSnap, cfgSnap] = await Promise.all([d.collection('log').get(), d.collection('cfg').doc('main').get()]);
    if (logSnap.metadata && logSnap.metadata.fromCache && !logSnap.docs.length) { db = d; return; }
    db = d;
    const local = store.log; const merged = {};
    logSnap.docs.forEach(s => { const v = s.data(); merged[s.id] = {at:v.at, note:v.note||''}; });
    // keep any patch earned on this device before cloud loaded, and push it up
    // first sync only: if the cloud log is empty, move this device's patches up. After that the cloud wins,
    // so a patch taken off on one phone doesn't come back from another.
    if (!logSnap.docs.length) Object.keys(local).forEach(id => { merged[id] = local[id]; d.collection('log').doc(id).set(local[id]).catch(()=>{}); });
    store.log = merged;
    if (cfgSnap.exists) { const c = cfgSnap.data(); if (c.name) store.name = c.name; if (c.scope) store.scope = Object.assign({}, window.SCOPE_DEFAULT, c.scope); }
    if (atHome() && !place.home && !(weather && weather.direct)) try { const ws = await d.collection('weather').doc('home').get(); if (ws.exists) { const w = ws.data(); if (w && Array.isArray(w.hours)) { weather = {updated:w.updated, spot:spotKey(), hours:w.hours.map(h => Array.isArray(h) ? h : String(h).split(','))}; try { localStorage.setItem(LS+'.wx', JSON.stringify(weather)); } catch(e){} } } } catch(e) {}
    saveLocal(); rerender();
  } catch(e) { console.warn('cloud save unavailable', e && e.message); }
})();
}
