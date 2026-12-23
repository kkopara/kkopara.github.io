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
function speak(t){try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.rate=window.HQ_PREFS?HQ_PREFS.rate():.95;window.__said={text:t,rate:u.rate};s.speak(u)}catch(e){}}
function stopSpeak(){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}

function renderTop(){
  $('#coinTxt').textContent=fmt(HQ.coins());
  const ed=edSave(),n=ed&&ed.stickers?Object.keys(ed.stickers).length:0;
  $('#speedTxt').textContent='Detective stickers: '+n+' of 10';
}

window.addEventListener('hq-coins',()=>{try{renderTop()}catch(e){}});
function topVar(){try{const h=$('header.top'),px=h&&getComputedStyle(h).position==='sticky'?Math.round(h.getBoundingClientRect().height):0,r=document.documentElement;r.style.setProperty('--hq-top',px+'px');r.style.scrollPaddingTop=(px+8)+'px'}catch(e){}}
topVar();window.addEventListener('resize',topVar);window.addEventListener('load',topVar);
try{if(window.ResizeObserver)new ResizeObserver(topVar).observe($('header.top'));new MutationObserver(topVar).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(topVar).observe(document.documentElement,{attributes:true,attributeFilter:['class','style','data-size']})}catch(e){}

const VIEWS=['home','wing','mission','results','info','lesson'];
const INFO=['teks','parent','news','save','prizes','notebook','journal','worlds','todo','calendar','tools','settings','glossary','mynotes']; // Build 3 added the last three
function show(v){stopSpeak();if(window.HQ_ASSESS&&v!=='info')HQ_ASSESS.stop();if(window.HQ_TOOLS&&v!=='mission'&&!(v==='info'&&window.HQ_ASSESS&&HQ_ASSESS.run))HQ_TOOLS.close();if(v!=='lesson'&&window.HQ_LESSON)HQ_LESSON.close();VIEWS.forEach(x=>$('#'+x).classList.toggle('hidden',x!==v));document.body.classList.toggle('inner',v!=='home');window.scrollTo(0,0);renderTop();setTimeout(()=>ptSeen(v),0);
  // Dec 14, 2026: the back button lives in the top bar on every page, like Storm HQ
  const tb=$('#topBack');if(tb){tb.classList.toggle('hidden',v==='home');const lab=v==='mission'?['Leave',' mission']:v==='lesson'?['Leave',' lesson']:['HQ',''];tb.innerHTML=`◀ ${lab[0]}<span class="tb-long">${lab[1]}</span>`;tb.setAttribute('aria-label',lab[0]+lab[1])}}
$('#topBack').addEventListener('click',()=>{if(!$('#mission').classList.contains('hidden'))$('#quitBtn').click();else if(!$('#lesson').classList.contains('hidden'))leaveLesson();else goHome()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;const v=b.dataset.view;
  if(v==='home')goHome();else if(INFO.includes(v))showInfo(v)});
$('#logoBtn').addEventListener('click',goHome);
function goHome(){renderPlan();renderWings();if(window.HQ_CLASS)HQ_CLASS.home();show('home');if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.badge()}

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
  const r=seeded(k+'stage');const out=[];const brk=onBreak(d);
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
  $('#planList').innerHTML=(window.HQ_CLASS&&HQ_CLASS.planHtml?HQ_CLASS.planHtml(3):'')+(brk?`<p class="dim" id="breakNote">❄️ <b>${esc(brk.name)} head start:</b> a ticket from every wing, aimed at what class starts next. Walk back in already knowing it.</p>`:'')+ids.map(id=>{const m=BY[id],done=clearedToday(id),s=SUB[m.sub];
    return`<button class="ticket${done?' done':''}" data-start="${esc(id)}"><span class="ic" style="background:${s.col}">${s.ic}</span>
    <span><b>${esc(m.name)}</b><small>${s.name}${done?' · Cleared today ✓':''}</small></span>
    <span class="pay">${HQ.LABEL[HQ.timing(m.teks)]}${HQ.mult(m.teks)>1?' <br>×'+HQ.mult(m.teks)+' gems':''}</span></button>`}).join('');
  const all=ids.every(clearedToday);
  let w=HQ.wallet();
  if(all&&!(w.plan.d===today()&&w.plan.bonus)){HQ.grant(100,'plan','Spotlight Day bonus');w=HQ.wallet();w.plan={d:today(),ids,done:ids,bonus:true};HQ.saveWallet(w);HQ.pop(100,'','Spotlight Day bonus!')}
  const got=w.plan.d===today()&&w.plan.bonus;
  $('#bonusBox').className='bonus'+(got?' got':'');
  $('#bonusBox').innerHTML=got?'<span>Spotlight Day bonus earned today ✓</span><span>+100 gems</span>':`<span>Spotlight Day bonus: clear the ${ids.length===4?'four':'three'} in today's plan</span><span>${ids.filter(clearedToday).length} of ${ids.length} · +100 gems</span>`;
  renderJournalBtn();renderWorldsBtn();renderTop()}
function renderWorldsBtn(){const el=$('#worldsBtn');if(!el||!window.HQ_WORLDS)return;const p=HQ.wallet().worldPick;
  const pw=p&&p.first?HQ_WORLDS.WORLDS.find(x=>x.id===p.first):null;
  el.innerHTML=pw?`<span><b>🗝️ Next world:</b> you picked ${esc(pw.nm)}. Dad's on it.</span><span class="dim">Change your pick</span>`:`<span><b>🗝️ A new world is coming to Spotlight HQ.</b> Ghost manor, your own manga, or a gothic fashion house? You choose.</span><span class="btn pri" style="pointer-events:none">Pick it</span>`}
function renderJournalBtn(){const el=$('#ccBtn');if(!el||!window.HQ_JOURNAL)return;const d=HQ_JOURNAL.doneToday(),n=HQ_JOURNAL.streak();
  el.classList.toggle('got',d);el.innerHTML=d?`<span>🕯️ Curtain Call journal done ✓</span><span>${n} night${n===1?'':'s'} in a row</span>`:`<span>🕯️ Tonight: write your Curtain Call journal</span><span>+${HQ_JOURNAL.DATA.gems} gems${n?' · '+n+' night streak':''}</span>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)launch(b.dataset.start)});

let curWing='';
function renderWings(){
  $('#wings').innerHTML=WINGS.map(sub=>{const s=SUB[sub],list=M.filter(m=>m.sub===sub);
    const cleared=list.filter(m=>m.kind==='game'?HQ.wallet().log.some(e=>e.src===m.id&&e.note==='finished'):rec(m.id).clears>0).length;
    const now=list.filter(m=>HQ.timing(m.teks)==='now').length;
    return`<button class="wing" data-wing="${sub}" style="border-top:6px solid ${s.col}"><h3>${s.name}</h3>
     <span class="meta">${list.length+' missions · '+cleared+' cleared'+(now?' · '+now+' in class now':'')}</span>${window.HQ_CLASS&&HQ_CLASS.badge?HQ_CLASS.badge(sub):''}
     <span class="bar"><i style="width:${list.length?Math.round(100*cleared/list.length):0}%;background:${s.col}"></i></span></button>`}).join('');
  const own=HQ.wallet().owned.length,all=(window.HQ_WARDROBE||[]).length;$('#studioTxt').textContent=`Design costumes, scenes and comics. Spotlight Collection: ${own} of ${all} unlocked with gems.`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wing]');if(b)openWing(b.dataset.wing)});
const topicTag=t=>t&&t.topic?`<span class="topic"><b>Class topic:</b> ${esc(t.topic)}</span>`:'';
function openWing(sub){curWing=sub;
  const s=SUB[sub],list=M.filter(m=>m.sub===sub);
  $('#wingTitle').textContent=s.name;$('#wingTitle').style.color=s.col;
  $('#wingSub').textContent=(sub==='math'?'In the same order as your math class topics, so you can meet each one here first. ':'')+'Skills ahead of your class pay double gems. Skills your class is on now pay 1.5×.';
  {const lz=lessonChips(sub),el=$('#wingLessons');el.innerHTML=lz;el.classList.toggle('hidden',!lz)}
  wingVideos(sub);
  {const el=$('#wingTests'),h=window.HQ_ASSESS?HQ_ASSESS.wingHtml(sub):'';el.innerHTML=h;el.classList.toggle('hidden',!h)}
  const tIdx=id=>window.HQ_TEKS.findIndex(x=>x.id===id);
  $('#wingList').innerHTML=list.slice().sort((a,b)=>(b.kind==='game')-(a.kind==='game')||(sub==='math'?tIdx(a.teks)-tIdx(b.teks):0)).map(m=>{const r=rec(m.id),t=HQ.TEKS[m.teks];
    if(m.kind==='soon')return`<button class="mcard" disabled style="opacity:.75"><b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span><span class="row"><span class="tag">Coming next</span></span></button>`;
    return`<button class="mcard${m.kind==='game'?' feature':''}" data-start="${esc(m.id)}">${m.kind==='game'?'<span class="tag ahead">Featured game</span>':''}<b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span>
     <span class="row">${window.HQ_VIDEO?HQ_VIDEO.chipHtml(m.teks):''}${LESSON_KINDS.includes(m.kind)&&needLesson(m.teks)==='locked'?'<span class="tag" style="color:var(--yel)">🔒 Lesson with a parent</span>':''}${tag(m.teks)}${m.kind!=='game'&&r.best?`<span class="stars">${stars(r.best)}</span>`:''}</span>${topicTag(t)}
     <span class="dim" style="font-size:14px">${m.kind==='game'?esc(m.pay):r.plays?`Played ${r.plays} · cleared ${r.clears}`:'New'}</span></button>`}).join('');
  show('wing')}

function launch(id,noLesson){const m=BY[id];if(!m||m.kind==='soon')return;
  if(window.HQ_CLASS)HQ_CLASS.started('m',id);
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
  const m=missionId?BY[missionId]:null;LZ={teks,missionId,sub:m?m.sub:(HQ.TEKS[teks]||{}).sub};show('lesson');if(window.HQ_CLASS&&!missionId)HQ_CLASS.started('l',teks);
  const r0=lessonRec(teks)||{};
  HQ_LESSON.open(L,{root:$('#lessonBody'),speak,stop:stopSpeak,refresh:!!refresh&&!r0.mustTeach,mission:m?m.name:'',
    locked:!!r0.locked,mustTeach:!!r0.mustTeach,used:r0.used||[],pin:PIN,rdoc:'l:'+teks,watch:window.HQ_VIDEO?HQ_VIDEO.btnHtml(teks,'Watch it',true):'',gloss:(HQ.TEKS[teks]||{}).sub||'',endHtml:()=>window.HQ_ASSESS?HQ_ASSESS.rateHtml('l',teks):'',onState:st=>lessonState(teks,st),...(window.HQ_NOTEBOOK?HQ_NOTEBOOK.forLesson(teks):{}),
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
  if(first){const g=HQ.earn(PAY.lesson,teks,'lesson','lesson passed');if(g)setTimeout(()=>HQ.pop(g,teks,'lesson learned'),300)}
  if(window.HQ_CLASS)HQ_CLASS.onLesson(teks,r)} // School tools (Dec 14, 2026): an assigned lesson turns Done when it is passed
function pinHash(v){let h=2166136261;for(const ch of 'ahq:'+v){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
const PIN={has:()=>!!HQ.wallet().pin,check:v=>HQ.wallet().pin===pinHash(v),set:v=>{const w=HQ.wallet();w.pin=pinHash(v);HQ.saveWallet(w)}};
function lockedSkills(){const w=HQ.wallet();return Object.keys(w.lessons||{}).filter(t=>w.lessons[t].locked&&LESSONS[t])}
function leaveLesson(){const sub=LZ&&LZ.sub;LZ=null;if(window.HQ_LESSON)HQ_LESSON.close();if(sub&&SUB[sub])openWing(sub);else goHome()}
$('#lzBack').addEventListener('click',leaveLesson);
function lessonChips(sub){const ids=[];M.filter(m=>m.sub===sub).forEach(m=>{if(LESSON_KINDS.includes(m.kind)&&LESSONS[m.teks]&&!ids.includes(m.teks))ids.push(m.teks)});
  (LESSON_EXTRA[sub]||[]).forEach(t=>{if(LESSONS[t]&&!ids.includes(t))ids.push(t)});
  if(!ids.length)return'';
  if(sub==='math'){const ix=id=>window.HQ_TEKS.findIndex(x=>x.id===id);ids.sort((a,b)=>ix(a)-ix(b))} // Build 3: her class's topic order
  return`<h3>📘 Learn it first</h3><p class="dim">Each lesson teaches the idea, shows it a few different ways, and says where you'll use it. Pass its quick check and the missions open straight up.</p><div class="lzchips">${ids.map(t=>{const r=lessonRec(t),n=needLesson(t);
    return`<button class="lzchip ${n==='locked'?'tricky':r&&r.passed?(n==='refresh'?'tricky':'ok'):''}" data-lesson="${esc(t)}">${n==='locked'?'🔒 ':r&&r.passed?(n==='refresh'?'↻ ':'✓ '):''}${esc(LESSONS[t].title)}</button>`}).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lesson]');if(b)openLesson(b.dataset.lesson,b.dataset.mission||null,false)});

if(window.HQ_VIDEO)HQ_VIDEO.init({videos:window.HQ_VIDEOS||[],theme:window.HQ_VIDEO_THEME,coin:'Spotlight Gems',
  store:{get:()=>HQ.wallet().video||{},set:v=>{const w=HQ.wallet();w.video=v;HQ.saveWallet(w)}},
  earn:(n,teks)=>HQ.earn(n,teks,'video','video check'),pop:(g,teks)=>HQ.pop(g,teks,'video check'),
  hasLesson:t=>!!LESSONS[t]&&!!window.HQ_LESSON,openLesson:t=>openLesson(t,null,false),
  onClose:()=>{try{if(!$('#wing').classList.contains('hidden')&&curWing){const y=window.scrollY;openWing(curWing);window.scrollTo(0,y)}}catch(e){}}});
function wingVideos(sub){let el=$('#wingVideos');if(!el){el=document.createElement('div');el.id='wingVideos';el.className='lzrow hidden';$('#wingLessons').after(el)}
  const h=sub&&window.HQ_VIDEO?HQ_VIDEO.shelfHtml(sub):'';el.innerHTML=h;el.classList.toggle('hidden',!h)}

function opts(ans,cands,f){const set=[];const add=v=>{if(v==null)return;const k=f?f(v):String(v);if(!set.includes(k)&&set.length<4)set.push(k)};
  add(ans);for(const c of cands)add(c);let g=1;while(set.length<4&&g<40){add(typeof ans==='number'?ans+g*(g%2?1:-1)*(ans>50?10:1):null);g++}
  return set}
