(function(){
'use strict';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const when=d=>{try{return new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return''}};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const LIST={r:'ready',b:'bench',t:'task',p:'prac'};

function fresh(){return{v:1,ready:[],bench:[],task:[],prac:[],rate:[],help:{}}}
function norm(a){
  if(!a||typeof a!=='object'||Array.isArray(a))return fresh();
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
  for(const k of['ready','bench','task','prac','rate'])a[k]=Array.isArray(a[k])?a[k].filter(obj):[];
  if(!obj(a.help))a.help={};
  const n=v=>Math.max(0,+v||0),s=(v,max)=>v==null?'':String(v).slice(0,max||200);
  const per=p=>{const o={};if(obj(p))for(const id in p)if(Array.isArray(p[id]))o[id]=[n(p[id][0]),n(p[id][1])];return o};
  const nms=p=>{const o={};if(obj(p))for(const id in p)o[id]=s(p[id]);return o};
  a.ready.forEach(x=>{x.d=n(x.d);x.ref=s(x.ref,60);x.r=n(x.r);x.n=n(x.n);x.ok=!!x.ok;x.per=per(x.per);x.nm=nms(x.nm);x.rec=(Array.isArray(x.rec)?x.rec:[]).map(v=>s(v,60))});
  a.bench.forEach(x=>{x.d=n(x.d);x.ref=s(x.ref,60);x.r=n(x.r);x.n=n(x.n);x.pct=Math.min(100,Math.round(n(x.pct)));x.per=per(x.per);x.nm=nms(x.nm);if(x.typed!=null)x.typed=Array.isArray(x.typed)?[n(x.typed[0]),n(x.typed[1])]:[0,0];if(x.chg!=null)x.chg=n(x.chg)});
  a.task.forEach(x=>{x.d=n(x.d);x.ref=s(x.ref,60);x.name=s(x.name);x.pts=n(x.pts);x.max=n(x.max);x.parts=(Array.isArray(x.parts)?x.parts:[]).map(v=>v?1:0);x.rc=s(x.rc);x.rt=s(x.rt,400)});
  a.prac.forEach(x=>{x.d=n(x.d);x.ref=s(x.ref,60);x.name=s(x.name);x.r=n(x.r);x.n=n(x.n)});
  a.rate.forEach(x=>{x.d=n(x.d);x.k=s(x.k,2);x.ref=s(x.ref,80);x.name=s(x.name);x.sub=s(x.sub,20);x.teks=s(x.teks,40);x.v=['got','almost','help'].includes(x.v)?x.v:'almost';if(x.seen)x.seen=n(x.seen)});
  for(const id in a.help){const h=a.help[id];if(!obj(h)){delete a.help[id];continue}h.q=n(h.q);h.h=n(h.h);h.e=n(h.e);h.nm=s(h.nm);if(h.own!=null)h.own=n(h.own);if(h.ownN!=null)h.ownN=n(h.ownN);if(h.s!=null)h.s=n(h.s);if(h.nf!=null)h.nf=n(h.nf)}
  if(a.fast!=null){if(!obj(a.fast))a.fast={};for(const id in a.fast){const h=a.fast[id];if(!obj(h)){delete a.fast[id];continue}h.n=n(h.n);h.fixed=n(h.fixed);h.nm=s(h.nm)}}
  a.v=1;return a}
function flags(a){const last={};a.rate.forEach(r=>{last[r.k+':'+r.ref]=r});return Object.values(last).filter(r=>r.v==='help'&&!r.seen).sort((x,y)=>y.d-x.d)}
function latest(list){const m={};list.forEach(x=>{if(!m[x.ref]||m[x.ref].d<=x.d)m[x.ref]=x});return Object.values(m).sort((x,y)=>y.d-x.d)}
const pctOf=(r,n)=>n?Math.round(100*r/n):0;

let O={wallet:()=>({}),save:()=>{},earn:()=>0,pop:()=>{},speak:()=>{},words:{},pre:{},tasks:[],teks:{},subs:[],lessons:{},info:()=>null,src:()=>null,
  cleared:()=>[],wingSkills:()=>[],example:()=>null,tally:()=>{},tools:()=>'',root:()=>null,show:()=>{},openLesson:null};
const DEF={theme:'',coin:'coins',parents:'Mom or Dad',
  wingTitle:'Check yourself',wingSub:'Quick checks, a benchmark and a real-world task. None of them lock anything.',
  ready:'Readiness check',readySub:'A few quick questions on the skills this unit builds on. It tells you if you are ready or if a warm-up would help. You can start the unit either way.',
  readyYes:'You are ready!',readyNo:'A quick warm-up will help',readyGo:'Go to the missions',
  bench:'Benchmark',benchSub:'A mix of questions from every skill you have cleared in this wing. It is a test: no hints, and nothing is lost if you miss.',
  task:'Performance task',taskSub:'One real problem in parts. Take your time and use your tools.',
  prac:'Practice',pracSub:'First the skill underneath, then the skill itself. Hints and examples are open.',
  autoNote:'Your HQ picked this to help with a skill that was tricky.',
  rateQ:'How do you feel about this one?',got:"I've got it",almost:'Almost',help:'Need help',
  rateSaved:{got:'Saved. Nice work!',almost:'Saved. A little more practice and you will have it.',help:'Saved. Mom or Dad will see it, and asking for help is a smart move.'},
  helpBtn:'Help me solve this',exBtn:'Show an example',withHelp:'with help',
  ownTitle:'Now one on your own',ownWhy:'You got that one with help. Try one like it with no hints, just to see if the skill is yours. You can skip it, and a miss here never counts against you.',ownGo:'Try one',ownYes:'You did that one all by yourself!',ownNo:'Not yet. That is OK: this skill just needs a little more practice.',
  rushTitle:'Read it again',rushMsg:'That was a quick tap. Read the question one more time: what is it really asking? This one is a free second look, and the quick tap does not count.',
  qtTitle:'New question types',qtChip:'Try the new kinds: pick all, put in order, match, sort, tap the spot, type it',qtSub:'Six new kinds of questions, like the ones on real tests: pick all that apply, put in order, match pairs, sort into groups, tap the right spot and type the answer. Each one shows how it works the first time.',
  checkTitle:'Check my answers',checkSub:'Look over every answer before it is scored. Tap Change on any one you want to fix. There is no rush.',checkGo:'I checked. Score it',
  typeHere:'Type your answer',lockIn:'Lock it in',
  pay:{ready:10,bench:4,prac:4,task:10,own:10},passPct:80,lowPct:60,maxAuto:2,bank:{}};
function T(k){const w=O.words||{};return w[k]!=null?w[k]:DEF[k]}
function payFor(k){return Math.max(0,Math.round(+Object.assign({},DEF.pay,(O.words||{}).pay)[k]||0))}
function W(){const w=O.wallet()||{};w.assess=norm(w.assess);return w}
function subOf(id){return O.subs.find(s=>s.id===id)||{id:'',name:'',col:'var(--line)',ic:'•'}}
function skill(id){const t=O.teks[id];if(t)return{id,name:t.name,code:t.code||'',sub:t.sub||'',own:true};
  const p=((O.pre||{}).skills||{})[id];return p?{id,name:p.name,code:p.code||'',sub:p.sub||'math',own:false}:null}
function under(id){const e=((O.pre||{}).map||{})[id];return e&&Array.isArray(e.pre)?e.pre.filter(p=>skill(p)):[]}
function hasQ(id){try{return!!O.src(id)}catch(e){return false}}
function canReady(id){return!!O.teks[id]&&under(id).some(hasQ)}
function canPrac(id){return!!skill(id)&&(hasQ(id)||under(id).some(hasQ))}
function benchSkills(sub){let c=[];try{c=O.cleared(sub)||[]}catch(e){}c=c.filter(hasQ);if(c.length)return c;let a=[];try{a=O.wingSkills(sub)||[]}catch(e){}return a.filter(hasQ)}
function canBench(sub){let a=[];try{a=O.wingSkills(sub)||[]}catch(e){}return a.some(hasQ)}
function taskOf(id){return(O.tasks||[]).find(t=>t.id===id)||null}

const ext={
  info(k,ref){
    if(k==='r'){if(!canReady(ref))return null;const s=skill(ref);return{name:T('ready')+': '+s.name,sub:s.sub,teks:ref}}
    if(k==='b'){if(!canBench(ref))return null;return{name:subOf(ref).name+' '+T('bench').toLowerCase(),sub:ref,teks:''}}
    if(k==='t'){const t=taskOf(ref);return t?{name:T('task')+': '+t.name,sub:t.sub,teks:(t.teks||[])[0]||''}:null}
    if(k==='p'){if(!canPrac(ref))return null;const s=skill(ref);return{name:T('prac')+': '+s.name,sub:s.sub,teks:s.own?ref:''}}
    if(k==='q'){if(!qItems(ref).length)return null;return{name:T('qtTitle')+': '+subOf(ref).name,sub:ref,teks:''}}
    return null},
  count(k,ref,since,w){if(k==='q'){const q=(w||W()).qt;return q&&Array.isArray(q.sets)?q.sets.filter(x=>x&&x.sub===ref&&(+x.d||0)>=(since||0)).length:0}
    const l=LIST[k];if(!l)return 0;const a=w&&w.assess?norm(w.assess):W().assess;return a[l].filter(x=>x.ref===ref&&x.d>=(since||0)).length},
  flags(){return flags(W().assess).map(r=>({name:r.name,sub:r.sub,d:r.d}))},
  plays(){return 0},
  list(){const out=[];O.subs.forEach(s=>{
    if(canBench(s.id))out.push({k:'b',ref:s.id,name:ext.info('b',s.id).name,sub:s.id});
    (O.tasks||[]).filter(t=>t.sub===s.id).forEach(t=>out.push({k:'t',ref:t.id,name:T('task')+': '+t.name,sub:s.id}));
    Object.keys(O.teks).filter(id=>O.teks[id].sub===s.id&&canReady(id)).forEach(id=>out.push({k:'r',ref:id,name:T('ready')+': '+O.teks[id].name,sub:s.id}));
    Object.keys(O.teks).filter(id=>O.teks[id].sub===s.id&&canPrac(id)&&hasQ(id)).forEach(id=>out.push({k:'p',ref:id,name:T('prac')+': '+O.teks[id].name,sub:s.id}))});
    return out},
  card(sub){const f=flags(W().assess).filter(r=>r.sub===sub);if(!f.length)return'';
    return`<span class="sch-line as-flagline"><i>${esc(T('help'))}</i><b>🙋 ${esc(f[0].name)}</b>${f.length>1?' · +'+(f.length-1)+' more':''}</span>`}};

function css(){if(document.getElementById('asCss'))return;const s=document.createElement('style');s.id='asCss';s.textContent=`
.as{max-width:900px;margin:0 auto}
.as-top{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:flex-start;justify-content:space-between}
.as-kick{font-size:14px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;color:var(--yel)}
.as h2{font-size:clamp(26px,3.6vw,38px);margin:2px 0 0;line-height:1.15}
.as-dots{display:flex;gap:6px;margin:14px 0 4px;flex-wrap:wrap}.as-dots i{width:26px;height:8px;border-radius:4px;background:var(--line)}
.as-dots i.on{background:var(--yel)}.as-dots i.ok{background:var(--grn)}.as-dots i.no{background:var(--dim)}
.as-card{background:var(--panel);border:2px solid var(--line);border-radius:18px;padding:16px 18px;margin-top:12px;font-size:18px;line-height:1.5}
.as-card h3{font-size:23px;margin:0 0 6px}.as-card p{margin:0 0 10px}
.as-step{font-size:15px;font-weight:800;color:var(--yel)}
.as-q{font-size:22px;font-weight:700;margin:6px 0 12px;line-height:1.35}
.as-art{display:flex;justify-content:center;margin:0 0 12px;overflow-x:auto}.as-art svg{max-width:100%;height:auto}
.as-ch{display:grid;gap:10px}
.as-c{min-height:54px;text-align:left;border-radius:14px;border:2px solid var(--line);background:var(--panel2);padding:10px 14px;font-weight:600;font-size:19px;line-height:1.35;font-family:inherit;color:inherit;cursor:pointer}
.as-c:hover:not([disabled]){border-color:var(--dim)}.as-c.right{background:#12301f;border-color:var(--grn)}.as-c.wrong{background:#3a1416;border-color:var(--red,#ff5a5f)}.as-c.sel{border-color:var(--yel);background:#2c240c}
.as-fb{margin-top:12px;font-size:18px;min-height:1.5em}.as-fb b{color:var(--grn)}.as-fb.bad b{color:#ff9a9d}
.as-tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;align-items:center}
.as-help{margin-top:12px;background:var(--panel2);border:2px solid var(--teal,#35c2b4);border-radius:14px;padding:12px 14px;font-size:18px;line-height:1.45;text-align:left}
.as,.as-card,.as-help,.as-own,#asHelpBox,#asOwnBox,#asReview,#asResult{scroll-margin-top:calc(var(--hq-top,72px) + 8px)}
.as-yourq{display:none}
@media(max-width:600px){.as-yourq{display:block;position:sticky;top:var(--hq-top,0px);z-index:2;margin:-12px -14px 8px;padding:8px 14px;background:var(--panel2,#1b3043);border-bottom:2px solid var(--teal,#35c2b4);border-radius:12px 12px 0 0;font-size:16px;line-height:1.3;font-weight:700;max-height:30vh;overflow:auto}.as-yourq small{display:block;font-weight:800;font-size:13px;color:var(--yel)}}
.as-help h4{margin:0 0 6px;font-size:19px;font-family:inherit}.as-help p{margin:6px 0}
.as-help .exq{font-weight:700;font-size:19px;margin:4px 0 8px}
.as-steps{list-style:none;margin:8px 0;padding:0;display:grid;gap:8px}
.as-steps li{border-left:4px solid var(--yel);background:#00000033;border-radius:10px;padding:8px 12px}.as-steps li b.n{color:var(--yel)}
.as-ans{font-weight:800;color:var(--grn)}
.as-note{font-size:15px;color:var(--dim)}
.as-c.sel{border-color:var(--yel);background:#2c240c}
.as-typed{background:var(--panel2);border:2px dashed var(--yel);border-radius:14px;padding:12px 14px}
.as-typelab{display:block;font-size:16px;font-weight:800;color:var(--yel);margin-bottom:8px}
.as-numrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.as-num{flex:1 1 130px;min-width:0;max-width:220px;min-height:54px;font-weight:800;font-size:24px;line-height:1.2;font-family:inherit;text-align:center;border-radius:12px;border:2px solid var(--line);background:#0000004d;color:inherit;padding:6px 10px}
.as-num:focus{outline:3px solid var(--yel);outline-offset:2px}.as-num.right{border-color:var(--grn);background:#12301f}.as-num.wrong{border-color:var(--red,#ff5a5f);background:#3a1416}
.as-unit{font-size:20px;font-weight:800}.as-sign{min-width:54px}
.as-pad{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px;max-width:340px}
.as-k{min-height:52px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:inherit;font-weight:800;font-size:22px;line-height:1;font-family:inherit;cursor:pointer;padding:0}
.as-k:hover:not([disabled]){border-color:var(--dim)}.as-k:focus-visible{outline:3px solid var(--yel);outline-offset:2px}.as-k[disabled]{opacity:.45;cursor:default}
.as-k.w2{grid-column:span 2}.as-k.ok{background:var(--yel);border-color:var(--yel);color:#1a1200;font-size:19px}
.as-fb.note b{color:var(--yel)}
.as-rev{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px;counter-reset:rv}
.as-rev li{counter-increment:rv;display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:4px 10px;align-items:center;background:var(--panel2);border-radius:12px;padding:8px 10px}
.as-rev li::before{content:counter(rv);grid-row:1/3;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:var(--line)}
.as-rev .rq{font-size:16px;line-height:1.3}.as-rev .ra{grid-column:2;font-size:17px}.as-rev .ra b{color:var(--yel)}.as-rev .btn{grid-row:1/3;grid-column:3}
.as-own{margin-top:12px;background:#2a2108;border:2px solid var(--yel);border-radius:14px;padding:12px 14px;text-align:left;font-size:17px;line-height:1.45}
.as-own h4{margin:0 0 4px;font-size:20px;font-family:inherit;color:var(--yel)}.as-own p{margin:0}.as-own .as-q{font-size:20px}
.as-more{display:contents}.as-more[hidden]{display:none}
.as-rate{margin:14px auto 0;max-width:560px;background:var(--panel2);border:2px solid var(--line);border-radius:14px;padding:12px 14px;text-align:left}
.as-rate b.h{display:block;font-size:18px;margin-bottom:8px}
.as-rate .row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.as-rate button{min-height:56px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:inherit;font-weight:700;font-size:16px;line-height:1.2;font-family:inherit;padding:6px 4px;cursor:pointer}
.as-rate button:hover{border-color:var(--yel)}.as-rate button span{display:block;font-size:22px}
.as-rate .saved{font-size:17px}
.as-box{margin:14px auto 0;max-width:560px;text-align:left;background:#241a36;border:2px solid #9b7bd1;border-radius:14px;padding:10px 14px;font-size:17px}
.as-wing h3{font-size:18px;color:var(--yel);margin:0 0 4px}.as-wing p{margin:0 0 8px;font-size:15px}
.as-chips{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px}
.as-chip{display:flex;flex-direction:column;gap:2px;align-items:flex-start;text-align:left;min-height:64px;border-radius:12px;border:2px solid var(--line);background:var(--panel2);color:inherit;font:inherit;padding:8px 12px;cursor:pointer}
.as-chip:hover{border-color:var(--yel)}.as-chip b{font-size:17px;line-height:1.2}.as-chip small{font-size:14px;color:var(--dim);line-height:1.25}
.as-list{display:grid;gap:10px;margin-top:12px}
.as-item{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;align-items:center;background:var(--panel);border:2px solid var(--line);border-radius:14px;padding:10px 14px}
.as-item b.t{display:block;font-size:19px;line-height:1.25}.as-item small{display:block;color:var(--dim);font-size:15px;line-height:1.3}
.as-pill{display:inline-block;border-radius:999px;padding:1px 10px;font-size:14px;font-weight:800;white-space:nowrap;background:#ffffff14;margin-right:6px}
.as-pill.ok{background:#12301f;color:#a5e8b5}.as-pill.warm{background:#3a2f0c;color:#ffe9a8}.as-pill.flag{background:#3b2a52;color:#e7d4ff}
.as-bars{display:grid;gap:8px;margin:8px 0}
.as-bar{display:grid;grid-template-columns:minmax(0,1fr) 110px 86px;gap:10px;align-items:center;font-size:16px}
.as-bar .tr{height:12px;border-radius:8px;background:#0000004d;overflow:hidden}.as-bar .tr i{display:block;height:100%;border-radius:8px;background:var(--grn)}
.as-bar .tr i.low{background:var(--yel)}.as-bar .n{text-align:right;font-weight:800;white-space:nowrap}
.as-big{font-size:clamp(30px,5vw,46px);font-weight:800;color:var(--yel);line-height:1.1;margin:4px 0}
.as-scene{background:var(--panel2);border-radius:14px;padding:12px 14px;border-left:5px solid var(--yel)}
.as-facts{margin:8px 0 0;padding-left:22px}.as-facts li{margin:3px 0}
.as-txt{width:100%;min-height:76px;font-weight:400;font-size:17px;line-height:1.4;font-family:inherit;border-radius:12px;border:2px solid var(--line);background:#0000004d;color:inherit;padding:8px 12px}
.as-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
.as-prow{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--line)}
.as-prow>span:first-child{flex:1 1 240px}.as-psub{font-size:19px;margin:14px 0 0}
.as-storm .as-card,.as-storm .as-item{border-radius:8px}.as-stage .as-card,.as-stage .as-item{border-radius:10px}
@media(max-width:560px){.as-card{padding:14px}.as-q{font-size:20px}.as-item{grid-template-columns:minmax(0,1fr)}.as-item .btn{width:100%}
 .as-bar{grid-template-columns:minmax(0,1fr) 70px}.as-bar .tr{grid-column:1/-1;order:3}.as-rate button{font-size:14px}
 .as-rev li{grid-template-columns:30px minmax(0,1fr)}.as-rev .btn{grid-row:auto;grid-column:2;justify-self:start}}
@media(min-width:1024px){.as-kick,.as-step,.as-note{font-size:16px}.as-pill{font-size:15px}.as-chip small,.as-item small{font-size:16px}}
`;document.head.appendChild(s)}
function theme(){return'as'+(T('theme')?' as-'+T('theme'):'')}

function shuf(q){if(q.type==='num')return Object.assign({},q);const order=shuffle(q.c.map((_,i)=>i));return Object.assign({},q,{c:order.map(i=>q.c[i]),a:order.indexOf(q.a||0)})}
function draw(skills,n){const out=[],seen=new Set(),mk=skills.map(id=>({id,f:O.src(id),got:0,miss:0})).filter(x=>x.f);if(!mk.length)return out;
  const quota=Math.ceil(n/mk.length);let g=0,i=0;
  while(out.length<n&&g++<n*40){const x=mk[i%mk.length];i++;if(x.got>=quota&&mk.some(y=>y.got<quota&&y.miss<12))continue;
    let q=null;try{q=x.f()}catch(e){}
    if(q&&q.q&&Array.isArray(q.c)&&!seen.has(q.q)){seen.add(q.q);out.push(Object.assign(shuf(q),{skill:x.id}));x.got++;x.miss=0}else x.miss++}
  return out}
const fmtNum=n=>(n<0?'−':'')+Math.abs(+n).toLocaleString('en-US',{maximumFractionDigits:4});
function numOf(v){let s=String(v==null?'':v).trim().replace(/[−–]/g,'-').replace(/^[a-zA-Z]\s*=/,'').replace(/[$,%\s]/g,'').replace(/[a-zA-Z°.]+$/,m=>/^\.\d/.test(m)?m:'');
  if(!s)return null;const f=s.match(/^(-?\d+)\/(\d+)$/);if(f)return+f[2]?+f[1]/+f[2]:null;
  return/^-?(\d+\.?\d*|\.\d+)$/.test(s)?+s:null}
function numOk(q,v){const x=numOf(v);return x!=null&&Math.abs(x-q.num)<1e-6}
function numShow(q){return(q.pre?q.pre+(/[=]$/.test(q.pre)?' ':''):'')+fmtNum(q.num)+(q.post?(q.post==='%'?'':' ')+q.post:'')}
function asTyped(q){if(!q||q.type==='num'||q.key==null||/\bwhich\b/i.test(q.q))return null;
  const m=String(q.key).match(/^([^\d−-]*)([−-])?(\d[\d,]*\.?\d*)([^\d]*)$/);if(!m)return null;
  const pre=m[1].trim(),post=m[4].trim(),num=(m[2]?-1:1)*parseFloat(m[3].replace(/,/g,''));
  if(isNaN(num)||/[\/:]/.test(pre+post)||/[<>≤≥≠]/.test(pre+post)||pre.length>6||post.length>16)return null;
  return Object.assign({},q,{type:'num',num,pre,post})}
function bankQ(x,id){if(!x||!x.q)return null;
  if(x.num!=null&&!isNaN(+x.num))return{q:String(x.q),type:'num',num:+x.num,pre:x.pre||'',post:x.post||'',c:[],a:0,why:x.why||'',teks:id,skill:id,bank:1};
  if(!Array.isArray(x.c)||x.c.length<3)return null;return Object.assign(shuf({q:String(x.q),c:x.c.map(String),a:0,why:x.why||'',teks:id}),{skill:id,bank:1})}
function benchQs(skills,n){const qs=draw(skills,n),bank=T('bank')||{},seen={};
  skills.forEach(id=>{const items=shuffle(Array.isArray(bank[id])?bank[id]:[]),mine=qs.map((q,j)=>q.skill===id?j:-1).filter(j=>j>=0);
    const k=Math.min(items.length,Math.ceil(mine.length/3));for(let i=0;i<k;i++){const b=bankQ(items[i],id);if(b&&!seen[b.q]){seen[b.q]=1;qs[mine[mine.length-1-i]]=b}}});
  let typed=qs.filter(q=>q.type==='num').length;const want=Math.ceil(qs.length/3);
  for(let j=0;j<qs.length&&typed<want;j++){if(qs[j].bank)continue;const t=asTyped(qs[j]);if(t){qs[j]=t;typed++}}
  return shuffle(qs)}

let S=null;
const KICK={r:'🚦',b:'📊',t:'🎯',p:'🛟',q:'🆕'};
const LEAVE={r:'◀ Leave check',b:'◀ Leave test',t:'◀ Leave task',p:'◀ Leave practice',q:'◀ Leave practice'};
function isTest(){return!!S&&S.k!=='p'&&S.k!=='q'}
const QOK=()=>!!window.HQ_Q;
function qItems(sub){if(!QOK())return[];const L=Array.isArray(O.qitems)?O.qitems:(window.HQ_QITEMS||[]);return L.filter(x=>x&&HQ_Q.TYPES[x.t]&&O.teks[x.teks]&&(!sub||x.sub===sub))}
function qtQ(it){return{qt:true,t:it.t,item:HQ_Q.prep(it),q:it.q,c:[],a:-1,teks:it.teks,skill:it.teks,why:it.why||'',id:it.id}}
function mixQt(qs,skills,n,sub){if(!QOK()||!qs.length)return qs;const pool=shuffle(qItems(sub).filter(x=>skills.includes(x.teks)));const used=new Set(),usedSk=new Set();let k=0;
  for(const it of pool){if(k>=n)break;if(used.has(it.t)||usedSk.has(it.teks))continue;
    let j=-1;for(let i=qs.length-1;i>0;i--){const q=qs[i];if(q.skill===it.teks&&!q.qt&&q.type!=='num'&&!q.bank){j=i;break}}
    if(j<0)continue;qs[j]=Object.assign(qtQ(it),{skill:qs[j].skill});used.add(it.t);usedSk.add(it.teks);k++}
  return qs}
function qtChipFor(sub){const SH={multi:'pick all',order:'put in order',match:'match',sort:'sort',spot:'tap the spot',type:'type it'},have=new Set(qItems(sub).map(x=>x.t)),k=Object.keys(SH).filter(t=>have.has(t)).map(t=>SH[t]);
  return k.length?'Try the new kinds: '+k.join(', '):T('qtChip')}
function qtSkills(sub){return[...new Set(qItems(sub).map(x=>x.teks))]}
function start(k,ref){css();if(window.HQ_CLASS&&(LIST[k]||k==='q'))try{HQ_CLASS.started(k,ref)}catch(e){}
  if(k==='t')return startTask(ref);
  let qs=[],title='',sub='',why='';
  if(k==='r'){if(!canReady(ref))return false;const s=skill(ref),u=under(ref).filter(hasQ).slice(0,3);qs=mixQt(draw(u,Math.max(6,u.length*3)),u,1,s.sub);title=s.name;sub=s.sub;why=T('readySub')}
  else if(k==='b'){const sk=shuffle(benchSkills(ref));if(!sk.length)return false;qs=mixQt(benchQs(sk,Math.max(6,Math.min(12,sk.length*2))),sk,2,ref);
    if(qs.length>1&&qs[0].qt){const j=qs.findIndex(q=>!q.qt);if(j>0)[qs[0],qs[j]]=[qs[j],qs[0]]}title=subOf(ref).name;sub=ref;why=T('benchSub')}
  else if(k==='q'){const its=QOK()?HQ_Q.pickSet(qItems(ref),6):[];qs=its.map(qtQ);title=subOf(ref).name;sub=ref;why=T('qtSub')}
  else if(k==='p'){if(!canPrac(ref))return false;const s=skill(ref),u=under(ref).filter(hasQ).slice(0,2),self=hasQ(ref);
    qs=(u.length?draw(u,self?3:5):[]).concat(self?draw([ref],u.length?3:5):[]);title=s.name;sub=s.sub;why=T('pracSub')}
  else return false;
  if(!qs.length)return false;
  S={k,ref,title,sub,why,qs,i:-1,log:[],right:0,helped:{},own:{},locked:false,defer:k==='b',pick:[],chg:0,back:false};draw0();O.show();return true}
function head(){const name={r:T('ready'),b:T('bench'),p:T('prac'),t:T('task'),q:T('qtTitle')}[S.k];
  return`<div class="as-top"><div><div class="as-kick">${KICK[S.k]} ${esc(name)}</div><h2>${esc(S.title)}</h2></div><button class="btn ghost" data-as="quit">${esc(LEAVE[S.k]||'Leave')}</button></div>`}
function draw0(){const R=O.root();if(!R)return;
  R.innerHTML=`<div class="${theme()}" id="asRun" data-mode="${S.k}" data-phase="intro">${head()}
   <div class="as-card"><p>${esc(S.why)}</p><p><b>${S.qs.length} questions.</b> ${S.k==='p'?'Tap <b>'+esc(T('helpBtn'))+'</b> any time you get stuck.':S.k==='q'?'Each one is checked right away, with an explanation. Nothing here counts against you.':S.defer?'Answers are not marked one by one. At the end you get a <b>'+esc(T('checkTitle'))+'</b> screen, and you can change any answer before it is scored. Some answers are typed in'+(S.qs.some(q=>q.qt)?', and some are new kinds of questions.':'.'):'There are no strikes, and you can leave any time.'}</p>
   <div class="as-row"><button class="btn pri" data-as="go">Start ▶</button></div></div></div>`;
  const b=R.querySelector('[data-as="go"]');if(b)try{b.focus({preventScroll:true})}catch(e){}}
function padHtml(act){const k=(c,l,x)=>`<button type="button" class="as-k${x||''}" data-as="key" data-k="${c}" aria-label="${l||c}">${c==='bk'?'⌫':c==='-'?'−':c}</button>`;
  return`<div class="as-pad" id="asPad" role="group" aria-label="Number pad">${k(7)}${k(8)}${k(9)}${k('bk','Erase the last one')}${k(4)}${k(5)}${k(6)}${k('/','Fraction bar')}${k(1)}${k(2)}${k(3)}${k('.','Decimal point')}${O.neg?k('-','Negative or positive'):''}${k(0,'',O.neg?'':' w2')}<button type="button" class="as-k ok w2" data-as="${act}num" data-padok="1">${esc(T('lockIn'))} ✓</button></div>`}
function touchy(){try{return!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches)}catch(e){return false}}
function padKey(c){const inp=document.getElementById('asNum');if(!inp||inp.disabled)return;let v=inp.value;
  if(c==='bk')v=v.slice(0,-1);else if(c==='-')v=/^[-−]/.test(v.trim())?v.trim().replace(/^[-−]\s*/,''):'-'+v.trim();
  else if(v.length<14)v+=c;inp.value=v;const fb=document.getElementById('asFb');if(fb&&/Type a number first/.test(fb.textContent))fb.textContent=''}
function answerHtml(q,act){
  if(q.qt)return`<div class="as-qtbox" id="asCh" data-qt="${esc(q.t)}"></div>`;
  if(q.type==='num')return`<div class="as-typed" id="asCh"><label class="as-typelab" for="asNum">⌨️ ${esc(T('typeHere'))}</label><div class="as-numrow">${q.pre?`<span class="as-unit">${esc(q.pre)}</span>`:''}<input class="as-num" id="asNum" type="text" inputmode="${touchy()?'none':'decimal'}" enterkeyhint="done" autocomplete="off" maxlength="14" aria-label="${esc(T('typeHere'))}">${q.post?`<span class="as-unit">${esc(q.post)}</span>`:''}</div>${padHtml(act)}</div>`;
  return`<div class="as-ch" id="asCh">${q.c.map((c,i)=>`<button class="as-c" data-as="${act}" data-i="${i}">${i+1}. ${esc(c)}</button>`).join('')}</div>`}
const rightText=q=>q.qt?HQ_Q.answerText(q.item):q.type==='num'?numShow(q):q.c[q.a];
function pickText(q,p){if(!p)return'(no answer yet)';if(q.qt)return HQ_Q.valueText(q.item,p.qv);if(q.type==='num')return(q.pre?q.pre+' ':'')+String(p.v)+(q.post?' '+q.post:'');return q.c[p.i]}
function pickOk(q,p){return!!p&&(q.qt?HQ_Q.score(q.item,p.qv).ok:q.type==='num'?numOk(q,p.v):p.i===q.a)}
function drawQ(){const R=O.root();if(!R||!S)return;const q=S.qs[S.i],sk=skill(q.skill)||{name:''},math=(sk.sub||S.sub)==='math';S.locked=false;
  const dots=S.qs.map((_,j)=>`<i class="${S.defer?(j===S.i?'on':S.pick[j]?'sel':''):j<S.i?(S.log[j]&&S.log[j].ok?'ok':'no'):j===S.i?'on':''}"></i>`).join('');
  R.innerHTML=`<div class="${theme()}" id="asRun" data-mode="${S.k}" data-phase="q">${head()}<div class="as-dots" aria-hidden="true">${dots}</div>
   <div class="as-card"><div class="as-step">Question ${S.i+1} of ${S.qs.length}${S.k!=='b'&&sk.name?' · '+esc(sk.name):''}</div>
    <div class="as-q" id="asQ">${esc(q.q)}</div>${q.art?`<div class="as-art">${q.art}</div>`:''}
    ${answerHtml(q,'ans')}
    <div class="as-fb" id="asFb" role="status"></div><div id="asOwnBox"></div>
    <div class="as-tools">${isTest()||q.qt?'':helpBtns(q)}${math?O.tools(isTest()?'test':'practice'):''}<button class="btn" data-as="say">Read aloud</button><button class="btn pri hidden" id="asNext" data-as="next">Next ▶</button></div>
    <div id="asHelpBox"></div></div></div>`;
  if(q.qt){const s=S;HQ_Q.mount(R.querySelector('#asCh'),q.item,{mode:isTest()?'test':'prac',defer:S.defer,value:S.defer&&S.pick[S.i]?S.pick[S.i].qv:undefined,onSubmit:v=>{if(S===s)answer(-1,null,v)}})}
  if(S.defer&&S.pick[S.i])showPick();
  if(!isTest()&&!q.qt)attach(q,R.querySelector('#asHelpBox'),kind=>{if(S&&!S.locked){const h=S.helped[S.i]||(S.helped[S.i]={});h[kind]=1}})
  askFlag(q,R)}
function askFlag(q,R){const A=window.HQ_ASK;if(!A||!A.hasWallet())return;const run=R.querySelector('#asRun'),card=R.querySelector('.as-card');if(!run||!card)return;
  const s=S,i0=S.i,where={b:'Test',q:'Readiness check',p:'Practice'}[S.k]||'Tests',sub=(skill(q.skill)||{}).sub||S.sub;
  if(window.HQ_FLAG)HQ_FLAG.button(card,()=>{const done=s===S&&s.i===i0&&s.locked&&!s.defer,last=done?s.log[s.log.length-1]:null;let pick='';
    if(done){if(q.type==='num'){const inp=R.querySelector('#asNum');pick=inp?inp.value:''}else if(!q.qt){const w=R.querySelector('#asCh .as-c.wrong');pick=w?String(w.textContent).replace(/^\d+\.\s*/,''):q.c[q.a]}}
    return{sub,teks:q.skill,where,q:q.q,c:q.c?q.c.slice():[],right:String(rightText(q)),pick,ok:last?!!last.ok:null}});
  if(s.defer&&s.pick[i0])return;
  s.asking=true;run.dataset.phase='ask';
  A.gate({host:card,before:R.querySelector('#asQ'),hide:[R.querySelector('#asQ'),R.querySelector('#asCh'),R.querySelector('#asFb'),R.querySelector('.as-tools'),R.querySelector('#asHelpBox')],
    q:q.q,sub,kind:q.qt?'question':q.type==='num'?'type the answer':'multiple choice',
    onDone:()=>{if(S!==s||s.i!==i0)return;s.asking=false;run.dataset.phase='q';const f=R.querySelector('#asCh .as-c:not([disabled]),#asNum')||R.querySelector('#asCh .qt-first:not([disabled])')||R.querySelector('#asCh button');if(f&&!(window.HQ_PAD&&HQ_PAD.on)&&!touchy())try{f.focus({preventScroll:true})}catch(e){}}})}
function showPick(){const R=O.root(),q=S.qs[S.i],p=S.pick[S.i];if(!p)return;
  if(q.qt){}
  else if(q.type==='num'){const inp=R.querySelector('#asNum');if(inp&&inp.value!==String(p.v))inp.value=p.v}
  else R.querySelectorAll('#asCh .as-c').forEach((b,j)=>{b.classList.toggle('sel',j===p.i);b.setAttribute('aria-pressed',j===p.i)});
  const fb=R.querySelector('#asFb');fb.className='as-fb note';fb.innerHTML=`Saved: <b>${esc(pickText(q,p))}</b>. You can change it now or on the check screen.`;
  const n=R.querySelector('#asNext');n.textContent=S.back||S.i+1>=S.qs.length?esc(T('checkTitle'))+' ▶':'Next ▶';n.classList.remove('hidden')}
function typedValue(){const R=O.root(),inp=R&&R.querySelector('#asNum'),fb=R&&R.querySelector('#asFb');if(!inp)return null;
  if(numOf(inp.value)==null){if(fb){fb.className='as-fb';fb.textContent='Type a number first.'}if(!(window.HQ_PAD&&HQ_PAD.on)&&!touchy())try{inp.focus()}catch(e){}return null}return inp.value.trim()}
function answer(i,typed,qv){if(!S||S.locked||S.asking||S.i<0)return;const R=O.root(),q=S.qs[S.i];if(!q)return;const isNum=q.type==='num';
  if(q.qt)return answerQt(R,q,qv);
  if(isNum){if(typed==null)typed=typedValue();if(typed==null)return}else if(!(i>=0&&i<q.c.length))return;
  if(S.defer){const was=S.pick[S.i],now=isNum?{v:String(typed)}:{i};if(S.back&&was&&(isNum?was.v!==now.v:was.i!==now.i))S.chg++;S.pick[S.i]=now;showPick();
    const n=R.querySelector('#asNext');try{n.focus({preventScroll:true})}catch(e){}return}
  S.locked=true;const ok=isNum?numOk(q,typed):i===q.a;
  if(isNum){const inp=R.querySelector('#asNum');if(inp){inp.value=typed;inp.disabled=true;inp.classList.add(ok?'right':'wrong')}R.querySelectorAll('#asCh button').forEach(b=>b.disabled=true)}
  else R.querySelectorAll('#asCh .as-c').forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
  const help=S.helped[S.i]||null;
  if(ok)S.right++;{const ent={teks:q.skill,ok,help};if(help&&!ownCan(q))ent.nf=1;S.log.push(ent)}
  const fb=R.querySelector('#asFb');fb.className='as-fb'+(ok?'':' bad');
  fb.innerHTML=ok?`<b>Right!</b>${S.k==='p'&&q.why?' '+esc(q.why):''}`:`<b>Not this time.</b> The answer is "${esc(rightText(q))}".${S.k==='p'&&q.why?' '+esc(q.why):''}`;
  if(ok&&help&&S.k==='p'){const j=S.log.length-1,s=S;ownOffer({q,box:R.querySelector('#asOwnBox'),onDone:r=>{if(s.log[j])s.log[j].own=!!r}})}
  const n=R.querySelector('#asNext');n.textContent=S.i+1>=S.qs.length?'See how I did ▶':'Next ▶';n.classList.remove('hidden');try{n.focus({preventScroll:true})}catch(e){}}
function answerQt(R,q,qv){if(qv==null)return;
  if(S.defer){const was=S.pick[S.i],now={qv};if(S.back&&was&&JSON.stringify(was.qv)!==JSON.stringify(qv))S.chg++;S.pick[S.i]=now;showPick();
    const n=R.querySelector('#asNext');try{n.focus({preventScroll:true})}catch(e){}seeFb(R);return}
  S.locked=true;const res=HQ_Q.score(q.item,qv),ok=res.ok,box=R.querySelector('#asCh');if(box&&box._qt)box._qt.lock(res);
  if(ok)S.right++;S.log.push({teks:q.skill,ok,help:null,qt:q.t});HQ_Q.record(q.item,res,isTest()?'test':'prac');
  const fb=R.querySelector('#asFb');fb.className='as-fb'+(ok?'':' bad');
  fb.innerHTML=S.k==='q'?HQ_Q.feedback(q.item,res,qv):ok?'<b>Right!</b>':HQ_Q.feedback(q.item,res,qv,{why:false});
  const n=R.querySelector('#asNext');n.textContent=S.i+1>=S.qs.length?'See how I did ▶':'Next ▶';n.classList.remove('hidden');try{n.focus({preventScroll:true})}catch(e){}
  seeFb(R)}
function seeFb(R){const fb=R&&R.querySelector('#asFb'),n=R&&R.querySelector('#asNext');try{if(fb)fb.scrollIntoView({block:'nearest'});if(n)n.scrollIntoView({block:'nearest'})}catch(e){}}
function next(){if(!S)return;try{O.speak('')}catch(e){}OW=null;
  if(S.defer){if(S.i>=0&&!S.pick[S.i])return;if(S.back||S.i+1>=S.qs.length)return review()}
  else if(S.i+1>=S.qs.length)return finish();
  S.i++;drawQ();try{O.root().scrollIntoView({block:'start'})}catch(e){}}
function review(){const R=O.root();if(!R||!S)return;S.back=true;if(window.HQ_TOOLS)try{HQ_TOOLS.close()}catch(e){}
  R.innerHTML=`<div class="${theme()}" id="asRun" data-mode="${S.k}" data-phase="review">${head()}
   <div class="as-card" id="asReview"><h3>🔎 ${esc(T('checkTitle'))}</h3><p>${esc(T('checkSub'))}</p>
    <ol class="as-rev">${S.qs.map((q,j)=>`<li><span class="rq">${esc(q.q)}</span><span class="ra">Your answer: <b>${esc(pickText(q,S.pick[j]))}</b></span><button class="btn" data-as="chg" data-i="${j}" aria-label="Change answer ${j+1}">Change</button></li>`).join('')}</ol>
    <div class="as-row"><button class="btn pri" id="asScore" data-as="score">✅ ${esc(T('checkGo'))} ▶</button></div></div></div>`;
  try{R.scrollIntoView({block:'start'})}catch(e){}}
function score(){if(!S||!S.defer)return;S.log=[];S.right=0;S.qs.forEach((q,j)=>{const ok=pickOk(q,S.pick[j]);if(ok)S.right++;S.log.push(Object.assign({teks:q.skill,ok,help:null,typed:q.type==='num'},q.qt?{qt:q.t}:{}));
    if(q.qt)HQ_Q.record(q.item,HQ_Q.score(q.item,S.pick[j]?S.pick[j].qv:null),'test')});finish()}
function perSkill(log){const per={};log.forEach(x=>{const p=per[x.teks]||(per[x.teks]=[0,0]);p[1]++;if(x.ok)p[0]++});return per}
function names(per){const nm={};Object.keys(per).forEach(id=>{const s=skill(id);nm[id]=s?s.name+(s.code?' ('+s.code+')':''):id});return nm}
function barsHtml(per,nm,kid){return`<div class="as-bars">${Object.keys(per).map(id=>{const p=per[id],pc=pctOf(p[0],p[1]),name=String((nm&&nm[id])||id);
  return`<div class="as-bar"><span>${esc(kid?name.replace(/\s*\([^)]*\)\s*$/,''):name)}</span><span class="tr" role="img" aria-label="${+p[0]||0} of ${+p[1]||0} right"><i class="${pc<T('lowPct')?'low':''}" style="width:${pc}%"></i></span><span class="n">${+p[0]||0} of ${+p[1]||0}</span></div>`}).join('')}</div>`}
