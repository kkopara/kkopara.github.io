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

Object.assign(window.HQ_PASSAGES,window.HQ_LIBRARY_PASSAGES||{});if(window.HQ_SPACE_BANK)window.HQ_BANKS.space=window.HQ_SPACE_BANK;
Object.assign(window.HQ_PASSAGES,window.HQ_TEST_PASSAGES||{});Object.assign(window.HQ_BANKS,window.HQ_TX_BANKS||{});
const LABRUN=window.HQ_LABRUN;if(LABRUN)Object.assign(window.HQ_BANKS,LABRUN.banks());
const M=window.HQ_MISSIONS.concat(window.HQ_LIBRARY||[],window.HQ_FOCUS_MISSIONS||[],window.HQ_LAB_MISSIONS||[],LABRUN?LABRUN.quizMissions():[]),BY={};M.forEach(m=>BY[m.id]=m);
const FOCUS=new Set(M.filter(m=>m.focus).map(m=>m.id).concat(window.HQ_FOCUS_EXTRA||[]));
const isFocus=m=>!!(m&&FOCUS.has(m.id));
const SUB={math:{name:'Math',col:'var(--math)',ic:'×'},read:{name:'Reading',col:'var(--read)',ic:'Aa'},sci:{name:'Science',col:'var(--sci)',ic:'⚡'},ss:{name:'Texas',col:'var(--ss)',ic:'★'},lab:{name:'Labs',col:'var(--lab)',ic:'≈'},lib:{name:'Survival Library',col:'var(--lib)',ic:'📖'}};
const SHELVES=window.HQ_SHELVES||[];
function shelfOpen(lv){if(lv<=1)return true;const below=M.filter(m=>m.shelf===lv-1);return below.length>0&&below.every(m=>rec(m.id).clears>0)}
function locked(m){return!!(m&&m.shelf&&!shelfOpen(m.shelf))}
function topShelf(){let lv=1;for(const s of SHELVES)if(shelfOpen(s.lv))lv=s.lv;return lv}
function wingMissions(sub){return sub==='lib'?M.filter(m=>m.shelf):M.filter(m=>m.sub===sub&&!m.shelf&&!m.hide)}
const PAY={math:15,sci:20,read:25,ss:20,clear:40,lesson:10};
const STRIKES=3;

function chaseSave(){try{return JSON.parse(localStorage.getItem('sc-save'))||null}catch(e){return null}}
function stars(n){return'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>'}
function tag(id){const t=HQ.timing(id);return`<span class="tag ${t}">${HQ.LABEL[t]}${t==='review'?'':' ×'+HQ.mult(id)}</span>`}
function rec(id){const w=HQ.wallet();return w.missions[id]||{plays:0,clears:0,best:0,lost:0,lastClear:''}}
function clearedToday(id){
  const m=BY[id],w=HQ.wallet(),d=today();
  if(m&&m.kind==='game')return w.log.some(e=>e.src===id&&e.note==='finished'&&dayOf(e.d)===d);
  return(w.missions[id]&&w.missions[id].lastClear)===d}
function speak(t){try{if(window.SV)SV.say(t)}catch(e){}}
function stopSpeak(){try{if(window.SV)SV.stop()}catch(e){}}

function renderTop(){
  $('#coinTxt').textContent=fmt(HQ.coins());
  const sc=chaseSave();
  if(sc){if(sc.team)$('#teamName').textContent=String(sc.team).slice(0,18);
    const e=(sc.up&&+sc.up.engine)||0;$('#speedTxt').textContent='Truck speed: level '+(e+1)+' of 4'}
  else $('#speedTxt').textContent='Truck speed: level 1 of 4';
}

const VIEWS=['home','wing','mission','results','info','lab','lesson'];
function show(v){stopSpeak();if(v!=='lab'&&LABRUN)LABRUN.stop();if(v!=='lesson'&&window.HQ_LESSON)HQ_LESSON.close();VIEWS.forEach(x=>$('#'+x).classList.toggle('hidden',x!==v));window.scrollTo(0,0);renderTop();
  // back button locked in the top bar: Leave mission while playing, HQ everywhere else
  const tb=$('#topBack');if(tb){tb.classList.toggle('hidden',v==='home');tb.textContent=v==='mission'?'◀ Leave mission':v==='lab'?'◀ Labs':v==='lesson'?'◀ Leave lesson':'◀ HQ'}}
$('#topBack').addEventListener('click',()=>{if(!$('#mission').classList.contains('hidden'))$('#quitBtn').click();else if(!$('#lab').classList.contains('hidden'))openWing('lab');else if(!$('#lesson').classList.contains('hidden'))leaveLesson();else goHome()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;const v=b.dataset.view;
  if(v==='home')goHome();else if(['teks','parent','news','save','notebook'].includes(v))showInfo(v)});
$('#logoBtn').addEventListener('click',goHome);
{const g=$('#guideBtn');if(g)g.addEventListener('click',()=>{if(window.FG)FG.openList()})}
function goHome(){renderPlan();renderWings();show('home');if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.badge()}

function drawScene(){
  const wheat=Array.from({length:46},(_,i)=>{const x=i*18+4,h=10+((i*37)%14);return`<path d="M${x} 452 q3 -${h} 1 -${h+8}" stroke="#c9a14a" stroke-width="2" fill="none" opacity=".55"/>`}).join('');
  $('#scene').innerHTML=`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Storm HQ at dusk">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22364a"/><stop offset=".55" stop-color="#4b5f6e"/><stop offset=".8" stop-color="#d58a4a"/><stop offset="1" stop-color="#f0b46a"/></linearGradient>
  <linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c8193"/><stop offset="1" stop-color="#2a3a4a"/></linearGradient>
  <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b6a35"/><stop offset="1" stop-color="#3b3d22"/></linearGradient>
  <linearGradient id="rain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6f80" stop-opacity=".85"/><stop offset="1" stop-color="#5d6f80" stop-opacity="0"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#sky)"/>
  <g><ellipse cx="560" cy="88" rx="250" ry="40" fill="#8b9caa"/><ellipse cx="520" cy="78" rx="170" ry="30" fill="#a4b3bf"/>
   <path d="M380 120 Q560 60 760 125 L760 230 Q600 250 400 228 Z" fill="url(#cl)"/>
   <ellipse cx="560" cy="232" rx="170" ry="26" fill="#2b3946"/>
   <path d="M520 250 h70 l-8 22 h-54 z" fill="#25313c"/>
   <path d="M548 270 q8 40 2 82 q-4 14 2 26 h6 q-2 -14 4 -28 q6 -44 4 -80 z" fill="#3c4955" opacity=".9"/>
   <path d="M640 250 L700 250 L760 420 L600 420 Z" fill="url(#rain)"/>
   <path class="bolt" d="M455 236 l-18 44 h16 l-14 40 l34 -52 h-16 l14 -32 z" fill="#ffe27a"/></g>
  <path d="M0 400 Q200 380 400 398 T800 392 V500 H0 Z" fill="url(#gr)"/>${wheat}
  <path d="M0 470 Q400 440 800 462 V500 H0 Z" fill="#2a2c1a"/>
  <rect x="0" y="456" width="800" height="16" fill="#3a3a3a"/><path d="M0 464 H800" stroke="#e9d27a" stroke-width="2" stroke-dasharray="18 16"/>
  <g transform="translate(70 300)"><rect x="0" y="40" width="230" height="110" rx="6" fill="#d7dde2"/><rect x="0" y="40" width="230" height="16" fill="#9aa7b3"/>
   <rect x="16" y="70" width="40" height="30" rx="3" fill="#ffd27a"/><rect x="66" y="70" width="40" height="30" rx="3" fill="#ffd27a"/><rect x="150" y="80" width="44" height="70" rx="3" fill="#56697a"/>
   <rect x="120" y="66" width="20" height="10" rx="2" fill="#ff7a1a"/>
   <rect x="20" y="114" width="110" height="22" rx="4" fill="#1b3043"/><rect x="28" y="121" width="94" height="8" rx="2" fill="#ffc83d"/>
   <rect x="182" y="-30" width="10" height="72" fill="#7d8b97"/><circle cx="187" cy="-42" r="26" fill="#eef2f5"/><path d="M161 -42 a26 26 0 0 0 52 0 z" fill="#c9d2d9"/>
   <path d="M40 40 V0 M40 4 l-14 -10 M40 4 l14 -10" stroke="#8796a3" stroke-width="3" fill="none"/></g>
  <g transform="translate(360 404)"><rect x="0" y="12" width="150" height="40" rx="8" fill="#ff7a1a"/><path d="M120 12 h22 l18 22 v18 h-40 z" fill="#ff8f3a"/><path d="M126 16 h14 l12 16 h-26 z" fill="#9fd0ff"/>
   <rect x="0" y="30" width="150" height="6" fill="#fff" opacity=".85"/><rect x="20" y="2" width="70" height="10" rx="3" fill="#3b4b59"/><ellipse cx="55" cy="0" rx="16" ry="6" fill="#dfe6ea"/>
   <circle cx="34" cy="54" r="12" fill="#1c1c1c"/><circle cx="34" cy="54" r="5" fill="#888"/><circle cx="128" cy="54" r="12" fill="#1c1c1c"/><circle cx="128" cy="54" r="5" fill="#888"/></g>
  </svg>`;
}