let _hs=null;function HS(k,h){_hs=[k,h];return 0}
function mc(q,ans,cands,teks,why,f,art){const k=f?f(ans):String(ans);const c=opts(ans,cands,f);const o={q,c,a:0,teks,why,art,key:k};if(_hs){o.k=_hs[0];o.h=_hs[1];_hs=null}return o}
const nf=v=>{v=Math.round(v*100)/100;return(v<0?'−':'')+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:2})};
const sg=v=>v<0?'('+nf(v)+')':nf(v);
const GEN={
  eq(lv){
    const t=pick(lv===1?['add','sub','mul','div']:lv===2?['add','sub','mul','div','dec','write']:['dec','write','word','mul','div','sub']);
    const v=pick(['x','n','y','m','t']);
    if(t==='add'){const a=ri(3,40),x=ri(2,60),b=x+a;return HS('eq.add',[`${v} has ${a} added to it. To get ${v} alone, undo the adding.`,`The opposite of + ${a} is − ${a}. Do it to BOTH sides so the equation stays balanced.`,`${v} = ${b} − ${a}. What is that?`]),mc(`Solve: ${v} + ${a} = ${b}`,x,[b+a,b,a],'m6.9',`Undo + ${a} by subtracting ${a} from both sides: ${v} = ${b} − ${a} = ${x}. Check: ${x} + ${a} = ${b}.`,q=>v+' = '+nf(q))}
    if(t==='sub'){const a=ri(3,40),x=ri(a+1,80),b=x-a;return HS('eq.sub',[`${v} has ${a} taken away from it. Undo the subtracting.`,`The opposite of − ${a} is + ${a}. Add ${a} to BOTH sides.`,`${v} = ${b} + ${a}. What is that?`]),mc(`Solve: ${v} − ${a} = ${b}`,x,[b-a>0?b-a:b+2*a,b,a],'m6.9',`Undo − ${a} by adding ${a} to both sides: ${v} = ${b} + ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='mul'){const a=ri(2,12),x=ri(2,15),b=a*x;return HS('eq.mul',[`${a}${v} means ${a} times ${v}.`,`Undo multiplying by ${a}: divide BOTH sides by ${a}.`,`${v} = ${b} ÷ ${a}. Think: ${a} times what makes ${b}?`]),mc(`Solve: ${a}${v} = ${b}`,x,[b-a,b*a,b+a],'m6.9',`${a}${v} means ${a} × ${v}. Undo it by dividing both sides by ${a}: ${v} = ${b} ÷ ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='div'){const a=ri(2,9),x=a*ri(2,12),b=x/a;return HS('eq.div',[`${v} is being divided by ${a}.`,`Undo dividing by ${a}: multiply BOTH sides by ${a}.`,`${v} = ${b} × ${a}. What is that?`]),mc(`Solve: ${v} ÷ ${a} = ${b}`,x,[b,b+a,b>a?b-a:b+a+1],'m6.9',`Undo ÷ ${a} by multiplying both sides by ${a}: ${v} = ${b} × ${a} = ${x}.`,q=>v+' = '+nf(q))}
    if(t==='dec'){const a=ri(11,95)/10,x=ri(12,180)/10,b=Math.round((x+a)*10)/10;return HS('eq.dec',[`Undo + ${nf(a)}: subtract ${nf(a)} from BOTH sides.`,`Write ${nf(b)} − ${nf(a)} with the decimal points lined up, one under the other.`,`Subtract the tenths first, then the ones. Regroup if the top tenths digit is too small.`]),mc(`Solve: ${v} + ${nf(a)} = ${nf(b)}`,x,[Math.round((b+a)*10)/10,Math.round((b-a+1)*10)/10,Math.round((x+0.1)*10)/10],'m6.9',`Subtract ${nf(a)} from both sides. Line up the decimal points: ${nf(b)} − ${nf(a)} = ${nf(x)}.`,q=>v+' = '+nf(q))}
    if(t==='write'){const p=ri(3,9),n=ri(4,12),tot=p*n;return HS('eq.write',[`What is the same for every ticket? The price: $${p}.`,`Price × number of tickets = total cost.`,`The number of tickets is t and the total is $${tot}. Put those into price × tickets = total.`]),mc(`Each ticket costs $${p}. Mia spent $${tot} on t tickets. Which equation fits?`,`${p}t = ${tot}`,[`t + ${p} = ${tot}`,`t ÷ ${p} = ${tot}`,`${tot}t = ${p}`],'m6.9',`Price × number of tickets = total, so ${p}t = ${tot}. (Then t = ${tot} ÷ ${p} = ${n}.)`)}
    const k=ri(3,8),each=ri(4,15),tot=k*each;return HS('eq.word',[`${k} ushers each get the same number, p. So ${k} times p makes ${tot}.`,`Undo multiplying by ${k}: divide BOTH sides by ${k}.`,`p = ${tot} ÷ ${k}. Think: ${k} times what makes ${tot}?`]),mc(`The cast splits ${tot} programs equally among ${k} ushers. How many programs does each usher get? (${k}p = ${tot})`,each,[tot-k,tot*k,each+k],'m6.9',`${k}p = ${tot}, so p = ${tot} ÷ ${k} = ${each}.`,q=>nf(q)+' programs')},
  ineq(lv){
    const t=pick(lv===1?['test','words','graph']:['test','solve','words','graph','solve']);
    if(t==='test'){const a=ri(2,20),b=a+ri(4,25),c=b-a,sym=pick(['>','<']);
      const good=sym==='>'?c+ri(1,6):c-ri(1,Math.min(6,c));
      const bad=[c];{const far=sym==='>'?shuffle([1,2,3,4,5,6,7,8,9].filter(k=>c-k>=0)):shuffle([1,2,3,4,5,6,7,8,9]);bad.push(sym==='>'?c-far[0]:c+far[0],sym==='>'?c-far[1]:c+far[1])}
      return HS('ineq.test',[`Try each choice: put it in for x, then add ${a}.`,`The sum must be ${sym==='>'?'greater than':'less than'} ${b}. Landing exactly on ${b} does not count.`,`The edge is x = ${c}, because ${c} + ${a} = ${b}. You need x to be ${sym==='>'?'bigger':'smaller'} than ${c}.`]),mc(`Which value of x makes  x + ${a} ${sym} ${b}  true?`,good,bad,'m6.9',`Test it: ${good} + ${a} = ${good+a}, and ${good+a} ${sym} ${b} is true. Careful: x = ${c} gives exactly ${b}, which is not ${sym==='>'?'greater than':'less than'} ${b}.`,q=>'x = '+q)}
    if(t==='solve'){const a=ri(2,25),c=ri(3,40),b=c+a,sym=pick(['>','<','≥','≤']);
      return HS('ineq.solve',[`Solve it just like an equation: get x alone.`,`Subtract ${a} from both sides. What is ${b} − ${a}?`,`Now think about the sign: does adding or subtracting the same number on both sides flip it?`]),mc(`Solve:  x + ${a} ${sym} ${b}`,`x ${sym} ${c}`,[`x ${sym} ${b+a}`,`x ${({'>':'<','<':'>','≥':'≤','≤':'≥'})[sym]} ${c}`,`x = ${c}`],'m6.9',`Solve it like an equation: subtract ${a} from both sides. The sign stays the same: x ${sym} ${c}.`)}
    if(t==='words'){const n=ri(10,60),it=pick([[`at least ${n} people must sign up for the play`,`p ≥ ${n}`,[`p ≤ ${n}`,`p > ${n}`,`p < ${n}`],'"At least" means that number or more: ≥.'],[`there are fewer than ${n} seats left`,`s < ${n}`,[`s > ${n}`,`s ≤ ${n}`,`s ≥ ${n}`],'"Fewer than" means less, but not equal: <.'],[`you can bring no more than ${n} props`,`p ≤ ${n}`,[`p ≥ ${n}`,`p < ${n}`,`p > ${n}`],'"No more than" means that number or less: ≤.'],[`the show must run more than ${n} minutes`,`m > ${n}`,[`m < ${n}`,`m ≥ ${n}`,`m ≤ ${n}`],'"More than" means greater, but not equal: >.']]);
      return HS('ineq.words',[`Find the key words in the sentence.`,`"At least" means ≥. "No more than" means ≤. "More than" means >. "Fewer than" means <.`,`Check: does the number ${n} itself count? If it does, the sign has a line under it (≥ or ≤).`]),mc(`Which inequality shows: ${it[0]}?`,it[1],it[2],'m6.9',it[3])}
    const n=ri(-3,9),sym=pick(['>','<','≥','≤']),dot=(sym==='>'||sym==='<')?'open':'closed',dir=(sym==='>'||sym==='≥')?'right':'left';
    const W=300,x0=20,step=26,pos=k=>x0+(k-n+5)*step;let tk='';for(let k=n-5;k<=n+5;k++)tk+=`<line x1="${pos(k)}" y1="36" x2="${pos(k)}" y2="46" stroke="#eadcf5" stroke-width="2"/><text x="${pos(k)}" y="62" fill="#eadcf5" font-size="12" text-anchor="middle">${k<0?'−'+(-k):k}</text>`;
    const px=pos(n),end=dir==='right'?W-4:4;
    const art=`<svg width="${W}" height="70" viewBox="0 0 ${W} 70"><line x1="4" y1="41" x2="${W-4}" y2="41" stroke="#eadcf5" stroke-width="2"/>${tk}<line x1="${px}" y1="22" x2="${end}" y2="22" stroke="#ffd166" stroke-width="5"/><path d="${dir==='right'?`M${W-4} 22 l-10 -7 v14z`:`M4 22 l10 -7 v14z`}" fill="#ffd166"/><circle cx="${px}" cy="22" r="7" fill="${dot==='open'?'#2a1030':'#ffd166'}" stroke="#ffd166" stroke-width="3"/></svg>`;
    const all=['>','<','≥','≤'].map(s=>'x '+s+' '+(n<0?'−'+(-n):n));
    return HS('ineq.graph',[`Look at the circle. Open circle: that number is NOT included (> or <). Filled circle: it IS included (≥ or ≤).`,`Look at the arrow. Pointing right means greater. Pointing left means less.`,`Put the two clues together to pick the sign.`]),mc('Which inequality does this number line show?',all[['>','<','≥','≤'].indexOf(sym)],all,'m6.9',`${dot==='open'?'An open circle means the number itself is NOT included (> or <).':'A closed (filled) circle means the number IS included (≥ or ≤).'} The arrow points ${dir}, so x is ${dir==='right'?'greater':'less'}.`,null,art)},
  ops(lv){
    const t=pick(lv===1?['mulfirst','paren','lr','equiv']:lv===2?['mulfirst','paren','exp','lr','equiv','div']:['exp','big','div','equiv','paren']);
    if(t==='mulfirst'){const a=ri(2,20),b=ri(2,9),c=ri(2,9);return HS('ops.mulfirst',[`Order of operations: multiply and divide before you add and subtract.`,`Do the multiplying first: ${b} × ${c} = ${b*c}.`,`Now add: ${a} + ${b*c} = ?`]),mc(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c],'m6.7',`Multiply before you add: ${b} × ${c} = ${b*c}, then ${a} + ${b*c} = ${a+b*c}.`,nf)}
    if(t==='paren'){const a=ri(2,12),b=ri(2,12),c=ri(2,6),d=ri(1,10);return HS('ops.paren',[`Parentheses go first: ${a} + ${b} = ${a+b}.`,`Next multiply: ${a+b} × ${c} = ${(a+b)*c}.`,`Last, subtract: ${(a+b)*c} − ${d} = ?`]),mc(`(${a} + ${b}) × ${c} − ${d} = ?`,(a+b)*c-d,[a+b*c-d,(a+b)*(c-d),(a+b)*c+d],'m6.7',`Parentheses first: ${a} + ${b} = ${a+b}. Then ${a+b} × ${c} = ${(a+b)*c}. Then − ${d} = ${(a+b)*c-d}.`,nf)}
    if(t==='exp'){const a=ri(2,6),b=ri(2,8),c=ri(2,6);return HS('ops.exp',[`Exponents go first. ${a}² means ${a} × ${a} = ${a*a} (not ${a} times 2).`,`Next multiply: ${b} × ${c} = ${b*c}.`,`Last, add: ${a*a} + ${b*c} = ?`]),mc(`${a}² + ${b} × ${c} = ?`,a*a+b*c,[a*2+b*c,(a*a+b)*c,a*a+b+c],'m6.7',`Exponent first: ${a}² = ${a} × ${a} = ${a*a} (not ${a} × 2). Then ${b} × ${c} = ${b*c}. Then ${a*a} + ${b*c} = ${a*a+b*c}.`,nf)}
    if(t==='lr'){const a=ri(15,40),b=ri(2,10),c=ri(2,10);return HS('ops.lr',[`Adding and subtracting are a tie, so work left to right.`,`First: ${a} − ${b} = ${a-b}.`,`Then: ${a-b} + ${c} = ?`]),mc(`${a} − ${b} + ${c} = ?`,a-b+c,[a-(b+c),a+b+c,a-b-c],'m6.7',`Adding and subtracting are a tie, so go left to right: ${a} − ${b} = ${a-b}, then + ${c} = ${a-b+c}.`,nf)}
    if(t==='div'){const c=ri(2,6),q=ri(2,9),a=ri(2,15),b=c*q;return HS('ops.div',[`Divide before you add.`,`${b} ÷ ${c} = ${q}.`,`Now add: ${a} + ${q} = ?`]),mc(`${a} + ${b} ÷ ${c} = ?`,a+q,[(a+b)/c%1===0?(a+b)/c:a+q+c,a+b+c,a*q],'m6.7',`Divide before you add: ${b} ÷ ${c} = ${q}, then ${a} + ${q} = ${a+q}.`,nf)}
    if(t==='big'){const d=ri(2,4),e=pick([2,4]),c=d+ri(1,2),k=(c-d)*(c-d),b=e*ri(1,4),a=ri(2,20),val=a+b*k/e;return HS('ops.big',[`Parentheses first: ${c} − ${d} = ${c-d}.`,`Exponent next: ${c-d}² is ${k}.`,`Multiply and divide, left to right: ${b} × ${k} = ${b*k}, then ${b*k} ÷ ${e} = ${b*k/e}.`,`Last, add: ${a} + ${b*k/e} = ?`]),mc(`${a} + ${b} × (${c} − ${d})² ÷ ${e} = ?`,val,[a+b*(c-d)*2/e,(a+b)*k/e,a+b*k],'m6.7',`Parentheses: ${c} − ${d} = ${c-d}. Exponent: ${c-d}² = ${k}. Multiply and divide left to right: ${b} × ${k} = ${b*k}, ÷ ${e} = ${b*k/e}. Add: ${a} + ${b*k/e} = ${val}.`,nf)}
    const a=ri(2,9),b=ri(2,9),v=pick(['x','n','y']);return HS('ops.equiv',[`The ${a} outside multiplies EVERYTHING inside the parentheses.`,`First term: ${a} times ${v} is ${a}${v}.`,`Second term: ${a} times ${b}. Then join the two terms with a plus sign.`]),mc(`Which expression is equivalent to ${a}(${v} + ${b})?`,`${a}${v} + ${a*b}`,[`${a}${v} + ${b}`,`${v} + ${a*b}`,`${a+b}${v}`],'m6.7',`Distribute: multiply ${a} by BOTH terms. ${a} × ${v} = ${a}${v} and ${a} × ${b} = ${a*b}.`)},
  int(lv){
    const t=pick(lv===1?['add','compare','abs','lift']:['add','sub','compare','lift','sub','abs']);
    if(t==='add'){const a=ri(2,15),b=ri(2,15);const x=pick([[-a,b],[a,-b],[-a,-b]]),s=x[0]+x[1];return HS('int.add.'+(x[0]<0&&x[1]<0?'s':'d'),x[0]<0&&x[1]<0?[`Both numbers are negative, so you move left twice on the number line.`,`Add the sizes: what is ${a} + ${b}?`,`Both numbers are negative. What sign does the total get?`]:[`The signs are different, so the two numbers pull opposite ways.`,`Subtract the smaller size from the bigger size: what is ${Math.max(a,b)} − ${Math.min(a,b)}?`,a===b?`The sizes are the same, so they cancel each other out.`:`The answer takes the sign of the number that is farther from 0. Which is farther: ${nf(x[0])} or ${nf(x[1])}?`]),mc(`${nf(x[0])} + ${sg(x[1])} = ?`,s,[-s,x[0]-x[1],Math.abs(x[0])+Math.abs(x[1])],'m6.3',x[0]<0&&x[1]<0?`Both negative: add the sizes and keep the negative sign: ${nf(s)}.`:`Different signs: subtract the sizes (${Math.max(a,b)} − ${Math.min(a,b)}) and keep the sign of the bigger size: ${nf(s)}.`,nf)}
    if(t==='sub'){const a=ri(2,15),b=ri(2,15);const x=pick([[a,-b],[-a,b],[-a,-b]]),s=x[0]-x[1];return HS('int.sub',[`Subtracting is the same as adding the opposite.`,`The opposite of ${nf(x[1])} is ${nf(-x[1])}. Rewrite it as ${nf(x[0])} + ${sg(-x[1])}.`,`Now add: same signs add the sizes, different signs subtract them and keep the sign of the bigger size.`]),mc(`${nf(x[0])} − ${sg(x[1])} = ?`,s,[x[0]+x[1],-s,s+2],'m6.3',`Subtracting is adding the opposite: ${nf(x[0])} + ${sg(-x[1])} = ${nf(s)}.`,nf)}
    if(t==='compare'){const xs=[];while(xs.length<4){const v=ri(-15,10);if(!xs.includes(v))xs.push(v)}const mx=Math.max(...xs);return HS('int.compare',[`Picture a number line. Numbers get greater as you move right.`,`Any positive number is greater than any negative number.`,`With two negatives, the one closer to 0 is greater: −2 is greater than −9.`]),mc('Which number is the GREATEST?',mx,xs.filter(v=>v!==mx),'m6.3',`On a number line, the number farthest to the right is greatest. Remember: −2 is greater than −9.`,nf)}
    if(t==='abs'){const a=ri(2,30);return HS('int.abs',[`The bars | | mean absolute value: how far the number is from 0.`,`Distance is never negative.`,`How many steps is it from −${a} to 0?`]),mc(`What is |−${a}| (the absolute value of −${a})?`,a,[-a,0,a+1],'m6.3',`Absolute value is distance from 0, so it is never negative: |−${a}| = ${a}.`,nf)}
    const s=-ri(2,12),up=ri(3,18);return HS('int.lift',[`Below the stage is negative, so the lift starts at ${nf(s)}.`,`Rising means adding: ${nf(s)} + ${up}.`,`It takes ${-s} feet just to reach the stage (0). Does ${up} feet get it past 0, and by how much?`]),mc(`The stage lift starts ${-s} feet BELOW the stage (${nf(s)} ft). It rises ${up} feet. Where is it now?`,s+up,[s-up,up,-(s+up)],'m6.3',`${nf(s)} + ${up} = ${nf(s+up)} ft. ${s+up>0?'Above':s+up<0?'Still below':'Right at'} the stage.`,v=>nf(v)+' ft')},
  ratio(lv){
    const t=pick(lv===1?['unit','simp','pct']:['unit','simp','pct','pctof','table']);
    if(t==='unit'){const r=ri(3,12),n=ri(2,6);return HS('ratio.unit',[`A unit rate is the cost for just ONE ticket.`,`Share the total equally: $${r*n} ÷ ${n}.`,`Think: ${n} times what makes ${r*n}?`]),mc(`${n} tickets cost $${r*n}. What is the cost per ticket (the unit rate)?`,r,[r*n-n,r+n,r*n],'m6.4',`Unit rate = total ÷ number: $${r*n} ÷ ${n} = $${r} per ticket.`,v=>'$'+v)}
    if(t==='simp'){const g=ri(2,6),a=ri(1,5),b=ri(1,7);if(a===b)return GEN.ratio(lv);const A=a*g,B=b*g;const k=(x,y)=>{let p=x,q=y;while(q){[p,q]=[q,p%q]}return p};const gg=k(A,B);return HS('ratio.simp',[`Order matters: actors first, then crew. Start with ${A} : ${B}.`,`Find the biggest number that divides both ${A} and ${B}. Try 2, 3, 4, 5 and 6.`,`Divide both parts by that number. Keep the order: actors first.`]),mc(`The play has ${A} actors and ${B} crew members. What is the ratio of actors to crew in simplest form?`,`${A/gg} : ${B/gg}`,[`${B/gg} : ${A/gg}`,`${A} : ${A+B}`,`${A/gg+1} : ${B/gg}`],'m6.4',`Divide both by ${gg}: ${A} ÷ ${gg} = ${A/gg} and ${B} ÷ ${gg} = ${B/gg}. Order matters: actors first.`)}
    if(t==='pct'){const p=pick([10,20,25,50,75]),n=pick([20,40,60,80,120,200]);return HS('ratio.pct',[`${p}% means ${p} out of every 100.`,p===50?`50% is one half.`:p===25?`25% is one fourth.`:p===75?`75% is three fourths: find one fourth, then take 3 of them.`:p===10?`10% is one tenth.`:`20% is one fifth.`,p===75?`${n} ÷ 4 = ${n/4}. Now multiply that by 3.`:`So divide ${n} by ${100/p}.`]),mc(`What is ${p}% of ${n}?`,n*p/100,[p,n>p?n-p:n+p,n*p/10],'m6.4',`${p}% means ${p} per 100: ${p}/100 × ${n} = ${n*p/100}.`,nf)}
    if(t==='pctof'){const n=pick([20,40,80,100,200]),p=pick([25,50,75,10]),part=n*p/100;return HS('ratio.pctof',[`Percent means part ÷ whole, written out of 100.`,`Write the fraction: ${part}/${n}.`,`Divide ${part} by ${n} to get a decimal. Then move the decimal point two places to the right.`]),mc(`${part} out of ${n} seats are sold. What percent is that?`,p,[part,100-p,p/2],'m6.4',`Part ÷ whole = ${part} ÷ ${n} = ${p/100}, which is ${p}%.`,v=>v+'%')}
    const a=ri(2,5),b=ri(3,9),k=ri(3,6);return HS('ratio.table',[`In equal ratios, both parts are multiplied by the same number.`,`${a} became ${a*k}, because ${a} × ${k} = ${a*k}.`,`Do the same to the other part: ${b} × ${k} = ?`]),mc(`Equal ratios: ${a} : ${b} = ${a*k} : ?`,b*k,[b+k,b*k+1,a*k+b],'m6.4',`${a} was multiplied by ${k} to get ${a*k}, so multiply ${b} by ${k} too: ${b*k}.`,nf)},
  area(lv){
    const t=pick(lv===1?['tri','para']:lv===2?['tri','para','tri']:['trap','tri','para']);
    const b=ri(4,16),h=ri(3,12)*2;
    const shape=k=>{const sw=200,sh=110;if(k==='tri')return`<svg width="240" height="140" viewBox="0 0 240 140"><path d="M20 120 H${20+sw} L90 ${120-sh}Z" fill="#ff7ab6" fill-opacity=".25" stroke="#ff7ab6" stroke-width="3"/><line x1="90" y1="${120-sh}" x2="90" y2="120" stroke="#ffd166" stroke-dasharray="5 4" stroke-width="2"/><text x="${20+sw/2}" y="136" fill="#eadcf5" font-size="14" text-anchor="middle">base ${b} ft</text><text x="96" y="70" fill="#ffd166" font-size="14">height ${h} ft</text></svg>`;
      if(k==='para')return`<svg width="240" height="140" viewBox="0 0 240 140"><path d="M20 120 H180 L220 20 H60Z" fill="#7bdff2" fill-opacity=".25" stroke="#7bdff2" stroke-width="3"/><line x1="60" y1="20" x2="60" y2="120" stroke="#ffd166" stroke-dasharray="5 4" stroke-width="2"/><text x="100" y="136" fill="#eadcf5" font-size="14" text-anchor="middle">base ${b} ft</text><text x="66" y="74" fill="#ffd166" font-size="14">height ${h} ft</text></svg>`;return''};
    if(t==='tri')return HS('area.tri',[`A triangle is half of a rectangle with the same base and height.`,`That rectangle would be ${b} × ${h} = ${b*h} square feet.`,`Take half of ${b*h}.`]),mc(`A triangle-shaped backdrop has a base of ${b} feet and a height of ${h} feet. What is its area?`,b*h/2,[b*h,b+h,b*h/4],'m6.8',`Triangle area = ½ × base × height = ½ × ${b} × ${h} = ${b*h/2} square feet. (It is half of a ${b} × ${h} rectangle.)`,v=>nf(v)+' sq ft',shape('tri'));
    if(t==='para')return HS('area.para',[`Slide the slanted end across and a parallelogram becomes a rectangle.`,`So area = base × height. Use the straight-up height, not the slanted side.`,`What is ${b} × ${h}?`]),mc(`A parallelogram-shaped stage platform has a base of ${b} feet and a height of ${h} feet. What is its area?`,b*h,[b*h/2,2*(b+h),b+h],'m6.8',`Parallelogram area = base × height = ${b} × ${h} = ${b*h} square feet. Use the straight-up height, not the slanted side.`,v=>nf(v)+' sq ft',shape('para'));
    const b2=b+ri(2,8);return HS('area.trap',[`Add the two bases: ${b} + ${b2} = ${b+b2}.`,`Multiply by the height: ${b+b2} × ${h} = ${(b+b2)*h}.`,`A trapezoid is half of that. Take half of ${(b+b2)*h}.`]),mc(`A trapezoid-shaped stage has bases of ${b} ft and ${b2} ft and a height of ${h} ft. What is its area?`,(b+b2)*h/2,[(b+b2)*h,b*b2*h/2,b*h],'m6.8',`Trapezoid area = ½ × (base₁ + base₂) × height = ½ × (${b} + ${b2}) × ${h} = ${(b+b2)*h/2} square feet.`,v=>nf(v)+' sq ft')},
  pDec5(){if(Math.random()<.5){let x,y;do{x=ri(101,989)/100;y=Math.floor(x)+ri(1,9)/10}while(x===y||Math.round(x*100)%10===0);const mx=Math.max(x,y),mn=Math.min(x,y);
      return HS('p.deccmp',[`Line up the decimal points.`,`Fill the empty place with a zero so both numbers have hundredths: ${x.toFixed(2)} and ${y.toFixed(2)}.`,`Compare place by place from the left: ones, then tenths, then hundredths.`]),mc(`Which is greater: ${nf(x)} or ${nf(y)}?`,nf(mx),[nf(mn),'They are equal'],'p5.3',`${x.toFixed(2)} and ${y.toFixed(2)}: compare from the left. ${nf(mx)} is greater.`)}
    const A=ri(11,95),B=ri(11,95),t=A%10+B%10;
    return HS('p.decadd',[`Write the numbers with the decimal points lined up, one under the other.`,`Add the tenths: ${A%10} + ${B%10} = ${t} tenths${t>=10?`. That is 1 whole and ${t-10} tenths, so regroup the 1`:''}.`,`Now add the ones${t>=10?', and do not forget the 1 you regrouped':''}. Keep the decimal point in line.`]),mc(`A costume needs ${nf(A/10)} yards of velvet and ${nf(B/10)} yards of satin. How many yards is that in all?`,(A+B)/10,[(A+B+10)/10,(A+B-10)/10,(A+B)/100],'p5.3',`${nf(A/10)} + ${nf(B/10)} = ${nf((A+B)/10)}.`,v=>nf(v)+(v===1?' yard':' yards'))},
  pOps5(){const t=pick(['mul','paren','mix']);
    if(t==='mul'){const a=ri(2,20),b=ri(2,9),c=ri(2,9);return HS('p.opsmul',[`Multiply before you add.`,`${b} × ${c} = ${b*c}.`,`Now add: ${a} + ${b*c} = ?`]),mc(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c],'p5.4f',`Multiply first: ${b} × ${c} = ${b*c}. Then ${a} + ${b*c} = ${a+b*c}.`,nf)}
    if(t==='paren'){const a=ri(2,12),b=ri(2,12),c=ri(2,6);return HS('p.opsparen',[`Parentheses go first.`,`${a} + ${b} = ${a+b}.`,`Now multiply: ${a+b} × ${c} = ?`]),mc(`(${a} + ${b}) × ${c} = ?`,(a+b)*c,[a+b*c,a+b+c,a*c+b],'p5.4f',`Parentheses first: ${a} + ${b} = ${a+b}. Then ${a+b} × ${c} = ${(a+b)*c}.`,nf)}
    const a=ri(2,6),b=ri(6,14),c=ri(1,5),d=ri(2,12);return HS('p.opsmix',[`Parentheses first: ${b} − ${c} = ${b-c}.`,`Next multiply: ${a} × ${b-c} = ${a*(b-c)}.`,`Last, add: ${a*(b-c)} + ${d} = ?`]),mc(`${a} × (${b} − ${c}) + ${d} = ?`,a*(b-c)+d,[a*b-c+d,a*(b-c+d),a*(b-c)-d],'p5.4f',`${b} − ${c} = ${b-c}. Then ${a} × ${b-c} = ${a*(b-c)}. Then + ${d} = ${a*(b-c)+d}.`,nf)},
  pUnknown5(){const t=pick(['add','mul','sub']);
    if(t==='add'){const a=ri(5,40),x=ri(4,50);return HS('p.unkadd',[`The box and ${a} are two parts. ${x+a} is the whole.`,`Whole − part = the other part.`,`What is ${x+a} − ${a}?`]),mc(`What number goes in the box?  □ + ${a} = ${x+a}`,x,[x+a+a,x+1,a],'p5.4b',`${x+a} − ${a} = ${x}. Check: ${x} + ${a} = ${x+a}.`,nf)}
    if(t==='mul'){const a=ri(2,9),x=ri(3,12);return HS('p.unkmul',[`The box times ${a} makes ${a*x}.`,`Use the fact family: multiplying and dividing undo each other.`,`What is ${a*x} ÷ ${a}?`]),mc(`What number goes in the box?  □ × ${a} = ${a*x}`,x,[a*x-a,x+1,a*x*a],'p5.4b',`${a*x} ÷ ${a} = ${x}. Check: ${x} × ${a} = ${a*x}.`,nf)}
    const x=ri(4,30),a=ri(5,40);return HS('p.unksub',[`${x+a} is the whole. The box is the part taken away, and ${a} is the part left.`,`Whole − part left = part taken away.`,`What is ${x+a} − ${a}?`]),mc(`What number goes in the box?  ${x+a} − □ = ${a}`,x,[x+a+a,a,x+2],'p5.4b',`${x+a} − ${a} = ${x}. Check: ${x+a} − ${x} = ${a}.`,nf)},
  pEquiv5(){const P=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[1,6],[5,6]],[n,d]=pick(P),k=ri(2,5);
    if(Math.random()<.5)return HS('p.equp',[`Equal fractions name the same amount with different-size pieces.`,`The bottom went from ${d} to ${d*k}, because ${d} × ${k} = ${d*k}.`,`Do the same to the top: ${n} × ${k} = ?`]),mc(`${n}/${d} = ?/${d*k}`,n*k,[n+k,n*k+1,d*k-n*k===n*k?n*k+2:d*k-n*k],'p4.3',`Multiply the top and the bottom by ${k}: ${n*k}/${d*k}.`,v=>v+'/'+(d*k));
    return HS('p.eqdown',[`Simplest form: no number bigger than 1 divides both the top and the bottom.`,`Find the biggest number that divides both ${n*k} and ${d*k}. List what divides each one.`,`Divide the top and the bottom by that number.`]),mc(`What is ${n*k}/${d*k} in simplest form?`,`${n}/${d}`,[`${d}/${n}`,`${n*k}/${d}`,`${n+1}/${d+1}`],'p4.3',`Divide both by ${k}: ${n*k} ÷ ${k} = ${n} and ${d*k} ÷ ${k} = ${d}.`)},
  pPattern5(){const t=pick(['mul','add','which']),a=ri(2,9);
    if(t==='mul'){const x=ri(3,12);return HS('p.patmul',[`The rule y = ${a}x means: multiply x by ${a} to get y.`,`Put ${x} in for x.`,`What is ${a} × ${x}?`]),mc(`A ticket pattern follows the rule y = ${a}x. What is y when x = ${x}?`,a*x,[a+x,a*x+a,a*x-1],'p5.4c',`y = ${a} × ${x} = ${a*x}.`,v=>'y = '+nf(v))}
    if(t==='add'){const x=ri(3,20);return HS('p.patadd',[`The rule y = x + ${a} means: add ${a} to x to get y.`,`Put ${x} in for x.`,`What is ${x} + ${a}?`]),mc(`A seat pattern follows the rule y = x + ${a}. What is y when x = ${x}?`,x+a,[a*x,x+a+1,x-a>0?x-a:x+a+2],'p5.4c',`y = ${x} + ${a} = ${x+a}.`,v=>'y = '+nf(v))}
    const mul=Math.random()<.5,ys=[1,2,3,4].map(x=>mul?a*x:x+a);
    return HS('p.patwhich',[`Test each rule with the first pair: x = 1 and y = ${ys[0]}.`,`Then test it with the second pair: x = 2 and y = ${ys[1]}. The rule has to work for every pair.`,`If y grows by the same amount each time AND x = 1 gives that amount, it is a multiplying rule. If y is always the same amount more than x, it is an adding rule.`]),mc(`Which rule fits this table?  x: 1, 2, 3, 4   y: ${ys.join(', ')}`,mul?`y = ${a}x`:`y = x + ${a}`,[mul?`y = x + ${a}`:`y = ${a}x`,mul?`y = x + ${a-1}`:`y = ${a+1}x`,mul?`y = ${a+1}x`:`y = x + ${a+1}`],'p5.4c',mul?`Every y is ${a} times its x: ${a} × 1, ${a} × 2, ${a} × 3, ${a} × 4.`:`Every y is ${a} more than its x.`)},
  pRect5(){const l=ri(4,15),w=ri(3,9),t=pick(['area','perim','side']);
    if(t==='area')return HS('p.rarea',[`Area is the space inside. Picture the stage covered in 1-foot squares.`,`There are ${w} rows with ${l} squares in each row.`,`Area = length × width. What is ${l} × ${w}?`]),mc(`A rectangular stage is ${l} feet long and ${w} feet wide. What is its area?`,l*w,[2*(l+w),l+w,l*w+l],'p5.4h',`Area = ${l} × ${w} = ${l*w} square feet.`,v=>nf(v)+' sq ft');
    if(t==='perim')return HS('p.rperim',[`Perimeter is the distance all the way around.`,`The four sides are ${l}, ${w}, ${l} and ${w} feet.`,`${l} + ${w} = ${l+w}, and there are two of those.`]),mc(`A rectangular stage is ${l} feet long and ${w} feet wide. How much trim goes all the way around it?`,2*(l+w),[l*w,l+w,2*l+w],'p5.4h',`${l} + ${w} + ${l} + ${w} = ${2*(l+w)} feet.`,v=>nf(v)+' ft');
    return HS('p.rside',[`Area = length × width, so ${l*w} = ${l} × width.`,`Undo the multiplying with division.`,`What is ${l*w} ÷ ${l}?`]),mc(`A rectangular rug has an area of ${l*w} square feet. It is ${l} feet long. How wide is it?`,w,[l*w-l,w+1,w+2],'p5.4h',`${l*w} ÷ ${l} = ${w} feet.`,v=>nf(v)+' ft')},
  pCoord5(){let x,y;do{x=ri(1,7);y=ri(1,7)}while(x===y);const c=28,X=v=>30+v*c,Y=v=>236-v*c;let g='';
    for(let v=0;v<=8;v++)g+=`<line x1="${X(v)}" y1="${Y(0)}" x2="${X(v)}" y2="${Y(8)}" stroke="${v?'#5a3a66':'#eadcf5'}" stroke-width="${v?1:2.5}"/><line x1="${X(0)}" y1="${Y(v)}" x2="${X(8)}" y2="${Y(v)}" stroke="${v?'#5a3a66':'#eadcf5'}" stroke-width="${v?1:2.5}"/><text x="${X(v)}" y="${Y(0)+16}" fill="#eadcf5" font-size="12" text-anchor="middle">${v}</text>${v?`<text x="${X(0)-8}" y="${Y(v)+4}" fill="#eadcf5" font-size="12" text-anchor="end">${v}</text>`:''}`;
    const art=`<svg width="270" height="262" viewBox="0 0 270 262" role="img" aria-label="A grid with one point">${g}<text x="${X(8)+2}" y="${Y(0)-6}" fill="#eadcf5" font-size="13" font-weight="800" text-anchor="end">x</text><text x="${X(0)+8}" y="${Y(8)+2}" fill="#eadcf5" font-size="13" font-weight="800">y</text><circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="#ffd166" stroke="#2a1030" stroke-width="2"/></svg>`;
    return HS('p.coord',[`An ordered pair is (x, y): how far ACROSS first, then how far UP.`,`Start at 0 and count across to the point's line.`,`Then count up to the point. Write across first, up second.`]),mc('The spotlight marks one spot on the stage grid. Which ordered pair names it?',`(${x}, ${y})`,[`(${y}, ${x})`,`(${x+1}, ${y})`,`(${x}, ${y+1})`],'p5.8',`Go across ${x}, then up ${y}: (${x}, ${y}). Across always comes first.`,null,art)}
