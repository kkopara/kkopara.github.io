{
'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('en-US');
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dayOf(ms){const d=new Date(ms);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function seeded(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h^=h<<13;h>>>=0;h^=h>>>17;h^=h<<5;h>>>=0;return h/4294967296}}

const M=window.HQ_MISSIONS,BY={};M.forEach(m=>BY[m.id]=m);
const SUB={math:{name:'Math',col:'var(--math)',ic:'x='},read:{name:'English',col:'var(--read)',ic:'Aa'},ss:{name:'Social Studies',col:'var(--ss)',ic:'🌎'},sci:{name:'Science',col:'var(--sci)',ic:'⚡'}};
const PAY={math:15,sci:20,ss:20,read:25,clear:40,lesson:10};
const WINGS=['math','read','ss','sci'];
const STRIKES=3;

function edSave(){try{return JSON.parse(localStorage.getItem('energy-detective-v1'))||null}catch(e){return null}}
function stars(n){return'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>'}
function tag(id){const t=HQ.timing(id);return`<span class="tag ${t}">${HQ.LABEL[t]}${t==='review'?'':' ×'+HQ.mult(id)}</span>`}
function rec(id){const w=HQ.wallet();return w.missions[id]||{plays:0,clears:0,best:0,lost:0,lastClear:''}}
function clearedToday(id){
  const m=BY[id],w=HQ.wallet(),d=today();
  if(m&&m.kind==='game')return w.log.some(e=>e.src===id&&e.note==='finished'&&dayOf(e.d)===d);
  return(w.missions[id]&&w.missions[id].lastClear)===d}
function speak(t){try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=.95;s.speak(u)}catch(e){}}
function stopSpeak(){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}

function renderTop(){
  $('#coinTxt').textContent=fmt(HQ.coins());
  const ed=edSave(),n=ed&&ed.stickers?Object.keys(ed.stickers).length:0;
  $('#speedTxt').textContent='Detective stickers: '+n+' of 10';
}

const VIEWS=['home','wing','mission','results','info','lesson'];
function show(v){stopSpeak();if(v!=='lesson'&&window.HQ_LESSON)HQ_LESSON.close();VIEWS.forEach(x=>$('#'+x).classList.toggle('hidden',x!==v));window.scrollTo(0,0);renderTop()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;const v=b.dataset.view;
  if(v==='home')goHome();else if(['teks','parent','news','save','prizes','notebook','journal','worlds'].includes(v))showInfo(v)});
$('#logoBtn').addEventListener('click',goHome);
function goHome(){renderPlan();renderWings();show('home');if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.badge()}

function drawScene(){
  const bulbs=Array.from({length:22},(_,i)=>`<circle class="bulb" style="animation-delay:${(i%4)*.25}s" cx="${170+i*21}" cy="66" r="5" fill="#ffd166"/>`).join('');
  const seats=Array.from({length:3},(_,r)=>Array.from({length:14},(_,i)=>`<rect x="${40+i*52+(r%2)*26}" y="${430+r*24}" width="40" height="22" rx="8" fill="${r===0?'#5a1838':'#46122c'}"/>`).join('')).join('');
  $('#scene').innerHTML=`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Spotlight HQ: a theater stage with red curtains, a marquee and a spotlight">
  <defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0b24"/><stop offset="1" stop-color="#3a1640"/></linearGradient>
  <linearGradient id="cur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a0f2e"/><stop offset=".5" stop-color="#c2224f"/><stop offset="1" stop-color="#7a0f2e"/></linearGradient>
  <radialGradient id="spot" cx=".5" cy="1" r=".7"><stop offset="0" stop-color="#fff4c2" stop-opacity=".85"/><stop offset="1" stop-color="#fff4c2" stop-opacity="0"/></radialGradient>
  <linearGradient id="flo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a34"/><stop offset="1" stop-color="#4c2f1a"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#bk)"/>
  <rect x="150" y="40" width="500" height="52" rx="10" fill="#2a1030" stroke="#ffd166" stroke-width="3"/>${bulbs}
  <text x="400" y="88" text-anchor="middle" font-family="Lilita One,system-ui" font-size="0" fill="#fff">.</text>
  <path d="M120 120 H680 V380 H120Z" fill="#241034"/>
  <path class="beam" d="M400 96 L300 380 H500 Z" fill="url(#spot)" opacity=".75"/>
  <ellipse cx="400" cy="372" rx="110" ry="16" fill="#fff4c2" opacity=".35"/>
  <g transform="translate(372 270)"><circle cx="28" cy="14" r="16" fill="#f1c7a3"/><path d="M12 6 q16 -22 34 0 q-2 -14 -17 -14 q-15 0 -17 14z" fill="#3b2418"/><path d="M8 34 q20 -10 40 0 l10 70 h-60z" fill="#7b5cff"/><path d="M10 40 l-18 30 M46 40 l18 -26" stroke="#7b5cff" stroke-width="9" stroke-linecap="round"/><circle cx="66" cy="12" r="6" fill="#ffd166"/></g>
  <path d="M0 0 H130 Q150 200 120 400 H0Z" fill="url(#cur)"/><path d="M800 0 H670 Q650 200 680 400 H800Z" fill="url(#cur)"/>
  <path d="M0 0 H800 V38 Q600 70 400 46 Q200 70 0 38Z" fill="#9b1736"/>
  <path d="M110 380 H690 L760 420 H40Z" fill="url(#flo)"/><rect x="40" y="418" width="720" height="10" fill="#2a160c"/>
  ${seats}
  </svg>`;
}

function onBreak(d){d=d||new Date();const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  return(window.HQ_BREAKS||[]).find(b=>k>=b.from&&k<=b.to)||null}
function monthsUntil(teks,d){const t=HQ.TEKS[teks];if(!t)return 99;const m=((d||new Date()).getMonth()+5)%12;return t.when[0]-m}
function planIds(d){
  d=d||new Date();const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const r=seeded(k+'aria');const out=[];const brk=onBreak(d);
  // math and English every day; the third ticket takes turns between science and social studies.
  // On a school break: one ticket from every wing, aimed at what class starts next (Dad, Dec 4, 2026).
  const subs=brk?['math','read','sci','ss']:['math','read',d.getDay()%2?'sci':'ss'];
  for(const sub of subs){
    const list=M.filter(m=>m.sub===sub&&m.kind!=='soon');
    // favour what her class is on now or soon, and what she has played least
    const weighted=[];list.forEach(m=>{const t=HQ.timing(m.teks,d),soon=t==='ahead'&&monthsUntil(m.teks,d)<=2;
      const w=brk?((soon?12:t==='now'?5:t==='ahead'?2:1)+(t==='review'?0:Math.max(0,3-rec(m.id).clears))):((t==='now'?4:t==='ahead'?3:1)+Math.max(0,3-rec(m.id).clears));for(let i=0;i<w;i++)weighted.push(m.id)});
    out.push(weighted[Math.floor(r()*weighted.length)])}
  return out}
function todayPlan(){const w=HQ.wallet(),t=today();
  if(w.plan.d===t&&w.plan.ids.length&&w.plan.ids.every(id=>BY[id]&&!BY[id].hide))return w.plan.ids.slice();
  const ids=planIds();w.plan={d:t,ids,done:[],bonus:false};HQ.saveWallet(w);return ids}
function renderPlan(){
  {const lk=lockedSkills(),el=$('#lockNote');if(el){el.classList.toggle('hidden',!lk.length);el.innerHTML=lk.length?`<b>🔒 Waiting for Dad or Mom:</b> ${lk.map(t=>`<button class="lzchip tricky" data-lesson="${esc(t)}">${esc(LESSONS[t].title)}</button>`).join(' ')}<br><span class="dim">These need a lesson together. A parent opens them with the parent PIN.</span>`:''}}
  const ids=todayPlan();
  const brk=onBreak();
  $('#planList').innerHTML=(brk?`<p class="dim" id="breakNote">❄️ <b>${esc(brk.name)} head start:</b> a ticket from every wing, aimed at what class starts next. Walk back in already knowing it.</p>`:'')+ids.map(id=>{const m=BY[id],done=clearedToday(id),s=SUB[m.sub];
    return`<button class="ticket${done?' done':''}" data-start="${esc(id)}"><span class="ic" style="background:${s.col}">${s.ic}</span>
    <span><b>${esc(m.name)}</b><small>${s.name} · ${esc(HQ.TEKS[m.teks].code)} ${done?'· Cleared today ✓':''}</small></span>
    <span class="pay">${HQ.LABEL[HQ.timing(m.teks)]}${HQ.mult(m.teks)>1?'<br>×'+HQ.mult(m.teks)+' gems':''}</span></button>`}).join('');
  const all=ids.every(clearedToday);
  let w=HQ.wallet();
  if(all&&!(w.plan.d===today()&&w.plan.bonus)){HQ.grant(100,'plan','Spotlight Day bonus');w=HQ.wallet();w.plan={d:today(),ids,done:ids,bonus:true};HQ.saveWallet(w);HQ.pop(100,'','Spotlight Day bonus!')}
  const got=w.plan.d===today()&&w.plan.bonus;
  $('#bonusBox').className='bonus'+(got?' got':'');
  $('#bonusBox').innerHTML=got?'<span>Spotlight Day bonus earned today ✓</span><span>+100 gems</span>':`<span>Spotlight Day bonus: clear all ${ids.length===4?'four':'three'}</span><span>${ids.filter(clearedToday).length} of ${ids.length} · +100 gems</span>`;
  renderJournalBtn();renderWorldsBtn();renderTop()}