function onBreak(d){d=d||new Date();const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  return(window.HQ_BREAKS||[]).find(b=>k>=b.from&&k<=b.to)||null}
function monthsUntil(teks,d){const t=HQ.TEKS[teks];if(!t)return 99;const m=((d||new Date()).getMonth()+5)%12;return t.when[0]-m}
function planIds(d){
  d=d||new Date();const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const r=seeded(k+'zeke');const out=[];const brk=onBreak(d);
  // third slot: science and Texas take turns by day. On a school break: one from every wing,
  // aimed at what class starts next (Dad, Dec 4, 2026).
  const subs=brk?['math','read','sci','ss']:['math','read',d.getDate()%2?'sci':'ss'];
  for(const sub of subs){
    const list=M.filter(m=>m.sub===sub&&m.kind!=='soon'&&!locked(m)&&!m.hide);
    // favour his focus skills (from his grades), what his class is on now or soon, and what he has played least
    const weighted=[];list.forEach(m=>{const t=HQ.timing(m.teks,d),soon=t==='ahead'&&monthsUntil(m.teks,d)<=2;
      const w=brk?((soon?12:t==='now'?5:t==='ahead'?2:1)+(t==='review'?0:Math.max(0,3-rec(m.id).clears))):((t==='now'?4:t==='ahead'?3:1)+Math.max(0,3-rec(m.id).clears))+(isFocus(m)?6:0);for(let i=0;i<w;i++)weighted.push(m.id)});
    out.push(weighted[Math.floor(r()*weighted.length)])}
  return out}
function todayPlan(){const w=HQ.wallet(),t=today();
  if(w.plan.d===t&&w.plan.ids.length&&w.plan.ids.every(id=>BY[id]&&!BY[id].hide))return w.plan.ids.slice();
  const ids=planIds();w.plan={d:t,ids,done:[],bonus:false};HQ.saveWallet(w);return ids}
function renderPlan(){
  {const lk=lockedSkills(),el=$('#lockNote');if(el){el.classList.toggle('hidden',!lk.length);el.innerHTML=lk.length?`<b>🔒 Waiting for Mom or Dad:</b> ${lk.map(t=>`<button class="lzchip tricky" data-lesson="${esc(t)}">${esc(LESSONS[t].title)}</button>`).join(' ')}<br><span class="dim">These need a lesson together. A parent opens them with the parent PIN.</span>`:''}}
  const ids=todayPlan();
  const brk=onBreak();
  $('#planList').innerHTML=(brk?`<p class="dim" id="breakNote">❄️ <b>${esc(brk.name)} head start:</b> one mission from every wing, aimed at what class starts next. Walk back in already knowing it.</p>`:'')+ids.map(id=>{const m=BY[id],done=clearedToday(id),s=SUB[m.sub];
    return`<button class="ticket${done?' done':''}" data-start="${esc(id)}"><span class="ic" style="background:${s.col}">${s.ic}</span>
    <span><b>${esc(m.name)}</b><small>${isFocus(m)?'🎯 Focus · ':''}${s.name} · ${esc(HQ.TEKS[m.teks].code)} ${done?'· Cleared today ✓':''}</small></span>
    <span class="pay">${HQ.LABEL[HQ.timing(m.teks)]}${HQ.mult(m.teks)>1?'<br>×'+HQ.mult(m.teks)+' coins':''}</span></button>`}).join('');
  const all=ids.every(clearedToday);
  let w=HQ.wallet();
  if(all&&!(w.plan.d===today()&&w.plan.bonus)){HQ.grant(100,'plan','Storm Day bonus');w=HQ.wallet();w.plan={d:today(),ids,done:ids,bonus:true};HQ.saveWallet(w);HQ.pop(100,'','Storm Day bonus!')}
  const got=w.plan.d===today()&&w.plan.bonus;
  $('#bonusBox').className='bonus'+(got?' got':'');
  $('#bonusBox').innerHTML=got?'<span>Storm Day bonus earned today ✓</span><span>+100 coins</span>':`<span>Storm Day bonus: clear all ${ids.length===4?'four':'three'}</span><span>${ids.filter(clearedToday).length} of ${ids.length} · +100 coins</span>`;
  renderTop()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)launch(b.dataset.start)});

function renderWings(){
  $('#wings').innerHTML=['math','read','sci','ss','lab','lib'].map(sub=>{const s=SUB[sub],list=wingMissions(sub);
    const cleared=list.filter(m=>m.kind==='game'?HQ.wallet().log.some(e=>e.src===m.id&&e.note==='finished'):rec(m.id).clears>0).length;
    const now=list.filter(m=>HQ.timing(m.teks)==='now').length,foc=list.filter(isFocus).length;
    return`<button class="wing" data-wing="${sub}" style="border-top:6px solid ${s.col}"><h3>${s.name}</h3>
     <span class="meta">${sub==='lab'?`${list.length} simulations · ${LABRUN?list.reduce((a,m)=>a+LABRUN.done(m),0):0} of ${LABRUN?list.reduce((a,m)=>a+LABRUN.total(m),0):0} goals`:sub==='lib'?`True disaster stories · ${cleared} of ${list.length} read · ${esc((SHELVES.find(x=>x.lv===topShelf())||{}).name||'')} open`:list.length+' missions · '+cleared+' cleared'+(now?' · '+now+' in class now':'')+(foc?' · 🎯 '+foc+' focus':'')}${sub==='math'?' · Storm Facts cards':''}</span>
     <span class="bar"><i style="width:${list.length?Math.round(100*cleared/list.length):0}%;background:${s.col}"></i></span></button>`}).join('');
  const sc=chaseSave();$('#chaseTxt').textContent=sc?`${sc.truckName||'Your truck'} is ready. Spend Storm Coins on speed and gear, then rescue the town.`:'Spend Storm Coins on speed and gear, then rescue the town.'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wing]');if(b)openWing(b.dataset.wing)});
function card(m){const r=rec(m.id),t=HQ.TEKS[m.teks];
    if(m.kind==='soon')return`<button class="mcard" disabled style="opacity:.75"><b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span><span class="row"><span class="tag">Coming next</span><span class="tag">${esc(t.code)}</span></span></button>`;
    if(locked(m))return`<button class="mcard" disabled style="opacity:.6"><b>🔒 ${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span><span class="lockline">Clear every story on the shelf above to open it.</span></button>`;
    return`<button class="mcard" data-start="${esc(m.id)}"><b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span>
     <span class="row">${needLesson(m.teks)==='locked'&&LESSON_KINDS.includes(m.kind)?'<span class="tag" style="color:var(--yel)">🔒 Lesson with a parent</span>':''}${isFocus(m)?'<span class="tag focus">🎯 Focus</span>':''}<span class="tag">${esc(t.code)}</span>${tag(m.teks)}${m.pay?`<span class="tag">${m.pay} a right answer</span>`:''}${m.kind!=='game'&&r.best?`<span class="stars">${stars(r.best)}</span>`:''}</span>
     <span class="dim" style="font-size:14px">${m.kind==='sim'&&LABRUN?`${LABRUN.done(m)} of ${LABRUN.total(m)} lab goals${LABRUN.done(m)===LABRUN.total(m)?' ✓':''}`:m.kind==='game'?esc(m.pay):r.plays?`Played ${r.plays} · cleared ${r.clears}`:'New'}</span></button>`}