,
  pFracMD5(){const t=pick(['mul','divw','divu']);
    if(t==='mul'){const d=pick([3,4,5,6,8]),n=ri(2,d-1),k=ri(2,6),a=d*k;
      return HS('p.fmul',[`${a} × ${n}/${d} means ${n}/${d} of ${a}.`,`First split ${a} into ${d} equal groups. How many are in one group?`,`You need ${n} of those groups. Multiply the size of one group by ${n}.`]),mc(`The costume shop has ${a} yards of ribbon. The show uses ${n}/${d} of it. How many yards is that? (${a} × ${n}/${d})`,k*n,[k,a*n,k+n,a-n,k*n+k],'p5.3f',`${a} ÷ ${d} = ${k} in each group, and ${n} groups is ${n} × ${k} = ${k*n} yards.`,fmt)}
    if(t==='divw'){const d=pick([2,3,4,5]),w=ri(2,5);
      return HS('p.fdivw',[`Picture 1/${d} of a pizza. You are cutting that piece into ${w} equal parts.`,`If every 1/${d} piece of the whole pizza were cut that way, how many small parts would the whole pizza have?`,`One small part is 1 over that number.`]),mc(`1/${d} of a pizza is shared equally by ${w} stagehands. What fraction of the whole pizza does each one get? (1/${d} ÷ ${w})`,`1/${d*w}`,[`${w}/${d}`,`1/${d+w}`,`${d*w}`,`${d}/${w}`,`1/${d*w+1}`],'p5.3f',`Cutting each 1/${d} into ${w} parts makes ${d} × ${w} = ${d*w} parts in the whole, so each part is 1/${d*w}.`)}
    const d=pick([2,3,4,5]),w=ri(2,9);
    return HS('p.fdivu',[`${w} ÷ 1/${d} asks: how many 1/${d} pieces fit in ${w} wholes?`,`One whole has ${d} pieces of size 1/${d}.`,`So ${w} wholes have ${w} groups of ${d} pieces. Multiply to count them.`]),mc(`A banner needs 1/${d} yard of fabric. How many banners can you cut from ${w} yards? (${w} ÷ 1/${d})`,`${w*d}`,[`${w}/${d}`,`${w+d}`,`1/${w*d}`,`${d}`,`${w*d+d}`],'p5.3f',`Each yard makes ${d} banners, so ${w} yards make ${w} × ${d} = ${w*d}.`)},
};
Object.keys(GEN).forEach(g=>{const f=GEN[g];GEN[g]=lv=>{const q=f.call(GEN,lv||1);q.g=q.g||g;q.lv=lv||1;return q}});
function genExample(q){if(!q||!q.g||!q.k||!GEN[q.g])return null;
  for(let i=0;i<400;i++){const x=GEN[q.g](q.lv||1);if(x.k===q.k&&(x.q!==q.q||x.key!==q.key)&&x.h)return{q:x.q===q.q?x.q+' Choices: '+x.c.slice().sort().join('; ')+'.':x.q,steps:x.h,answer:x.key,why:x.why,art:x.art}}return null}