function missHtml(){const m=S.qs.map((q,j)=>({q,j})).filter(x=>S.log[x.j]&&!S.log[x.j].ok);if(!m.length)return'';
  return`<div class="as-card"><h3>Look at these again</h3><ol class="as-steps">${m.map(x=>`<li><b>${esc(x.q.q)}</b>${S.defer&&S.pick[x.j]?'<br>You said: '+esc(pickText(x.q,S.pick[x.j])):''}<br>Answer: <span class="as-ans">${esc(rightText(x.q))}</span>${x.q.why?'<br>'+esc(x.q.why):''}</li>`).join('')}</ol></div>`}
function pay(n,teks,note){if(!n)return 0;let g=0;try{g=+O.earn(n,teks||'','assess',note)||0}catch(e){}if(g)setTimeout(()=>{try{O.pop(g,'',note)}catch(e){}},300);return g}
function tallyLog(log){const per={};log.forEach(x=>{if(!x||!x.teks)return;const p=per[x.teks]||(per[x.teks]=[0,0]);p[1]++;if(x.ok)p[0]++});
  Object.keys(per).forEach(id=>{if(O.teks[id])try{O.tally(id,per[id][1],per[id][0])}catch(e){}})}
function finish(){const R=O.root();if(!R||!S)return;const s=S,k=s.k,n=s.log.length,per=perSkill(s.log),nm=names(per),pct=pctOf(s.right,n),w=W(),a=w.assess,d=Date.now();
  let body='',got=0;const sub=subOf(s.sub);
  const base=s.log.filter(x=>!x.qt),bper=perSkill(base),bpct=pctOf(base.filter(x=>x.ok).length,base.length);
  if(k==='r'){const weak=Object.keys(bper).filter(id=>bper[id][1]-bper[id][0]>=2),ok=!weak.length&&(base.length?bpct:pct)>=60; // one slip on a skill is not a gap: 2 misses of its 3 questions is
    a.ready.push({d,ref:s.ref,r:s.right,n,ok,per,nm,rec:weak});if(a.ready.length>40)a.ready=a.ready.slice(-40);O.save(w);got=pay(payFor('ready'),'',T('ready'));
    body=`<div class="as-card" id="asResult" data-ok="${ok?1:0}"><div class="as-big">${ok?'✅ '+esc(T('readyYes')):'🧩 '+esc(T('readyNo'))}</div>
     <p>${s.right} of ${n} right on the skills <b>${esc(s.title)}</b> builds on.${ok?' Jump in whenever you like.':' That is good to know before you start. You can still start any time.'}</p>${barsHtml(per,nm,true)}
     ${weak.length?`<div class="as-list">${weak.map(id=>`<div class="as-item"><span><b class="t">🧩 Warm up: ${esc((skill(id)||{}).name||id)}</b><small>5 quick questions with hints open${O.lessons[id]?', or read the lesson':''}</small></span><span class="as-row" style="margin:0"><button class="btn pri" data-asx="p:${esc(id)}">Warm up ▶</button>${O.lessons[id]?`<button class="btn" data-lesson="${esc(id)}">📘 Lesson</button>`:''}</span></div>`).join('')}</div>`:''}
     <div class="as-row"><button class="btn${ok?' pri':''}" data-wing="${esc(s.sub)}">${esc(T('readyGo'))} ▶</button></div></div>`}
  else if(k==='b'){const ty=s.log.filter(x=>x.typed),tr=ty.filter(x=>x.ok).length;
    a.bench.push({d,ref:s.ref,r:s.right,n,pct,per,nm,typed:[tr,ty.length],chg:s.chg});if(a.bench.length>30)a.bench=a.bench.slice(-30);O.save(w);got=pay(payFor('bench')*s.right,'',T('bench'));
    body=`<div class="as-card" id="asResult"><div class="as-big">${pct}%</div><p>${s.right} of ${n} right across ${Object.keys(per).length} skill${Object.keys(per).length>1?'s':''} in ${esc(sub.name)}.${ty.length?` Typed answers: ${tr} of ${ty.length}.`:''}${(()=>{const qq=s.log.filter(x=>x.qt);return qq.length?` New kinds of questions: ${qq.filter(x=>x.ok).length} of ${qq.length}.`:''})()}${s.chg?` You fixed ${s.chg} answer${s.chg>1?'s':''} on the check screen: that is what careful test-takers do.`:''}</p><h3>By skill</h3>${barsHtml(per,nm,true)}
     <div class="as-row"><button class="btn pri" data-wing="${esc(s.sub)}">Back to ${esc(sub.name)}</button><button class="btn" data-asx="b:${esc(s.ref)}">Take it again</button></div></div>`}
  else if(k==='q'){HQ_Q.recordSet(s.ref,s.right,n);got=pay(payFor('prac')*s.right,'',T('qtTitle'));
    body=`<div class="as-card" id="asResult"><div class="as-big">${s.right} of ${n}</div><p>${s.right===n?'Every one right. You know how these work now.':'Now you know how these work. They show up in missions and benchmarks too.'}</p>
     <ol class="as-steps">${s.qs.map((q,j)=>`<li><b class="n">${esc(HQ_Q.TYPES[q.t].ic+' '+HQ_Q.TYPES[q.t].name)} ${s.log[j]&&s.log[j].ok?'✓':'✗'}</b> ${esc(q.q)}${s.log[j]&&!s.log[j].ok?'<br>Answer: <span class="as-ans">'+esc(rightText(q))+'</span>':''}</li>`).join('')}</ol>
     <div class="as-row"><button class="btn pri" data-wing="${esc(s.sub)}">Back to ${esc(sub.name)}</button><button class="btn" data-asx="q:${esc(s.ref)}">Try another set</button></div></div>`}
  else{a.prac.push({d,ref:s.ref,name:s.title,r:s.right,n});if(a.prac.length>60)a.prac=a.prac.slice(-60);O.save(w);got=pay(payFor('prac')*s.right,'',T('prac'));
    body=`<div class="as-card" id="asResult"><div class="as-big">${s.right} of ${n}</div><p>${pct>=T('passPct')?'That practice paid off.':'Every one of these makes the next mission easier.'}</p>${barsHtml(per,nm,true)}
     <div class="as-row"><button class="btn pri" data-wing="${esc(s.sub)}">Back to ${esc(sub.name)}</button><button class="btn" data-asx="p:${esc(s.ref)}">Practice again</button></div></div>`}
  tallyLog(s.log);
  const extra=noteAnswers(s.log,{mode:k,ref:s.ref});
  let doneBox='';if(window.HQ_CLASS&&HQ_CLASS.onExt)try{doneBox=HQ_CLASS.onExt(k,s.ref,{right:s.right,n,pct:k==='b'?pct:null})||''}catch(e){}
  R.innerHTML=`<div class="${theme()}" id="asRun" data-mode="${k}" data-phase="end">${head().replace(/>◀ Leave [a-z]+</,'>Done<')}${body}${got?`<p class="as-note" style="text-align:center;margin-top:10px">+${got} ${esc(T('coin'))}</p>`:''}${extra}${doneBox}${rateHtml(k,s.ref)}${k!=='p'&&k!=='q'?missHtml():''}</div>`;
  S=null;OW=null;if(QOK()&&HQ_Q.sweep)try{HQ_Q.sweep()}catch(e){}if(window.HQ_TOOLS)try{HQ_TOOLS.close()}catch(e){}try{R.scrollIntoView({block:'start'})}catch(e){}}

