(function(){
'use strict';
const URL_=String(window.FA_SYNC_URL||'').trim();
const ME=document.currentScript;const MAIN=!!(ME&&ME.dataset&&ME.dataset.main);
const GAMES={
  stormhq:{main:'zhq-v1',keys:['zhq-v1','stormfacts-v1','sc-save','zhq-voice'],prefixes:[],word:'STORM',name:'Storm HQ',coin:'Storm Coins',color:'#ffc83d',bg:'#14202e'},
  spotlight:{main:'ahq-v1',keys:['ahq-v1','energy-detective-v1','pebble-atelier-v1','script-doctor-v1','world-tour-v1'],prefixes:['du-'],word:'STAR',name:'Spotlight HQ',coin:'Spotlight Gems',color:'#ffd166',bg:'#2a1030'}};
const HQKEY=(window.HQ&&HQ.KEY)||'';
const GAME=Object.keys(GAMES).find(g=>GAMES[g].main===HQKEY)||'';
const G=GAMES[GAME];
const META='fa-sync-'+GAME,BACKUP='fa-sync-backup-'+GAME,HOUSES=["Dad's house","Mom's house",'School','Somewhere else'];

function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lset(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
(function(){if(!G||ls(META)!=null)return;try{const o=JSON.parse(ls('fa-sync')||'null');if(o&&o.code&&String(o.code).toUpperCase().startsWith(G.word+'-'))lset(META,JSON.stringify(o))}catch(e){}})();
function meta(){try{const m=JSON.parse(ls(META));return m&&typeof m==='object'?m:{}}catch(e){return{}}}
function setMeta(p){const m=Object.assign(meta(),p);lset(META,JSON.stringify(m));return m}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)+'.'+s.length}

function collect(){const keys={};
  G.keys.forEach(k=>{const v=ls(k);if(v!=null)keys[k]=v});
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&G.prefixes.some(p=>k.startsWith(p)))keys[k]=localStorage.getItem(k)}}catch(e){}
  return{v:1,game:GAME,keys}}
function body(p){const o={};Object.keys(p.keys).sort().forEach(k=>o[k]=p.keys[k]);return JSON.stringify(o)}
function earned(p){try{const w=JSON.parse(p.keys[G.main]);return Math.max(0,+w.earned||0)}catch(e){return 0}}
function hasProgress(p){return earned(p)>0||Object.keys(p.keys).some(k=>k!==G.main&&k!=='zhq-voice')}
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),arr=x=>Array.isArray(x)?x:[];
function parse(s){try{const o=JSON.parse(s);return isObj(o)?o:null}catch(e){return null}}
function union(win,lose,keyOf,pick){const out=[],at={};
  arr(win).forEach(x=>{if(!isObj(x))return;const k=keyOf(x);if(k==null||at[k]!=null){if(k==null)out.push(x);return}at[k]=out.length;out.push(x)});
  arr(lose).forEach(x=>{if(!isObj(x))return;const k=keyOf(x);if(k==null)return;if(at[k]==null){at[k]=out.length;out.push(x)}else if(pick)out[at[k]]=pick(out[at[k]],x)});
  return out}