function genAgain(q){if(!q||!q.g||!GEN[q.g])return null;
  for(let i=0;i<400;i++){const x=GEN[q.g](q.lv||1);if((!q.k||x.k===q.k)&&(x.q!==q.q||x.key!==q.key)){if(q.skill)x.skill=q.skill;return x}}return null}

let R=null;
function level(id){const r=rec(id);return Math.min(3,1+Math.floor(Math.max(0,r.clears-(+r.hc||0))/2))}
function build(m){
  if(m.kind==='math'){const lv=level(m.id),qs=[],seen=new Set();let g=0;while(qs.length<6&&g<60){const q=GEN[m.gen](lv);g++;if(!seen.has(q.q)){seen.add(q.q);qs.push(q)}}return qs.map(q=>shuf(q))}
  if(m.kind==='bank')return shuffle(window.HQ_BANKS[m.bank]).slice(0,m.n||6).map(b=>shuf({q:b.q,c:b.c,a:0,teks:m.teks,why:b.why}));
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
  $('#strikes').innerHTML=`<span>Misses</span>${Array.from({length:(R.m.strikes||STRIKES)},(_,i)=>`<i class="${i<R.wrong?'on':''}"></i>`).join('')}<span>${R.i+1>R.qs.length?R.qs.length:R.i+1} of ${R.qs.length}</span>`}
function nextQ(){
  if(R.i>=R.qs.length){finish(true);return}
  R.tries=0;R.hint=false;R.locked=false;R.pick=null;R.second=false;R.t0=performance.now();
  const q=R.qs[R.i],read=R.m.kind==='read';R.phase=read?'proof':'answer';
  drawTrack();
  const P=read?window.HQ_PASSAGES[R.m.passage]:null;
  $('#playArea').className='play'+(read?' reading':'');
  $('#playArea').innerHTML=(read?`<div class="passage" id="passage" data-rdoc="p:${esc(R.m.passage)}"><h3>${esc(P.title)}</h3><p class="dim" style="color:#6b6250;margin:0 0 8px;font-size:15px">${esc(P.genre)} · pick your answer, then tap the sentence that proves it</p>${P.s.map((s,i)=>`<button class="sent" data-s="${i+1}" data-rp="${i+1}"><sup>${i+1}</sup>${esc(s)}</button> `).join('')}</div>`:'')+
   `<div class="qbox"><div class="step" id="step">${read?'Step 1: Pick your answer':'Question '+(R.i+1)}</div>
    <div class="q" id="qText">${esc(q.q)}</div>${q.art?`<div class="art">${q.art}</div>`:''}
    <div class="choices" id="choices">${q.c.map((c,i)=>`<button class="choice" data-c="${i}">${i+1}. ${esc(c)}</button>`).join('')}</div>
    <div class="fb" id="fb" role="status">${read?'Pick the answer you think is right. Then tap the sentence in the passage that proves it.':''}</div>
    <div class="tools"><button class="btn" id="hintBtn">Small hint</button><button class="btn" id="sayBtn">Read aloud</button>${read?'<button class="btn" id="sayP">Read the passage</button>':''}<button class="btn pri hidden" id="nextBtn">Next ▶</button></div></div>`;
  $('#hintBtn').onclick=hint;$('#sayBtn').onclick=()=>speak(q.q+'. '+q.c.map((c,i)=>(i+1)+'. '+c).join('. '));
  if(read)$('#sayP').onclick=()=>speak(P.s.join(' '));
  $('#nextBtn').onclick=()=>{stopSpeak();R.i++;nextQ()};
  $$('#choices .choice').forEach(b=>b.onclick=()=>answer(+b.dataset.c));
  $$('#passage .sent').forEach(b=>b.onclick=()=>proof(+b.dataset.s,b));
  // Build 2 (Dec 14, 2026): on math questions, "Help me solve this", "Show an example", the scratch pad and the tools (never in Test Day)
  if(window.HQ_ASSESS)HQ_ASSESS.mission.mount({q,m:R.m,tools:$('#playArea .tools'),after:$('#fb'),onHelp:k=>{if(R&&!R.locked){R.helped=R.helped||{};(R.helped[R.i]=R.helped[R.i]||{})[k]=1}}});
  askFirst(q,read,P);flagBtn(q);
}
function flagBtn(q){if(!window.HQ_FLAG)return;const r0=R,qb=$('#playArea .qbox');if(!qb)return;
  HQ_FLAG.button(qb,()=>{const live=R===r0,done=live&&R.locked,wr=done?$('#choices .choice.wrong'):null,clean=s=>String(s||'').replace(/^\d+\.\s*/,'');
    return{sub:r0.m.sub,teks:q.teks,where:r0.m.name,q:q.q,c:q.c.slice(),right:q.c[q.a],pick:done?(wr?clean(wr.textContent):q.c[q.a]):(live&&R.pick!=null?q.c[R.pick]:''),ok:done?!wr:null}})}
function askFirst(q,read,P){if(!window.HQ_ASK||!HQ_ASK.on())return;const r0=R,i0=R.i,want=R.phase;R.phase='ask';
  const pa=$('#playArea'),qb=pa.querySelector('.qbox');
  HQ_ASK.gate({host:qb,hide:[$('#qText'),$('#choices'),$('#fb'),pa.querySelector('.tools')],q:q.q,sub:R.m.sub,kind:read?'reading question':'multiple choice',passage:read&&P?P.title:'',
    onDone:()=>{if(R!==r0||R.i!==i0)return;R.phase=want;R.t0=performance.now();const f=$('#choices .choice:not([disabled])');if(f)try{f.focus({preventScroll:true})}catch(e){}}})}
