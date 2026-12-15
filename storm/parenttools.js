(function(){
'use strict';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,obj=x=>x&&typeof x==='object'&&!Array.isArray(x),arr=x=>Array.isArray(x)?x:[];
const strip=s=>String(s==null?'':s).replace(/<br\s*\/?>/gi,' ').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&times;/g,'×').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const KIC={l:'📘',m:'🎮',p:'🛟',r:'🚦',b:'📊',t:'🎯',q:'🧩'};
const KNAME={l:'Lesson',m:'Mission',p:'Practice',r:'Readiness check',b:'Benchmark',t:'Task',q:'New question types'};

function key(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dateOf(k){const p=String(k||'').split('-').map(Number);return new Date(p[0]||2026,(p[1]||1)-1,p[2]||1,12)}
function plus(k,n){const d=dateOf(k);d.setDate(d.getDate()+n);return key(d)}
const okDay=k=>/^\d{4}-\d{2}-\d{2}$/.test(String(k||''))&&!isNaN(dateOf(k).getTime());
function weekStart(k){const d=dateOf(k||key());const w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return key(d)} // Monday
function days7(start){return Array.from({length:7},(_,i)=>plus(start,i))}
function breakOn(k,breaks){return arr(breaks).find(b=>b&&k>=b.from&&k<=b.to)||null}
const dlab=k=>{try{return dateOf(k).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}catch(e){return k}};
const wkday=k=>dateOf(k).getDay(); // 0 Sunday, 6 Saturday
function timingAt(t,k){if(!t||t.g3||!Array.isArray(t.when))return'review';const m=(dateOf(k).getMonth()+5)%12;if(m>9)return'review';if(m<t.when[0])return'ahead';if(m>t.when[1])return'review';return'now'}

function hashStr(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);return(h^=h>>>16)>>>0}}
function rng(seed){const sd=hashStr(String(seed));let a=sd();return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function withRandom(r,fn){const M=Math.random;Math.random=r;try{return fn()}finally{Math.random=M}}
function sshuf(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function normPt(p){if(!obj(p))p={};const o={v:1,plans:{},tn:{},ws:{}};
  Object.keys(p).forEach(k=>{if(!(k in o))o[k]=p[k]});
  const s=(v,n)=>String(v==null?'':v).slice(0,n||120);
  if(obj(p.plans))Object.keys(p.plans).filter(okDay).sort().slice(-8).forEach(wk=>{const P=p.plans[wk];if(!obj(P))return;const days={};
    if(obj(P.days))Object.keys(P.days).filter(okDay).forEach(d=>{const L=arr(P.days[d]).filter(obj).slice(0,10).map(x=>({id:s(x.id,40)||uid(),k:s(x.k,2)||'m',ref:s(x.ref,80),name:s(x.name),sub:s(x.sub,20),teks:s(x.teks,40),
      st:x.st==='saved'||x.st==='sent'?x.st:'draft',asg:s(x.asg,60),msg:s(x.msg,60)})).filter(x=>x.ref);if(L.length)days[d]=L});
    o.plans[wk]={focus:arr(P.focus).map(x=>s(x,40)).filter(Boolean).slice(0,3),days,at:Math.max(0,+P.at||0)}});
  if(obj(p.tn))Object.keys(p.tn).slice(-60).forEach(k=>{const x=p.tn[k];if(obj(x))o.tn[s(k,90)]={st:x.st==='done'?'done':'later',at:Math.max(0,+x.at||0)}});
  if(obj(p.ws))Object.keys(p.ws).slice(-80).forEach(k=>{o.ws[s(k,40)]=Math.max(0,Math.round(+p.ws[k]||0))});
  return o}

function nameOf(c,id){const t=arr(c.teks).find(x=>x.id===id);if(t)return t.name;const p=obj(c.pre)&&obj(c.pre.skills)?c.pre.skills[id]:null;if(p)return p.name;const L=obj(c.lessons)?c.lessons[id]:null;return L?strip(L.title):id}
function subOfSkill(c,id){const t=arr(c.teks).find(x=>x.id===id);if(t)return t.sub;const p=obj(c.pre)&&obj(c.pre.skills)?c.pre.skills[id]:null;return p?p.sub||'math':''}
function gensFor(c,id){const P=obj(c.pre)?c.pre:{},G=obj(c.gen)?c.gen:{},out=[];const g=(P.own||{})[id]||((P.skills||{})[id]||{}).gen;if(g&&G[g])out.push(g);
  arr(c.missions).forEach(m=>{if(m&&m.teks===id&&m.kind==='math'&&m.gen&&G[m.gen]&&!m.hide&&!m.shelf&&!out.includes(m.gen))out.push(m.gen)});return out}
function bankMissions(c,id){return arr(c.missions).filter(m=>m&&m.teks===id&&m.bank&&!m.hide&&!m.shelf&&(m.kind==='sci'||m.kind==='bank')&&arr((c.banks||{})[m.bank]).length>=4)}
function hasQ(c,id){if(gensFor(c,id).length||bankMissions(c,id).length)return true;if(obj(c.gen))return false;const P=obj(c.pre)?c.pre:{};
  return!!((P.own||{})[id]||((P.skills||{})[id]||{}).gen||arr(c.missions).some(m=>m&&m.teks===id&&m.kind==='math'&&m.gen&&!m.hide&&!m.shelf))}
function catalog(c){const out=[],W=obj(c.words)?c.words:{},subs=obj(c.subs)?c.subs:{},T=arr(c.teks),can=typeof c.can==='function'?c.can:null;
  const add=(k,ref,name,sub,teks)=>{if(!subs[sub])return;if(can){let ok=false;try{ok=can(k,ref)}catch(e){}if(!ok)return}out.push({k,ref,name:String(name),sub,teks:teks||''})};
  Object.keys(subs).forEach(sub=>{
    T.filter(t=>t.sub===sub&&obj(c.lessons)&&c.lessons[t.id]).forEach(t=>add('l',t.id,'Lesson: '+strip(c.lessons[t.id].title),sub,t.id));
    arr(c.missions).filter(m=>m&&m.sub===sub&&m.kind!=='soon'&&!m.hide&&!m.shelf).forEach(m=>add('m',m.id,m.name,sub,m.teks));
    T.filter(t=>t.sub===sub&&hasQ(c,t.id)).forEach(t=>add('p',t.id,(W.prac||'Practice')+': '+t.name,sub,t.id));
    T.filter(t=>t.sub===sub&&obj(c.pre)&&obj(c.pre.map)&&c.pre.map[t.id]&&arr(c.pre.map[t.id].pre).some(p=>hasQ(c,p))).forEach(t=>add('r',t.id,(W.ready||'Readiness check')+': '+t.name,sub,t.id));
    if(arr(c.qitems).some(x=>x&&x.sub===sub&&T.some(t=>t.id===x.teks)))add('q',sub,(W.qtTitle||'New question types')+': '+subs[sub],sub,'');
    if(arr(c.missions).some(m=>m&&m.sub===sub&&(m.kind==='math'||m.kind==='sci'||m.kind==='bank')&&!m.shelf&&!m.hide))add('b',sub,(W.bench||'Benchmark')+': '+subs[sub],sub,'');
    arr(c.tasks).filter(x=>x&&x.sub===sub).forEach(x=>add('t',x.id,(W.task||'Performance task')+': '+x.name,sub,arr(x.teks)[0]||''))});
  return out}
function bestFor(c,id,cat){cat=cat||catalog(c);const p=cat.find(x=>x.k==='p'&&x.ref===id)||(obj(c.pre)&&obj(c.pre.skills)&&c.pre.skills[id]&&hasQ(c,id)?{k:'p',ref:id,name:((c.words||{}).prac||'Practice')+': '+nameOf(c,id),sub:subOfSkill(c,id),teks:''}:null);
  return p||cat.find(x=>x.k==='m'&&x.teks===id)||cat.find(x=>x.k==='l'&&x.ref===id)||null}

function acc(w,id){const t=obj(w.teks)?w.teks[id]:null;const n=t?Math.max(0,+t.n||0):0,c=t?Math.max(0,+t.c||0):0;return n?{n,c,p:Math.round(100*c/n)}:null}
function gaps(o){const w=obj(o.wallet)?o.wallet:{},c=o,T=arr(c.teks),own=new Set(T.map(t=>t.id)),now=o.now||Date.now(),today=key(new Date(now));
  const G={},add=(id,imp,line,kind,root)=>{if(!id)return;const g=G[id]||(G[id]={id,impact:0,lines:[],kinds:[],root:''});g.lines.push(line);g.kinds.push(kind);g.impact=Math.max(g.impact,imp)+(g.lines.length>1?5:0);if(root&&!g.root)g.root=root};
  const weak=new Set(),A=obj(w.assess)?w.assess:{},MISS={},miss=(id,n)=>{if(id&&n>0)MISS[id]=(MISS[id]||0)+n};
  const L=obj(w.lessons)?w.lessons:{};Object.keys(L).forEach(id=>{if(obj(L[id])&&L[id].locked&&own.has(id)){weak.add(id);add(id,100,'Locked: it is waiting for a lesson with you','lock')}});
  const latest=(list,f)=>{const m={};arr(list).filter(obj).forEach(x=>{const k=f(x);if(k&&(!m[k]||(+x.d||0)>=(+m[k].d||0)))m[k]=x});return m};
  const R=latest(A.ready,x=>x.ref);
  Object.keys(R).forEach(id=>{const per=obj(R[id].per)?R[id].per:{};Object.keys(per).forEach(s=>{const x=arr(per[s]);miss(s,(+x[1]||0)-(+x[0]||0))})});
  const B=arr(A.bench).filter(obj).sort((a,b)=>(+b.d||0)-(+a.d||0));
  B.forEach(b=>{const per=obj(b.per)?b.per:{};Object.keys(per).forEach(id=>{const x=arr(per[id]);miss(id,(+x[1]||0)-(+x[0]||0))})});
  T.forEach(t=>{const a=acc(w,t.id);if(a)miss(t.id,a.n-a.c)});
  Object.keys(R).forEach(id=>{const r=R[id];if(r.ok||!own.has(id))return;const rec=arr(r.rec).filter(x=>typeof x==='string');rec.forEach(x=>weak.add(x));
    const worst=rec.slice().sort((a,b)=>(MISS[b]||0)-(MISS[a]||0))[0]||'';
    add(id,80,`Readiness check (${dshort(r.d)}): ${Math.max(0,+r.r||0)} of ${Math.max(0,+r.n||0)} on the skills underneath, so check the skill below first`,'ready',worst)});
  const seenB=new Set();
  B.forEach(b=>{const per=obj(b.per)?b.per:{};Object.keys(per).forEach(id=>{if(seenB.has(id))return;seenB.add(id);const x=arr(per[id]),r=Math.max(0,+x[0]||0),n=Math.max(0,+x[1]||0);
    if(n>=2&&r/n<0.6&&own.has(id)){weak.add(id);add(id,70+Math.round((0.6-r/n)*25),`Benchmark (${dshort(b.d)}): ${r} of ${n} on this skill, so it needs a fresh look`,'bench')}})});
  const rates=latest(A.rate,x=>(x.teks||x.ref||'')+'');Object.keys(rates).forEach(k=>{const r=rates[k];if(r.v!=='help'||r.seen)return;const id=own.has(r.teks)?r.teks:own.has(r.ref)?r.ref:'';
    if(id){weak.add(id);add(id,65,`Tapped “Need help” after ${strip(r.name).slice(0,60)}${r.d?' ('+dshort(r.d)+')':''}`,'help')}});
  T.forEach(t=>{const a=acc(w,t.id);if(a&&a.n>=3&&a.p<70){weak.add(t.id);add(t.id,60+Math.round((70-a.p)/3)+(timingAt(t,today)==='now'?10:0),`${a.c} of ${a.n} right in missions (${a.p}%)`,'miss')}});
  if(o.report&&o.report.pure&&o.report.pure.mastery)try{o.report.pure.mastery({wallet:w,teks:T,lessons:c.lessons,missions:arr(c.missions).map(m=>({id:m.id,teks:m.teks}))}).forEach(x=>{
    if(x.e&&x.e.lean)add(x.t.id,50,strip(o.report.pure.leanTxt?o.report.pure.leanTxt(x.e):'leans on help').replace(/^./,ch=>ch.toUpperCase()),'lean')})}catch(e){}
  Object.keys(R).forEach(id=>{const per=obj(R[id].per)?R[id].per:{};Object.keys(per).forEach(s=>{const x=arr(per[s]);if((+x[1]||0)-(+x[0]||0)>=2)weak.add(s)})});
  const out=Object.values(G).map(g=>{let root=g.root,guess=false;
    if(root){/* from a readiness pick, go further down only when the evidence says so */const d=rootOf(c,root,weak,0,MISS);if(d.ev)root=d.id}
    else{const d=rootOf(c,g.id,weak,0,MISS);root=d.id;guess=!d.ev&&root!==g.id}
    return Object.assign(g,{root,guess,key:g.id+'>'+root,name:nameOf(c,g.id),rootName:nameOf(c,root)})});
  return out.sort((a,b)=>b.impact-a.impact||(a.id<b.id?-1:1))}
const dshort=t=>{t=+t||0;if(!t)return'date not saved';try{return new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'})}catch(e){return''}};
function rootOf(c,id,weak,depth,MISS){const plain=MISS===undefined&&!depth,r=rootX(c,id,weak||new Set(),depth||0,MISS||{});return plain?r.id:r}
function rootX(c,id,weak,depth,MISS){const P=obj(c.pre)?c.pre:{},e=obj(P.map)?P.map[id]:null;if(!e)return{id,ev:false};
  const known=x=>arr(c.teks).some(t=>t.id===x)||(obj(P.skills)&&!!P.skills[x]);const pre=arr(e.pre).filter(x=>x!==id&&known(x));if(!pre.length)return{id,ev:false};
  const ws=pre.filter(x=>weak.has(x));
  if(ws.length){const w=ws.slice().sort((a,b)=>(MISS[b]||0)-(MISS[a]||0))[0];
    if(depth<4){const d=rootX(c,w,weak,depth+1,MISS);if(d.ev&&d.id!==w&&weak.has(d.id))return{id:d.id,ev:true}}return{id:w,ev:true}}
  return{id:pre[0],ev:false}}
function tonight(o,state,cap){state=normPt(state);const now=o.now||Date.now();
  return gaps(o).filter(g=>{const s=state.tn[g.key];return!(s&&now-s.at<14*DAY)}).slice(0,cap||3)}

function guide(c,id){const D=obj(c.guides)?c.guides[id]:null,L=obj(c.lessons)?c.lessons[id]:null;if(!D&&!L)return null;const d=D||{};
  const ways=L?arr(L.ways).slice(0,4).map(x=>strip(x.name)+': '+strip(x.text)):[];
  const nexts=[];const P=obj(c.pre)&&obj(c.pre.map)?c.pre.map:{};Object.keys(P).forEach(t=>{if(arr(P[t].pre).includes(id))nexts.push(t)});
  const g={id,name:nameOf(c,id),code:((arr(c.teks).find(t=>t.id===id)||(c.pre&&c.pre.skills||{})[id]||{}).code)||'',
    big:strip(d.big||(L&&L.big)||''),draw:arr(d.draw).length?arr(d.draw).map(strip):ways,like:strip(d.like||''),
    miss:arr(d.miss).length?arr(d.miss).map(m=>[strip(m[0]),strip(m[1])]):(L&&L.trap?[[strip(L.trap.text||L.trap),'Ask for the reason behind the answer.']]:[]),
    ask:arr(d.ask).length?arr(d.ask).map(a=>Array.isArray(a)?[strip(a[0]),strip(a[1])]:[strip(a),'']):(L?arr(L.check).slice(0,3).map(q=>[strip(q.q),strip(arr(q.c)[0])]):[]),
    next:strip(d.next||(L&&L.why&&L.why.later)||''),leads:nexts.map(t=>({id:t,name:nameOf(c,t)})),
    example:L&&L.example?{q:strip(L.example.q),steps:arr(L.example.steps).map(strip),answer:strip(L.example.answer)}:null,
    words:L?arr(L.words).map(x=>[strip(x[0]),strip(x[1])]):[]};
  return g}
function guideOk(g){return!!(g&&g.big&&g.draw.length>=3&&g.draw.every(Boolean)&&g.like&&g.miss.length>=2&&g.miss.every(m=>m[0]&&m[1])&&g.ask.length>=3&&g.ask.every(a=>a[0]&&a[1])&&g.next)}

const NEEDS_PIC=/\b(picture|pictured|shown|diagram|below|above|this (map|graph|chart|table|list|food chain|story|passage|poem|text|article|problem|sentence|paragraph)|the (map|graph|chart|table|list) (below|above|shows)|which one is|the plant in the|chose|in the (story|text|passage|poem|article)|tap\b|drag\b|we live|you starred|our (town|city|family))/i;
function wsPools(c,id){const G=obj(c.gen)?c.gen:{},gens=gensFor(c,id),L=obj(c.lessons)?c.lessons[id]:null,P={gen:[],check:[],bank:[],qi:[],pas:[],open:[],gd:[]};
  P.genN=gens.length;P.math=subOfSkill(c,id)==='math';const ok=q=>!NEEDS_PIC.test(q);
  P.check=L?arr(L.check).filter(q=>q&&q.q&&arr(q.c).length>=2&&ok(strip(q.q))).map(q=>({t:'mc',q:strip(q.q),c:arr(q.c).map(strip),a:0,why:strip(q.why)})):[];
  bankMissions(c,id).forEach(m=>arr(c.banks[m.bank]).forEach(b=>{if(b&&b.q&&arr(b.c).length>=2&&!b.map&&(b.teks||m.teks)===id&&ok(strip(b.q)))P.bank.push({t:'mc',q:strip(b.q),c:arr(b.c).map(strip),a:0,why:strip(b.why)})}));
  arr(c.qitems).filter(x=>x&&x.teks===id&&['multi','order','match','sort','type'].includes(x.t)&&ok(strip(x.q))).forEach(x=>P.qi.push(qiItem(x)));
  const PS=obj(c.passages)?c.passages:{};let best=null,bn=0;Object.keys(PS).forEach(k=>{const p=PS[k];if(!obj(p)||!Array.isArray(p.q))return;const n=p.q.filter(q=>q&&q.teks===id).length;if(n>bn){bn=n;best=k}});
  if(best){const p=PS[best];P.passage={title:strip(p.title),text:arr(p.s).map((s,i)=>'('+(i+1)+') '+strip(s)).join(' ')}; /* numbered: questions say "in sentence 6" */P.pas=p.q.filter(q=>q&&q.teks===id&&arr(q.c).length>=2).map(q=>({t:'mc',q:strip(q.q),c:arr(q.c).map(strip),a:Math.max(0,+q.a||0),why:'',pas:1}))}
  const D=obj(c.guides)?c.guides[id]:null;if(D)arr(D.ws).forEach(x=>{if(Array.isArray(x)&&x.length>=4){const n=x.length,why=n>=6?x[n-1]:'',ch=(n>=6?x.slice(1,n-1):x.slice(1)).map(strip);P.gd.push({t:'mc',q:strip(x[0]),c:ch,a:0,why:strip(why)})}});
  const g=guide(c,id);if(g)P.open=g.ask.filter(a=>ok(a[0])).map(a=>({t:'open',q:a[0],look:a[1]}));
  return P}
function qiItem(x){const b={q:strip(x.q),why:strip(x.why),kind:x.t};
  if(x.t==='multi')return Object.assign(b,{t:'multi',c:arr(x.c).map(strip),ok:Array.isArray(x.ok)?x.ok.slice():[x.ok],pick:x.pick});
  if(x.t==='order')return Object.assign(b,{t:'order',items:arr(x.items).map(strip)});
  if(x.t==='match')return Object.assign(b,{t:'match',pairs:arr(x.pairs).map(p=>[strip(p[0]),strip(p[1])])});
  if(x.t==='sort')return Object.assign(b,{t:'sort',bins:arr(x.bins).map(strip),items:arr(x.items).map(p=>[strip(p[0]),+p[1]||0])});
  return Object.assign(b,{t:'type',accept:arr(x.accept).map(strip)})}
function wsCount(c,id){const P=wsPools(c,id);if(P.genN)return 99;const seen=[];let n=0;
  P.check.concat(P.gd,P.bank,P.qi.slice(0,3),P.pas.slice(0,5),P.open).forEach(it=>{if(!dupOf(it,seen)){seen.push(it);n++}});return n}
const STOP=new Set('the a an of to in on and or is are was were be by for with what which who why how does do did it its this that from at as you your one two can will would could they their there when where than then most best'.split(' '));
function words(s){return String(s||'').toLowerCase().replace(/[−–-]/g,'-').match(/-?\d[\d,.]*|[a-z]+/g)||[]}
function sig2(it){const q=words(it.q),w=new Set(q.filter(x=>!STOP.has(x)&&(x.length>2||/\d/.test(x)))),ans=it.t==='mc'?words(it.c[it.a]).join(' '):it.t==='open'?words(it.look).join(' '):it.t==='type'?words((it.accept||[])[0]).join(' '):'';
  return{stem:q.join(' '),w,ans,nums:q.filter(x=>/\d/.test(x)).join(',')}}
function dupOf(it,picked){const a=sig2(it);return picked.some(p=>{const b=sig2(p);
  if(it.gen&&p.gen)return a.ans===b.ans&&a.nums.split(',').sort().join()===b.nums.split(',').sort().join()&&(a.nums!==''||a.stem===b.stem);
  if(a.stem&&a.stem===b.stem)return true;
  if(a.ans&&b.ans&&a.ans.length>3&&b.ans.length>3&&(' '+b.stem+' ').includes(' '+a.ans+' ')&&(' '+a.stem+' ').includes(' '+b.ans+' '))return true; // each answers the other
  let n=0;a.w.forEach(x=>{if(b.w.has(x))n++});const ov=n/Math.max(3,Math.min(a.w.size,b.w.size)); // short stems ("What is income?") need 3 shared words to count
  if(a.nums&&a.nums===b.nums&&a.nums.includes(',')&&ov>=0.4)return true;
  if(a.ans&&b.ans&&a.ans!==b.ans&&Math.min(a.ans.length,b.ans.length)>=4&&(a.ans.includes(b.ans)||b.ans.includes(a.ans))&&ov>=0.3)return true;if(a.ans&&a.ans===b.ans&&(ov>=0.3||(!/\d/.test(a.ans)&&a.ans.split(' ').filter(x=>!STOP.has(x)).length<=1)))return true;
  const inStem=(x,y)=>x.ans.length>=4&&!/^\d+$/.test(x.ans)&&(' '+y.stem+' ').includes(' '+x.ans+' ');if((inStem(a,b)||inStem(b,a))&&n>=1)return true; /* one gives the other away */
  const aw=new Set(a.ans.split(' ').filter(x=>!STOP.has(x))),bw=b.ans.split(' ').filter(x=>!STOP.has(x));let m=0;bw.forEach(x=>{if(aw.has(x))m++});
  if(aw.size>=2&&bw.length>=2&&m/Math.min(aw.size,bw.length)>=0.6&&ov>=0.3)return true; /* the same answer in other words */ /* the same word answer twice (weathering, weathering) is the same fact */return ov>=0.75})}
const WS_MIN=8,WS_MAX=8,WS_GOAL=8;
function worksheet(c,id,n){n=Math.max(0,Math.round(+n||0));const seed=(c.key||'')+'|'+id+'|'+n,r=rng(seed);
  return withRandom(r,()=>{const P=wsPools(c,id),G=obj(c.gen)?c.gen:{},gens=gensFor(c,id);
    const seen=new Set();for(let i=0;i<80&&P.gen.length<WS_GOAL;i++){const g=gens[i%Math.max(1,gens.length)];if(!g||!G[g])break;let q=null;try{q=G[g](1+(i%2))}catch(e){q=null}
      if(!q||!q.q||!arr(q.c).length)continue;const k=strip(q.q)+'|'+strip(q.key);if(seen.has(k))continue;seen.add(k);
      const ans=arr(q.c)[q.a||0];const it={gen:1,t:'mc',q:strip(q.q),c:arr(q.c).map(strip),a:+q.a||0,why:strip(q.why),art:typeof q.art==='string'&&/^<(svg|div)/.test(q.art.trim())?q.art:''};
      if(P.gen.length%2===1&&!/^which\b/i.test(it.q)&&strip(ans).length<=16){it.t='work';it.key=strip(ans)}P.gen.push(it)}
    const pools=[sshuf(P.gen,r),sshuf(P.check,r),sshuf(P.gd,r),sshuf(P.bank,r),sshuf(P.qi,r).slice(0,3),P.pas.slice(0,5)];
    const picks=[];let more=true;while(picks.length<WS_GOAL&&more){more=false;for(const pl of pools){if(picks.length>=WS_GOAL)break;
      while(pl.length){const x=pl.shift();if(!dupOf(x,picks)){picks.push(x);more=true;break}}}}
    for(const o of P.open){if(picks.length>=WS_MIN)break;if(!dupOf(o,picks))picks.push(o)}
    picks.forEach(it=>{if(P.math)it.math=1});
    const items=picks.slice(0,WS_MAX).map(it=>{it=JSON.parse(JSON.stringify(it));
      if(it.t==='mc'){const right=it.c[it.a];const order=sshuf(it.c.map((_,i)=>i),r);it.c=order.map(i=>it.c[i]);it.a=order.indexOf(it.a);it.key=String.fromCharCode(65+it.a)+'. '+right}
      else if(it.t==='multi'){const order=sshuf(it.c.map((_,i)=>i),r);const ok=new Set(it.ok);it.c=order.map(i=>it.c[i]);it.ok=order.map((i,j)=>ok.has(i)?j:-1).filter(j=>j>=0);it.key=it.ok.map(j=>String.fromCharCode(65+j)+'. '+it.c[j]).join('; ')}
      else if(it.t==='order'){const right=it.items.slice();it.items=sshuf(it.items,r);if(it.items.join('|')===right.join('|')&&it.items.length>1)it.items.push(it.items.shift());it.key=right.map((x,i)=>(i+1)+'. '+x).join('  ')}
      else if(it.t==='match'){const R2=sshuf(it.pairs.map(p=>p[1]),r);it.right=R2;it.key=it.pairs.map((p,i)=>(i+1)+' → '+String.fromCharCode(65+R2.indexOf(p[1]))).join(', ')}
      else if(it.t==='sort'){it.items=sshuf(it.items,r);it.key=it.bins.map((b,j)=>b+': '+it.items.filter(x=>x[1]===j).map(x=>x[0]).join(', ')).join(' | ')}
      else if(it.t==='type')it.key=it.accept[0]||'';
      else if(it.t==='open')it.key=(/^(he|she|they|a sentence|any|answers|something|his|her|two|three|one clear|he or she)\b/i.test(it.look)||/\b(his own|her own|in his words|in her words)\b/i.test(it.look)?'Listen for: ':'Answer: ')+it.look;
      return it});
    return{id,name:nameOf(c,id),code:((arr(c.teks).find(t=>t.id===id)||(c.pre&&c.pre.skills||{})[id]||{}).code)||'',n,seed,title:c.title||'',theme:c.theme||'',passage:items.some(x=>x.pas)?P.passage:null,items}})}
function wsText(ws){const L=[`${ws.title} worksheet: ${ws.name}${ws.code?' ('+ws.code+')':''}`,'Name: ____________________   Date: ____________',''];
  if(ws.passage){L.push('Read: '+ws.passage.title,ws.passage.text,'')}
  ws.items.forEach((it,i)=>{L.push((i+1)+'. '+it.q);
    if(it.t==='mc'||it.t==='multi'){if(it.t==='multi')L.push('   (Pick '+(it.pick==='all'||!it.pick?'all that apply':it.pick)+')');it.c.forEach((x,j)=>L.push('   '+String.fromCharCode(65+j)+') '+x))}
    else if(it.t==='order')it.items.forEach(x=>L.push('   ___ '+x));
    else if(it.t==='match'){it.pairs.forEach((p,j)=>L.push('   '+(j+1)+'. '+p[0]+'   ___'));it.right.forEach((x,j)=>L.push('   '+String.fromCharCode(65+j)+') '+x))}
    else if(it.t==='sort'){L.push('   Groups: '+it.bins.map((b,j)=>(j+1)+' = '+b).join(', '));it.items.forEach(x=>L.push('   ___ '+x[0]))}
    else L.push('   ______________________________');
    L.push('')});
  L.push('ANSWER KEY');ws.items.forEach((it,i)=>L.push((i+1)+'. '+it.key));return L.join('\n')}

function fillWeek(o){const start=o.start,today=o.today||key(),T=arr(o.teks),cat=arr(o.catalog),out={},notes=[];
  const passed=new Set(arr(o.passed)),inCat=id=>cat.some(x=>x.teks===id||x.ref===id);
  const tAt=id=>timingAt(T.find(t=>t.id===id),start<today?today:start);
  let focus=arr(o.focus).filter(id=>T.some(t=>t.id===id)).slice(0,3);
  if(!focus.length){const weak=arr(o.weak).filter(id=>T.some(t=>t.id===id)&&tAt(id)!=='ahead'&&inCat(id));focus=weak.slice(0,2);
    const subs=[...new Set(T.map(t=>t.sub))];let guard=0;
    while(focus.length<3&&guard++<12){for(const s of subs){if(focus.length>=3)break;const t=T.find(x=>x.sub===s&&!focus.includes(x.id)&&tAt(x.id)==='now'&&inCat(x.id)&&!focus.some(f=>(T.find(z=>z.id===f)||{}).sub===s));if(t)focus.push(t.id)}
      if(focus.length<3){const t=T.find(x=>!focus.includes(x.id)&&tAt(x.id)==='now'&&inCat(x.id));if(t)focus.push(t.id);else break}}}
  const used=new Set(arr(o.open).map(String));Object.values(obj(o.keep)?o.keep:{}).forEach(L=>arr(L).forEach(x=>used.add(x.k+':'+x.ref)));
  const pickC=(k,f)=>cat.find(x=>x.k===k&&f(x)&&!used.has(x.k+':'+x.ref));
  const seqs=focus.map(id=>{const s=[];const L=pickC('l',x=>x.ref===id);if(L&&!passed.has(id))s.push(L);const p=pickC('p',x=>x.ref===id);if(p)s.push(p);
    cat.filter(x=>x.k==='m'&&x.teks===id&&!used.has('m:'+x.ref)).slice(0,2).forEach(m=>s.push(m));if(L&&passed.has(id)&&!s.length)s.push(L);return s});
  const fsubs=new Set(focus.map(id=>(T.find(t=>t.id===id)||{}).sub));const extra=[];
  [...new Set(T.map(t=>t.sub))].forEach(s=>{if(fsubs.has(s))return;const t=T.find(x=>x.sub===s&&tAt(x.id)==='now'&&cat.some(c=>c.teks===x.id&&(c.k==='m'||c.k==='p')));
    const it=t&&(pickC('m',x=>x.teks===t.id)||pickC('p',x=>x.ref===t.id));if(it)extra.push(it)});
  const qs=cat.filter(x=>x.k==='q'&&fsubs.has(x.ref)).slice(0,1);
  const queue=[];let i=0,more=true;while(more){more=false;seqs.forEach(s=>{if(s[i]){queue.push(s[i]);more=true}});if(i===0)extra.forEach(x=>queue.push(x));i++}
  qs.forEach(x=>queue.push(x));
  const q2=[];queue.forEach(x=>{const k=x.k+':'+x.ref;if(!used.has(k)){used.add(k);q2.push(x)}});
  const open=Math.min(o.room==null?999:Math.max(0,o.room),days7(start).filter(d=>d>=today&&!breakOn(d,o.breaks)).reduce((a,d)=>{const wd=wkday(d);return a+Math.max(0,(wd===0||wd===6?(o.we==null?1:o.we):(o.wd==null?2:o.wd))-arr((o.keep||{})[d]).length)},0));
  if(o.room!=null&&q2.length>open)q2.length=open;
  const top=x=>{if(!x)return;const k=x.k+':'+x.ref;if(!used.has(k)&&q2.length<open){used.add(k);q2.push(x)}};
  if(q2.length<open){focus.forEach(id=>top(cat.find(x=>x.k==='r'&&x.ref===id)));
    T.filter(t=>tAt(t.id)==='now').forEach(t=>{top(cat.find(x=>x.k==='m'&&x.teks===t.id&&!used.has('m:'+x.ref)));top(cat.find(x=>x.k==='p'&&x.ref===t.id))})}
  let any=false,placed=0;
  days7(start).forEach(d=>{const brk=breakOn(d,o.breaks);const kept=arr((o.keep||{})[d]);
    if(d<today||brk){if(brk&&!notes.includes(brk.name))notes.push(brk.name);return}
    const wd=wkday(d),cap=(wd===0||wd===6?(o.we==null?1:o.we):(o.wd==null?2:o.wd))-kept.length;const L=[];
    for(let n=0;n<cap&&q2.length&&(o.room==null||placed<o.room);n++,placed++){let j=q2.findIndex(x=>!L.some(y=>y.sub===x.sub));if(j<0)j=0;L.push(q2.splice(j,1)[0])}
    if(L.length){out[d]=L.map(x=>({id:uid(),k:x.k,ref:x.ref,name:x.name,sub:x.sub,teks:x.teks,st:'draft'}));any=true}});
  return{days:out,focus,notes,any}}

function toAsg(plan,today){today=today||key();const out=[];if(!obj(plan)||!obj(plan.days))return out;
  Object.keys(plan.days).sort().forEach(d=>{if(d<today)return;arr(plan.days[d]).forEach(x=>{if(x.st==='draft')out.push({id:x.id,k:x.k,ref:x.ref,due:d,name:x.name})})});return out}
const WK_MAX=30; // items in one message (the kid's HQ takes up to 40)
function messages(items,focus,wk,cap){cap=cap||1900;const out=[];let cur=null;
  const mk=first=>({t:'wk',x:Object.assign({wk},first&&Array.isArray(focus)?{focus:focus.slice(0,3)}:{},{items:[]})});
  items.forEach(it=>{const e={k:String(it.k),ref:String(it.ref),due:String(it.due)};if(!cur)cur={m:mk(!out.length),ids:[]};
    cur.m.x.items.push(e);if(JSON.stringify(cur.m).length>cap||cur.m.x.items.length>WK_MAX){cur.m.x.items.pop();if(cur.m.x.items.length){out.push(cur);cur={m:mk(false),ids:[]};cur.m.x.items.push(e)}}cur.ids.push(it.id)});
  if(cur&&cur.m.x.items.length)out.push(cur);
  return out.map(x=>({body:JSON.stringify(x.m),ids:x.ids.slice(0,x.m.x.items.length),n:x.m.x.items.length}))}

function nowInfo(w,o){w=obj(w)?w:{};o=o||{};const now=o.now||Date.now(),today=key(new Date(now)),n=obj(w.now)?w.now:null;
  const t=obj(w.time)&&obj(w.time[today])?w.time[today]:{},mins={};Object.keys(t).forEach(s=>{const v=Math.max(0,+t[s]||0);if(v)mins[s]=Math.round(v/60)});
  const res=obj(w.school)?arr(w.school.res).filter(obj).slice().sort((a,b)=>(+b.d||0)-(+a.d||0)).slice(0,5):[];
  return{now:n&&+n.at?{at:+n.at,view:String(n.view||'').slice(0,20),id:String(n.id||'').slice(0,60),title:String(n.title||'').slice(0,80)}:null,mins,res}}
const ago=t=>{const m=Math.round((Date.now()-t)/60000);if(m<1)return'just now';if(m<60)return m+' min ago';const h=Math.round(m/60);if(h<24)return h+' hour'+(h>1?'s':'')+' ago';const d=Math.round(h/24);return d+' day'+(d>1?'s':'')+' ago'};
const whenT=t=>{try{return new Date(t).toLocaleString('en-US',{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return''}};
const VIEWN={home:'Home',wing:'A wing',mission:'Mission',results:'Results',info:'A page',lab:'Lab',lesson:'Lesson',test:'A check or practice'};
function scoreTxt(r){const n=Math.max(0,+r.n||0),c=Math.max(0,+r.r||0);if(r.pct!=null&&!isNaN(+r.pct))return Math.round(+r.pct)+'%';if(n)return c+' of '+n+' right';return r.cl?'done':'tried'}

const CTX={};let OPEN=null,LAST=null;const UNLOCK={};
function C(k){const c=CTX[k||'hq'];if(!c)return null;return Object.assign({key:k||'hq'},typeof c==='function'?c():c)}
function W(c){try{return c.wallet()||{}}catch(e){return{}}}
function ST(c){let s=null;try{s=c.state()}catch(e){}return normPt(s)}
function PUT(c,s){try{c.saveState(normPt(s))}catch(e){}}
function sub(c,id){return(obj(c.subs)?c.subs[id]:'')||''}
function refresh(c){try{if(c.refresh)c.refresh()}catch(e){}}
function cats(c){try{return catalog(c)}catch(e){return[]}}
function css(){if(document.getElementById('ptCss'))return;const s=document.createElement('style');s.id='ptCss';s.textContent=`
.pt-panel h3{margin:0 0 6px}.pt-dim{opacity:.8;font-size:14px}
.pt-card{border:2px solid var(--line,#ccc);border-radius:14px;padding:10px 12px;margin-top:10px;background:color-mix(in srgb,var(--panel2,var(--soft,#f4f4f4)) 70%,transparent)}
.pt-card.pt-top{border-color:var(--yel,var(--storm,#f2791c))}
.pt-card h4{margin:0;font-size:17px;line-height:1.3}.pt-card p{margin:4px 0}
.pt-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
.pt-mini{min-height:40px!important;padding:4px 12px!important;font-size:14px!important}
.pt-card details summary{cursor:pointer;min-height:40px;display:flex;align-items:center;font-weight:700}
.pt-card details summary::before{content:'▸';margin-right:8px}.pt-card details[open]>summary::before{content:'▾'}.pt-card .pt-msg:empty,.pt-pinbox:empty{display:none}
.pt-card ol,.pt-card ul{margin:4px 0;padding-left:22px}.pt-card li{margin:2px 0}
.pt-root{display:inline-block;font-size:13px;font-weight:700;padding:1px 8px;border-radius:999px;background:color-mix(in srgb,var(--teal,#35c2b4) 25%,transparent)}
.pt-strip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:6px}
.pt-strip>div{border:1.5px solid var(--line,#ccc);border-radius:10px;padding:4px 6px;min-height:58px;font-size:13px;line-height:1.25;overflow:hidden}
.pt-strip b{display:block;font-size:13px}.pt-strip .pt-brk{opacity:.65;background:repeating-linear-gradient(135deg,transparent 0 6px,color-mix(in srgb,var(--line,#ccc) 45%,transparent) 6px 12px)}
.pt-strip .pt-today{border-color:var(--yel,var(--storm,#f2791c));border-width:2.5px}
.pt-strip i{font-style:normal;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pt-focus{display:inline-flex;align-items:center;gap:6px;max-width:100%;font-size:13px;font-weight:700;padding:2px 9px;border-radius:999px;border:1.5px solid var(--line,#ccc);margin:2px 4px 2px 0}
@media(max-width:600px){.pt-strip{grid-template-columns:repeat(4,minmax(0,1fr))}}
.pt-ov{position:fixed;inset:0;z-index:9000;overflow:auto;background:var(--bg,#faf7f2);color:var(--ink,#1b1d24);font-family:inherit;-webkit-overflow-scrolling:touch}
.pt-ovin{max-width:1240px;margin:0 auto;padding:12px max(12px,env(safe-area-inset-left,0px)) 40px}
.pt-bar{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;background:var(--bg,#faf7f2);border-bottom:1.5px solid var(--line,#ccc)}
.pt-bar h2{margin:0;font-size:22px;line-height:1.15;flex:1 1 auto;min-width:0}
@media(max-width:600px){.pt-page{padding:18px 14px!important;min-height:0!important}.pt-bar h2{font-size:18px;flex-basis:150px}.pt-bar h2 .pt-dim{display:none}.pt-bar>.pt-row{gap:6px;justify-content:flex-end;margin-left:auto!important}.pt-bar .btn{min-height:40px!important;padding:4px 10px!important;font-size:14px!important;white-space:nowrap;flex:0 0 auto}}
.pt-ov .btn{min-height:44px}
.pt-msg{font-size:14px;min-height:1.2em}.pt-msg.err{color:var(--red,var(--bad,#c62f2f))}
.pt-board{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;margin-top:10px}
@media(max-width:1100px){.pt-board{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:700px){.pt-board{grid-template-columns:minmax(0,1fr)}}
.pt-day{border:2px solid var(--line,#ccc);border-radius:14px;padding:8px;min-height:150px;background:var(--panel,var(--card,#fff));display:flex;flex-direction:column;gap:6px}
.pt-day.pt-over{border-color:var(--yel,var(--storm,#f2791c));border-style:dashed}
.pt-day.pt-past{opacity:.6}.pt-day.pt-brk{background:repeating-linear-gradient(135deg,var(--panel,var(--card,#fff)) 0 10px,color-mix(in srgb,var(--line,#ccc) 35%,var(--panel,var(--card,#fff))) 10px 20px)}
.pt-day h4{margin:0;font-size:16px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}.pt-day h4 small{font-weight:600;opacity:.8}
.pt-item{border:1.5px solid var(--line,#ccc);border-left:6px solid var(--c,var(--line,#ccc));border-radius:10px;padding:6px 8px;background:var(--panel2,var(--soft,#f4f4f4));font-size:14px;line-height:1.3;cursor:grab}
.pt-item b{display:block;font-size:14px;overflow-wrap:anywhere}.pt-item .pt-st{font-size:12px;font-weight:700;opacity:.85}
.pt-item .pt-ib{display:flex;flex-wrap:wrap;gap:3px;margin-top:4px}
.pt-item .pt-ib button,.pt-item .pt-more>summary{min-height:36px!important;min-width:36px;padding:2px 6px!important;font-size:14px!important;border-radius:8px;letter-spacing:0}
.pt-item.pt-draft{border-style:dashed}.pt-item b{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.pt-more{display:inline-block;position:relative}.pt-more>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.pt-more>summary::-webkit-details-marker{display:none}
.pt-more .pt-menu{display:flex;flex-wrap:wrap;gap:3px;margin-top:4px}
.pt-unsaved{margin:8px 0 0;padding:6px 10px;border:1.5px dashed var(--line,#ccc);border-radius:10px;font-size:14px}
@media(min-width:1101px){.pt-ov .pt-day{padding:6px}.pt-ov .pt-item{font-size:13px;padding:5px 6px}.pt-ov .pt-item b{font-size:13.5px}.pt-ov .pt-item .pt-st{font-size:11.5px}}
.pt-here{min-height:40px!important;font-size:14px!important;margin-top:auto}
.pt-pick{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}
.pt-pick select{font:inherit;font-size:16px;min-height:44px;max-width:100%;flex:1 1 260px;padding:6px 10px;border-radius:10px;border:1.5px solid var(--line,#ccc);background:var(--panel,var(--card,#fff));color:inherit}
.pt-g h3{margin:14px 0 4px;font-size:19px;scroll-margin-top:70px}
.pt-gnav{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.pt-gnav a{display:inline-flex;align-items:center;min-height:36px;padding:2px 12px;border-radius:999px;border:1.5px solid var(--line,#ccc);color:inherit;text-decoration:none;font-size:14px;font-weight:700}.pt-g ol,.pt-g ul{padding-left:24px;margin:4px 0}.pt-g li{margin:4px 0;line-height:1.45}
.pt-g .pt-big{font-size:19px;font-weight:700;padding:10px 12px;border-radius:12px;background:var(--panel2,var(--soft,#f4f4f4));margin-top:8px}
.pt-g .pt-like{border-left:5px solid var(--yel,var(--storm,#f2791c));padding:6px 12px;margin-top:8px}
.pt-g .pt-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:10px}
.pt-g .pt-box{border:1.5px solid var(--line,#ccc);border-radius:12px;padding:8px 12px}
.pt-pin{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;padding:8px 10px;border:2px solid var(--yel,var(--storm,#f2791c));border-radius:12px}
.pt-pin input{font:inherit;font-size:18px;width:8em;min-height:44px;padding:6px 10px;border-radius:10px;border:1.5px solid var(--line,#ccc);background:var(--panel,#fff);color:inherit}
.pt-wsov{background:#5b6270}
.pt-wsov .pt-bar{background:#2d3340;color:#fff;border:0;padding:8px 12px;border-radius:0 0 12px 12px}
.pt-wsov .pt-bar .btn{background:#fff;color:#1b1d24;border:1.5px solid #fff}.pt-wsov .pt-bar .btn.pri{background:#ffd166;border-color:#ffd166}
.pt-wsov .pt-msg{color:#fff}
.pt-blocked{background:#fff7d6;color:#3a2c00;border:2px solid #e0b400;border-radius:12px;padding:10px 12px;margin-top:10px}
.pt-blocked textarea{width:100%;min-height:160px;font:13px ui-monospace,monospace;margin-top:6px}
.pt-paper{display:flex;flex-direction:column;gap:18px;align-items:center;margin-top:14px}
.pt-page{background:#fff;color:#111;width:min(100%,8.5in);min-height:10in;padding:12mm;box-shadow:0 6px 24px rgba(0,0,0,.35);font:14px/1.35 Georgia,'Times New Roman',serif;letter-spacing:0;word-spacing:0;box-sizing:border-box}
.pt-measure{position:absolute;left:-10000px;top:0;visibility:hidden}.pt-measure .pt-page{width:8.5in;padding:0 12mm;min-height:0;box-shadow:none}
.pt-wshead{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:10px;font-family:system-ui,sans-serif}
.pt-th-storm{background:#ffe8d4;border:1.5px solid #f2b27a}.pt-th-stage{background:#ffe1ec;border:1.5px solid #f0a3bf}.pt-th-{background:#eef0f4;border:1.5px solid #c9ced8}
.pt-wshead{padding:5px 10px}.pt-wshead b{font-size:15px}.pt-wshead em{font-style:normal;font-size:13px;opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.pt-wshead span{margin-left:auto;font-size:12px;opacity:.75;white-space:nowrap}
.pt-nameline{display:flex;gap:24px;margin:10px 0 4px;font-family:system-ui,sans-serif;font-size:14px}.pt-nameline span{flex:1;border-bottom:1.5px solid #333;padding-bottom:2px}
.pt-page h2{font:700 19px/1.2 system-ui,sans-serif;margin:6px 0 0}.pt-page .pt-code{font:13px system-ui,sans-serif;color:#555}
.pt-pas{border:1.5px solid #bbb;border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12.5px;line-height:1.3}
.pt-q{margin:9px 0 0;break-inside:avoid;page-break-inside:avoid}.pt-q>b{font-family:system-ui,sans-serif}
.pt-qrow{display:flex;gap:12px;align-items:stretch}.pt-qrow>.pt-opts{flex:1 1 auto;min-width:0}
.pt-hint{font:12.5px system-ui,sans-serif;color:#444}.pt-ans{flex:0 0 2.3in;align-self:flex-end;font:13px system-ui,sans-serif}.pt-ans span{display:inline-block;width:1.4in;border-bottom:1.5px solid #333}
.pt-q ol.pt-opts{list-style:none;margin:3px 0 0;padding-left:22px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px 16px}.pt-q li{margin:1px 0}.pt-opts li b{font-family:system-ui,sans-serif;font-size:13px}
.pt-q .pt-lines{border-bottom:1.5px solid #888;height:24px;margin-left:22px}.pt-q .pt-work{flex:0 0 2.3in;border:1.5px dashed #999;border-radius:6px;min-height:52px;margin-top:3px;font:11px system-ui,sans-serif;color:#777;padding:2px 6px;box-sizing:border-box}
.pt-q .pt-work-w{flex:1 1 auto;min-height:64px;margin-left:22px}
.pt-q .pt-art{filter:invert(1) hue-rotate(180deg);margin:3px 0 0 22px;max-width:100%;overflow:hidden}.pt-q .pt-art svg{max-width:100%;max-height:150px;width:auto;height:auto}.pt-tight .pt-q .pt-art svg{max-height:84px}.pt-tight .pt-q{margin-top:5px}.pt-tight .pt-q .pt-work{min-height:40px}.pt-tight .pt-q .pt-work-w{min-height:48px}.pt-tight .pt-q .pt-lines{height:20px}
.pt-q table{border-collapse:collapse;margin-top:4px}.pt-q td{padding:3px 10px;border:1px solid #bbb}
.pt-key ol{padding-left:26px}.pt-key li{margin:6px 0}.pt-key small{display:block;color:#222!important;opacity:1!important;font:13.5px/1.4 system-ui,sans-serif;letter-spacing:0}
@media screen and (max-width:600px){.pt-qrow{flex-direction:column;gap:4px}.pt-q .pt-work,.pt-ans{flex-basis:auto}.pt-q ol.pt-opts{grid-template-columns:minmax(0,1fr)}}
.pt-page,.pt-page *{opacity:1}.pt-page .pt-code,.pt-page .pt-q div{color:#444!important}
@page{size:letter;margin:12mm}
@media print{
 html.pt-wsopen body>*:not(#ptWs){display:none!important}
 html.pt-gprint body>*:not(#ptGuide){display:none!important}
 html.pt-gprint,html.pt-gprint body{background:#fff!important;color:#111!important;overflow:visible!important}
 #ptGuide{position:static!important;overflow:visible!important;background:#fff!important;color:#111!important;inset:auto}
 #ptGuide .pt-noprint{display:none!important}#ptGuide details{display:block}#ptGuide details>*{display:block}
 #ptGuide .pt-g{font-size:12.5px;line-height:1.3}#ptGuide .pt-g h2{font-size:20px!important}#ptGuide .pt-g h3{font-size:14px;margin:8px 0 2px}#ptGuide .pt-g li{margin:1px 0;line-height:1.3}#ptGuide .pt-big{font-size:14px;padding:5px 8px;background:#f2f2f2}#ptGuide *{color:#111!important}
 html.pt-wsopen,html.pt-wsopen body{background:#fff!important;overflow:visible!important}
 html.pt-wsopen body,html.pt-gprint body{zoom:1!important}html.pt-gprint #ptGuide [data-card]::after,html.pt-gprint #ptGuide [data-guide]::after{content:none!important;display:none!important} /* the kid's text size never changes the paper */
 #ptWs{position:static!important;overflow:visible!important;background:#fff!important;inset:auto}
 #ptWs .pt-noprint{display:none!important}
 #ptWs .pt-ovin{padding:0;max-width:none}
 #ptWs .pt-paper{display:block;margin:0}
 #ptWs .pt-page{box-shadow:none;width:auto;min-height:0;padding:0;margin:0}
 #ptWs .pt-key{break-before:page;page-break-before:always}
 #ptWs .pt-page[data-wspage="q"]{break-after:page}
}`;document.head.appendChild(s)}

const STACK=[];
function inertSync(){const top=STACK[STACK.length-1]||null;try{[...document.body.children].forEach(ch=>{if(ch.tagName==='SCRIPT'||ch.tagName==='STYLE')return;
  const want=!!top&&ch!==top;if(want&&!ch.inert){ch.inert=true;ch.__ptInert=1}else if(!want&&ch.__ptInert){ch.inert=false;delete ch.__ptInert}})}catch(e){}}
function overlay(id,label,html,cls){css();const old=document.getElementById(id);let opener=LAST;if(old){opener=old.__opener||opener;old.remove();const i=STACK.indexOf(old);if(i>=0)STACK.splice(i,1)}
  const el=document.createElement('div');el.id=id;el.className='pt-ov '+(cls||'');el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',label);el.__opener=opener;
  el.style.zIndex=String(9000+STACK.length);el.innerHTML=`<div class="pt-ovin">${html}</div>`;document.body.appendChild(el);STACK.push(el);OPEN=el;document.documentElement.classList.add('pt-open');inertSync();
  el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}});
  setTimeout(()=>{const f=el.querySelector('[data-ptfirst]')||el.querySelector('button');try{f&&f.focus({preventScroll:true})}catch(e){}},0);return el}
function close(all){do{const el=STACK.pop();if(!el)break;el.remove();if(el.id==='ptWs')document.documentElement.classList.remove('pt-wsopen');if(el.id==='ptPlan')PL=null;
    OPEN=STACK[STACK.length-1]||null;inertSync();if(!all){const f=OPEN?OPEN.querySelector('button'):el.__opener;if(f&&document.contains(f))try{f.focus({preventScroll:true})}catch(e){}}}while(all&&STACK.length);
  inertSync();if(!STACK.length){OPEN=null;document.documentElement.classList.remove('pt-open','pt-wsopen','pt-gprint')}}
function bar(title,extra){return`<div class="pt-bar pt-noprint"><h2>${title}</h2><div class="pt-row" style="margin:0">${extra||''}<button class="btn" data-pt="close">Close ✕</button></div></div>`}

function locked(c){return!!(c.pinView&&c.pin&&c.pin.has&&c.pin.has()&&!UNLOCK[c.key])}
function pinFirst(c,then){if(!locked(c)){then();return}
  const el=overlay('ptPin','Parent PIN',bar('🔒 Parent PIN','')+`<div class="pt-card" style="max-width:520px"><p>Worksheets come with an answer key, so they open after the parent PIN.</p><div class="pt-pinbox"></div></div>`);
  gate(c,el,()=>{const i=STACK.indexOf(el);if(i>=0){STACK.splice(i,1);el.remove();OPEN=STACK[STACK.length-1]||null;inertSync()}then()},'Type the parent PIN to open it.')}
function gate(c,where,then,say){if(!c.pin||!c.pin.has||!c.pin.has()||UNLOCK[c.key]){then();return}
  const box=where&&where.querySelector('.pt-pinbox');if(!box){then();return}
  box.innerHTML=`<div class="pt-pin"><label>Parent PIN <input type="password" inputmode="numeric" maxlength="8" autocomplete="off" data-ptpin aria-label="Parent PIN"></label><button class="btn pri" data-ptpingo>OK</button><span class="pt-msg" role="status">${esc(say||'Type the parent PIN to assign work.')}</span></div>`;
  const inp=box.querySelector('[data-ptpin]'),go=()=>{if(c.pin.check(inp.value.trim())){UNLOCK[c.key]=true;box.innerHTML='';then()}else box.querySelector('.pt-msg').textContent='That PIN is not right.'};
  box.querySelector('[data-ptpingo]').onclick=go;inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});try{inp.focus()}catch(e){}}

function vidOf(c,id){return arr(c.videos).find(v=>v&&v.teks===id)||null}
function vidBtn(c,id){const v=vidOf(c,id);return v&&c.play?`<button class="btn pt-mini" data-pt="video" data-ptk="${esc(c.key)}" data-id="${esc(v.id)}" title="${esc(v.title)}">▶ Watch the video together</button>`:''}
function tonightList(c){return tonight(Object.assign({},c,{wallet:W(c)}),ST(c),3)}
function tonightHtml(k,opt){opt=opt||{};const c=C(k);if(!c)return'';css();let L=[];try{L=tonightList(c)}catch(e){L=[]}
  const his=c.he==='she'?'her':'his',him=c.he==='she'?'her':'him';
  if(L.length&&locked(c))return`<div class="pt-tonight" data-ptk="${esc(c.key)}"><p style="margin:0" data-tnlock="1">🔒 ${L.length} thing${L.length>1?'s':''} to teach tonight. They show after the parent PIN.</p><div class="pt-row"><button class="btn pri pt-mini" data-pt="tn-unlock" data-ptk="${esc(c.key)}">Show them (parent PIN)</button></div><div class="pt-pinbox"></div></div>`;
  const card=(g,i)=>{/* review fix m1: only the root's own guide is shown; never another skill's plan under its name */
    const G=guide(c,g.root),same=g.root===g.id;
    return`<div class="pt-card${i?'':' pt-top'}" data-tn="${esc(g.key)}"><h4>${i+1}. ${esc(g.name)}</h4><p>${esc(g.lines[0])}${g.lines.length>1?` <span class="pt-dim">· ${esc(g.lines.slice(1).join(' · '))}</span>`:''}</p>
     <p><span class="pt-root">${same?'Teach this skill itself':'Start underneath: '+esc(g.rootName)}</span>${!same?` <span class="pt-dim" data-tnguess="${g.guess?1:0}">${g.guess?'Not tested yet. ':''}If this goes easily, teach the skill itself (${esc(g.name)}).</span>`:''}</p>
     ${G?`<details${i||opt.closed?'':' open'}><summary>5-minute notebook plan and 3 questions${same?'':' ('+esc(g.rootName)+')'}</summary><ol>${G.draw.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${G.like?`<p><b>Say it like this:</b> ${esc(G.like)}</p>`:''}
      <p><b>Ask ${him}:</b></p><ol>${G.ask.slice(0,3).map(a=>`<li>${esc(a[0])}${a[1]?` <span class="pt-dim">(listen for: ${esc(a[1])})</span>`:''}</li>`).join('')}</ol></details>`
      :`<p class="pt-dim" data-tnnoguide="1">No notebook plan for ${esc(g.rootName)} yet. Use its lesson in the game${wsCount(c,g.root)>=WS_MIN?' and the worksheet':''}, then try the skill itself.</p>`}
     <div class="pt-row"><button class="btn pri pt-mini" data-pt="tn-assign" data-ptk="${esc(c.key)}" data-key="${esc(g.key)}">Assign the follow-up</button>${G?`<button class="btn pt-mini" data-pt="guide" data-ptk="${esc(c.key)}" data-id="${esc(G.id)}">Full guide</button>`:''}${vidBtn(c,g.root)||vidBtn(c,g.id)}${wsCount(c,g.root)>=WS_MIN?`<button class="btn pt-mini" data-pt="ws" data-ptk="${esc(c.key)}" data-id="${esc(g.root)}">Worksheet</button>`:''}<button class="btn pt-mini" data-pt="tn-done" data-ptk="${esc(c.key)}" data-key="${esc(g.key)}">Done ✓</button><button class="btn pt-mini" data-pt="tn-later" data-ptk="${esc(c.key)}" data-key="${esc(g.key)}">Not now</button></div>
     <div class="pt-pinbox"></div><p class="pt-msg" role="status" data-tnmsg="${esc(g.key)}"></p></div>`};
  return`<div class="pt-tonight" data-ptk="${esc(c.key)}">${L.length?`<p class="pt-dim" style="margin:0">From ${his} save: the biggest gaps first, each traced to the skill underneath it. A short lesson in the notebook beats more questions alone.</p>${L.map(card).join('')}`
    :`<p class="pt-dim" style="margin:0" data-tnempty="1">Nothing to teach tonight: no locked skill, low score or “Need help” in ${his} save right now.</p>`}</div>`}
function followPl(c,g,cat){cat=cat||cats(c);const steps=[];const push=x=>{if(x&&!steps.some(s=>s.k===x.k&&s.ref===x.ref))steps.push({k:x.k,ref:x.ref,name:x.name})};
  if(g.root!==g.id){push(bestFor(c,g.root,cat));push(bestFor(c,g.id,cat))}
  else{push(cat.find(x=>x.k==='l'&&x.ref===g.id));push(bestFor(c,g.id,cat));if(steps.length<2)push(cat.find(x=>x.k==='m'&&x.teks===g.id))}
  return{name:('Follow-up: '+g.name).slice(0,60),due:plus(key(),2),steps}}
async function tnAssign(c,gk,btn){const g=gaps(Object.assign({},c,{wallet:W(c)})).find(x=>x.key===gk);const m=document.querySelector(`[data-tnmsg="${CSS.escape(gk)}"]`);
  if(!g){if(m)m.textContent='That gap is gone already.';return}
  const why=c.canAssign?c.canAssign():'';if(why){if(m)m.textContent=why;return}
  const pl=followPl(c,g);if(!pl.steps.length){if(m)m.textContent='There is nothing to assign for this skill yet. Use the guide and the worksheet.';return}
  const card=btn&&btn.closest('.pt-card');
  gate(c,card,async()=>{if(btn){btn.disabled=true;btn.textContent='Assigning…'}let r={ok:false};try{r=await c.follow(pl)||{ok:false}}catch(e){r={ok:false}}
    if(r.ok){const s=ST(c);s.tn[gk]={st:'done',at:Date.now()};PUT(c,s)}
    const msg=r.ok?(r.msg||`Assigned: ${pl.steps.map(x=>x.name).join(' → ')}, due ${dlab(pl.due)}.`):(r.msg||'Could not assign it. Try again.');
    refresh(c);const m2=document.querySelector(`[data-tnmsg="${CSS.escape(gk)}"]`);if(m2)m2.textContent=msg;else{const t=document.querySelector(`.pt-tonight[data-ptk="${CSS.escape(c.key)}"]`);if(t){const p=document.createElement('p');p.className='pt-msg';p.setAttribute('role','status');p.dataset.tnok='1';p.textContent=msg;t.prepend(p)}}})}

function planOf(s,wk){return s.plans[wk]||{focus:[],days:{},at:0}}
function asgDue(c,d){const w=W(c),A=obj(w.school)?arr(w.school.asg):[];return A.filter(a=>a&&a.due===d)}
function weekHtml(k){const c=C(k);if(!c)return'';css();const today=key(),wk=weekStart(today),s=ST(c),P=planOf(s,wk);const his=c.he==='she'?'her':'his';
  const cells=days7(wk).map(d=>{const brk=breakOn(d,c.breaks),items=arr(P.days[d]),due=asgDue(c,d).filter(a=>!items.some(x=>x.asg===a.id||(x.st==='sent'&&x.name===a.name)));
    const names=items.map(x=>(KIC[x.k]||'')+' '+x.name).concat(due.map(a=>'📌 '+(a.name||'')));
    return`<div class="${brk?'pt-brk':''}${d===today?' pt-today':''}" data-wkday="${d}"><b>${esc(dlab(d).split(',')[0])}${d===today?' <small>today</small>':''}</b>${brk?`<i>${esc(brk.name)}</i>`:names.length?names.slice(0,2).map(n=>`<i title="${esc(n)}">${esc(n)}</i>`).join('')+(names.length>2?`<i>+${names.length-2} more</i>`:''):'<i class="pt-dim">—</i>'}</div>`}).join('');
  const nDraft=Object.values(P.days).reduce((a,L)=>a+arr(L).filter(x=>x.st==='draft').length,0);
  return`<div class="pt-week" data-ptk="${esc(c.key)}"><div class="pt-strip">${cells}</div>
   <p style="margin:6px 0 0">${P.focus.length?`Focus: ${P.focus.map(id=>`<span class="pt-focus">${esc(nameOf(c,id))}</span>`).join('')}`:`<span class="pt-dim">No focus skills picked for this week yet.</span>`}${nDraft?` <span class="pt-dim">· ${nDraft} not saved yet</span>`:''}</p>
   <div class="pt-row"><button class="btn pri" data-pt="plan" data-ptk="${esc(c.key)}">📅 Plan ${his} week</button></div></div>`}
let PL=null; // {key, wk, sel (catalog index), drag}
const TODO_MAX=80,TODO_WARN=60;
function openTodo(c){const w=W(c),A=obj(w.school)?arr(w.school.asg).filter(a=>obj(a)&&a.st!=='done'):[],by={};
  A.forEach(a=>{const k=(a.k||'m')+':'+a.ref;(by[k]=by[k]||[]).push(String(a.due||''))});return{n:A.length,by,keys:Object.keys(by)}}
function draftsAll(s,today){let n=0;Object.keys(s.plans).forEach(wk=>n+=toAsg(s.plans[wk],today).length);return n}
const cardTitle=x=>{const n=String(x.name||'');return x.k&&x.k!=='m'&&/^[^:]{3,40}:\s+\S/.test(n)?n.replace(/^[^:]{3,40}:\s+/,''):n};
function openPlanner(k,wk){const c=C(k);if(!c)return;PL={key:c.key,wk:wk||weekStart(key()),sel:-1};drawPlanner(true)}
function drawPlanner(first){const c=C(PL.key);if(!c)return;const s=ST(c),P=planOf(s,PL.wk),today=key(),cat=cats(c),his=c.he==='she'?'her':'his';
  const focusSel=arr(c.teks).filter(t=>obj(c.subs)&&c.subs[t.sub]);
  const pickOpts=Object.keys(c.subs||{}).map(sb=>{const L=cat.map((x,i)=>({x,i})).filter(o=>o.x.sub===sb);return L.length?`<optgroup label="${esc(c.subs[sb])}">${L.map(o=>`<option value="${o.i}"${o.i===PL.sel?' selected':''}>${KIC[o.x.k]||''} ${esc(o.x.name)}</option>`).join('')}</optgroup>`:''}).join('');
  const focusFirst=P.focus.length?`<optgroup label="This week's focus">${cat.map((x,i)=>({x,i})).filter(o=>P.focus.includes(o.x.teks)||P.focus.includes(o.x.ref)).map(o=>`<option value="${o.i}">${KIC[o.x.k]||''} ${esc(o.x.name)}</option>`).join('')}</optgroup>`:'';
  const nDraft=toAsg(P,today).length,nPast=Object.keys(P.days).filter(d=>d<today).reduce((a,d)=>a+arr(P.days[d]).filter(x=>x.st==='draft').length,0);
  const OT=openTodo(c),why=c.canAssign?c.canAssign():'';
  const st=x=>{if(x.st==='draft')return'';if(x.st==='sent'){let t='Sent';try{const w=W(c),sc=obj(w.school)?w.school:{};if(arr(sc.rx).includes(x.msg)){const e=arr(sc.rxErr).find(e=>e&&e.id===x.msg);t=e?(/^added \d+ of/.test(e.why||'')?'Partly added':'Not added'):'Added'}}catch(e){}return t}
    const w=W(c),A=obj(w.school)?arr(w.school.asg).find(z=>z&&z.id===x.asg):null;return A?(A.st==='done'?'Done ✓':today>A.due?'A little late':'Saved'):'Saved (no longer in To do)'};
  const day=d=>{const brk=breakOn(d,c.breaks),past=d<today,L=arr(P.days[d]);
    return`<section class="pt-day${brk?' pt-brk':''}${past?' pt-past':''}" data-ptday="${d}" aria-label="${esc(dlab(d))}"><h4>${esc(dlab(d))}<small>${d===today?'Today':brk?esc(brk.name):past?'Past':''}</small></h4>
     ${L.map((x,i)=>{const sx=st(x),gid=guide(c,x.teks||x.ref)?(x.teks||x.ref):'';
       return`<div class="pt-item${x.st==='draft'?' pt-draft':''}" draggable="${x.st==='draft'?'true':'false'}" data-ptitem="${esc(x.id)}" style="--c:var(--${esc(x.sub)},var(--line))" title="${esc(x.name)}"><span class="pt-st">${KIC[x.k]||''} ${esc(KNAME[x.k]||'')}${sx?' · '+esc(sx):''}</span><b>${esc(cardTitle(x))}</b>
       <span class="pt-ib">${x.st==='draft'?`<button class="btn" data-pt="pl-del" data-id="${esc(x.id)}" aria-label="Take out" title="Take out">✕</button>`:''}${gid?`<button class="btn" data-pt="guide" data-ptk="${esc(c.key)}" data-id="${esc(gid)}" aria-label="How to teach this" title="How to teach this">📖</button>`:''}${x.st==='draft'?`<details class="pt-more"><summary class="btn" aria-label="Move">⋯</summary><span class="pt-menu"><button class="btn" data-pt="pl-mv" data-id="${esc(x.id)}" data-d="-1" aria-label="Move up"${i?'':' disabled'}>▲</button><button class="btn" data-pt="pl-mv" data-id="${esc(x.id)}" data-d="1" aria-label="Move down"${i<L.length-1?'':' disabled'}>▼</button><button class="btn" data-pt="pl-day" data-id="${esc(x.id)}" data-d="-1" aria-label="Day before">◀</button><button class="btn" data-pt="pl-day" data-id="${esc(x.id)}" data-d="1" aria-label="Next day">▶</button></span></details>`:''}</span></div>`}).join('')}
     ${!past&&!brk?`<button class="btn pt-here" data-pt="pl-here" data-d="${d}"${PL.sel<0?' disabled':''}>+ Place here</button>`:''}</section>`};
  const html=bar(`📅 Week planner <span class="pt-dim" style="font-size:15px">· ${esc(c.title||'')}</span>`,'')+
   (why?`<div class="pt-blocked" data-plsync="1"><b>Before you plan:</b> ${esc(why)} You can still build the week here; it stays on this device until it can be sent.</div>`:'')+
   `<div class="pt-row"><button class="btn pt-mini" data-pt="pl-wk" data-d="-7" aria-label="Week before">◀</button><b style="font-size:18px">Week of ${esc(dlab(PL.wk))}</b><button class="btn pt-mini" data-pt="pl-wk" data-d="7" aria-label="Next week">▶</button></div>
   <p style="margin:6px 0 0"><span class="pt-dim">Tap something in the list, then “+ Place here” on a day. Drag a card, or use ⋯ to move it. Saving turns each card into a To do item due that day.</span></p>
   ${OT.n>=TODO_WARN?`<p class="pt-blocked" data-plcap="1" style="margin-top:8px">${his.replace(/^./,ch=>ch.toUpperCase())} To do already has ${OT.n} open item${OT.n>1?'s':''}. It holds ${TODO_MAX}, so the planner stops there: let ${c.he==='she'?'her':'him'} finish some first.</p>`:''}
   <div class="pt-pick"><b>Focus skills</b>${P.focus.map(id=>`<span class="pt-focus">${esc(nameOf(c,id))} <button class="btn pt-mini" data-pt="pl-unfocus" data-id="${esc(id)}" aria-label="Remove focus" style="min-height:36px!important;padding:0 10px!important">✕</button></span>`).join('')||'<span class="pt-dim">none yet</span>'}
    ${P.focus.length<3?`<select data-ptfocus aria-label="Add a focus skill"><option value="">Add a focus skill…</option>${Object.keys(c.subs||{}).map(sb=>`<optgroup label="${esc(c.subs[sb])}">${focusSel.filter(t=>t.sub===sb&&!P.focus.includes(t.id)).map(t=>`<option value="${esc(t.id)}">${esc(t.name)} (${esc(timingAt(t,PL.wk)==='now'?'in class now':timingAt(t,PL.wk)==='ahead'?'ahead':'review')})</option>`).join('')}</optgroup>`).join('')}</select>`:''}</div>
   <div class="pt-pick"><select data-ptpick aria-label="Pick something to place" data-ptfirst><option value="-1">Pick a lesson, mission, check or practice…</option>${focusFirst}${pickOpts}</select></div>
   <div class="pt-row"><button class="btn" data-pt="pl-fill" title="Adds to the empty spots; your own cards stay">✨ Fill my week</button><button class="btn" data-pt="pl-clear">Clear unsaved</button><button class="btn pri" data-pt="pl-save"${nDraft?'':' disabled'}>Save week${nDraft?' ('+nDraft+' new)':''}</button><span class="pt-msg" role="status" data-plmsg></span></div><div class="pt-pinbox"></div>
   ${nDraft?`<p class="pt-unsaved" data-plunsaved="1">✏️ ${nDraft} card${nDraft>1?'s are':' is'} not saved yet (dashed outline). Save week turns ${nDraft>1?'them':'it'} into To do items.</p>`:''}
   ${nPast?`<p class="pt-dim">${nPast} unsaved card${nPast>1?'s are':' is'} on a day that has passed and will not be saved.</p>`:''}
   <div class="pt-board">${days7(PL.wk).map(day).join('')}</div>
   <p class="pt-dim">Late is only a gentle label in ${his} To do: nothing is ever taken away or locked. Each saved card pays the usual small on-time bonus. The same thing is never put in To do twice for the same day.</p>`;
  let el=document.getElementById('ptPlan');if(first||!el){el=overlay('ptPlan','Week planner',html)}else{const y=el.scrollTop;el.querySelector('.pt-ovin').innerHTML=html;el.scrollTop=y}
  wirePlanner(el)}
function wirePlanner(el){const c=C(PL.key);
  const pk=el.querySelector('[data-ptpick]');if(pk)pk.onchange=()=>{PL.sel=+pk.value;el.querySelectorAll('[data-pt="pl-here"]').forEach(b=>b.disabled=PL.sel<0)};
  const fs=el.querySelector('[data-ptfocus]');if(fs)fs.onchange=()=>{if(!fs.value)return;mutate(P=>{if(!P.focus.includes(fs.value)&&P.focus.length<3)P.focus.push(fs.value)})};
  el.querySelectorAll('[data-ptitem][draggable="true"]').forEach(it=>{it.addEventListener('dragstart',e=>{PL.drag=it.dataset.ptitem;try{e.dataTransfer.setData('text/plain',PL.drag);e.dataTransfer.effectAllowed='move'}catch(x){}})});
  el.querySelectorAll('[data-ptday]').forEach(dz=>{const d=dz.dataset.ptday,okDrop=()=>d>=key()&&!breakOn(d,c.breaks);
    dz.addEventListener('dragover',e=>{if(PL.drag&&okDrop()){e.preventDefault();dz.classList.add('pt-over')}});dz.addEventListener('dragleave',()=>dz.classList.remove('pt-over'));
    dz.addEventListener('drop',e=>{e.preventDefault();dz.classList.remove('pt-over');const id=PL.drag;PL.drag=null;if(!id||!okDrop())return;
      const over=e.target.closest&&e.target.closest('[data-ptitem]');moveTo(id,d,over?over.dataset.ptitem:null)})})}
function plSay(txt,err){const m=document.querySelector('[data-plmsg]');if(m){m.className='pt-msg'+(err?' err':'');m.textContent=txt}}
function mutate(f){const c=C(PL.key),s=ST(c),P=s.plans[PL.wk]||(s.plans[PL.wk]={focus:[],days:{},at:0});if(f(P,s,c)===false)return;P.at=Date.now();
  Object.keys(P.days).forEach(d=>{if(!arr(P.days[d]).length)delete P.days[d]});PUT(c,s);refresh(c);drawPlanner(false)}
function findItem(P,id){for(const d in P.days){const i=arr(P.days[d]).findIndex(x=>x.id===id);if(i>=0)return{d,i}}return null}
function moveTo(id,d,beforeId){let dup=false;mutate(P=>{const f=findItem(P,id);if(!f)return false;const it=P.days[f.d][f.i];if(it.st!=='draft')return false;
  if(f.d!==d&&arr(P.days[d]).some(x=>x.k===it.k&&x.ref===it.ref)){dup=true;return false}
  P.days[f.d].splice(f.i,1);const L=P.days[d]||(P.days[d]=[]);
  const j=beforeId?L.findIndex(x=>x.id===beforeId):-1;if(j>=0)L.splice(j,0,it);else L.push(it)});if(dup)plSay(`That day already has it. Each thing goes on a day once.`,true)}
function place(d){const c=C(PL.key),cat=cats(c),x=cat[PL.sel];if(!x)return;if(d<key()||breakOn(d,c.breaks))return;
  const s=ST(c),P=planOf(s,PL.wk),L=arr(P.days[d]),k=x.k+':'+x.ref,OT=openTodo(c),his=c.he==='she'?'her':'his';
  if(L.some(y=>y.k===x.k&&y.ref===x.ref)){plSay(`${dlab(d)} already has “${cardTitle(x)}”.`,true);return}
  if(L.length>=10){plSay(`${dlab(d)} is full (10 cards). Pick another day.`,true);return}
  if(OT.n+draftsAll(s,key())>=TODO_MAX){plSay(`${his.replace(/^./,ch=>ch.toUpperCase())} To do would pass ${TODO_MAX} items. Let ${c.he==='she'?'her':'him'} finish some first.`,true);return}
  const other=days7(PL.wk).filter(z=>z!==d&&arr(P.days[z]).some(y=>y.k===x.k&&y.ref===x.ref)),inTodo=OT.by[k]||[];
  mutate(P2=>{const L2=P2.days[d]||(P2.days[d]=[]);L2.push({id:uid(),k:x.k,ref:x.ref,name:x.name,sub:x.sub,teks:x.teks,st:'draft'})});
  if(inTodo.includes(d))plSay(`Placed, but ${his} To do already has it for that day, so Save week will not add it twice.`);
  else if(other.length||inTodo.length)plSay(`Placed. Note: it is also ${other.length?'on '+other.map(z=>dlab(z).split(',')[0]).join(', '):''}${other.length&&inTodo.length?' and ':''}${inTodo.length?'open in '+his+' To do':''}.`)}
function fill(){const c=C(PL.key),s=ST(c),P=planOf(s,PL.wk),w=W(c);let weak=[];try{weak=gaps(Object.assign({},c,{wallet:w})).map(g=>g.id)}catch(e){}
  const keep={};Object.keys(P.days).forEach(d=>{const L=arr(P.days[d]);if(L.length)keep[d]=L});
  const passed=Object.keys(obj(w.lessons)?w.lessons:{}).filter(id=>w.lessons[id]&&w.lessons[id].passed);
  const OT=openTodo(c),room=Math.max(0,TODO_MAX-OT.n-draftsAll(s,key()));
  const r=fillWeek({start:PL.wk,today:key(),teks:c.teks,catalog:cats(c),breaks:c.breaks,focus:P.focus,weak,passed,keep,open:OT.keys,room});
  const nNew=Object.values(r.days).reduce((a,L)=>a+L.length,0);
  if(nNew)mutate(P2=>{P2.focus=r.focus;const days={};Object.keys(keep).forEach(d=>days[d]=keep[d].slice());Object.keys(r.days).forEach(d=>{days[d]=(days[d]||[]).concat(r.days[d])});P2.days=days});
  else if(r.focus.length&&!P.focus.length)mutate(P2=>{P2.focus=r.focus});
  const his=c.he==='she'?'her':'his';
  plSay(r.any?`Filled: ${nNew} cards, aimed at ${r.focus.map(id=>nameOf(c,id)).join(', ')}.${r.notes.length?' No work on '+r.notes.join(', ')+'.':''}${OT.n?' Things already open in '+his+' To do were left out.':''} Move anything, then Save week.`
    :!room?`${his.replace(/^./,ch=>ch.toUpperCase())} To do is full (${OT.n} open). Nothing was added.`
    :r.notes.length?`${r.notes.join(', ')}: no assigned work this week. Today's plan in the game still offers a head start.`:'Nothing left to place this week.')}
async function save(btn){const c=C(PL.key),s=ST(c),P=planOf(s,PL.wk),today=key();let list=toAsg(P,today);
  if(!list.length){plSay('Nothing new to save.');return}const why=c.canAssign?c.canAssign():'';if(why){plSay(why,true);return}
  const OT=openTodo(c),room=Math.max(0,TODO_MAX-OT.n),cut=Math.max(0,list.length-room);if(cut)list=list.slice(0,room);
  if(!list.length){plSay(`${c.he==='she'?'Her':'His'} To do is full (${OT.n} open). Nothing was saved.`,true);return}
  gate(c,document.getElementById('ptPlan'),async()=>{if(btn){btn.disabled=true;btn.textContent='Saving…'}let r={ok:false};try{r=await c.assign(list,P.focus,PL.wk)||{ok:false}}catch(e){r={ok:false}}
    const ids=obj(r.ids)?r.ids:{};const s2=ST(c),P2=s2.plans[PL.wk]||(s2.plans[PL.wk]={focus:P.focus,days:{},at:0});let n=0;
    Object.keys(P2.days).forEach(d=>arr(P2.days[d]).forEach(x=>{const v=ids[x.id];if(v){n++;if(v.asg){x.st='saved';x.asg=v.asg}else if(v.msg){x.st='sent';x.msg=v.msg}}}));P2.at=Date.now();PUT(c,s2);refresh(c);drawPlanner(false);
    plSay(n?(r.msg||`Saved ${n} to ${c.he==='she'?'her':'his'} To do.`)+(cut?` ${cut} more did not fit (To do holds ${TODO_MAX}).`:''):(r.msg||'Could not save. Try again.'),!n)})}

function guidesHtml(k){const c=C(k);if(!c)return'';css();const L=obj(c.lessons)?c.lessons:{};
  return`<div class="pt-guides" data-ptk="${esc(c.key)}">${Object.keys(c.subs||{}).map(sb=>{const ids=arr(c.teks).filter(t=>t.sub===sb&&L[t.id]).map(t=>t.id);if(!ids.length)return'';
    return`<h4 style="margin:10px 0 4px">${esc(c.subs[sb])}</h4>${ids.map(id=>`<div class="pt-row" style="margin:2px 0;justify-content:space-between;border-top:1px solid var(--line,#ccc);padding-top:4px"><span>${esc(strip(L[id].title))}</span><span class="pt-row" style="margin:0"><button class="btn pt-mini" data-pt="guide" data-ptk="${esc(c.key)}" data-id="${esc(id)}">How to teach this</button>${wsCount(c,id)>=WS_MIN?`<button class="btn pt-mini" data-pt="ws" data-ptk="${esc(c.key)}" data-id="${esc(id)}">Worksheet</button>`:''}</span></div>`).join('')}`}).join('')}</div>`}
function openGuide(k,id){const c=C(k);if(!c)return;const g=guide(c,id);if(!g)return;const him=c.he==='she'?'her':'him';
  const html=bar(`📖 How to teach this`,`<button class="btn" data-pt="g-print">🖨 Print guide</button>`+(wsCount(c,id)>=WS_MIN?`<button class="btn" data-pt="ws" data-ptk="${esc(c.key)}" data-id="${esc(id)}">Worksheet</button>`:''))+
   `<div class="pt-noprint"><p class="pt-msg" role="status" data-gmsg></p></div><div class="pt-g" data-guide="${esc(id)}"><h2 style="margin:12px 0 0;font-size:26px">${esc(g.name)}</h2><p class="pt-dim" style="margin:2px 0 0">${esc(g.code)} · ${esc(c.title||'')}</p>
    <nav class="pt-gnav pt-noprint" aria-label="Parts of this guide"><a href="#ptg-draw">Notebook plan</a><a href="#ptg-miss">Mistakes</a><a href="#ptg-ask">Questions</a><a href="#ptg-next">Where it leads</a></nav>
    <h3>The big idea</h3><div class="pt-big">${esc(g.big)}</div>${g.leads.length?`<p class="pt-dim" style="margin:4px 0 0">Leads to: ${g.leads.map(x=>esc(x.name)).join(', ')}</p>`:''}
    <h3 id="ptg-draw">5 minutes in the notebook</h3><ol data-gpart="draw">${g.draw.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${g.like?`<div class="pt-like" data-gpart="like"><b>Say it like this:</b> ${esc(g.like)}</div>`:''}
    <div class="pt-two"><div class="pt-box"><h3 style="margin-top:4px" id="ptg-miss">Two common mistakes</h3><ul data-gpart="miss">${g.miss.map(m=>`<li><b>${esc(m[0])}</b><br>How to spot it: ${esc(m[1])}</li>`).join('')}</ul></div>
     <div class="pt-box"><h3 style="margin-top:4px" id="ptg-ask">Three questions to ask ${him}</h3><ol data-gpart="ask">${g.ask.map(a=>`<li><b>${esc(a[0])}</b>${a[1]?`<br>Listen for: ${esc(a[1])}`:''}</li>`).join('')}</ol></div></div>
    <h3 id="ptg-next">Where it leads</h3><p data-gpart="next">${esc(g.next)}${g.leads.length?` <b>Next skills:</b> ${g.leads.map(x=>esc(x.name)).join(', ')}.`:''}</p>
    ${g.example?`<details><summary style="cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700">Work one together (from the lesson)</summary><p><b>${esc(g.example.q)}</b></p><ol>${g.example.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p><b>${esc(g.example.answer)}</b></p></details>`:''}
    ${g.words.length?`<p class="pt-dim">Words to use: ${g.words.map(w=>`<b>${esc(w[0])}</b> (${esc(w[1])})`).join(', ')}</p>`:''}</div>`;
  overlay('ptGuide','How to teach this',html)}

let WS=null;
function openWorksheet(k,id,fresh){const c=C(k);if(!c)return;const s=ST(c);let n=s.ws[id]||0;if(fresh){n++;s.ws[id]=n;PUT(c,s)}
  WS={key:c.key,id,ws:worksheet(c,id,n)};drawWs()}
const ICON={storm:'<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#f2791c"/></svg>',stage:'<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.2l7.1-.6z" fill="#e2427b"/></svg>'};
function wsHtml(ws){const L=i=>String.fromCharCode(65+i);
  const work=it=>it.math?`<div class="pt-work" aria-hidden="true">Show your work</div>`:'';
  const q=(it,i)=>{let b='';
    if(it.t==='mc')b=`<div class="pt-qrow"><ol class="pt-opts">${it.c.map((x,j)=>`<li><b>${L(j)}.</b> ${esc(x)}</li>`).join('')}</ol>${work(it)}</div>`;
    else if(it.t==='multi')b=`<div class="pt-hint">Pick ${it.pick==='all'||!it.pick?'all that apply':esc(it.pick)}.</div><ol class="pt-opts">${it.c.map((x,j)=>`<li>☐ <b>${L(j)}.</b> ${esc(x)}</li>`).join('')}</ol>`;
    else if(it.t==='order')b=`<div class="pt-hint">Number them 1 to ${it.items.length}.</div><table>${it.items.map(x=>`<tr><td style="width:34px"></td><td>${esc(x)}</td></tr>`).join('')}</table>`;
    else if(it.t==='match')b=`<table>${it.pairs.map((p,j)=>`<tr><td>${j+1}. ${esc(p[0])}</td><td style="width:40px"></td><td>${L(j)}. ${esc(it.right[j])}</td></tr>`).join('')}</table>`;
    else if(it.t==='sort')b=`<div class="pt-hint">Write the group number next to each: ${it.bins.map((x,j)=>(j+1)+' = '+esc(x)).join(', ')}.</div><table>${it.items.map(x=>`<tr><td style="width:34px"></td><td>${esc(x[0])}</td></tr>`).join('')}</table>`;
    else if(it.t==='work')b=`<div class="pt-qrow"><div class="pt-work pt-work-w">Show your work</div><div class="pt-ans">Answer: <span></span></div></div>`;
    else b=`<div class="pt-lines"></div><div class="pt-lines"></div>${it.t==='open'?'<div class="pt-lines"></div>':''}`;
    return`<div class="pt-q" data-wsq="${i}" data-kind="${it.t}"><b>${i+1}.</b> ${esc(it.q)}${it.art?`<div class="pt-art">${it.art}</div>`:''}${b}</div>`};
  const head=k=>`<header class="pt-wshead pt-th-${esc(ws.theme)}">${ICON[ws.theme]||''}<b>${esc(ws.title)}</b><em>${esc(ws.name)}</em><span>Worksheet ${ws.n+1}${k?' · answer key':''}</span></header>`;
  return`<section class="pt-page${ws.tight?' pt-tight':''}" data-wspage="q">${head(0)}<div class="pt-nameline"><span>Name:</span><span>Date:</span></div><h2>${esc(ws.name)}</h2><div class="pt-code">${esc(ws.code)} · ${ws.items.length} questions${ws.items.some(it=>it.math)?' · use the boxes to show your work':''}</div>
    ${ws.passage?`<div class="pt-pas"><b>Read: ${esc(ws.passage.title)}</b><br>${esc(ws.passage.text)}</div>`:''}<div class="pt-qs">${ws.items.map(q).join('')}</div></section>
   <section class="pt-page pt-key" data-wspage="key">${head(1)}<div class="pt-nameline"><span>Worksheet for:</span><span>Date checked:</span></div><h2>Answer key: ${esc(ws.name)}</h2><div class="pt-code">For the grown-up · worksheet ${ws.n+1}</div><ol>${ws.items.map(it=>`<li data-wskey><b>${esc(it.key)}</b>${it.why?`<small>${esc(it.why.slice(0,180))}</small>`:''}</li>`).join('')}</ol></section>`}
const PRINT_H=930; // px: 11in − 24mm is about 965px, less a little room
function fitWs(ws){try{const m=document.createElement('div');m.className='pt-measure';m.setAttribute('aria-hidden','true');document.body.appendChild(m);
  const z=parseFloat(getComputedStyle(document.body).zoom)||1;if(z!==1)m.style.zoom=String(1/z);
  for(let guard=0;guard<12;guard++){m.innerHTML=wsHtml(ws);const pg=m.querySelector('[data-wspage="q"]');if(!pg||pg.getBoundingClientRect().height<=PRINT_H)break;
    if(ws.items.length<=6&&!ws.tight){ws.tight=1;continue}if(ws.items.length<=4)break;
    const hs=[...pg.querySelectorAll('.pt-q')].map(e=>e.getBoundingClientRect().height);const t=hs.indexOf(Math.max(...hs));ws.items=ws.items.filter((x,i)=>i!==t)}
  m.remove()}catch(e){}return ws}
function drawWs(){const ws=fitWs(WS.ws);const html=bar(`🖨 Worksheet: ${esc(ws.name)}`,`<button class="btn pri" data-pt="ws-print">Print</button><button class="btn" data-pt="ws-new">New worksheet</button><button class="btn" data-pt="ws-copy">Copy worksheet text</button>`)+
   `<div class="pt-noprint"><p class="pt-msg" role="status" data-wsmsg style="color:#fff"></p><div data-wsblock></div></div><div class="pt-paper" id="ptWsPaper">${wsHtml(ws)}</div>`;
  overlay('ptWs','Worksheet',html,'pt-wsov');document.documentElement.classList.add('pt-wsopen')}
function printBlocked(){if(window.__ptNoPrint!=null)return!!window.__ptNoPrint;try{return window.self!==window.top}catch(e){return true}}
function blockedBox(){const b=document.querySelector('[data-wsblock]');if(!b)return;b.innerHTML=`<div class="pt-blocked" data-wsblocked="1"><b>Printing works on the family website.</b> This window can't print. Use <b>Copy worksheet text</b> and paste it into a document, or open the HQ on the family website and print from there.</div>`}
function doPrint(){let ok=false;try{if(printBlocked())throw new Error('blocked');window.print();ok=true}catch(e){ok=false}if(!ok)blockedBox();return ok}
async function doCopy(){const t=wsText(WS.ws),m=document.querySelector('[data-wsmsg]');let ok=false;
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);ok=true}}catch(e){ok=false}
  if(ok){if(m)m.textContent='Copied. Paste it into any document.';return}
  const b=document.querySelector('[data-wsblock]');if(b){b.innerHTML=`<div class="pt-blocked" data-wscopy="1"><b>Copy the text below</b> (it is selected: press Ctrl+C, or long-press and Copy).<textarea readonly aria-label="Worksheet text">${esc(t)}</textarea></div>`;const ta=b.querySelector('textarea');try{ta.focus();ta.select()}catch(e){}}}