const byTime=(a,b)=>(+a.d||+a.made||0)-(+b.d||+b.made||0);
const doneWins=(a,b)=>a.st==='done'?a:b.st==='done'?b:a.st==='prog'?a:b.st==='prog'?b:a;
const strs=x=>arr(x).filter(s=>typeof s==='string'),gone=(a,b)=>[...new Set(strs(a).concat(strs(b)))].slice(-60);
const lastWin=(win,lose,n)=>{const keep=[...new Set(strs(win))].slice(-n),has=new Set(keep),extra=[...new Set(strs(lose))].filter(x=>!has.has(x)),room=n-keep.length;return(room>0?extra.slice(-room):[]).concat(keep)};
function mergeSchool(a,b){if(!isObj(b))return a;if(!isObj(a))return b;const o=Object.assign({},a),del=gone(a.del,b.del),dead=new Set(del),live=x=>!dead.has(x.id);
  if(del.length)o.del=del;
  o.asg=union(a.asg,b.asg,x=>x.id,doneWins).filter(live).sort(byTime);
  o.pl=union(a.pl,b.pl,x=>x.id,(x,y)=>{const z=Object.assign({},x.at?x:y.at?y:x);z.steps=union(x.steps,y.steps,s=>s.id||s.k+':'+s.ref,doneWins);return z}).filter(live).sort(byTime);
  o.cm=union(a.cm,b.cm,x=>x.id,(x,y)=>x.read?x:y.read?y:x).sort(byTime);
  o.res=union(a.res,b.res,x=>x.d+'|'+x.k+'|'+x.ref).sort(byTime).slice(-40);
  o.rx=lastWin(a.rx,b.rx,60);
  if(a.rxErr||b.rxErr)o.rxErr=union(a.rxErr,b.rxErr,x=>x.id).slice(-20);
  const lp=Object.assign({},isObj(b.lp)?b.lp:{});if(isObj(a.lp))for(const k in a.lp)lp[k]=Math.max(+a.lp[k]||0,+lp[k]||0);o.lp=lp;
  if(isObj(a.focus)||isObj(b.focus)){const x=isObj(a.focus)?a.focus:null,y=isObj(b.focus)?b.focus:null;o.focus=!x?y:!y?x:(+y.at||0)>(+x.at||0)?y:x}
  return o}
function mergeAssess(a,b){if(!isObj(b))return a;if(!isObj(a))return b;const o=Object.assign({},a),cap={ready:40,bench:30,task:20,prac:60,rate:80};
  for(const k in cap)o[k]=union(a[k],b[k],x=>x.d+'|'+x.ref+'|'+(x.k||''),(x,y)=>x.seen?x:y.seen?y:x).sort(byTime).slice(-cap[k]);
  for(const f of['help','fast']){const A=isObj(a[f])?a[f]:{},B=isObj(b[f])?b[f]:{},m={};
    Object.keys(A).concat(Object.keys(B)).forEach(id=>{const x=isObj(A[id])?A[id]:{},y=isObj(B[id])?B[id]:{},z=Object.assign({},y,x);
      for(const n in z)if(typeof x[n]==='number'||typeof y[n]==='number')z[n]=Math.max(+x[n]||0,+y[n]||0);m[id]=z});
    if(Object.keys(m).length||a[f]||b[f])o[f]=m}
  return o}
function mergeReader(a,b){if(!isObj(b))return a;if(!isObj(a))return b;
  const del=gone(a.del,b.del),dead=new Set(del),o=Object.assign({},a,{marks:union(a.marks,b.marks,x=>x.id,(x,y)=>(+y.d||0)>(+x.d||0)?y:x).filter(x=>!dead.has(x.id)).sort(byTime)});
  if(del.length)o.del=del;return o}
function mergeTime(a,b){if(!isObj(b))return a;if(!isObj(a))return b;const o={};
  Object.keys(a).concat(Object.keys(b)).forEach(day=>{const x=isObj(a[day])?a[day]:{},y=isObj(b[day])?b[day]:{},d={};
    Object.keys(x).concat(Object.keys(y)).forEach(s=>{d[s]=Math.max(+x[s]||0,+y[s]||0)});o[day]=d});
  const ks=Object.keys(o).sort();ks.slice(0,Math.max(0,ks.length-120)).forEach(k=>delete o[k]);return o}
function mergeWeek(x,y){if(!isObj(x))return y;if(!isObj(y))return x;const nw=(+y.at||0)>(+x.at||0)?y:x,od=nw===x?y:x,o=Object.assign({},nw);
  const D={},A=isObj(nw.days)?nw.days:{},B=isObj(od.days)?od.days:{},seen=new Set();
  for(const d in A){D[d]=arr(A[d]).filter(isObj).slice();D[d].forEach(it=>seen.add(it.id))}
  for(const d in B)arr(B[d]).filter(isObj).forEach(it=>{if(seen.has(it.id)){for(const e in D){const i=D[e].findIndex(z=>z.id===it.id);if(i>=0&&D[e][i].st==='draft'&&it.st!=='draft')D[e][i]=it}return}
    if(it.st==='saved'||it.st==='sent'){(D[d]=D[d]||[]).push(it);seen.add(it.id)}});
  o.days=D;return o}