function hint(){
  if(!R||R.hint||R.locked)return;R.hint=true;R.hints++;
  const q=R.qs[R.i];
  if(R.phase==='proof'){R.tries=Math.max(R.tries,1);const p=q.proof[0];$('#passage').classList.add('pick');$$('#passage .sent').forEach(b=>{const s=+b.dataset.s;if(Math.abs(s-p)<=1)b.classList.add('hint')});$('#fb').innerHTML='Look at the highlighted part of the passage.'}
  else{const wrong=q.c.map((_,i)=>i).filter(i=>i!==q.a&&!$(`#choices [data-c="${i}"]`).disabled);if(!wrong.length)return;const g=pick(wrong);const b=$(`#choices [data-c="${g}"]`);if(b){b.disabled=true;b.classList.add('gone')}$('#fb').innerHTML='One wrong answer is gone.'}
  $('#hintBtn').disabled=true}
function proof(s,btn){
  if(!R||R.phase!=='proof')return;const q=R.qs[R.i];
  if(q.proof.includes(s)){btn.classList.add('yes');if(R.tries===0&&!R.hint)R.proofFirst++;R.phase='answer';
    $('#passage').classList.remove('pick');
    if(R.pick!=null){const p=R.pick;R.pick=null;$('#hintBtn').disabled=false;R.hint=false;answer(p);return}
    $('#step').textContent='Step 2: Now pick the answer';
    $$('#choices .choice').forEach(b=>{if(!b.classList.contains('gone'))b.disabled=false});$('#fb').innerHTML='<b>Good proof!</b> Now pick the answer.';$('#hintBtn').disabled=false;R.hint=false;
    const first=$('#choices .choice:not([disabled])');if(first)first.focus()}
  else{R.tries++;$('#passage').classList.add('pick');btn.classList.add('no');setTimeout(()=>btn.classList.remove('no'),900);$('#fb').innerHTML=R.tries>=2&&!R.hint?'Not that one. Try a <b>Small hint</b> if you need one.':'Not that one. Look again: which sentence answers the question?'}}
function answer(i){
  if(!R||R.locked)return;
  const q=R.qs[R.i],ok=i===q.a,sub=R.m.sub;
  if(R.phase==='proof'){const b=$(`#choices [data-c="${i}"]`);if(!b||b.disabled)return;R.pick=i;
    $$('#choices .choice').forEach(x=>{x.classList.toggle('picked',x===b);x.setAttribute('aria-pressed',String(x===b))});
    $('#passage').classList.add('pick');$('#step').textContent='Step 2: Tap the sentence that proves it';
    $('#fb').className='fb note';$('#fb').innerHTML=`You picked "<b>${esc(q.c[i])}</b>". Now tap the sentence in the passage that proves it. You can still change your pick.`;return}
  if(R.phase!=='answer')return;
  if(!ok&&!R.second&&window.HQ_ASSESS&&HQ_ASSESS.rush&&HQ_ASSESS.rush.fast(q,performance.now()-(R.t0||0))){R.second=true;R.t0=performance.now();
    const b=$(`#choices [data-c="${i}"]`);if(b){b.disabled=true;b.classList.add('gone')}
    $('#fb').className='fb';$('#fb').innerHTML=HQ_ASSESS.rush.html();$('#fb').dataset.rush='1';return}
  R.locked=true;if(R.second&&window.HQ_ASSESS&&HQ_ASSESS.rush)HQ_ASSESS.rush.note(q.teks,ok);
  $$('#choices .choice').forEach(b=>b.disabled=true);
  $(`#choices [data-c="${q.a}"]`).classList.add('right');
  if(ok){R.right++;let base=PAY[sub]||15;if(sub==='read'&&(R.tries>0))base=15;if(R.hint)base=Math.round(base/2);R.earn[q.teks]=(R.earn[q.teks]||0)+base;
    $('#fb').className='fb';$('#fb').innerHTML=`<b>Right!</b> +${base} base gems${HQ.mult(q.teks)>1?' ×'+HQ.mult(q.teks):''}.${q.why?' '+esc(q.why):''}`}
  else{R.wrong++;$(`#choices [data-c="${i}"]`).classList.add('wrong');$('#fb').className='fb bad';
    $('#fb').innerHTML=`<b>Not this time.</b> The answer is "${esc(q.c[q.a])}".${q.why?' '+esc(q.why):''}${q.proof?' The proof is sentence '+q.proof.join(' or ')+'.':''}`;
    if(q.proof)q.proof.forEach(p=>{const b=$(`#passage [data-s="${p}"]`);if(b)b.classList.add('yes')})}
  const ent={teks:q.teks,ok,help:(R.helped&&R.helped[R.i])||(R.hint?{sm:1}:null)}; /* a Small hint is help too (review 2, m9) */if(ent.help&&window.HQ_ASSESS&&HQ_ASSESS.own&&HQ_ASSESS.own.can&&!HQ_ASSESS.own.can(q))ent.nf=1; /* a kind with no "on your own" follow-up (reading): the parent pages say so */if(R.second){if(ok)ent.second=true;else ent.fast=true}
  R.log=(R.log||[]);R.log.push(ent);
  if(R.m.track&&window.HQ_QMISS){try{const w=HQ.wallet();HQ_QMISS.note(w,{q:q.q,right:q.c[q.a],pick:ok?'':q.c[i],ok,mname:R.m.name});HQ.saveWallet(w)}catch(e){}}
  if(ok&&ent.help&&window.HQ_ASSESS&&HQ_ASSESS.mission.answered)HQ_ASSESS.mission.answered({q,ok,helped:true,after:$('#fb'),onOwn:r=>{ent.own=!!r}});
  drawTrack();
  if(R.wrong>=(R.m.strikes||STRIKES)){ /* a long Final Review round allows 4 misses (Dec 15, 2026) */$('#nextBtn').textContent='See what happened ▶';$('#nextBtn').onclick=()=>finish(false)}
  else if(R.i+1>=R.qs.length){$('#nextBtn').textContent='Finish ▶'}
  $('#nextBtn').classList.remove('hidden');$('#nextBtn').focus()}
function finish(cleared,quit){
  stopSpeak();if(!R)return;const m=R.m,d=today();
  let total=0;const lines=[];
  const per={};(R.log||[]).forEach(x=>{const p=per[x.teks]||(per[x.teks]={n:0,c:0});p.n++;if(x.ok)p.c++});
  for(const t in per)HQ.tally(t,per[t].n,per[t].c);
  const hn=(R.log||[]).filter(x=>x.ok&&x.help&&x.own!==true).length,withHelp=!!cleared&&(hn>=2||hn*2>=R.right)&&hn>0,lvB=level(m.id);
  for(const t in R.earn){const got=HQ.earn(R.earn[t],t,m.id,'answers');total+=got;lines.push(`${esc(HQ.TEKS[t].name)}: +${got}${HQ.mult(t)>1?' (×'+HQ.mult(t)+')':''}`)}
  const st=cleared?(R.wrong===0?3:R.wrong===1?2:1):0;
  if(cleared){const got=HQ.earn(PAY.clear,m.teks,m.id,'clear');total+=got;lines.push(`Mission cleared: +${got}`)}
  const w=HQ.wallet();const r=w.missions[m.id]||{plays:0,clears:0,best:0,lost:0,lastClear:''};
  r.plays++;if(cleared){r.clears++;if(withHelp)r.hc=(+r.hc||0)+1;r.best=Math.max(r.best,st);r.lastClear=d}else if(!quit)r.lost++;
  w.missions[m.id]=r;
  if(m.kind==='read'){w.proof=w.proof||{n:0,first:0};w.proof.n+=R.qs.slice(0,R.i+1).length;w.proof.first+=R.proofFirst}
  if(R.hints){w.hints=(w.hints||0)+R.hints}
  HQ.saveWallet(w);
  const lv=level(m.id),SCHPCT=null;
  const title=cleared?(st===3?'Standing ovation!':'Scene complete!'):quit?'Intermission':'The curtain came down early!';
  const msg=cleared?(lv>lvB?`Level up! ${esc(m.name)} gets harder next time (level ${lv}).`:withHelp?'Cleared with help: that still counts as cleared. Clear it once on your own to level up.':'Clear it again to level up.'):quit?'You kept every gem you earned.':`${(m.strikes||STRIKES)===4?'Four':'Three'} misses and the curtain came down. You keep the gems you earned. Read the explanations, then take it from the top!`;
  $('#resBody').innerHTML=`<h2 style="color:${cleared?'var(--yel)':'var(--ink)'}">${title}</h2>${cleared?`<div class="big">${stars(st)}</div>`:''}
   <div class="got"><svg class="coin" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 4h14l5 7-12 14L2 11z" fill="#ff7ab6" stroke="#9b1d5e" stroke-width="2"/><path d="M2 11h24M9 4l5 21M19 4l-5 21" stroke="#ffd1e6" stroke-width="1.2" fill="none"/></svg>+${total} Spotlight Gems</div>
   <p>${R.right} right, ${R.wrong} missed${m.kind==='read'?` · proved it first try ${R.proofFirst} of ${R.qs.length}`:''}${R.hints?` · ${R.hints} hint${R.hints>1?'s':''}`:''}</p>
   ${lines.length?`<ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}<p class="dim">${msg}</p>
   <div class="acts"><button class="btn pri" id="againBtn">${cleared?'Play again':'Take it from the top'}</button><button class="btn" id="homeBtn2">Back to HQ</button>${!quit&&LESSONS[m.teks]&&R.wrong>=2?`<button class="btn" data-lesson="${esc(m.teks)}" data-mission="${esc(m.id)}">📘 Review the lesson</button>`:''}<a class="btn" href="studio/" style="text-decoration:none;display:inline-flex;align-items:center">Starstitch Studio</a></div>`;
  // Build 2: count help used, and add "Practice to help" after 2 or more misses on one skill
  const ASX=window.HQ_ASSESS?HQ_ASSESS.noteAnswers((R.log||[]).filter(x=>!x.fast),{mode:'m',ref:m.id}):'';
  const id=m.id,schRes={right:R.right,wrong:R.wrong,cleared:!!cleared,stars:st,quit:!!quit,pct:SCHPCT,hp:withHelp?1:0};R=null;show('results');
  if(total)HQ.pop(total,'');
  $('#againBtn').onclick=()=>startMission(id);$('#homeBtn2').onclick=goHome;$('#againBtn').focus();
  // School tools (Dec 14, 2026): save the score, and an assigned mission turns Done when it is cleared
  if(window.HQ_CLASS){const h=HQ_CLASS.onMission(id,schRes);if(h)$('#resBody').insertAdjacentHTML('beforeend',h)}
  if(window.HQ_ASSESS)$('#resBody').insertAdjacentHTML('beforeend',ASX+(quit?'':HQ_ASSESS.rateHtml('m',id)))
  bonusRound(m,quit,cleared)}
document.addEventListener('keydown',e=>{
  if($('#mission').classList.contains('hidden')||!R)return;
  if(e.target&&e.target.closest&&e.target.closest('input,textarea,select,[contenteditable]'))return; // typing a code or a note
  if(/^[1-4]$/.test(e.key)){const b=$(`#choices [data-c="${+e.key-1}"]`);if(b&&!b.disabled){e.preventDefault();b.click()}}
  else if(e.key==='Enter'&&!$('#nextBtn').classList.contains('hidden')&&document.activeElement!==$('#nextBtn')){e.preventDefault();$('#nextBtn').click()}});

const BONUS_KINDS=['math','bank','read'];
function bonusItems(m){if(!window.HQ_Q||!window.HQ_ASSESS||!m||!BONUS_KINDS.includes(m.kind))return[];const all=HQ_ASSESS.qItems(m.sub);if(!all.length)return[];
  const same=shuffle(all.filter(x=>x.teks===m.teks)),rest=shuffle(all.filter(x=>x.teks!==m.teks)),out=[];
  for(const x of same.concat(rest)){if(out.length>=2)break;if(!out.some(y=>y.t===x.t))out.push(x)}return out}
function bonusRound(m,quit,cleared){if(quit||!cleared||!window.HQ_Q)return;const items=bonusItems(m);if(!items.length)return;const body=$('#resBody');if(!body)return;
  const box=document.createElement('div');box.id='qtBonus';body.appendChild(box);
  const pay=bonusPays(m.id);
  HQ_Q.round(box,items,{inviteText:pay?'':'Want one more? Encore gems for this mission come once a day, and you already got them today. An Encore question is still good practice, and a miss costs nothing.',
    onSkip:()=>{const a=$('#againBtn');if(a)try{a.focus({preventScroll:true})}catch(e){}},onAnswer:(it,res)=>{HQ.tally(it.teks,1,res.ok?1:0,true);if(!res.ok)return'';if(!pay)return'';bonusPaid(m.id);const got=HQ.earn(PAY[m.sub]||15,it.teks,m.id,'bonus question');if(got)HQ.pop(got,it.teks,'bonus');return got?`+${got} Spotlight Gems.`:''}})}