let OW=null;
function ownCan(q){let f=null;try{f=O.again?O.again(q):null}catch(e){}return!!(f&&f.q&&Array.isArray(f.c)&&f.c.length>=2)}
function ownOffer(x){if(!x||!x.q||!x.box)return false;let fresh=null;try{fresh=O.again?O.again(x.q):null}catch(e){}
  if(!fresh||!fresh.q||!Array.isArray(fresh.c)||fresh.c.length<2)return false;css();
  OW={q:shuf(Object.assign({},fresh,{type:''})),id:x.q.skill||x.q.teks||fresh.teks||'',box:x.box,onDone:x.onDone,done:false};
  x.box.innerHTML=`<div class="as-own" id="asOwn" data-phase="offer"><h4>💪 ${esc(T('ownTitle'))}</h4><p>${esc(T('ownWhy'))}</p><div class="as-row" style="margin-top:6px"><button class="btn pri" data-aso="go">${esc(T('ownGo'))} ▶</button></div></div>`;return true}
function ownGo(){const c=OW;if(!c||c.done||!document.contains(c.box))return;const q=c.q;HC=null;const hb=document.getElementById('asHelpBox');if(hb)hb.innerHTML='';
  c.box.innerHTML=`<div class="as-own" id="asOwn" data-phase="q"><h4>💪 ${esc(T('ownTitle'))}</h4><div class="as-q" id="asOwnQ">${esc(q.q)}</div>${q.art?`<div class="as-art">${q.art}</div>`:''}
   <div class="as-ch" id="asOwnCh">${q.c.map((t,i)=>`<button class="as-c" data-aso="ans" data-i="${i}">${esc(t)}</button>`).join('')}</div><div class="as-fb" id="asOwnFb" role="status"></div></div>`;
  try{c.box.scrollIntoView({block:'nearest'})}catch(e){}}