function nowHtml(w,o){o=o||{};const I=nowInfo(w,o),subs=o.subs||{},his=o.he==='she'?'her':'his';
  const n=I.now,mins=Object.keys(I.mins),tot=mins.reduce((a,s)=>a+I.mins[s],0);
  return`<div class="pt-now" data-ptnow="1"><p style="margin:0">${n?`<b>Last seen:</b> ${esc(n.title||VIEWN[n.view]||n.view||'the HQ')}${n.view&&n.title?` <span class="pt-dim">(${esc(VIEWN[n.view]||n.view)})</span>`:''} · <b>${esc(ago(n.at))}</b> <span class="pt-dim">(${esc(whenT(n.at))})</span>`:`<span class="pt-dim">No “last screen” in this save yet: it is recorded from this build on.</span>`}</p>
   <p style="margin:4px 0 0"><b>Today:</b> ${tot?mins.map(s=>`${esc(subs[s]||(s==='hq'?'HQ pages':s))} ${I.mins[s]} min`).join(' · ')+` <span class="pt-dim">(${tot} min in all, about)</span>`:'<span class="pt-dim">no time on task today yet</span>'}</p>
   ${I.res.length?`<p style="margin:4px 0 0"><b>Last ${I.res.length} result${I.res.length>1?'s':''}:</b></p><ul style="margin:2px 0 0;padding-left:20px">${I.res.map(r=>`<li>${esc(String(r.name||'').slice(0,60))} · ${esc(scoreTxt(r))} <span class="pt-dim">${esc(ago(Math.max(0,+r.d||0)))}</span></li>`).join('')}</ul>`:`<p class="pt-dim" style="margin:4px 0 0">No results saved yet.</p>`}
   <p class="pt-dim" style="margin:4px 0 0">${esc(o.synced||'')}</p></div>`}

