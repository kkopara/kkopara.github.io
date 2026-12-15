(function(){
'use strict';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const idx=n=>Array.from({length:n},(_,i)=>i);
const LET='ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const TYPES={
  multi:{name:'Pick all that apply',ic:'☑️',tip:'Tap every right answer (the label says how many). Tap one again to un-pick it. Then check.'},
  order:{name:'Put in order',ic:'↕️',tip:'Drag a card by its ⠿ handle, or use ▲ ▼ (with a controller: go to one, press A). Then check.'},
  match:{name:'Match pairs',ic:'🔗',tip:'Tap a card on the left, then its partner on the right. A line joins them. Tap a joined card to undo it. Match every pair, then check.'},
  sort:{name:'Sort into groups',ic:'🗂️',tip:'Tap a card, then tap the group it belongs in. Tap a card in a group to move it again. Sort every card, then check.'},
  spot:{name:'Tap the right spot',ic:'🎯',tip:'Tap the place on the picture that answers the question. You can tap the picture itself or one of its round buttons. Tap another spot to change your mind.'},
  type:{name:'Type the answer',ic:'⌨️',tip:'Type a word or a short phrase. Capital letters and one small spelling slip are OK. No keyboard? Tap "Letter keys".'}};
const KINDS=Object.keys(TYPES);

let O={speak:null,wallet:null,save:null,theme:'storm',words:{}};
const DEFW={check:'Check my answer',save:'Save my answer',next:'Next bonus ▶',bonus:'Bonus round',bonusSub:'A new kind of question. A miss here costs nothing.',done:'Bonus round done',
  invite:'Want one more? Try a new kind of question for extra coins. A miss costs nothing, and you can stop any time.',try:'Try a bonus question',skip:'Not now',skipped:'Bonus skipped. It will be here after your next mission.'};
const W_=k=>(O.words&&O.words[k]!=null)?O.words[k]:DEFW[k];

function fresh(){return{v:1,tip:{},by:{},log:[],sets:[]}}
function normQt(q){const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);if(!obj(q))return fresh();const n=v=>{const x=+v;return Number.isFinite(x)&&x>0?x:0}; /* round 2: Infinity and NaN become 0 */
  const okKey=k=>/^[a-z][a-z0-9_]{0,19}$/.test(k);
  if(!obj(q.tip))q.tip={};for(const k in q.tip){if(!okKey(k))delete q.tip[k];else q.tip[k]=q.tip[k]?1:0}
  if(!obj(q.by))q.by={};for(const k in q.by){const b=q.by[k];if(!okKey(k)||!obj(b)){delete q.by[k];continue}for(const f of['n','r','g','o','tn','tr'])b[f]=n(b[f])}
  q.log=(Array.isArray(q.log)?q.log:[]).filter(obj).map(x=>({d:n(x.d),id:String(x.id==null?'':x.id).slice(0,60),t:typeof x.t==='string'&&okKey(x.t)?x.t:'multi',ok:x.ok?1:0,g:n(x.g),o:n(x.o),m:String(x.m||'').slice(0,12)})).slice(-80);
  q.sets=(Array.isArray(q.sets)?q.sets:[]).filter(obj).map(x=>({d:n(x.d),sub:String(x.sub||'').slice(0,20),r:n(x.r),n:n(x.n)})).slice(-30);
  q.v=1;return q}
function wal(){if(!O.wallet)return null;let w=null;try{w=O.wallet()}catch(e){}if(!w)return null;w.qt=normQt(w.qt);return w}
function put(w){try{if(O.save)O.save(w)}catch(e){}}
function seen(t){const w=wal();return!!(w&&w.qt.tip[t])}
function setSeen(t,v){const w=wal();if(!w)return;if(v)w.qt.tip[t]=1;else delete w.qt.tip[t];put(w)}
function record(item,res,mode){const w=wal();if(!w||!item||!TYPES[item.t]||!res)return;const q=w.qt,b=q.by[item.t]||(q.by[item.t]={n:0,r:0,g:0,o:0,tn:0,tr:0});
  b.n++;if(res.ok)b.r++;b.g+=+res.got||0;b.o+=+res.of||0;if(mode==='test'){b.tn++;if(res.ok)b.tr++}
  q.log.push({d:Date.now(),id:String(item.id||''),t:item.t,ok:res.ok?1:0,g:+res.got||0,o:+res.of||0,m:String(mode||'')});if(q.log.length>80)q.log=q.log.slice(-80);put(w)}
function recordSet(sub,r,n){const w=wal();if(!w)return;w.qt.sets.push({d:Date.now(),sub:String(sub||''),r:+r||0,n:+n||0});if(w.qt.sets.length>30)w.qt.sets=w.qt.sets.slice(-30);put(w)}

const REAL=new Set(('sound round ground found pound mound bound wound record reside recede repeat return review reason season person prison '+
  'preceded seceded receded proceed succeed second motion nation station portion potion position condition addition edition '+
  'weather whether feather leather heather erosion corrosion explosion deposit depositor kinetics genetic magnetic poetic '+
  'latitude altitude attitude longitude aptitude cell cells sell spell parallel parallels personal personality legends legend '+
  'coastal costal postal plains plans planes simile smile metaphor meteor mirror mineral minerals general central neutral '+
  'transverse traverse reverse universe converse diverse inverse longitudinal withering recoded mantel').split(' '));
function normTxt(s){return String(s==null?'':s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[−–—]/g,'-').replace(/[^a-z0-9'.\-\/%+ ]+/g,' ')
  .replace(/\s+/g,' ').trim().replace(/[.]+$/,'').replace(/^(the|a|an) /,'').trim()}
function lev(a,b){if(a===b)return 0;if(!a.length)return b.length;if(!b.length)return a.length;let p2=null,p=idx(b.length+1);
  for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));
      if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],p2[j-2]+1)}p2=p;p=c}return p[b.length]}