function openWing(sub){
  const s=SUB[sub],list=wingMissions(sub);
  if(sub==='lib'){$('#wingLessons').classList.add('hidden');$('#wingTitle').textContent=s.name;$('#wingTitle').style.color=s.col;
    $('#wingSub').textContent='True stories of real disasters and the people who lived through them. Prove each answer with the story. Higher shelves are harder and pay more.';
    $('#wingList').innerHTML=SHELVES.map(sh=>`<div class="shelf" style="grid-column:1/-1"><h3>${esc(sh.name)}${shelfOpen(sh.lv)?'':' 🔒'}</h3><p class="dim" style="margin:4px 0 0">${esc(sh.blurb)}</p><div class="mlist">${list.filter(m=>m.shelf===sh.lv).map(card).join('')}</div></div>`).join('');
    show('wing');return}
  $('#wingTitle').textContent=s.name;$('#wingTitle').style.color=s.col;
  {const lz=lessonChips(sub),el=$('#wingLessons');el.innerHTML=lz;el.classList.toggle('hidden',!lz)}
  $('#wingSub').textContent=sub==='lab'?'Real simulations: mix, build, roll and splash. Each lab has goals that pay coins and a quick lab check at the end.':sub==='ss'?'Texas regions, where people live and why, and map skills. 🎯 Focus missions are the ones your grades say to practice most.':sub==='math'?'Storm Facts cards live here now. Skills ahead of your class pay double, skills your class is on now pay 1.5×. 🎯 marks the ones to practice most.':'Skills ahead of your class pay double. Skills your class is on now pay 1.5×. 🎯 marks the ones to practice most.';
  // focus missions first, then the rest in their usual order
  $('#wingList').innerHTML=list.slice().sort((a,b)=>(a.id==='facts'?-2:isFocus(a)?-1:0)-(b.id==='facts'?-2:isFocus(b)?-1:0)).map(card).join('');
  show('wing')}

function launch(id,noLesson){const m=BY[id];if(!m||m.kind==='soon'||locked(m))return;
  if(!noLesson&&LESSON_KINDS.includes(m.kind)){const need=needLesson(m.teks);if(need){openLesson(m.teks,id,need==='refresh');return}}
  if(m.kind==='game'){location.href=m.page;return}
  if(m.kind==='sim'){openLab(id);return}
  startMission(id)}
function openLab(id){const m=BY[id];if(!m||!LABRUN)return;show('lab');
  LABRUN.open(m,{root:$('#labBody'),speak,startMission,renderTop})}

const LESSONS=window.HQ_LESSONS||{},LESSON_KINDS=['math','sci','read','verb','game'];
const LESSON_EXTRA={read:['r4.6','r4.3']};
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
  HQ.saveWallet(w); // quick-check answers stay out of the skill stats, so the dashboard shows mission work only
  if(first){const g=HQ.earn(PAY.lesson,teks,'lesson','lesson passed');if(g)setTimeout(()=>HQ.pop(g,teks,'lesson learned'),300)}}