function renderWorldsBtn(){const el=$('#worldsBtn');if(!el||!window.HQ_WORLDS)return;const p=HQ.wallet().worldPick;
  const pw=p&&p.first?HQ_WORLDS.WORLDS.find(x=>x.id===p.first):null;
  el.innerHTML=pw?`<span><b>🗝️ Next world:</b> you picked ${esc(pw.nm)}. Dad's on it.</span><span class="dim">Change your pick</span>`:`<span><b>🗝️ A new world is coming to Spotlight HQ.</b> Ghost manor, your own manga, or a gothic fashion house? You choose.</span><span class="btn pri" style="pointer-events:none">Pick it</span>`}
function renderJournalBtn(){const el=$('#ccBtn');if(!el||!window.HQ_JOURNAL)return;const d=HQ_JOURNAL.doneToday(),n=HQ_JOURNAL.streak();
  el.classList.toggle('got',d);el.innerHTML=d?`<span>🕯️ Curtain Call journal done ✓</span><span>${n} night${n===1?'':'s'} in a row</span>`:`<span>🕯️ Tonight: write your Curtain Call journal</span><span>+${HQ_JOURNAL.DATA.gems} gems${n?' · '+n+' night streak':''}</span>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)launch(b.dataset.start)});

function renderWings(){
  $('#wings').innerHTML=WINGS.map(sub=>{const s=SUB[sub],list=M.filter(m=>m.sub===sub);
    const cleared=list.filter(m=>m.kind==='game'?HQ.wallet().log.some(e=>e.src===m.id&&e.note==='finished'):rec(m.id).clears>0).length;
    const now=list.filter(m=>HQ.timing(m.teks)==='now').length;
    return`<button class="wing" data-wing="${sub}" style="border-top:6px solid ${s.col}"><h3>${s.name}</h3>
     <span class="meta">${list.length+' missions · '+cleared+' cleared'+(now?' · '+now+' in class now':'')}</span>
     <span class="bar"><i style="width:${list.length?Math.round(100*cleared/list.length):0}%;background:${s.col}"></i></span></button>`}).join('');
  const own=HQ.wallet().owned.length,all=(window.HQ_WARDROBE||[]).length;$('#studioTxt').textContent=`Design costumes, scenes and comics. Spotlight Collection: ${own} of ${all} unlocked with gems.`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wing]');if(b)openWing(b.dataset.wing)});
function openWing(sub){
  const s=SUB[sub],list=M.filter(m=>m.sub===sub);
  $('#wingTitle').textContent=s.name;$('#wingTitle').style.color=s.col;
  $('#wingSub').textContent='Skills ahead of your class pay double gems. Skills your class is on now pay 1.5×.';
  {const lz=lessonChips(sub),el=$('#wingLessons');el.innerHTML=lz;el.classList.toggle('hidden',!lz)}
  $('#wingList').innerHTML=list.slice().sort((a,b)=>(b.kind==='game')-(a.kind==='game')).map(m=>{const r=rec(m.id),t=HQ.TEKS[m.teks];
    if(m.kind==='soon')return`<button class="mcard" disabled style="opacity:.75"><b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span><span class="row"><span class="tag">Coming next</span><span class="tag">${esc(t.code)}</span></span></button>`;
    return`<button class="mcard${m.kind==='game'?' feature':''}" data-start="${esc(m.id)}">${m.kind==='game'?'<span class="tag ahead">Featured game</span>':''}<b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span>
     <span class="row">${LESSON_KINDS.includes(m.kind)&&needLesson(m.teks)==='locked'?'<span class="tag" style="color:var(--yel)">🔒 Lesson with a parent</span>':''}<span class="tag">${esc(t.code)}</span>${tag(m.teks)}${m.kind!=='game'&&r.best?`<span class="stars">${stars(r.best)}</span>`:''}</span>
     <span class="dim" style="font-size:14px">${m.kind==='game'?esc(m.pay):r.plays?`Played ${r.plays} · cleared ${r.clears}`:'New'}</span></button>`}).join('');
  show('wing')}

function launch(id,noLesson){const m=BY[id];if(!m||m.kind==='soon')return;
  if(!noLesson&&LESSON_KINDS.includes(m.kind)){const need=needLesson(m.teks);if(need){openLesson(m.teks,id,need==='refresh');return}}
  if(m.kind==='game'){location.href=m.page;return}
  startMission(id)}

const LESSONS=window.HQ_LESSONS||{},LESSON_KINDS=['math','bank','read','game'];
const LESSON_EXTRA={math:['m6.11'],read:['e6.6']}; // skills with a lesson but no mission of their own yet
let LZ=null;
function lessonRec(teks){const w=HQ.wallet();return(w.lessons||{})[teks]||null}
function recentAcc(teks){const w=HQ.wallet(),cut=Date.now()-14*864e5;let n=0,c=0;
  for(const k in w.days||{}){const d=new Date(k+'T12:00:00');if(d.getTime()<cut)continue;const x=w.days[k][teks];if(x){n+=x[0];c+=x[1]}}return{n,c}}
function needLesson(teks){if(!LESSONS[teks]||!window.HQ_LESSON)return null;const r=lessonRec(teks);
  if(r&&r.locked)return'locked';
  if(!r||!r.passed||r.mustTeach)return'new';
  const a=recentAcc(teks);if(a.n>=8&&a.c/a.n<0.6&&Date.now()-(r.last||0)>3*864e5)return'refresh';
  return null}
function openLesson(teks,missionId,refresh){const L=LESSONS[teks];if(!L||!window.HQ_LESSON)return launch(missionId,true);
  const m=missionId?BY[missionId]:null;LZ={teks,missionId,sub:m?m.sub:(HQ.TEKS[teks]||{}).sub};show('lesson');
  const r0=lessonRec(teks)||{};
  HQ_LESSON.open(L,{root:$('#lessonBody'),speak,stop:stopSpeak,refresh:!!refresh&&!r0.mustTeach,mission:m?m.name:'',
    locked:!!r0.locked,mustTeach:!!r0.mustTeach,used:r0.used||[],pin:PIN,onState:st=>lessonState(teks,st),...(window.HQ_NOTEBOOK?HQ_NOTEBOOK.forLesson(teks):{}),
    onDone:r=>{lessonResult(teks,r);LZ=null;if(m)launch(m.id,true);else leaveLesson()},
    onLeave:r=>{lessonResult(teks,r);leaveLesson()}})}
function lessonBox(w,teks){w.lessons=w.lessons||{};return w.lessons[teks]||(w.lessons[teks]={seen:0,taught:0,checks:0,passed:'',skip:'',last:0})}
function lessonState(teks,st){const w=HQ.wallet(),x=lessonBox(w,teks);
  x.mustTeach=!!st.mustTeach;if(st.locked&&!x.locked){x.locked=Date.now();x.locks=(x.locks||0)+1}if(!st.locked)x.locked=0;
  x.used=(st.used||[]).slice(-40);HQ.saveWallet(w)}
function lessonResult(teks,r){const w=HQ.wallet(),x=lessonBox(w,teks);
  x.seen++;if(r.taught)x.taught++;if(r.total)x.checks++;if(r.used)x.used=r.used.slice(-40);
  if(r.parent){x.parentAt=Date.now();x.locked=0;x.mustTeach=false}
  const first=r.passed&&!x.passed&&!r.parent;if(r.passed){x.passed=x.passed||today();x.mustTeach=false}if(r.taught||r.total)x.last=Date.now();
  HQ.saveWallet(w); // quick-check answers stay out of the skill stats, so the Parent corner shows mission work only
  if(first){const g=HQ.earn(PAY.lesson,teks,'lesson','lesson passed');if(g)setTimeout(()=>HQ.pop(g,teks,'lesson learned'),300)}}
function pinHash(v){let h=2166136261;for(const ch of 'ahq:'+v){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
const PIN={has:()=>!!HQ.wallet().pin,check:v=>HQ.wallet().pin===pinHash(v),set:v=>{const w=HQ.wallet();w.pin=pinHash(v);HQ.saveWallet(w)}};
function lockedSkills(){const w=HQ.wallet();return Object.keys(w.lessons||{}).filter(t=>w.lessons[t].locked&&LESSONS[t])}
function leaveLesson(){const sub=LZ&&LZ.sub;LZ=null;if(window.HQ_LESSON)HQ_LESSON.close();if(sub&&SUB[sub])openWing(sub);else goHome()}
$('#lzBack').addEventListener('click',leaveLesson);
function lessonChips(sub){const ids=[];M.filter(m=>m.sub===sub).forEach(m=>{if(LESSON_KINDS.includes(m.kind)&&LESSONS[m.teks]&&!ids.includes(m.teks))ids.push(m.teks)});
  (LESSON_EXTRA[sub]||[]).forEach(t=>{if(LESSONS[t]&&!ids.includes(t))ids.push(t)});
  if(!ids.length)return'';
  return`<h3>📘 Learn it first</h3><p class="dim">Each lesson teaches the idea, shows it a few different ways, and says where you'll use it. Pass its quick check and the missions open straight up.</p><div class="lzchips">${ids.map(t=>{const r=lessonRec(t),n=needLesson(t);
    return`<button class="lzchip ${n==='locked'?'tricky':r&&r.passed?(n==='refresh'?'tricky':'ok'):''}" data-lesson="${esc(t)}">${n==='locked'?'🔒 ':r&&r.passed?(n==='refresh'?'↻ ':'✓ '):''}${esc(LESSONS[t].title)}</button>`}).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lesson]');if(b)openLesson(b.dataset.lesson,b.dataset.mission||null,false)});

