(function(){
'use strict';
const WORLDS=[
  {id:'hollow',nm:'Hollow House',tag:'Ghost mysteries in a gothic manor',col:'#9b7bd1',
   pitch:'An old manor on a hill has been shut for a hundred years, and the ghosts who live there each lost something. You get the keys.',
   build:'Restore the manor room by room: the library, the conservatory, the music room, the attic observatory. You choose the wallpaper, candles, furniture and portraits.',
   collect:'Curiosities for your cabinet: real minerals, moths, fossils and meteorites, each with a field-guide page. Plus every ghost\'s story, one clue at a time.',
   learn:'Lessons and missions earn keys and candles. Hidden-object rooms hide clues, and every case is cracked with something you learned (a ratio, a map, a wave).',
   moment:'Tonight in the music room: find the 6 hidden notes, then figure out which ghost wrote the song.',
   art:'hollow'},
  {id:'ink',nm:'Ink & Shadow',tag:'Make your own gothic manga',col:'#ff4f87',
   pitch:'You are a new manga artist at a tiny midnight studio. Your first series is about to go to print, and you write it.',
   build:'Your own manga, page by page: pick panels, characters, poses, faces, speech bubbles and backgrounds, and write the words. Print or save each chapter.',
   collect:'Characters (each with a backstory you unlock), ink styles, screentones, backgrounds and story twists. Rare ones come from Star Checks.',
   learn:'Each cleared mission earns ink and pages. English skills unlock better dialogue and twists; science and social studies unlock new settings for your story.',
   moment:'Chapter 1: your heroine opens a door she shouldn\'t. You choose what\'s behind it, then draw the page.',
   art:'ink'},
  {id:'atelier',nm:'Nightshade Atelier',tag:'Run a gothic fashion house',col:'#35c2b4',
   pitch:'You inherit a dusty fashion house on a foggy street. Clients start knocking at midnight with strange requests.',
   build:'Design looks for clients (a vampire violinist, a ghost bride, a stage magician), then build runway shows with lights, music and a set.',
   collect:'Fabrics, lace, boots, jewelry, veils and makeup in gothic, Victorian, punk and soft styles, plus your clients and their stories.',
   learn:'Lessons pay for fabric and thread. Math sets your prices and budgets; English writes your show notes; science powers the stage lights.',
   moment:'A client wants an outfit "for a funeral that\'s actually a party." You have 120 gems of fabric. Go.',
   art:'atelier'}];
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let O={wallet:()=>({}),save:()=>{}};
function pick(){const w=O.wallet()||{};return w.worldPick&&typeof w.worldPick==='object'?w.worldPick:null}
function setPick(p){const w=O.wallet()||{};w.worldPick={first:p.first||'',second:p.second||'',wish:String(p.wish||'').slice(0,800),d:Date.now()};O.save(w)}
function byId(id){return WORLDS.find(x=>x.id===id)||{id:'',nm:'a world that changed',tag:'',pitch:''}} // a renamed or dropped world in an old save never breaks the page (Dec 5 review)
const ART={
  hollow:`<svg viewBox="0 0 320 180" role="img" aria-label="A gothic manor on a hill under a full moon"><rect width="320" height="180" fill="#120a1c"/><circle cx="250" cy="44" r="24" fill="#efe4d0"/><circle cx="242" cy="40" r="4" fill="#d8ccb6"/>
    <path d="M0 150 Q80 120 160 128 T320 140 V180 H0Z" fill="#1d1328"/>
    <g fill="#2a1b3a" stroke="#4d3566"><path d="M90 128 V78 L118 52 L146 78 V128Z"/><path d="M146 128 V92 H210 V128Z"/><path d="M146 92 L178 66 L210 92Z"/><path d="M200 128 V60 L212 40 L224 60 V128Z"/></g>
    <g fill="#ffd166"><rect x="108" y="86" width="8" height="12"/><rect x="122" y="86" width="8" height="12" opacity=".4"/><rect x="160" y="100" width="8" height="12"/><rect x="186" y="100" width="8" height="12" opacity=".3"/><rect x="208" y="70" width="6" height="10"/></g>
    <g class="ghost" opacity=".75"><path d="M52 96 q12 -26 24 0 v18 l-4 -4 -4 4 -4 -4 -4 4 -4 -4 -4 4z" fill="#e8f0ff"/><circle cx="60" cy="96" r="2" fill="#120a1c"/><circle cx="68" cy="96" r="2" fill="#120a1c"/></g>
    <path d="M30 150 V136 M26 140 H34 M280 152 V138 M276 142 H284" stroke="#4d3566" stroke-width="3"/></svg>`,
  ink:`<svg viewBox="0 0 320 180" role="img" aria-label="Three manga panels in black, white and pink"><rect width="320" height="180" fill="#f4efe8"/>
    <g stroke="#111" stroke-width="3" fill="#fff"><rect x="10" y="10" width="140" height="90"/><rect x="158" y="10" width="152" height="60"/><rect x="158" y="78" width="152" height="92"/><rect x="10" y="108" width="140" height="62"/></g>
    <g stroke="#111" stroke-width="1" opacity=".35">${Array.from({length:14},(_,i)=>`<line x1="${158+i*11}" y1="10" x2="${158+i*11-30}" y2="70"/>`).join('')}</g>
    <circle cx="80" cy="60" r="22" fill="#fff" stroke="#111" stroke-width="3"/><path d="M58 56 q22 -34 44 0 q-6 -8 -22 -8 q-16 0 -22 8z" fill="#111"/><path d="M58 58 l-6 30 l10 -10 M102 58 l6 30 l-10 -10" fill="#111"/>
    <ellipse cx="72" cy="64" rx="4" ry="6" fill="#111"/><ellipse cx="88" cy="64" rx="4" ry="6" fill="#111"/><circle cx="73" cy="62" r="1.6" fill="#fff"/><circle cx="89" cy="62" r="1.6" fill="#fff"/>
    <path d="M190 120 q40 -30 80 0" stroke="#111" stroke-width="3" fill="none"/><rect x="214" y="96" width="32" height="56" rx="3" fill="#111"/><circle cx="240" cy="126" r="2.5" fill="#ff4f87"/>
    <path d="M24 122 h100 a10 10 0 0 1 10 10 v14 a10 10 0 0 1 -10 10 h-70 l-12 10 v-10 h-18 a10 10 0 0 1 -10 -10 v-14 a10 10 0 0 1 10 -10z" fill="#fff" stroke="#111" stroke-width="2"/>
    <text x="74" y="144" text-anchor="middle" font-family="system-ui" font-weight="800" font-size="13" fill="#111">Don't open it…</text>
    <text x="234" y="48" text-anchor="middle" font-family="Lilita One,system-ui" font-size="24" fill="#ff4f87">KREEE</text></svg>`,
  atelier:`<svg viewBox="0 0 320 180" role="img" aria-label="A dress form in a gown under a chandelier"><rect width="320" height="180" fill="#0f1a1f"/>
    <path d="M0 0 H320 V24 Q240 40 160 28 Q80 40 0 24Z" fill="#2c1438"/>
    <g stroke="#ffd166" stroke-width="2" fill="none"><path d="M160 24 V40"/><path d="M130 48 Q160 64 190 48"/><path d="M140 48 v8 M160 54 v8 M180 48 v8"/></g><g fill="#ffd166"><circle cx="140" cy="60" r="3"/><circle cx="160" cy="66" r="3"/><circle cx="180" cy="60" r="3"/></g>
    <path d="M160 70 q-14 0 -16 14 l-6 26 q22 8 44 0 l-6 -26 q-2 -14 -16 -14z" fill="#151515"/><path d="M138 110 q22 8 44 0 l26 56 H112z" fill="#1c1c1c"/>
    <path d="M140 116 q20 10 40 0 M132 132 q28 12 56 0 M124 148 q36 14 72 0" stroke="#35c2b4" stroke-width="2" fill="none" opacity=".8"/><path d="M146 78 l14 14 l14 -14" stroke="#9b1736" stroke-width="3" fill="none"/>
    <rect x="156" y="166" width="8" height="10" fill="#555"/><g fill="#35c2b4" opacity=".6"><path d="M40 160 l8 -40 8 40z"/><path d="M262 160 l8 -50 8 50z"/></g></svg>`};
function card(x,p){const r=p&&p.first===x.id?1:p&&p.second===x.id?2:0;
  return`<div class="wcard" style="border-color:${x.col}"><div class="wart">${ART[x.art]}</div>
   <h3 style="color:${x.col}">${esc(x.nm)}</h3><p class="dim" style="margin:2px 0 8px"><b>${esc(x.tag)}</b></p><p>${esc(x.pitch)}</p>
   <p><b>You build:</b> ${esc(x.build)}</p><p><b>You collect:</b> ${esc(x.collect)}</p><p><b>How lessons help:</b> ${esc(x.learn)}</p>
   <p class="wmoment">“${esc(x.moment)}”</p>
   <div class="wbtns"><button class="btn${r===1?' pri':''}" data-wfirst="${x.id}" aria-pressed="${r===1}">${r===1?'★ My #1':'Make this my #1'}</button><button class="btn${r===2?' pri':''}" data-wsecond="${x.id}" aria-pressed="${r===2}">${r===2?'My #2 ✓':'My #2'}</button></div></div>`}
function kidHtml(){const p=pick()||{};
  return`<style>.wgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:14px}
   .wcard{background:var(--panel);border:2px solid;border-radius:18px;padding:14px;display:flex;flex-direction:column}.wcard p{margin:6px 0}
   .wart{border-radius:12px;overflow:hidden;aspect-ratio:16/9;margin-bottom:10px}.wart svg{width:100%;height:100%;display:block}
   .wmoment{font-style:italic;color:#ffd6e6;border-left:3px solid var(--line);padding-left:10px}
   .wbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:10px}
   .ghost{animation:gh 3s ease-in-out infinite alternate}@keyframes gh{from{transform:translateY(0)}to{transform:translateY(-8px)}}</style>
  <h2>🗝️ Pick the next world</h2>
  <p>Dad wants to build you a world inside Spotlight HQ: somewhere you build something that's yours and collect things you actually want, the way Captain chases storms. There are three ideas. <b>You choose which one gets built first.</b></p>
  <div class="wgrid">${WORLDS.map(x=>card(x,p)).join('')}</div>
  <div class="panel" style="margin-top:16px"><h3>What would make it cooler?</h3><p class="dim">Anything: a character, a style, a creepy room, music, something you'd collect. Dad reads this.</p>
   <textarea id="wWish" style="width:100%;min-height:80px;padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:#120818;color:inherit;font:inherit">${esc(p.wish||'')}</textarea>
   <div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap"><button class="btn pri" id="wSend">Send my pick to Dad</button><span id="wMsg" class="dim" role="status">${p.first?'Your #1: '+esc(byId(p.first).nm)+(p.second?' · #2: '+esc(byId(p.second).nm):''):''}</span></div></div>`}
function wireKid(root,redraw){const cur=Object.assign({first:'',second:'',wish:''},pick()||{});
  const save=()=>{cur.wish=(root.querySelector('#wWish')||{}).value||cur.wish;setPick(cur)};
  root.querySelectorAll('[data-wfirst]').forEach(b=>b.onclick=()=>{cur.first=b.dataset.wfirst;if(cur.second===cur.first)cur.second='';save();redraw()});
  root.querySelectorAll('[data-wsecond]').forEach(b=>b.onclick=()=>{cur.second=b.dataset.wsecond;if(cur.first===cur.second)cur.first='';save();redraw()});
  root.querySelector('#wSend').onclick=()=>{save();const m=root.querySelector('#wMsg');m.textContent=cur.first?'Sent! Dad will see your pick.':'Saved. Pick your #1 so Dad knows what to build.'}}
function parentHtml(){const p=pick();return`<div class="panel" id="wParent"><h3>🗝️ Her pick for the next world</h3>${p&&(p.first||p.wish)?
  `<p>#1: <b>${p.first?esc(byId(p.first).nm):'—'}</b> · #2: <b>${p.second?esc(byId(p.second).nm):'—'}</b></p>${p.wish?`<p><b>What would make it cooler:</b> ${esc(p.wish)}</p>`:''}<p class="dim">Updated ${esc(new Date(p.d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</p>`
  :'<p class="dim">She hasn\'t picked yet. It\'s the 🗝️ button on her home screen.</p>'}</div>`}
window.HQ_WORLDS={init(o){O=Object.assign(O,o||{})},kidHtml,wireKid,parentHtml,picked:()=>{const p=pick();return!!(p&&p.first)},WORLDS};
})();