function pinHash(v){let h=2166136261;for(const ch of 'zhq:'+v){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
const PIN={has:()=>!!HQ.wallet().pin,check:v=>HQ.wallet().pin===pinHash(v),set:v=>{const w=HQ.wallet();w.pin=pinHash(v);HQ.saveWallet(w)}};
function lockedSkills(){const w=HQ.wallet();return Object.keys(w.lessons||{}).filter(t=>w.lessons[t].locked&&LESSONS[t])}
function leaveLesson(){const sub=LZ&&LZ.sub;LZ=null;if(window.HQ_LESSON)HQ_LESSON.close();if(sub&&SUB[sub])openWing(sub);else goHome()}
function lessonChips(sub){const ids=[];wingMissions(sub).forEach(m=>{if(LESSON_KINDS.includes(m.kind)&&LESSONS[m.teks]&&!ids.includes(m.teks))ids.push(m.teks)});
  (LESSON_EXTRA[sub]||[]).forEach(t=>{if(LESSONS[t]&&!ids.includes(t))ids.push(t)});
  if(!ids.length)return'';
  return`<h3>📘 Learn it first</h3><p class="dim">Each lesson teaches the idea, shows it a few different ways, and says where you'll use it. Pass its quick check and the missions open straight up.</p><div class="lzchips">${ids.map(t=>{const r=lessonRec(t),n=needLesson(t);
    return`<button class="lzchip ${n==='locked'?'tricky':r&&r.passed?(n==='refresh'?'tricky':'ok'):''}" data-lesson="${esc(t)}">${n==='locked'?'🔒 ':r&&r.passed?(n==='refresh'?'↻ ':'✓ '):''}${esc(LESSONS[t].title)}</button>`}).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lesson]');if(b)openLesson(b.dataset.lesson,b.dataset.mission||null,false)});

function opts(ans,cands,f){const set=[];const add=v=>{if(v==null)return;const k=f?f(v):String(v);if(!set.includes(k)&&set.length<4)set.push(k)};
  add(ans);for(const c of cands)add(c);let g=1;while(set.length<4&&g<40){add(typeof ans==='number'?ans+g*(g%2?1:-1)*(ans>50?10:1):null);g++}
  return set}
function mc(q,ans,cands,teks,why,f,art){const k=f?f(ans):String(ans);const c=opts(ans,cands,f);return{q,c,a:0,teks,why,art,key:k}}
const GEN={
  place(lv){
    const t=pick(['value','round','compare']);
    if(t==='value'){let n,s,pos,d;do{n=ri(10**(3+lv),10**(4+lv)-1);s=String(n);pos=ri(0,s.length-1);d=s[pos]}while(d==='0'||s.split(d).length!==2);
      const p=s.length-1-pos,v=+d*10**p;
      return mc(`In ${fmt(n)}, what is the value of the ${d}?`,v,[+d*10**(p+1),p>0?+d*10**(p-1):+d*10**(p+2),+d],'m4.2',`The ${d} is in the ${['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'][p]} place, so it is worth ${fmt(v)}.`,fmt)}
    if(t==='round'){const n=ri(10**(2+lv),10**(3+lv)-1),place=pick(lv>1?[100,1000]:[10,100]);const r=Math.round(n/place)*place,down=Math.floor(n/place)*place,up=Math.ceil(n/place)*place;
      return mc(`The radar says the storm is ${fmt(n)} meters away. Round to the nearest ${fmt(place)}.`,r,[r===down?up:down,Math.round(n/(place*10))*place*10,Math.round(n/(place/10||1))*(place/10||1)],'m4.2',`Look at the digit to the right of the ${fmt(place)}s place: 5 or more rounds up, 4 or less rounds down. ${fmt(n)} rounds to ${fmt(r)}.`,fmt)}
    const base=ri(10**(2+lv),10**(3+lv)-1);const arr=shuffle([base,base+ri(1,9)*10**(lv),base-ri(1,9)*10**(lv-1>0?lv-1:0),+String(base).split('').reverse().join('')]).filter((v,i,a)=>v>0&&a.indexOf(v)===i);
    const mx=Math.max(...arr);return mc('Which storm is farthest away (the greatest number of meters)?',mx,arr.filter(v=>v!==mx),'m4.2',`Compare from the left: the biggest place value wins. ${fmt(mx)} is the greatest.`,v=>fmt(v)+' m')},
  mult(lv){let a,b;if(lv===1){a=ri(12,99);b=ri(3,9)}else if(lv===2){a=ri(120,4999);b=ri(3,9)}else{a=ri(12,89);b=ri(12,49)}
    const p=a*b,ctx=pick([`The truck burns ${a} ounces of fuel each mile. How many ounces for ${b} miles?`,`Each storm kit has ${a} supplies. How many supplies are in ${b} kits?`,`A radar scan takes ${a} seconds. How many seconds do ${b} scans take?`]);
    return mc(ctx+` (${fmt(a)} × ${fmt(b)})`,p,[p+10,p-10>0?p-10:p+100,a*(b+1),a*(b-1),p+100],'m4.4d',`${fmt(a)} × ${fmt(b)} = ${fmt(p)}. Break it apart: ${b<10?`${fmt(a)} × ${b} by place value`:`${a} × ${Math.floor(b/10)*10} + ${a} × ${b%10}`}.`,fmt)},
  word(lv){const t=pick(['speed','share','trips','teams','kits']);
    if(t==='speed'){const s=ri(4,9)*10+ri(0,9),h=ri(3,lv+6);return mc(`The chase truck drives ${s} miles each hour. How far does it go in ${h} hours?`,s*h,[s+h,s*(h-1),s*h+10],'m4.4h',`Miles each hour × hours: ${s} × ${h} = ${s*h} miles.`,v=>fmt(v)+' miles')}
    if(t==='share'){const k=ri(3,lv+6),q=ri(6,12+lv*6);return mc(`${k*q} sandbags are shared equally among ${k} shelters. How many sandbags does each shelter get?`,q,[q+1,q-1,k*q-k,k],'m4.4h',`Share equally means divide: ${k*q} ÷ ${k} = ${q}.`,v=>fmt(v))}
    if(t==='trips'){const v=ri(4,8),n=v*ri(2,5)+ri(1,v-1),need=Math.ceil(n/v);return mc(`The rescue van holds ${v} kids. ${n} kids need a ride to the shelter. How many trips does the van need?`,need,[need-1,n%v,need+1],'m4.4h',`${n} ÷ ${v} = ${Math.floor(n/v)} R${n%v}. The leftover ${n%v} kids still need a ride, so ${need} trips.`,x=>fmt(x)+' trips')}
    if(t==='teams'){const k=ri(3,6),q=ri(3,8),r=ri(1,k-1),n=k*q+r;return mc(`${n} chasers split into teams of ${k}. How many full teams are there, and how many chasers are left over?`,`${q} teams, ${r} left over`,[`${q+1} teams, 0 left over`,k-r!==r?`${q} teams, ${k-r} left over`:`${q-1} teams, ${r+k} left over`,`${r} teams, ${q} left over`],'m4.4h',`${n} ÷ ${k} = ${q} R${r}: ${q} full teams and ${r} left over.`)}
    const a=ri(6,lv>1?48:24),b=ri(4,lv>1?25:9);return mc(`Each shelter gets ${a} blankets. How many blankets do ${b} shelters need?`,a*b,[a+b,a*b+a,a*b-b],'m4.4h',`${a} × ${b} = ${a*b} blankets.`,v=>fmt(v))},
  frac(lv){const t=pick(lv===1?['equiv','add','compare']:['equiv','add','compare','compare']);
    const bar=(n,d,col)=>{const w=240,cw=w/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${2+i*cw}" y="2" width="${cw}" height="34" fill="${i<n?col:'#0b141c'}" stroke="#a8bccf" stroke-width="2"/>`;return`<svg width="244" height="38" viewBox="0 0 244 38">${s}</svg>`};
    if(t==='equiv'){const d=pick([2,3,4,5]),n=ri(1,d-1),k=pick([2,3,4]);return mc(`Rain gauges: ${n}/${d} = ?/${d*k}`,n*k,[n+k,n*k+1,d*k-n*k===n*k?n*k+2:d*k-n*k,n],'m4.3',`Multiply the top and bottom by the same number: ${n}×${k} / ${d}×${k} = ${n*k}/${d*k}.`,v=>v+'/'+(d*k),`<div>${bar(n,d,'#6fa8ff')}<br>${bar(0,d*k,'#35c2b4')}</div>`)}
    if(t==='add'){const d=pick([4,5,6,8,10,12]),a=ri(1,d-2),b=ri(1,d-a-1);return mc(`The gauge had ${a}/${d} inch of rain. Then ${b}/${d} inch more fell. How much rain in all?`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a+b+1}/${d}`,`${Math.abs(a-b)||1}/${d}`],'m4.3',`Same denominator: add the tops and keep the bottom. ${a}/${d} + ${b}/${d} = ${a+b}/${d}.`,null,bar(a+b,d,'#6fa8ff'))}
    let n1,d1,n2,d2;if(lv===1){d1=d2=pick([4,6,8]);n1=ri(1,d1-1);do{n2=ri(1,d2-1)}while(n2===n1)}else if(lv===2){n1=n2=ri(1,3);d1=pick([4,5,6]);do{d2=pick([3,4,5,6,8])}while(d2===d1||n1>=Math.min(d1,d2))}else{d1=pick([2,4]);d2=8;n1=ri(1,d1-1);do{n2=ri(1,7)}while(n2*d1===n1*d2)}
    const big=n1/d1>n2/d2?`${n1}/${d1}`:`${n2}/${d2}`,small=big===`${n1}/${d1}`?`${n2}/${d2}`:`${n1}/${d1}`;
    return mc(`Which rain gauge has MORE rain: ${n1}/${d1} or ${n2}/${d2}?`,big,[small,'They are the same'],'m4.3',`Picture the bars: ${big} fills more of the gauge.${d1===d2?' Same size pieces, so more pieces is more.':n1===n2?' Same number of pieces, so the bigger pieces (smaller bottom number) win.':''}`,null,`<div>${bar(n1,d1,'#6fa8ff')}<br>${bar(n2,d2,'#35c2b4')}</div>`)},
  area(lv){const l=ri(3,lv*4+5),w=ri(2,lv*2+4);const rect=`<svg width="260" height="160" viewBox="0 0 260 160"><rect x="40" y="20" width="${Math.min(200,l*14)}" height="${Math.min(110,w*14)}" fill="#35c2b4" opacity=".3" stroke="#35c2b4" stroke-width="3"/><text x="${40+Math.min(200,l*14)/2}" y="14" fill="#eef4fb" font-size="15" text-anchor="middle">${l} ft</text><text x="30" y="${20+Math.min(110,w*14)/2+5}" fill="#eef4fb" font-size="15" text-anchor="end">${w} ft</text></svg>`;
    const t=pick(lv===1?['area','perim']:['area','perim','missing']);
    if(t==='area')return mc(`The storm shelter floor is ${l} feet long and ${w} feet wide. What is its area?`,l*w,[2*(l+w),l+w,l*w+l],'m4.5',`Area = length × width = ${l} × ${w} = ${l*w} square feet.`,v=>v+' square feet',rect);
    if(t==='perim')return mc(`How much fence goes all the way around a ${l}-foot by ${w}-foot shelter yard? (perimeter)`,2*(l+w),[l*w,l+w,2*l+w],'m4.5',`Perimeter adds all four sides: ${l}+${w}+${l}+${w} = ${2*(l+w)} feet.`,v=>v+' feet',rect);
    return mc(`A shelter floor has an area of ${l*w} square feet. One side is ${l} feet long. How long is the other side?`,w,[l*w-l,w+1,l],'m4.5',`Area ÷ length = width: ${l*w} ÷ ${l} = ${w} feet.`,v=>v+' feet')}
};

let R=null;
function level(id){const r=rec(id);return Math.min(3,1+Math.floor(r.clears/2))}
function build(m){
  if(m.kind==='math'){const lv=level(m.id),qs=[],seen=new Set();let g=0;while(qs.length<6&&g<60){const q=GEN[m.gen](lv);g++;if(!seen.has(q.q)){seen.add(q.q);qs.push(q)}}return qs.map(q=>shuf(q))}
  if(m.kind==='sci')return shuffle(window.HQ_BANKS[m.bank]).slice(0,6).map(b=>shuf({q:b.q,c:b.c,a:0,teks:m.teks,why:b.why,art:b.map?txMap(b.map):''}));
  if(m.kind==='read')return window.HQ_PASSAGES[m.passage].q.map(q=>Object.assign(shuf({q:q.q,c:q.c,a:0,teks:q.teks,why:''}),{proof:q.proof}));
  if(m.kind==='test')return m.passages.flatMap(pid=>window.HQ_PASSAGES[pid].q.map(q=>Object.assign(shuf({q:q.q,c:q.c,a:0,teks:q.teks,why:''}),{proof:q.proof,passage:pid})));
  if(m.kind==='verb')return verbRound(m);
  return[]}
function regular(v){return{run:'runned',begin:'beginned'}[v]||(v.endsWith('e')?v+'d':v+'ed')}
function verbRound(m){
  const tips=window.HQ_VERB_TIPS||{};
  return shuffle(window.HQ_VERBS||[]).slice(0,8).map(x=>{
    const tense=Math.random()<.5?'past':pick(['present','future']);const ci={past:0,present:1,future:2}[tense],clue=x.c[ci];
    const forms={past:x.past,present:x.s,future:'will '+x.v};const ans=forms[tense];
    const wrong=[];const add=w=>{if(w&&w!==ans&&!wrong.includes(w)&&wrong.length<3)wrong.push(w)};
    if(tense==='past'){add(regular(x.v));add(x.pp);add(x.s);add('will '+x.v)}else{add(x.past);add(tense==='present'?'will '+x.v:x.s);add(regular(x.v));add(x.pp)}
    const sent=x.t.replace('{c}',clue);
    let why=(tips[tense]||'').replace('{c}',clue)+(tense==='past'?` "${x.v}" is irregular: the past tense is "${x.past}", not "${regular(x.v)}".`:'');
    return shuf({q:'Which verb fits? '+sent,c:[ans].concat(wrong),a:0,teks:m.teks,why})})}
function txMap(hl){const T=window.HQ_TX_MAP;if(!T)return'';const k=24,X=lon=>((lon+106.8)*k).toFixed(1),Y=lat=>((36.7-lat)*k).toFixed(1);
  const pts=p=>p.map(([a,b])=>X(a)+','+Y(b)).join(' ');
  const regs=Object.keys(T.regions).map(id=>{const r=T.regions[id];const on=hl==='all'||id===hl;return`<polygon points="${pts(r.poly)}" fill="${on?r.col:'#33475a'}" stroke="#0e1a24" stroke-width="1.5"/>`}).join('');
  return`<svg class="txmap" viewBox="0 0 320 270" width="320" height="270" role="img" aria-label="Map of Texas with one region highlighted">${regs}<polygon points="${pts(T.outline)}" fill="none" stroke="#eef4fb" stroke-width="2.5"/><text x="316" y="226" fill="#9fd0ff" font-size="12" text-anchor="end">Gulf of Mexico</text><g transform="translate(26 236)"><path d="M0 -16 L5 0 L0 -4 L-5 0 Z" fill="#ffc83d"/><text x="0" y="12" fill="#ffc83d" font-size="11" text-anchor="middle">N</text></g></svg>`}
function shuf(q){const order=shuffle(q.c.map((_,i)=>i));return Object.assign({},q,{c:order.map(i=>q.c[i]),a:order.indexOf(q.a)})}
function startMission(id){
  const m=BY[id];R={m,qs:build(m),i:0,right:0,wrong:0,earn:{},proofFirst:0,hints:0,phase:'',tries:0,hint:false,locked:false};
  $('#mTitle').textContent=m.name;show('mission');nextQ()}
$('#quitBtn').addEventListener('click',()=>{if(!R)return;if(R.i===0&&!R.right&&!R.wrong){R=null;goHome();return}finish(false,true)});
function drawTrack(){
  const n=R.qs.length,x=60+(R.i/n)*760,sx=880+R.wrong*40;
  $('#track').innerHTML=`<svg viewBox="0 0 1000 64" preserveAspectRatio="none"><path d="M0 48 H1000" stroke="#3a556e" stroke-width="4" stroke-dasharray="20 14"/>
   <g transform="translate(${x} 22)"><rect x="-34" y="6" width="56" height="18" rx="4" fill="#ff7a1a"/><path d="M22 6 h8 l8 10 v8 h-16 z" fill="#ff8f3a"/><circle cx="-22" cy="26" r="6" fill="#111"/><circle cx="24" cy="26" r="6" fill="#111"/></g>
   <g transform="translate(${sx} 30)" opacity="${Math.max(.15,1-R.wrong*.22)}"><ellipse cx="0" cy="-10" rx="46" ry="14" fill="#5d6f80"/><path d="M-12 0 q6 12 2 30 h8 q-2 -16 6 -30 z" fill="#4b5965"/></g></svg>`;
  if(R.m.kind==='test'){$('#strikes').innerHTML=`<span>Test Day: no strike-outs, finish every question</span><span>${R.i+1>R.qs.length?R.qs.length:R.i+1} of ${R.qs.length}</span>`;return}
  $('#strikes').innerHTML=`<span>Misses</span>${Array.from({length:STRIKES},(_,i)=>`<i class="${i<R.wrong?'on':''}"></i>`).join('')}<span>${R.i+1>R.qs.length?R.qs.length:R.i+1} of ${R.qs.length}</span>`}
function nextQ(){
  if(R.i>=R.qs.length){finish(true);return}
  R.tries=0;R.hint=false;R.locked=false;
  const q=R.qs[R.i],read=R.m.kind==='read'||R.m.kind==='test';
  // Test Day: a stretch break halfway, like a real long test
  if(R.m.kind==='test'&&!R.broke&&R.i===Math.floor(R.qs.length/2)){R.broke=true;R.phase='break';drawTrack();
    $('#playArea').className='play';
    $('#playArea').innerHTML=`<div class="qbox breakbox"><div class="step">Halfway there</div><div class="q">Stretch break! 🌪️</div>
     <p>You finished Part 1: ${R.right} of ${R.i} right so far. Stand up, stretch tall, roll your shoulders, take three slow breaths and get a sip of water.</p>
     <p class="dim">On a long test your brain gets tired, not dumb. A 30-second break helps you read Part 2 as carefully as Part 1.</p>
     <div class="tools"><button class="btn pri" id="nextBtn">Start Part 2 ▶</button></div></div>`;
    $('#nextBtn').onclick=()=>nextQ();$('#nextBtn').focus();return}
  R.phase=read?'proof':'answer';
  drawTrack();
  const P=read?window.HQ_PASSAGES[q.passage||R.m.passage]:null;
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
  if(ok){R.right++;let base=R.m.pay||PAY[sub]||15;if(sub==='read'&&(R.tries>0))base=Math.round(base*.6);if(R.hint)base=Math.round(base/2);R.earn[q.teks]=(R.earn[q.teks]||0)+base;
    $('#fb').className='fb';$('#fb').innerHTML=`<b>Right!</b> +${base} base coins${HQ.mult(q.teks)>1?' ×'+HQ.mult(q.teks):''}.${q.why?' '+esc(q.why):''}`}
  else{R.wrong++;$(`#choices [data-c="${i}"]`).classList.add('wrong');$('#fb').className='fb bad';
    $('#fb').innerHTML=`<b>Not this time.</b> The answer is "${esc(q.c[q.a])}".${q.why?' '+esc(q.why):''}${q.proof?' The proof is sentence '+q.proof.join(' or ')+'.':''}`;
    if(q.proof)q.proof.forEach(p=>{const b=$(`#passage [data-s="${p}"]`);if(b)b.classList.add('yes')})}
  R.log=(R.log||[]);R.log.push({teks:q.teks,ok});
  drawTrack();
  if(R.m.kind!=='test'&&R.wrong>=STRIKES){$('#nextBtn').textContent='See what happened ▶';$('#nextBtn').onclick=()=>finish(false)}
  else if(R.i+1>=R.qs.length){$('#nextBtn').textContent='Finish ▶'}
  $('#nextBtn').classList.remove('hidden');$('#nextBtn').focus()}
function finish(cleared,quit){
  stopSpeak();if(!R)return;const m=R.m,d=today();const shelfBefore=topShelf();
  // Test Day: finishing every question counts; 70% or better clears it (like passing at school)
  const isTest=m.kind==='test',pct=isTest?Math.round(100*R.right/R.qs.length):0;
  if(isTest&&cleared)cleared=pct>=70;
  let total=0;const lines=[];
  const per={};(R.log||[]).forEach(x=>{const p=per[x.teks]||(per[x.teks]={n:0,c:0});p.n++;if(x.ok)p.c++});
  for(const t in per)HQ.tally(t,per[t].n,per[t].c);
  for(const t in R.earn){const got=HQ.earn(R.earn[t],t,m.id,'answers');total+=got;lines.push(`${esc(HQ.TEKS[t].name)}: +${got}${HQ.mult(t)>1?' (×'+HQ.mult(t)+')':''}`)}
  const st=cleared?(isTest?(pct>=90?3:pct>=80?2:1):(R.wrong===0?3:R.wrong===1?2:1)):0;
  if(cleared){const got=HQ.earn(m.clearPay||PAY.clear,m.teks,m.id,'clear');total+=got;lines.push(`Mission cleared: +${got}`)}
  const w=HQ.wallet();const r=w.missions[m.id]||{plays:0,clears:0,best:0,lost:0,lastClear:''};
  r.plays++;if(cleared){r.clears++;r.best=Math.max(r.best,st);r.lastClear=d}else if(!quit)r.lost++;
  w.missions[m.id]=r;
  if(isTest&&!quit){w.tests=w.tests||[];w.tests.push({d:Date.now(),id:m.id,right:R.right,n:R.qs.length,pct});if(w.tests.length>30)w.tests=w.tests.slice(-30)}
  if(m.kind==='read'||isTest){w.proof=w.proof||{n:0,first:0};w.proof.n+=R.qs.slice(0,R.i+1).length;w.proof.first+=R.proofFirst}
  if(R.hints){w.hints=(w.hints||0)+R.hints}
  HQ.saveWallet(w);
  const lv=level(m.id);
  const P=m.shelf?window.HQ_PASSAGES[m.passage]:null,newShelf=m.shelf&&topShelf()>shelfBefore?SHELVES.find(x=>x.lv===topShelf()):null;
  const grade=pct>=90?'A':pct>=80?'B':pct>=70?'C':'below passing';
  const title=isTest&&!quit?`Test score: ${pct}%`:cleared?(st===3?'Perfect chase!':'Storm captured!'):quit?'Mission paused':'The storm got away!';
  const msg=isTest&&!quit?(cleared?`That's a ${grade}. You stayed sharp for the whole test. Try again another day and beat ${pct}%.`:`You finished the whole test, and that matters. 70% passes. Look at the ones you missed, then try it again another day.`):cleared?(lv>1&&r.clears%2===0?`Level up! ${esc(m.name)} gets harder next time (level ${lv}).`:'Clear it again to level up.'):quit?'You kept every coin you earned.':'Three misses and the storm slipped away. You keep the coins you earned. Read the answers, then chase it again!';
  $('#resBody').innerHTML=`<h2 style="color:${cleared?'var(--yel)':'var(--ink)'}">${title}</h2>${cleared?`<div class="big">${stars(st)}</div>`:''}
   <div class="got"><svg class="coin" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="#ffc83d" stroke="#b38600" stroke-width="2"/><path d="M15.5 6 9 15h5l-1.5 7L19 12.5h-5z" fill="#7a5200"/></svg>+${total} Storm Coins</div>
   <p>${R.right} right, ${R.wrong} missed${m.kind==='read'||isTest?` · proved it first try ${R.proofFirst} of ${R.qs.length}`:''}${R.hints?` · ${R.hints} hint${R.hints>1?'s':''}`:''}</p>
   ${lines.length?`<ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}${P&&cleared?`<div class="lesson"><b>Survival lesson:</b> ${esc(P.lesson)}</div>`:''}${newShelf?`<p style="font-size:20px;font-weight:800;color:var(--lib)">📖 New shelf open: ${esc(newShelf.name)}!</p>`:''}<p class="dim">${m.shelf?(cleared?'Story cleared. Read another one from the Survival Library.':msg):msg}</p>
   <div class="acts"><button class="btn pri" id="againBtn">${cleared?'Play again':'Chase it again'}</button><button class="btn" id="homeBtn2">Back to HQ</button>${!quit&&!isTest&&LESSONS[m.teks]&&R.wrong>=2?`<button class="btn" data-lesson="${esc(m.teks)}" data-mission="${esc(m.id)}">📘 Review the lesson</button>`:''}<a class="btn" href="chase/" style="text-decoration:none;display:inline-flex;align-items:center">Spend coins in the Garage</a></div>`;
  const id=m.id;R=null;show('results');
  if(total)HQ.pop(total,'');
  $('#againBtn').onclick=()=>startMission(id);$('#homeBtn2').onclick=goHome;$('#againBtn').focus()}
document.addEventListener('keydown',e=>{
  if($('#mission').classList.contains('hidden')||!R)return;
  if(e.target&&e.target.closest&&e.target.closest('input,textarea,select,[contenteditable]'))return; // typing a code or a note
  if(/^[1-4]$/.test(e.key)){const b=$(`#choices [data-c="${+e.key-1}"]`);if(b&&!b.disabled){e.preventDefault();b.click()}}
  else if(e.key==='Enter'&&!$('#nextBtn').classList.contains('hidden')&&document.activeElement!==$('#nextBtn')){e.preventDefault();$('#nextBtn').click()}});