function mergePt(a,b){if(!isObj(b))return a;if(!isObj(a))return b;const o=Object.assign({},b,a);
  const P=Object.assign({},isObj(b.plans)?b.plans:{});if(isObj(a.plans))for(const k in a.plans){P[k]=mergeWeek(a.plans[k],P[k])}o.plans=P;
  const T=Object.assign({},isObj(b.tn)?b.tn:{});if(isObj(a.tn))for(const k in a.tn){const x=a.tn[k],y=T[k];T[k]=isObj(y)&&isObj(x)&&(+y.at||0)>(+x.at||0)?y:x}o.tn=T;
  const S=Object.assign({},isObj(b.ws)?b.ws:{});if(isObj(a.ws))for(const k in a.ws)S[k]=Math.max(+a.ws[k]||0,+S[k]||0);o.ws=S;return o}
function mergeWallet(win,lose){if(!isObj(win))return lose;if(!isObj(lose))return win;const o=Object.assign({},win);
  if(win.school||lose.school)o.school=mergeSchool(win.school,lose.school);
  if(win.assess||lose.assess)o.assess=mergeAssess(win.assess,lose.assess);
  if(win.reader||lose.reader)o.reader=mergeReader(win.reader,lose.reader);
  if(win.time||lose.time)o.time=mergeTime(win.time,lose.time);
  if(isObj(win.qt)||isObj(lose.qt))o.qt=mergeQt(win.qt,lose.qt);
  if(isObj(win.qask)||isObj(lose.qask))o.qask=mergeQask(win.qask,lose.qask);
  if(isObj(win.flags)||isObj(lose.flags))o.flags=mergeFlags(win.flags,lose.flags);
  if(isObj(win.settings)||isObj(lose.settings))o.settings=Object.assign({},isObj(lose.settings)?lose.settings:{},isObj(win.settings)?win.settings:{});
  if(isObj(win.notes)||isObj(lose.notes)){const n=Object.assign({},isObj(lose.notes)?lose.notes:{});const w=isObj(win.notes)?win.notes:{};
    for(const k in w){if(!isObj(w[k])){if(!isObj(n[k]))n[k]=w[k];continue}if(!isObj(n[k])||(+w[k].d||0)>=(+n[k].d||0))n[k]=w[k]}o.notes=n}
  if(isObj(win.now)||isObj(lose.now)){const a=isObj(win.now)?win.now:null,b=isObj(lose.now)?lose.now:null;o.now=!a?b:!b?a:(+b.at||0)>(+a.at||0)?b:a}
  if(isObj(win.pt)||isObj(lose.pt))o.pt=mergePt(win.pt,lose.pt);
  if(isObj(win.video)||isObj(lose.video))o.video=mergeVideo(win.video,lose.video);
  if(isObj(win.signal)||isObj(lose.signal))o.signal=mergeSignal(win.signal,lose.signal);
  if(win.asks||lose.asks)o.asks=union(win.asks,lose.asks,x=>x.id,(x,y)=>x.a?x:y.a?y:x).sort(byTime).slice(-200);
  return o}
function mergeVideo(a,b){a=isObj(a)?a:{};b=isObj(b)?b:{};const o={},day=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''))?s:'',W=v=>Math.max(0,Math.min(9999,Math.round(+v||0)));
  new Set(Object.keys(a).concat(Object.keys(b))).forEach(k=>{if(!/^[a-z0-9-]{1,40}$/.test(k))return;const x=isObj(a[k])?a[k]:null,y=isObj(b[k])?b[k]:null;if(!x&&!y)return;
    const p=x||{},q=y||{},nl=day(p.last)>day(q.last)?day(p.last):day(q.last),np=day(p.pd)>day(q.pd)?day(p.pd):day(q.pd);
    o[k]={w:Math.max(W(p.w),W(q.w)),last:nl,done:(p.done||q.done)?1:0,pd:np}});return o}
