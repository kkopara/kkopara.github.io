(function(){
'use strict';
if(window.HQ_READER)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const COLORS=[['Yellow','rgba(255,214,10,.42)','#ffd60a'],['Green','rgba(72,219,130,.40)','#48db82'],['Pink','rgba(255,110,180,.42)','#ff6eb4']];
const MAX=400,WARN=360;
const col=c=>{c=Math.round(+c)||0;return c>=0&&c<COLORS.length?c:0}; // a colour number from the save, kept in range
let O={title:d=>d,open:()=>{}},pen=false,flash=null,barOpen=null,tipOpen=false;
const when=d=>{try{return new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric'})}catch(e){return''}};
function marks(){try{const w=HQ.wallet(),r=w.reader;return r&&Array.isArray(r.marks)?r.marks.filter(m=>m&&m.doc&&m.p!=null):[]}catch(e){return[]}}
function write(fn){const w=HQ.wallet();if(!w.reader||typeof w.reader!=='object'||!Array.isArray(w.reader.marks))w.reader={v:1,marks:[]};
  const before=w.reader.marks.map(m=>m&&m.id);fn(w.reader.marks);const now=new Set(w.reader.marks.map(m=>m&&m.id)),dead=before.filter(id=>id&&!now.has(id)).map(String);
  if(dead.length)w.reader.del=(Array.isArray(w.reader.del)?w.reader.del:[]).filter(x=>typeof x==='string'&&dead.indexOf(x)<0).concat(dead).slice(-60);
  w.reader.marks=trimMarks(w.reader.marks);HQ.saveWallet(w)}
function trimMarks(a){if(a.length<=MAX)return a;let over=a.length-MAX;const plain=m=>!m||!m.n;
  const out=a.filter(m=>{if(over>0&&plain(m)){over--;return false}return true});return over>0?out.slice(over):out}
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const CSS=`
.rd-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0 0;font-size:15px;min-width:0}
.rd-bar button{flex:0 0 auto;min-width:44px;min-height:44px;padding:6px 12px;border-radius:999px;border:2px solid var(--line,#2c4760);background:transparent;color:inherit;font:inherit;font-weight:700;font-size:15px;cursor:pointer;white-space:nowrap}
.rd-bar button[aria-pressed=true]{background:#ffd60a;border-color:#ffd60a;color:#1a1200}
.rd-bar.shut button:not([data-rd=fold]){display:none}
.rd-tip{flex:1 1 100%;color:var(--dim,#a8bccf);font-size:15px;margin:6px 0 0}.rd-tip[hidden]{display:none}
.passage .rd-tip{color:#6b6250}
@media(max-width:600px){.rd-bar button{padding:6px 10px}.rd-bar .rd-l{display:none}.rd-bar button[data-rd=pen] .rd-l,.rd-bar.shut .rd-l{display:inline}}
.passage .rd-bar{margin:0 0 8px}.passage .rd-bar button{border-color:#b9a26e;color:#1d2328}.passage .rd-bar .rd-tip{color:#6b6250}
mark.rd-h{color:inherit;border-radius:4px;padding:1px 0;cursor:pointer;box-decoration-break:clone;-webkit-box-decoration-break:clone}
mark.rd-c0{background:${COLORS[0][1]}}mark.rd-c1{background:${COLORS[1][1]}}mark.rd-c2{background:${COLORS[2][1]}}
mark.rd-h.rd-noted{border-bottom:2px solid currentColor}
html.hq-hc mark.rd-h{color:#000!important}html.hq-hc mark.rd-c0{background:#ffe600}html.hq-hc mark.rd-c1{background:#7dffa0}html.hq-hc mark.rd-c2{background:#ffb3da}
[data-rp].rd-pn::after{content:" 📝";font-size:.8em}[data-rp].rd-bm::before{content:"🔖 ";font-size:.8em}
.rd-pen [data-rp]{cursor:pointer;outline:2px dashed transparent;outline-offset:2px;border-radius:6px}
.rd-pen [data-rp]:hover{outline-color:#ffd60a}
.rd-flash{animation:rdFlash 1.6s 1}@keyframes rdFlash{0%,60%{outline:4px solid #ffd60a;outline-offset:3px}100%{outline:4px solid transparent;outline-offset:3px}}
html.hq-calm .rd-flash{outline:4px solid #ffd60a;outline-offset:3px}
#rdPop{position:fixed;z-index:10040;left:8px;top:8px;width:min(340px,calc(100vw - 16px));background:var(--panel,#152634);color:var(--ink,#eef4fb);border:2px solid #ffd60a;border-radius:16px;padding:12px;box-shadow:0 12px 30px rgba(0,0,0,.55);font:600 16px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif}
#rdPop[hidden]{display:none}#rdPop *{box-sizing:border-box}
#rdPop .rd-q{font-size:14px;color:var(--dim,#a8bccf);margin:0 0 8px;max-height:3.9em;overflow:hidden}
#rdPop .rd-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
#rdPop button{min-height:46px;min-width:46px;padding:6px 12px;border-radius:12px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);color:inherit;font:inherit;font-weight:700;cursor:pointer}
#rdPop .rd-sw{width:52px;min-width:52px;padding:0;border-radius:50%;height:52px;border:3px solid #0006}
#rdPop .rd-sw[aria-pressed=true]{border-color:#fff;box-shadow:0 0 0 3px #000}
#rdPop textarea{width:100%;min-height:76px;margin-top:8px;font:inherit;font-weight:500;background:#0b141c;color:#fff;border:2px solid var(--line,#2c4760);border-radius:12px;padding:8px;resize:vertical}
#rdPop .rd-x{margin-left:auto}
.rd-list .rd-doc{background:var(--panel,#152634);border:2px solid var(--line,#2c4760);border-radius:16px;padding:14px 16px;margin-top:14px}
.rd-list .rd-doc h3{font-size:22px;margin:0 0 6px}
.rd-item{display:grid;grid-template-columns:14px minmax(0,1fr);gap:10px;background:var(--panel2,#1b3043);border-radius:12px;padding:10px 12px;margin-top:8px}
.rd-item .rd-chip{border-radius:6px;align-self:stretch}
.rd-item .rd-words{font-size:17px}.rd-item .rd-note{margin-top:4px;white-space:pre-wrap;color:var(--ink,#eef4fb);font-weight:600}
.rd-item .rd-meta{font-size:14px;color:var(--dim,#a8bccf)}
.rd-item .rd-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.rd-item .rd-acts button{min-height:44px;padding:6px 14px;border-radius:12px;border:2px solid var(--line,#2c4760);background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer}
.rd-item .rd-acts .go{border-color:var(--yel,#ffc83d)}
.rd-full{background:var(--panel2,#1b3043);border-left:5px solid var(--yel,#ffc83d);border-radius:10px;padding:10px 12px;margin:10px 0 0}
`;
function css(){if(document.getElementById('rdCss'))return;const s=document.createElement('style');s.id='rdCss';s.textContent=CSS;document.head.appendChild(s)}

function textNodes(el){const out=[],tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode()))out.push(n);return out}
function unpaint(el){el.querySelectorAll('mark.rd-h').forEach(m=>{const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);p.removeChild(m)});el.normalize()}
function wrap(el,s,e,m){let pos=0;for(const n of textNodes(el)){const len=n.data.length,a=Math.max(s,pos),b=Math.min(e,pos+len);
    if(a<b){let t=n;if(a>pos)t=t.splitText(a-pos);if(b-a<t.data.length)t.splitText(b-a);
      const k=document.createElement('mark');k.className='rd-h rd-c'+col(m.c)+(m.n?' rd-noted':'');k.dataset.rid=m.id;if(m.n)k.title=m.n;t.parentNode.insertBefore(k,t);k.appendChild(t)}
    pos+=len;if(pos>=e)break}}
function place(el,m){const txt=el.textContent,q=String(m.q||'');if(!q)return null;
  if(txt.slice(m.s,m.s+q.length)===q)return[m.s,Math.min(txt.length,m.e)];
  const i=txt.indexOf(q);return i<0?null:[i,i+(m.e-m.s)]}
function paint(el,doc){const p=el.getAttribute('data-rp');unpaint(el);const mine=marks().filter(m=>m.doc===doc&&String(m.p)===p);
  mine.filter(m=>m.k==='h').forEach(m=>{const at=place(el,m);if(at)wrap(el,at[0],at[1],m)});
  el.classList.toggle('rd-pn',mine.some(m=>m.k==='n'));el.classList.toggle('rd-bm',mine.some(m=>m.k==='b'));
  el.setAttribute('data-rdone','1')}
function bar(box){if(box.querySelector('.rd-bar'))return;if(barOpen==null)barOpen=!(window.matchMedia&&matchMedia('(max-width:600px)').matches);
  const open=barOpen||pen,b=document.createElement('div');b.className='rd-bar'+(open?'':' shut');
  b.innerHTML=`<button type="button" data-rd="fold" aria-expanded="${open}" aria-label="${open?'Hide the reading tools':'Show the reading tools'}">✏️<span class="rd-l"> ${open?'':'Reading tools '}</span>${open?'◂':'▸'}</button><button type="button" data-rd="pen" aria-pressed="${pen}" aria-label="Highlighter ${pen?'on':'off'}">🖍<span class="rd-l"> Highlighter: ${pen?'ON':'off'}</span></button><button type="button" data-rd="mark" aria-label="Bookmark this page">🔖<span class="rd-l"> Bookmark</span></button><button type="button" data-rd="list" aria-label="My highlights">📑<span class="rd-l"> My highlights</span></button><button type="button" data-rd="tip" aria-expanded="${tipOpen}" aria-label="How to highlight">ⓘ</button>`;
  const tip=document.createElement('p');tip.className='rd-tip';tip.hidden=!(tipOpen&&open);tip.textContent=pen?'Highlighter is on: tap a sentence to mark it. Tap 🖍 again to turn it off.':'Drag across words to highlight them. Or turn on 🖍 and tap a sentence. Tap a highlight to change it or add a note.';
  const at=box.querySelector('[data-rbar]'),wrap=document.createElement('div');wrap.className='rd-barwrap';wrap.appendChild(b);wrap.appendChild(tip);
  if(at)at.appendChild(wrap);else box.insertBefore(wrap,box.firstChild);box.classList.toggle('rd-pen',pen)}
function rebar(){document.querySelectorAll('.rd-barwrap').forEach(x=>x.remove());scan()}
let busy=false;
function scan(){if(busy)return;busy=true;try{css();
  document.querySelectorAll('[data-rdoc]').forEach(box=>{const doc=box.getAttribute('data-rdoc');bar(box);
    box.querySelectorAll('[data-rp]:not([data-rdone])').forEach(el=>paint(el,doc))});
  if(flash){const box=document.querySelector(`[data-rdoc="${cssq(flash.doc)}"]`);
    if(box){const el=box.querySelector(`[data-rp="${cssq(String(flash.p))}"]`);
      if(el){const t=(flash.id&&el.querySelector(`mark[data-rid="${cssq(flash.id)}"]`))||el;flash=null;
        try{t.scrollIntoView({block:'center'})}catch(e){}t.classList.add('rd-flash');setTimeout(()=>t.classList.remove('rd-flash'),2200)}}}
  }finally{busy=false}}
const cssq=s=>String(s).replace(/["\\]/g,'\\$&');
function repaint(doc,p){document.querySelectorAll(`[data-rdoc="${cssq(doc)}"] [data-rp="${cssq(String(p))}"]`).forEach(el=>paint(el,doc))}

function blockOf(n){const el=n&&(n.nodeType===1?n:n.parentElement);const b=el&&el.closest('[data-rp]');return b&&b.closest('[data-rdoc]')?b:null}
function offsetIn(el,node,off){let pos=0;for(const n of textNodes(el)){if(n===node)return pos+off;pos+=n.data.length}
  const r=document.createRange();r.selectNodeContents(el);try{r.setEnd(node,off)}catch(e){return 0}return r.toString().length}
function trim(txt,s,e){while(s<e&&/\s/.test(txt[s]))s++;while(e>s&&/\s/.test(txt[e-1]))e--;return[s,e]}
function fromSelection(){const sel=window.getSelection&&getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount)return null;
  const r=sel.getRangeAt(0),a=blockOf(r.startContainer);if(!a)return null;
  let s=offsetIn(a,r.startContainer,r.startOffset),e=blockOf(r.endContainer)===a?offsetIn(a,r.endContainer,r.endOffset):a.textContent.length;
  [s,e]=trim(a.textContent,s,e);if(e-s<1)return null;return{el:a,s,e,rect:r.getBoundingClientRect()}}
function sentenceAt(el,x,y){const txt=el.textContent;let at=-1;
  try{if(document.caretPositionFromPoint){const c=document.caretPositionFromPoint(x,y);if(c&&el.contains(c.offsetNode))at=offsetIn(el,c.offsetNode,c.offset)}
    else if(document.caretRangeFromPoint){const c=document.caretRangeFromPoint(x,y);if(c&&el.contains(c.startContainer))at=offsetIn(el,c.startContainer,c.startOffset)}}catch(e){}
  let s=0,e=txt.length;
  if(at>=0){const re=/[^.!?]+[.!?]*["')\]]*\s*/g;let m;while((m=re.exec(txt))){if(at>=m.index&&at<m.index+m[0].length){s=m.index;e=m.index+m[0].length;break}}}
  const lead=txt.slice(s).match(/^\s*\d+(?=\D)/);if(lead&&el.querySelector('sup'))s+=lead[0].length;
  [s,e]=trim(txt,s,e);return{s,e}}

let P=null; // {doc, p, el, s, e, id (an existing highlight), note:bool}
function pop(){let d=document.getElementById('rdPop');if(!d){d=document.createElement('div');d.id='rdPop';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-label','Highlight and notes');d.setAttribute('data-padscope','1');document.body.appendChild(d);
    d.addEventListener('click',onPop);d.addEventListener('mousedown',e=>{if(e.target.tagName!=='TEXTAREA')e.preventDefault()})}return d}
function closePop(){const d=document.getElementById('rdPop');if(d)d.hidden=true;P=null}
function openPop(p,rect){P=p;p.y0=window.scrollY;const d=pop(),ms=marks(),h=p.id?ms.find(m=>m.id===p.id):null,pn=ms.find(m=>m.k==='n'&&m.doc===p.doc&&String(m.p)===String(p.p)),bm=ms.some(m=>m.k==='b'&&m.doc===p.doc&&String(m.p)===String(p.p));
  const words=h?h.q:p.el.textContent.slice(p.s,p.e);
  d.innerHTML=`<p class="rd-q">“${esc(words.slice(0,140))}${words.length>140?'…':''}”</p>
   <div class="rd-row" role="group" aria-label="Highlight colour">${COLORS.map((c,i)=>`<button type="button" class="rd-sw" data-rd="col" data-c="${i}" style="background:${c[2]}" title="${c[0]} highlight" aria-label="${c[0]} highlight" aria-pressed="${h&&col(h.c)===i?'true':'false'}"></button>`).join('')}
    <button type="button" class="rd-x" data-rd="close" aria-label="Close">✖</button></div>
   <div class="rd-row">${h?`<button type="button" data-rd="hnote">📝 ${h.n?'Edit note':'Add a note'}</button><button type="button" data-rd="del">🗑 Remove</button>`:`<button type="button" data-rd="hnote">📝 Highlight + note</button>`}
    ${p.sel?'':`<button type="button" data-rd="pnote">📝 ${pn?'Paragraph note':'Note on paragraph'}</button><button type="button" data-rd="bm" aria-pressed="${bm}">🔖 ${bm?'Bookmarked':'Bookmark'}</button>`}</div>
   <div id="rdNoteBox"></div>`;
  d.hidden=false;const w=d.offsetWidth,hh=d.offsetHeight,vw=document.documentElement.clientWidth,vh=window.innerHeight;
  const z=d.getBoundingClientRect().width/(w||1)||1; // the page may be zoomed by the text-size setting
  let x=(rect.left+rect.width/2)/z-w/2,y=rect.bottom/z+10;if(y+hh>vh/z-8)y=Math.max(8,rect.top/z-hh-10);
  d.style.left=Math.max(8,Math.min(vw/z-w-8,x))+'px';d.style.top=Math.max(8,y)+'px'}
function noteBox(kind,val){const b=document.getElementById('rdNoteBox');if(!b)return;
  b.innerHTML=`<textarea id="rdNote" aria-label="${kind==='p'?'Note on this paragraph':'Note on this highlight'}" placeholder="${kind==='p'?'What this part is about, in your words...':'Why this matters, a question, a trick...'}" maxlength="600">${esc(val||'')}</textarea><div class="rd-row"><button type="button" data-rd="save" data-k="${kind}" style="border-color:#ffd60a">Save note</button></div>`;
  const d=pop();const r=d.getBoundingClientRect();if(r.bottom>window.innerHeight-8)d.style.top=Math.max(8,parseFloat(d.style.top)-(r.bottom-window.innerHeight+8))+'px';
  try{b.querySelector('textarea').focus({preventScroll:true})}catch(e){}}
function ensureHighlight(c){const p=P;if(!p)return null;
  if(p.id){if(c!=null)write(a=>{const m=a.find(x=>x.id===p.id);if(m)m.c=c});return p.id}
  const id=newId(),txt=p.el.textContent;
  write(a=>a.push({id,k:'h',doc:p.doc,p:p.p,s:p.s,e:p.e,q:txt.slice(p.s,p.e).slice(0,300),c:c==null?0:c,n:'',d:Date.now()}));
  p.id=id;try{getSelection().removeAllRanges()}catch(e){}return id}
function onPop(ev){const b=ev.target.closest('[data-rd]');if(!b||!P)return;const a=b.dataset.rd,p=P;
  if(a==='close'){closePop();return}
  if(a==='col'){ensureHighlight(+b.dataset.c);repaint(p.doc,p.p);closePop();return}
  if(a==='hnote'){const h=p.id&&marks().find(m=>m.id===p.id);noteBox('h',h?h.n:'');return}
  if(a==='pnote'){const n=marks().find(m=>m.k==='n'&&m.doc===p.doc&&String(m.p)===String(p.p));noteBox('p',n?n.n:'');return}
  if(a==='del'){write(x=>{const i=x.findIndex(m=>m.id===p.id);if(i>=0)x.splice(i,1)});repaint(p.doc,p.p);closePop();return}
  if(a==='bm'){toggleBookmark(p.doc,p.p,p.el);closePop();return}
  if(a==='save'){const v=String(document.getElementById('rdNote').value||'').trim().slice(0,600);
    if(b.dataset.k==='h'){if(!v&&!p.id){closePop();return}const id=ensureHighlight(null);write(x=>{const m=x.find(z=>z.id===id);if(m){m.n=v;m.d=Date.now()}})}
    else write(x=>{const i=x.findIndex(m=>m.k==='n'&&m.doc===p.doc&&String(m.p)===String(p.p));
      if(v){if(i>=0){x[i].n=v;x[i].d=Date.now()}else x.push({id:newId(),k:'n',doc:p.doc,p:p.p,q:lead(p.el),n:v,d:Date.now()})}else if(i>=0)x.splice(i,1)});
    repaint(p.doc,p.p);closePop()}}
function lead(el){return el.textContent.replace(/\s+/g,' ').trim().slice(0,90)}
function toggleBookmark(doc,p,el){write(x=>{const i=x.findIndex(m=>m.k==='b'&&m.doc===doc&&String(m.p)===String(p));if(i>=0)x.splice(i,1);else x.push({id:newId(),k:'b',doc,p,q:lead(el),d:Date.now()})});repaint(doc,p)}

function docOf(el){const b=el.closest('[data-rdoc]');return b?b.getAttribute('data-rdoc'):''}
function onClick(ev){const t=ev.target;if(!t||!t.closest)return;
  if(t.closest('#rdPop'))return;
  const bb=t.closest('.rd-bar [data-rd]');
  if(bb){ev.preventDefault();ev.stopPropagation();const box=bb.closest('[data-rdoc]'),a=bb.dataset.rd;
    if(a==='pen'){pen=!pen;closePop();rebar()}
    if(a==='fold'){barOpen=!(barOpen||pen);if(!barOpen&&pen)pen=false;rebar()}
    if(a==='tip'){tipOpen=!tipOpen;rebar()}
    if(a==='mark'){const el=box.querySelector('[data-rp]');if(el){toggleBookmark(box.getAttribute('data-rdoc'),el.getAttribute('data-rp'),el);
      const on=marks().some(m=>m.k==='b'&&m.doc===box.getAttribute('data-rdoc')&&String(m.p)===el.getAttribute('data-rp'));bb.innerHTML=on?'🔖<span class="rd-l"> Bookmarked ✓</span>':'🔖<span class="rd-l"> Bookmark</span>';bb.setAttribute('aria-pressed',on)}}
    if(a==='list'&&O.list)O.list();return}
  const el=blockOf(t);if(!el){if(P&&!t.closest('#rdPop'))closePop();return}
  const inButton=!!el.closest('button'),mk=t.closest('mark.rd-h');
  if(mk&&!pen&&t.closest('.gl-w'))return; // a glossary word inside a highlight still opens its meaning (Highlighter on: the highlight wins)
  if(mk&&(pen||!inButton)){ev.preventDefault();ev.stopPropagation();openPop({doc:docOf(el),p:el.getAttribute('data-rp'),el,id:mk.dataset.rid},mk.getBoundingClientRect());return}
  if(pen){if(t.closest('.gl-w')&&!inButton)return; // a glossary word still opens its meaning
    ev.preventDefault();ev.stopPropagation();const r=sentenceAt(el,ev.clientX,ev.clientY);if(r.e<=r.s)return;
    openPop({doc:docOf(el),p:el.getAttribute('data-rp'),el,s:r.s,e:r.e},{left:ev.clientX-4,top:ev.clientY-12,width:8,height:24,bottom:ev.clientY+12});return}
  if(P&&!(P.sel&&fromSelection()))closePop()}
let selT=0;
function onSelect(){clearTimeout(selT);selT=setTimeout(()=>{const r=fromSelection();if(!r)return;
  openPop({doc:docOf(r.el),p:r.el.getAttribute('data-rp'),el:r.el,s:r.s,e:r.e,sel:true},r.rect)},350)}

function page(root){css();const ms=marks().slice().sort((a,b)=>b.d-a.d),docs=[],by={};
  ms.forEach(m=>{if(!by[m.doc]){by[m.doc]=[];docs.push(m.doc)}by[m.doc].push(m)});
  let ln={};try{ln=(O.lessonNotes&&O.lessonNotes())||{}}catch(e){}
  Object.keys(ln).forEach(id=>{if(ln[id]&&ln[id].t&&!by['l:'+id]){by['l:'+id]=[];docs.push('l:'+id)}});
  const item=m=>{const bg=m.k==='h'?COLORS[col(m.c)][2]:m.k==='b'?'var(--line,#2c4760)':'var(--teal,#35c2b4)';
    return`<div class="rd-item" data-rid="${esc(m.id)}"><span class="rd-chip" style="background:${bg}" aria-hidden="true"></span><div>
     <div class="rd-meta">${m.k==='h'?'🖍 Highlight':m.k==='n'?'📝 Note on a paragraph':'🔖 Bookmark'} · ${esc(when(m.d))}</div>
     <div class="rd-words">“${esc(String(m.q||'').slice(0,200))}${String(m.q||'').length>200||m.k!=='h'?'…':''}”</div>${m.n?`<div class="rd-note">${esc(m.n)}</div>`:''}
     <div class="rd-acts"><button type="button" class="go" data-rdgo="${esc(m.id)}">↩ Go back to it</button><button type="button" data-rddel="${esc(m.id)}">🗑 Remove</button></div></div></div>`};
  const lesson=id=>{const n=ln[id];if(!n||!n.t)return'';return`<div class="rd-item"><span class="rd-chip" style="background:var(--yel,#ffc83d)" aria-hidden="true"></span><div><div class="rd-meta">📒 My lesson note · ${esc(when(n.d))}</div><div class="rd-note">${esc(n.t)}</div>
     <div class="rd-acts"><button type="button" class="go" data-rdlesson="${esc(id)}">↩ Go back to it</button></div></div></div>`};
  const total=marks().length;
  root.innerHTML=`<div class="rd-list" id="rdPage"><h2>📑 My highlights</h2><p class="dim">Your highlights, the notes on them and your bookmarks, from every lesson and reading passage. Tap <b>Go back to it</b> to jump to the spot.</p>
   ${total>=WARN?`<p class="rd-full" id="rdFull" role="status"><b>Almost full:</b> ${total} of ${MAX} saved. When it is full, the oldest highlights and bookmarks with no note are cleared first. Your written notes are kept. Remove ones you no longer need to make room.</p>`:''}
   ${docs.length?docs.map(d=>`<div class="rd-doc" data-doc="${esc(d)}"><h3>${esc(O.title(d)||d)}</h3>${d.slice(0,2)==='l:'?lesson(d.slice(2)):''}${by[d].map(item).join('')}</div>`).join(''):
    `<div class="rd-doc"><h3>Nothing marked yet</h3><p>Open a lesson or a reading passage. Drag across words to highlight them, or turn on <b>🖍 Highlighter</b> and tap a sentence. You can add a note or a bookmark from the same little menu.</p></div>`}</div>`;
  root.querySelectorAll('[data-rdgo]').forEach(b=>b.onclick=()=>{const m=marks().find(x=>x.id===b.dataset.rdgo);if(m)go(m)});
  root.querySelectorAll('[data-rddel]').forEach(b=>b.onclick=()=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Tap again to remove';return}
    write(x=>{const i=x.findIndex(m=>m.id===b.dataset.rddel);if(i>=0)x.splice(i,1)});page(root)});
  root.querySelectorAll('[data-rdlesson]').forEach(b=>b.onclick=()=>{if(O.openLesson)O.openLesson(b.dataset.rdlesson)})}
function go(m){flash={doc:m.doc,p:m.p,id:m.k==='h'?m.id:''};try{O.open(m.doc,m.p)}catch(e){}setTimeout(scan,60);setTimeout(()=>{flash=null},4000)}

function init(o){O=Object.assign(O,o||{});css();
  document.addEventListener('click',onClick,true);
  document.addEventListener('selectionchange',onSelect);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&P)closePop()});
  window.addEventListener('scroll',()=>{if(P&&Math.abs(window.scrollY-(P.y0||0))>60&&!(document.activeElement&&document.activeElement.id==='rdNote'))closePop()},{passive:true});
  const stale=()=>{if(document.querySelector('[data-rdoc] [data-rp]:not([data-rdone])'))return true;const d=document.querySelectorAll('[data-rdoc]');for(let i=0;i<d.length;i++)if(!d[i].querySelector('.rd-bar'))return true;return false};
  new MutationObserver(()=>{if(!busy&&stale())scan();
    if(P&&!document.contains(P.el))closePop()}).observe(document.body,{childList:true,subtree:true});
  scan()}
window.HQ_READER={init,page,scan,go,COLORS,state:()=>marks(),count:()=>marks().length,
  get pen(){return pen},set pen(v){pen=!!v;rebar()},MAX,trimMarks,
  mark(doc,p,s,e,c,note){const el=document.querySelector(`[data-rdoc="${cssq(doc)}"] [data-rp="${cssq(String(p))}"]`);if(!el)return null;
    P={doc,p:String(p),el,s,e};const id=ensureHighlight(c||0);if(note)write(x=>{const m=x.find(z=>z.id===id);if(m)m.n=String(note)});P=null;repaint(doc,p);return id}};
})();