function teksRows(sub){const w=HQ.wallet();return window.HQ_TEKS.filter(t=>t.sub===sub).map(t=>{const ms=M.filter(m=>m.teks===t.id||(m.kind==='read'&&window.HQ_PASSAGES[m.passage].q.some(q=>q.teks===t.id))||(m.kind==='test'&&m.passages.some(p=>window.HQ_PASSAGES[p].q.some(q=>q.teks===t.id)))).filter(m=>!m.hide);const s=w.teks[t.id];
  return`<tr><td>${esc(t.code)}</td><td>${esc(t.name)}</td><td>${tag(t.id)}</td><td>${ms.length?ms.filter(m=>m.kind!=='soon').map(m=>esc(m.name)).join(', ')||'Lab coming':'<span class="dim">Coming</span>'}</td><td class="n">${s&&s.n?Math.round(100*s.c/s.n)+'% of '+s.n:'—'}</td><td class="n">${s?fmt(s.coins):0}</td></tr>`}).join('')}
const NEWS=`<div class="news"><h3>December 5, 2026 — Storm Center look</h3><ul>
<li>New look made just for this HQ: your subject wings are radar monitors in steel frames, and a green radar sweep runs on the one you are on. Mission cards are dispatch screens.</li></ul>
<p><b>Why:</b> Dad wants every game to have its own look instead of the same buttons everywhere.</p></div>
<div class="news"><h3>December 5, 2026 — Fixes</h3><ul>
<li>Today's plan stays the same all day. Before, clearing a ticket could swap it for a different mission, so the Storm Day bonus kept moving.</li>
<li>Typing your player code during a mission no longer answers the question.</li>
<li>The cloud save no longer gets stuck reloading the home page after playing at both houses.</li><li>Pasting the same Storm Scouts save code again no longer pays its points a second time.</li></ul>
<p><b>Why:</b> the December 5 code review of every game found these.</p></div>
<div class="news"><h3>December 4, 2026 — Step-by-step pictures: see where every number comes from</h3><ul>
  <li>In every <b>Watch me do one</b>, each step now has its own picture. Press <b>Next step</b> and the picture changes to show that step, with arrows from the pieces to what they make.</li>
  <li><b>Multiplying bigger numbers (23 × 14):</b> first the rectangle and what it means, then the split (20 + 3 and 10 + 4), then one hop at a time: 20 × 10, 20 × 4, 3 × 10, 3 × 4. Each hop lights up its box. Last, the four boxes add up to 322.</li>
  <li>The <b>Area model</b> and <b>Partial products</b> ways walk step by step too, and so do the long division, break-apart and partial quotients ways.</li>
  <li>Reading lessons light up the proof words in the passage, one step at a time. Science and social studies build the answer one box at a time.</li>
  <li><b>◀ Step back</b> goes back one step if you want to look again.</li></ul>
  <p><b>Why:</b> Dad saw that you could read 200, 80, 30 and 12 but not see where they came from. Now the picture shows every piece meeting every piece.</p></div>
<div class="news"><h3>December 4, 2026 — Texas history, and a winter break head start</h3><ul>
  <li><b>7 new Texas missions</b>, in the order class will teach them: First Texans, Explorers and Missions, Storm of Revolution, Lone Star Republic, Cattle Drives and Rails, Gusher! and Texas Capitol.</li>
  <li>Every one has a Learn it first lesson with pictures. Same rules: no skip, and a parent unlock if a check is missed after the lesson.</li>
  <li><b>❄️ Winter break (Dec 19 – Jan 4):</b> your daily plan grows to 4 missions, one from every wing, aimed at what class starts next. Spring break works the same way.</li></ul>
  <p><b>Why:</b> Dad wants you a step ahead of class, so when a new unit starts you already know the story. Break is the best time to get there.</p></div>
<div class="news"><h3>December 4, 2026 — Pictures in every lesson, My notebook and Ask a question</h3><ul>
  <li>Every Learn it first lesson now has pictures: the big idea, every way to see it, and the worked example. Under each picture, a <b>👀 What you're seeing</b> line tells you what to look at.</li>
  <li><b>📝 My notes</b> in every lesson: write it in your own words. Notes save as you type and live in <b>📒 My notebook</b> on the home screen.</li>
  <li><b>❓ Ask a question</b> in every lesson (and in your notebook): it goes to Mom or Dad with the screen you were on. Their answer shows up in the lesson and in your notebook.</li>
  <li>The no-skip rule is the same. Notes hide during the quick check, and come right back after.</li></ul>
  <p><b>Why:</b> Dad and Mom saw that reading the lesson is hard without seeing it, so now you can see it. And when something doesn't click, you can ask right there.</p></div>
<div class="news"><h3>December 4, 2026 — Your player code</h3><ul>
 <li>On the family website, type your <b>player code</b> once on each computer or tablet. Your Storm Coins, missions, lessons and games follow you to every house.</li>
 <li>The ☁ button in the corner shows when your progress is saved. Tap it to change where you are playing.</li>
 <li>If you play somewhere with no internet, it saves on that device and catches up next time. Nothing gets lost.</li></ul>
 <p><b>Why:</b> So you can keep going at Mom's house and Dad's house without starting over.</p></div>
<div class="news"><h3>December 3, 2026 — Learn it first</h3><ul>
  <li>Before a mission on a skill you haven't shown yet, a lesson opens first. Pick <b>📘 Teach me</b> for the full lesson, or <b>⚡ I know it</b> to take a quick check and go straight in.</li>
  <li>Every lesson has the big idea, three or four different ways to see it (like an area model AND partial products), one problem worked out step by step, and why it matters now, later in school and in real life.</li>
  <li>Pass a quick check once and that skill's missions open straight up after that. If a skill gets tricky later, it offers a two-minute refresher.</li>
  <li>No skipping. Miss the quick check and the full lesson comes first, then a fresh check with new questions. Miss it again after the lesson and the skill waits for Mom or Dad to do a lesson with you. That's what parents are for.</li>
  <li>Every wing has a <b>📘 Learn it first</b> row so you can open any lesson any time. Your first pass on each lesson pays 10 coins.</li>
  <li>Missed two or more in a mission? <b>Review the lesson</b> is right on the results screen.</li>
  <li>On phones, pages now keep a margin on both sides instead of running to the edge.</li></ul>
  <p><b>Why:</b> Dad wanted the lesson ready before the practice, so home time goes to doing the work instead of re-teaching the class.</p></div>
<div class="news"><h3>December 3, 2026 — Science Labs</h3><ul>
 <li><b>Ten real simulations</b> in the Labs wing, starting with <b>Mixture & Solution Lab</b> (dissolve, filter, magnet, boil it dry, and watch the scale), <b>Circuit Builder</b> (bulbs, switches, buzzers, motors, conductors and insulators), <b>Ramp & Friction</b> (roll the chase truck onto ice, wood, carpet or sand), and the <b>Wave Tank</b> (crests, troughs, slow motion, and a sea wall to break).</li>
 <li><b>Six more:</b> <b>States of Matter</b> (freeze, melt, boil and condense water molecules, lid on or off), <b>Food Web Builder</b> (draw the energy arrows, then make an animal disappear), <b>Plant Growth</b> (two bean pots, light and water, label the parts), <b>Erosion Table</b> (carve a sand hill, build a delta), <b>Moon Phases & Shadows</b>, and the <b>Storm Builder</b> (mix the ingredients for a thunderstorm, a supercell or a tornado).</li>
 <li>Every lab has 5 goals. Each goal pays 25 coins the first time, and finishing all 5 adds a 40-coin bonus. A 5-question <b>Lab check</b> at the end pays coins too.</li></ul>
 <p><b>Why:</b> Captain wanted to see science happen, not just read about it, across physics, chemistry and biology.</p></div>
 <div class="news"><h3>December 3, 2026 — Parent dashboard and a new read-aloud player</h3><ul>
 <li><b>Read-aloud player:</b> every Read aloud and Read it to me button now opens a player at the bottom of the screen with <b>Pause</b>, <b>Stop</b>, volume, speed and a choice of voices. It starts softer than before, and it remembers the voice you pick.</li>
 <li><b>Parent corner dashboard:</b> a quick look at this week vs last week, the skills that need the most work (with a Practice button for each), Storm HQ practice vs his school grades, coins each day and Test Day scores. The full tables are still below it.</li>
 <li><b>◀ HQ</b> is now locked in the top bar next to Storm HQ, so it never scrolls away. In a mission it says <b>◀ Leave mission</b>. Storm Facts keeps its <b>◀ Storm HQ</b> button at the top too.</li></ul>
 <p><b>Why:</b> Dad wanted to see at a glance what is growing and where to focus, and the old read-aloud was too loud with no way to pause it. The back button scrolled out of sight on long pages.</p></div>
 <div class="news"><h3>December 3, 2026 — Focus missions</h3><ul>
 <li><b>Storm Facts moved into the Math wing.</b> Your fact cards are the first thing in Math now. Storm Scouts stays on the home screen.</li>
 <li><b>🎯 Focus missions</b> are the skills to practice most right now. Today's plan picks them more often.</li>
 <li><b>Verb Tense Lab</b> in Reading: read the time clue (last night, every spring, tomorrow) and pick the verb. Tricky ones like blew, froze, caught and threw.</li>
 <li><b>Test Day</b> in Reading: a full-length practice test with two passages and 12 questions, a stretch break halfway, and no strike-outs. You get a score like school, and 70% or better clears it.</li>
 <li><b>New Texas wing:</b> the four regions of Texas on a map, why people settle where they do, and map skills (compass rose, legend, scale, grid).</li></ul>
 <p><b>Why:</b> Dad looked at Captain's grades. Long reading tests, verb tenses, Texas geography, division and mixtures need the most practice, so Storm HQ now leans on those.</p></div>
 <div class="news"><h3>December 3, 2026 — Storm Field Guide</h3><ul>
 <li>Every storm card now has its own field guide page. Tap a card in Storm Facts or Storm Scouts to see a real photo, how it works step by step, the big numbers, and how to stay safe.</li>
 <li>16 pages in all, from dust devils to hurricane eyes. Photos come from NOAA scientists and storm photographers.</li>
 <li>Tap <b>Read it to me</b> to hear the page, or open <b>📖 Storm Field Guide</b> on the HQ home screen to browse them all.</li></ul>
 <p><b>Why:</b> Every time Captain got a new card he wanted to look it up right away. Now the answers are right there.</p></div>
 <div class="news"><h3>December 3, 2026 — The Survival Library</h3><ul>
 <li><b>Survival Library:</b> a new wing of true stories about real disasters: a meteorite that crashed into a house near Houston, a girl who spotted a tsunami, the deadliest tornado in U.S. history, Hurricane Harvey, Mount St. Helens and the Great Chicago Fire.</li>
 <li>Three shelves: Explorer, Ranger and Expert. Each shelf is harder than the last, with longer stories and tougher words. Clear every story on a shelf to open the next one.</li>
 <li>Harder shelves pay more: 25, 30 and then 35 coins a right answer, plus 40, 60 or 80 for clearing the story. Every story ends with a real survival lesson.</li>
 <li><b>Meteorite Hunter</b> in Science: test a space rock like a real scientist. It goes with <b>Fall to Earth</b>, the free meteorite exhibit at the Houston Museum of Natural Science.</li></ul>
 <p><b>Why:</b> Captain reads a lot and wanted true stories that push him to the next level, and he wants to see the Fall to Earth meteorite.</p></div>
 <div class="news"><h3>December 2, 2026 — Storm HQ opens</h3><ul>
 <li>One home base for everything: math, reading and science missions, Storm Facts, and Storm Scouts, all in one place.</li>
 <li><b>Storm Coins:</b> every right answer earns coins. Skills your class hasn't taught yet pay double, and skills your class is on right now pay 1.5×.</li>
 <li>Spend coins in the Storm Scouts Garage on a faster engine, better probes, the sky drone and a bigger rescue van. Your old research points became Storm Coins, so nothing was lost.</li>
 <li><b>Today's chase plan:</b> three missions a day, one per subject. Clear all three for a 100-coin Storm Day bonus.</li>
 <li><b>Field Reports:</b> reading missions where you tap the sentence that proves your answer before you pick it.</li>
 <li>Three misses and the storm gets away, but you always keep the coins you earned. Clear a mission twice and it levels up.</li>
 <li>Small hints if you want one: they take away a wrong answer or light up part of the passage, for half the coins.</li>
 <li>Coming next: the Wave Tank lab.</li></ul>
 <p><b>Why:</b> Dad and Captain wanted one place for everything, where learning his school skills is what makes the chase truck faster.</p></div>`;