function mergeSignal(a,b){a=isObj(a)?a:{};b=isObj(b)?b:{};
  const cp=(...xs)=>{const o={};xs.forEach(x=>Object.keys(isObj(x)?x:{}).forEach(k=>{if(k!=='__proto__')o[k]=x[k]}));return o};
  const o=cp(b,a,{v:1}),day=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''))?s:'',N=v=>Math.max(0,Math.min(1e6,Math.round(+v||0)));
  const A=isObj(a.st)?a.st:{},B=isObj(b.st)?b.st:{},st={};
  new Set(Object.keys(A).concat(Object.keys(B))).forEach(k=>{if(!/^[a-z0-9-]{1,40}$/.test(k))return;const x=isObj(A[k])?A[k]:null,y=isObj(B[k])?B[k]:null;if(!x&&!y)return;const p=x||{},q=y||{};
    const f1=day(p.first),f2=day(q.first);st[k]=cp(q,p,{c:Math.max(N(p.c),N(q.c)),best:Math.min(3,Math.max(N(p.best),N(q.best))),fp:Math.max(N(p.fp),N(q.fp)),
      pd:day(p.pd)>day(q.pd)?day(p.pd):day(q.pd),first:f1&&f2?(f1<f2?f1:f2):(f1||f2)})});o.st=st;
  const MA=isObj(a.miss)?a.miss:{},MB=isObj(b.miss)?b.miss:{},mi={};new Set(Object.keys(MA).concat(Object.keys(MB))).forEach(k=>{if(/^[a-z0-9-]{1,40}\.\d{1,2}$/.test(k))mi[k]=Math.max(N(MA[k]),N(MB[k]))});o.miss=mi;
  o.back=[...new Set(arr(b.back).concat(arr(a.back)).filter(x=>typeof x==='string'&&/^[a-z0-9-]{1,40}\.\d{1,2}$/.test(x)))].slice(-40);
  const QID=x=>typeof x==='string'&&/^[a-z0-9-]{1,40}\.\d{1,2}$/.test(x),SA=isObj(a.seen)?a.seen:{},SB=isObj(b.seen)?b.seen:{},da=day(SA.d),db=day(SB.d);
  const sq=(...xs)=>[...new Set([].concat(...xs.map(x=>arr(x.q))).filter(QID))].slice(-60);
  o.seen=!da&&!db?{d:'',q:[]}:da===db?{d:da,q:sq(SB,SA)}:da>db?{d:da,q:sq(SA)}:{d:db,q:sq(SB)};
  o.n=Math.max(N(a.n),N(b.n));o.ok=Math.max(N(a.ok),N(b.ok));return o}
function mergeFlags(win,lose){if(!isObj(win))return lose;if(!isObj(lose))return win;const by={};
  arr(lose.list).concat(arr(win.list)).filter(isObj).forEach(x=>{const k=String(x.id||x.d);const y=by[k];by[k]=y?Object.assign({},x,{seen:(y.seen||x.seen)?1:0}):x});
  return Object.assign({},lose,win,{list:Object.values(by).sort((a,b)=>(+a.d||0)-(+b.d||0)).slice(-60)})}
function mergeQask(win,lose){if(!isObj(win))return lose;if(!isObj(lose))return win;const o=Object.assign({},lose,win);
  for(const k of['n','got1','helped','self'])o[k]=Math.max(+win[k]||0,+lose[k]||0);
  const W=Object.assign({},isObj(lose.words)?lose.words:{});if(isObj(win.words))for(const k in win.words)W[k]=Math.max(+win.words[k]||0,+W[k]||0);o.words=W;
  const seen=new Set(),L=[];arr(win.log).concat(arr(lose.log)).filter(isObj).forEach(x=>{const k=x.d+'|'+x.q;if(!seen.has(k)){seen.add(k);L.push(x)}});
  o.log=L.sort((a,b)=>(+a.d||0)-(+b.d||0)).slice(-40);return o}
