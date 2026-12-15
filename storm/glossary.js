(function(){
'use strict';
if(window.HQ_GLOSS)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const syn=window.speechSynthesis||null,Utt=window.SpeechSynthesisUtterance||null;
let O={data:{},teks:[],subs:[]},E=[],RX={},F={q:'',sub:'',unit:'',all:false};
const month=()=>{try{if(O.month)return O.month()}catch(e){}return(new Date().getMonth()+5)%12};
const nowUnit=t=>{const w=t&&t.when,m=month();return Array.isArray(w)&&m>=w[0]&&m<=w[1]};
const showEs=()=>!window.HQ_PREFS||!!HQ_PREFS.get().es;
const rate=()=>window.HQ_PREFS?HQ_PREFS.rate():1;
let fake=null; // the tests can pretend the device has other voices
function voices(lang){try{const all=fake||(syn?syn.getVoices():[]);return all.filter(v=>new RegExp('^'+lang+'(-|_|$)','i').test(v.lang))}catch(e){return[]}}
function esVoice(){const v=voices('es');return v.find(x=>/es[-_](MX|US|419|CO|AR|CL|PE)/i.test(x.lang))||v[0]||null}
function say(text,lang){if(!syn||!Utt)return;try{if(window.SV&&SV.stop)SV.stop();syn.cancel();const u=new Utt(text);u.rate=rate();
    let v=null;if(lang==='es'){v=esVoice();if(!v)return}else{const en=voices('en');v=en.find(x=>/en[-_]US/i.test(x.lang))||en[0]||null}
    u.lang=v?v.lang:'en-US';window.__glSaid={text,lang:u.lang,rate:u.rate};try{if(v&&!fake)u.voice=v}catch(e){}
    syn.speak(u)}catch(e){}}

const CSS=`
.gl-w{text-decoration:underline dotted;text-decoration-thickness:2px;text-underline-offset:3px;cursor:help;border-radius:4px}
.gl-w:hover,.gl-w:focus-visible{background:rgba(255,255,255,.12);outline:none}
.gl-here{display:inline-flex;align-items:center;min-height:44px;margin:10px 0 0;padding:6px 14px;border-radius:999px;border:2px solid var(--teal,#35c2b4);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:15px;cursor:pointer}
#glPop{position:fixed;z-index:10045;left:8px;top:8px;width:min(360px,calc(100vw - 16px));background:var(--panel,#152634);color:var(--ink,#eef4fb);border:2px solid var(--teal,#35c2b4);border-radius:16px;padding:12px 14px;box-shadow:0 12px 30px rgba(0,0,0,.55);font:500 17px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
#glPop[hidden]{display:none}#glPop b.w{font-size:21px}#glPop .es{margin-top:8px;padding-top:8px;border-top:2px dashed var(--line,#2c4760)}
#glPop .row,.gl-card .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#glPop button,.gl-card button{min-height:46px;padding:6px 14px;border-radius:12px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);color:inherit;font:inherit;font-weight:700;cursor:pointer}
.gl-tools{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1.4fr);gap:10px;margin-top:12px}
.gl-tools input,.gl-tools select{min-height:50px;width:100%;font:inherit;font-size:17px;border-radius:12px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);color:var(--ink,#eef4fb);padding:8px 12px}
@media(max-width:700px){.gl-tools{grid-template-columns:minmax(0,1fr)}}
.gl-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:12px;margin-top:14px}
.gl-card{background:var(--panel,#152634);border:2px solid var(--line,#2c4760);border-radius:16px;padding:12px 14px;font-size:17px;line-height:1.45}
.gl-card .w{font-size:22px;font-weight:800}.gl-card .u{font-size:14px;font-weight:700;color:var(--dim,#a8bccf)}
.gl-card .es{margin-top:8px;padding-top:8px;border-top:2px dashed var(--line,#2c4760)}.gl-card .es .w{font-size:19px}
.gl-count{color:var(--dim,#a8bccf);margin-top:10px;font-size:15px}
.gl-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.gl-pill{min-height:46px;padding:6px 16px;border-radius:999px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);color:inherit;font:inherit;font-weight:800;font-size:16px;cursor:pointer}
.gl-pill.sel{border-color:var(--yel,#ffc83d);box-shadow:inset 0 0 0 2px var(--yel,#ffc83d)}
`;
function css(){if(document.getElementById('glCss'))return;const s=document.createElement('style');s.id='glCss';s.textContent=CSS;document.head.appendChild(s)}
function build(){E=[];const T={};O.teks.forEach(t=>T[t.id]=t);
  Object.keys(O.data||{}).forEach(id=>{const t=T[id];if(!t)return;(O.data[id]||[]).forEach(r=>{E.push({i:E.length,w:r[0],d:r[1],es:r[2],des:r[3],alt:r[4]||'',unit:id,sub:t.sub,code:t.code,uname:t.name,now:nowUnit(t)})})});
  RX={};const q=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  O.subs.forEach(s=>{const list=[];E.filter(e=>e.sub===s.id).forEach(e=>{[e.w].concat(e.alt?e.alt.split('|'):[]).forEach(f=>{f=f.trim();if(f)list.push([f.toLowerCase(),e.i])})});
    list.sort((a,b)=>b[0].length-a[0].length);
    if(list.length)RX[s.id]={re:new RegExp('(^|[^A-Za-z0-9])('+list.map(x=>q(x[0])+(/[a-z]$/.test(x[0])?'(?:s|es)?':'')).join('|')+')(?![A-Za-z0-9])','i'),list}})}
function find(w){w=String(w||'').toLowerCase();return E.find(e=>e.w.toLowerCase()===w||(e.alt&&e.alt.toLowerCase().split('|').includes(w)))||null}
function lookup(sub,hit){hit=hit.toLowerCase();const L=(RX[sub]||{}).list||[];
  for(const [f,i] of L)if(hit===f||hit===f+'s'||hit===f+'es')return E[i];return null}

const SKIP='button,a,svg,textarea,input,select,h1,h2,.gl-w,.rd-bar,.lz-kick,.lz-words,.lz-tools,.lz-pad,.lz-acts,.lz-door,.lz-dots,table,figure,[data-noglos]';
function decorate(box){const sub=box.getAttribute('data-gloss'),R=RX[sub];box.setAttribute('data-gldone','1');if(!R)return;
  const seen={},tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT),nodes=[];let n;
  while((n=tw.nextNode())){if(n.data.trim().length<3||n.parentElement.closest(SKIP))continue;nodes.push(n)}
  for(let node of nodes){let guard=0;
    while(node&&guard++<6){const m=R.re.exec(node.data);if(!m)break;const e=lookup(sub,m[2]);const start=m.index+m[1].length;
      if(!e||seen[e.i]){ /* already shown once on this screen: look further along the same text */
        const rest=node.splitText(start+m[2].length);node=rest;continue}
      seen[e.i]=1;const mid=node.splitText(start),rest=mid.splitText(m[2].length);
      const s=document.createElement('span');s.className='gl-w';s.dataset.gl=e.i;s.title='Tap for the meaning'; // not focusable on purpose: a drag that starts on a focusable word would not select text for the highlighter
      mid.parentNode.insertBefore(s,mid);s.appendChild(mid);node=rest}}
  const n2=box.querySelectorAll('.gl-w').length;if(n2&&!box.querySelector('.gl-here')){const b=document.createElement('button');b.type='button';b.className='gl-here';b.textContent=`📖 Words on this page (${n2})`;b.setAttribute('aria-label','Words on this page: '+n2+' with a meaning');box.appendChild(b)}}
function scan(){css();document.querySelectorAll('[data-gloss]:not([data-gldone])').forEach(decorate)}

function pop(){let d=document.getElementById('glPop');if(!d){d=document.createElement('div');d.id='glPop';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-label','Word meaning');document.body.appendChild(d);
    d.setAttribute('data-padscope','1');
    d.addEventListener('click',ev=>{const b=ev.target.closest('[data-gla]');if(!b)return;const a=b.dataset.gla,e=E[+d.dataset.i];if(a!=='w'&&a!=='x'&&!e)return;
      if(a==='w'){const el=popA&&popA.closest?(popA.closest('[data-gloss]')||document).querySelector(`.gl-w[data-gl="${+b.dataset.i}"]`):null,w=E[+b.dataset.i];if(w&&el){try{el.scrollIntoView({block:'center'})}catch(x){}openPop(w,el.getBoundingClientRect(),el)}return}
      if(a==='x')closePop();if(a==='en')say(e.w+'. '+e.d,'en');if(a==='es')say(e.es+'. '+e.des,'es');if(a==='all'){closePop();F={q:e.w,sub:'',unit:'',all:true};if(O.open)O.open()}})}return d}
function closePop(){const d=document.getElementById('glPop');if(d)d.hidden=true}
function cardBody(e){const es=showEs();return`<div><b class="w">${esc(e.w)}</b></div><div>${esc(e.d)}</div>${es?`<div class="es" lang="es"><b class="w">${esc(e.es)}</b><div>${esc(e.des)}</div></div>`:''}`}
function sayBtns(e,attr){const es=showEs()&&!!esVoice();return`${syn&&Utt?`<button type="button" ${attr}="en" aria-label="Read ${esc(e.w)} aloud in English">🔊 English</button>`:''}${es?`<button type="button" ${attr}="es" aria-label="Leer ${esc(e.es)} en español">🔊 Español</button>`:''}`}
let popY=0,popA=null;
function gone(el){return !el||!el.isConnected||!el.getClientRects().length}
function openPop(e,rect,el){const d=pop();d.dataset.i=e.i;popY=window.scrollY;popA=el||null;
  d.innerHTML=`${cardBody(e)}<div class="row">${sayBtns(e,'data-gla')}<button type="button" data-gla="all">📖 Glossary</button><button type="button" data-gla="x" aria-label="Close" style="margin-left:auto">✖</button></div>`;
  d.hidden=false;place(d,rect,el);const f=d.querySelector('button');if(f&&document.documentElement.classList.contains('hq-pad'))try{f.focus({preventScroll:true})}catch(x){}}
function place(d,rect,el){d.style.width='';const z=d.getBoundingClientRect().width/(d.offsetWidth||1)||1,vw=document.documentElement.clientWidth/z,vh=window.innerHeight/z;
  d.style.width=Math.max(160,Math.min(360,vw-16))+'px';/* body zoom (text size) scales the box, so fit it in zoomed px */
  const w=d.offsetWidth,h=d.offsetHeight;
  const blk=el&&el.closest?el.closest('[data-rp],p,li,.lz-big,.sent'):null,br=blk?blk.getBoundingClientRect():rect;
  let x=(rect.left+rect.width/2)/z-w/2,y=br.bottom/z+8;if(y+h>vh-8){y=br.top/z-h-8;if(y<8){y=rect.bottom/z+8;if(y+h>vh-8)y=Math.max(8,rect.top/z-h-8)}}
  d.style.left=Math.max(8,Math.min(vw-w-8,x))+'px';d.style.top=y+'px'}
function openList(btn){const box=btn.closest('[data-gloss]');if(!box)return;const d=pop(),ws=Array.from(box.querySelectorAll('.gl-w')).map(x=>E[+x.dataset.gl]).filter(Boolean);
  d.dataset.i='';popY=window.scrollY;popA=btn;
  d.innerHTML=`<div><b class="w">Words on this page</b></div><div>Pick a word to see what it means.</div><div class="row">${ws.map(e=>`<button type="button" data-gla="w" data-i="${e.i}">${esc(e.w)}</button>`).join('')}</div><div class="row"><button type="button" data-gla="x" style="margin-left:auto">✖ Close</button></div>`;
  d.hidden=false;place(d,btn.getBoundingClientRect(),null);const f=d.querySelector('button');if(f)try{f.focus({preventScroll:true})}catch(x){}}

const hasNow=()=>E.some(e=>e.now);
const scoped=()=>!F.all&&!F.unit&&!F.q.trim()&&hasNow();
function shown(){const q=F.q.trim().toLowerCase(),sc=scoped();return E.filter(e=>(!sc||e.now)&&(!F.sub||e.sub===F.sub)&&(!F.unit||e.unit===F.unit)&&(!q||e.w.toLowerCase().includes(q)||e.es.toLowerCase().includes(q)||e.d.toLowerCase().includes(q)||(showEs()&&e.des.toLowerCase().includes(q))))
  .sort((a,b)=>a.w.localeCompare(b.w,'en',{sensitivity:'base'}))}
function listHtml(){const L=shown();return`<p class="gl-count" id="glCount" role="status">${L.length} word${L.length===1?'':'s'}${scoped()?' for this month':''}</p><div class="gl-list">${L.map(e=>`<div class="gl-card" data-i="${e.i}"><div class="u">${esc((O.subs.find(s=>s.id===e.sub)||{}).name||'')} · ${esc(e.uname)}</div>${cardBody(e)}<div class="row">${sayBtns(e,'data-gls')}</div></div>`).join('')||'<p>No word matches. Try a shorter search.</p>'}</div>`}
function page(root){css();const units=O.teks.filter(t=>O.data[t.id]&&(!F.sub||t.sub===F.sub));if(F.unit&&!units.some(u=>u.id===F.unit))F.unit='';
  root.innerHTML=`<div id="glPage"><h2>📖 Glossary</h2><p class="dim">The key words for your units${showEs()?', in English and Spanish':''}. Tap 🔊 to hear a word and its meaning.</p>
   <div class="gl-pills">${hasNow()?`<button type="button" class="gl-pill${F.all?'':' sel'}" data-glf="now" aria-pressed="${!F.all}">${F.all?'':'✓ '}This month's words</button><button type="button" class="gl-pill${F.all?' sel':''}" data-glf="all" aria-pressed="${!!F.all}">${F.all?'✓ ':''}All words</button>`:''}${window.HQ_PREFS?`<button type="button" class="gl-pill${showEs()?' sel':''}" data-glf="es" aria-pressed="${showEs()}" id="glEs">${showEs()?'✓ ':''}Español</button>`:''}</div>
   <div class="gl-tools"><input id="glQ" type="search" placeholder="Search for a word..." aria-label="Search the glossary" value="${esc(F.q)}" autocomplete="off">
    <select id="glSub" aria-label="Subject"><option value="">All subjects</option>${O.subs.filter(s=>E.some(e=>e.sub===s.id)).map(s=>`<option value="${esc(s.id)}"${F.sub===s.id?' selected':''}>${esc(s.name)}</option>`).join('')}</select>
    <select id="glUnit" aria-label="Unit"><option value="">All units</option>${units.map(u=>`<option value="${esc(u.id)}"${F.unit===u.id?' selected':''}>${esc(u.name)}</option>`).join('')}</select></div>
   <div id="glOut">${listHtml()}</div></div>`;
  const out=root.querySelector('#glOut');
  root.querySelectorAll('[data-glf]').forEach(b=>b.onclick=()=>{const a=b.dataset.glf;if(a==='es'){try{HQ_PREFS.set('es',showEs()?0:1)}catch(e){}}else{F.all=a==='all';if(!F.all){F.unit='';F.q=''}}page(root)});
  root.querySelector('#glQ').oninput=ev=>{F.q=ev.target.value;out.innerHTML=listHtml()};
  root.querySelector('#glSub').onchange=ev=>{F.sub=ev.target.value;F.unit='';page(root)};
  root.querySelector('#glUnit').onchange=ev=>{F.unit=ev.target.value;out.innerHTML=listHtml()};
  out.onclick=ev=>{const b=ev.target.closest('[data-gls]');if(!b)return;const e=E[+b.closest('.gl-card').dataset.i];if(!e)return;
    if(b.dataset.gls==='en')say(e.w+'. '+e.d,'en');else say(e.es+'. '+e.des,'es')}}

function init(o){O=Object.assign(O,o||{});build();css();
  document.addEventListener('click',ev=>{const t=ev.target;if(!t||!t.closest)return;if(t.closest('#glPop')||!t.isConnected)return; /* not connected: a popup button that redrew the popup */
    const hb=t.closest('.gl-here');if(hb){ev.preventDefault();openList(hb);return}
    const w=t.closest('.gl-w');if(w){const e=E[+w.dataset.gl];if(e){ev.preventDefault();openPop(e,w.getBoundingClientRect(),w)}return}closePop()});
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closePop();
    if((ev.key==='Enter'||ev.key===' ')&&ev.target&&ev.target.classList&&ev.target.classList.contains('gl-w')){ev.preventDefault();const e=E[+ev.target.dataset.gl];if(e)openPop(e,ev.target.getBoundingClientRect(),ev.target)}});
  window.addEventListener('scroll',()=>{if(Math.abs(window.scrollY-popY)>60)closePop()},{passive:true});
  new MutationObserver(()=>{if(document.querySelector('[data-gloss]:not([data-gldone])'))scan();const d=document.getElementById('glPop');if(d&&!d.hidden&&gone(popA))closePop()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
  try{if(syn&&syn.addEventListener)syn.addEventListener('voiceschanged',()=>{const r=document.getElementById('glPage');if(r&&r.parentElement)page(r.parentElement)})}catch(e){}
  scan()}
window.HQ_GLOSS={init,page,scan,find,entries:()=>E.slice(),hasSpanishVoice:()=>!!esVoice(),filter:f=>{Object.assign(F,f||{})},get scoped(){return scoped()},
  _fakeVoices(list){fake=list}};
})();
