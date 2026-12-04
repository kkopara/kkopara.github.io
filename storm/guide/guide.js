(function(){
'use strict';
const E=window.FG_ENTRIES||{},MAP=window.FG_MAP||{};
const me=document.currentScript&&document.currentScript.src||'';
const BASE=me?me.replace(/[^/]*$/,''):'guide/';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function key(id){return E[id]?id:MAP[id]&&E[MAP[id]]?MAP[id]:null}
const css=`
#fgWrap{position:fixed;inset:0;z-index:10000;background:rgba(5,10,16,.82);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:18px 12px;-webkit-overflow-scrolling:touch}
#fgWrap *{box-sizing:border-box}
.fg{width:min(760px,100%);background:#13202d;color:#eef4fb;border:2px solid #ffc83d;border-radius:20px;overflow:hidden;font:17px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.6)}
.fg h2{font:400 32px/1.1 "Lilita One",system-ui,sans-serif;margin:0;color:#ffc83d}
.fg h3{font:400 22px/1.1 "Lilita One",system-ui,sans-serif;margin:16px 0 6px;color:#9fd0ff}
.fg .bar{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:12px 14px;background:#0e1822}
.fg .bar .tag{font-size:13px;font-weight:800;color:#a8bccf;letter-spacing:.5px;text-transform:uppercase}
.fg button{font:inherit;font-weight:700;color:inherit;cursor:pointer;min-height:44px;padding:8px 14px;border-radius:12px;border:2px solid #2c4760;background:#1b3043}
.fg button:hover{border-color:#a8bccf}.fg button:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}
.fg figure{margin:0;background:#000}.fg figure img{display:block;width:100%;max-height:56vh;object-fit:contain;background:#000}
.fg figcaption{padding:8px 14px;font-size:14px;color:#c9d6e8;background:#0e1822}.fg figcaption small{display:block;color:#8ea3b8;font-size:12px;margin-top:2px}
.fg .body{padding:6px 16px 18px}
.fg ol{margin:0;padding-left:0;list-style:none;counter-reset:s}.fg ol li{counter-increment:s;position:relative;padding:6px 0 6px 40px}
.fg ol li::before{content:counter(s);position:absolute;left:0;top:5px;width:30px;height:30px;border-radius:50%;background:#ffc83d;color:#2a1a00;font-weight:900;display:grid;place-items:center;font-size:16px}
.fg ul{margin:0;padding-left:20px}.fg ul li{margin:4px 0}
.fg .diff{background:#1b3043;border-left:4px solid #9fd0ff;border-radius:8px;padding:8px 12px;margin-top:12px}
.fg .safe{background:#3a1d06;border:2px solid #ff7a1a;border-radius:12px;padding:10px 12px;margin-top:14px}.fg .safe b{color:#ffb070}
.fg .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.fg .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;padding:14px}
.fg .tile{padding:0;overflow:hidden;text-align:left;display:flex;flex-direction:column}
.fg .tile img{width:100%;height:96px;object-fit:cover;display:block;background:#000}.fg .tile span{padding:6px 8px;font-size:15px}
[data-card]:not(.locked),[data-guide]{cursor:pointer}
[data-card]:not(.locked)::after,[data-guide]::after{content:"📖 Tap to learn more";display:block;margin-top:6px;font-size:13px;font-weight:800;color:#ffc83d;text-align:center}
@media(max-width:520px){.fg h2{font-size:26px}.fg .body{padding:4px 12px 14px}}
@media (prefers-reduced-motion:reduce){#fgWrap *{transition:none!important}}`;
function addCss(){if(document.getElementById('fgCss'))return;const s=document.createElement('style');s.id='fgCss';s.textContent=css;document.head.appendChild(s)}
let last=null,fromList=false;
function speak(t){try{if(window.SV)SV.say(t)}catch(e){}}
function hush(){try{if(window.SV)SV.stop()}catch(e){}}
function wrap(){addCss();let w=document.getElementById('fgWrap');
  if(!w){w=document.createElement('div');w.id='fgWrap';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label','Storm Field Guide');
    w.addEventListener('click',e=>{if(e.target===w)close()});document.body.appendChild(w)}
  return w}
function open(id,list){
  const k=key(id);if(!k)return false;const x=E[k];fromList=!!list;
  if(!document.getElementById('fgWrap'))last=document.activeElement;
  const w=wrap();
  w.innerHTML=`<div class="fg"><div class="bar"><span class="tag">Storm Field Guide</span><button type="button" data-fg="close" aria-label="Close">✕ Close</button></div>
   <figure><img src="${esc(BASE+'img/'+x.photo+'.jpg')}" alt="${esc(x.cap)}" loading="eager"><figcaption>${esc(x.cap)}<small>Photo: ${esc(x.credit)}</small></figcaption></figure>
   <div class="body"><h2 style="margin-top:12px">${esc(x.title)}</h2>
    <h3>How it works</h3><ol>${x.how.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
    ${x.diff?`<div class="diff">${esc(x.diff)}</div>`:''}
    <h3>By the numbers</h3><ul>${x.nums.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>
    <div class="safe"><b>Stay safe:</b> ${esc(x.safe)}</div>
    <div class="acts"><button type="button" data-fg="say">🔊 Read it to me</button>${fromList?'<button type="button" data-fg="list">◀ All cards</button>':''}<button type="button" data-fg="close">Done</button></div></div></div>`;
  w.querySelectorAll('[data-fg]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const a=b.dataset.fg;
    if(a==='close')close();else if(a==='list')openList();
    else if(a==='say')speak(x.title+'. How it works. '+x.how.join(' ')+(x.diff?' '+x.diff:'')+' By the numbers. '+x.nums.join(' ')+' Stay safe. '+x.safe)});
  w.scrollTop=0;const c=w.querySelector('[data-fg="close"]');if(c)c.focus();return true}
function openList(){
  if(!document.getElementById('fgWrap'))last=document.activeElement;
  const w=wrap();hush();
  w.innerHTML=`<div class="fg"><div class="bar"><span class="tag">Storm Field Guide</span><button type="button" data-fg="close">✕ Close</button></div>
   <div class="body" style="padding-bottom:0"><h2 style="margin-top:12px">Storm Field Guide</h2><p style="margin:6px 0 0;color:#a8bccf">Real photos and how each storm works. Tap one to read it.</p></div>
   <div class="grid">${Object.keys(E).map(k=>`<button type="button" class="tile" data-fgo="${esc(k)}"><img src="${esc(BASE+'img/'+E[k].photo+'.jpg')}" alt="" loading="lazy"><span>${esc(E[k].title)}</span></button>`).join('')}</div></div>`;
  w.querySelector('[data-fg="close"]').onclick=close;
  w.querySelectorAll('[data-fgo]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();open(b.dataset.fgo,true)});
  w.scrollTop=0;w.querySelector('[data-fg="close"]').focus()}
function close(){hush();const w=document.getElementById('fgWrap');if(w)w.remove();try{last&&last.focus&&last.focus()}catch(e){}last=null}
function isOpen(){return!!document.getElementById('fgWrap')}
document.addEventListener('click',e=>{if(isOpen())return;
  const c=e.target.closest&&e.target.closest('[data-card]:not(.locked),[data-guide]');if(!c)return;
  const id=c.dataset.guide||c.dataset.card;if(key(id)){e.preventDefault();open(id)}});
document.addEventListener('keydown',e=>{if(isOpen()&&e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}},true);
addCss();
window.FG={open,openList,close,isOpen,key,base:BASE};
})();