function mergeQt(win,lose){const a=isObj(win)?win:{},b=isObj(lose)?lose:{},o=Object.assign({},b,a);
  o.tip=Object.assign({},isObj(b.tip)?b.tip:{},isObj(a.tip)?a.tip:{});
  const la=Array.isArray(a.log)?a.log.filter(isObj):[],lb=Array.isArray(b.log)?b.log.filter(isObj):[],key=x=>x.d+'|'+x.id;
  const ba=isObj(a.by)?a.by:{},bb=isObj(b.by)?b.by:{};o.by={};new Set(Object.keys(ba).concat(Object.keys(bb))).forEach(k=>{const x=ba[k],y=bb[k];
    const useB=!isObj(x)||(isObj(y)&&(+y.n||0)>(+x.n||0)),kept=Object.assign({},useB?y:x);if(!isObj(x)||!isObj(y)){o.by[k]=kept;return}
    const mine=useB?lb:la,other=useB?la:lb,have=new Set(mine.map(key)),oldest=mine.length?Math.min(...mine.map(z=>+z.d||0)):0;
    for(const z of other){if(z.t!==k||have.has(key(z))||(+z.d||0)<oldest)continue;
      kept.n=(+kept.n||0)+1;if(z.ok)kept.r=(+kept.r||0)+1;kept.g=(+kept.g||0)+(+z.g||0);kept.o=(+kept.o||0)+(+z.o||0);if(z.m==='test'){kept.tn=(+kept.tn||0)+1;if(z.ok)kept.tr=(+kept.tr||0)+1}}
    o.by[k]=kept});
  o.log=union(la,lb,x=>x&&key(x)).sort(byTime).slice(-80);
  o.sets=union(Array.isArray(a.sets)?a.sets:[],Array.isArray(b.sets)?b.sets:[],x=>x&&x.d+'|'+x.sub).sort(byTime).slice(-30);return o}
function mergedPayload(win,lose){const a=parse(win.keys[G.main]),b=parse(lose.keys[G.main]);if(!a||!b)return win;
  let m;try{m=JSON.stringify(mergeWallet(a,b))}catch(e){return win}
  if(m===win.keys[G.main])return win;const keys=Object.assign({},win.keys);keys[G.main]=m;return{v:1,game:GAME,keys}}
function backup(kept,payload){let list=[];try{const o=JSON.parse(ls(BACKUP)||'null');list=Array.isArray(o)?o:o&&o.payload?[o]:[]}catch(e){}
  list.unshift({at:Date.now(),kept,payload});list=list.slice(0,3);
  let others=0;backupKeys().forEach(k=>{if(k!==BACKUP)others+=(ls(k)||'').length});
  while(list.length>1&&JSON.stringify(list).length>Math.max(0,BUDGET-others))list.pop();
  for(let g=0;g<12&&JSON.stringify(list).length+others>BUDGET;g++){if(!freeSpace(BACKUP))break;others=0;backupKeys().forEach(k=>{if(k!==BACKUP)others+=(ls(k)||'').length})}
  while(!lset(BACKUP,JSON.stringify(list))){if(list.length>1)list.pop();else if(!freeSpace(BACKUP)){try{localStorage.removeItem(BACKUP)}catch(e){}break}}}
const BUDGET=15e5;
function backupKeys(){const out=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('fa-sync-backup-')===0)out.push(k)}}catch(e){}return out}
function freeSpace(not){let best=null;
  backupKeys().forEach(k=>{if(k===not)return;let list=null;try{const o=JSON.parse(ls(k)||'null');list=Array.isArray(o)?o:o&&o.payload?[o]:[]}catch(e){list=[]}
    const at=list.length?+list[list.length-1].at||0:-1;if(!best||at<best.at)best={k,list,at}});
  if(!best)return false;
  try{if(best.list.length>1){best.list.pop();localStorage.setItem(best.k,JSON.stringify(best.list))}else localStorage.removeItem(best.k);return true}catch(e){try{localStorage.removeItem(best.k);return true}catch(x){return false}}}
function sig(p){const keys=Object.assign({},p.keys);const w=parse(keys[G.main]);if(w&&(w.time||w.now)){delete w.time;delete w.now;keys[G.main]=JSON.stringify(w)}return hash(body({keys}))}
let FULL=false;
function applyPayload(p){if(!p||!p.keys)return false;let ok=true;
  for(const k in p.keys){if(!(G.keys.includes(k)||G.prefixes.some(x=>k.startsWith(x))))continue;const v=String(p.keys[k]);let done=lset(k,v);
    while(!done&&freeSpace())done=lset(k,v);ok=done&&ok}
  if(!ok)FULL=true;return ok}