function dayKey(){const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')}
function bonusPays(id){const b=HQ.wallet().bonusDay;return!(b&&b.d===dayKey()&&Array.isArray(b.ids)&&b.ids.includes(String(id)))}
function bonusPaid(id){const w=HQ.wallet();let b=w.bonusDay;if(!b||typeof b!=='object'||b.d!==dayKey()||!Array.isArray(b.ids))b={d:dayKey(),ids:[]};
  if(!b.ids.includes(String(id)))b.ids.push(String(id));b.ids=b.ids.slice(-200);w.bonusDay=b;HQ.saveWallet(w)}

function teksRows(sub){const w=HQ.wallet();return window.HQ_TEKS.filter(t=>t.sub===sub).map(t=>{const ms=M.filter(m=>m.teks===t.id||(m.kind==='read'&&window.HQ_PASSAGES[m.passage].q.some(q=>q.teks===t.id)));const s=w.teks[t.id];
  return`<tr><td>${esc(t.code)}</td><td>${esc(t.name)}${t.topic?`<br><span class="dim" style="font-size:13px">Class topic: ${esc(t.topic)}</span>`:''}</td><td>${tag(t.id)}</td><td>${ms.length?ms.filter(m=>m.kind!=='soon').map(m=>esc(m.name)).join(', ')||'Lab coming':'<span class="dim">Coming</span>'}</td><td class="n">${s&&s.n?Math.round(100*s.c/s.n)+'% of '+s.n:'—'}</td><td class="n">${s?fmt(s.coins):0}</td></tr>`}).join('')}
const NEWS=`<div class="news" id="news-2026-12-16-scifinal"><h3>December 16, 2026 — Science Final Review</h3><ul><li>Six new missions in the Science wing: Science Final Review 1 to 5 (matter and density, elements and changes, forces, energy, and waves and engineering) plus a Mix of 12 picked from all 53 questions.</li><li>The questions cover what your class worked on this fall: states of matter, mixtures, density, metals and nonmetals, physical and chemical changes, forces, energy, circuits, waves and the design process.</li><li>Every question starts with "what is it asking?", each round gives you four misses, and a kind explanation follows every answer. Right answers earn 20 Spotlight Gems and clearing a round adds 40.</li><li>Dad can see each question you missed in the Parent corner, just like the social studies review.</li></ul><p><b>Why:</b> Your science final is December 17. Going over all five topics tonight is the best way to walk in ready.</p></div><div class="news" id="news-2026-12-16-qmiss"><h3>December 16, 2026 — Question by question</h3><ul><li>Every Final Review question she answers is now remembered: how many times she saw it, how many times she missed it, what she picked and the right answer.</li><li>The Parent corner has a new "Final Review: question by question" panel, missed questions first. Parent HQ shows the same list for her.</li><li>Gems and missions work exactly as before.</li></ul><p><b>Why:</b> Dad wanted to see exactly which questions to go over before the Dec 16 social studies final, not just a score per topic.</p></div><div class="news" id="news-2026-12-15-ssfinal"><h3>December 15, 2026 — Social Studies Final Review</h3><ul>
<li>Six new missions in the Social Studies wing, made from your class review set: all 44 questions, in five Final Review rounds (Latin America land and water, culture and religion, maps and where people live, government and economy, and a map check with 3 extra map questions) plus a Final Review Mix of 12 questions picked from all of them.</li>
<li>Each round asks every one of its questions, and every question starts with "what is it asking?" like all your missions. The longer rounds give you four misses instead of three.</li>
<li>Right answers earn 20 Spotlight Gems each and clearing a round adds 40, so finishing your review fills your gem bank.</li>
<li>Your class set showed maps for questions 40 to 44. Those pictures weren't sent, so Map Check tells each map in words.</li></ul>
<p><b>Why:</b> Your Social Studies final is December 16. Going over every question tonight, with a kind explanation after each answer, is the best way to walk in ready.</p></div>
<div class="news" id="news-2026-12-15-qcheck"><h3>December 15, 2026 — First: what is the question asking? Plus a 🚩 flag</h3><ul>
<li>Before the answers show, a mission question now asks you to say what the question wants you to do, in your own words, and name its key words. Tap <b>🎤 Say it</b> to talk, or type it. The little starters help you begin.</li>
<li>Don't know a word? Tap it. Glossary words show their meaning, and on claude.ai Claude explains any other word.</li>
<li>On claude.ai, Claude checks your words (never the answer). If it's not quite right, you get one helpful question and another try. After two tries you see one way to say it, and the answers show.</li>
<li>It's on every question screen: wing missions, the Encore round, Tests and practice, readiness checks, and the Quick check at the end of a lesson, a video's <b>Did you catch it?</b> (no word meanings in those two, so a meaning can't give the answer away), and the games inside: Energy Detective, Pebble's Atelier, The Script Doctor and World Tour. A reading passage or a map stays in view while you explain.</li>
<li>New: a <b>🚩 Flag this question</b> button on every question screen above. Use it when you got one wrong and don't get why, when you think the question or answer has a mistake, or when you can't tell what it's asking. Add a note if you want. Your grown-ups see it in Parent HQ.</li>
<li>Fixed the same day: with a keyboard or a controller, a new question starts on the first answer again, not on the How it works button.</li>
<li>For grown-ups: the Parent corner report has a <b>Question check</b> section with the last explanations, the words looked up most, and an on/off switch, plus a <b>Flagged questions</b> list.</li></ul>
<p><b>Why:</b> Your grown-ups noticed questions get read fast and answers get hunted for. Saying what a question asks before you answer is how good readers and test takers work, in the Learning Center and on STAAR. Key words like NOT, best and each change what a question wants, so name them too. The 🚩 flag sends a question you're stuck on, or one that looks wrong, straight to your grown-ups so you can go over it together.</p></div>
<div class="news" id="news-2026-12-14-vfix"><h3>December 14, 2026 — Teaching videos: fixes after review</h3><ul>
<li><b>The voice never gets stuck.</b> If a sentence is not read out in time, the video moves on by itself, and after two misses it keeps going at reading speed.</li>
<li><b>Back works.</b> The Back button, a link or a swipe back closes the video and leaves you on the page you were on, even after the page was reloaded.</li>
<li><b>Watching counts when you watch.</b> A video earns its ✓ and its Spotlight Gems when most of it was really played. Playing the same part again and again does not count twice. Skipping to the end still shows the questions.</li>
<li><b>Always something moving:</b> something in the picture moves at least every few seconds while the voice talks, and the background drifts gently (Calm mode turns this off). Several videos have new moving pictures: a balance scale that tips with evidence for arguments, a hopping dot on a number line for inequalities, a stage for plays, and a circuit that goes dark when the switch opens. The last scene of each video shows the idea moving too, not a card of words: two scales check their answers, a rule machine tests numbers, songs add up to a playlist, a pebble travels the rock cycle, a bouncing ball turns height into heat, and 15 republics each get their own flag. Lines no longer run through words.</li>
<li><b>Phones:</b> the picture fills the screen width, words in it are bigger, and all the buttons fit on one row. Captions keep one size, so the buttons never jump. No words get cut off at the edge of the picture, and no labels bump into each other, on a phone or a TV. Long titles fit on one line. Long videos like the courtroom argument and the inequality number lines are laid out taller on a phone, so the picture uses the whole screen and the words are bigger. Other pictures with two halves are stacked taller by themselves, and long titles get a short name on a phone.</li></ul>
<p><b>Why:</b> after a careful review, a few things got in the way of learning: a voice that could hang, a Back button that did not close the video, pictures that sat still or were too small on a phone, and videos that were mostly words. A picture that moves shows the idea better than a list.</p></div>
<div class="news" id="news-2026-12-14-videos"><h3>December 14, 2026 — Teaching videos</h3><ul>
<li><b>Short videos</b> (about 1 to 2 minutes) that show an idea with moving pictures and a voice that reads along. Every subject has some now: math, English, science and social studies, 4 in each. More come in each release.</li>
<li><b>Where to find them:</b> a <b>Watch it</b> button at the start of a lesson that has a video, a ▶ on mission cards, and a <b>Videos</b> shelf in each wing with a ✓ on the ones you watched.</li>
<li><b>Controls:</b> play and pause, back 10 seconds, next scene, a speed button, captions (CC) and a big-screen button. It works with touch, the keyboard and a controller, and it stops by itself if you leave the page.</li>
<li>At the end, <b>Did you catch it?</b> asks 2 quick questions. They never lock anything. Right answers earn a few Spotlight Gems, once a day.</li>
<li><b>For grown-ups:</b> the Parent corner shows which videos were watched for each skill, and Teach this tonight has a button to watch one together.</li></ul>
<p><b>Why:</b> some ideas are easier to see than to read. A short video before the examples gives a picture to hold on to, and you can watch it again any time.</p></div>
<div class="news" id="news-2026-12-14-ptfix"><h3>December 14, 2026 — Parent tools: fixes after review</h3><ul>
<li><b>No doubles in To do:</b> if the same thing is already on your list for the same day, a week plan never adds it again.</li>
<li><b>Worksheets</b> fit on one page, with a box next to each math question to show your work. The answer key prints on its own page.</li>
<li><b>For grown-ups:</b> Teach this tonight and This week are now at the top of the Parent corner. Answer keys and Teach this tonight open with the parent PIN. Every skill has a How to teach this card, and guides can be printed.</li>
<li>Some guides got better (number patterns, and adding and subtracting negative numbers). Nothing new is locked, and nothing costs gems.</li></ul>
<p><b>Why:</b> a review found that a week plan could put the same work in To do twice, and that worksheets spilled onto a second page.</p></div>
<div class="news" id="news-2026-12-14-parent"><h3>December 14, 2026 — Parent tools</h3><ul>
<li><b>For grown-ups, in the Parent corner:</b> a <b>week planner</b>. They can put lessons, missions, checks and practice on the days of the week, and Save turns them into your To do list with a due day.</li>
<li><b>How to teach this:</b> every lesson has a short card for grown-ups: the big idea, what to draw in your notebook together, two usual mistakes and three questions to ask you.</li>
<li><b>Teach this tonight</b> picks up to 3 skills worth a short notebook lesson, and finds the skill underneath that helps most.</li>
<li><b>Worksheets</b> with an answer key, ready to print on the family website.</li>
<li>The HQ remembers the last screen you were on, so Parent HQ can show what you are working on. Nothing new is locked, and nothing costs Spotlight Gems.</li></ul>
<p><b>Why:</b> Mom and Dad wanted the teacher tools from school at home, so the help you get matches what you are learning.</p></div>
<div class="news" id="news-2026-12-14-qtfix2"><h3>December 14, 2026 — New kinds of questions: controller and TV polish</h3><ul>
<li><b>With a controller,</b> pressing down always ends on <b>Check my answer</b> after the last card, in every kind of question (on "Put in order" it used to skip past Check). The very first A press after picking up a controller counts now too.</li>
<li><b>On the TV,</b> Check fits on the first screen of a question, with the "Picked 1 of 2" note right beside it.</li>
<li>"Pick all that apply" questions say what to pick once: <b>Choose all that apply</b> or <b>Choose 2</b>.</li>
<li>The coin pop-up sits under the top bar, so it no longer covers the words up there.</li>
<li><b>Typed numbers</b> are exact: "3 5" is not 35 and "+3" is not 3.</li>
<li><b>Encore gems</b> come with the first clear of a mission each day; a replay that day is practice only.</li>
</ul><p><b>Why:</b> A kid with a controller should never wonder how to hand in an answer, and replaying one easy mission should not be a coin machine.</p></div>
<div class="news" id="news-2026-12-14-qtfix"><h3>December 14, 2026 — New kinds of questions: fixes</h3><ul>
<li><b>Fairer checks:</b> a new kind of question in a readiness check or benchmark is still scored and shown, but it can never turn "Ready" into "warm up" and never adds a "Practice to help". At most one per skill.</li>
<li><b>Typed answers are fussier about the right things:</b> numbers must be exact (3.5 is not 35), and a different real word is not a spelling slip ("sound" is not "round"). Two swapped letters in a long word still count as one slip. The letter keys have numbers now.</li>
<li><b>Number lines on a phone</b> stand up tall, so every tick has a big button right next to it.</li>
<li><b>With a controller,</b> the ring starts on the question's first card or ▼ button, and the d-pad reaches every card before Check.</li>
<li><b>The Encore round</b> waits until after "How do you feel about this one?", as one card: <b>Try it</b> or <b>Not now</b>. It only comes after a cleared mission.</li>
<li><b>Clearer answers:</b> matched pairs show with →, a wrong match marks both cards, a wrong ✗ never runs into the words, and sort groups take a tap anywhere in the box.</li>
</ul><p><b>Why:</b> A new kind of question should be a fun extra, never a new way to lose. These fixes came from three reviews of the first build.</p></div>
<div class="news" id="news-2026-12-14-qtypes"><h3>December 14, 2026 — New kinds of questions</h3><ul>
<li><b>Six new kinds of questions,</b> like the ones on real tests: <b>pick all that apply</b>, <b>put in order</b>, <b>match pairs</b>, <b>sort into groups</b>, <b>tap the right spot</b> on a picture, and <b>type the answer</b>.</li>
<li><b>Try them first:</b> every wing (Math, English, Science and Social Studies) has a <b>🆕 New question types</b> button under Check yourself. Each one is checked right away, with an explanation.</li>
<li><b>Encore round:</b> after a mission you get one or two new-kind questions for extra Spotlight Gems. A miss there costs nothing, and your mission score stays the same.</li>
<li><b>In benchmarks and readiness checks,</b> one or two questions are new kinds now. Same number of questions, still no hints.</li>
<li><b>Partial credit is shown</b> ("3 of 4 in the right place"), but a question counts as right only when all of it is right.</li>
<li><b>They all work with touch, a mouse, a keyboard or a controller:</b> drag cards or use ▲ ▼, tap a card then its partner, and use the <b>🔤 Letter keys</b> to type with a controller. The first time you see each kind, a short "How this works" tip shows up; tap Got it to hide it.</li>
<li><b>Examples to try:</b> sort equations by their solution, tap the stage direction on a script page, type "personification".</li>
</ul><p><b>Why:</b> Real tests use these kinds of questions, and a new kind of question can trip you up even when you know the answer. Practicing them here first means test day has no surprises.</p></div>
<div class="news" id="news-2026-12-14-r3"><h3>December 14, 2026 — Third-review fixes</h3><ul>
<li><b>One button to lock in a typed answer:</b> the big yellow <b>Lock it in ✓</b> key on the number pad. On a keyboard, Enter does the same thing.</li>
<li><b>On a phone,</b> tapping the answer box no longer brings up the phone keyboard on top of the number pad.</li>
<li><b>Your Spotlight Gems count goes up right away</b> when you earn some, and on a phone the pop-up sits under the top bar so it never hides the count.</li>
<li><b>Show an example on a phone:</b> your own question stays pinned above the example.</li>
<li><b>Controller:</b> the yellow ring follows you to each new screen, jumps to <b>Next</b> after you lock in an answer, and stays inside a pop-up until you close it. A controller with a stuck button is ignored.</li>
<li><b>One way out of a test:</b> a button that says what it leaves, like <b>◀ Leave test</b>.</li>
<li><b>Now one on your own</b> also comes after a right answer with a Small hint. It is still your choice, and a miss there never counts against you.</li>
<li><b>If this device runs out of space,</b> a note asks you to get a grown-up, so no progress is lost without anyone knowing.</li>
<li><b>Small fixes:</b> the calendar shows one mark for a day with work due, and a finished item is listed once in Done.</li>
<li><b>For parents:</b> a skill only reads <b>Mastered</b> when most of its right answers came without help (or from a benchmark, which has no help). A skill done mostly with hints stops at <b>Got it</b>, and Quick look and Where to focus say "leans on help". This changes the parent report only: nothing a kid sees or has to do is different. The help table now counts Small hints.</li></ul>
<p><b>Why:</b> A third review found the home banner squeezed on a phone, two buttons that did the same thing, a controller ring that could slip behind a pop-up, and a parent report that could call a skill mastered when every answer used a hint.</p></div>
<div class="news" id="news-2026-12-14-pad"><h3>December 14, 2026 — Number pad, controller and second-review fixes</h3><ul>
<li><b>Number pad:</b> a question that asks you to type a number now has big number keys right under it. Tap them, click them, or type on a keyboard. The number you type is big and easy to read.</li>
<li><b>Controller on the TV:</b> press any button to wake the controller, move the yellow ring with the d-pad or stick, and press A to pick. It works on every Spotlight HQ screen. No button ever makes you leave.</li>
<li><b>Backstage moved up:</b> Starstitch Studio is right under the picture on the home screen.</li>
<li><b>Math tools on a phone:</b> the tool is the first thing you see. The number line's extra buttons are behind <b>Options</b>.</li>
<li><b>Reading tools</b> are never cut off: on a wide screen they wrap to a second row.</li>
<li><b>Glossary words:</b> the meaning opens under the word, not on top of it. A <b>Words on this page</b> button lists them all, so a controller can reach them too.</li>
<li><b>Help never counts against you:</b> a right answer with a hint counts as right, just like before. Missing the extra "on your own" question changes nothing.</li>
<li><b>Small fixes:</b> "1 team" not "1 teams", your pick shows in yellow until it is checked, and a tablet gets a roomier home screen.</li>
<li><b>For parents:</b> answers from benchmarks, checks, tasks and practice show in the reports but can never set off a refresher lesson or a lock: only mission answers do, as before. If the device runs out of storage, old sync safety copies are cleared first and the Parent corner says so. Things you remove (an assignment, a playlist, a highlight) stay removed after a two-device merge.</li></ul>
<p><b>Why:</b> A second review found that hints could bring a refresher lesson sooner, which broke the rule that an update never makes things harder. That is undone. It also found typed answers could not be entered from the couch, and a few things were cut off on the TV and on a phone.</p></div>
<div class="news" id="news-2026-12-14-fixes"><h3>December 14, 2026 — Fixes after review</h3><ul>
<li><b>Home is simpler:</b> your plan is one list at the top, with anything on your To do first. Your school work is now one small strip, the <b>Call board</b>. The top bar is one row on a phone.</li>
<li><b>Now one on your own:</b> when you get a question right with a hint, <b>Help me solve this</b> or an example, you keep your Spotlight Gems. Then you can try one more like it with no hints, for +10. You can skip it, and a miss there never counts against you.</li>
<li><b>Read it again:</b> if you miss a question with a very quick tap, you get one free second look. The quick tap does not count.</li>
<li><b>Check my answers:</b> a benchmark now waits until the end. Look over every answer, change any you like, then tap to score it.</li>
<li><b>Type your answer:</b> some benchmark and showcase task questions ask you to type a number, like the STAAR test does.</li>
<li><b>Two new showcase tasks:</b> <b>Costume Shop Order</b> and <b>Tour Bus Map</b>. That makes three.</li>
<li><b>Reading:</b> pick your answer first, then tap the sentence that proves it. You can change your pick until you prove it. Sentences are no longer all underlined.</li>
<li><b>Math tools</b> open in the bottom half of a phone screen, so you can always see the question and the answers. Tap <b>Hide</b> to tuck them away.</li>
<li><b>Glossary:</b> it opens on this month's words. Spanish starts off: tap <b>Español</b> to see it. Some meanings were made clearer.</li>
<li><b>Fixed:</b> an inequality question could have two right answers. A test now works every kind of question out again to make sure there is exactly one right answer.</li>
<li><b>For parents:</b> the Parent corner starts with Quick look and Where to focus, and the long lists are folded. Parent HQ shows This week, Next up and Needs you first for each kid. Saves from two devices now merge school work, tests and notes field by field. Math topics are now timed to finish before STAAR (April 20–30, 2027), in the same order as her class; a few topics moved a month, which can change the timing bonus on them.</li></ul>
<p><b>Why:</b> Three reviewers checked the new school tools for bugs, looks and learning. These changes fix what they found, so the screen is calmer and a right answer means you really know it. Nothing got harder, and nothing was taken away.</p></div>
<div class="news" id="news-2026-12-14-reader"><h3>December 14, 2026 — Reader, glossary and settings</h3><ul>
<li><b>Highlighter:</b> in any lesson or Script Room passage, drag across words to highlight them in yellow, green or pink. Or turn on <b>🖍 Highlighter</b> and tap a sentence. Add a note to a highlight or to a whole paragraph, and bookmark a page.</li>
<li><b>My notes:</b> every highlight, note and bookmark in one list, by lesson. Tap <b>Go back to it</b> to jump to the spot. Your older lesson notes are there too.</li>
<li><b>Glossary:</b> the key words for every unit, in English and Spanish, with a search box. Tap 🔊 to hear a word. In lessons, glossary words have a dotted line under them: tap one to see what it means.</li>
<li><b>Settings (the ⚙️ at the top):</b> read-aloud speed, bigger text, easier-to-read letters, high contrast, a calm screen with less motion, and Spanish on or off in the glossary. They are saved with your progress.</li>
<li><b>Math in class order:</b> the Math wing now follows the same topic order as your math class, and every math card shows its <b>Class topic</b>. Nothing got locked: skills ahead of your class still pay double.</li>
<li><b>For parents:</b> the Parent corner now shows mastery for every TEKS (Not started, Practicing, Got it, Mastered), a week-by-week graph, and time on task by subject and by day.</li></ul>
<p><b>Why:</b> Dad wanted your HQ to work like the tools at school: mark up what you read, look up a word, make the screen fit you, and meet each math topic here before your class gets to it.</p></div>
<div class="news" id="news-2026-12-14-tests"><h3>December 14, 2026 — Tests, help and math tools</h3><ul>
<li><b>Warm-up check:</b> before a math unit, answer 6 quick questions on the skills it builds on. It tells you if you are ready or if a warm-up would help. You can start the unit either way.</li>
<li><b>Dress rehearsal:</b> a mix of questions from every skill you have cleared in a wing. You see your score for each skill.</li>
<li><b>Showcase task: Opening Night Budget.</b> One real problem in 6 parts: run the money for the spring show. Each part earns a point.</li>
<li><b>How do you feel?</b> After a lesson or a mission, tap <b>I've got it</b>, <b>Almost</b> or <b>Need help</b>. Need help tells Mom or Dad.</li>
<li><b>Practice to help:</b> miss 2 on the same skill and your HQ adds a short practice to your To do. It starts with the skill underneath. It is never late and pays +5.</li>
<li><b>Help me solve this</b> and <b>Show an example</b> on math questions: hints for your own question, one at a time, or a worked problem like it. You keep all your gems. (Not in tests.)</li>
<li><b>Scratch pad:</b> draw your work next to any math question with a mouse, finger or pen. Closing it erases it.</li>
<li><b>Math tools:</b> a number line with negatives, algebra tiles, a four-quadrant graph and a ratio table. Find them on math questions and in the Math wing.</li></ul>
<p><b>Why:</b> Dad wanted Spotlight HQ to check what you know the way school does, and to help you right when a question gets hard.</p></div>
<div class="news" id="news-2026-12-14-school"><h3>December 14, 2026 — School tools</h3><ul>
<li><b>Call board:</b> one small strip on your home screen: To do, Calendar, new notes and what is due next. Each wing shows a number when that class has something for you.</li>
<li><b>To do:</b> Mom or Dad can pick a mission or lesson for you with a due date. It turns to Done by itself when you clear it. Finish on time for +10 Spotlight Gems.</li>
<li>A little late? That is OK. Nothing is taken away and nothing locks: you can still do it.</li>
<li><b>Calendar:</b> see your due dates, school breaks and what your class is working on each month. Tap a day to see what is due.</li>
<li><b>Notes:</b> Mom or Dad can write you a note about a mission, and can ask you to take one from the top. Tap <b>Got it</b> when you have read it.</li>
<li><b>Set lists:</b> a set of missions to do in order, on one card that shows how far you are (like 3 of 5 done). Finish the whole set list on time for +20.</li></ul>
<p><b>Why:</b> Dad wanted Spotlight HQ to work more like school does, so you always know what to do next and when it is due.</p></div>
<div class="news"><h3>December 5, 2026 — Marquee look</h3><ul>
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
function reportPanel(w){if(!window.HQ_REPORT)return'';const subs={};Object.keys(SUB).forEach(s=>subs[s]=SUB[s].name);
  return`<div class="panel" id="rpParent"><h3>Mastery, progress and time</h3><p class="dim">One line for every TEKS, from lessons, mission answers, benchmarks and readiness checks. Then how the weeks are going, and how long ${'she'} really spent on each subject.</p>${HQ_REPORT.html({wallet:w,teks:window.HQ_TEKS,subs,lessons:LESSONS,missions:M.map(m=>({id:m.id,teks:m.teks})),coin:'gems',ptk:window.HQ_PT?'hq':'',guides:window.HQ_GUIDES,videos:window.HQ_VIDEOS||[]})}</div>`}
function quickPanel(w){if(!window.HQ_REPORT||!HQ_REPORT.quick)return'';const subs={};Object.keys(SUB).forEach(s=>subs[s]=SUB[s].name);const need=[];
  const ask=(w.asks||[]).filter(x=>x&&!x.a).length;if(ask)need.push(ask+' question'+(ask===1?'':'s')+' from her waiting for you (just below).');
  const fl=window.HQ_ASSESS&&HQ_ASSESS.flags?HQ_ASSESS.flags().length:0;if(fl)need.push(fl+' marked “Need help” (in Tests, help and practice).');
  const lk=lockedSkills();if(lk.length)need.push('Locked for a lesson with you: '+lk.map(t=>(LESSONS[t]||{}).title||t).join(', ')+'.');
  const pz=(w.prizes||[]).filter(r=>r.st==='asked').length;if(pz)need.push(pz+' Prize Booth request'+(pz===1?'':'s')+' to answer.');
  return HQ_REPORT.quick({wallet:w,teks:window.HQ_TEKS,subs,lessons:LESSONS,missions:M.map(m=>({id:m.id,teks:m.teks})),coin:'gems',ptk:window.HQ_PT?'hq':'',guides:window.HQ_GUIDES,need})}
function showInfo(v){INFOV=v;
  const B=$('#infoBody');const w=HQ.wallet();
  if(v==='worlds'&&window.HQ_WORLDS){B.innerHTML=HQ_WORLDS.kidHtml();HQ_WORLDS.wireKid(B,()=>{const y=scrollY;showInfo('worlds');scrollTo(0,y)});show('info');return}
  if(v==='journal'&&window.HQ_JOURNAL){B.innerHTML=HQ_JOURNAL.kidHtml();HQ_JOURNAL.wireKid(B,()=>showInfo('journal'));show('info');return}
  if(v==='notebook'&&window.HQ_NOTEBOOK){B.innerHTML=HQ_NOTEBOOK.kidHtml()+(window.HQ_READER?`<div class="panel" id="nbReader"><h3>🖍 Highlights and bookmarks</h3><p>${HQ_READER.count()?`You have ${HQ_READER.count()} saved from your lessons and reading passages.`:'Highlight words, add notes and bookmark pages in any lesson or reading passage.'}</p><div class="tools"><button class="btn" data-view="mynotes">📑 Open My highlights</button></div></div>`:'');HQ_NOTEBOOK.wireKid(B,()=>showInfo('notebook'));show('info');return}
  if(v==='settings'&&window.HQ_PREFS){show('info');HQ_PREFS.page(B,{speak,words:window.HQ_PREFS_WORDS});return}
  if(v==='glossary'&&window.HQ_GLOSS){show('info');HQ_GLOSS.page(B);return}
  if(v==='mynotes'&&window.HQ_READER){show('info');HQ_READER.page(B);return}
  if((v==='todo'||v==='calendar')&&window.HQ_CLASS){HQ_CLASS.page(v==='calendar'?'cal':'todo');return}
  if(v==='tools'&&window.HQ_TOOLS){HQ_TOOLS.page(B);show('info');return}
  if(v==='teks')B.innerHTML=`<h2>My TEKS map</h2><p class="dim">Everything 6th grade covers this year. Science timing follows the class pacing calendar. Other subjects are our best guess until those teachers share their plans.</p>`+
    WINGS.map(s=>`<div class="panel"><h3 style="color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Gems</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div></div>`).join('');
  if(v==='news')B.innerHTML=`<h2>What's new</h2><div class="panel">${NEWS}</div>`;
  if(v==='parent'){const played=Object.values(w.missions).reduce((a,r)=>a+r.plays,0),clears=Object.values(w.missions).reduce((a,r)=>a+r.clears,0),lost=Object.values(w.missions).reduce((a,r)=>a+(r.lost||0),0);
    const pf=w.proof&&w.proof.n?Math.round(100*w.proof.first/w.proof.n)+'% ('+w.proof.first+' of '+w.proof.n+')':'—';
    B.innerHTML=`<h2>Parent corner</h2>${HQ.saveErr?'<div class="panel" id="pcFull" role="alert" style="border:2px solid var(--yel)"><p style="margin:0"><b>⚠️ This device is out of storage room.</b> The newest progress may not be saved here. Old safety copies were already cleared to make room. Clear other browser data on this device, then answer one question so the HQ saves again. Anything already synced to the family Sheet is safe.</p></div>':''}${ptPanels()}${quickPanel(w)}${window.HQ_NOTEBOOK?HQ_NOTEBOOK.parentHtml():''}${window.HQ_CLASS?HQ_CLASS.parentHtml():''}${window.HQ_ASSESS?HQ_ASSESS.parentHtml():''}${window.HQ_WORLDS?HQ_WORLDS.parentHtml():''}${window.HQ_JOURNAL?HQ_JOURNAL.parentHtml():''}${reportPanel(w)}
    <div class="panel"><details class="pc-fold" id="pcGlance"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">At a glance</summary><div class="scroll"><table><tbody>
     <tr><td>Spotlight Gems now</td><td class="n">${fmt(w.coins)}</td></tr><tr><td>Earned in all / spent</td><td class="n">${fmt(w.earned)} / ${fmt(w.spent)}</td></tr>
     <tr><td>HQ missions played / cleared / curtain came down</td><td class="n">${played} / ${clears} / ${lost}</td></tr>
     <tr><td>Reading: proved it on the first try</td><td class="n">${pf}</td></tr><tr><td>Small hints used</td><td class="n">${w.hints||0}</td></tr>
     <tr><td>Learn it first: lessons passed / taught in full</td><td class="n">${Object.values(w.lessons||{}).filter(x=>x.passed).length} of ${Object.keys(LESSONS).length} / ${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.taught||0),0)}</td></tr>
     <tr><td>Locked for a lesson with you (times locked in all)</td><td class="n">${lockedSkills().map(t=>esc(LESSONS[t].title)).join(', ')||'none'} (${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.locks||0),0)})</td></tr></tbody></table></div>
     <p class="dim">Energy Detective keeps its own detailed report (weak spots, tricky questions) in its Parent corner.</p></details></div>
    <div class="panel"><h3>Prize Booth requests</h3>${w.prizes.filter(r=>r.st==='asked').map(r=>`<div class="prize"><span><b>${esc(r.nm)}</b><br><span class="dim">${fmt(r.price)} gems · asked ${esc(new Date(r.asked).toLocaleDateString('en-US',{month:'short',day:'numeric'}))}</span></span><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" data-give="${esc(r.k)}">Given</button><button class="btn" data-decline="${esc(r.k)}">Not now (gems back)</button></span></div>`).join('')||'<p class="dim">No requests waiting.</p>'}
     <p class="dim">Prices live in shop.js. Wardrobe items bought: ${w.owned.length} of ${(window.HQ_WARDROBE||[]).length}.</p></div>
    <div class="panel"><h3>Learn it first: parent PIN</h3><p>No skipping: if she misses the quick check, the full lesson comes first. If she misses the check again <b>after</b> the full lesson, that skill locks and tells her to find you. Do the lesson with her (the same lesson is a good script), then type the PIN on that screen to open it. Locked skills also show on the home screen. Each check uses questions she hasn't seen yet.</p>
     <p class="dim">${w.pin?'A PIN is set.':'No PIN yet: set one here so she can\'t set it herself the first time a skill locks.'}</p>
     <div class="tools"><input id="pinOld" type="password" inputmode="numeric" maxlength="8" placeholder="${w.pin?'Current PIN':'New PIN'}" aria-label="${w.pin?'Current PIN':'New PIN'}" style="font-weight:700;font-size:18px;font-family:inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#120818;color:inherit">${w.pin?'<input id="pinNew" type="password" inputmode="numeric" maxlength="8" placeholder="New PIN" aria-label="New PIN" style="font-weight:700;font-size:18px;font-family:inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#120818;color:inherit">':''}<button class="btn pri" id="pinSave">${w.pin?'Change PIN':'Set PIN'}</button><span class="dim" id="pinMsg" role="status"></span></div></div>
    <div class="panel"><details class="pc-fold" id="pcHow"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">How gems work</summary><p>Right answers: math 15, science 20, social studies 20, English 25 (15 if the proof took more than one try). A small hint halves that question. Passing a Learn it first lesson the first time pays 10. <b>Help me solve this</b> and <b>Show an example</b> cost nothing. A right answer with help counts as right, the same as always. After it comes an optional “Now one on your own” (+10): those tries are kept apart for this page (help used, then on their own), and a miss there never counts against a skill or brings a lesson. A mission levels up from clears done without leaning on help. A miss on a very quick tap gets one free “Read it again” look and is listed apart as rushing, not as a skill gap. Clearing a mission adds 40. Then the TEKS timing multiplies it: review ×1, in class now ×1.5, ahead of class ×2. Energy Detective pays 6 a first-try answer plus 30 for finishing a case.</p>
     <p class="dim">Science timing follows her teacher's official 26-27 pacing calendar. Math, English and Social Studies are estimated from typical 6th-grade pacing and her recent classwork, and get updated when those teachers share their plans.</p></details></div>
    <div class="panel"><details class="pc-fold" id="pcByTeks"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">By TEKS: missions, right answers and gems</summary>${WINGS.map(s=>`<h3 style="font-size:19px;margin-top:10px;color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Gems</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div>`).join('')}</details></div>
    ${window.HQ_QMISS?`<div class="panel"><details class="pc-fold" id="pcQmiss" open><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">Final Review: question by question</summary>${HQ_QMISS.html(w)}</details></div>`:''}
    <div class="panel"><details class="pc-fold" id="pcLog"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">Latest gems</summary><div class="scroll"><table class="stack"><thead><tr><th>When</th><th>From</th><th>Skill</th><th>Gems</th></tr></thead><tbody>${w.log.slice(-20).reverse().map(e=>`<tr><td>${esc(new Date(e.d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</td><td>${esc(BY[e.src]?BY[e.src].name:e.src==='plan'?'Spotlight Day bonus':e.src==='shop'?'Wardrobe':e.src==='prize'?'Prize Booth':e.src==='journal'?'Curtain Call journal':e.src)}${e.note&&e.note!=='answers'?' · '+esc(e.note):''}</td><td>${e.teks&&HQ.TEKS[e.teks]?esc(HQ.TEKS[e.teks].code):''}</td><td class="n">${e.got<0?'−'+fmt(-e.got):'+'+fmt(e.got)}</td></tr>`).join('')||'<tr><td colspan="4" class="dim">No gems yet.</td></tr>'}</tbody></table></div></details></div>`}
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
  if(v==='parent'&&window.HQ_ASSESS)HQ_ASSESS.wireParent(B,()=>{showInfo('parent');const n=document.getElementById('asParent');if(n)window.scrollTo(0,n.offsetTop-10)});
  if(v==='parent'&&window.HQ_CLASS)HQ_CLASS.wireParent(B,()=>{showInfo('parent');const n=document.getElementById('schParent');if(n)window.scrollTo(0,n.offsetTop-10)});
  show('info')}
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const t=c.closest('table');c.dataset.l=t&&t.rows[0]&&t.rows[0].cells[i]?t.rows[0].cells[i].textContent:''}}).observe(document.body,{childList:true,subtree:true});