function opts(ans,cands,f){const set=[];const add=v=>{if(v==null)return;const k=f?f(v):String(v);if(!set.includes(k)&&set.length<4)set.push(k)};
  add(ans);for(const c of cands)add(c);let g=1;while(set.length<4&&g<40){add(typeof ans==='number'?ans+g*(g%2?1:-1)*(ans>50?10:1):null);g++}
  return set}
function mc(q,ans,cands,teks,why,f,art){const k=f?f(ans):String(ans);const c=opts(ans,cands,f);return{q,c,a:0,teks,why,art,key:k}}
const nf=v=>{v=Math.round(v*100)/100;return(v<0?'−':'')+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:2})};
const sg=v=>v<0?'('+nf(v)+')':nf(v);
const GEN={
  eq(lv){
    const t=pick(lv===1?['add','sub','mul','div']:lv===2?['add','sub','mul','div','dec','write']:['dec','write','word','mul','div','sub']);
    const v=pick(['x','n','y','m','t']);
    if(t==='add'){const a=ri(3,40),x=ri(2,60),b=x+a;return mc(`Solve: ${v} + ${a} = ${b}`,x,[b+a,b,a],'m6.9',`Undo + ${a} by subtracting ${a} from both sides: ${v} = ${b} − ${a} = ${x}. Check: ${x} + ${a} = ${b}.`,q=>v+' = '+nf(q))}
    if(t==='sub'){const a=ri(3,40),x=ri(a+1,80),b=x-a;return mc(`Solve: ${v} − ${a} = ${b}`,x,[b-a>0?b-a:b+2*a,b,a],'m6.9',`Undo − ${a} by adding ${a} to both sides: ${v} = ${b} + ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='mul'){const a=ri(2,12),x=ri(2,15),b=a*x;return mc(`Solve: ${a}${v} = ${b}`,x,[b-a,b*a,b+a],'m6.9',`${a}${v} means ${a} × ${v}. Undo it by dividing both sides by ${a}: ${v} = ${b} ÷ ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='div'){const a=ri(2,9),x=a*ri(2,12),b=x/a;return mc(`Solve: ${v} ÷ ${a} = ${b}`,x,[b,b+a,b>a?b-a:b+a+1],'m6.9',`Undo ÷ ${a} by multiplying both sides by ${a}: ${v} = ${b} × ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='dec'){const a=ri(11,95)/10,x=ri(12,180)/10,b=Math.round((x+a)*10)/10;return mc(`Solve: ${v} + ${nf(a)} = ${nf(b)}`,x,[Math.round((b+a)*10)/10,Math.round((b-a+1)*10)/10,Math.round((x+0.1)*10)/10],'m6.9',`Subtract ${nf(a)} from both sides. Line up the decimal points: ${nf(b)} − ${nf(a)} = ${nf(x)}.`,q=>v+' = '+nf(q))}
    if(t==='write'){const p=ri(3,9),n=ri(4,12),tot=p*n;return mc(`Each ticket costs $${p}. Mia spent $${tot} on t tickets. Which equation fits?`,`${p}t = ${tot}`,[`t + ${p} = ${tot}`,`t ÷ ${p} = ${tot}`,`${tot}t = ${p}`],'m6.9',`Price × number of tickets = total, so ${p}t = ${tot}. (Then t = ${tot} ÷ ${p} = ${n}.)`)}
    const k=ri(3,8),each=ri(4,15),tot=k*each;return mc(`The cast splits ${tot} programs equally among ${k} ushers. How many programs does each usher get? (${k}p = ${tot})`,each,[tot-k,tot*k,each+k],'m6.9',`${k}p = ${tot}, so p = ${tot} ÷ ${k} = ${each}.`,q=>nf(q)+' programs')},
  ineq(lv){
    const t=pick(lv===1?['test','words','graph']:['test','solve','words','graph','solve']);
    if(t==='test'){const a=ri(2,20),b=a+ri(4,25),c=b-a,sym=pick(['>','<']);
      const good=sym==='>'?c+ri(1,6):c-ri(1,Math.min(6,c));const bad=[c,sym==='>'?c-ri(1,Math.min(5,c)):c+ri(1,5),sym==='>'?Math.max(0,c-ri(6,9)):c+ri(6,9)];
      return mc(`Which value of x makes  x + ${a} ${sym} ${b}  true?`,good,bad,'m6.9',`Test it: ${good} + ${a} = ${good+a}, and ${good+a} ${sym} ${b} is true. Careful: x = ${c} gives exactly ${b}, which is not ${sym==='>'?'greater than':'less than'} ${b}.`,q=>'x = '+q)}
    if(t==='solve'){const a=ri(2,25),c=ri(3,40),b=c+a,sym=pick(['>','<','≥','≤']);
      return mc(`Solve:  x + ${a} ${sym} ${b}`,`x ${sym} ${c}`,[`x ${sym} ${b+a}`,`x ${({'>':'<','<':'>','≥':'≤','≤':'≥'})[sym]} ${c}`,`x = ${c}`],'m6.9',`Solve it like an equation: subtract ${a} from both sides. The sign stays the same: x ${sym} ${c}.`)}
    if(t==='words'){const n=ri(10,60),it=pick([[`at least ${n} people must sign up for the play`,`p ≥ ${n}`,[`p ≤ ${n}`,`p > ${n}`,`p < ${n}`],'"At least" means that number or more: ≥.'],[`there are fewer than ${n} seats left`,`s < ${n}`,[`s > ${n}`,`s ≤ ${n}`,`s ≥ ${n}`],'"Fewer than" means less, but not equal: <.'],[`you can bring no more than ${n} props`,`p ≤ ${n}`,[`p ≥ ${n}`,`p < ${n}`,`p > ${n}`],'"No more than" means that number or less: ≤.'],[`the show must run more than ${n} minutes`,`m > ${n}`,[`m < ${n}`,`m ≥ ${n}`,`m ≤ ${n}`],'"More than" means greater, but not equal: >.']]);
      return mc(`Which inequality shows: ${it[0]}?`,it[1],it[2],'m6.9',it[3])}
    const n=ri(-3,9),sym=pick(['>','<','≥','≤']),dot=(sym==='>'||sym==='<')?'open':'closed',dir=(sym==='>'||sym==='≥')?'right':'left';
    const W=300,x0=20,step=26,pos=k=>x0+(k-n+5)*step;let tk='';for(let k=n-5;k<=n+5;k++)tk+=`<line x1="${pos(k)}" y1="36" x2="${pos(k)}" y2="46" stroke="#eadcf5" stroke-width="2"/><text x="${pos(k)}" y="62" fill="#eadcf5" font-size="12" text-anchor="middle">${k<0?'−'+(-k):k}</text>`;
    const px=pos(n),end=dir==='right'?W-4:4;
    const art=`<svg width="${W}" height="70" viewBox="0 0 ${W} 70"><line x1="4" y1="41" x2="${W-4}" y2="41" stroke="#eadcf5" stroke-width="2"/>${tk}<line x1="${px}" y1="22" x2="${end}" y2="22" stroke="#ffd166" stroke-width="5"/><path d="${dir==='right'?`M${W-4} 22 l-10 -7 v14z`:`M4 22 l10 -7 v14z`}" fill="#ffd166"/><circle cx="${px}" cy="22" r="7" fill="${dot==='open'?'#2a1030':'#ffd166'}" stroke="#ffd166" stroke-width="3"/></svg>`;
    const all=['>','<','≥','≤'].map(s=>'x '+s+' '+(n<0?'−'+(-n):n));
    return mc('Which inequality does this number line show?',all[['>','<','≥','≤'].indexOf(sym)],all,'m6.9',`${dot==='open'?'An open circle means the number itself is NOT included (> or <).':'A closed (filled) circle means the number IS included (≥ or ≤).'} The arrow points ${dir}, so x is ${dir==='right'?'greater':'less'}.`,null,art)},
  ops(lv){
    const t=pick(lv===1?['mulfirst','paren','lr','equiv']:lv===2?['mulfirst','paren','exp','lr','equiv','div']:['exp','big','div','equiv','paren']);
    if(t==='mulfirst'){const a=ri(2,20),b=ri(2,9),c=ri(2,9);return mc(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c],'m6.7',`Multiply before you add: ${b} × ${c} = ${b*c}, then ${a} + ${b*c} = ${a+b*c}.`,nf)}
    if(t==='paren'){const a=ri(2,12),b=ri(2,12),c=ri(2,6),d=ri(1,10);return mc(`(${a} + ${b}) × ${c} − ${d} = ?`,(a+b)*c-d,[a+b*c-d,(a+b)*(c-d),(a+b)*c+d],'m6.7',`Parentheses first: ${a} + ${b} = ${a+b}. Then ${a+b} × ${c} = ${(a+b)*c}. Then − ${d} = ${(a+b)*c-d}.`,nf)}
    if(t==='exp'){const a=ri(2,6),b=ri(2,8),c=ri(2,6);return mc(`${a}² + ${b} × ${c} = ?`,a*a+b*c,[a*2+b*c,(a*a+b)*c,a*a+b+c],'m6.7',`Exponent first: ${a}² = ${a} × ${a} = ${a*a} (not ${a} × 2). Then ${b} × ${c} = ${b*c}. Then ${a*a} + ${b*c} = ${a*a+b*c}.`,nf)}
    if(t==='lr'){const a=ri(15,40),b=ri(2,10),c=ri(2,10);return mc(`${a} − ${b} + ${c} = ?`,a-b+c,[a-(b+c),a+b+c,a-b-c],'m6.7',`Adding and subtracting are a tie, so go left to right: ${a} − ${b} = ${a-b}, then + ${c} = ${a-b+c}.`,nf)}
    if(t==='div'){const c=ri(2,6),q=ri(2,9),a=ri(2,15),b=c*q;return mc(`${a} + ${b} ÷ ${c} = ?`,a+q,[(a+b)/c%1===0?(a+b)/c:a+q+c,a+b+c,a*q],'m6.7',`Divide before you add: ${b} ÷ ${c} = ${q}, then ${a} + ${q} = ${a+q}.`,nf)}
    if(t==='big'){const d=ri(2,4),e=pick([2,4]),c=d+ri(1,2),k=(c-d)*(c-d),b=e*ri(1,4),a=ri(2,20),val=a+b*k/e;return mc(`${a} + ${b} × (${c} − ${d})² ÷ ${e} = ?`,val,[a+b*(c-d)*2/e,(a+b)*k/e,a+b*k],'m6.7',`Parentheses: ${c} − ${d} = ${c-d}. Exponent: ${c-d}² = ${k}. Multiply and divide left to right: ${b} × ${k} = ${b*k}, ÷ ${e} = ${b*k/e}. Add: ${a} + ${b*k/e} = ${val}.`,nf)}
    const a=ri(2,9),b=ri(2,9),v=pick(['x','n','y']);return mc(`Which expression is equivalent to ${a}(${v} + ${b})?`,`${a}${v} + ${a*b}`,[`${a}${v} + ${b}`,`${v} + ${a*b}`,`${a+b}${v}`],'m6.7',`Distribute: multiply ${a} by BOTH terms. ${a} × ${v} = ${a}${v} and ${a} × ${b} = ${a*b}.`)},
  int(lv){
    const t=pick(lv===1?['add','compare','abs','lift']:['add','sub','compare','lift','sub','abs']);
    if(t==='add'){const a=ri(2,15),b=ri(2,15);const x=pick([[-a,b],[a,-b],[-a,-b]]),s=x[0]+x[1];return mc(`${nf(x[0])} + ${sg(x[1])} = ?`,s,[-s,x[0]-x[1],Math.abs(x[0])+Math.abs(x[1])],'m6.3',x[0]<0&&x[1]<0?`Both negative: add the sizes and keep the negative sign: ${nf(s)}.`:`Different signs: subtract the sizes (${Math.max(a,b)} − ${Math.min(a,b)}) and keep the sign of the bigger size: ${nf(s)}.`,nf)}
    if(t==='sub'){const a=ri(2,15),b=ri(2,15);const x=pick([[a,-b],[-a,b],[-a,-b]]),s=x[0]-x[1];return mc(`${nf(x[0])} − ${sg(x[1])} = ?`,s,[x[0]+x[1],-s,s+2],'m6.3',`Subtracting is adding the opposite: ${nf(x[0])} + ${sg(-x[1])} = ${nf(s)}.`,nf)}
    if(t==='compare'){const xs=[];while(xs.length<4){const v=ri(-15,10);if(!xs.includes(v))xs.push(v)}const mx=Math.max(...xs);return mc('Which number is the GREATEST?',mx,xs.filter(v=>v!==mx),'m6.3',`On a number line, the number farthest to the right is greatest. Remember: −2 is greater than −9.`,nf)}
    if(t==='abs'){const a=ri(2,30);return mc(`What is |−${a}| (the absolute value of −${a})?`,a,[-a,0,a+1],'m6.3',`Absolute value is distance from 0, so it is never negative: |−${a}| = ${a}.`,nf)}
    const s=-ri(2,12),up=ri(3,18);return mc(`The stage lift starts ${-s} feet BELOW the stage (${nf(s)} ft). It rises ${up} feet. Where is it now?`,s+up,[s-up,up,-(s+up)],'m6.3',`${nf(s)} + ${up} = ${nf(s+up)} ft. ${s+up>0?'Above':s+up<0?'Still below':'Right at'} the stage.`,v=>nf(v)+' ft')},
  ratio(lv){
    const t=pick(lv===1?['unit','simp','pct']:['unit','simp','pct','pctof','table']);
    if(t==='unit'){const r=ri(3,12),n=ri(2,6);return mc(`${n} tickets cost $${r*n}. What is the cost per ticket (the unit rate)?`,r,[r*n-n,r+n,r*n],'m6.4',`Unit rate = total ÷ number: $${r*n} ÷ ${n} = $${r} per ticket.`,v=>'$'+v)}
    if(t==='simp'){const g=ri(2,6),a=ri(1,5),b=ri(1,7);if(a===b)return GEN.ratio(lv);const A=a*g,B=b*g;const k=(x,y)=>{let p=x,q=y;while(q){[p,q]=[q,p%q]}return p};const gg=k(A,B);return mc(`The play has ${A} actors and ${B} crew members. What is the ratio of actors to crew in simplest form?`,`${A/gg} : ${B/gg}`,[`${B/gg} : ${A/gg}`,`${A} : ${A+B}`,`${A/gg+1} : ${B/gg}`],'m6.4',`Divide both by ${gg}: ${A} ÷ ${gg} = ${A/gg} and ${B} ÷ ${gg} = ${B/gg}. Order matters: actors first.`)}
    if(t==='pct'){const p=pick([10,20,25,50,75]),n=pick([20,40,60,80,120,200]);return mc(`What is ${p}% of ${n}?`,n*p/100,[p,n-p,n*p/10],'m6.4',`${p}% means ${p} per 100: ${p}/100 × ${n} = ${n*p/100}.`,nf)}
    if(t==='pctof'){const n=pick([20,40,50,80]),p=pick([25,50,75,10]),part=n*p/100;return mc(`${part} out of ${n} seats are sold. What percent is that?`,p,[part,100-p,p/2],'m6.4',`Part ÷ whole = ${part} ÷ ${n} = ${p/100}, which is ${p}%.`,v=>v+'%')}
    const a=ri(2,5),b=ri(3,9),k=ri(3,6);return mc(`Equal ratios: ${a} : ${b} = ${a*k} : ?`,b*k,[b+k,b*k+1,a*k+b],'m6.4',`${a} was multiplied by ${k} to get ${a*k}, so multiply ${b} by ${k} too: ${b*k}.`,nf)},
  area(lv){
    const t=pick(lv===1?['tri','para']:lv===2?['tri','para','tri']:['trap','tri','para']);
    const b=ri(4,16),h=ri(3,12)*2;
    const shape=k=>{const sw=200,sh=110;if(k==='tri')return`<svg width="240" height="140" viewBox="0 0 240 140"><path d="M20 120 H${20+sw} L90 ${120-sh}Z" fill="#ff7ab6" fill-opacity=".25" stroke="#ff7ab6" stroke-width="3"/><line x1="90" y1="${120-sh}" x2="90" y2="120" stroke="#ffd166" stroke-dasharray="5 4" stroke-width="2"/><text x="${20+sw/2}" y="136" fill="#eadcf5" font-size="14" text-anchor="middle">base ${b} ft</text><text x="96" y="70" fill="#ffd166" font-size="14">height ${h} ft</text></svg>`;
      if(k==='para')return`<svg width="240" height="140" viewBox="0 0 240 140"><path d="M20 120 H180 L220 20 H60Z" fill="#7bdff2" fill-opacity=".25" stroke="#7bdff2" stroke-width="3"/><line x1="60" y1="20" x2="60" y2="120" stroke="#ffd166" stroke-dasharray="5 4" stroke-width="2"/><text x="100" y="136" fill="#eadcf5" font-size="14" text-anchor="middle">base ${b} ft</text><text x="66" y="74" fill="#ffd166" font-size="14">height ${h} ft</text></svg>`;return''};
    if(t==='tri')return mc(`A triangle-shaped backdrop has a base of ${b} feet and a height of ${h} feet. What is its area?`,b*h/2,[b*h,b+h,b*h/4],'m6.8',`Triangle area = ½ × base × height = ½ × ${b} × ${h} = ${b*h/2} square feet. (It is half of a ${b} × ${h} rectangle.)`,v=>nf(v)+' sq ft',shape('tri'));
    if(t==='para')return mc(`A parallelogram-shaped stage platform has a base of ${b} feet and a height of ${h} feet. What is its area?`,b*h,[b*h/2,2*(b+h),b+h],'m6.8',`Parallelogram area = base × height = ${b} × ${h} = ${b*h} square feet. Use the straight-up height, not the slanted side.`,v=>nf(v)+' sq ft',shape('para'));
    const b2=b+ri(2,8);return mc(`A trapezoid-shaped stage has bases of ${b} ft and ${b2} ft and a height of ${h} ft. What is its area?`,(b+b2)*h/2,[(b+b2)*h,b*b2*h/2,b*h],'m6.8',`Trapezoid area = ½ × (base₁ + base₂) × height = ½ × (${b} + ${b2}) × ${h} = ${(b+b2)*h/2} square feet.`,v=>nf(v)+' sq ft')}
};

let R=null;
function level(id){const r=rec(id);return Math.min(3,1+Math.floor(r.clears/2))}
function build(m){
  if(m.kind==='math'){const lv=level(m.id),qs=[],seen=new Set();let g=0;while(qs.length<6&&g<60){const q=GEN[m.gen](lv);g++;if(!seen.has(q.q)){seen.add(q.q);qs.push(q)}}return qs.map(q=>shuf(q))}
  if(m.kind==='bank')return shuffle(window.HQ_BANKS[m.bank]).slice(0,6).map(b=>shuf({q:b.q,c:b.c,a:0,teks:m.teks,why:b.why}));
  if(m.kind==='read')return window.HQ_PASSAGES[m.passage].q.map(q=>Object.assign(shuf({q:q.q,c:q.c,a:0,teks:q.teks,why:''}),{proof:q.proof}));
  return[]}
function shuf(q){const order=shuffle(q.c.map((_,i)=>i));return Object.assign({},q,{c:order.map(i=>q.c[i]),a:order.indexOf(q.a)})}
function startMission(id){
  const m=BY[id];R={m,qs:build(m),i:0,right:0,wrong:0,earn:{},proofFirst:0,hints:0,phase:'',tries:0,hint:false,locked:false};
  $('#mTitle').textContent=m.name;show('mission');nextQ()}
$('#quitBtn').addEventListener('click',()=>{if(!R)return;if(R.i===0&&!R.right&&!R.wrong){R=null;goHome();return}finish(false,true)});
function drawTrack(){
  const n=R.qs.length,x=60+(R.i/n)*820,lights=1-R.wrong*.25;
  $('#track').innerHTML=`<svg viewBox="0 0 1000 64" preserveAspectRatio="none"><rect width="1000" height="64" fill="#1a0b24"/>
   <path d="M${x-40} 0 L${x-90} 64 H${x+90} L${x+40} 0Z" fill="#fff4c2" opacity="${.35*lights}"/>
   <path d="M0 52 H1000" stroke="#8a5a34" stroke-width="6"/>
   <g transform="translate(${x} 18)"><path d="M0 0 l5 11 12 1 -9 8 3 12 -11 -7 -11 7 3 -12 -9 -8 12 -1z" fill="#ffd166"/></g>
   <path d="M930 0 H1000 V64 H940 Q920 32 930 0Z" fill="#c2224f"/></svg>`;
  $('#strikes').innerHTML=`<span>Misses</span>${Array.from({length:STRIKES},(_,i)=>`<i class="${i<R.wrong?'on':''}"></i>`).join('')}<span>${R.i+1>R.qs.length?R.qs.length:R.i+1} of ${R.qs.length}</span>`}
function nextQ(){
  if(R.i>=R.qs.length){finish(true);return}
  R.tries=0;R.hint=false;R.locked=false;
  const q=R.qs[R.i],read=R.m.kind==='read';R.phase=read?'proof':'answer';
  drawTrack();
  const P=read?window.HQ_PASSAGES[R.m.passage]:null;
  $('#playArea').className='play'+(read?' reading':'');
  $('#playArea').innerHTML=(read?`<div class="passage pick" id="passage"><h3>${esc(P.title)}</h3><p class="dim" style="color:#6b6250;margin:0 0 8px;font-size:15px">${esc(P.genre)} · tap a sentence to prove your answer</p>${P.s.map((s,i)=>`<button class="sent" data-s="${i+1}"><sup>${i+1}</sup>${esc(s)}</button> `).join('')}</div>`:'')+
   `<div class="qbox"><div class="step" id="step">${read?'Step 1: Tap the sentence that proves the answer':'Question '+(R.i+1)}</div>
    <div class="q" id="qText">${esc(q.q)}</div>${q.art?`<div class="art">${q.art}</div>`:''}
    <div class="choices" id="choices">${q.c.map((c,i)=>`<button class="choice" data-c="${i}" ${read?'disabled':''}>${i+1}. ${esc(c)}</button>`).join('')}</div>
    <div class="fb" id="fb" role="status"></div>
    <div class="tools"><button class="btn" id="hintBtn">Small hint</button><button class="btn" id="sayBtn">Read aloud</button>${read?'<button class="btn" id="sayP">Read the passage</button>':''}<button class="btn pri hidden" id="nextBtn">Next ▶</button></div></div>`;
  $('#hintBtn').onclick=hint;$('#sayBtn').onclick=()=>speak(q.q+'. '+q.c.map((c,i)=>(i+1)+'. '+c).join('. '));
  if(read)$('#sayP').onclick=()=>speak(P.s.join(' '));
  $('#nextBtn').onclick=()=>{stopSpeak();R.i++;nextQ()};
  $$('#choices .choice').forEach(b=>b.onclick=()=>answer(+b.dataset.c));
  $$('#passage .sent').forEach(b=>b.onclick=()=>proof(+b.dataset.s,b));
}
function hint(){
  if(!R||R.hint||R.locked)return;R.hint=true;R.hints++;
  const q=R.qs[R.i];
  if(R.phase==='proof'){R.tries=Math.max(R.tries,1);const p=q.proof[0];$$('#passage .sent').forEach(b=>{const s=+b.dataset.s;if(Math.abs(s-p)<=1)b.classList.add('hint')});$('#fb').innerHTML='Look at the highlighted part of the passage.'}
  else{const wrong=q.c.map((_,i)=>i).filter(i=>i!==q.a&&!$(`#choices [data-c="${i}"]`).disabled);if(!wrong.length)return;const g=pick(wrong);const b=$(`#choices [data-c="${g}"]`);if(b){b.disabled=true;b.classList.add('gone')}$('#fb').innerHTML='One wrong answer is gone.'}
  $('#hintBtn').disabled=true}
function proof(s,btn){
  if(!R||R.phase!=='proof')return;const q=R.qs[R.i];
  if(q.proof.includes(s)){btn.classList.add('yes');if(R.tries===0&&!R.hint)R.proofFirst++;R.phase='answer';
    $('#passage').classList.remove('pick');$('#step').textContent='Step 2: Now pick the answer';
    $$('#choices .choice').forEach(b=>{if(!b.classList.contains('gone'))b.disabled=false});$('#fb').innerHTML='<b>Good proof!</b> Now pick the answer.';$('#hintBtn').disabled=false;R.hint=false;
    const first=$('#choices .choice:not([disabled])');if(first)first.focus()}
  else{R.tries++;btn.classList.add('no');setTimeout(()=>btn.classList.remove('no'),900);$('#fb').innerHTML=R.tries>=2&&!R.hint?'Not that one. Try a <b>Small hint</b> if you need one.':'Not that one. Look again: which sentence answers the question?'}}
function answer(i){
  if(!R||R.phase!=='answer'||R.locked)return;R.locked=true;
  const q=R.qs[R.i],ok=i===q.a,sub=R.m.sub;
  $$('#choices .choice').forEach(b=>b.disabled=true);
  $(`#choices [data-c="${q.a}"]`).classList.add('right');
  if(ok){R.right++;let base=PAY[sub]||15;if(sub==='read'&&(R.tries>0))base=15;if(R.hint)base=Math.round(base/2);R.earn[q.teks]=(R.earn[q.teks]||0)+base;
    $('#fb').className='fb';$('#fb').innerHTML=`<b>Right!</b> +${base} base gems${HQ.mult(q.teks)>1?' ×'+HQ.mult(q.teks):''}.${q.why?' '+esc(q.why):''}`}
  else{R.wrong++;$(`#choices [data-c="${i}"]`).classList.add('wrong');$('#fb').className='fb bad';
    $('#fb').innerHTML=`<b>Not this time.</b> The answer is "${esc(q.c[q.a])}".${q.why?' '+esc(q.why):''}${q.proof?' The proof is sentence '+q.proof.join(' or ')+'.':''}`;
    if(q.proof)q.proof.forEach(p=>{const b=$(`#passage [data-s="${p}"]`);if(b)b.classList.add('yes')})}
  R.log=(R.log||[]);R.log.push({teks:q.teks,ok});
  drawTrack();
  if(R.wrong>=STRIKES){$('#nextBtn').textContent='See what happened ▶';$('#nextBtn').onclick=()=>finish(false)}
  else if(R.i+1>=R.qs.length){$('#nextBtn').textContent='Finish ▶'}
  $('#nextBtn').classList.remove('hidden');$('#nextBtn').focus()}
function finish(cleared,quit){
  stopSpeak();if(!R)return;const m=R.m,d=today();
  let total=0;const lines=[];
  const per={};(R.log||[]).forEach(x=>{const p=per[x.teks]||(per[x.teks]={n:0,c:0});p.n++;if(x.ok)p.c++});
  for(const t in per)HQ.tally(t,per[t].n,per[t].c);
  for(const t in R.earn){const got=HQ.earn(R.earn[t],t,m.id,'answers');total+=got;lines.push(`${esc(HQ.TEKS[t].name)}: +${got}${HQ.mult(t)>1?' (×'+HQ.mult(t)+')':''}`)}
  const st=cleared?(R.wrong===0?3:R.wrong===1?2:1):0;
  if(cleared){const got=HQ.earn(PAY.clear,m.teks,m.id,'clear');total+=got;lines.push(`Mission cleared: +${got}`)}
  const w=HQ.wallet();const r=w.missions[m.id]||{plays:0,clears:0,best:0,lost:0,lastClear:''};
  r.plays++;if(cleared){r.clears++;r.best=Math.max(r.best,st);r.lastClear=d}else if(!quit)r.lost++;
  w.missions[m.id]=r;
  if(m.kind==='read'){w.proof=w.proof||{n:0,first:0};w.proof.n+=R.qs.slice(0,R.i+1).length;w.proof.first+=R.proofFirst}
  if(R.hints){w.hints=(w.hints||0)+R.hints}
  HQ.saveWallet(w);
  const lv=level(m.id);
  const title=cleared?(st===3?'Standing ovation!':'Scene complete!'):quit?'Intermission':'The curtain came down early!';
  const msg=cleared?(lv>1&&r.clears%2===0?`Level up! ${esc(m.name)} gets harder next time (level ${lv}).`:'Clear it again to level up.'):quit?'You kept every gem you earned.':'Three misses and the curtain came down. You keep the gems you earned. Read the explanations, then take it from the top!';
  $('#resBody').innerHTML=`<h2 style="color:${cleared?'var(--yel)':'var(--ink)'}">${title}</h2>${cleared?`<div class="big">${stars(st)}</div>`:''}
   <div class="got"><svg class="coin" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 4h14l5 7-12 14L2 11z" fill="#ff7ab6" stroke="#9b1d5e" stroke-width="2"/><path d="M2 11h24M9 4l5 21M19 4l-5 21" stroke="#ffd1e6" stroke-width="1.2" fill="none"/></svg>+${total} Spotlight Gems</div>
   <p>${R.right} right, ${R.wrong} missed${m.kind==='read'?` · proved it first try ${R.proofFirst} of ${R.qs.length}`:''}${R.hints?` · ${R.hints} hint${R.hints>1?'s':''}`:''}</p>
   ${lines.length?`<ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}<p class="dim">${msg}</p>
   <div class="acts"><button class="btn pri" id="againBtn">${cleared?'Play again':'Take it from the top'}</button><button class="btn" id="homeBtn2">Back to HQ</button>${!quit&&LESSONS[m.teks]&&R.wrong>=2?`<button class="btn" data-lesson="${esc(m.teks)}" data-mission="${esc(m.id)}">📘 Review the lesson</button>`:''}<a class="btn" href="studio/" style="text-decoration:none;display:inline-flex;align-items:center">Starstitch Studio</a></div>`;
  const id=m.id;R=null;show('results');
  if(total)HQ.pop(total,'');
  $('#againBtn').onclick=()=>startMission(id);$('#homeBtn2').onclick=goHome;$('#againBtn').focus()}
document.addEventListener('keydown',e=>{
  if($('#mission').classList.contains('hidden')||!R)return;
  if(e.target&&e.target.closest&&e.target.closest('input,textarea,select,[contenteditable]'))return; // typing a code or a note
  if(/^[1-4]$/.test(e.key)){const b=$(`#choices [data-c="${+e.key-1}"]`);if(b&&!b.disabled){e.preventDefault();b.click()}}
  else if(e.key==='Enter'&&!$('#nextBtn').classList.contains('hidden')&&document.activeElement!==$('#nextBtn')){e.preventDefault();$('#nextBtn').click()}});

function teksRows(sub){const w=HQ.wallet();return window.HQ_TEKS.filter(t=>t.sub===sub).map(t=>{const ms=M.filter(m=>m.teks===t.id||(m.kind==='read'&&window.HQ_PASSAGES[m.passage].q.some(q=>q.teks===t.id)));const s=w.teks[t.id];
  return`<tr><td>${esc(t.code)}</td><td>${esc(t.name)}</td><td>${tag(t.id)}</td><td>${ms.length?ms.filter(m=>m.kind!=='soon').map(m=>esc(m.name)).join(', ')||'Lab coming':'<span class="dim">Coming</span>'}</td><td class="n">${s&&s.n?Math.round(100*s.c/s.n)+'% of '+s.n:'—'}</td><td class="n">${s?fmt(s.coins):0}</td></tr>`}).join('')}
const NEWS=`<div class="news"><h3>December 5, 2026 — Marquee look</h3><ul>
<li>New look made just for this HQ: your subject wings are theater marquee signs ringed with light bulbs that chase when you point at one. Mission cards are admit-one tickets.</li></ul>
<p><b>Why:</b> Dad wants every game to have its own look instead of the same buttons everywhere.</p></div>
<div class="news"><h3>December 5, 2026 — Fixes</h3><ul>
<li>Today's plan stays the same all day. Before, clearing a ticket could swap it for a different mission, so the Spotlight Day bonus kept moving.</li>
<li>Typing your player code during a mission no longer answers the question.</li>
<li>The cloud save no longer gets stuck reloading the home page after playing at both houses.</li>
<li>If a world gets renamed later, your saved pick can't break the home screen.</li></ul>
<p><b>Why:</b> the December 5 code review of every game found these.</p></div>
<div class="news"><h3>December 4, 2026 — Pick the next world</h3><ul>
 <li>Dad is building a new world inside Spotlight HQ, and you choose it: <b>Hollow House</b> (ghost mysteries in a gothic manor), <b>Ink &amp; Shadow</b> (make your own manga) or <b>Nightshade Atelier</b> (a gothic fashion house).</li>
 <li>Tap <b>🗝️ Pick it</b> on the home screen, choose your #1 and #2, and tell Dad what would make it cooler.</li></ul>
 <p><b>Why:</b> Dad wants your HQ to have something you build and collect because you want to, not just practice.</p></div>
<div class="news"><h3>December 4, 2026 — Curtain Call: your review of the day</h3><ul>
 <li>New on the home screen: <b>🕯️ Curtain Call</b>. At the end of the day, write one thing you learned, what you turned in, what you still owe, and your one thing for tomorrow.</li>
 <li>Finish it for <b>+30 gems</b> once a day. Every night in a row lights another candle.</li>
 <li>Dad and Mom can read it in the Parent corner.</li></ul>
 <p><b>Why:</b> Dad wants you to look back at each day so nothing slips, like late work you forgot about, and to catch what you learned while it's fresh.</p></div>
<div class="news"><h3>December 4, 2026 — Step-by-step pictures: see where every number comes from</h3><ul>
  <li>In every <b>Watch me do one</b>, each step now has its own picture. Press <b>Next step</b> and the picture changes to show that step, with arrows from the pieces to what they make.</li>
  <li><b>Math:</b> order of operations shows each part turning into its answer, equations show the same move on both sides, ratios show the ÷ and × arrows, and the triangle shows why there is a ½.</li>
  <li>Reading lessons light up the proof words in the passage, one step at a time. Science and social studies build the answer one box at a time.</li>
  <li><b>◀ Step back</b> goes back one step if you want to look again.</li></ul>
  <p><b>Why:</b> Reading the steps is not the same as seeing them. Now every step shows where its numbers and answers come from.</p></div>
<div class="news"><h3>December 4, 2026 — The whole school year, and a winter break head start</h3><ul>
 <li><b>Social Studies now follows your teacher's real calendar.</b> 10 new stops: Culture and religion, Human geography, then every spring region in class order: Europe (starts Jan 5), Russia, East Asia, Southeast Asia, South Asia, Southwest Asia and North Africa, Africa south of the Sahara, and Australia and the Pacific.</li>
 <li><b>New in Math:</b> Ticket Price Patterns (independent and dependent, y = kx) and Box Office Money Smarts (debit, credit, paying for college).</li>
 <li><b>New in English:</b> Poems and Plays (line breaks, stage directions) and Author's Craft (purpose, point of view, figurative language, tone).</li>
 <li>Every new skill has a Learn it first lesson with pictures, and the same rules: no skip, and a parent unlock if a check is missed after the lesson.</li>
 <li><b>❄️ Winter break (Dec 19 – Jan 4):</b> Today's show grows to 4 tickets, one from every wing, aimed at what class starts next. Spring break works the same way.</li></ul>
 <p><b>Why:</b> Dad wants you a step ahead of class, so when a new unit starts you already know it. Break is the best time to get there.</p></div>
<div class="news"><h3>December 4, 2026 — Pictures in every lesson, My notebook and Ask a question</h3><ul>
 <li>Every Learn it first lesson now has pictures: the big idea, every way to see it, and the worked example. Under each picture, a <b>👀 What you're seeing</b> line tells you what to look at.</li>
 <li><b>📝 My notes</b> in every lesson: write it in your own words. Notes save as you type and live in <b>📒 My notebook</b> on the home screen.</li>
 <li><b>❓ Ask a question</b> in every lesson (and in your notebook): it goes to Dad or Mom with the screen you were on. Their answer shows up in the lesson and in your notebook.</li>
 <li>The no-skip rule is the same. Notes hide during the quick check, and come right back after.</li></ul>
 <p><b>Why:</b> Dad and Mom saw that reading the lesson is hard without seeing it, so now you can see it. And when something doesn't click, you can ask right there.</p></div>
<div class="news"><h3>December 4, 2026 — Your player code</h3><ul>
 <li>On the family website, type your <b>player code</b> once on each computer or tablet. Your Spotlight Gems, missions, lessons and games follow you to every house.</li>
 <li>The ☁ button in the corner shows when your progress is saved. Tap it to change where you are playing.</li>
 <li>If you play somewhere with no internet, it saves on that device and catches up next time. Nothing gets lost.</li></ul>
 <p><b>Why:</b> So you can keep going at Mom's house and Dad's house without starting over.</p></div>
<div class="news"><h3>December 3, 2026 — Learn it first</h3><ul>
 <li>Before a mission on a skill you haven't shown yet, a lesson opens first. Pick <b>📘 Teach me</b> for the full lesson, or <b>⚡ I know it</b> to take a quick check and go straight in.</li>
 <li>Every lesson has the big idea, key words, three different ways to see it (like area as cut-and-slide AND as half a box), the trap most people fall into, one problem worked out step by step, and why it matters now, later in school and in real life.</li>
 <li>All 27 of your skills have a lesson. Every wing has a <b>📘 Learn it first</b> row so you can open any lesson any time, and your first pass on each one pays 10 gems.</li>
 <li>Missed two or more in a mission? <b>Review the lesson</b> is right on the results screen.</li>
 <li>No skipping: miss the quick check and the full lesson comes first. Miss it again after the lesson and that skill waits for a lesson with Dad or Mom.</li></ul>
 <p><b>Why:</b> Dad wanted the lesson ready before the practice, so home time goes to doing the work instead of re-teaching the class.</p></div>
<div class="news"><h3>December 3, 2026 — Science follows the real class calendar</h3><ul>
 <li>Science gem bonuses now match the official 6th-grade pacing calendar. Energy and waves (Unit 5) stay in class now for ×1.5 through December. Matter and forces are review.</li>
 <li>Next up: Earth's spheres and rocks (Jan 5), then organisms and cells (Jan 25), ecosystems (Feb 16), sun, Earth and moon (Mar 24) and resources (Apr 29). Those pay ×2 until class gets there.</li>
 <li>Waves stay at ×1.5 too: the calendar finished them in November, but her wave quiz is due Dec 4, so we follow her real class.</li></ul>
 <p><b>Why:</b> Star's teacher shared the pacing calendar, so the bonuses reward what class is really doing, not a guess.</p></div>
<div class="news"><h3>December 3, 2026 — World Tour</h3><ul>
 <li><b>World Tour</b> is the Social Studies wing's big game: tap the map by latitude and longitude, sort U.S. vs Canada facts, economies and governments, and get a head start on Latin America.</li>
 <li>Now every wing has a featured game: Pebble's Atelier, The Script Doctor, World Tour and Energy Detective.</li></ul>
 <p><b>Why:</b> Dad wanted every subject to have a game as good as Energy Detective.</p></div>
<div class="news"><h3>December 3, 2026 — The Script Doctor</h3><ul>
 <li><b>The Script Doctor</b> is the English wing's big game: Evidence Spotlight (find the proof, then answer), Word Workshop, Story Mountain, Argument Arena and the ECR Builder, which builds a whole ECR with you step by step.</li>
 <li>Every fixed script puts a poster on your Playbill Wall and earns gems.</li></ul>
 <p><b>Why:</b> You read well. This helps you show it on tests and ECRs, where the points are.</p></div>
<div class="news"><h3>December 3, 2026 — Every science TEKS</h3><ul>
 <li>Your science teacher sent the full list of 6th-grade science standards. Five new Science missions cover the rest: <b>Moonlight and Tides</b> (seasons and tides), <b>Save the Set</b> (resources), <b>Ecosystem Ensemble</b>, <b>Cell Theory Cast</b> and <b>Lab Notebook</b> (tools, data, hypothesis vs theory vs law).</li>
 <li><b>Under the Stage Floor</b> now includes Earth's four spheres.</li></ul>
 <p><b>Why:</b> Dad wants every standard covered, not just this unit's.</p></div>
<div class="news"><h3>December 3, 2026 — Pebble's Atelier</h3><ul>
 <li><b>Pebble's Atelier</b> is the Math wing's big game: five workshop rooms (equations, integers, ratios, area, order of operations), each with learn cards, a hands-on tool and three levels of customer orders.</li>
 <li>Every star sews an outfit for the Runway, and every finished set earns gems.</li></ul>
 <p><b>Why:</b> Dad wants every wing to have a real game like Energy Detective. Math is first because equations are what you're learning now.</p></div>
<div class="news"><h3>December 3, 2026 — Spend your gems</h3><ul>
 <li><b>The Spotlight Collection:</b> 8 new looks in Starstitch Studio that only exist here: a star tiara, a stage top hat, a masquerade mask, a velvet curtain cape and more. Tap a locked look, then tap again to buy it.</li>
 <li><b>Prize Booth:</b> trade gems for real rewards, like picking movie night or a manga from your wishlist. Ask, and Dad or Mom gives it to you.</li>
 <li>Backstage is now just Starstitch Studio. Energy Detective lives in the Science wing as its featured game.</li></ul>
 <p><b>Why:</b> Dad wanted your gems to buy things you care about, in the game and in real life.</p></div>
<div class="news"><h3>December 3, 2026 — Spotlight HQ opens</h3><ul>
 <li>Your own home base, like a theater: four wings for <b>Math, English, Social Studies and Science</b>, built from the 6th-grade TEKS and what your classes are on right now.</li>
 <li><b>Energy Detective</b> lives in the Science wing, and <b>Starstitch Studio</b> is backstage.</li>
 <li><b>Spotlight Gems:</b> every right answer earns gems. Skills your class hasn't taught yet pay double, and skills your class is on right now pay 1.5×.</li>
 <li><b>Today's show:</b> three missions a day (math, English, and science or social studies). Clear all three for a 100-gem Spotlight Day bonus.</li>
 <li><b>Script Room:</b> reading missions where you tap the sentence that proves your answer before you pick it. Great practice for ECRs.</li>
 <li>Every answer explains itself, right or wrong. Three misses and the curtain comes down, but you keep your gems. Clear a mission twice and it levels up.</li>
 </ul>
 <p><b>Why:</b> Dad wanted you to have the same kind of HQ your brother has, with all your subjects in one place and practice that feels like a game.</p></div>`;
function showInfo(v){
  const B=$('#infoBody');const w=HQ.wallet();
  if(v==='worlds'&&window.HQ_WORLDS){B.innerHTML=HQ_WORLDS.kidHtml();HQ_WORLDS.wireKid(B,()=>{const y=scrollY;showInfo('worlds');scrollTo(0,y)});show('info');return}
  if(v==='journal'&&window.HQ_JOURNAL){B.innerHTML=HQ_JOURNAL.kidHtml();HQ_JOURNAL.wireKid(B,()=>showInfo('journal'));show('info');return}
  if(v==='notebook'&&window.HQ_NOTEBOOK){B.innerHTML=HQ_NOTEBOOK.kidHtml();HQ_NOTEBOOK.wireKid(B,()=>showInfo('notebook'));show('info');return}
  if(v==='teks')B.innerHTML=`<h2>My TEKS map</h2><p class="dim">Everything 6th grade covers this year. Science timing follows the class pacing calendar. Other subjects are our best guess until those teachers share their plans.</p>`+
    WINGS.map(s=>`<div class="panel"><h3 style="color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Gems</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div></div>`).join('');
  if(v==='news')B.innerHTML=`<h2>What's new</h2><div class="panel">${NEWS}</div>`;
  if(v==='parent'){const played=Object.values(w.missions).reduce((a,r)=>a+r.plays,0),clears=Object.values(w.missions).reduce((a,r)=>a+r.clears,0),lost=Object.values(w.missions).reduce((a,r)=>a+(r.lost||0),0);
    const pf=w.proof&&w.proof.n?Math.round(100*w.proof.first/w.proof.n)+'% ('+w.proof.first+' of '+w.proof.n+')':'—';
    B.innerHTML=`<h2>Parent corner</h2>${window.HQ_WORLDS?HQ_WORLDS.parentHtml():''}${window.HQ_JOURNAL?HQ_JOURNAL.parentHtml():''}${window.HQ_NOTEBOOK?HQ_NOTEBOOK.parentHtml():''}
    <div class="panel"><h3>At a glance</h3><div class="scroll"><table><tbody>
     <tr><td>Spotlight Gems now</td><td class="n">${fmt(w.coins)}</td></tr><tr><td>Earned in all / spent</td><td class="n">${fmt(w.earned)} / ${fmt(w.spent)}</td></tr>
     <tr><td>HQ missions played / cleared / curtain came down</td><td class="n">${played} / ${clears} / ${lost}</td></tr>
     <tr><td>Reading: proved it on the first try</td><td class="n">${pf}</td></tr><tr><td>Small hints used</td><td class="n">${w.hints||0}</td></tr>
     <tr><td>Learn it first: lessons passed / taught in full</td><td class="n">${Object.values(w.lessons||{}).filter(x=>x.passed).length} of ${Object.keys(LESSONS).length} / ${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.taught||0),0)}</td></tr>
     <tr><td>Locked for a lesson with you (times locked in all)</td><td class="n">${lockedSkills().map(t=>esc(LESSONS[t].title)).join(', ')||'none'} (${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.locks||0),0)})</td></tr></tbody></table></div>
     <p class="dim">Energy Detective keeps its own detailed report (weak spots, tricky questions) in its Parent corner.</p></div>
    <div class="panel"><h3>Prize Booth requests</h3>${w.prizes.filter(r=>r.st==='asked').map(r=>`<div class="prize"><span><b>${esc(r.nm)}</b><br><span class="dim">${fmt(r.price)} gems · asked ${esc(new Date(r.asked).toLocaleDateString('en-US',{month:'short',day:'numeric'}))}</span></span><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" data-give="${esc(r.k)}">Given</button><button class="btn" data-decline="${esc(r.k)}">Not now (gems back)</button></span></div>`).join('')||'<p class="dim">No requests waiting.</p>'}
     <p class="dim">Prices live in shop.js. Wardrobe items bought: ${w.owned.length} of ${(window.HQ_WARDROBE||[]).length}.</p></div>
    <div class="panel"><h3>Learn it first: parent PIN</h3><p>No skipping: if she misses the quick check, the full lesson comes first. If she misses the check again <b>after</b> the full lesson, that skill locks and tells her to find you. Do the lesson with her (the same lesson is a good script), then type the PIN on that screen to open it. Locked skills also show on the home screen. Each check uses questions she hasn't seen yet.</p>
     <p class="dim">${w.pin?'A PIN is set.':'No PIN yet: set one here so she can\'t set it herself the first time a skill locks.'}</p>
     <div class="tools"><input id="pinOld" type="password" inputmode="numeric" maxlength="8" placeholder="${w.pin?'Current PIN':'New PIN'}" aria-label="${w.pin?'Current PIN':'New PIN'}" style="font:700 18px inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#120818;color:inherit">${w.pin?'<input id="pinNew" type="password" inputmode="numeric" maxlength="8" placeholder="New PIN" aria-label="New PIN" style="font:700 18px inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#120818;color:inherit">':''}<button class="btn pri" id="pinSave">${w.pin?'Change PIN':'Set PIN'}</button><span class="dim" id="pinMsg" role="status"></span></div></div>
    <div class="panel"><h3>How gems work</h3><p>Right answers: math 15, science 20, social studies 20, English 25 (15 if the proof took more than one try). A small hint halves that question. Passing a Learn it first lesson the first time pays 10. Clearing a mission adds 40. Then the TEKS timing multiplies it: review ×1, in class now ×1.5, ahead of class ×2. Energy Detective pays 6 a first-try answer plus 30 for finishing a case.</p>
     <p class="dim">Science timing follows her teacher's official 26-27 pacing calendar. Math, English and Social Studies are estimated from typical 6th-grade pacing and her recent classwork, and get updated when those teachers share their plans.</p></div>
    <div class="panel"><h3>By TEKS</h3>${WINGS.map(s=>`<h3 style="font-size:19px;margin-top:10px;color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Gems</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div>`).join('')}</div>
    <div class="panel"><h3>Latest gems</h3><div class="scroll"><table class="stack"><thead><tr><th>When</th><th>From</th><th>Skill</th><th>Gems</th></tr></thead><tbody>${w.log.slice(-20).reverse().map(e=>`<tr><td>${esc(new Date(e.d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</td><td>${esc(BY[e.src]?BY[e.src].name:e.src==='plan'?'Spotlight Day bonus':e.src==='shop'?'Wardrobe':e.src==='prize'?'Prize Booth':e.src==='journal'?'Curtain Call journal':e.src)}${e.note&&e.note!=='answers'?' · '+esc(e.note):''}</td><td>${e.teks&&HQ.TEKS[e.teks]?esc(HQ.TEKS[e.teks].code):''}</td><td class="n">${e.got<0?'−'+fmt(-e.got):'+'+fmt(e.got)}</td></tr>`).join('')||'<tr><td colspan="4" class="dim">No gems yet.</td></tr>'}</tbody></table></div></div>`}
  {const ps=$('#pinSave');if(ps&&v==='parent')ps.onclick=()=>{const a=$('#pinOld').value.trim(),nw=$('#pinNew'),b=nw?nw.value.trim():a;
    if(PIN.has()&&!PIN.check(a)){$('#pinMsg').textContent='Current PIN is not right.';return}
    if(!/^\d{4,8}$/.test(b)){$('#pinMsg').textContent='Use 4 to 8 digits.';return}PIN.set(b);$('#pinMsg').textContent='Saved.';$('#pinOld').value='';if(nw)nw.value=''}}
  if(v==='prizes'){const P=window.HQ_PRIZES||[],mine=w.prizes.slice().reverse();
    B.innerHTML=`<h2>Prize Booth</h2><p class="dim">Trade gems for real rewards. Ask for one and the gems are set aside until Dad or Mom gives it to you. If they say not right now, you get the gems back.</p>
    <div class="panel"><h3>You have ${fmt(w.coins)} gems</h3>${P.map(p=>`<div class="prize"><span><b>${esc(p.nm)}</b><br><span class="dim">${fmt(p.price)} gems</span></span><button class="btn${w.coins>=p.price?' pri':''}" data-ask="${esc(p.id)}" ${w.coins>=p.price?'':'disabled'}>${w.coins>=p.price?'Ask for it':'Need '+fmt(p.price-w.coins)+' more'}</button></div>`).join('')}<p id="askMsg" role="status"></p></div>
    <div class="panel"><h3>My requests</h3>${mine.length?mine.map(r=>`<div class="prize"><span><b>${esc(r.nm)}</b><br><span class="dim">${esc(new Date(r.asked).toLocaleDateString('en-US',{month:'short',day:'numeric'}))}</span></span><span class="${r.st==='asked'?'pend':'dim'}">${r.st==='asked'?'Waiting for a parent':r.st==='given'?'Given ✓':'Gems returned'}</span></div>`).join(''):'<p class="dim">Nothing yet.</p>'}</div>`;
    let armed='';document.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>{const id=b.dataset.ask;if(armed!==id){armed=id;b.textContent='Tap again to ask';return}
      if(HQ.askPrize(id)){showInfo('prizes');$('#askMsg').textContent='Asked! Show Dad or Mom.'}})}
  if(v==='save'){B.innerHTML=`<h2>Save code</h2>
    <div class="panel"><h3>Take everything to another computer</h3><p>This code holds your Spotlight Gems, HQ missions, Energy Detective progress and your Starstitch Studio closet.</p>
     <textarea id="codeOut" readonly aria-label="Your save code"></textarea><div class="tools"><button class="btn pri" id="copyBtn">Copy</button><span class="dim" id="copyMsg"></span></div></div>
    <div class="panel"><h3>Use a code</h3><p>Paste a Spotlight HQ code here.</p>
     <textarea id="codeIn" aria-label="Paste a code"></textarea><div class="tools"><button class="btn" id="checkBtn">Check code</button><button class="btn pri hidden" id="useBtn">Use this code</button></div><p id="codeMsg" role="status"></p>
     <p class="dim">Old Energy Detective save codes still work inside Energy Detective: open it, then Save code, then Use a code.</p></div>`;
    $('#codeOut').value=HQ.exportCode();
    $('#copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('#codeOut').value);$('#copyMsg').textContent='Copied!'}catch(e){$('#codeOut').select();$('#copyMsg').textContent='Press Ctrl+C to copy.'}};
    let found=null,arm=0;
    $('#checkBtn').onclick=()=>{found=HQ.readCode($('#codeIn').value);arm=0;$('#useBtn').textContent='Use this code';
      if(found.ok){$('#codeMsg').textContent='This code has: '+found.what+'. Using it replaces what is on this computer.';$('#useBtn').classList.remove('hidden')}else{$('#codeMsg').textContent="That code didn't work. Check that you copied all of it.";$('#useBtn').classList.add('hidden')}};
    $('#useBtn').onclick=()=>{if(!found||!found.ok)return;if(Date.now()-arm>4000){arm=Date.now();$('#useBtn').textContent='Press again to replace';return}
      $('#codeMsg').textContent=found.apply()?'Done! Your progress is here now.':'This browser would not save it. Try again.';$('#useBtn').classList.add('hidden');renderTop()}}
  document.querySelectorAll('[data-give]').forEach(b=>b.onclick=()=>{HQ.settlePrize(b.dataset.give,true);showInfo('parent')});
  document.querySelectorAll('[data-decline]').forEach(b=>b.onclick=()=>{HQ.settlePrize(b.dataset.decline,false);showInfo('parent')});
  if(v==='parent'&&window.HQ_NOTEBOOK)HQ_NOTEBOOK.wireParent(B,()=>{const y=window.scrollY;showInfo('parent');const n=document.getElementById('nbParent');window.scrollTo(0,n?n.offsetTop-10:y)});
  show('info')}
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const t=c.closest('table');c.dataset.l=t&&t.rows[0]&&t.rows[0].cells[i]?t.rows[0].cells[i].textContent:''}}).observe(document.body,{childList:true,subtree:true});

drawScene();
if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),lessons:LESSONS,kid:'Star',he:'she',open:t=>openLesson(t,null,false)});
if(window.HQ_WORLDS)HQ_WORLDS.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w)});
if(window.HQ_JOURNAL)HQ_JOURNAL.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),grant:(n,s,note)=>HQ.grant(n,s,note),pop:(n,id,x)=>HQ.pop(n,id,x)});
const start=(location.hash||'').slice(1);
if(['teks','parent','news','save','prizes','notebook','journal','worlds'].includes(start))showInfo(start);else goHome();
window.addEventListener('hashchange',()=>{const h=(location.hash||'').slice(1);if(['teks','parent','news','save','prizes','notebook','journal','worlds'].includes(h))showInfo(h);else if(!h)goHome()});
window.__hq={mission:id=>BY[id],onBreak,monthsUntil,PIN,lockedSkills,needLesson,openLesson,lessonRec,LESSONS,launch,openWing,GEN,build,startMission,answer:i=>answer(i),proof:(s)=>{const b=$(`#passage [data-s="${s}"]`);proof(s,b)},get R(){return R},planIds,clearedToday,finish:(c)=>finish(c)};
}