async function api(params,post){
  if(!URL_)throw new Error('off');
  const ctl=typeof AbortController!=='undefined'?new AbortController():null;const t=setTimeout(()=>ctl&&ctl.abort(),12000);
  try{let r;
    if(post)r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(params),signal:ctl&&ctl.signal});
    else r=await fetch(URL_+(URL_.includes('?')?'&':'?')+new URLSearchParams(params).toString(),{signal:ctl&&ctl.signal});
    const j=await r.json();return j}
  finally{clearTimeout(t)}}

function applyUnlocks(list){if(!Array.isArray(list)||!list.length)return[];const done=[];
  try{const w=JSON.parse(ls(G.main)||'{}');w.lessons=w.lessons||{};
    let ch=false;list.forEach(u=>{const t=u&&u.teks;if(!t)return;const x=w.lessons[t];if(x&&(x.locked||x.mustTeach)){x.locked=0;x.mustTeach=false;x.parentAt=Date.now();x.remote=(x.remote||0)+1;ch=true}done.push(t)});
    if(ch)lset(G.main,JSON.stringify(w))}catch(e){}
  return done}

function applyAnswers(list){if(!Array.isArray(list)||!list.length)return[];const done=[];
  list.forEach(x=>{if(!x||!x.id)return;try{
    if(String(x.id).startsWith('sch:')){if(!window.HQ_CLASS||typeof HQ_CLASS.remote!=='function')return;if(HQ_CLASS.remote(String(x.id),String(x.a||''))===null)return;done.push('ans:'+x.id);return}
    if(!window.HQ_NOTEBOOK||typeof HQ_NOTEBOOK.answer!=='function')return;
    const w=parse(ls(G.main)),cur=w&&Array.isArray(w.asks)?w.asks.find(z=>z&&z.id===x.id):null,a=String(x.a||'').trim().slice(0,1200);
    if(cur&&cur.a!==a)HQ_NOTEBOOK.answer(x.id,a); // the same answer again is not a change
    done.push('ans:'+x.id)}catch(e){}});return done}
function addAcks(done){if(!done.length)return;setMeta({acks:[...new Set((meta().acks||[]).concat(done))].slice(-60)})}
let busy=false,lastSent='',lastSig='',lastPut=0;
async function push(force){
  const m=meta();if(!m.code||busy)return;
  const p=collect(),b=body(p),h=hash(b);
  if(!force&&(h===m.hash||h===lastSent))return;
  const sg=sig(p);
  if(!force&&lastSig&&sg===lastSig&&Date.now()-lastPut<300000&&!(m.acks||[]).length)return; // only time on task changed
  busy=true;status('saving');const sentAcks=(m.acks||[]).slice();
  let conflict=false;
  try{const r=await api({a:'put',code:m.code,game:GAME,hash:h,base:m.hash||'',house:m.house||'',payload:p,acks:sentAcks},true);
    if(r&&r.ok){setMeta({hash:h,upd:r.upd,acks:(meta().acks||[]).filter(a=>!sentAcks.includes(a)),at:Date.now()});lastSent=h;lastSig=sg;lastPut=Date.now();status('ok')}
    else if(r&&r.err==='conflict')conflict=true;
    else if(r&&r.err==='code'){status('badcode')}else status('off')}
  catch(e){status('off')}
  finally{busy=false}
  // the Sheet changed at the other house since this device last synced: sort it out without losing either side
  if(conflict&&MAIN&&!push.retry){push.retry=1;try{if(await pull())location.reload()}finally{push.retry=0}}
  else if(conflict)status('off')}
function beacon(){const m=meta();if(!m.code||!URL_||!navigator.sendBeacon)return;
  const p=collect(),b=body(p),h=hash(b);if(h===m.hash||h===lastSent)return;
  const text=JSON.stringify({a:'put',code:m.code,game:GAME,hash:h,base:m.hash||'',house:m.house||'',payload:p,acks:m.acks||[]});
  try{if(navigator.sendBeacon(URL_,new Blob([text],{type:'text/plain'}))){lastSent=h;return}}catch(e){}
  try{fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:text,keepalive:true}).catch(()=>{})}catch(e){}}
  // meta is not updated here: if the Sheet refused it (changed elsewhere), the next visit sorts it out