drawScene();
if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),lessons:LESSONS,kid:'Star',he:'she',open:t=>openLesson(t,null,false)});
if(window.HQ_WORLDS)HQ_WORLDS.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w)});
if(window.HQ_JOURNAL)HQ_JOURNAL.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),grant:(n,s,note)=>HQ.grant(n,s,note),pop:(n,id,x)=>HQ.pop(n,id,x)});
function asSrc(id){const P=window.HQ_PREREQ||{},g=(P.own||{})[id]||((P.skills||{})[id]||{}).gen;
  if(g&&GEN[g])return()=>Object.assign(GEN[g](1),{teks:id});
  const ms=M.filter(m=>m.teks===id&&!m.hide&&((m.kind==='math'&&GEN[m.gen])||(m.kind==='bank'&&(window.HQ_BANKS[m.bank]||[]).length>=4)));
  if(!ms.length)return null;
  return()=>{const m=pick(ms);if(m.kind==='math')return GEN[m.gen](level(m.id));const b=pick(window.HQ_BANKS[m.bank]);return{q:b.q,c:b.c.slice(),a:0,teks:id,why:b.why||''}}}
const asWing=sub=>[...new Set(M.filter(m=>m.sub===sub&&m.kind!=='soon').map(m=>m.teks))];
const asCleared=sub=>[...new Set(M.filter(m=>m.sub===sub&&rec(m.id).clears>0).map(m=>m.teks))];
if(window.HQ_TOOLS)HQ_TOOLS.init(window.HQ_TOOLS_SET||{});
if(window.HQ_Q)HQ_Q.init({speak:x=>speak(x),wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),theme:'stage',words:{bonus:'Encore round',next:'Next encore ▶',done:'Encore done',bonusSub:'A new kind of question. A miss here costs nothing.',try:'Try an encore',skip:'Not now',invite:'Want an encore? Try a new kind of question for extra gems. A miss costs nothing, and you can stop any time.',skipped:'Encore skipped. It will be here after your next show.'}});
if(window.HQ_ASK)HQ_ASK.init({grade:6,theme:'stage',speak:x=>speak(x),wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),find:w=>{const e=window.HQ_GLOSS&&HQ_GLOSS.find(w);return e?{w:e.w,d:e.d}:null}});
if(window.HQ_ASSESS)HQ_ASSESS.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),earn:(n,t,s,note)=>HQ.earn(n,t,s,note),pop:(n,id,x)=>HQ.pop(n,id,x),speak:x=>{if(x)speak(x);else stopSpeak()},
  words:window.HQ_ASSESS_WORDS,pre:window.HQ_PREREQ,tasks:window.HQ_TASKS||[],teks:HQ.TEKS,lessons:LESSONS,
  subs:WINGS.map(id=>({id,name:SUB[id].name,col:SUB[id].col,ic:SUB[id].ic})),
  info:(k,ref)=>{if(k==='l'){const L=LESSONS[ref];return L?{name:L.title,sub:(HQ.TEKS[ref]||{}).sub||'',teks:ref}:null}const m=BY[ref];return m?{name:m.name,sub:m.sub,teks:m.teks}:null},
  src:asSrc,cleared:asCleared,wingSkills:asWing,example:genExample,again:genAgain,neg:true,tally:(t,n,c)=>HQ.tally(t,n,c,true),
  tools:(mode,sub)=>!window.HQ_TOOLS?'':mode==='wing'?(sub==='math'?HQ_TOOLS.wingChip():''):HQ_TOOLS.btns(mode),
  root:()=>$('#infoBody'),show:()=>{INFOV='check';show('info')},openWing:s=>openWing(s),home:()=>goHome()});