function slips(x,y){const a=x.replace(/ /g,''),b=y.replace(/ /g,'');return lev(a,b)}
const sq=s=>s.replace(/(\d) +(?=\d)/g,'$1_').replace(/ /g,'');
function typeOk(item,v){const x=normTxt(v);if(!x)return false;const rej=(item.reject||[]).map(normTxt).filter(Boolean);
  if(rej.some(r=>r===x||sq(r)===sq(x)))return false;
  const acc=(item.accept||[]).map(normTxt).filter(Boolean);
  if(acc.some(y=>x===y||sq(x)===sq(y)))return true;
  if(/[0-9.\-\/%+]/.test(x)||REAL.has(x.replace(/ /g,'')))return false;
  return acc.some(y=>{if(/[^a-z' ]/.test(y))return false;const L=y.replace(/[^a-z]/g,'').length;if(L<6||x[0]!==y[0])return false;
    const d=slips(x,y),max=L>=8?2:1;if(d>max)return false;
    return!rej.some(r=>slips(x,r)<=d)})}

const ARTS=new WeakMap();
function artOf(item,tall){const a=item.art||{},key=a.numline&&tall?'tall':'wide';let c=ARTS.get(a);if(c&&c[key])return c[key];let out;
  if(a.numline){const L=a.numline,n=L.n,names=L.names||idx(n+1).map(i=>String(+(L.min+i*(L.max-L.min)/n).toFixed(4)));const regions=[];let bg='';
    if(tall){const W=240,sp=52,y0=40,H=y0*2+n*sp,x=80,Y=i=>y0+(n-i)*sp;
      bg=`<line x1="${x}" y1="${y0-24}" x2="${x}" y2="${H-y0+24}" class="qt-ink" stroke-width="4"/><path d="M${x} ${y0-30} l-8 12 h16z M${x} ${H-y0+30} l-8 -12 h16z" class="qt-inkf"/>`;
      for(let i=0;i<=n;i++){const y=Y(i),lab=(L.labels||{})[i];bg+=`<line x1="${x-14}" y1="${y}" x2="${x+14}" y2="${y}" class="qt-ink" stroke-width="${lab!=null?4:2.5}"/><line x1="${x+14}" y1="${y}" x2="${x+44}" y2="${y}" class="qt-grid" stroke-dasharray="3 4"/>`;
        if(lab!=null)bg+=`<text x="${x-22}" y="${y+8}" text-anchor="end" class="qt-lab" font-size="22">${esc(lab)}</text>`;
        regions.push({id:'n'+i,name:names[i],rect:[x-30,y-sp/2,150,sp],at:[x+78,y],tick:1})}
      out={vb:[W,H],bg,regions,tall:1}}
    else{const W=640,H=150,x0=40,x1=600,y=70,dx=(x1-x0)/n;
      bg=`<line x1="${x0-24}" y1="${y}" x2="${x1+24}" y2="${y}" class="qt-ink" stroke-width="4"/><path d="M${x0-30} ${y} l12 -8 v16z M${x1+30} ${y} l-12 -8 v16z" class="qt-inkf"/>`;
      for(let i=0;i<=n;i++){const x=x0+i*dx,lab=(L.labels||{})[i];bg+=`<line x1="${x}" y1="${y-14}" x2="${x}" y2="${y+14}" class="qt-ink" stroke-width="${lab!=null?4:2.5}"/><line x1="${x}" y1="${y+14}" x2="${x}" y2="${y+26}" class="qt-grid" stroke-dasharray="3 3"/>`;
        if(lab!=null)bg+=`<text x="${x}" y="${y-24}" text-anchor="middle" class="qt-lab" font-size="22">${esc(lab)}</text>`;
        regions.push({id:'n'+i,name:names[i],rect:[x-dx/2,y-30,dx,90],at:[x,y+50],tick:1})}
      out={vb:[W,H],bg,regions,tick:dx/W}}
    out.numline=n}
  else if(a.grid){const G=a.grid,lo=G.min,hi=G.max,S=G.cell||40,n=hi-lo,W=n*S+60,H=n*S+60,X=v=>30+(v-lo)*S,Y=v=>30+(hi-v)*S;let bg='';
    for(let v=lo;v<=hi;v++){bg+=`<line x1="${X(v)}" y1="${Y(lo)}" x2="${X(v)}" y2="${Y(hi)}" class="qt-grid"/><line x1="${X(lo)}" y1="${Y(v)}" x2="${X(hi)}" y2="${Y(v)}" class="qt-grid"/>`}
    bg+=`<line x1="${X(lo)}" y1="${Y(0)}" x2="${X(hi)}" y2="${Y(0)}" class="qt-ink" stroke-width="3"/><line x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(hi)}" class="qt-ink" stroke-width="3"/>`;
    for(let v=lo;v<=hi;v++)if(v&&v%(G.every||1)===0){bg+=`<text x="${X(v)}" y="${Y(0)+22}" text-anchor="middle" class="qt-lab" font-size="17">${v<0?'−'+(-v):v}</text><text x="${X(0)-7}" y="${Y(v)+6}" text-anchor="end" class="qt-lab" font-size="17">${v<0?'−'+(-v):v}</text>`}
    bg+=`<text x="${X(hi)-4}" y="${Y(0)-8}" text-anchor="end" class="qt-lab" font-size="15" font-style="italic">x</text><text x="${X(0)+8}" y="${Y(hi)+14}" class="qt-lab" font-size="15" font-style="italic">y</text>`;
    const regions=(a.points||[]).map(p=>({id:p.id,name:p.name||('('+(p.x<0?'−'+(-p.x):p.x)+', '+(p.y<0?'−'+(-p.y):p.y)+')'),circle:[X(p.x),Y(p.y),16],at:[X(p.x),Y(p.y)],dot:1}));
    out={vb:[W,H],bg,regions}}
  else out={vb:a.vb||[400,300],bg:a.bg||'',fg:a.fg||'',regions:(a.regions||[]).map(r=>Object.assign({},r))};
  out.regions.forEach(r=>{if(!r.at){if(r.circle)r.at=[r.circle[0],r.circle[1]];else if(r.rect)r.at=[r.rect[0]+r.rect[2]/2,r.rect[1]+r.rect[3]/2];
    else if(r.poly){let sx=0,sy=0;r.poly.forEach(p=>{sx+=p[0];sy+=p[1]});r.at=[sx/r.poly.length,sy/r.poly.length]}else r.at=[0,0]}});
  if(!c){c={};ARTS.set(a,c)}c[key]=out;return out}
const okIds=item=>[].concat(item&&item.ok!=null?item.ok:[]).map(String);
function shapeOf(r,cls){const a=`class="qt-reg ${cls}" data-spot="${esc(r.id)}"`;
  if(r.poly)return`<polygon ${a} points="${r.poly.map(p=>p[0]+','+p[1]).join(' ')}"/>`;
  if(r.rect)return`<rect ${a} x="${r.rect[0]}" y="${r.rect[1]}" width="${r.rect[2]}" height="${r.rect[3]}" rx="6"/>`;
  if(r.circle)return`<circle ${a} cx="${r.circle[0]}" cy="${r.circle[1]}" r="${r.circle[2]}"/>`;return''}

function score(item,v){const t=item&&item.t;
  if(t==='multi'){const S=new Set(Array.isArray(v)?v:[]),K=new Set(item.ok);let hit=0,bad=0;S.forEach(i=>K.has(i)?hit++:bad++);return{ok:hit===K.size&&bad===0,got:Math.max(0,hit-bad),of:K.size,hit,bad}}
  if(t==='order'){const n=item.items.length,a=Array.isArray(v)?v:[];let g=0;a.forEach((x,i)=>{if(x===i)g++});return{ok:a.length===n&&g===n,got:g,of:n}}
  if(t==='match'){const n=item.pairs.length;let g=0;for(let i=0;i<n;i++)if(Array.isArray(v)&&v[i]===i)g++;return{ok:g===n,got:g,of:n}}
  if(t==='sort'){const n=item.items.length;let g=0;item.items.forEach((x,i)=>{if(Array.isArray(v)&&v[i]===x[1])g++});return{ok:g===n,got:g,of:n}}
  if(t==='spot'){const ok=!!v&&okIds(item).includes(String(v));return{ok,got:ok?1:0,of:1}}
  if(t==='type'){const ok=typeOk(item,v);return{ok,got:ok?1:0,of:1}}
  return{ok:false,got:0,of:1}}
function regName(item,id){const r=artOf(item).regions.find(x=>x.id===id);return r?(r.name||id):''}
function answerText(item){const t=item.t;
  if(t==='multi')return item.ok.map(i=>item.c[i]).join('; ');
  if(t==='order')return item.items.join(' → ');
  if(t==='match')return item.pairs.map(p=>p[0]+' → '+p[1]).join('; ');
  if(t==='sort')return item.bins.map((b,k)=>b+': '+item.items.filter(x=>x[1]===k).map(x=>x[0]).join(', ')).join(' | ');
  if(t==='spot'){const k=okIds(item);return k.length>1?k.map(id=>regName(item,id)).join(' or '):regName(item,k[0])}
  if(t==='type')return(item.accept||[])[0]||'';return''}
function valueText(item,v){const t=item.t,none='(no answer yet)';
  if(t==='multi')return Array.isArray(v)&&v.length?v.slice().sort((a,b)=>a-b).map(i=>item.c[i]).join('; '):none;
  if(t==='order')return Array.isArray(v)?v.map(i=>item.items[i]).join(' → '):none;
  if(t==='match')return Array.isArray(v)&&v.some(x=>x>=0)?item.pairs.map((p,i)=>v[i]>=0?p[0]+' → '+item.pairs[v[i]][1]:'').filter(Boolean).join('; '):none;
  if(t==='sort')return Array.isArray(v)&&v.some(x=>x>=0)?item.bins.map((b,k)=>b+': '+item.items.filter((x,i)=>v[i]===k).map(x=>x[0]).join(', ')).join(' | '):none;
  if(t==='spot')return v?regName(item,v):none;
  if(t==='type')return String(v||'').trim()||none;return none}
function partTxt(item,res){const t=item.t;if(res.ok)return'';
  if(t==='multi')return`You picked ${res.hit} of ${res.of} right answer${res.of>1?'s':''}${res.bad?`, and ${res.bad} that ${res.bad>1?'do':'does'} not fit`:''}.`;
  if(t==='order')return`${res.got} of ${res.of} are in the right place.`;
  if(t==='match')return`${res.got} of ${res.of} pairs match.`;
  if(t==='sort')return`${res.got} of ${res.of} cards are in the right group.`;return''}
function feedback(item,res,v,o){o=o||{};const why=o.why===false?'':(item.why?' '+esc(item.why):'');
  if(res.ok)return`<b>Right!</b>${why}`;
  return`<b>Not this time.</b> ${esc(partTxt(item,res))} The answer: <span class="qt-ans">${esc(answerText(item))}</span>.${why}`}
function ready(item,v){const t=item.t;
  if(t==='multi'){const k=(v||[]).length;if(item.pick==='all')return{ok:k>0,msg:k?`Picked ${k}`:'Pick every answer that fits'};return{ok:k===+item.pick,msg:`Picked ${k} of ${item.pick}`}}
  if(t==='order')return{ok:true,msg:'Move the cards until the order is right'};
  if(t==='match'){const k=(v||[]).filter(x=>x>=0).length;return{ok:k===item.pairs.length,msg:`Matched ${k} of ${item.pairs.length}`}}
  if(t==='sort'){const k=(v||[]).filter(x=>x>=0).length;return{ok:k===item.items.length,msg:`Sorted ${k} of ${item.items.length}`}}
  if(t==='spot')return{ok:!!v,msg:v?'Spot picked':'Tap a spot'};
  if(t==='type'){const s=String(v||'').trim();return{ok:!!normTxt(s),msg:s?'':'Type your answer'}}
  return{ok:false,msg:''}}
function prep(it){const x=Object.assign({},it),t=it.t;
  if(t==='multi')x._ord=shuffle(idx(it.c.length));
  if(t==='order'){let o=shuffle(idx(it.items.length));if(o.every((v,i)=>v===i))o=o.slice(1).concat(o[0]);x._ord=o}
  if(t==='match'){let o=shuffle(idx(it.pairs.length));if(o.every((v,i)=>v===i))o=o.slice(1).concat(o[0]);x._ord=o}
  if(t==='sort')x._ord=shuffle(idx(it.items.length));
  return x}
function blank(item){const t=item.t;if(t==='multi')return[];if(t==='order')return(item._ord||idx(item.items.length)).slice();if(t==='match')return item.pairs.map(()=>-1);if(t==='sort')return item.items.map(()=>-1);return''}
function copyV(v){return Array.isArray(v)?v.slice():v}

function css(){if(document.getElementById('qtCss'))return;const s=document.createElement('style');s.id='qtCss';s.textContent=`
.qt{--qt-acc:var(--org,#ff7a1a);--qt-sel:var(--yel,#ffc83d);--qt-ok:var(--grn,#5fd17a);--qt-no:var(--red,#ff5a5f);text-align:left}
.qt-kindrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 10px}
.qt-kind{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:3px 12px;font-size:15px;font-weight:800;background:#0000004d;border:2px solid var(--qt-acc);color:var(--ink,#fff)}
.qt-how{min-height:40px;border:0;background:none;color:var(--dim);font:inherit;font-size:15px;font-weight:700;text-decoration:underline;cursor:pointer;padding:4px 6px}
.qt-tip{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;background:var(--panel2,#1b3043);border:2px dashed var(--qt-sel);border-radius:14px;padding:8px 12px;margin:0 0 10px;font-size:16px;line-height:1.4}
.qt-tipt{flex:1 1 320px;min-width:0}.qt-tip b{font-size:16px;color:var(--qt-sel);margin-right:6px}.qt-tip p{display:inline;margin:0}.qt-tipok{flex:none;min-height:44px}
.qt button{font-family:inherit;color:inherit;cursor:pointer}
.qt button[disabled]{cursor:default}
.qt-acts>.qt-status{flex:1 1 220px;margin:0}
.qt-status{min-height:1.5em;margin:10px 0 0;font-size:16px;font-weight:700;color:var(--dim)}
.qt-acts{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px}
.qt-go{min-height:52px;font-size:18px;scroll-margin:96px 0 24px}
.qt[data-state="locked"] .qt-go,.qt[data-state="locked"] .qt-padbtn,.qt[data-state="locked"] .qt-lpad{display:none}
.qt-mk{font-weight:900;margin-left:auto;padding-left:8px;flex:none}.qt-mk.y{color:var(--qt-ok)}.qt-mk.n{color:var(--qt-no)}
.qt-ans{font-weight:800;color:var(--qt-ok)}
.qt-multi{display:grid;gap:10px}
.qt-opt{display:flex;align-items:center;gap:12px;min-height:56px;text-align:left;border-radius:14px;border:2px solid var(--line);background:var(--panel2);padding:10px 14px;font-weight:600;font-size:19px;line-height:1.35}
.qt-opt:hover:not([disabled]){border-color:var(--dim)}
.qt-box{flex:none;width:30px;height:30px;border-radius:8px;border:3px solid var(--dim);display:grid;place-items:center;font-weight:900;font-size:20px;line-height:1}
.qt-opt[aria-pressed="true"]{border-color:var(--qt-sel);background:#2c240c}.qt-opt[aria-pressed="true"] .qt-box{background:var(--qt-sel);border-color:var(--qt-sel);color:#1a1200}
.qt-opt.y{border-color:var(--qt-ok);background:#12301f}.qt-opt.n{border-color:var(--qt-no);background:#3a1416}.qt-opt.m{border-color:var(--qt-ok);border-style:dashed}
.qt-order{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.qt-row{display:grid;grid-template-columns:44px 30px minmax(0,1fr) auto;gap:8px;align-items:center;min-height:56px;border-radius:14px;border:2px solid var(--line);background:var(--panel2);padding:4px 6px 4px 4px;font-size:18px;line-height:1.3;font-weight:600;user-select:none;-webkit-user-select:none}
.qt-grip{display:grid;place-items:center;width:44px;height:48px;border-radius:10px;font-size:24px;color:var(--dim);cursor:grab;touch-action:none}
.qt-row.drag{border-color:var(--qt-sel);background:#2c240c;box-shadow:0 8px 22px #0008;position:relative;z-index:2}
.qt-num{font-weight:900;color:var(--qt-sel);text-align:center}
.qt-mv{display:flex;gap:6px}
.qt-mv button{width:48px;height:48px;border-radius:12px;border:2px solid var(--line);background:var(--panel);font-size:18px;font-weight:900;padding:0}
.qt-mv button:hover:not([disabled]){border-color:var(--qt-sel)}.qt-mv button[disabled]{opacity:.35}
.qt-txt{min-width:0;overflow-wrap:anywhere}
.qt-row.y{border-color:var(--qt-ok);background:#12301f}.qt-row.n{border-color:var(--qt-no);background:#3a1416}
.qt-match{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px clamp(28px,8vw,90px)}
.qt-col{display:grid;gap:10px;align-content:start;position:relative;z-index:1}
.qt-ml,.qt-mr{display:flex;align-items:center;gap:8px;min-height:56px;text-align:left;border-radius:14px;border:2px solid var(--line);background:var(--panel2);padding:8px 10px;font-weight:600;font-size:18px;line-height:1.3;overflow-wrap:break-word;hyphens:manual}
.qt-colh{display:none;font-size:15px;font-weight:800;color:var(--dim)}
.qt-match.narrow{grid-template-columns:minmax(0,1fr);gap:14px}.qt-match.narrow .qt-lines{display:none}.qt-match.narrow .qt-colh{display:block}
.qt-ml:hover:not([disabled]),.qt-mr:hover:not([disabled]){border-color:var(--dim)}
.qt-ml[aria-pressed="true"],.qt-mr[aria-pressed="true"]{border-color:var(--qt-sel);background:#2c240c;outline:3px solid var(--qt-sel);outline-offset:1px}
.qt-bd{flex:none;min-width:30px;height:30px;border-radius:999px;display:grid;place-items:center;font-weight:900;font-size:16px;color:#10131a;border:2px solid #0006}
.qt-bd.e{background:transparent;border:2px dashed var(--dim)}
.qt-lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:0}
.qt-lines line{stroke-width:5;stroke-linecap:round}
.qt-ml.y,.qt-mr.y{border-color:var(--qt-ok)}.qt-ml.n,.qt-mr.n{border-color:var(--qt-no);background:#3a1416}
.qt-c0{background:#ffc83d;stroke:#ffc83d}.qt-c1{background:#6fd3ff;stroke:#6fd3ff}.qt-c2{background:#ff8fc8;stroke:#ff8fc8}.qt-c3{background:#9ff07a;stroke:#9ff07a}.qt-c4{background:#c9a6ff;stroke:#c9a6ff}
.qt-sort{display:grid;gap:12px}
.qt-pool{border:2px dashed var(--line);border-radius:14px;padding:10px}
.qt-poolh,.qt-binh{font-size:15px;font-weight:800;color:var(--dim);margin:0 0 6px}
.qt-chips{display:flex;flex-wrap:wrap;gap:8px;min-height:20px}
.qt-chip{min-height:50px;border-radius:12px;border:2px solid var(--line);background:var(--panel2);padding:6px 12px;font-weight:700;font-size:17px;line-height:1.25;text-align:left;max-width:100%;overflow-wrap:break-word}
.qt-chip[aria-pressed="true"]{border-color:var(--qt-sel);background:#2c240c;outline:3px solid var(--qt-sel);outline-offset:1px}
.qt-chip.y{border-color:var(--qt-ok);background:#12301f}.qt-chip.n{border-color:var(--qt-no);background:#3a1416}
.qt-bins{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:10px}
.qt-bin{border:2px solid var(--line);border-radius:14px;padding:8px;background:#00000033;display:flex;flex-direction:column;gap:8px;cursor:pointer}
.qt-bin>.qt-chips{min-height:46px;border:2px dashed var(--line);border-radius:10px;padding:4px}
.qt-binbtn{min-height:54px;width:100%;border-radius:12px;border:2px solid var(--qt-acc);background:color-mix(in srgb,var(--qt-acc) 24%,var(--panel,#152634));font-weight:800;font-size:17px;line-height:1.2;padding:6px 10px;box-shadow:0 3px 0 #0006}
.qt-binbtn:hover:not([disabled]){background:var(--panel2)}
.qt-sort.has-sel .qt-binbtn{background:var(--qt-acc);color:#1c0d00}
.qt-back{margin-top:8px;border-style:dashed}
.qt-pic{position:relative;margin:0 auto;max-width:640px;width:100%}
.qt-pic svg{display:block;width:100%;height:auto}
.qt-reg{fill:#ffffff14;stroke:var(--dim);stroke-width:2;cursor:pointer;transition:fill .15s}
.qt-reg:hover{fill:#ffffff30}.qt-reg.sel{fill:#ffc83d55;stroke:var(--qt-sel);stroke-width:4}
.qt-reg.y{fill:#5fd17a66;stroke:var(--qt-ok);stroke-width:4}.qt-reg.n{fill:#ff5a5f55;stroke:var(--qt-no);stroke-width:4}
.qt-reg.tick{fill:transparent;stroke:none}.qt-reg.tick.sel{fill:#ffc83d33}.qt-reg.tick.y{fill:#5fd17a44}.qt-reg.tick.n{fill:#ff5a5f44}
.qt-reg.dot{fill:var(--panel2);stroke:var(--ink);stroke-width:3}
.qt-ink{stroke:var(--ink,#fff)}.qt-inkf{fill:var(--ink,#fff)}.qt-lab{fill:var(--ink,#fff);font-family:inherit;font-weight:700}.qt-grid{stroke:var(--line);stroke-width:1.5}
.qt-fg{pointer-events:none}
.qt-mark{position:absolute;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:999px;border:3px solid var(--ink,#fff);background:var(--panel,#152634);font-weight:900;font-size:19px;padding:0;display:grid;place-items:center;box-shadow:0 3px 10px #0007}
.qt-mark.tk{border-radius:12px;width:46px;height:46px;transform:translate(-50%,-50%)}
.qt-pic.tall{max-width:250px}
.qt-mark.tk::before{content:'';width:12px;height:12px;border-radius:50%;background:var(--ink,#fff)}
.qt-mark[aria-pressed="true"]{background:var(--qt-sel);color:#1a1200;border-color:#1a1200}.qt-mark.tk[aria-pressed="true"]::before{background:#1a1200}
.qt-mark.y{background:var(--qt-ok);color:#06200f}.qt-mark.n{background:var(--qt-no);color:#2a0506}
.qt-typed{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.qt-in{flex:1 1 220px;min-width:0;max-width:420px;min-height:56px;font-weight:800;font-size:24px;line-height:1.2;font-family:inherit;border-radius:12px;border:2px solid var(--line);background:#0000004d;color:inherit;padding:6px 12px}
.qt-in:focus{outline:3px solid var(--qt-sel);outline-offset:2px}.qt-in.y{border-color:var(--qt-ok);background:#12301f}.qt-in.n{border-color:var(--qt-no);background:#3a1416}
.qt-padbtn{min-height:52px}
.qt-lpad[hidden]{display:none}
.qt-lpad{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:10px;max-width:460px}
.qt-k{min-height:50px;border-radius:10px;border:2px solid var(--line);background:var(--panel);font-weight:800;font-size:20px;padding:0}
.qt-k:hover{border-color:var(--dim)}.qt-k.w2{grid-column:span 2}.qt-k.w3{grid-column:span 3}
.qt-round{margin:16px auto 0;max-width:820px;background:var(--panel);border:2px solid var(--qt-acc,var(--org));border-radius:18px;padding:14px 16px;text-align:left}
.qt-round h3{font-size:24px;margin:0 0 2px}.qt-invite .qt-acts{margin-top:4px}.qt-invite .btn{min-height:52px}.qt-round .qt-rsub{margin:0 0 10px;color:var(--dim);font-size:16px}
.qt-rq{font-size:21px;font-weight:700;margin:4px 0 12px;line-height:1.35}
.qt-fb{margin-top:10px;font-size:18px;line-height:1.45;min-height:1.4em}.qt-fb b{color:var(--grn)}.qt-fb.bad b{color:#ff9a9d}
.qt-storm .qt-opt,.qt-storm .qt-row,.qt-storm .qt-ml,.qt-storm .qt-mr,.qt-storm .qt-chip,.qt-storm .qt-bin,.qt-storm .qt-tip{border-radius:8px}
.qt-storm .qt-bin{border-top:6px solid transparent;border-image:repeating-linear-gradient(135deg,#ff7a1a 0 10px,#1b3043 10px 20px) 6 0 0 0 / 6px 0 0 0}
.qt-storm .qt-kind{background:#1b3043;border-color:#ff7a1a}
.qt-storm .qt-opt,.qt-storm .qt-row,.qt-storm .qt-ml,.qt-storm .qt-mr,.qt-storm .qt-chip{box-shadow:inset 5px 0 0 #35c2b4aa}
.qt-storm .qt-kind::before{content:'';width:14px;height:14px;border-radius:50%;flex:none;background:conic-gradient(from 20deg,#35c2b4 0 60deg,#35c2b433 60deg 360deg);box-shadow:0 0 0 2px #35c2b4}
.qt-storm .qt-kindrow{border-bottom:2px dashed #35c2b455;padding-bottom:8px}
.qt-storm .qt-go{background-image:repeating-linear-gradient(135deg,#0000 0 12px,#0000001c 12px 24px)}
.qt-storm .qt-pic{background:radial-gradient(circle at 50% 50%,#35c2b41a 0 30%,transparent 31% 45%,#35c2b412 46% 60%,transparent 61%);border-radius:10px}
.qt-round.qt-storm{border-radius:10px;background:linear-gradient(160deg,#152634,#1b3043)}
.qt-stage{--qt-acc:#ffd166}
.qt-stage .qt-opt,.qt-stage .qt-row,.qt-stage .qt-ml,.qt-stage .qt-mr,.qt-stage .qt-chip{border-radius:10px;box-shadow:inset 0 0 0 1px #ffd16633}
.qt-stage .qt-kind{background:linear-gradient(90deg,#3a1440,#221230);border-color:#ffd166;color:#ffe9b0;letter-spacing:.3px}
.qt-stage .qt-kind{border-radius:6px;padding:3px 18px;-webkit-mask:radial-gradient(circle 7px at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat;mask:radial-gradient(circle 7px at 0 50%,#0000 97%,#000) left/51% 100% no-repeat,radial-gradient(circle 7px at 100% 50%,#0000 97%,#000) right/51% 100% no-repeat}
.qt-stage .qt-opt,.qt-stage .qt-row,.qt-stage .qt-ml,.qt-stage .qt-mr,.qt-stage .qt-chip{border-left-style:dashed}
.qt-stage .qt-go{box-shadow:0 0 0 3px #221230,0 0 0 5px #ffd166;background-image:radial-gradient(circle,#fffb 1.7px,#0000 2.3px),radial-gradient(circle,#fffb 1.7px,#0000 2.3px);background-size:14px 6px,14px 6px;background-position:7px 1px,7px calc(100% - 1px);background-repeat:repeat-x}
.qt-stage .qt-kindrow{border-bottom:2px dashed #ffd16655;padding-bottom:8px}
.qt-stage .qt-bin{border-color:#8a5a34;background:linear-gradient(#2d184099,#1a0b2499)}
.qt-stage .qt-binbtn{border-color:#ffd166;font-family:"Lilita One",system-ui,sans-serif;font-weight:400;letter-spacing:.3px}
.qt-stage .qt-pic{background:radial-gradient(ellipse at 50% 0,#fff4c21f,transparent 70%);border-radius:12px}
.qt-round.qt-stage{border:3px double #ffd166;background:linear-gradient(160deg,#2d1840,#221230)}
@media(max-width:560px){.qt-bins{grid-template-columns:minmax(0,1fr)}.qt-opt,.qt-ml,.qt-mr{font-size:17px}.qt-row{grid-template-columns:40px 22px minmax(0,1fr) auto;font-size:16px;gap:6px}.qt-grip{width:40px}
 .qt-mv{flex-direction:column;gap:4px}.qt-mv button{width:46px;height:44px}.qt-match{gap:8px 26px}.qt-ml,.qt-mr{padding:6px 8px;gap:6px}.qt-bd{min-width:26px;height:26px;font-size:14px}
 .qt-mark{width:44px;height:44px;font-size:17px}.qt-mark.tk{width:46px;height:46px}.qt-lpad{gap:5px}.qt-k{min-height:46px;font-size:18px}.qt-rq{font-size:19px}}
html.hq-hc .qt-opt,html.hq-hc .qt-row,html.hq-hc .qt-ml,html.hq-hc .qt-mr,html.hq-hc .qt-chip,html.hq-hc .qt-bin,html.hq-hc .qt-pool,html.hq-hc .qt-tip,html.hq-hc .qt-binbtn,html.hq-hc .qt-mv button,html.hq-hc .qt-k,html.hq-hc .qt-in,html.hq-hc .qt-mark,html.hq-hc .qt-round,html.hq-hc .qt-kind{background:#000!important;border-color:#fff!important;color:#fff!important;box-shadow:none!important}
html.hq-hc .qt-opt[aria-pressed="true"],html.hq-hc .qt-ml[aria-pressed="true"],html.hq-hc .qt-mr[aria-pressed="true"],html.hq-hc .qt-chip[aria-pressed="true"],html.hq-hc .qt-mark[aria-pressed="true"],html.hq-hc .qt-row.drag{border-color:#ffe45c!important;outline:4px solid #ffe45c!important}
html.hq-hc .qt-mark[aria-pressed="true"]{background:#ffe45c!important;color:#000!important}
html.hq-hc .qt .y:not(.qt-mk){border-color:#7dffa0!important;border-width:4px!important}html.hq-hc .qt .n:not(.qt-mk){border-color:#ff9a9d!important;border-width:4px!important;border-style:dashed!important}
html.hq-hc .qt-mk{border:0!important;background:none!important}html.hq-hc .qt-stage .qt-kind{-webkit-mask:none;mask:none}
html.hq-hc .qt-sort.has-sel .qt-binbtn{background:#ffe45c!important;color:#000!important}
html.hq-hc .qt-reg{fill:transparent;stroke:#fff}html.hq-hc .qt-reg.sel{fill:#ffe45c66;stroke:#ffe45c}html.hq-hc .qt-reg.tick{fill:transparent;stroke:none}html.hq-hc .qt-reg.tick.sel{fill:#ffe45c33}html.hq-hc .qt-reg.tick.y{fill:#7dffa033}html.hq-hc .qt-reg.tick.n{fill:#ff9a9d33}html.hq-hc .qt-grid{stroke:#888}
html.hq-hc .qt-storm .qt-bin{border-image:none}html.hq-hc .qt-binbtn{box-shadow:none}
html.hq-calm .qt *{transition:none!important;animation:none!important}
@media(min-width:900px) and (max-height:900px){.qt-multi{gap:6px}.qt-opt{min-height:50px;padding:6px 14px}.qt-order{gap:6px}.qt-row{min-height:52px}.qt-tip{padding:6px 12px;margin-bottom:8px}.qt-kindrow{margin-bottom:8px}.qt-status{margin-top:6px}.qt-acts{margin-top:6px}}
`;document.head.appendChild(s)}

let UID=0,ACTIVE=null;const LIVE=new Set();
function sweep(){LIVE.forEach(c=>{if(!c.el||!c.el.isConnected)c.off()})}
function kindLine(item){const T=TYPES[item.t];if(item.t==='multi')return`${T.ic} ${item.pick==='all'?'Choose all that apply':'Choose '+item.pick}`;return`${T.ic} ${T.name}`}
function mount(el,item,opt){if(!el||!item||!TYPES[item.t])return null;css();opt=opt||{};if(!item._ord&&['multi','order','match','sort'].includes(item.t))item=prep(item);
  if(el._qt)el._qt.off();sweep();
  const C={item,el,uid:++UID,mode:opt.mode||'prac',v:opt.value!=null?copyV(opt.value):blank(item),sel:null,locked:false,res:null,tip:!seen(item.t),lpad:false,
    value(){return copyV(C.v)},set(v){C.v=copyV(v);paint()},lock,paint,off,tall:false};
  el._qt=C;ACTIVE=C;LIVE.add(C);
  const NL=item.t==='spot'&&item.art&&item.art.numline?item.art.numline.n:0;
  const wantTall=()=>!!NL&&el.clientWidth>0&&el.clientWidth<57*NL+20;C.tall=wantTall();
  function wrap(){const T=TYPES[item.t],theme='qt-'+(O.theme||'storm');
    const tip=C.tip?`<div class="qt-tip" role="note" id="qtTip${C.uid}"><div class="qt-tipt"><b>${T.ic} How this works</b><p>${esc(T.tip)}</p></div><button type="button" class="btn qt-tipok" data-qtip="ok" data-qk="tip">Got it</button></div>`:'';
    return`<div class="qt ${theme} qt-t-${item.t}" data-qt="${item.t}" data-qid="${esc(item.id)}" data-padgroup="1" data-state="${C.locked?'locked':'open'}">
      <div class="qt-kindrow"><span class="qt-kind">${kindLine(item)}</span>${C.tip?'':`<button type="button" class="qt-how" data-qtip="show" data-qk="how">ⓘ How it works</button>`}</div>${tip}
      <div class="qt-body" data-padbody="1" id="qtBody${C.uid}">${body()}</div>
      <div class="qt-acts">${opt.say?`<button type="button" class="btn qt-say" data-qtsay="1" data-qk="say">🔊 Read aloud</button>`:''}<button type="button" class="btn pri qt-go" data-qtgo="1" data-qk="go" data-padnext="1">${esc(opt.label||(C.mode==='test'&&opt.defer?W_('save'):W_('check')))}</button><div class="qt-status" aria-live="polite" id="qtSt${C.uid}"></div></div></div>`}
  const L=()=>C.locked,mk=ok=>ok?'<span class="qt-mk y" aria-label="right">✓</span>':'<span class="qt-mk n" aria-label="not right">✗</span>';
  const dis=()=>L()?' disabled':'';
  function body(){const t=item.t,v=C.v,first=' qt-first';
    if(t==='multi'){const K=new Set(item.ok);return`<div class="qt-multi" role="group" aria-label="Choices">${item._ord.map((i,j)=>{const on=v.includes(i);let cls='';if(L())cls=on&&K.has(i)?' y':on?' n':K.has(i)?' m':'';
      return`<button type="button" class="qt-opt${cls}${j?'':first}" data-o="${i}" data-qk="o${i}" aria-pressed="${on}"${dis()}><span class="qt-box" aria-hidden="true">${on?'✓':''}</span><span>${esc(item.c[i])}</span>${L()&&(on||K.has(i))?mk(on&&K.has(i)):''}</button>`}).join('')}</div>`}
    if(t==='order'){const n=v.length;return`<ol class="qt-order" aria-label="Cards in order, top to bottom">${v.map((oi,p)=>`<li class="qt-row${L()?(oi===p?' y':' n'):''}" data-pos="${p}" data-oi="${oi}"><span class="qt-grip" data-grip="${p}" aria-hidden="true" title="Drag">⠿</span><span class="qt-num">${p+1}</span><span class="qt-txt">${esc(item.items[oi])}</span>
      ${L()?mk(oi===p):`<span class="qt-mv"><button type="button" class="qt-up${p?'':''}${p===0?'':''}" data-up="${p}" data-qk="u${oi}" aria-label="Move up: ${esc(item.items[oi])}"${p===0?' disabled':''}>▲</button><button type="button" class="qt-dn${p===0?first:''}" data-dn="${p}" data-qk="d${oi}" aria-label="Move down: ${esc(item.items[oi])}"${p===n-1?' disabled':''}>▼</button></span>`}</li>`).join('')}</ol>`}
    if(t==='match'){const s=C.sel,rOf=j=>v.indexOf(j);
      const bd=(k)=>k>=0?`<span class="qt-bd qt-c${k%5}" aria-hidden="true">${k+1}</span>`:'<span class="qt-bd e" aria-hidden="true"></span>';
      return`<div class="qt-match" id="qtMatch${C.uid}"><svg class="qt-lines" aria-hidden="true"></svg>
       <div class="qt-col qt-left" role="group" aria-label="Left cards"><div class="qt-colh">1. Tap one of these…</div>${item.pairs.map((p,i)=>`<button type="button" class="qt-ml${L()?(v[i]===i?' y':' n'):''}${i?'':first}" data-l="${i}" data-qk="l${i}" aria-pressed="${!!s&&s.side==='l'&&s.i===i}"${dis()} aria-label="${esc(p[0])}${v[i]>=0?', matched with '+esc(item.pairs[v[i]][1]):''}">${bd(v[i]>=0?i:-1)}<span>${esc(p[0])}</span>${L()?mk(v[i]===i):''}</button>`).join('')}</div>
       <div class="qt-col qt-right" role="group" aria-label="Right cards"><div class="qt-colh">2. …then its partner here</div>${item._ord.map(j=>{const i=rOf(j);return`<button type="button" class="qt-mr${L()&&i>=0?(i===j?' y':' n'):''}" data-r="${j}" data-qk="r${j}" aria-pressed="${!!s&&s.side==='r'&&s.i===j}"${dis()}>${bd(i)}<span>${esc(item.pairs[j][1])}</span>${L()&&i>=0?mk(i===j):''}</button>`}).join('')}</div></div>`}
    if(t==='sort'){const s=C.sel,chip=(i,j)=>{const x=item.items[i];return`<button type="button" class="qt-chip${L()?(v[i]===x[1]?' y':' n'):''}${j===0?first:''}" data-it="${i}" data-qk="c${i}" aria-pressed="${s===i}"${dis()}>${esc(x[0])}${L()?mk(v[i]===x[1]):''}</button>`};
      const pool=item._ord.filter(i=>v[i]<0);
      return`<div class="qt-sort${s!=null?' has-sel':''}"><div class="qt-pool"><div class="qt-poolh">${pool.length?'Cards to sort':'Every card is sorted'}</div><div class="qt-chips">${pool.map((i,j)=>chip(i,j)).join('')}</div>${s!=null&&v[s]>=0&&!L()?`<button type="button" class="qt-binbtn qt-back" data-bin="-1" data-qk="b-1">↩ Back to the pile</button>`:''}</div>
       <div class="qt-bins">${item.bins.map((b,k)=>`<div class="qt-bin" data-bin="${k}"><button type="button" class="qt-binbtn" data-bin="${k}" data-qk="b${k}"${dis()}>⬇ ${esc(b)}</button><div class="qt-chips" aria-label="In ${esc(b)}">${item._ord.filter(i=>v[i]===k).map(i=>chip(i,-1)).join('')}</div></div>`).join('')}</div></div>`}
    if(t==='spot'){const A=artOf(item,C.tall),[W,H]=A.vb,K=okIds(item),N=A.regions.length;let li=0;
      const cls=r=>(r.tick?'tick ':r.dot?'dot ':'')+(L()?(K.includes(r.id)?'y':r.id===v?'n':''):r.id===v?'sel':'');
      return`<div class="qt-pic${A.tall?' tall':''}${A.numline?' nl':''}" style="aspect-ratio:${W}/${H}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(item.alt||'Picture for the question')}">${A.bg}${A.regions.map(r=>shapeOf(r,cls(r))).join('')}<g class="qt-fg">${A.fg||''}</g></svg>
       ${A.regions.map((r,j)=>{const tk=!!r.tick,lab=tk?'':LET[li++],st=`left:${(100*r.at[0]/W).toFixed(2)}%;top:${(100*r.at[1]/H).toFixed(2)}%`;
         const c=L()?(K.includes(r.id)?' y':r.id===v?' n':''):'';
         return`<button type="button" class="qt-mark${tk?' tk':''}${c}${j?'':first}" data-spot="${esc(r.id)}" data-qk="s${esc(r.id)}" style="${st}" aria-pressed="${r.id===v}" aria-label="${tk?'Tick '+(j+1)+' of '+N+(A.tall?' from the bottom':' from the left'):'Spot '+lab}"${dis()}>${lab}</button>`}).join('')}</div>`}
    if(t==='type'){const r=L()?(C.res&&C.res.ok?' y':' n'):'';
      return`<div class="qt-typed"><input class="qt-in${r}" id="qtIn${C.uid}" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40" enterkeyhint="done" aria-label="Type your answer" placeholder="Type here" data-qk="in" value="${esc(v)}"${dis()}>
       <button type="button" class="btn qt-padbtn${C.lpad?'':first}" data-qtpad="1" data-qk="pad" aria-expanded="${C.lpad}">🔤 Letter keys</button></div>
       <div class="qt-lpad" role="group" aria-label="Letter keys"${C.lpad&&!L()?'':' hidden'}>${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch=>`<button type="button" class="qt-k${C.lpad&&ch==='A'?first:''}" data-qtk="${ch}" data-qk="k${ch}">${ch}</button>`).join('')}${'0123456789'.split('').map(ch=>`<button type="button" class="qt-k qt-kd" data-qtk="${ch}" data-qk="k${ch}">${ch}</button>`).join('')}<button type="button" class="qt-k w2" data-qtk=" " data-qk="ksp" aria-label="Space">Space</button><button type="button" class="qt-k" data-qtk="-" data-qk="kdash" aria-label="Dash">-</button><button type="button" class="qt-k" data-qtk="." data-qk="kdot" aria-label="Point">.</button><button type="button" class="qt-k" data-qtk="/" data-qk="kslash" aria-label="Fraction bar">/</button><button type="button" class="qt-k w2" data-qtk="bk" data-qk="kbk" aria-label="Erase the last letter">⌫</button></div>`}
    return''}
  function status(){const st=el.querySelector('#qtSt'+C.uid);if(!st)return;if(L()){st.textContent='';return}const r=ready(item,C.v);let m=r.msg||'';
    if(item.t==='match'&&C.sel)m+=' · now tap its partner on the '+(C.sel.side==='l'?'right':'left');
    if(item.t==='sort'&&C.sel!=null)m+=' · now tap a group';
    st.textContent=m;const g=el.querySelector('.qt-go');if(g)g.setAttribute('aria-disabled',String(!r.ok))}
  function lines(){if(item.t!=='match')return;const box=el.querySelector('#qtMatch'+C.uid),svg=box&&box.querySelector('.qt-lines');if(!svg)return;
    box.classList.toggle('narrow',box.offsetWidth>0&&box.offsetWidth<520);if(box.classList.contains('narrow')){svg.innerHTML='';return}
    const off=b=>{let x=0,y=0,e=b;while(e&&e!==box){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:b.offsetWidth,h:b.offsetHeight}};
    let s='';C.v.forEach((j,i)=>{if(j<0)return;const a=box.querySelector(`[data-l="${i}"]`),b=box.querySelector(`[data-r="${j}"]`);if(!a||!b)return;const A=off(a),B=off(b);
      s+=`<line class="qt-c${i%5}" x1="${A.x+A.w}" y1="${A.y+A.h/2}" x2="${B.x}" y2="${B.y+B.h/2}" style="background:none"/>`});svg.innerHTML=s}
  function paint(){C.tall=wantTall();const a=document.activeElement,k=a&&el.contains(a)&&a.dataset?a.dataset.qk:null;
    const b=el.querySelector('#qtBody'+C.uid);if(b)b.innerHTML=body();else el.innerHTML=wrap();const q=el.querySelector('.qt');if(q)q.dataset.state=L()?'locked':'open';
    status();lines();
    const q_=x=>{try{return el.querySelector(`[data-qk="${window.CSS&&CSS.escape?CSS.escape(x):x}"]`)}catch(e){return null}};
    if(k){let n=q_(k);if((!n||n.disabled)&&/^[ud]/.test(k))n=q_((k[0]==='u'?'d':'u')+k.slice(1));
      if(!n||n.disabled)n=el.querySelector('.qt-first:not([disabled])')||el.querySelector('.qt-go');if(n)try{n.focus({preventScroll:true})}catch(e){}}}
  function full(){C.tall=wantTall();el.innerHTML=wrap();status();lines()}
  function say(){const t=item.t;let s=item.q+'. ';
    if(t==='multi')s+=(item.pick==='all'?'Choose all that apply. ':'Choose '+item.pick+'. ')+item._ord.map(i=>item.c[i]).join('. ');
    else if(t==='order')s+='Cards: '+C.v.map(i=>item.items[i]).join('. ');
    else if(t==='match')s+='Left: '+item.pairs.map(p=>p[0]).join('. ')+'. Right: '+item._ord.map(j=>item.pairs[j][1]).join('. ');
    else if(t==='sort')s+='Groups: '+item.bins.join(', ')+'. Cards: '+item._ord.map(i=>item.items[i][0]).join('. ');
    HQ_Q.say(s)}
  function submit(){if(L())return;const r=ready(item,C.v);if(!r.ok){const st=el.querySelector('#qtSt'+C.uid);if(st){st.textContent=r.msg+(item.t==='multi'&&item.pick!=='all'?' (pick exactly '+item.pick+')':'');st.classList.add('qt-warn')}return}
    const v=copyV(C.v),res=score(item,v);if(opt.onSubmit)try{opt.onSubmit(v,res)}catch(e){}}
  function lock(res){C.locked=true;C.res=res||score(item,C.v);C.sel=null;paint();const g=el.querySelector('.qt-go');if(g&&document.activeElement===g)try{g.blur()}catch(e){}}
  function click(e){const b=e.target.closest('button,[data-spot],.qt-bin');if(!b||!el.contains(b))return;const d=b.dataset;
    if(d.qtip==='ok'){C.tip=false;setSeen(item.t,true);full();const h=el.querySelector('.qt-first:not([disabled])')||el.querySelector('.qt-how');if(h)try{h.focus({preventScroll:true})}catch(x){}return}
    if(d.qtip==='show'){C.tip=true;full();const t=el.querySelector('.qt-tipok');if(t)try{t.focus({preventScroll:true})}catch(x){}return}
    if(d.qtsay){say();return}
    if(d.qtgo){submit();return}
    if(L()||b.disabled)return;const t=item.t,v=C.v;
    if(t==='multi'&&d.o!=null){const i=+d.o,at=v.indexOf(i);if(at>=0)v.splice(at,1);else{if(item.pick!=='all'&&v.length>=+item.pick){const st=el.querySelector('#qtSt'+C.uid);if(st)st.textContent=`You picked ${item.pick}. Tap one to un-pick it first.`;return}v.push(i)}paint();return}
    if(t==='order'&&(d.up!=null||d.dn!=null)){const p=+(d.up!=null?d.up:d.dn),q=d.up!=null?p-1:p+1;if(q<0||q>=v.length)return;[v[p],v[q]]=[v[q],v[p]];paint();return}
    if(t==='match'){const s=C.sel;
      if(d.l!=null){const i=+d.l;if(s&&s.side==='r'){pair(i,s.i);return}if(v[i]>=0&&!s){v[i]=-1;C.sel={side:'l',i};paint();return}C.sel=s&&s.side==='l'&&s.i===i?null:{side:'l',i};paint();return}
      if(d.r!=null){const j=+d.r,i=v.indexOf(j);if(s&&s.side==='l'){pair(s.i,j);return}if(i>=0&&!s){v[i]=-1;C.sel={side:'r',i:j};paint();return}C.sel=s&&s.side==='r'&&s.i===j?null:{side:'r',i:j};paint();return}}
    if(t==='sort'){if(d.it!=null){const i=+d.it;C.sel=C.sel===i?null:i;paint();return}
      if(d.bin!=null){if(C.sel==null){const st=el.querySelector('#qtSt'+C.uid);if(st)st.textContent='Tap a card first, then its group.';return}const k=+d.bin;v[C.sel]=k;C.sel=null;paint();
        if(k>=0){const nx=el.querySelector('.qt-pool .qt-chip');if(nx)try{nx.focus({preventScroll:true})}catch(x){}}return}}
    if(t==='spot'&&d.spot!=null){C.v=String(d.spot);paint();return}
    if(t==='type'){if(d.qtpad){C.lpad=!C.lpad;paint();return}if(d.qtk!=null){const inp=el.querySelector('#qtIn'+C.uid),k=d.qtk;let s=inp?inp.value:String(C.v||'');s=k==='bk'?s.slice(0,-1):s.length<40?s+k.toLowerCase():s;C.v=s;if(inp)inp.value=s;status();return}}}
  function pair(i,j){const v=C.v;const o=v.indexOf(j);if(o>=0)v[o]=-1;v[i]=j;C.sel=null;paint()}
  function input(e){if(e.target&&e.target.id==='qtIn'+C.uid){C.v=e.target.value;status()}}
  function key(e){if(e.target&&e.target.id==='qtIn'+C.uid&&e.key==='Enter'){e.preventDefault();e.stopPropagation();submit()}}
  let D=null;
  function pdown(e){if(item.t!=='order'||L())return;const row=e.target.closest('.qt-row');if(!row||!el.contains(row)||e.target.closest('button'))return;
    if(e.pointerType!=='mouse'&&!e.target.closest('.qt-grip'))return;if(e.button>0)return;e.preventDefault();
    D={row,y0:e.clientY,moved:false,id:e.pointerId};row.classList.add('drag');try{row.setPointerCapture(e.pointerId)}catch(x){}}
  function pmove(e){if(!D||e.pointerId!==D.id)return;const dy=e.clientY-D.y0;if(Math.abs(dy)>4)D.moved=true;D.row.style.transform=`translateY(${dy}px)`;
    const list=D.row.parentNode,rows=[...list.children].filter(r=>r!==D.row),r0=D.row.getBoundingClientRect(),mid=r0.top+r0.height/2;
    let before=null;for(const r of rows){const b=r.getBoundingClientRect();if(mid<b.top+b.height/2){before=r;break}}
    const cur=D.row.nextElementSibling;if(before!==cur&&!(before===null&&!cur)){const top0=D.row.getBoundingClientRect().top;list.insertBefore(D.row,before);const top1=D.row.getBoundingClientRect().top;D.y0+=top1-top0;D.row.style.transform=`translateY(${e.clientY-D.y0}px)`}}
  function pup(e){if(!D||e.pointerId!==D.id)return;const list=D.row.parentNode;D.row.classList.remove('drag');D.row.style.transform='';
    C.v=[...list.children].map(r=>+r.dataset.oi);D=null;paint()}
  el.addEventListener('click',click);el.addEventListener('input',input);el.addEventListener('keydown',key);
  el.addEventListener('pointerdown',pdown);el.addEventListener('pointermove',pmove);el.addEventListener('pointerup',pup);el.addEventListener('pointercancel',pup);
  let ro=null;try{if(window.ResizeObserver){ro=new ResizeObserver(()=>{if(NL&&wantTall()!==C.tall)paint();else lines()});ro.observe(el)}}catch(e){}
  const padOn=()=>{if(!el.isConnected){off();return}if(item.t==='type'&&!C.lpad&&!L()){C.lpad=true;paint()}};window.addEventListener('hq-pad',padOn);
  if(item.t==='type'&&window.HQ_PAD&&HQ_PAD.on)C.lpad=true;
  function off(){el.removeEventListener('click',click);el.removeEventListener('input',input);el.removeEventListener('keydown',key);el.removeEventListener('pointerdown',pdown);el.removeEventListener('pointermove',pmove);el.removeEventListener('pointerup',pup);el.removeEventListener('pointercancel',pup);
    window.removeEventListener('hq-pad',padOn);LIVE.delete(C);if(ro)try{ro.disconnect()}catch(e){}if(el._qt===C)el._qt=null}
  full();return C}

function round(el,items,o){if(!el||!items||!items.length)return null;css();o=o||{};let i=0,right=0,phase=o.invite===false?'q':'invite';
  const head=()=>`<h3>🌟 ${esc(W_('bonus'))}${phase==='q'&&items.length>1?` <span style="font-size:16px;opacity:.8">${i+1} of ${items.length}</span>`:''}</h3>`;
  function invite(){el.innerHTML=`<div class="qt-round qt-invite qt-${O.theme||'storm'}" id="qtRound" data-phase="invite" data-i="0" data-n="${items.length}">${head()}<p class="qt-rsub">${esc(o.inviteText||W_('invite'))}</p>
     <div class="qt-acts"><button type="button" class="btn pri" data-qtbonus="go">${esc(W_('try'))} ▶</button><button type="button" class="btn" data-qtbonus="skip">${esc(W_('skip'))}</button></div></div>`;
    el.querySelector('[data-qtbonus="go"]').onclick=()=>{phase='q';draw();const f=el.querySelector('.qt-first:not([disabled])')||el.querySelector('.qt-tipok');if(f)try{f.focus({preventScroll:true})}catch(e){}
      try{el.querySelector('#qtRound').scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}};
    el.querySelector('[data-qtbonus="skip"]').onclick=()=>{phase='skip';el.innerHTML=`<p class="qt-status qt-skipped" id="qtRound" data-phase="skip" style="text-align:center">${esc(W_('skipped'))}</p>`;try{if(o.onSkip)o.onSkip()}catch(e){}}}
  function draw(){const it=items[i];el.innerHTML=`<div class="qt-round qt-${O.theme||'storm'}" id="qtRound" data-phase="q" data-i="${i}" data-n="${items.length}">${head()}<p class="qt-rsub">${esc(W_('bonusSub'))}</p>
     <div class="qt-rq" id="qtRq">${esc(it.q)}</div><div id="qtRw"></div><div class="qt-fb" id="qtRfb" role="status"></div><div class="qt-acts" id="qtRacts"></div></div>`;
    let last=null;
    const go=()=>mount(el.querySelector('#qtRw'),it,{mode:'mission',say:true,onSubmit:(v,res)=>{last={v,res};const c=el.querySelector('#qtRw')._qt;if(c)c.lock(res);if(res.ok)right++;
      const fb=el.querySelector('#qtRfb');fb.className='qt-fb'+(res.ok?'':' bad');let extra='';try{extra=o.onAnswer?o.onAnswer(it,res,v)||'':''}catch(e){}
      fb.innerHTML=feedback(it,res,v)+(extra?' '+extra:'');record(it,res,'mission');
      const acts=el.querySelector('#qtRacts');acts.innerHTML=i+1<items.length?`<button type="button" class="btn pri" data-qtnext="1">${esc(W_('next'))}</button>`:`<span class="qt-status" style="margin:0">✓ ${esc(W_('done'))}${items.length>1?': '+right+' of '+items.length+' right':''}</span>`;
      const nb=acts.querySelector('[data-qtnext]');if(nb){nb.onclick=()=>{i++;draw();const f=el.querySelector('.qt-first:not([disabled])');if(f)try{f.focus({preventScroll:true})}catch(e){}try{el.querySelector('#qtRound').scrollIntoView({block:'nearest'})}catch(e){}};try{nb.focus({preventScroll:true})}catch(e){}}
      try{acts.scrollIntoView({block:'nearest'})}catch(e){}}});
    const Q=s=>el.querySelector(s);
    if(window.HQ_FLAG)HQ_FLAG.button(Q('#qtRound'),()=>({sub:it.sub,teks:it.teks,where:W_('bonus'),q:it.q,c:[],right:answerText(it),pick:last?valueText(it,last.v):'',ok:last?!!last.res.ok:null}));
    if(window.HQ_ASK&&HQ_ASK.on())HQ_ASK.gate({host:Q('#qtRound'),before:Q('#qtRq'),hide:[Q('#qtRq'),Q('#qtRw'),Q('#qtRfb'),Q('#qtRacts')],q:it.q,sub:it.sub,kind:TYPES[it.t].name.toLowerCase(),
      onDone:()=>{go();const f=el.querySelector('.qt-first:not([disabled])')||el.querySelector('.qt-tipok');if(f)try{f.focus({preventScroll:true})}catch(e){}}});else go()}
  if(phase==='invite')invite();else draw();return{get i(){return i},get right(){return right},get phase(){return phase}}}

function check(items){const bad=[],ids=new Set(),uniq=a=>new Set(a).size===a.length,txt=s=>typeof s==='string'&&s.trim().length>0;
  (items||[]).forEach((x,k)=>{const at=(x&&x.id)||('#'+k),B=m=>bad.push(at+': '+m);if(!x||typeof x!=='object'){B('not an item');return}
    if(!txt(x.id))B('no id');else if(ids.has(x.id))B('id used twice');else ids.add(x.id);
    if(!TYPES[x.t])B('unknown kind '+x.t);if(!txt(x.q))B('no question');if(!txt(x.why))B('no explanation');if(!txt(x.teks))B('no TEKS');if(!txt(x.sub))B('no subject');
    if(x.t==='multi'){if(!Array.isArray(x.c)||x.c.length<4||!x.c.every(txt)||!uniq(x.c))B('needs 4 or more different choices');
      if(!Array.isArray(x.ok)||x.ok.length<2||!uniq(x.ok)||!x.ok.every(i=>Number.isInteger(i)&&i>=0&&i<(x.c||[]).length))B('needs 2 or more right answers, each a real choice');
      else if(x.ok.length>=x.c.length)B('every choice is right');
      if(!(x.pick==='all'||(Number.isInteger(x.pick)&&x.pick===(x.ok||[]).length)))B('pick must be "all" or the number of right answers')}
    if(x.t==='order'){if(!Array.isArray(x.items)||x.items.length<3||x.items.length>6||!x.items.every(txt)||!uniq(x.items))B('needs 3 to 6 different cards (one right order)')}
    if(x.t==='match'){const p=x.pairs;if(!Array.isArray(p)||p.length<3||p.length>5||!p.every(q=>Array.isArray(q)&&q.length===2&&txt(q[0])&&txt(q[1])))B('needs 3 to 5 pairs');
      else{if(!uniq(p.map(q=>q[0])))B('two left cards are the same');if(!uniq(p.map(q=>q[1])))B('two right cards are the same')}}
    if(x.t==='sort'){if(!Array.isArray(x.bins)||x.bins.length<2||x.bins.length>3||!x.bins.every(txt)||!uniq(x.bins))B('needs 2 or 3 different groups');
      if(!Array.isArray(x.items)||x.items.length<4||!x.items.every(q=>Array.isArray(q)&&txt(q[0])&&Number.isInteger(q[1])&&q[1]>=0&&q[1]<(x.bins||[]).length))B('needs 4 or more cards, each with a real group');
      else{if(!uniq(x.items.map(q=>q[0])))B('two cards are the same');(x.bins||[]).forEach((b,k)=>{if(!x.items.some(q=>q[1]===k))B('group "'+b+'" has no card')})}}
    if(x.t==='spot'){let A=null;try{A=artOf(x)}catch(e){B('picture fails: '+e.message)}
      if(A){const rid=A.regions.map(r=>r.id);if(A.regions.length<3)B('needs 3 or more spots');if(!uniq(rid))B('two spots share an id');{const k=okIds(x);if(!k.length||!k.every(id=>rid.includes(id)))B('the right spot "'+k.join()+'" is not on the picture')}
        A.regions.forEach(r=>{if(!(r.poly||r.rect||r.circle))B('spot '+r.id+' has no shape');if(!(r.at[0]>=0&&r.at[0]<=A.vb[0]&&r.at[1]>=0&&r.at[1]<=A.vb[1]))B('spot '+r.id+' button is off the picture');if(!txt(r.name))B('spot '+r.id+' has no name')})}}
    if(x.t==='type'){if(!Array.isArray(x.accept)||!x.accept.length||!x.accept.every(a=>txt(a)&&normTxt(a)))B('needs accepted answers');
      else if((x.reject||[]).some(r=>x.accept.some(a=>normTxt(a)===normTxt(r))))B('an answer is both accepted and rejected')}});
  return bad}
function pickSet(items,n){const by={};shuffle(items).forEach(x=>(by[x.t]=by[x.t]||[]).push(x));const ks=shuffle(Object.keys(by)),out=[];
  while(out.length<n&&ks.some(k=>by[k].length))for(const k of ks){if(out.length>=n)break;if(by[k].length)out.push(by[k].shift())}return out}
function solve(el,right){const C=el&&(el._qt||(el.querySelector&&[...el.querySelectorAll('*')].map(x=>x._qt).find(Boolean)));if(!C)return false;const it=C.item,t=it.t;let v;
  if(t==='multi'){v=it.ok.slice();if(!right){const w=it.c.map((_,i)=>i).find(i=>!it.ok.includes(i));v[0]=w}}
  else if(t==='order'||t==='match'){v=idx(t==='order'?it.items.length:it.pairs.length);if(!right)[v[0],v[1]]=[v[1],v[0]]}
  else if(t==='sort'){v=it.items.map(x=>x[1]);if(!right)v[0]=(v[0]+1)%it.bins.length}
  else if(t==='spot'){const k=okIds(it);v=right?k[0]:artOf(it).regions.find(r=>!k.includes(r.id)).id}
  else v=right?it.accept[0]:'zzzz';
  C.set(v);const g=C.el.querySelector('.qt-go');if(g)g.click();return true}
function say(s){try{if(O.speak){O.speak(s);return}if(window.SV&&SV.say){SV.say(s);return}const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(s);u.rate=window.HQ_PREFS?HQ_PREFS.rate():.95;S.speak(u)}catch(e){}}
function sayText(item){const t=item.t;let s=item.q+'. ';if(t==='multi')s+=(item.pick==='all'?'Choose all that apply. ':'Choose '+item.pick+'. ')+(item._ord||idx(item.c.length)).map(i=>item.c[i]).join('. ');
  else if(t==='order')s+='Put these in order: '+(item._ord||idx(item.items.length)).map(i=>item.items[i]).join('. ');
  else if(t==='match')s+='Match: '+item.pairs.map(p=>p[0]).join('. ')+'. With: '+(item._ord||idx(item.pairs.length)).map(j=>item.pairs[j][1]).join('. ');
  else if(t==='sort')s+='Groups: '+item.bins.join(', ')+'. Cards: '+(item._ord||idx(item.items.length)).map(i=>item.items[i][0]).join('. ');return s}

window.HQ_Q={init(o){O=Object.assign(O,o||{});return this},TYPES,KINDS,mount,score,answerText,valueText,feedback,ready,prep,record,recordSet,round,check,pickSet,solve,say,sayText,
  seen,setSeen,get active(){return ACTIVE},pure:{fresh,norm:normQt,normTxt,lev,typeOk,artOf,okIds},sweep,get live(){return LIVE.size}};
})();