async function pull(){
  const m=meta();if(!m.code)return false;status('saving');
  let r;try{r=await api({a:'get',code:m.code,game:GAME})}catch(e){status('off');return false}
  if(!r||!r.ok){status(r&&r.err==='code'?'badcode':'off');return false}
  let reload=false;const before=ls(G.main);
  const local=collect(),lh=hash(body(local));
  if(r.payload&&r.hash&&r.hash!==lh){
    const localChanged=lh!==m.hash&&hasProgress(local),remoteChanged=r.hash!==m.hash;
    let useRemote=remoteChanged&&!localChanged;
    if(remoteChanged&&lh!==m.hash){ // both sides changed: pick a winner, but first fold in what the other side wrote
      useRemote=!localChanged||earned(r.payload)>=earned(local);
      backup(useRemote?'sheet':'device',useRemote?local:r.payload);
      const merged=useRemote?mergedPayload(r.payload,local):mergedPayload(local,r.payload);
      if(applyPayload(merged))setMeta({hash:r.hash,upd:r.upd})} // remember the Sheet's hash: the merged save goes up in the put below (storing the merged hash made pages reload forever)
    else if(useRemote){if(applyPayload(r.payload))setMeta({hash:r.hash,upd:r.upd})}
    else setMeta({hash:r.hash,upd:r.upd}); // seen the Sheet copy; this device's save goes up next
  }else if(r.hash===lh)setMeta({hash:lh,upd:r.upd});
  let acked=false;
  if(r.unlocks&&r.unlocks.length){const done=applyUnlocks(r.unlocks);if(done.length){addAcks(done);acked=true}}
  if(r.answers&&r.answers.length){const done=applyAnswers(r.answers);if(done.length){addAcks(done);acked=true}}
  const after=collect();reload=ls(G.main)!==before||hash(body(after))!==lh;
  status('ok');
  await push(acked);
  return reload}

let chip=null,st='';
const TXT={ok:'☁ Saved',saving:'☁ Saving…',off:'☁ Offline: saving here',badcode:'☁ Check your code',none:'☁ Player code'};
function status(s){st=s;if(chip){chip.textContent=TXT[s]||TXT.none;chip.dataset.state=s}}
function css(){if(document.getElementById('faSyncCss'))return;const s=document.createElement('style');s.id='faSyncCss';
  s.textContent=`#faChip{position:fixed;right:10px;bottom:10px;z-index:9997;background:${G.bg};color:#fff;border:2px solid ${G.color};border-radius:999px;padding:7px 12px;font:700 14px/1.2 system-ui,sans-serif;cursor:pointer;opacity:.92}
#faChip[data-state=off],#faChip[data-state=badcode]{border-color:#ff8a65}
#faLogin{position:fixed;inset:0;z-index:10000;background:rgba(5,8,14,.86);display:flex;align-items:center;justify-content:center;padding:16px}
#faLogin .box{background:${G.bg};color:#fff;border:3px solid ${G.color};border-radius:18px;max-width:420px;width:100%;padding:20px;font:16px/1.45 system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)}
#faLogin h2{margin:0 0 6px;font-size:24px;color:${G.color}}#faLogin p{margin:6px 0}
#faLogin input{width:100%;box-sizing:border-box;font:700 24px/1.2 ui-monospace,monospace;letter-spacing:2px;text-transform:uppercase;padding:10px;border-radius:10px;border:2px solid ${G.color};background:#0b1019;color:#fff;margin:8px 0}
#faLogin .houses{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}#faLogin .houses button{flex:1 1 45%}
#faLogin button{font:700 16px/1.2 system-ui,sans-serif;border-radius:10px;padding:10px 12px;border:2px solid ${G.color};background:transparent;color:#fff;cursor:pointer}
#faLogin button.go,#faLogin .houses button.on{background:${G.color};color:#111}
#faLogin .msg{min-height:1.4em;color:#ffb199;font-weight:700}#faLogin .skip{background:none;border:none;color:#bbb;text-decoration:underline;font-weight:400;padding:6px 0}`;
  document.head.appendChild(s)}