function showInfo(v){
  const B=$('#infoBody');const w=HQ.wallet();
  if(v==='notebook'&&window.HQ_NOTEBOOK){B.innerHTML=HQ_NOTEBOOK.kidHtml();HQ_NOTEBOOK.wireKid(B,()=>showInfo('notebook'));show('info');return}
  if(v==='teks')B.innerHTML=`<h2>My TEKS map</h2><p class="dim">Everything 4th grade covers this year. Class timing is our best guess until your teachers share their plan.</p>`+
    ['math','read','sci','ss'].map(s=>`<div class="panel"><h3 style="color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Coins</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div></div>`).join('');
  if(v==='news')B.innerHTML=`<h2>What's new</h2><div class="panel">${NEWS}</div>`;
  if(v==='parent'){const played=Object.values(w.missions).reduce((a,r)=>a+r.plays,0),clears=Object.values(w.missions).reduce((a,r)=>a+r.clears,0),lost=Object.values(w.missions).reduce((a,r)=>a+(r.lost||0),0);
    const pf=w.proof&&w.proof.n?Math.round(100*w.proof.first/w.proof.n)+'% ('+w.proof.first+' of '+w.proof.n+')':'—';
    B.innerHTML=`<h2>Parent corner</h2>${window.HQ_DASH?HQ_DASH.html({wallet:w,SUB,M,isFocus,locked}):''}${window.HQ_NOTEBOOK?HQ_NOTEBOOK.parentHtml():''}
    <div class="panel"><h3>At a glance</h3><div class="scroll"><table><tbody>
     <tr><td>Storm Coins now</td><td class="n">${fmt(w.coins)}</td></tr><tr><td>Earned in all / spent</td><td class="n">${fmt(w.earned)} / ${fmt(w.spent)}</td></tr>
     <tr><td>HQ missions played / cleared / storm got away</td><td class="n">${played} / ${clears} / ${lost}</td></tr>
     <tr><td>Survival Library stories cleared / top shelf open</td><td class="n">${M.filter(m=>m.shelf&&rec(m.id).clears>0).length} of ${M.filter(m=>m.shelf).length} / ${esc((SHELVES.find(x=>x.lv===topShelf())||{}).name||'')}</td></tr>
     <tr><td>Test Day scores (latest first)</td><td class="n">${(w.tests||[]).slice(-5).reverse().map(x=>x.pct+'%').join(', ')||'—'}</td></tr>
     <tr><td>Learn it first: lessons passed / taught in full</td><td class="n">${Object.values(w.lessons||{}).filter(x=>x.passed).length} of ${Object.keys(LESSONS).length} / ${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.taught||0),0)}</td></tr>
     <tr><td>Locked for a lesson with you (times locked in all)</td><td class="n">${lockedSkills().map(t=>esc(LESSONS[t].title)).join(', ')||'none'} (${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.locks||0),0)})</td></tr>
     <tr><td>Reading: proved it on the first try</td><td class="n">${pf}</td></tr><tr><td>Small hints used</td><td class="n">${w.hints||0}</td></tr></tbody></table></div>
     <p class="dim">Storm Facts and Divide the Storm keep their own detailed reports (Fact Map, Parent corner) inside Storm Facts.</p>
     <p class="dim">🎯 Focus missions (Dec 3, 2026, picked from his school grades): Verb Tense Lab, Test Day, the Texas wing, Divide the Storm and Rescue Run Problems, and Mixture Lab. Today's plan picks these more often.</p>
     <p class="dim">Survival Library shelves: Explorer is about 5th-grade reading, Ranger 5th–6th, Expert 6th–7th. Stories are original and fact-checked. Field trip idea: <b>Fall to Earth</b> (the Spring, Texas meteorite) is free in the Grand Entry Hall of the Houston Museum of Natural Science; Meteorite Hunter and the first Explorer story go with it.</p></div>
    <div class="panel"><h3>Learn it first: parent PIN</h3><p>No skipping: if he misses the quick check, the full lesson comes first. If he misses the check again <b>after</b> the full lesson, that skill locks and tells him to find you. Do the lesson with him (the same lesson is a good script), then type the PIN on that screen to open it. Locked skills also show on the home screen.</p>
     <p class="dim">${w.pin?'A PIN is set.':'No PIN yet: set one here so he can\'t set it himself the first time a skill locks.'}</p>
     <div class="tools"><input id="pinOld" type="password" inputmode="numeric" maxlength="8" placeholder="${w.pin?'Current PIN':'New PIN'}" aria-label="${w.pin?'Current PIN':'New PIN'}" style="font:700 18px inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#0b141c;color:inherit">${w.pin?'<input id="pinNew" type="password" inputmode="numeric" maxlength="8" placeholder="New PIN" aria-label="New PIN" style="font:700 18px inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#0b141c;color:inherit">':''}<button class="btn pri" id="pinSave">${w.pin?'Change PIN':'Set PIN'}</button><span class="dim" id="pinMsg" role="status"></span></div></div>
    <div class="panel"><h3>Read-aloud voice</h3><p>Every <b>Read aloud</b> and <b>Read it to me</b> button uses one player at the bottom of the screen: pause, stop, volume, speed and voice. Your choice is remembered on this computer. Voices come from the device, so a phone, the PC and the Steam Deck each have their own list.</p>
     <div class="tools"><button class="btn pri" id="voiceTry">🔊 Try the voice</button></div></div>
    <div class="panel"><h3>How coins work</h3><p>Right answers: math 15, science 20, Texas 20, Verb Tense Lab 15, reading and Test Day 25 (15 if the proof took more than one try). Survival Library: 25 / 30 / 35 by shelf (60% if the proof took more than one try), and clearing a story pays 40 / 60 / 80. A small hint halves that question. Passing a Learn it first lesson the first time pays 10. Clearing a mission adds 40 (Test Day clears at 70% or better, with no strike-outs). Then the TEKS timing multiplies it: review ×1, in class now ×1.5, ahead of class ×2. Storm Facts pays 4 a fact plus 30 for finishing; Divide the Storm pays 12 a careful answer plus 30. Storm Scouts chases still pay coins too.</p>
     <p class="dim">Class timing is estimated from typical Texas 4th-grade pacing (TEKS adopted for science in 2024–25). When his teachers send their scope and sequence, the months get updated to match his class.</p></div>
    <div class="panel"><h3>By TEKS</h3>${['math','read','sci','ss'].map(s=>`<h3 style="font-size:19px;margin-top:10px;color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Coins</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div>`).join('')}</div>
    <div class="panel"><h3>Latest coins</h3><div class="scroll"><table class="stack"><thead><tr><th>When</th><th>From</th><th>Skill</th><th>Coins</th></tr></thead><tbody>${w.log.slice(-20).reverse().map(e=>`<tr><td>${esc(new Date(e.d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</td><td>${esc(BY[e.src]?BY[e.src].name:e.src==='chase'?'Storm Scouts':e.src==='plan'?'Storm Day bonus':e.src)}${e.note&&e.note!=='answers'?' · '+esc(e.note):''}</td><td>${e.teks&&HQ.TEKS[e.teks]?esc(HQ.TEKS[e.teks].code):''}</td><td class="n">+${fmt(e.got)}</td></tr>`).join('')||'<tr><td colspan="4" class="dim">No coins yet.</td></tr>'}</tbody></table></div></div>`}
  {const ps=$('#pinSave');if(ps&&v==='parent')ps.onclick=()=>{const a=$('#pinOld').value.trim(),nw=$('#pinNew'),b=nw?nw.value.trim():a;
    if(PIN.has()&&!PIN.check(a)){$('#pinMsg').textContent='Current PIN is not right.';return}
    if(!/^\d{4,8}$/.test(b)){$('#pinMsg').textContent='Use 4 to 8 digits.';return}PIN.set(b);$('#pinMsg').textContent='Saved.';$('#pinOld').value='';if(nw)nw.value=''}}
  {const t=$('#voiceTry');if(t&&v==='parent')t.onclick=()=>speak('Hi, Captain! This is your Storm HQ reading voice. Use the buttons at the bottom to pause, change the volume, or pick a different voice.')}
  if(v==='save'){B.innerHTML=`<h2>Save code</h2>
    <div class="panel"><h3>Take everything to another computer</h3><p>This code holds your Storm Coins, HQ missions, Storm Facts and your Storm Scouts truck.</p>
     <textarea id="codeOut" readonly aria-label="Your save code"></textarea><div class="tools"><button class="btn pri" id="copyBtn">Copy</button><span class="dim" id="copyMsg"></span></div></div>
    <div class="panel"><h3>Use a code</h3><p>Paste a Storm HQ code here, or a <b>Move to Storm HQ</b> code from the old Storm Scouts game (Settings) to bring your truck over.</p>
     <textarea id="codeIn" aria-label="Paste a code"></textarea><div class="tools"><button class="btn" id="checkBtn">Check code</button><button class="btn pri hidden" id="useBtn">Use this code</button></div><p id="codeMsg" role="status"></p>
     <p class="dim">Storm Facts codes from the old Storm Facts game go in Storm Facts here: open Storm Facts, then Save code, then Use a code.</p></div>`;
    $('#codeOut').value=HQ.exportCode();
    $('#copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('#codeOut').value);$('#copyMsg').textContent='Copied!'}catch(e){$('#codeOut').select();$('#copyMsg').textContent='Press Ctrl+C to copy.'}};
    let found=null,arm=0;
    $('#checkBtn').onclick=()=>{found=HQ.readCode($('#codeIn').value);arm=0;$('#useBtn').textContent='Use this code';
      if(found.ok){$('#codeMsg').textContent='This code has: '+found.what+'. Using it replaces what is on this computer.';$('#useBtn').classList.remove('hidden')}else{$('#codeMsg').textContent="That code didn't work. Check that you copied all of it.";$('#useBtn').classList.add('hidden')}};
    $('#useBtn').onclick=()=>{if(!found||!found.ok)return;if(Date.now()-arm>4000){arm=Date.now();$('#useBtn').textContent='Press again to replace';return}
      $('#codeMsg').textContent=found.apply()?'Done! Your progress is here now.':'This browser would not save it. Try again.';$('#useBtn').classList.add('hidden');renderTop()}}
  if(v==='parent'&&window.HQ_NOTEBOOK)HQ_NOTEBOOK.wireParent(B,()=>{const y=window.scrollY;showInfo('parent');const n=document.getElementById('nbParent');window.scrollTo(0,n?n.offsetTop-10:y)});
  show('info')}
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const t=c.closest('table');c.dataset.l=t&&t.rows[0]&&t.rows[0].cells[i]?t.rows[0].cells[i].textContent:''}}).observe(document.body,{childList:true,subtree:true});

drawScene();
if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),lessons:LESSONS,kid:'Captain',he:'he',open:t=>openLesson(t,null,false)});
const start=(location.hash||'').slice(1);
if(['teks','parent','news','save','notebook'].includes(start))showInfo(start);else if(SUB[start]){goHome();openWing(start)}else goHome();
window.addEventListener('hashchange',()=>{const h=(location.hash||'').slice(1);if(['teks','parent','news','save','notebook'].includes(h))showInfo(h);else if(SUB[h])openWing(h);else if(!h)goHome()});
window.__hq={mission:id=>BY[id],onBreak,monthsUntil,PIN,lockedSkills,needLesson,openLesson,lessonRec,LESSONS,GEN,build,txMap,speak,verbRound,isFocus,startMission,shelfOpen,locked,launch,openWing,answer:i=>answer(i),proof:(s)=>{const b=$(`#passage [data-s="${s}"]`);proof(s,b)},get R(){return R},planIds,clearedToday,finish:(c)=>finish(c)};
}