function schCount(id,since){const m=BY[id];if(!m)return 0;
  if(m.kind==='game')return HQ.wallet().log.filter(e=>e.src===id&&e.note==='finished'&&e.d>since).length;
  return rec(id).clears}
if(window.HQ_CLASS)HQ_CLASS.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),earn:(n,t,s,note)=>HQ.earn(n,t,s,note),pop:(n,id,x)=>HQ.pop(n,id,x),
  subs:WINGS.map(id=>({id,name:SUB[id].name,col:SUB[id].col,ic:SUB[id].ic})),
  missions:()=>M.filter(m=>m.kind!=='soon'&&!m.hide).map(m=>({id:m.id,name:m.name,sub:m.sub,teks:m.teks})),
  mission:id=>{const m=BY[id];return m?{id:m.id,name:m.name,sub:m.sub,teks:m.teks}:null},
  lessons:LESSONS,teksSub:t=>(HQ.TEKS[t]||{}).sub||'',count:schCount,plays:id=>rec(id).plays,pin:PIN,
  teks:window.HQ_TEKS,breaks:window.HQ_BREAKS,words:window.HQ_CLASS_WORDS,ext:window.HQ_ASSESS&&HQ_ASSESS.ext,root:()=>$('#infoBody'),show:()=>show('info')});
const PTSUB={math:SUB.math.name,read:SUB.read.name,ss:SUB.ss.name,sci:SUB.sci.name};
const INFON={teks:'My TEKS map',news:"What's new",save:'Save and sync',prizes:'Prize Booth',notebook:'My notebook',journal:'Journal',worlds:'Worlds',todo:'To do',calendar:'Calendar',tools:'Math tools',settings:'Settings',glossary:'Glossary',mynotes:'My highlights',check:'A check or practice'};
let INFOV='';
function ptSeen(v){if(!window.HQ_PT||!HQ_PT.track)return;let id='',title='';
  if(v==='mission'||v==='results'){if(R&&R.m){id=R.m.id;title=R.m.name}}
  else if(v==='lesson'){if(LZ){id=LZ.teks;title=(LESSONS[LZ.teks]||{}).title||'Lesson'}}
  else if(v==='wing'){id=curWing;title=((SUB[curWing]||{}).name||'')+' wing'}
  else if(v==='info'){if(INFOV==='parent')return;id=INFOV;title=INFON[INFOV]||''} // a parent's own visit is not "what she is doing"
  else if(v==='home')title='Home';
  HQ_PT.track({view:v,id,title})}
function ptPanels(){if(!window.HQ_PT)return'';
  return`<div class="panel pt-panel" id="ptTnP"><h3>🌙 Teach this tonight</h3><div id="ptTn">${HQ_PT.tonightHtml('hq')}</div></div>
   <div class="panel pt-panel" id="ptWeekP"><h3>📅 This week</h3><div id="ptWeek">${HQ_PT.weekHtml('hq')}</div></div>
   <div class="panel pt-panel"><details class="pc-fold" id="ptGuides"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">📖 How to teach each lesson, and worksheets</summary><p class="dim">A card for every lesson: the big idea, what to draw in the notebook, the two usual mistakes and three questions to ask. Worksheets print with an answer key.</p>${HQ_PT.guidesHtml('hq')}</details></div>`}
function ptRefresh(){if($('#info').classList.contains('hidden')||INFOV!=='parent')return;const a=$('#ptTn'),b=$('#ptWeek');if(a)a.innerHTML=HQ_PT.tonightHtml('hq');if(b)b.innerHTML=HQ_PT.weekHtml('hq')}
if(window.HQ_PT)HQ_PT.init({title:'Spotlight HQ',theme:'stage',he:'she',teks:window.HQ_TEKS,lessons:LESSONS,pre:window.HQ_PREREQ,missions:M,banks:window.HQ_BANKS,passages:window.HQ_PASSAGES,
  qitems:window.HQ_QITEMS||[],gen:GEN,guides:window.HQ_GUIDES||{},breaks:window.HQ_BREAKS||[],tasks:window.HQ_TASKS||[],words:window.HQ_ASSESS_WORDS||{},subs:PTSUB,
  wallet:()=>HQ.wallet(),state:()=>HQ.wallet().pt,saveState:pt=>{const w=HQ.wallet();w.pt=pt;HQ.saveWallet(w)},saveNow:w=>HQ.saveWallet(w),
  can:(k,ref)=>!!window.HQ_CLASS&&HQ_CLASS.can(k,ref),canAssign:()=>window.HQ_CLASS?'':'School tools did not load, so nothing can be assigned here.',
  assign:async(list,focus,wk)=>{const ids={};list.forEach(x=>{const a=HQ_CLASS.assign({k:x.k,ref:x.ref,due:x.due,note:'From the week plan',by:'hq'});if(a)ids[x.id]={asg:a.id}});
    const w=HQ.wallet();if(w.school&&Array.isArray(focus)){w.school.focus={wk,ids:focus.slice(0,3),at:Date.now()};HQ.saveWallet(w)}
    const n=Object.keys(ids).length;return{ok:n>0,ids,msg:n?`Saved ${n} to her To do.${n<list.length?' '+(list.length-n)+' could not be added here.':''}`:''}},
  follow:async pl=>{const p=HQ_CLASS.addPlaylist({name:pl.name,due:pl.due,steps:pl.steps,note:'From Teach this tonight'});return{ok:!!p}},
  pin:PIN,pinView:true,report:window.HQ_REPORT,refresh:ptRefresh,videos:window.HQ_VIDEOS||[],play:window.HQ_VIDEO?id=>HQ_VIDEO.open(id):null});
const subList=()=>Object.keys(SUB).map(id=>({id,name:SUB[id].name}));
if(window.HQ_PREFS)HQ_PREFS.apply();
if(window.HQ_GLOSS)HQ_GLOSS.init({data:window.HQ_GLOSSARY||{},teks:window.HQ_TEKS,subs:subList(),open:()=>showInfo('glossary')});
function passageMission(key){return M.find(m=>m.kind==='read'&&m.passage===key&&!(typeof locked==='function'&&locked(m)))||M.find(m=>m.kind==='test'&&(m.passages||[]).includes(key))}
if(window.HQ_READER)HQ_READER.init({list:()=>showInfo('mynotes'),
  title:d=>d.slice(0,2)==='l:'?'📘 '+((LESSONS[d.slice(2)]||{}).title||'Lesson'):'📖 '+(((window.HQ_PASSAGES||{})[d.slice(2)]||{}).title||'Reading passage'),
  open:(d,p)=>{const id=d.slice(2);if(d.slice(0,2)==='l:'){if(!LESSONS[id])return;openLesson(id,null,false);HQ_LESSON.goto(p)}else{const m=passageMission(id);if(m)launch(m.id,true)}},
  lessonNotes:()=>HQ.wallet().notes||{},openLesson:t=>openLesson(t,null,false)});
function timeSub(){const on=id=>!$('#'+id).classList.contains('hidden');
  if(on('mission')&&R&&R.m)return R.m.sub;if(on('lesson')&&LZ&&LZ.sub)return LZ.sub;if(on('wing')&&curWing)return curWing;return'hq'}
if(window.HQ_TIME)HQ_TIME.init({sub:timeSub});
const start=(location.hash||'').slice(1);
if(INFO.includes(start))showInfo(start);else goHome();
window.addEventListener('hashchange',()=>{const h=(location.hash||'').slice(1);if(INFO.includes(h))showInfo(h);else if(!h)goHome()});
window.__hq={wingVideos,genAgain,level,genExample,asSrc,mission:id=>BY[id],onBreak,monthsUntil,PIN,lockedSkills,needLesson,openLesson,lessonRec,LESSONS,launch,openWing,GEN,build,startMission,answer:i=>answer(i),proof:(s)=>{const b=$(`#passage [data-s="${s}"]`);proof(s,b)},get R(){return R},planIds,clearedToday,finish:(c)=>finish(c)};
}