function makeChip(){css();chip=document.createElement('button');chip.id='faChip';chip.type='button';chip.onclick=()=>login(true);document.body.appendChild(chip);status(meta().code?(st||'ok'):'none')}
function login(manual){
  if(document.getElementById('faLogin'))return;css();const m=meta();
  const d=document.createElement('div');d.id='faLogin';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  let house=m.house||'';
  d.innerHTML=`<div class="box"><h2>${G.name}</h2>
   <p>${m.code?'You are signed in on this device. Your progress saves to the cloud, so it is there at both houses.':'Type your <b>player code</b> so your '+G.coin+' and progress follow you to every house.'}</p>
   <input id="faCode" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16" placeholder="CODE-1234" aria-label="Player code" value="${m.code?String(m.code).replace(/[^A-Z0-9-]/gi,''):''}">
   <p><b>Where are you playing?</b></p><div class="houses">${HOUSES.map(h=>`<button type="button" data-h="${h}" class="${h===house?'on':''}">${h}</button>`).join('')}</div>
   <div class="msg" id="faMsg" role="status" aria-live="polite"></div>
   <button type="button" class="go" id="faGo">${m.code?'Save':'Let\'s go'}</button>
   ${m.code?'<button type="button" id="faOut" style="margin-left:6px">Sign out of this device</button>':''}
   <div><button type="button" class="skip" id="faSkip">${m.code?'Close':'Not now (saves on this device only)'}</button></div></div>`;
  document.body.appendChild(d);
  const $=s=>d.querySelector(s),msg=t=>{$('#faMsg').textContent=t};
  d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{house=b.dataset.h;d.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x===b))});
  $('#faSkip').onclick=()=>{if(!m.code)setMeta({skip:Date.now()});d.remove()};
  if($('#faOut'))$('#faOut').onclick=()=>{setMeta({code:'',hash:'',upd:0});status('none');d.remove()};
  $('#faCode').addEventListener('keydown',e=>{if(e.key==='Enter')$('#faGo').click()});
  $('#faGo').onclick=async()=>{
    const code=$('#faCode').value.trim().toUpperCase().replace(/\s+/g,'');
    if(!/^[A-Z]+-?\d{3,6}$/.test(code)){msg('Codes look like WORD-1234. Ask Mom or Dad for yours.');return}
    if(!house){msg('Tap where you are playing.');return}
    if(code===m.code){setMeta({house});d.remove();push(true);return}
    msg('Checking…');let r;
    try{r=await api({a:'get',code,game:GAME})}catch(e){msg('No internet right now. Try again in a minute.');return}
    if(!r||!r.ok){msg(r&&r.err==='game'?'That code is for the other HQ.':'That code didn\'t work. Check the letters and numbers.');return}
    // first sign-in on this device: never throw away progress
    const local=collect();
    if(r.payload&&hasProgress(local)&&hash(body(local))!==r.hash){
      const keepSheet=earned(r.payload)>=earned(local);
      backup(keepSheet?'sheet':'device',keepSheet?local:r.payload);
      applyPayload(keepSheet?mergedPayload(r.payload,local):mergedPayload(local,r.payload))}
    else if(r.payload)applyPayload(r.payload);
    setMeta({code,house,skip:0,hash:r.hash||'',upd:r.upd||0});
    msg('Got it! Loading your progress…');await push(true);location.reload()};
  setTimeout(()=>{try{$('#faCode').focus()}catch(e){}},50)}

function start(){
  if(!URL_||!G)return;
  if(MAIN){makeChip();const m=meta();
    if(m.code)pull().then(rl=>{if(rl)location.reload()});
    else if(!m.skip)login(false)}
  setInterval(()=>{if(document.visibilityState!=='hidden')push(false)},20000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')beacon()});
  window.addEventListener('pagehide',beacon)}
window.FA_SYNC={on:!!URL_&&!!G,game:GAME,collect,hash:p=>hash(body(p)),push,pull,meta,login,GAMES,mergeWallet,sig,freeSpace,backup,applyPayload,get full(){return FULL}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