function ownAnswer(i){const c=OW;if(!c||c.done||!document.contains(c.box))return;const q=c.q;if(!(i>=0&&i<q.c.length))return;c.done=true;const ok=i===q.a,id=c.id;
  c.box.querySelectorAll('#asOwnCh .as-c').forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
  if(id){const w=W(),s=skill(id),h=w.assess.help[id]||(w.assess.help[id]={q:0,h:0,e:0,nm:''});h.ownN=(+h.ownN||0)+1;if(ok)h.own=(+h.own||0)+1;h.nm=s?s.name+(s.code?' ('+s.code+')':''):id;h.d=Date.now();O.save(w)} /* never tallied: an optional try can't count against the kid */
  const got=ok?pay(payFor('own'),O.teks[id]?id:'',T('ownTitle')):0,fb=c.box.querySelector('#asOwnFb');fb.className='as-fb'+(ok?'':' bad');
  fb.innerHTML=ok?`<b>Right!</b> ${esc(T('ownYes'))}${got?' +'+got+' '+esc(T('coin'))+'.':''}`:`<b>Not this time.</b> The answer is "${esc(q.c[q.a])}".${q.why?' '+esc(q.why):''} ${esc(T('ownNo'))}`;
  c.box.querySelector('#asOwn').dataset.phase=ok?'right':'wrong';
  try{if(c.onDone)c.onDone(ok)}catch(e){}}