let SEEN={k:'',t:0};
function track(x){const c=C('hq');if(!c||!x||!x.view)return false;const t=Date.now(),k=x.view+'|'+(x.id||'');if(k===SEEN.k&&t-SEEN.t<60000)return false;SEEN={k,t};
  try{const w=c.wallet();if(!obj(w))return false;w.now={at:t,view:String(x.view).slice(0,20),id:String(x.id||'').slice(0,60),title:strip(x.title).slice(0,80)};if(typeof c.saveNow==="function")c.saveNow(w)}catch(e){return false}return true}

document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.pt-gnav a');if(g){e.preventDefault();const t=document.getElementById(g.getAttribute('href').slice(1));if(t)try{t.scrollIntoView({block:'start'})}catch(x){}return}
  const b=e.target.closest&&e.target.closest('[data-pt]');if(!b)return;const a=b.dataset.pt,k=b.dataset.ptk||(/^pl-/.test(a)&&PL?PL.key:/^ws-/.test(a)&&WS?WS.key:'hq');
  if(a==='close'){close(false);return}
  if(a==='guide'){LAST=b;openGuide(k,b.dataset.id);return}
  if(a==='video'){const c=C(k);if(c&&c.play)try{c.play(b.dataset.id)}catch(x){}return}
  if(a==='ws'){LAST=b;const c=C(k);if(c)pinFirst(c,()=>openWorksheet(k,b.dataset.id,false));return}
  if(a==='tn-unlock'){const c=C(k);if(c)gate(c,b.closest('.pt-tonight'),()=>refresh(c),'Type the parent PIN to see them.');return}
  if(a==='plan'){LAST=b;openPlanner(k);return}
  if(a==='ws-print'){doPrint();return}
  if(a==='g-print'){const el=document.getElementById('ptGuide');if(el)el.querySelectorAll('details').forEach(d=>d.open=true);let ok=false;
    try{if(printBlocked())throw 0;document.documentElement.classList.add('pt-gprint');window.print();ok=true}catch(e){ok=false}
    setTimeout(()=>document.documentElement.classList.remove('pt-gprint'),500);
    if(!ok){const m=document.querySelector('[data-gmsg]');if(m)m.textContent='Printing works on the family website. This window cannot print.'}return}if(a==='ws-new'){openWorksheet(WS.key,WS.id,true);return}if(a==='ws-copy'){doCopy();return}
  if(a==='tn-assign'){const c=C(k);if(c)tnAssign(c,b.dataset.key,b);return}
  if(a==='tn-done'||a==='tn-later'){const c=C(k);if(!c)return;const s=ST(c);s.tn[b.dataset.key]={st:a==='tn-done'?'done':'later',at:Date.now()};PUT(c,s);refresh(c);return}
  if(!PL)return;
  if(a==='pl-here'){place(b.dataset.d);return}
  if(a==='pl-wk'){PL.wk=plus(PL.wk,+b.dataset.d);drawPlanner(false);return}
  if(a==='pl-fill'){fill();return}if(a==='pl-save'){save(b);return}
  if(a==='pl-clear'){mutate(P=>{Object.keys(P.days).forEach(d=>{P.days[d]=arr(P.days[d]).filter(x=>x.st!=='draft')})});return}
  if(a==='pl-unfocus'){mutate(P=>{P.focus=P.focus.filter(x=>x!==b.dataset.id)});return}
  if(a==='pl-del'){mutate(P=>{const f=findItem(P,b.dataset.id);if(f&&P.days[f.d][f.i].st==='draft')P.days[f.d].splice(f.i,1)});return}
  if(a==='pl-mv'){mutate(P=>{const f=findItem(P,b.dataset.id);if(!f)return;const L=P.days[f.d],j=f.i+(+b.dataset.d);if(j<0||j>=L.length)return;[L[f.i],L[j]]=[L[j],L[f.i]]});return}
  if(a==='pl-day'){const c=C(PL.key),s=ST(c),P=planOf(s,PL.wk),f=findItem(P,b.dataset.id);if(!f)return;let d=plus(f.d,+b.dataset.d),g=0;
    while(g++<7&&(breakOn(d,c.breaks)))d=plus(d,+b.dataset.d);const wk=days7(PL.wk);if(!wk.includes(d)||d<key()||breakOn(d,c.breaks))return;moveTo(b.dataset.id,d,null);return}});

window.HQ_PT={register(k,ctx){CTX[k]=ctx;return this},init(ctx){CTX.hq=ctx;return this},ctx:C,track,tonightHtml,weekHtml,guidesHtml,nowHtml,openPlanner,openGuide,openWorksheet,close,
  get open(){return OPEN?OPEN.id:''},print:doPrint,
  pure:{key,plus,weekStart,days7,breakOn,timingAt,normPt,catalog,bestFor,gaps,rootOf,tonight,guide,guideOk,worksheet,wsText,wsCount,wsHtml,fillWeek,toAsg,messages,nowInfo,rng,strip,WS_MIN,WS_MAX}};
})();
