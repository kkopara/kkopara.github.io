(function(){
'use strict';
if(window.HQ_PREFS)return;
const DEF={rate:0.95,size:0,font:0,hc:0,calm:'auto',es:0,look:''};
const okRate=r=>r>=0.6&&r<=1.4,step=r=>Math.round(r*20)/20; // steps of 0.05, so 0.95 can be kept
function voiceRate(){try{const v=JSON.parse(localStorage.getItem('zhq-voice'));const r=v&&+v.rate;return okRate(r)?step(r):null}catch(e){return null}}
const SIZES=[1,1.1,1.2,1.3],SIZE_NAMES=['Normal','Large','Larger','Largest'];
const LITE=!!(document.currentScript&&document.currentScript.hasAttribute('data-lite'));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function wal(){try{return window.HQ&&HQ.wallet?HQ.wallet():null}catch(e){return null}}
function clean(s){const o=Object.assign({},DEF);if(!s||typeof s!=='object'||Array.isArray(s))s={};
  const r=+s.rate;if(okRate(r))o.rate=step(r);else if(window.SV){const v=voiceRate();if(v!=null)o.rate=v}
  const z=Math.round(+s.size);if(z>=0&&z<SIZES.length)o.size=z;
  o.font=s.font?1:0;o.hc=s.hc?1:0;o.es=s.es===1||s.es===true?1:0;o.look=typeof s.look==='string'&&/^[a-z]{0,12}$/.test(s.look)?s.look:'';
  o.calm=s.calm===1||s.calm===true?1:s.calm===0||s.calm===false?0:'auto';return o}
function get(){const w=wal();return clean(w&&w.settings)}
function sysCalm(){try{return!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function calm(){const c=get().calm;return c==='auto'?sysCalm():!!c}
function set(k,v){if(!(k in DEF))return;const w=wal();if(!w)return;
  const s=(w.settings&&typeof w.settings==='object'&&!Array.isArray(w.settings))?w.settings:{};s[k]=v;
  w.settings=Object.assign({},s,stored(clean(s),s));try{HQ.saveWallet(w)}catch(e){}apply();
  try{document.dispatchEvent(new CustomEvent('hq-prefs',{detail:{key:k}}))}catch(e){}}
function stored(c,s){const o={};for(const k in s)if(k in DEF)o[k]=c[k];return o}

const FONT='Verdana,"Atkinson Hyperlegible","Lexend","Trebuchet MS",Tahoma,"DejaVu Sans",system-ui,sans-serif';
const CSS=`
html.hq-easy body,html.hq-easy button,html.hq-easy input,html.hq-easy textarea,html.hq-easy select{font-family:${FONT}!important;letter-spacing:.03em;word-spacing:.14em}
html.hq-easy h1,html.hq-easy h2,html.hq-easy h3,html.hq-easy h4,html.hq-easy .disp{font-family:${FONT}!important;font-weight:800!important;letter-spacing:.01em!important;word-spacing:.1em}
html.hq-easy p,html.hq-easy li{line-height:1.7}
html.hq-calm *,html.hq-calm *::before,html.hq-calm *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
${LITE?'':`html.hq-s1 body{zoom:${SIZES[1]}}html.hq-s2 body{zoom:${SIZES[2]}}html.hq-s3 body{zoom:${SIZES[3]}}
@media(max-width:600px){header.top .wrap{gap:8px}header.top .coins>.dim{display:none}header.top .coins{padding-right:12px}
html.hq-s2 .ticket,html.hq-s3 .ticket{grid-template-columns:52px minmax(0,1fr)}html.hq-s2 .ticket .pay,html.hq-s3 .ticket .pay{grid-column:2;text-align:left;white-space:normal}html.hq-s2 .ticket .pay br,html.hq-s3 .ticket .pay br{display:none}}
html.hq-hc{--bg:#000;--panel:#000;--panel2:#141414;--line:#fff;--ink:#fff;--dim:#f2f2f2;--yel:#ffe45c;--grn:#7dffa0;--red:#ff9a9d;--teal:#6ff0e2;--org:#ffa24a;--math:#ffb07a;--read:#a8ceff;--sci:#6ff0e2;--ss:#ffb3c0;--lab:#dcb8ff;--lib:#ffd08a}
html.hq-hc body{background:#000;color:#fff}
html.hq-hc body *:not(svg):not(svg *){background-image:none!important;text-shadow:none!important}
html.hq-hc header.top{background:#000!important;border-bottom:2px solid #fff}
html.hq-hc .btn,html.hq-hc .mcard,html.hq-hc .wing,html.hq-hc .ticket,html.hq-hc .panel,html.hq-hc .lz-card,html.hq-hc .lz-c,html.hq-hc .choice,html.hq-hc .qbox,html.hq-hc .lzrow,html.hq-hc .lzchip,html.hq-hc .bonus,html.hq-hc .coins,html.hq-hc .chase,html.hq-hc .backstage{background-color:#000!important;color:#fff!important;border:2px solid #fff!important;box-shadow:none!important}
html.hq-hc .btn.pri,html.hq-hc .lz-door button.pri{background-color:#ffe45c!important;color:#000!important;border-color:#ffe45c!important}
html.hq-hc .btn.pri *,html.hq-hc .lz-door button.pri *{color:#000!important}
html.hq-hc .tag{background-color:#000!important;color:#fff!important;outline:1px solid #fff}
html.hq-hc .ticket .ic{background:#fff!important;color:#000!important}
html.hq-hc .ticket.done,html.hq-hc .bonus.got{border-color:#7dffa0!important}
html.hq-hc .dim,html.hq-hc small,html.hq-hc .meta,html.hq-hc .lockline{color:#f2f2f2!important}
html.hq-hc .passage{background:#fff!important;color:#000!important}html.hq-hc .passage *{color:#000!important}
html.hq-hc a{color:#ffe45c}
html.hq-hc :focus-visible{outline:4px solid #ffe45c!important;outline-offset:2px}
html.hq-hc .btn.pri .sch-n,html.hq-hc .sch-n{background:#000!important;color:#fff!important;outline:2px solid #fff}
html.hq-hc .pf-b[aria-pressed=true]{background:#ffe45c!important;color:#000!important}`}
.pf{max-width:820px}
.pf-row{background:var(--panel,#152634);border:2px solid var(--line,#2c4760);border-radius:16px;padding:14px 16px;margin-top:14px}
.pf-row h3{font-size:22px;margin:0 0 4px}.pf-row p{margin:0 0 10px;color:var(--dim,#a8bccf);font-size:16px}
.pf-opts{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.pf-b{min-height:52px;min-width:64px;padding:8px 16px;border-radius:14px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);color:inherit;font:inherit;font-weight:800;cursor:pointer}
.pf-b[aria-pressed=true]{border-color:var(--yel,#ffc83d);background:var(--yel,#ffc83d);color:#1a1200}
.pf-b[aria-pressed=true]::before{content:'✓ '}
.pf-b[aria-pressed=false]{opacity:.82}
.pf-range{flex:1 1 200px;min-width:160px;height:44px;accent-color:var(--yel,#ffc83d);-webkit-appearance:none;appearance:none;background:transparent}
.pf-range::-webkit-slider-runnable-track{height:10px;border-radius:6px;background:var(--line,#2c4760)}
.pf-range::-moz-range-track{height:10px;border-radius:6px;background:var(--line,#2c4760)}
.pf-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:30px;height:30px;margin-top:-10px;border-radius:50%;background:var(--yel,#ffc83d);border:3px solid #1a1200}
.pf-range::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:var(--yel,#ffc83d);border:3px solid #1a1200}
.pf-val{font-weight:800;font-size:20px;min-width:3.2em;text-align:center;font-variant-numeric:tabular-nums}
.pf-demo{font-size:17px;line-height:1.5;background:var(--panel2,#1b3043);border-radius:12px;padding:10px 14px;margin-top:10px}
`;
function css(){if(document.getElementById('pfCss'))return;const s=document.createElement('style');s.id='pfCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s)}
let moved=false;
function migrate(){if(moved||LITE||!window.SV)return;moved=true;const w=wal();if(!w)return;const s=w.settings;
  if(s&&typeof s==='object'&&!Array.isArray(s)&&okRate(+s.rate))return;const v=voiceRate();if(v==null||v===DEF.rate)return;
  w.settings=Object.assign({},s&&typeof s==='object'&&!Array.isArray(s)?s:{},{rate:v});try{HQ.saveWallet(w)}catch(e){}}
function apply(){css();migrate();const p=get(),c=document.documentElement.classList,w=wal(),s=w&&w.settings;
  for(let i=1;i<SIZES.length;i++)c.toggle('hq-s'+i,!LITE&&p.size===i);
  c.toggle('hq-easy',!!p.font);c.toggle('hq-hc',!LITE&&!!p.hc);c.toggle('hq-calm',calm());
  [...c].filter(x=>x.indexOf('hq-look-')===0).forEach(x=>c.remove(x));if(p.look&&!LITE)c.add('hq-look-'+p.look);
  try{if(window.SV&&SV.setRate&&s&&typeof s==='object'&&okRate(+s.rate))SV.setRate(p.rate)}catch(e){}}

const fmtRate=v=>(Math.round(v*100)/100).toFixed(2).replace(/0$/,'');
function page(root,o){o=o||{};const p=get(),W=o.words||{};
  const tog=(k,on)=>`<button type="button" class="pf-b" data-pf="${k}" data-v="1" aria-pressed="${on?'true':'false'}">On</button><button type="button" class="pf-b" data-pf="${k}" data-v="0" aria-pressed="${on?'false':'true'}">Off</button>`;
  const looks=Array.isArray(W.looks)&&W.looks.length>1?W.looks:null;
  root.innerHTML=`<div class="pf" id="pfPage"><h2>⚙️ Settings</h2><p class="dim">${esc(W.lead||'Make your HQ fit you. Your choices are saved with your progress.')}</p>
  <div class="pf-row"><h3>🔊 Read-aloud speed</h3><p>How fast the voice reads to you. Slide left for slower, right for faster.</p>
   <div class="pf-opts"><span aria-hidden="true">🐢</span><input class="pf-range" id="pfRate" type="range" min="0.6" max="1.4" step="0.05" value="${p.rate}" aria-label="Read-aloud speed"><span aria-hidden="true">🐇</span><span class="pf-val" id="pfRateVal">${fmtRate(p.rate)}×</span><button type="button" class="pf-b" id="pfTry">Try it</button></div></div>
  <div class="pf-row"><h3>🔠 Text size</h3><p>Make everything on the screen bigger.</p>
   <div class="pf-opts" role="group" aria-label="Text size">${SIZE_NAMES.map((n,i)=>`<button type="button" class="pf-b" data-pf="size" data-v="${i}" aria-pressed="${p.size===i?'true':'false'}"><span style="font-size:${15+i*4}px">A</span> ${n}</button>`).join('')}</div></div>
  <div class="pf-row"><h3>🔤 Easier-to-read letters</h3><p>Wider letters with more space between letters, words and lines.</p>
   <div class="pf-opts" role="group" aria-label="Easier-to-read letters">${tog('font',p.font)}</div><div class="pf-demo">The quick wind rolled in over the bright, dry plains.</div></div>
  <div class="pf-row"><h3>🌓 High contrast</h3><p>Black background, white words and bright borders. Easier to see in a bright room or on a TV.</p>
   <div class="pf-opts" role="group" aria-label="High contrast">${tog('hc',p.hc)}</div></div>
  <div class="pf-row"><h3>🧘 Calm screen</h3><p>Turns off moving and fading effects.${p.calm==='auto'?(sysCalm()?' Your device asks for less motion, so this starts on.':' It follows your device until you choose.'):''}</p>
   <div class="pf-opts" role="group" aria-label="Calm screen"><button type="button" class="pf-b" data-pf="calm" data-v="auto" aria-pressed="${p.calm==='auto'}">Auto</button><button type="button" class="pf-b" data-pf="calm" data-v="1" aria-pressed="${p.calm===1}">On</button><button type="button" class="pf-b" data-pf="calm" data-v="0" aria-pressed="${p.calm===0}">Off</button></div></div>
  <div class="pf-row"><h3>🇪🇸 Spanish in the glossary</h3><p>Show each glossary word and its meaning in Spanish too.</p>
   <div class="pf-opts" role="group" aria-label="Spanish in the glossary">${tog('es',p.es)}</div></div>
  ${looks?`<div class="pf-row" id="pfLook"><h3>🎭 ${esc(W.lookTitle||'Look')}</h3><p>${esc(W.lookSub||'Pick the look of your HQ.')}</p>
   <div class="pf-opts" role="group" aria-label="Look">${looks.map(l=>`<button type="button" class="pf-b" data-pf="look" data-v="${esc(l.id)}" aria-pressed="${p.look===l.id}">${esc(l.name)}</button>`).join('')}</div></div>`:''}</div>`;
  const redraw=()=>{const y=window.scrollY;page(root,o);window.scrollTo(0,y)};
  root.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{const k=b.dataset.pf,v=b.dataset.v;set(k,k==='look'||v==='auto'?v:+v);redraw()});
  const r=root.querySelector('#pfRate');
  r.oninput=()=>{root.querySelector('#pfRateVal').textContent=fmtRate(+r.value)+'×'};
  r.onchange=()=>set('rate',+r.value);
  root.querySelector('#pfTry').onclick=()=>{if(+r.value!==get().rate)set('rate',+r.value);if(o.speak)o.speak(W.tryIt||'This is how fast I will read to you.')}}

window.HQ_PREFS={DEF,SIZES,get,set,apply,calm,rate:()=>get().rate,page,lite:LITE};
apply();
try{if(window.matchMedia)matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',apply)}catch(e){}
window.addEventListener('storage',apply);
})();