const rush={
  fast(q,ms){if(!q||!(ms>=0))return false;try{if(navigator.webdriver&&!window.__rush)return false}catch(e){}
    const words=String(q.q||'').trim().split(/\s+/).length;return ms<Math.max(4000,words*100)},
  note(id,fixed){if(!id)return;const w=W(),a=w.assess,s=skill(id);if(!a.fast)a.fast={};const h=a.fast[id]||(a.fast[id]={n:0,fixed:0,nm:''});
    if(fixed)h.fixed=(+h.fixed||0)+1;else h.n=(+h.n||0)+1;h.nm=s?s.name+(s.code?' ('+s.code+')':''):id;h.d=Date.now();O.save(w)},
  html(){return`<b>🔎 ${esc(T('rushTitle'))}.</b> ${esc(T('rushMsg'))}`}};

let TK=null;
function startTask(id){const t=taskOf(id);if(!t)return false;css();TK={t,i:-1,parts:t.parts.map(p=>p.num!=null?{q:p.q,type:'num',num:+p.num,pre:p.pre||'',post:p.post||'',c:[],a:0,why:p.why,teks:p.teks,art:p.art}:shuf({q:p.q,c:p.c,a:0,why:p.why,teks:p.teks,art:p.art})),got:[],locked:false,rc:-1};S=null;drawTask();O.show();return true}
function taskHead(){return`<div class="as-top"><div><div class="as-kick">🎯 ${esc(T('task'))}</div><h2>${esc(TK.t.name)}</h2></div><button class="btn ghost" data-as="quit">${LEAVE.t}</button></div>`}
function scene(){const t=TK.t;return`<div class="as-scene"><p style="margin:0">${esc(t.scene)}</p>${t.facts&&t.facts.length?`<ul class="as-facts">${t.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}</div>`}
function drawTask(){const R=O.root();if(!R||!TK)return;const t=TK.t,n=TK.parts.length;TK.locked=false;let body='';
  const math=t.sub==='math';
  if(TK.i<0)body=`<div class="as-card"><p>${esc(T('taskSub'))}</p>${t.art?`<div class="as-art">${t.art}</div>`:''}${scene()}<p style="margin-top:10px"><b>${n} parts</b>, then one question about how it went.</p><div class="as-row"><button class="btn pri" data-as="tgo">Start ▶</button></div></div>`;
  else if(TK.i<n){const q=TK.parts[TK.i];
    body=`<div class="as-dots" aria-hidden="true">${TK.parts.map((_,j)=>`<i class="${j<TK.i?(TK.got[j]?'ok':'no'):j===TK.i?'on':''}"></i>`).join('')}<i></i></div>
     <div class="as-card"><details class="as-facts-d" ${TK.i===0?'open':''}><summary style="cursor:pointer;font-weight:700;min-height:40px">📋 The problem</summary>${scene()}</details>
      <div class="as-step" style="margin-top:8px">Part ${TK.i+1} of ${n}</div><div class="as-q" id="asQ">${esc(q.q)}</div>${q.art?`<div class="as-art">${q.art}</div>`:''}
      ${answerHtml(q,'tans')}
      <div class="as-fb" id="asFb" role="status"></div>
      <div class="as-tools">${math?O.tools('task'):''}<button class="btn" data-as="say">Read aloud</button><button class="btn pri hidden" id="asNext" data-as="tnext">Next part ▶</button></div></div>`}
  else{const rf=t.reflect||{q:'Which part made you think the hardest?',c:TK.parts.map((_,j)=>'Part '+(j+1))};
    body=`<div class="as-card" id="asReflect"><div class="as-step">Last step: think back</div><div class="as-q">${esc(rf.q)}</div>
      <div class="as-ch" id="asCh">${rf.c.map((c,i)=>`<button class="as-c${TK.rc===i?' sel':''}" data-as="tref" data-i="${i}" aria-pressed="${TK.rc===i}">${esc(c)}</button>`).join('')}</div>
      <p style="margin:12px 0 4px"><b>${esc(rf.write||'In your own words: how did you check your work? (You can skip this.)')}</b></p><textarea class="as-txt" id="asRefTxt" maxlength="400" aria-label="Your words">${esc(TK.rt||'')}</textarea>
      <div class="as-row"><button class="btn pri" data-as="tdone"${TK.rc<0?' disabled':''}>Finish ▶</button><span class="as-note">${TK.rc<0?'Pick one to finish.':''}</span></div></div>`}
  R.innerHTML=`<div class="${theme()}" id="asRun" data-mode="t" data-phase="${TK.i<0?'intro':TK.i<n?'q':'reflect'}">${taskHead()}${body}</div>`}
function taskAnswer(i,typed){if(!TK||TK.locked||TK.i<0||TK.i>=TK.parts.length)return;const R=O.root(),q=TK.parts[TK.i],isNum=q.type==='num';
  if(isNum){if(typed==null)typed=typedValue();if(typed==null)return}else if(!(i>=0&&i<q.c.length))return;
  TK.locked=true;const ok=isNum?numOk(q,typed):i===q.a;TK.got[TK.i]=ok?1:0;
  if(isNum){const inp=R.querySelector('#asNum');if(inp){inp.value=typed;inp.disabled=true;inp.classList.add(ok?'right':'wrong')}R.querySelectorAll('#asCh button').forEach(b=>b.disabled=true)}
  else R.querySelectorAll('#asCh .as-c').forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===i)b.classList.add('wrong')});
  const fb=R.querySelector('#asFb');fb.className='as-fb'+(ok?'':' bad');fb.innerHTML=(ok?'<b>Right!</b> ':`<b>Not this time.</b> The answer is "${esc(rightText(q))}". `)+esc(q.why||'')+(TK.i+1<TK.parts.length?' Use this for the next part.':'');
  const n=R.querySelector('#asNext');n.textContent=TK.i+1>=TK.parts.length?'Last step ▶':'Next part ▶';n.classList.remove('hidden');try{n.focus({preventScroll:true})}catch(e){}}
function taskDone(){const R=O.root();if(!R||!TK||TK.rc<0)return;const t=TK.t,x=R.querySelector('#asRefTxt'),rt=String(x&&x.value||'').trim().slice(0,400),rf=t.reflect||{c:TK.parts.map((_,j)=>'Part '+(j+1))};
  const pts=TK.got.reduce((s,v)=>s+(v?1:0),0),max=TK.parts.length,w=W();
  w.assess.task.push({d:Date.now(),ref:t.id,name:t.name,pts,max,parts:TK.got.slice(),rc:String(rf.c[TK.rc]||''),rt});if(w.assess.task.length>20)w.assess.task=w.assess.task.slice(-20);O.save(w);
  const log=TK.parts.map((p,j)=>({teks:p.teks||(t.teks||[])[0]||'',ok:!!TK.got[j]})),per=perSkill(log.filter(l=>l.teks));
  Object.keys(per).forEach(id=>{if(O.teks[id])try{O.tally(id,per[id][1],per[id][0])}catch(e){}});
  const got=pay(payFor('task')*pts,'',T('task')),extra=noteAnswers(log,{mode:'t',ref:t.id});
  let doneBox='';if(window.HQ_CLASS&&HQ_CLASS.onExt)try{doneBox=HQ_CLASS.onExt('t',t.id,{right:pts,n:max})||''}catch(e){}
  R.innerHTML=`<div class="${theme()}" id="asRun" data-mode="t" data-phase="end">${taskHead().replace(/>◀ Leave [a-z]+</,'>Done<')}
   <div class="as-card" id="asResult"><div class="as-big">${pts} of ${max} points</div><p>${pts===max?'Every part right. That is real problem solving.':'You worked a real problem all the way through. That is the hard part.'}</p>
    <ol class="as-steps">${TK.parts.map((p,j)=>`<li><b class="n">Part ${j+1} ${TK.got[j]?'✓':'✗'}</b> ${esc(p.q)}<br>Answer: <span class="as-ans">${esc(rightText(p))}</span></li>`).join('')}</ol>
    <p class="as-note">You said: ${esc(rf.c[TK.rc]||'')}${rt?' · “'+esc(rt)+'”':''}</p>
    <div class="as-row"><button class="btn pri" data-wing="${esc(t.sub)}">Back to ${esc(subOf(t.sub).name)}</button></div></div>${got?`<p class="as-note" style="text-align:center;margin-top:10px">+${got} ${esc(T('coin'))}</p>`:''}${extra}${doneBox}${rateHtml('t',t.id)}</div>`;
  TK=null;if(window.HQ_TOOLS)try{HQ_TOOLS.close()}catch(e){}try{R.scrollIntoView({block:'start'})}catch(e){}}

let HC=null;
function lessonEx(q){const L=O.lessons[q&&q.teks];return L&&L.example&&Array.isArray(L.example.steps)&&L.example.steps.length?L.example:null}
function canHelp(q){return!!(q&&((Array.isArray(q.h)&&q.h.length)||lessonEx(q)))}
function helpBtns(q){if(!canHelp(q))return'';return`<button class="btn as-helpbtn" data-ash="help">💡 ${esc(T('helpBtn'))}</button><button class="btn as-helpbtn" data-ash="ex">📖 ${esc(T('exBtn'))}</button>`}
function attach(q,box,onUse){HC=canHelp(q)&&box?{q,box,onUse,shown:0,ex:null,view:''}:null}
function used(kind){if(HC&&HC.onUse)try{HC.onUse(kind)}catch(e){}}
function yourQ(q){const s=String(q&&q.q||'').replace(/\s+/g,' ').trim();return s?`<div class="as-yourq" id="asYourQ"><small>Your question</small>${esc(s.length>220?s.slice(0,217)+'…':s)}</div>`:''}
function drawHelp(){const c=HC;if(!c)return;const own=Array.isArray(c.q.h)&&c.q.h.length,L=lessonEx(c.q),steps=own?c.q.h:L.steps,n=steps.length,k=Math.min(c.shown,n);
  c.box.innerHTML=`<div class="as-help" id="asHelp" data-shown="${k}" data-of="${n}">${yourQ(c.q)}<h4>💡 ${own?'Hints for this question':'How one like this is solved'}</h4>
   ${own?'':`<p class="exq">${L.q}</p>`}<ol class="as-steps">${steps.slice(0,k).map((t,j)=>`<li><b class="n">${own?'Hint':'Step'} ${j+1}.</b> ${t}</li>`).join('')}</ol>
   ${k<n?`<div class="as-row" style="margin-top:6px"><button class="btn pri" data-ash="more">Next ${own?'hint':'step'} ▶ <span style="font-weight:400">(${k} of ${n})</span></button></div>`:`<p><b>${own?'That is every hint. The last step is yours: pick your answer.':'Now do the same steps with the numbers in your question.'}</b></p>`}
   <p class="as-note">Hints are free and you keep your coins. After a right answer with help you get one more like it to try on your own.</p></div>`}
function drawEx(){const c=HC;if(!c)return;if(!c.ex){let e=null;try{e=O.example(c.q)}catch(x){}if(!e){const L=lessonEx(c.q);if(L)e={q:L.q,steps:L.steps,answer:L.answer||'',why:'',html:true}}c.ex=e}
  const e=c.ex;if(!e){c.box.innerHTML='';return}
  c.box.innerHTML=`<div class="as-help" id="asEx">${yourQ(c.q)}<h4>📖 An example like this one</h4><p class="exq">${e.html?e.q:esc(e.q)}</p>${e.art?`<div class="as-art">${e.art}</div>`:''}
   <ol class="as-steps">${(e.steps||[]).map((t,j)=>`<li><b class="n">Step ${j+1}.</b> ${t}</li>`).join('')}</ol>
   ${e.answer?`<p class="as-ans" id="asExAns">Answer: ${e.html?e.answer:esc(e.answer)}</p>`:''}${e.why?`<p>${esc(e.why)}</p>`:''}<p class="as-note">Different numbers, same steps. Now try yours.</p></div>`}

const mission={mount(x){x=x||{};const q=x.q,m=x.m||{};HC=null;if(!q||!x.tools)return;css();
  const math=m.sub==='math',ok=math&&m.kind!=='test'&&m.kind!=='read'; // tests stay tests: no help in Test Day
  const before=x.tools.querySelector('.pri')||null,add=h=>{if(!h)return;const t=document.createElement('template');t.innerHTML=h;x.tools.insertBefore(t.content,before)};
  if(ok&&canHelp(q)){add(helpBtns(q));const box=document.createElement('div');box.id='asHelpBox';(x.after&&x.after.parentNode?x.after.parentNode:x.tools.parentNode).appendChild(box);attach(q,box,x.onHelp)}
  if(math)add(O.tools(m.kind==='test'?'test':'practice'));
  const extra=[...x.tools.children].filter(b=>b.tagName==='BUTTON'&&!b.classList.contains('pri')&&b.id!=='sayBtn'&&b.id!=='sayP'&&b.dataset.ash!=='help'&&!b.classList.contains('hidden'));
  if(extra.length>=3){const wrap=document.createElement('span');wrap.className='as-more';wrap.id='asMore';wrap.hidden=true;extra.forEach(b=>wrap.appendChild(b));
    const tg=document.createElement('button');tg.type='button';tg.className='btn';tg.id='asMoreBtn';tg.setAttribute('aria-expanded','false');tg.textContent='➕ More help ▾';
    tg.onclick=()=>{wrap.hidden=!wrap.hidden;tg.setAttribute('aria-expanded',String(!wrap.hidden));tg.textContent=wrap.hidden?'➕ More help ▾':'➕ More help ▴'};
    x.tools.insertBefore(tg,before);x.tools.insertBefore(wrap,before)}},
  answered(x){x=x||{};if(!x.ok||!x.helped||!x.q||!x.after||!x.after.parentNode)return false;let box=document.getElementById('asOwnBox');
    if(!box||!document.contains(box)){box=document.createElement('div');box.id='asOwnBox';x.after.parentNode.insertBefore(box,x.after.nextSibling)}
    return ownOffer({q:x.q,box,onDone:x.onOwn})}};

function openAutos(){if(!window.HQ_CLASS)return[];try{return HQ_CLASS.state().asg.filter(a=>a.auto&&a.st!=='done')}catch(e){return[]}}
function autoAssign(id){if(!window.HQ_CLASS||!canPrac(id))return null;const open=openAutos();
  if(open.length>=(+T('maxAuto')||2)||open.some(a=>a.k==='p'&&a.ref===id))return null;
  try{return HQ_CLASS.assign({k:'p',ref:id,auto:true,by:'hq-auto',due:HQ_CLASS.pure.plus(HQ_CLASS.pure.key(),7),note:T('autoNote')})}catch(e){return null}}
function noteAnswers(log,o){o=o||{};log=Array.isArray(log)?log:[];const per={},hp={};let helped=0;
  log.forEach(x=>{if(!x||!x.teks)return;if(!x.qt){const p=per[x.teks]||(per[x.teks]=[0,0]);p[1]++;if(x.ok)p[0]++}
    if(x.help){helped++;const h=hp[x.teks]||(hp[x.teks]={q:0,h:0,e:0,s:0,nf:0});h.q++;if(x.help.help)h.h++;if(x.help.ex)h.e++;if(x.help.sm)h.s++;if(x.nf)h.nf++}});
  if(helped){const w=W();Object.keys(hp).forEach(id=>{const s=skill(id),cur=w.assess.help[id]||(w.assess.help[id]={q:0,h:0,e:0,nm:''});
    cur.q=(+cur.q||0)+hp[id].q;cur.h=(+cur.h||0)+hp[id].h;cur.e=(+cur.e||0)+hp[id].e;if(hp[id].s)cur.s=(+cur.s||0)+hp[id].s;if(hp[id].nf)cur.nf=(+cur.nf||0)+hp[id].nf;cur.nm=s?s.name+(s.code?' ('+s.code+')':''):id;cur.d=Date.now()});O.save(w)}
  const added=[],lean={};
  log.forEach(x=>{if(x&&x.teks&&x.ok&&x.help&&x.own!==true)lean[x.teks]=(lean[x.teks]||0)+1});
  if(o.mode!=='p'&&o.mode!=='prac'&&o.mode!=='q')Object.keys(per).forEach(id=>{const miss=per[id][1]-per[id][0];
    if(miss>=2||(lean[id]||0)>=3||(o.mode==='b'&&per[id][1]>=2&&pctOf(per[id][0],per[id][1])<T('lowPct'))){const a=autoAssign(id);if(a)added.push(a)}});
  const own=log.filter(x=>x&&x.help&&x.own===true).length;
  return(helped?`<p class="as-note as-helped" style="text-align:center;margin-top:10px">💡 ${helped} answered ${esc(T('withHelp'))}. That is what help is for.${own?` 💪 ${own} more done on your own after.`:''}</p>`:'')+
    (added.length?`<div class="as-box" id="asAuto" role="status">${added.map(a=>`<div>🛟 <b>${esc((window.HQ_CLASS_WORDS||{}).auto||'Practice to help')}</b> is in your To do: ${esc(a.name)}</div>`).join('')}<div class="as-note">A short practice on the skill underneath. No rush, and it pays a little bonus.</div><div class="as-row" style="margin-top:6px"><button class="btn pri" data-asx="p:${esc(added[0].ref)}">Do it now ▶</button><button class="btn" data-sch="todo">📋 To do</button></div></div>`:'')}

function infoOf(k,ref){let i=null;if(k==='m'||k==='l'){try{i=O.info(k,ref)}catch(e){}}else i=ext.info(k,ref);return i}
function rateHtml(k,ref){css();if(!infoOf(k,ref))return'';
  return`<div class="as-rate" data-k="${esc(k)}" data-ref="${esc(ref)}"><b class="h">${esc(T('rateQ'))}</b><div class="row">
   <button data-asr="got"><span>😀</span>${esc(T('got'))}</button><button data-asr="almost"><span>🙂</span>${esc(T('almost'))}</button><button data-asr="help"><span>🙋</span>${esc(T('help'))}</button></div></div>`}
function rate(k,ref,v){if(!['got','almost','help'].includes(v))return false;const i=infoOf(k,ref);if(!i)return false;const w=W();
  w.assess.rate.push({d:Date.now(),k,ref,name:i.name,sub:i.sub||'',teks:i.teks||'',v});if(w.assess.rate.length>80)w.assess.rate=w.assess.rate.slice(-80);O.save(w);return true}
function seen(k,ref){const w=W();let ch=false;w.assess.rate.forEach(r=>{if(r.k===k&&r.ref===ref&&r.v==='help'&&!r.seen){r.seen=Date.now();ch=true}});if(ch)O.save(w);return ch}

function wingHtml(sub){css();const a=W().assess,units=Object.keys(O.teks).filter(id=>O.teks[id].sub===sub&&canReady(id)),tasks=(O.tasks||[]).filter(t=>t.sub===sub),bench=canBench(sub);
  let tools='';try{tools=O.tools('wing',sub)||''}catch(e){}
  const qn=qItems(sub).length,lq=QOK()?(()=>{const w=O.wallet()||{},q=HQ_Q.pure.norm(w.qt?JSON.parse(JSON.stringify(w.qt)):null);return q.sets.filter(x=>x.sub===sub).pop()||null})():null;
  if(!units.length&&!tasks.length&&!bench&&!tools&&!qn)return'';
  const lb=latest(a.bench).find(x=>x.ref===sub),nready=latest(a.ready).filter(x=>units.includes(x.ref)&&x.ok).length;
  return`<div class="as-wing ${theme()}" style="max-width:none"><h3>🧪 ${esc(T('wingTitle'))}</h3><p class="dim">${esc(T('wingSub'))}</p><div class="as-chips">
   ${units.length?`<button class="as-chip" data-as="readylist" data-sub="${esc(sub)}"><b>🚦 ${esc(T('ready'))}</b><small>Am I ready for a unit? ${nready?nready+' of '+units.length+' say ready':units.length+' units'}</small></button>`:''}
   ${bench?`<button class="as-chip" data-asx="b:${esc(sub)}"><b>📊 ${esc(T('bench'))}</b><small>${lb?'Last time: '+(+lb.pct||0)+'%':'A mix of everything you have cleared'}</small></button>`:''}
   ${tasks.map(t=>{const l=latest(a.task).find(x=>x.ref===t.id);return`<button class="as-chip" data-asx="t:${esc(t.id)}"><b>🎯 ${esc(T('task'))}</b><small>${esc(t.name)}${l?' · '+(+l.pts||0)+' of '+(+l.max||0)+' points':''}</small></button>`}).join('')}
   ${qn?`<button class="as-chip" data-asx="q:${esc(sub)}"><b>🆕 ${esc(T('qtTitle'))}</b><small>${lq?'Last set: '+(+lq.r||0)+' of '+(+lq.n||0):esc(qtChipFor(sub))}</small></button>`:''}
   ${tools}</div></div>`}
function readyList(sub){css();const R=O.root();if(!R)return;S=null;TK=null;const a=W().assess,units=Object.keys(O.teks).filter(id=>O.teks[id].sub===sub&&canReady(id)),last=latest(a.ready);
  R.innerHTML=`<div class="${theme()}" id="asReadyList"><div class="as-top"><div><div class="as-kick">🚦 ${esc(T('ready'))}</div><h2>${esc(subOf(sub).name)}</h2></div><button class="btn ghost" data-wing="${esc(sub)}">◀ ${esc(subOf(sub).name)}</button></div>
   <p class="dim" style="margin:8px 0 0">${esc(T('readySub'))}</p>
   <div class="as-list">${units.map(id=>{const t=O.teks[id],l=last.find(x=>x.ref===id),pre=under(id).map(p=>skill(p)).filter(Boolean);
     return`<div class="as-item"><span><b class="t">${esc(t.name)}</b><small>${l?`<span class="as-pill ${l.ok?'ok':'warm'}">${l.ok?'Ready ✓':'Warm-up helps'}</span>${+l.r||0} of ${+l.n||0} · `:''}Builds on: ${pre.map(p=>esc(p.name)).join(', ')}</small></span><button class="btn${l?'':' pri'}" data-asx="r:${esc(id)}">${l?'Check again':'Am I ready?'}</button></div>`}).join('')}</div></div>`;
  O.show()}

function ownTxt(h){h=h||{};if(+h.ownN)return(+h.own||0)+' of '+(+h.ownN)+' tried';return(+h.nf||0)>=(+h.q||0)&&+h.q?'no own try for this kind':'not tried yet'}
function parentHtml(){css();const a=W().assess,fk=Object.keys(a.fast||{}).sort((x,y)=>(+a.fast[y].n||0)-(+a.fast[x].n||0)),f=flags(a),lb=latest(a.bench),lr=latest(a.ready),lt=latest(a.task),hp=Object.keys(a.help),autos=window.HQ_CLASS?(()=>{try{return HQ_CLASS.state().asg.filter(x=>x.auto)}catch(e){return[]}})():[];
  const V={got:'😀 '+T('got'),almost:'🙂 '+T('almost'),help:'🙋 '+T('help')};
  return`<div class="panel ${theme()}" id="asParent" style="max-width:none"><h3>🧪 Tests, help and practice</h3>
   <p class="dim" style="margin:0 0 6px">Readiness checks, benchmarks and performance tasks sit next to the lesson quick checks; none of them lock anything. Two or more misses on one skill adds a short “${esc((window.HQ_CLASS_WORDS||{}).auto||'Practice to help')}” to To do by itself (at most ${+T('maxAuto')||2} open). Help on a question keeps full credit and is only counted here. Pay: ${payFor('ready')} for a ${esc(T('ready')).toLowerCase()}, ${payFor('bench')} a right answer in a ${esc(T('bench')).toLowerCase()} or a practice, ${payFor('task')} a point in a ${esc(T('task')).toLowerCase()}.</p>
   <h4 class="as-psub">🙋 Asked for help</h4><div id="asFlags">${f.length?f.map(r=>`<div class="as-prow"><span><span class="as-pill flag">${esc(T('help'))}</span><b>${esc(r.name)}</b> <span class="dim">${esc(subOf(r.sub).name)} · ${esc(when(r.d))}</span></span><button class="btn" data-asp="seen" data-k="${esc(r.k)}" data-ref="${esc(r.ref)}">We talked ✓</button></div>`).join(''):'<p class="dim" style="margin:4px 0">No open flags.</p>'}</div>
   ${a.rate.length?`<details><summary style="cursor:pointer;min-height:40px;font-weight:700">All self-ratings (latest ${Math.min(12,a.rate.length)})</summary><div id="asRates">${a.rate.slice(-12).reverse().map(r=>`<div class="as-prow"><span><b>${esc(r.name)}</b> <span class="dim">${esc(when(r.d))}</span></span><span>${esc(V[r.v]||r.v)}${r.seen?' <span class="dim">· talked</span>':''}</span></div>`).join('')}</div></details>`:''}
   <h4 class="as-psub">📊 Benchmarks: score by TEKS</h4><div id="asBench">${lb.length?lb.map(b=>`<div class="as-prow" style="display:block"><b>${esc(subOf(b.ref).name)}: ${+b.pct||0}%</b> <span class="dim">${+b.r||0} of ${+b.n||0} · ${esc(when(b.d))} · taken ${a.bench.filter(x=>x.ref===b.ref).length}×${b.typed&&b.typed[1]?` · typed answers ${+b.typed[0]||0} of ${+b.typed[1]||0}`:''}${+b.chg?` · changed ${+b.chg} on the check screen`:''}</span>${barsHtml(b.per,b.nm)}</div>`).join(''):'<p class="dim" style="margin:4px 0">No benchmark taken yet.</p>'}</div>
   <h4 class="as-psub">🚦 Readiness checks</h4><div id="asReady">${lr.length?lr.map(r=>`<div class="as-prow"><span><span class="as-pill ${r.ok?'ok':'warm'}">${r.ok?'Ready':'Warm-up suggested'}</span><b>${esc((skill(r.ref)||{}).name||r.ref)}</b> <span class="dim">${+r.r||0} of ${+r.n||0} · ${esc(when(r.d))}</span>${Array.isArray(r.rec)&&r.rec.length?`<br><span class="dim">Shaky underneath: ${r.rec.map(id=>esc((r.nm&&r.nm[id])||id)).join(', ')}</span>`:''}</span></div>`).join(''):'<p class="dim" style="margin:4px 0">No readiness check taken yet.</p>'}</div>
   <h4 class="as-psub">🎯 Performance tasks</h4><div id="asTasks">${lt.length?lt.map(t=>`<div class="as-prow"><span><b>${esc(t.name)}</b> <span class="dim">${+t.pts||0} of ${+t.max||0} points · parts ${(Array.isArray(t.parts)?t.parts:[]).map(v=>v?'✓':'✗').join(' ')} · ${esc(when(t.d))}</span><br><span class="dim">Reflection: ${esc(t.rc)}${t.rt?' · “'+esc(t.rt)+'”':''}</span></span></div>`).join(''):'<p class="dim" style="margin:4px 0">No performance task done yet.</p>'}</div>
   <h4 class="as-psub">💡 Help used, by skill</h4><div id="asHelpUse">${hp.length?`<div class="scroll"><table><thead><tr><th>Skill</th><th>Answered with help</th><th>Then right on their own</th><th>Small hints</th><th>Help me solve this</th><th>Examples opened</th></tr></thead><tbody>${hp.sort((x,y)=>(a.help[y].q||0)-(a.help[x].q||0)).map(id=>`<tr><td>${esc(a.help[id].nm||id)}</td><td class="n">${+a.help[id].q||0}</td><td class="n">${ownTxt(a.help[id])}</td><td class="n">${+a.help[id].s||0}</td><td class="n">${+a.help[id].h||0}</td><td class="n">${+a.help[id].e||0}</td></tr>`).join('')}</tbody></table></div><p class="dim" style="margin:4px 0">A right answer with help counts as right and keeps its ${esc(T('coin'))}. “Then right on their own” shows whether the skill holds up without help: it is kept apart and never counts against them. Some kinds of question (reading, and the reworded test items) have no “on your own” follow-up. Small hints are counted from December 14, 2026.</p>`:'<p class="dim" style="margin:4px 0">No help used yet.</p>'}</div>
   <h4 class="as-psub">🔎 Fast misses (rushing), by skill</h4><div id="asFast">${fk.length?`<div class="scroll"><table><thead><tr><th>Skill</th><th>Missed in a hurry</th><th>Right on the second look</th></tr></thead><tbody>${fk.map(id=>`<tr><td>${esc(a.fast[id].nm||id)}</td><td class="n">${+a.fast[id].n||0}</td><td class="n">${+a.fast[id].fixed||0}</td></tr>`).join('')}</tbody></table></div><p class="dim" style="margin:4px 0">A miss in under about 4 seconds is treated as rushing, not as a skill gap: the HQ asks for a second read and does not add practice for it.</p>`:'<p class="dim" style="margin:4px 0">No fast misses yet.</p>'}</div>
   <h4 class="as-psub">🛟 Practice the HQ added</h4><div id="asAutos">${autos.length?autos.slice(-8).reverse().map(x=>`<div class="as-prow"><span><span class="as-pill ${x.st==='done'?'ok':'warm'}">${x.st==='done'?'Done':'Open'}</span><b>${esc(x.name)}</b> <span class="dim">added ${esc(when(x.made))}${x.st==='done'?' · done '+esc(when(x.at)):''}</span></span></div>`).join(''):'<p class="dim" style="margin:4px 0">Nothing added yet.</p>'}</div></div>`}
function wireParent(root,redraw){root.querySelectorAll('[data-asp="seen"]').forEach(b=>b.onclick=()=>{seen(b.dataset.k,b.dataset.ref);redraw()})}

document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
  const x=t.closest('[data-asx]');if(x){const v=x.dataset.asx,i=v.indexOf(':');if(i>0)start(v.slice(0,i),v.slice(i+1));return}
  const r=t.closest('[data-asr]');if(r){const box=r.closest('.as-rate');if(box&&rate(box.dataset.k,box.dataset.ref,r.dataset.asr)){box.dataset.v=r.dataset.asr;box.innerHTML=`<div class="saved" role="status">${r.dataset.asr==='help'?'🙋':'👍'} ${esc((Object.assign({},DEF.rateSaved,(O.words||{}).rateSaved))[r.dataset.asr])}</div>`}return}
  const h=t.closest('[data-ash]');if(h&&HC){const a=h.dataset.ash;
    if(a==='help'){HC.shown=Math.max(1,HC.shown);HC.view='help';used('help');drawHelp()}
    else if(a==='more'){HC.shown++;drawHelp()}
    else if(a==='ex'){HC.view='ex';used('ex');drawEx()}
    try{HC.box.scrollIntoView({block:'nearest'})}catch(x){}return}
  const ow=t.closest('[data-aso]');if(ow){if(ow.dataset.aso==='go')ownGo();else if(ow.dataset.aso==='ans')ownAnswer(+ow.dataset.i);return}
  const b=t.closest('[data-as]');if(!b)return;const a=b.dataset.as;
  if(a==='readylist')readyList(b.dataset.sub);
  else if(a==='key')padKey(String(b.dataset.k));
  else if(a==='sign'){const inp=document.getElementById('asNum');if(inp&&!inp.disabled){const v=inp.value.trim();inp.value=/^[-−]/.test(v)?v.replace(/^[-−]\s*/,''):'-'+v;try{inp.focus()}catch(x){}}}
  else if(a==='ansnum'&&S)answer(-1);
  else if(a==='tansnum'&&TK)taskAnswer(-1);
  else if(a==='chg'&&S&&S.defer){S.i=+b.dataset.i||0;drawQ();try{O.root().scrollIntoView({block:'start'})}catch(x){}}
  else if(a==='score'&&S)score();
  else if(a==='go'&&S)next();
  else if(a==='ans'&&S)answer(+b.dataset.i);
  else if(a==='next'&&S)next();
  else if(a==='say'&&S&&S.qs[S.i]&&S.qs[S.i].qt){try{O.speak(HQ_Q.sayText(S.qs[S.i].item))}catch(x){}}
  else if(a==='say'){const R=O.root(),q=R&&R.querySelector('#asQ');if(q)try{O.speak(q.textContent+'. '+Array.from(R.querySelectorAll('#asCh .as-c')).map(c=>c.textContent).join('. '))}catch(x){}}
  else if(a==='quit'){const sub=S?S.sub:TK?TK.t.sub:'';S=null;TK=null;HC=null;OW=null;if(sub&&O.openWing)O.openWing(sub);else if(O.home)O.home()}
  else if(a==='tgo'&&TK){TK.i=0;drawTask()}
  else if(a==='tans'&&TK)taskAnswer(+b.dataset.i);
  else if(a==='tnext'&&TK){TK.i++;drawTask();try{O.root().scrollIntoView({block:'start'})}catch(x){}}
  else if(a==='tref'&&TK){const x=O.root().querySelector('#asRefTxt');TK.rt=x?x.value:'';TK.rc=+b.dataset.i;drawTask()}
  else if(a==='tdone'&&TK)taskDone()});
document.addEventListener('keydown',e=>{const run=document.getElementById('asRun');if(!run||run.offsetParent===null||(!S&&!TK))return;
  if(e.target&&e.target.closest&&e.target.closest('input,textarea,select,[contenteditable],.qt'))return; // a new-kind question keeps its own keys
  const box=run.querySelector('#asNum');
  if(box&&!box.disabled&&run.dataset.phase==='q'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(/^[0-9./]$/.test(e.key)||(e.key==='-'&&O.neg)||e.key==='Backspace')){e.preventDefault();padKey(e.key==='Backspace'?'bk':e.key);return}
  if(e.key==='Enter'&&enterNum(e))return;
  if(/^[1-4]$/.test(e.key)){const b=run.querySelector(`#asCh .as-c[data-i="${+e.key-1}"]`);if(b&&!b.disabled&&run.dataset.phase==='q'){e.preventDefault();b.click()}}
  else if(e.key==='Enter'){const n=run.querySelector('#asNext');if(n&&!n.classList.contains('hidden')&&document.activeElement!==n){e.preventDefault();n.click()}}});

function enterNum(e){const run=document.getElementById('asRun'),box=run&&run.querySelector('#asNum');if(!box||box.disabled||run.dataset.phase!=='q'||(!S&&!TK))return false;
  const p=S&&S.defer?S.pick[S.i]:null,n=run.querySelector('#asNext'),same=!!p&&String(p.v)===box.value.trim(),tg=e.target&&e.target.closest?e.target.closest('button,a,summary,select'):null;
  if(tg&&!tg.classList.contains('as-k')&&!(tg===n&&p&&!same))return false;
  e.preventDefault();
  if(same&&n&&!n.classList.contains('hidden')){n.click();return true}
  if(S)answer(-1);else taskAnswer(-1);return true}
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target||e.target.id!=='asNum')return;enterNum(e)});
window.HQ_ASSESS={init(o){O=Object.assign(O,o||{});return this},ext,start,wingHtml,readyList,mission,noteAnswers,rateHtml,rate,seen,parentHtml,wireParent,autoAssign,
  help:{btns:helpBtns,attach,can:canHelp},skill,under,canReady,canPrac,canBench,rush,own:{offer:ownOffer,can:ownCan,text:ownTxt,get q(){return OW&&!OW.done?OW.q:null}},tallyLog,
  state:()=>W().assess,stop(){S=null;TK=null;HC=null;OW=null;if(QOK()&&HQ_Q.sweep)try{HQ_Q.sweep()}catch(e){}},
  get run(){const q=S&&S.i>=0?S.qs[S.i]:TK&&TK.i>=0&&TK.i<TK.parts.length?TK.parts[TK.i]:null,ty=!!q&&q.type==='num';
    return S?{k:S.k,ref:S.ref,i:S.i,n:S.qs.length,a:q&&!ty?q.a:-1,typed:ty,qt:q&&q.qt?q.t:'',num:ty?q.num:null,q,skills:S.qs.map(x=>x.skill),defer:!!S.defer,review:!!S.back,picks:S.pick.length,qs:S.qs}
      :TK?{k:'t',ref:TK.t.id,i:TK.i,n:TK.parts.length,a:q&&!ty?q.a:-1,typed:ty,num:ty?q.num:null,q}:null},
  qItems,qtSkills,pure:{fresh,norm,flags,latest,pctOf,numOf,asTyped}};
})();
