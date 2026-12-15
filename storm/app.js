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
const SIGRUN=window.HQ_SIGNAL_RUN;
const M=window.HQ_MISSIONS.concat(window.HQ_LIBRARY||[],window.HQ_FOCUS_MISSIONS||[],window.HQ_LAB_MISSIONS||[],LABRUN?LABRUN.quizMissions():[],SIGRUN&&window.HQ_SIGNAL_MISSION?[window.HQ_SIGNAL_MISSION]:[]),BY={};M.forEach(m=>BY[m.id]=m);
const FOCUS=new Set(M.filter(m=>m.focus).map(m=>m.id).concat(window.HQ_FOCUS_EXTRA||[]));
const isFocus=m=>!!(m&&FOCUS.has(m.id));
const SUB={math:{name:'Math',col:'var(--math)',ic:'+×'},read:{name:'Reading',col:'var(--read)',ic:'Aa'},sci:{name:'Science',col:'var(--sci)',ic:'⚡'},ss:{name:'Texas',col:'var(--ss)',ic:'★'},lab:{name:'Labs',col:'var(--lab)',ic:'≈'},lib:{name:'Survival Library',col:'var(--lib)',ic:'📖'}};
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

window.addEventListener('hq-coins',()=>{try{renderTop()}catch(e){}});
function topVar(){try{const h=$('header.top'),px=h&&getComputedStyle(h).position==='sticky'?Math.round(h.getBoundingClientRect().height):0,r=document.documentElement;r.style.setProperty('--hq-top',px+'px');r.style.scrollPaddingTop=(px+8)+'px'}catch(e){}}
topVar();window.addEventListener('resize',topVar);window.addEventListener('load',topVar);
try{if(window.ResizeObserver)new ResizeObserver(topVar).observe($('header.top'));new MutationObserver(topVar).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(topVar).observe(document.documentElement,{attributes:true,attributeFilter:['class','style','data-size']})}catch(e){}

const VIEWS=['home','wing','mission','results','info','lab','lesson','signal'];
const INFO=['teks','parent','news','save','notebook','todo','calendar','tools','settings','glossary','mynotes']; // Build 3 added the last three
function show(v){stopSpeak();if(window.HQ_ASSESS&&v!=='info')HQ_ASSESS.stop();if(window.HQ_TOOLS&&v!=='mission'&&!(v==='info'&&window.HQ_ASSESS&&HQ_ASSESS.run))HQ_TOOLS.close();if(v!=='lab'&&LABRUN)LABRUN.stop();if(v!=='lesson'&&window.HQ_LESSON)HQ_LESSON.close();if(v!=='signal'&&SIGRUN)SIGRUN.stop();VIEWS.forEach(x=>$('#'+x).classList.toggle('hidden',x!==v));document.body.classList.toggle('inner',v!=='home');window.scrollTo(0,0);renderTop();setTimeout(()=>ptSeen(v),0);
  // back button locked in the top bar: Leave mission while playing, HQ everywhere else
  const tb=$('#topBack');if(tb){tb.classList.toggle('hidden',v==='home');const lab=v==='mission'?['Leave',' mission']:v==='lab'?['Labs','']:v==='lesson'?['Leave',' lesson']:v==='signal'?sigBack():['HQ',''];tb.innerHTML=`◀ ${lab[0]}<span class="tb-long">${lab[1]}</span>`;tb.setAttribute('aria-label',lab[0]+lab[1])}}
$('#topBack').addEventListener('click',()=>{if(!$('#mission').classList.contains('hidden'))$('#quitBtn').click();else if(!$('#lab').classList.contains('hidden'))openWing('lab');else if(!$('#lesson').classList.contains('hidden'))leaveLesson();else if(!$('#signal').classList.contains('hidden')){if(!(SIGRUN&&SIGRUN.back()))openWing('read')}else goHome()});
function sigBack(){return SIGRUN&&SIGRUN.where()!=='room'?['Radar',' room']:['Reading','']}
function sigTop(){const tb=$('#topBack');if(!tb||$('#signal').classList.contains('hidden'))return;const l=sigBack();tb.innerHTML=`◀ ${l[0]}<span class="tb-long">${l[1]}</span>`;tb.setAttribute('aria-label',l[0]+l[1])}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;const v=b.dataset.view;
  if(v==='home')goHome();else if(INFO.includes(v))showInfo(v)});
$('#logoBtn').addEventListener('click',goHome);
{const g=$('#guideBtn');if(g)g.addEventListener('click',()=>{if(window.FG)FG.openList()})}
function goHome(){renderPlan();renderWings();if(window.HQ_CLASS)HQ_CLASS.home();show('home');if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.badge()}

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
  const r=seeded(k+'storm');const out=[];const brk=onBreak(d);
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
  $('#planList').innerHTML=(window.HQ_CLASS&&HQ_CLASS.planHtml?HQ_CLASS.planHtml(3):'')+(brk?`<p class="dim" id="breakNote">❄️ <b>${esc(brk.name)} head start:</b> one mission from every wing, aimed at what class starts next. Walk back in already knowing it.</p>`:'')+ids.map(id=>{const m=BY[id],done=clearedToday(id),s=SUB[m.sub];
    return`<button class="ticket${done?' done':''}" data-start="${esc(id)}"><span class="ic" style="background:${s.col}">${s.ic}</span>
    <span><b>${esc(m.name)}</b><small>${isFocus(m)?'🎯 Focus · ':''}${s.name}${done?' · Cleared today ✓':''}</small></span>
    <span class="pay">${HQ.LABEL[HQ.timing(m.teks)]}${HQ.mult(m.teks)>1?' <br>×'+HQ.mult(m.teks)+' coins':''}</span></button>`}).join('');
  const all=ids.every(clearedToday);
  let w=HQ.wallet();
  if(all&&!(w.plan.d===today()&&w.plan.bonus)){HQ.grant(100,'plan','Storm Day bonus');w=HQ.wallet();w.plan={d:today(),ids,done:ids,bonus:true};HQ.saveWallet(w);HQ.pop(100,'','Storm Day bonus!')}
  const got=w.plan.d===today()&&w.plan.bonus;
  $('#bonusBox').className='bonus'+(got?' got':'');
  $('#bonusBox').innerHTML=got?'<span>Storm Day bonus earned today ✓</span><span>+100 coins</span>':`<span>Storm Day bonus: clear the ${ids.length===4?'four':'three'} in today's plan</span><span>${ids.filter(clearedToday).length} of ${ids.length} · +100 coins</span>`;
  renderTop()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b)launch(b.dataset.start)});

let curWing='';
function renderWings(){
  $('#wings').innerHTML=['math','read','sci','ss','lab','lib'].map(sub=>{const s=SUB[sub],list=wingMissions(sub);
    const cleared=list.filter(m=>m.kind==='game'?HQ.wallet().log.some(e=>e.src===m.id&&e.note==='finished'):rec(m.id).clears>0).length;
    const now=list.filter(m=>HQ.timing(m.teks)==='now').length,foc=list.filter(isFocus).length;
    return`<button class="wing" data-wing="${sub}" style="border-top:6px solid ${s.col}"><h3>${s.name}</h3>
     <span class="meta">${sub==='lab'?`${list.length} simulations · ${LABRUN?list.reduce((a,m)=>a+LABRUN.done(m),0):0} of ${LABRUN?list.reduce((a,m)=>a+LABRUN.total(m),0):0} goals`:sub==='lib'?`True disaster stories · ${cleared} of ${list.length} read · ${esc((SHELVES.find(x=>x.lv===topShelf())||{}).name||'')} open`:list.length+' missions · '+cleared+' cleared'+(now?' · '+now+' in class now':'')+(foc?' · 🎯 '+foc+' focus':'')}${sub==='math'?' · Storm Facts cards':''}</span>${window.HQ_CLASS&&HQ_CLASS.badge?HQ_CLASS.badge(sub):''}
     <span class="bar"><i style="width:${list.length?Math.round(100*cleared/list.length):0}%;background:${s.col}"></i></span></button>`}).join('');
  const sc=chaseSave();$('#chaseTxt').textContent=sc?`${sc.truckName||'Your truck'} is ready. Spend Storm Coins on speed and gear, then rescue the town.`:'Spend Storm Coins on speed and gear, then rescue the town.'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wing]');if(b)openWing(b.dataset.wing)});
const topicTag=t=>t&&t.topic?`<span class="topic"><b>Class topic:</b> ${esc(t.topic)}</span>`:'';
const tIdx=id=>{const i=(window.HQ_TEKS||[]).findIndex(x=>x.id===id);return i<0?999:i};
function card(m){const r=rec(m.id),t=HQ.TEKS[m.teks];
    if(m.kind==='soon')return`<button class="mcard" disabled style="opacity:.75"><b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span><span class="row"><span class="tag">Coming next</span></span></button>`;
    if(locked(m))return`<button class="mcard" disabled style="opacity:.6"><b>🔒 ${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span><span class="lockline">Clear every story on the shelf above to open it.</span></button>`;
    return`<button class="mcard" data-start="${esc(m.id)}"><b>${esc(m.name)}</b><span class="dim">${esc(m.blurb)}</span>
     <span class="row">${window.HQ_VIDEO?HQ_VIDEO.chipHtml(m.teks):''}${needLesson(m.teks)==='locked'&&LESSON_KINDS.includes(m.kind)?'<span class="tag" style="color:var(--yel)">🔒 Lesson with a parent</span>':''}${isFocus(m)?'<span class="tag focus">🎯 Focus</span>':''}${tag(m.teks)}${m.pay&&m.kind!=='game'?`<span class="tag">${m.pay} a right answer</span>`:''}${m.kind!=='game'&&r.best?`<span class="stars">${stars(r.best)}</span>`:''}</span>${topicTag(t)}
     <span class="dim" style="font-size:14px">${m.kind==='sim'&&LABRUN?`${LABRUN.done(m)} of ${LABRUN.total(m)} lab goals${LABRUN.done(m)===LABRUN.total(m)?' ✓':''}`:m.kind==='game'?esc(m.pay):r.plays?`Played ${r.plays} · cleared ${r.clears}`:'New'}</span></button>`}
function sigCard(){const m=BY.rSignal;if(!m||!SIGRUN)return'';const D=window.HQ_SIGNAL||{stories:[]},w=HQ.wallet(),s=SIGRUN.pure.norm(w.signal),n=D.stories.filter(x=>(s.st[x.id]||{}).c>0).length,done=clearedToday(m.id);
  const blips=D.stories.map(x=>{const a=x.blip[0]*Math.PI/180,r=x.blip[1]*40;return`<circle cx="${(50+Math.sin(a)*r).toFixed(1)}" cy="${(50-Math.cos(a)*r).toFixed(1)}" r="4" fill="${(s.st[x.id]||{}).c>0?'#3ddc84':'#ffd23f'}"/>`}).join('');
  return`<button class="sg-feat" data-start="${esc(m.id)}" style="grid-column:1/-1"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#0b3a22" stroke="#3ddc84" stroke-width="3"/><circle cx="50" cy="50" r="30" fill="none" stroke="#3ddc84" stroke-opacity=".4"/><circle cx="50" cy="50" r="14" fill="none" stroke="#3ddc84" stroke-opacity=".4"/><g class="sg-fsweep"><path d="M50 50 L50 4 A46 46 0 0 1 83 18 Z" fill="#3ddc84" opacity=".35"/></g>${blips}</svg>
   <span class="sg-ft"><span class="sg-fk">NEW · RADAR ROOM</span><b>Storm Signal</b><span class="dim">${esc(m.blurb)}</span>
   <span class="row"><span class="tag focus">🎯 Focus</span>${tag(m.teks)}<span class="tag">${n} of ${D.stories.length} storms locked on</span>${done?'<span class="tag review">Locked on today ✓</span>':''}</span></span>
   <span class="sg-fgo">Open the radar ▶</span></button>`}
function openSignal(){if(!SIGRUN)return;show('signal');SIGRUN.open();sigTop()}
function openWing(sub){curWing=sub;
  const s=SUB[sub],list=wingMissions(sub);
  if(sub==='lib'){$('#wingLessons').classList.add('hidden');$('#wingTitle').textContent=s.name;$('#wingTitle').style.color=s.col;
    $('#wingSub').textContent='True stories of real disasters and the people who lived through them. Prove each answer with the story. Higher shelves are harder and pay more.';
    $('#wingList').innerHTML=SHELVES.map(sh=>`<div class="shelf" style="grid-column:1/-1"><h3>${esc(sh.name)}${shelfOpen(sh.lv)?'':' 🔒'}</h3><p class="dim" style="margin:4px 0 0">${esc(sh.blurb)}</p><div class="mlist">${list.filter(m=>m.shelf===sh.lv).map(card).join('')}</div></div>`).join('');
    $('#wingTests').classList.add('hidden');wingVideos('');show('wing');return}
  $('#wingTitle').textContent=s.name;$('#wingTitle').style.color=s.col;
  {const el=$('#wingTests'),h=window.HQ_ASSESS?HQ_ASSESS.wingHtml(sub):'';el.innerHTML=h;el.classList.toggle('hidden',!h)}
  {const lz=lessonChips(sub),el=$('#wingLessons');el.innerHTML=lz;el.classList.toggle('hidden',!lz)}
  wingVideos(sub)
  $('#wingSub').textContent=sub==='lab'?'Real simulations: mix, build, roll and splash. Each lab has goals that pay coins and a quick lab check at the end.':sub==='ss'?'Texas regions, where people live and why, and map skills. 🎯 Focus missions are the ones your grades say to practice most.':sub==='math'?'Storm Facts cards first, then every skill in the same order as your math class topics, so you can meet the next one here first. Skills ahead of your class pay double, skills your class is on now pay 1.5×. 🎯 marks the ones to practice most.':'Skills ahead of your class pay double. Skills your class is on now pay 1.5×. 🎯 marks the ones to practice most.';
  // facts card first, then focus missions, then the rest (math: in class topic order, Dec 14, 2026)
  $('#wingList').innerHTML=(sub==='read'?sigCard():'')+list.filter(m=>m.kind!=='signal').sort((a,b)=>(a.id==='facts'?-2:isFocus(a)?-1:0)-(b.id==='facts'?-2:isFocus(b)?-1:0)||(sub==='math'?tIdx(a.teks)-tIdx(b.teks):0)).map(card).join('');
  show('wing')}

function launch(id,noLesson){const m=BY[id];if(!m||m.kind==='soon'||locked(m))return;
  if(window.HQ_CLASS)HQ_CLASS.started('m',id);
  if(!noLesson&&LESSON_KINDS.includes(m.kind)){const need=needLesson(m.teks);if(need){openLesson(m.teks,id,need==='refresh');return}}
  if(m.kind==='game'){location.href=m.page;return}
  if(m.kind==='sim'){openLab(id);return}
  if(m.kind==='signal'){openSignal();return}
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
  HQ.saveWallet(w); // quick-check answers stay out of the skill stats, so the dashboard shows mission work only
  if(first){const g=HQ.earn(PAY.lesson,teks,'lesson','lesson passed');if(g)setTimeout(()=>HQ.pop(g,teks,'lesson learned'),300)}
  if(window.HQ_CLASS)HQ_CLASS.onLesson(teks,r)} // School tools (Dec 14, 2026): an assigned lesson turns Done when it is passed
function pinHash(v){let h=2166136261;for(const ch of 'zhq:'+v){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
const PIN={has:()=>!!HQ.wallet().pin,check:v=>HQ.wallet().pin===pinHash(v),set:v=>{const w=HQ.wallet();w.pin=pinHash(v);HQ.saveWallet(w)}};
function lockedSkills(){const w=HQ.wallet();return Object.keys(w.lessons||{}).filter(t=>w.lessons[t].locked&&LESSONS[t])}
function leaveLesson(){const sub=LZ&&LZ.sub;LZ=null;if(window.HQ_LESSON)HQ_LESSON.close();if(sub&&SUB[sub])openWing(sub);else goHome()}
function lessonChips(sub){const ids=[];wingMissions(sub).forEach(m=>{if(LESSON_KINDS.includes(m.kind)&&LESSONS[m.teks]&&!ids.includes(m.teks))ids.push(m.teks)});
  (LESSON_EXTRA[sub]||[]).forEach(t=>{if(LESSONS[t]&&!ids.includes(t))ids.push(t)});
  if(sub==='math')ids.sort((a,b)=>tIdx(a)-tIdx(b));
  if(!ids.length)return'';
  return`<h3>📘 Learn it first</h3><p class="dim">Each lesson teaches the idea, shows it a few different ways, and says where you'll use it. Pass its quick check and the missions open straight up.</p><div class="lzchips">${ids.map(t=>{const r=lessonRec(t),n=needLesson(t);
    return`<button class="lzchip ${n==='locked'?'tricky':r&&r.passed?(n==='refresh'?'tricky':'ok'):''}" data-lesson="${esc(t)}">${n==='locked'?'🔒 ':r&&r.passed?(n==='refresh'?'↻ ':'✓ '):''}${esc(LESSONS[t].title)}</button>`}).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lesson]');if(b)openLesson(b.dataset.lesson,b.dataset.mission||null,false)});

if(window.HQ_VIDEO)HQ_VIDEO.init({videos:window.HQ_VIDEOS||[],theme:window.HQ_VIDEO_THEME,coin:'Storm Coins',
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
const PLACES=['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'];
function parts(n){const s=String(n);return s.split('').map((d,i)=>+d*10**(s.length-1-i)).filter(Boolean)}
const GEN={
  place(lv){
    const t=pick(['value','round','compare']);
    if(t==='value'){let n,s,pos,d;do{n=ri(10**(3+lv),10**(4+lv)-1);s=String(n);pos=ri(0,s.length-1);d=s[pos]}while(d==='0'||s.split(d).length!==2);
      const p=s.length-1-pos,v=+d*10**p;
      return HS('place.value',[`Find the ${d} in ${fmt(n)}. Count its place starting from the right.`,`From the right the places go ones, tens, hundreds, thousands, ten thousands and on. The ${d} sits in the ${PLACES[p]} place.`,`A digit is worth the digit times its place. What is ${d} × ${fmt(10**p)}?`]),mc(`In ${fmt(n)}, what is the value of the ${d}?`,v,[+d*10**(p+1),p>0?+d*10**(p-1):+d*10**(p+2),+d],'m4.2',`The ${d} is in the ${['ones','tens','hundreds','thousands','ten thousands','hundred thousands','millions'][p]} place, so it is worth ${fmt(v)}.`,fmt)}
    if(t==='round'){const n=ri(10**(2+lv),10**(3+lv)-1),place=pick(lv>1?[100,1000]:[10,100]);const r=Math.round(n/place)*place,down=Math.floor(n/place)*place,up=Math.ceil(n/place)*place;
      return HS('place.round',[`You are rounding to the nearest ${fmt(place)}. ${fmt(n)} sits between ${fmt(down)} and ${fmt(down+place)}.`,`Halfway between those two is ${fmt(down+place/2)}.`,`Is ${fmt(n)} below the halfway number (round down) or at it or above it (round up)?`]),mc(`The radar says the storm is ${fmt(n)} meters away. Round to the nearest ${fmt(place)}.`,r,[r===down?up:down,Math.round(n/(place*10))*place*10,Math.round(n/(place/10||1))*(place/10||1)],'m4.2',`Look at the digit to the right of the ${fmt(place)}s place: 5 or more rounds up, 4 or less rounds down. ${fmt(n)} rounds to ${fmt(r)}.`,fmt)}
    const base=ri(10**(2+lv),10**(3+lv)-1);const arr=shuffle([base,base+ri(1,9)*10**(lv),base-ri(1,9)*10**(lv-1>0?lv-1:0),+String(base).split('').reverse().join('')]).filter((v,i,a)=>v>0&&a.indexOf(v)===i);
    const mx=Math.max(...arr);for(let d=1;arr.length<4&&d<60;d++){const v=mx-d*7;if(v>0&&!arr.includes(v))arr.push(v)}
    return HS('place.compare',[`Line the numbers up by place value. A number with more digits is bigger.`,`If the digit counts match, compare the first digit on the left. If those match too, move one place to the right.`,`Stop at the first place where the digits are different. The bigger digit there wins.`]),mc('Which storm is farthest away (the greatest number of meters)?',mx,arr.filter(v=>v!==mx),'m4.2',`Compare from the left: the biggest place value wins. ${fmt(mx)} is the greatest.`,v=>fmt(v)+' m')},
  mult(lv){let a,b;if(lv===1){a=ri(12,99);b=ri(3,9)}else if(lv===2){a=ri(120,4999);b=ri(3,9)}else{a=ri(12,89);b=ri(12,49)}
    const p=a*b,ctx=pick([`The truck burns ${fmt(a)} ounces of fuel each mile. How many ounces for ${b} miles?`,`Each storm kit has ${fmt(a)} supplies. How many supplies are in ${b} kits?`,`A radar scan takes ${fmt(a)} seconds. How many seconds do ${b} scans take?`]);
    return HS('mult.'+lv,b<10?[`Break ${fmt(a)} into its place values: ${parts(a).map(fmt).join(' + ')}.`,`Multiply each part by ${b}: ${parts(a).map(x=>`${fmt(x)} × ${b} = ${fmt(x*b)}`).join('; ')}.`,`Now add the partial products: ${parts(a).map(x=>fmt(x*b)).join(' + ')} = ?`]:b%10===0?[`${b} is ${b/10} tens. First find ${a} × ${b/10} = ${fmt(a*b/10)}.`,`Then multiply by 10: every digit moves one place to the left.`,`So what is ${fmt(a*b/10)} with a zero on the end?`]:[`Break ${b} into ${Math.floor(b/10)*10} and ${b%10}.`,`${a} × ${Math.floor(b/10)*10} = ${fmt(a*Math.floor(b/10)*10)}, and ${a} × ${b%10} = ${fmt(a*(b%10))}.`,`Add the two parts: ${fmt(a*Math.floor(b/10)*10)} + ${fmt(a*(b%10))} = ?`]),mc(ctx+` (${fmt(a)} × ${fmt(b)})`,p,[p+10,p-10>0?p-10:p+100,a*(b+1),a*(b-1),p+100],'m4.4d',`${fmt(a)} × ${fmt(b)} = ${fmt(p)}. Break it apart: ${b<10?`${fmt(a)} × ${b} by place value`:`${a} × ${Math.floor(b/10)*10} + ${a} × ${b%10}`}.`,fmt)},
  word(lv){const t=pick(['speed','share','trips','teams','kits']);
    if(t==='speed'){const s=ri(4,9)*10+ri(0,9),h=ri(3,lv+6);return HS('word.speed',[`Every hour the truck goes ${s} miles. ${h} hours is ${h} equal groups of ${s}.`,`Equal groups means multiply: ${s} × ${h}.`,s%10?`Break ${s} apart: ${s-s%10} × ${h} = ${(s-s%10)*h}, and ${s%10} × ${h} = ${(s%10)*h}. Add those two.`:`${s/10} × ${h} = ${s/10*h}, so ${s} × ${h} is that many tens.`]),mc(`The chase truck drives ${s} miles each hour. How far does it go in ${h} hours?`,s*h,[s+h,s*(h-1),s*h+10],'m4.4h',`Miles each hour × hours: ${s} × ${h} = ${s*h} miles.`,v=>fmt(v)+' miles')}
    if(t==='share'){const k=ri(3,lv+6),q=ri(6,12+lv*6);return HS('word.share',[`"Shared equally" means divide.`,`Write it as ${k*q} ÷ ${k}.`,`Think of the multiplication fact: ${k} × ? = ${k*q}.`]),mc(`${k*q} sandbags are shared equally among ${k} shelters. How many sandbags does each shelter get?`,q,[q+1,q-1,k*q-k,k],'m4.4h',`Share equally means divide: ${k*q} ÷ ${k} = ${q}.`,v=>fmt(v))}
    if(t==='trips'){const v=ri(4,8),n=v*ri(2,5)+ri(1,v-1),need=Math.ceil(n/v);return HS('word.trips',[`Each trip carries ${v} kids, so divide: ${n} ÷ ${v}.`,`${v} × ${Math.floor(n/v)} = ${v*Math.floor(n/v)}, so ${Math.floor(n/v)} full trips carry ${v*Math.floor(n/v)} kids.`,`${n} − ${v*Math.floor(n/v)} = ${n%v} ${n%v===1?'kid is':'kids are'} still waiting. Do they need a ride too?`]),mc(`The rescue van holds ${v} kids. ${n} kids need a ride to the shelter. How many trips does the van need?`,need,[need-1,n%v,need+1,need+2],'m4.4h',`${n} ÷ ${v} = ${Math.floor(n/v)} R${n%v}. The leftover ${n%v===1?'kid still needs':n%v+' kids still need'} a ride, so ${need} trips.`,x=>fmt(x)+(x===1?' trip':' trips'))}
    if(t==='teams'){const TM=x=>x+(x===1?' team':' teams'),k=ri(3,6),q=ri(3,8),r=ri(1,k-1),n=k*q+r;return HS('word.teams',[`Divide ${n} by ${k} to make teams of ${k}.`,`Find the biggest multiple of ${k} that fits in ${n}: ${k} × ${q} = ${k*q}.`,`The chasers who do not fit are left over: ${n} − ${k*q} = ?`]),mc(`${n} chasers split into teams of ${k}. How many full teams are there, and how many chasers are left over?`,`${TM(q)}, ${r} left over`,[`${TM(q+1)}, 0 left over`,k-r!==r?`${TM(q)}, ${k-r} left over`:`${TM(q-1)}, ${r+k} left over`,`${TM(r)}, ${q} left over`],'m4.4h',`${n} ÷ ${k} = ${q} R${r}: ${q} full teams and ${r} left over.`)}
    const a=ri(6,lv>1?48:24),b=ri(4,lv>1?25:9);return HS('word.kits',[`${b} shelters each get ${a} blankets. Equal groups means multiply: ${a} × ${b}.`,a>=10&&a%10?`Break ${a} apart: ${a-a%10} × ${b} = ${(a-a%10)*b}, and ${a%10} × ${b} = ${(a%10)*b}.`:b>=10&&b%10?`Break ${b} apart: ${a} × ${b-b%10} = ${a*(b-b%10)}, and ${a} × ${b%10} = ${a*(b%10)}.`:`Skip count by ${a}, ${b} times, or use the fact you know.`,`Put the parts together to get the total.`]),mc(`Each shelter gets ${a} blankets. How many blankets do ${b} shelters need?`,a*b,[a+b,a*b+a,a*b-b],'m4.4h',`${a} × ${b} = ${a*b} blankets.`,v=>fmt(v))},
  frac(lv){const t=pick(lv===1?['equiv','add','compare']:['equiv','add','compare','compare']);
    const bar=(n,d,col)=>{const w=240,cw=w/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${2+i*cw}" y="2" width="${cw}" height="34" fill="${i<n?col:'#0b141c'}" stroke="#a8bccf" stroke-width="2"/>`;return`<svg width="244" height="38" viewBox="0 0 244 38">${s}</svg>`};
    if(t==='equiv'){const d=pick([2,3,4,5]),n=ri(1,d-1),k=pick([2,3,4]);return HS('frac.equiv',[`Equal fractions name the same amount with different-size pieces.`,`Look at the bottom numbers: ${d} became ${d*k}, because ${d} × ${k} = ${d*k}.`,`Do the same thing to the top: ${n} × ${k} = ?`]),mc(`Rain gauges: ${n}/${d} = ?/${d*k}`,n*k,[n+k,n*k+1,d*k-n*k===n*k?n*k+2:d*k-n*k,n],'m4.3',`Multiply the top and bottom by the same number: ${n}×${k} / ${d}×${k} = ${n*k}/${d*k}.`,v=>v+'/'+(d*k),`<div>${bar(n,d,'#6fa8ff')}<br>${bar(0,d*k,'#35c2b4')}</div>`)}
    if(t==='add'){const d=pick([4,5,6,8,10,12]),a=ri(1,d-2),b=ri(1,d-a-1);return HS('frac.add',[`Both fractions have the same bottom number (${d}), so the pieces are the same size.`,`You have ${a} pieces, then ${b} more pieces of the same size. How many pieces is that in all?`,`The pieces did not change size. So what happens to the bottom number: does it change or stay?`]),mc(`The gauge had ${a}/${d} inch of rain. Then ${b}/${d} inch more fell. How much rain in all?`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a+b+1}/${d}`,`${Math.abs(a-b)||1}/${d}`],'m4.3',`Same denominator: add the tops and keep the bottom. ${a}/${d} + ${b}/${d} = ${a+b}/${d}.`,null,bar(a+b,d,'#6fa8ff'))}
    let n1,d1,n2,d2;if(lv===1){d1=d2=pick([4,6,8]);n1=ri(1,d1-1);do{n2=ri(1,d2-1)}while(n2===n1)}else if(lv===2){n1=n2=ri(1,3);d1=pick([4,5,6]);do{d2=pick([3,4,5,6,8])}while(d2===d1||n1>=Math.min(d1,d2))}else{d1=pick([2,4]);d2=8;n1=ri(1,d1-1);do{n2=ri(1,7)}while(n2*d1===n1*d2)}
    const big=n1/d1>n2/d2?`${n1}/${d1}`:`${n2}/${d2}`,small=big===`${n1}/${d1}`?`${n2}/${d2}`:`${n1}/${d1}`;
    return HS('frac.compare.'+(d1===d2?'d':n1===n2?'n':'x'),d1===d2?[`The bottom numbers match (${d1}), so the pieces are the same size.`,`Compare the top numbers: ${n1} pieces or ${n2} pieces? More pieces is more.`]:n1===n2?[`The top numbers match: both have ${n1} piece${n1>1?'s':''}.`,`A smaller bottom number means BIGGER pieces. Which is cut into fewer pieces: ${d1} or ${d2}?`]:[`Make the bottom numbers match. ${d1} × ${8/d1} = 8, so change ${n1}/${d1} into eighths.`,`${n1} × ${8/d1} = ${n1*8/d1}, so ${n1}/${d1} is the same as ${n1*8/d1}/8.`,`Now compare ${n1*8/d1}/8 and ${n2}/8. More pieces is more.`]),mc(`Which rain gauge has MORE rain: ${n1}/${d1} or ${n2}/${d2}?`,big,[small,'They are the same'],'m4.3',`Picture the bars: ${big} fills more of the gauge.${d1===d2?' Same size pieces, so more pieces is more.':n1===n2?' Same number of pieces, so the bigger pieces (smaller bottom number) win.':''}`,null,`<div>${bar(n1,d1,'#6fa8ff')}<br>${bar(n2,d2,'#35c2b4')}</div>`)},
  area(lv){const l=ri(3,lv*4+5),w=ri(2,lv*2+4);const rect=`<svg width="260" height="160" viewBox="0 0 260 160"><rect x="40" y="20" width="${Math.min(200,l*14)}" height="${Math.min(110,w*14)}" fill="#35c2b4" opacity=".3" stroke="#35c2b4" stroke-width="3"/><text x="${40+Math.min(200,l*14)/2}" y="14" fill="#eef4fb" font-size="15" text-anchor="middle">${l} ft</text><text x="30" y="${20+Math.min(110,w*14)/2+5}" fill="#eef4fb" font-size="15" text-anchor="end">${w} ft</text></svg>`;
    const t=pick(lv===1?['area','perim']:['area','perim','missing']);
    if(t==='area')return HS('area.area',[`Area is the space inside. Picture the floor covered in 1-foot squares.`,`There are ${w} rows with ${l} squares in each row.`,`Area = length × width. What is ${l} × ${w}?`]),mc(`The storm shelter floor is ${l} feet long and ${w} feet wide. What is its area?`,l*w,[2*(l+w),l+w,l*w+l],'m4.5',`Area = length × width = ${l} × ${w} = ${l*w} square feet.`,v=>v+' square feet',rect);
    if(t==='perim')return HS('area.perim',[`Perimeter is the distance all the way around the outside.`,`A rectangle has two long sides and two short sides: ${l}, ${w}, ${l} and ${w}.`,`Shortcut: ${l} + ${w} = ${l+w}, and there are two of those.`]),mc(`How much fence goes all the way around a ${l}-foot by ${w}-foot shelter yard? (perimeter)`,2*(l+w),[l*w,l+w,2*l+w],'m4.5',`Perimeter adds all four sides: ${l}+${w}+${l}+${w} = ${2*(l+w)} feet.`,v=>v+' feet',rect);
    return HS('area.missing',[`Area = length × width, so ${l*w} = ${l} × ?`,`Undo the multiplying with division: ${l*w} ÷ ${l}.`,`Think: ${l} times what number makes ${l*w}?`]),mc(`A shelter floor has an area of ${l*w} square feet. One side is ${l} feet long. How long is the other side?`,w,[l*w-l,w+1,l,l+w,w+2,2*l],'m4.5',`Area ÷ length = width: ${l*w} ÷ ${l} = ${w} feet.`,v=>v+' feet')},
  pPlace3(){const t=pick(['value','round','compare']);
    if(t==='value'){let n,s,pos,d;do{n=ri(1000,9999);s=String(n);pos=ri(0,3);d=s[pos]}while(d==='0'||s.split(d).length!==2);const p=3-pos,v=+d*10**p;
      return HS('p.value',[`Find the ${d} in ${fmt(n)}.`,`Count places from the right: ones, tens, hundreds, thousands. The ${d} is in the ${PLACES[p]} place.`,`What is ${d} × ${fmt(10**p)}?`]),mc(`In ${fmt(n)}, what is the value of the ${d}?`,v,[+d*10**((p+1)%4),+d*10**((p+2)%4),+d*10**((p+3)%4)],'p3.2',`The ${d} is in the ${PLACES[p]} place, so it is worth ${fmt(v)}.`,fmt)}
    if(t==='round'){const place=pick([10,100]);let n;do{n=ri(101,989)}while(n%place===0);const down=Math.floor(n/place)*place,up=down+place,r=Math.round(n/place)*place;
      return HS('p.round',[`${n} is between ${down} and ${up}.`,`Halfway between them is ${down+place/2}.`,`Is ${n} less than ${down+place/2} (round down), or ${down+place/2} or more (round up)?`]),mc(`Round ${n} to the nearest ${place}.`,r,[r===down?up:down,r===down?down-place:up+place,n],'p3.2',`${n} is between ${down} and ${up}. Halfway is ${down+place/2}, so it rounds to ${r}.`,fmt)}
    let a=ri(1000,9999),b;do{b=a+pick([-1,1])*pick([1,10,100,1000])*ri(1,8)}while(b<1000||b>9999||b===a);const mx=Math.max(a,b),mn=Math.min(a,b);
    return HS('p.compare',[`Both numbers have 4 digits, so start at the thousands place.`,`Compare one place at a time, left to right, until the digits are different.`,`The number with the bigger digit in that place is greater.`]),mc(`Which number is greater: ${fmt(a)} or ${fmt(b)}?`,fmt(mx),[fmt(mn),'They are the same'],'p3.2',`Compare from the left. ${fmt(mx)} is greater than ${fmt(mn)}.`)},
  pAdd3(){if(Math.random()<.5){const a=ri(120,560),b=ri(115,430),H=n=>Math.floor(n/100)*100,T=n=>Math.floor(n%100/10)*10,O=n=>n%10;
      return HS('p.add',[`Add by place value. Hundreds: ${H(a)} + ${H(b)} = ${H(a)+H(b)}.`,`Tens: ${T(a)} + ${T(b)} = ${T(a)+T(b)}. Ones: ${O(a)} + ${O(b)} = ${O(a)+O(b)}.`,`Add the three sums: ${H(a)+H(b)} + ${T(a)+T(b)} + ${O(a)+O(b)} = ?`]),mc(`The team drove ${a} miles on Monday and ${b} miles on Tuesday. How many miles in all?`,a+b,[a+b+10,a+b-10,a+b+100],'p3.4a',`${a} + ${b} = ${a+b}.`,fmt)}
    const a=ri(300,950),b=ri(110,a-50),bh=Math.floor(b/100)*100,bt=Math.floor(b%100/10)*10,bo=b%10;
    const sh=[`Take away ${b} in parts: its hundreds${bt?', then its tens':''}${bo?', then its ones':''}.`];if(bt||bo)sh.push(`${a} − ${bh} = ${a-bh}.`);if(bt&&bo)sh.push(`${a-bh} − ${bt} = ${a-bh-bt}.`);
    sh.push(bo?`Now take away the last ${bo}: ${a-bh-bt} − ${bo} = ?`:bt?`Now take away the ${bt}: ${a-bh} − ${bt} = ?`:`${b} is all hundreds: ${a} − ${bh} = ?`);
    return HS('p.sub',sh),mc(`A shelter had ${a} water bottles. It gave out ${b}. How many are left?`,a-b,[a-b+10,a-b-10,a+b],'p3.4a',`${a} − ${b} = ${a-b}.`,fmt)},
  pFacts(){const a=ri(2,10),b=ri(2,10);
    return HS('p.facts',[`${a} × ${b} means ${a} groups of ${b}.`,`Use a fact you know: ${a-1} × ${b} = ${(a-1)*b}.`,`Add one more group of ${b}: ${(a-1)*b} + ${b} = ?`]),mc(`${a} × ${b} = ?`,a*b,[a*b+a,a*b-b,a+b,a*b+b],'m4.4f',`${a} × ${b} = ${a*b}.`,fmt)},
  pDivFacts(){const b=ri(2,10),q=ri(2,10);
    return HS('p.div',[`Division asks: how many groups of ${b} are in ${b*q}?`,`Turn it around into multiplication: ${b} × ? = ${b*q}.`,`Skip count by ${b} until you land on ${b*q}. Count your skips.`]),mc(`${b*q} ÷ ${b} = ?`,q,[q+1,q-1,b,q+2],'p3.4j',`${b} × ${q} = ${b*q}, so ${b*q} ÷ ${b} = ${q}.`,fmt)},
  pGroups(){const r=ri(2,9),c=ri(2,9);
    return HS('p.groups',[`Rows with the same number in each row are equal groups.`,`You can add ${c} again and again, ${r} times, or multiply ${r} × ${c}.`,`Start with ${r-1} row${r>2?'s':''}: ${r-1} × ${c} = ${(r-1)*c}. Then add one more row of ${c}.`]),mc(`A storm kit shelf has ${r} rows with ${c} flashlights in each row. How many flashlights are on the shelf?`,r*c,[r+c,r*c+c,r*c-r,r*c+1],'p3.4d',`${r} rows of ${c}: ${r} × ${c} = ${r*c}.`,fmt)},
  pWord3(){if(Math.random()<.5){const a=ri(2,9),b=ri(2,9);
      return HS('p.wordm',[`Each chaser has the same number of bottles: equal groups.`,`Equal groups means multiply: ${b} × ${a}.`,`Skip count by ${a}, ${b} times.`]),mc(`Each chaser carries ${a} water bottles. How many bottles do ${b} chasers carry?`,a*b,[a+b,a*b+a,a*b-b,a*b+2],'p3.4k',`${b} × ${a} = ${a*b} bottles.`,fmt)}
    const k=ri(2,9),q=ri(2,9);
    return HS('p.wordd',[`The radios are split into equal boxes: that is division.`,`Write it as ${k*q} ÷ ${k}.`,`Think: ${k} × ? = ${k*q}.`]),mc(`${k*q} radios are packed ${k} to a box. How many boxes are needed?`,q,[q+1,k*q-k,q-1,k],'p3.4k',`${k*q} ÷ ${k} = ${q} boxes.`,fmt)},
  pFrac3(){const t=pick(['name','compare','half']);
    const pbar=(n,d)=>{const cw=240/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${2+i*cw}" y="2" width="${cw}" height="34" fill="${i<n?'#6fa8ff':'#0b141c'}" stroke="#a8bccf" stroke-width="2"/>`;return`<svg width="244" height="38" viewBox="0 0 244 38">${s}</svg>`};
    if(t==='name'){const d=pick([3,4,6,8]),n=ri(1,d-1);
      return HS('p.fname',[`Count ALL the equal pieces. That is the bottom number.`,`Count the FILLED pieces. That is the top number.`,`Write it as filled pieces over all pieces.`]),mc('What fraction of the rain gauge is filled?',`${n}/${d}`,[`${d-n===n?n+1:d-n}/${d}`,`${n}/${d+1}`,`${d}/${n}`],'p3.3',`${n} of the ${d} equal pieces are filled: ${n}/${d}.`,null,pbar(n,d))}
    if(t==='compare'){const d=pick([4,6,8]),n1=ri(1,d-1);let n2;do{n2=ri(1,d-1)}while(n2===n1);const big=Math.max(n1,n2),sm=Math.min(n1,n2);
      return HS('p.fcmp',[`The bottom numbers match (${d}), so the pieces are the same size.`,`Compare the top numbers: ${n1} pieces or ${n2} pieces? More pieces is more.`]),mc(`Which is MORE: ${n1}/${d} or ${n2}/${d}?`,`${big}/${d}`,[`${sm}/${d}`,'They are the same'],'p3.3',`Same-size pieces, so more pieces is more: ${big}/${d}.`,null,`<div>${pbar(n1,d)}<br>${pbar(n2,d)}</div>`)}
    const d=pick([4,6,8]);
    return HS('p.fhalf',[`1/2 means half of the pieces are filled.`,`This gauge has ${d} pieces in all.`,`Half of ${d} is ${d} ÷ 2. That many pieces are filled.`]),mc(`1/2 = ?/${d}`,d/2,[1,d/2+1,d-1],'p3.3',`Half of ${d} pieces is ${d/2} pieces, so 1/2 = ${d/2}/${d}.`,v=>v+'/'+d,`<div>${pbar(1,2)}<br>${pbar(0,d)}</div>`)},
  pArea3(){const l=ri(3,9),w=ri(2,6);
    if(Math.random()<.5)return HS('p.area',[`Area is how many squares cover the shape.`,`There are ${w} rows with ${l} squares in each row.`,`Rows × squares in a row: what is ${w} × ${l}?`]),mc(`A shelter rug is ${l} squares long and ${w} squares wide. How many squares cover the rug?`,l*w,[2*(l+w),l+w,l*w+l],'p3.6c',`${w} rows of ${l} squares: ${w} × ${l} = ${l*w} squares.`,v=>v+' squares');
    return HS('p.perim',[`The distance around is called the perimeter. Add every side.`,`The sides are ${l}, ${w}, ${l} and ${w} inches.`,`${l} + ${w} = ${l+w}. There are two of those.`]),mc(`A storm map is ${l} inches long and ${w} inches wide. What is the distance all the way around it?`,2*(l+w),[l*w,l+w,2*l+w],'p3.6c',`Add all four sides: ${l} + ${w} + ${l} + ${w} = ${2*(l+w)} inches.`,v=>v+' inches')}
};
Object.keys(GEN).forEach(g=>{const f=GEN[g];GEN[g]=lv=>{const q=f.call(GEN,lv||1);q.g=g;q.lv=lv||1;return q}});
function genExample(q){if(!q||!q.g||!q.k||!GEN[q.g])return null;
  for(let i=0;i<400;i++){const x=GEN[q.g](q.lv||1);if(x.k===q.k&&(x.q!==q.q||x.key!==q.key)&&x.h)return{q:x.q===q.q?x.q+' Choices: '+x.c.slice().sort().join('; ')+'.':x.q,steps:x.h,answer:x.key,why:x.why,art:x.art}}return null}

function genAgain(q){if(!q||!q.g||!GEN[q.g])return null;
  for(let i=0;i<400;i++){const x=GEN[q.g](q.lv||1);if((!q.k||x.k===q.k)&&(x.q!==q.q||x.key!==q.key)){if(q.skill)x.skill=q.skill;return x}}return null}

let R=null;
function level(id){const r=rec(id);return Math.min(3,1+Math.floor(Math.max(0,r.clears-(+r.hc||0))/2))}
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
  R.tries=0;R.hint=false;R.locked=false;R.pick=null;R.second=false;R.t0=performance.now();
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
  $('#playArea').innerHTML=(read?`<div class="passage" id="passage" data-rdoc="p:${esc(q.passage||R.m.passage)}"><h3>${esc(P.title)}</h3><p class="dim" style="color:#6b6250;margin:0 0 8px;font-size:15px">${esc(P.genre)} · pick your answer, then tap the sentence that proves it</p>${P.s.map((s,i)=>`<button class="sent" data-s="${i+1}" data-rp="${i+1}"><sup>${i+1}</sup>${esc(s)}</button> `).join('')}</div>`:'')+
   `<div class="qbox"><div class="step" id="step">${read?'Step 1: Pick your answer':'Question '+(R.i+1)}</div>
    <div class="q" id="qText">${esc(q.q)}</div>${q.art?`<div class="art">${q.art}</div>`:''}
    <div class="choices" id="choices">${q.c.map((c,i)=>`<button class="choice" data-c="${i}">${i+1}. ${esc(c)}</button>`).join('')}</div>
    <div class="fb" id="fb" role="status">${read?'Pick the answer you think is right. Then tap the sentence in the story that proves it.':''}</div>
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
    $('#fb').className='fb note';$('#fb').innerHTML=`You picked "<b>${esc(q.c[i])}</b>". Now tap the sentence in the story that proves it. You can still change your pick.`;return}
  if(R.phase!=='answer')return;
  if(!ok&&!R.second&&R.m.kind!=='test'&&window.HQ_ASSESS&&HQ_ASSESS.rush&&HQ_ASSESS.rush.fast(q,performance.now()-(R.t0||0))){R.second=true;R.t0=performance.now();
    const b=$(`#choices [data-c="${i}"]`);if(b){b.disabled=true;b.classList.add('gone')}
    $('#fb').className='fb';$('#fb').innerHTML=HQ_ASSESS.rush.html();$('#fb').dataset.rush='1';return}
  R.locked=true;if(R.second&&window.HQ_ASSESS&&HQ_ASSESS.rush)HQ_ASSESS.rush.note(q.teks,ok);
  $$('#choices .choice').forEach(b=>b.disabled=true);
  $(`#choices [data-c="${q.a}"]`).classList.add('right');
  if(ok){R.right++;let base=R.m.pay||PAY[sub]||15;if(sub==='read'&&(R.tries>0))base=Math.round(base*.6);if(R.hint)base=Math.round(base/2);R.earn[q.teks]=(R.earn[q.teks]||0)+base;
    $('#fb').className='fb';$('#fb').innerHTML=`<b>Right!</b> +${base} base coins${HQ.mult(q.teks)>1?' ×'+HQ.mult(q.teks):''}.${q.why?' '+esc(q.why):''}`}
  else{R.wrong++;$(`#choices [data-c="${i}"]`).classList.add('wrong');$('#fb').className='fb bad';
    $('#fb').innerHTML=`<b>Not this time.</b> The answer is "${esc(q.c[q.a])}".${q.why?' '+esc(q.why):''}${q.proof?' The proof is sentence '+q.proof.join(' or ')+'.':''}`;
    if(q.proof)q.proof.forEach(p=>{const b=$(`#passage [data-s="${p}"]`);if(b)b.classList.add('yes')})}
  const ent={teks:q.teks,ok,help:(R.helped&&R.helped[R.i])||(R.hint?{sm:1}:null)}; /* a Small hint is help too (review 2, m9) */if(ent.help&&window.HQ_ASSESS&&HQ_ASSESS.own&&HQ_ASSESS.own.can&&!HQ_ASSESS.own.can(q))ent.nf=1; /* a kind with no "on your own" follow-up (reading): the parent pages say so */if(R.second){if(ok)ent.second=true;else ent.fast=true}
  R.log=(R.log||[]);R.log.push(ent);
  if(ok&&ent.help&&window.HQ_ASSESS&&HQ_ASSESS.mission.answered)HQ_ASSESS.mission.answered({q,ok,helped:true,after:$('#fb'),onOwn:r=>{ent.own=!!r}});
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
  const hn=(R.log||[]).filter(x=>x.ok&&x.help&&x.own!==true).length,withHelp=!!cleared&&(hn>=2||hn*2>=R.right)&&hn>0,lvB=level(m.id);
  for(const t in R.earn){const got=HQ.earn(R.earn[t],t,m.id,'answers');total+=got;lines.push(`${esc(HQ.TEKS[t].name)}: +${got}${HQ.mult(t)>1?' (×'+HQ.mult(t)+')':''}`)}
  const st=cleared?(isTest?(pct>=90?3:pct>=80?2:1):(R.wrong===0?3:R.wrong===1?2:1)):0;
  if(cleared){const got=HQ.earn(m.clearPay||PAY.clear,m.teks,m.id,'clear');total+=got;lines.push(`Mission cleared: +${got}`)}
  const w=HQ.wallet();const r=w.missions[m.id]||{plays:0,clears:0,best:0,lost:0,lastClear:''};
  r.plays++;if(cleared){r.clears++;if(withHelp)r.hc=(+r.hc||0)+1;r.best=Math.max(r.best,st);r.lastClear=d}else if(!quit)r.lost++;
  w.missions[m.id]=r;
  if(isTest&&!quit){w.tests=w.tests||[];w.tests.push({d:Date.now(),id:m.id,right:R.right,n:R.qs.length,pct});if(w.tests.length>30)w.tests=w.tests.slice(-30)}
  if(m.kind==='read'||isTest){w.proof=w.proof||{n:0,first:0};w.proof.n+=R.qs.slice(0,R.i+1).length;w.proof.first+=R.proofFirst}
  if(R.hints){w.hints=(w.hints||0)+R.hints}
  HQ.saveWallet(w);
  const lv=level(m.id),SCHPCT=isTest&&!quit?pct:null;
  const P=m.shelf?window.HQ_PASSAGES[m.passage]:null,newShelf=m.shelf&&topShelf()>shelfBefore?SHELVES.find(x=>x.lv===topShelf()):null;
  const grade=pct>=90?'A':pct>=80?'B':pct>=70?'C':'below passing';
  const title=isTest&&!quit?`Test score: ${pct}%`:cleared?(st===3?'Perfect chase!':'Storm captured!'):quit?'Mission paused':'The storm got away!';
  const msg=isTest&&!quit?(cleared?`That's a ${grade}. You stayed sharp for the whole test. Try again another day and beat ${pct}%.`:`You finished the whole test, and that matters. 70% passes. Look at the ones you missed, then try it again another day.`):cleared?(lv>lvB?`Level up! ${esc(m.name)} gets harder next time (level ${lv}).`:withHelp?'Cleared with help: that still counts as cleared. Clear it once on your own to level up.':'Clear it again to level up.'):quit?'You kept every coin you earned.':'Three misses and the storm slipped away. You keep the coins you earned. Read the answers, then chase it again!';
  $('#resBody').innerHTML=`<h2 style="color:${cleared?'var(--yel)':'var(--ink)'}">${title}</h2>${cleared?`<div class="big">${stars(st)}</div>`:''}
   <div class="got"><svg class="coin" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="#ffc83d" stroke="#b38600" stroke-width="2"/><path d="M15.5 6 9 15h5l-1.5 7L19 12.5h-5z" fill="#7a5200"/></svg>+${total} Storm Coins</div>
   <p>${R.right} right, ${R.wrong} missed${m.kind==='read'||isTest?` · proved it first try ${R.proofFirst} of ${R.qs.length}`:''}${R.hints?` · ${R.hints} hint${R.hints>1?'s':''}`:''}</p>
   ${lines.length?`<ul>${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}${P&&cleared?`<div class="lesson"><b>Survival lesson:</b> ${esc(P.lesson)}</div>`:''}${newShelf?`<p style="font-size:20px;font-weight:800;color:var(--lib)">📖 New shelf open: ${esc(newShelf.name)}!</p>`:''}<p class="dim">${m.shelf?(cleared?'Story cleared. Read another one from the Survival Library.':msg):msg}</p>
   <div class="acts"><button class="btn pri" id="againBtn">${cleared?'Play again':'Chase it again'}</button><button class="btn" id="homeBtn2">Back to HQ</button>${!quit&&!isTest&&LESSONS[m.teks]&&R.wrong>=2?`<button class="btn" data-lesson="${esc(m.teks)}" data-mission="${esc(m.id)}">📘 Review the lesson</button>`:''}<a class="btn" href="chase/" style="text-decoration:none;display:inline-flex;align-items:center">Spend coins in the Garage</a></div>`;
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

const BONUS_KINDS=['math','sci','read','verb'];
function bonusItems(m){if(!window.HQ_Q||!window.HQ_ASSESS||!m||!BONUS_KINDS.includes(m.kind))return[];const all=HQ_ASSESS.qItems(m.sub);if(!all.length)return[];
  const same=shuffle(all.filter(x=>x.teks===m.teks)),rest=shuffle(all.filter(x=>x.teks!==m.teks)),out=[];
  for(const x of same.concat(rest)){if(out.length>=2)break;if(!out.some(y=>y.t===x.t))out.push(x)}return out}
function bonusRound(m,quit,cleared){if(quit||!cleared||!window.HQ_Q)return;const items=bonusItems(m);if(!items.length)return;const body=$('#resBody');if(!body)return;
  const box=document.createElement('div');box.id='qtBonus';body.appendChild(box);
  const pay=bonusPays(m.id);
  HQ_Q.round(box,items,{inviteText:pay?'':'Want one more? Bonus coins for this mission come once a day, and you already got them today. A bonus question is still good practice, and a miss costs nothing.',
    onSkip:()=>{const a=$('#againBtn');if(a)try{a.focus({preventScroll:true})}catch(e){}},onAnswer:(it,res)=>{HQ.tally(it.teks,1,res.ok?1:0,true);if(!res.ok)return'';if(!pay)return'';bonusPaid(m.id);const got=HQ.earn(PAY[m.sub]||15,it.teks,m.id,'bonus question');if(got)HQ.pop(got,it.teks,'bonus');return got?`+${got} Storm Coins.`:''}})}
function dayKey(){const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')}
function bonusPays(id){const b=HQ.wallet().bonusDay;return!(b&&b.d===dayKey()&&Array.isArray(b.ids)&&b.ids.includes(String(id)))}
function bonusPaid(id){const w=HQ.wallet();let b=w.bonusDay;if(!b||typeof b!=='object'||b.d!==dayKey()||!Array.isArray(b.ids))b={d:dayKey(),ids:[]};
  if(!b.ids.includes(String(id)))b.ids.push(String(id));b.ids=b.ids.slice(-200);w.bonusDay=b;HQ.saveWallet(w)}

function teksRows(sub){const w=HQ.wallet();return window.HQ_TEKS.filter(t=>t.sub===sub).map(t=>{const ms=M.filter(m=>m.teks===t.id||(m.kind==='read'&&window.HQ_PASSAGES[m.passage].q.some(q=>q.teks===t.id))||(m.kind==='test'&&m.passages.some(p=>window.HQ_PASSAGES[p].q.some(q=>q.teks===t.id)))).filter(m=>!m.hide);const s=w.teks[t.id];
  return`<tr><td>${esc(t.code)}</td><td>${esc(t.name)}</td><td>${tag(t.id)}</td><td>${ms.length?ms.filter(m=>m.kind!=='soon').map(m=>esc(m.name)).join(', ')||'Lab coming':'<span class="dim">Coming</span>'}</td><td class="n">${s&&s.n?Math.round(100*s.c/s.n)+'% of '+s.n:'—'}</td><td class="n">${s?fmt(s.coins):0}</td></tr>`}).join('')}
const NEWS=`<div class="news" id="news-2026-12-15-signal"><h3>December 15, 2026 — Storm Signal reading game</h3><ul>
<li><b>New in the Reading wing: Storm Signal.</b> Open the Radar Room and pick a blip on the radar. Each blip is a storm story told in comic panels: hail, lightning, a flash flood, a heat wave, a tornado warning, a dust storm, a hurricane and an ice storm.</li>
<li>The panels show up one at a time. Every panel has a <b>🔊 Read aloud</b> button.</li>
<li>Then the questions. The first one is always the <b>main idea</b>. Pick your answer, then tap the <b>panel that proves it</b>. Right answer plus right proof fills the Signal meter. Fill it and the storm <b>locks on</b>, and your Storm Scout's gear powers up (8 pieces to collect).</li>
<li>Missed one? You see why, and the proof panel lights up. It comes back before the end, asked a new way, with a little help, so every story ends with a lock-on.</li>
<li><b>Storm Coins:</b> every answer you get right the first time it's asked pays 15 to 22 coins (more in higher tiers). An answer you get back on a comeback pays 5 to 7, so trying again always earns something. Each story pays once a day, and the first time you lock a story on you also get a 40-coin bonus. A miss never costs coins.</li>
<li>Once an answer has been shown to you (a miss, or the proof panel lighting up after two wrong panel taps), that question pays comeback coins for the rest of the day, even if you leave and start the story again. All 8 stories with every answer right the first time is 534 coins a day at most (more while your class is on that skill). Two stories open at a time; lock on both to open the next tier.</li>
<li>Every story has real storm safety: "When thunder roars, go indoors," "Turn around, don't drown," what to do in a tornado warning, and more. Works with touch, a keyboard or a controller. Calm mode turns off the motion.</li></ul>
<p><b>Why:</b> Main idea and proving an answer are the two reading skills to grow most right now. Comic panels make the story quick to see, and tapping the proof is the habit good readers use on every test.</p></div>
<div class="news" id="news-2026-12-15-qcheck"><h3>December 15, 2026 — First: what is the question asking? Plus a 🚩 flag</h3><ul>
<li>Before the answers show, a mission question now asks you to say what the question wants you to find or do, in your own words. Tap <b>🎤 Say it</b> to talk, or type it. The little starters help you begin.</li>
<li>Don't know a word? Tap it. Glossary words show their meaning, and on claude.ai Claude explains any other word.</li>
<li>On claude.ai, Claude checks your words (never the answer). If it's not quite right, you get one helpful question and another try. After two tries you see one way to say it, and the answers show.</li>
<li>It's on every question screen: wing missions, the Bonus round, Tests and practice, readiness checks, and the Quick check at the end of a lesson (no word meanings there, so a meaning can't give the answer away). Storm Facts speed rounds and the Storm Scouts chase don't use it.</li>
<li>New: a <b>🚩 Flag this question</b> button on every mission and Bonus question. Use it when you got one wrong and don't get why, when you think the question or answer has a mistake, or when you can't tell what it's asking. Add a note if you want. Your grown-ups see it in Parent HQ.</li>
<li>Fixed the same day: with a keyboard or a controller, a new question starts on the first answer again, not on the How it works button.</li>
<li>For grown-ups: the Parent corner report has a <b>Question check</b> section with the last explanations, the words looked up most, and an on/off switch, plus a <b>Flagged questions</b> list.</li></ul>
<p><b>Why:</b> Your grown-ups noticed questions get read fast and answers get hunted for. Saying what a question asks before you answer is how good readers and test takers work, in the Learning Center and on STAAR. The 🚩 flag sends a question you're stuck on, or one that looks wrong, straight to your grown-ups so you can go over it together.</p></div>
<div class="news" id="news-2026-12-14-vfix"><h3>December 14, 2026 — Teaching videos: fixes after review</h3><ul>
<li><b>The voice never gets stuck.</b> If a sentence is not read out in time, the video moves on by itself, and after two misses it keeps going at reading speed.</li>
<li><b>Back works.</b> The Back button, a link or a swipe back closes the video and leaves you on the page you were on, even after the page was reloaded.</li>
<li><b>Watching counts when you watch.</b> A video earns its ✓ and its Storm Coins when most of it was really played. Playing the same part again and again does not count twice. Skipping to the end still shows the questions.</li>
<li><b>Always something moving:</b> something in the picture moves at least every few seconds while the voice talks, and the background drifts gently (Calm mode turns this off). Several videos have new moving pictures: people climbing into vans for a word problem, a word garage for past tense, droplets crowding into a cloud, and a real oil gusher at Spindletop. The last scene of each video shows the idea moving too, not a card of words: a flag lands on Storm HQ on the Coastal Plains while a hurricane spins in, and the long division check shows 21 × 4 = 84 straight away. Lines on maps no longer run through the names of places.</li>
<li><b>Phones:</b> the picture fills the screen width, words in it are bigger, and all the buttons fit on one row. Captions keep one size, so the buttons never jump. No words get cut off at the edge of the picture, and no labels bump into each other, on a phone or a TV. Long titles fit on one line. Sorting cards drop into their bins instead of shrinking to tiny words. Pictures with two halves are stacked taller on a phone so they use more of the screen, and long titles get a short name on a phone.</li></ul>
<p><b>Why:</b> after a careful review, a few things got in the way of learning: a voice that could hang, a Back button that did not close the video, pictures that sat still or were too small on a phone, and videos that were mostly words. A picture that moves shows the idea better than a list.</p></div>
<div class="news" id="news-2026-12-14-videos"><h3>December 14, 2026 — Teaching videos</h3><ul>
<li><b>Short videos</b> (about 1 to 2 minutes) that show an idea with moving pictures and a voice that reads along. Every subject has some now: math, reading, science and Texas history, 4 in each. More come in each release.</li>
<li><b>Where to find them:</b> a <b>Watch it</b> button at the start of a lesson that has a video, a ▶ on mission cards, and a <b>Videos</b> shelf in each wing with a ✓ on the ones you watched.</li>
<li><b>Controls:</b> play and pause, back 10 seconds, next scene, a speed button, captions (CC) and a big-screen button. It works with touch, the keyboard and a controller, and it stops by itself if you leave the page.</li>
<li>At the end, <b>Did you catch it?</b> asks 2 quick questions. They never lock anything. Right answers earn a few Storm Coins, once a day.</li>
<li><b>For grown-ups:</b> the Parent corner shows which videos were watched for each skill, and Teach this tonight has a button to watch one together.</li></ul>
<p><b>Why:</b> some ideas are easier to see than to read. A short video before the examples gives a picture to hold on to, and you can watch it again any time.</p></div>
<div class="news" id="news-2026-12-14-envision"><h3>December 14, 2026 — Math follows your class order</h3><ul>
<li>Four new math missions for the next nine weeks: Rain Gauge Hundredths (decimals), Storm Log Plots (data), Gear Check Conversions (measuring) and Radar Angles (lines and angles), each with its own Learn it first lesson and pictures.</li>
<li>Every math card now shows its <b>Class topic</b>, and the Math wing lists skills in the same order your class teaches them.</li>
<li>Fractions moved to review, since your class finished them in December. Decimals, data, measuring and angles count as ahead, so they pay double until your class gets there.</li></ul>
<p><b>Why:</b> your school's new math program teaches decimals, data, measuring, then lines and angles after winter break. Learning them here first means each one is a "seen it" day in class.</p></div>
<div class="news" id="news-2026-12-14-ptfix"><h3>December 14, 2026 — Parent tools: fixes after review</h3><ul>
<li><b>No doubles in To do:</b> if the same thing is already on your list for the same day, a week plan never adds it again.</li>
<li><b>Worksheets</b> fit on one page, with a box next to each math question to show your work. The answer key prints on its own page.</li>
<li><b>For grown-ups:</b> Teach this tonight and This week are now at the top of the Parent corner. Answer keys and Teach this tonight open with the parent PIN. Every skill has a How to teach this card, and guides can be printed.</li>
<li>Some guide facts were fixed (the regions of Texas map, Johnson Space Center, number patterns). Nothing new is locked, and nothing costs Storm Coins.</li></ul>
<p><b>Why:</b> a review found that a week plan could put the same work in To do twice, and that worksheets spilled onto a second page.</p></div>
<div class="news" id="news-2026-12-14-parent"><h3>December 14, 2026 — Parent tools</h3><ul>
<li><b>For grown-ups, in the Parent corner:</b> a <b>week planner</b>. They can put lessons, missions, checks and practice on the days of the week, and Save turns them into your To do list with a due day.</li>
<li><b>How to teach this:</b> every lesson has a short card for grown-ups: the big idea, what to draw in your notebook together, two usual mistakes and three questions to ask you.</li>
<li><b>Teach this tonight</b> picks up to 3 skills worth a short notebook lesson, and finds the skill underneath that helps most.</li>
<li><b>Worksheets</b> with an answer key, ready to print on the family website.</li>
<li>The HQ remembers the last screen you were on, so Parent HQ can show what you are working on. Nothing new is locked, and nothing costs Storm Coins.</li></ul>
<p><b>Why:</b> Mom and Dad wanted the teacher tools from school at home, so the help you get matches what you are learning.</p></div>
<div class="news" id="news-2026-12-14-qtfix2"><h3>December 14, 2026 — New kinds of questions: controller and TV polish</h3><ul>
<li><b>With a controller,</b> pressing down always ends on <b>Check my answer</b> after the last card, in every kind of question (on "Put in order" it used to skip past Check). The very first A press after picking up a controller counts now too.</li>
<li><b>On the TV,</b> Check fits on the first screen of a question, with the "Picked 1 of 2" note right beside it.</li>
<li>"Pick all that apply" questions say what to pick once: <b>Choose all that apply</b> or <b>Choose 2</b>.</li>
<li>The coin pop-up sits under the top bar, so it no longer covers the words up there.</li>
<li><b>Typed numbers</b> are exact: "3 5" is not 35 and "+3" is not 3.</li>
<li><b>Bonus coins</b> come with the first clear of a mission each day; a replay that day is practice only.</li>
</ul><p><b>Why:</b> A kid with a controller should never wonder how to hand in an answer, and replaying one easy mission should not be a coin machine.</p></div>
<div class="news" id="news-2026-12-14-qtfix"><h3>December 14, 2026 — New kinds of questions: fixes</h3><ul>
<li><b>Fairer checks:</b> a new kind of question in a readiness check or benchmark is still scored and shown, but it can never turn "Ready" into "warm up" and never adds a "Practice to help". At most one per skill.</li>
<li><b>Typed answers are fussier about the right things:</b> numbers must be exact (3.5 is not 35), and a different real word is not a spelling slip ("sound" is not "round"). Two swapped letters in a long word still count as one slip. The letter keys have numbers now.</li>
<li><b>Number lines on a phone</b> stand up tall, so every tick has a big button right next to it.</li>
<li><b>With a controller,</b> the ring starts on the question's first card or ▼ button, and the d-pad reaches every card before Check.</li>
<li><b>The Bonus round</b> waits until after "How do you feel about this one?", as one card: <b>Try it</b> or <b>Not now</b>. It only comes after a cleared mission.</li>
<li><b>Clearer answers:</b> matched pairs show with →, a wrong match marks both cards, a wrong ✗ never runs into the words, and sort groups take a tap anywhere in the box.</li>
</ul><p><b>Why:</b> A new kind of question should be a fun extra, never a new way to lose. These fixes came from three reviews of the first build.</p></div>
<div class="news" id="news-2026-12-14-qtypes"><h3>December 14, 2026 — New kinds of questions</h3><ul>
<li><b>Six new kinds of questions,</b> like the ones on real tests: <b>pick all that apply</b>, <b>put in order</b>, <b>match pairs</b>, <b>sort into groups</b>, <b>tap the right spot</b> on a picture, and <b>type the answer</b>.</li>
<li><b>Try them first:</b> every wing (Math, Reading, Science and Texas) has a <b>🆕 New question types</b> button under Check yourself. Each one is checked right away, with an explanation.</li>
<li><b>Bonus round:</b> after a mission you get one or two new-kind questions for extra Storm Coins. A miss there costs nothing, and your mission score stays the same.</li>
<li><b>In benchmarks and readiness checks,</b> one or two questions are new kinds now. Same number of questions, still no hints.</li>
<li><b>Partial credit is shown</b> ("3 of 4 in the right place"), but a question counts as right only when all of it is right.</li>
<li><b>They all work with touch, a mouse, a keyboard or a controller:</b> drag cards or use ▲ ▼, tap a card then its partner, and use the <b>🔤 Letter keys</b> to type with a controller. The first time you see each kind, a short "How this works" tip shows up; tap Got it to hide it.</li>
<li><b>Examples to try:</b> sort rocks into fast and slow changes, tap the Mountains and Basins region on a Texas map, type "erosion".</li>
</ul><p><b>Why:</b> Real tests use these kinds of questions, and a new kind of question can trip you up even when you know the answer. Practicing them here first means test day has no surprises.</p></div>
<div class="news" id="news-2026-12-14-r3"><h3>December 14, 2026 — Third-review fixes</h3><ul>
<li><b>One button to lock in a typed answer:</b> the big yellow <b>Lock it in ✓</b> key on the number pad. On a keyboard, Enter does the same thing.</li>
<li><b>On a phone,</b> tapping the answer box no longer brings up the phone keyboard on top of the number pad.</li>
<li><b>Your Storm Coins count goes up right away</b> when you earn some, and on a phone the pop-up sits under the top bar so it never hides the count.</li>
<li><b>Show an example on a phone:</b> your own question stays pinned above the example.</li>
<li><b>Controller:</b> the yellow ring follows you to each new screen, jumps to <b>Next</b> after you lock in an answer, and stays inside a pop-up until you close it. A controller with a stuck button is ignored.</li>
<li><b>One way out of a test:</b> a button that says what it leaves, like <b>◀ Leave test</b>.</li>
<li><b>Now one on your own</b> also comes after a right answer with a Small hint. It is still your choice, and a miss there never counts against you.</li>
<li><b>If this device runs out of space,</b> a note asks you to get a grown-up, so no progress is lost without anyone knowing.</li>
<li><b>Small fixes:</b> the calendar shows one mark for a day with work due, and a finished item is listed once in Done.</li>
<li><b>For parents:</b> a skill only reads <b>Mastered</b> when most of its right answers came without help (or from a benchmark, which has no help). A skill done mostly with hints stops at <b>Got it</b>, and Quick look and Where to focus say "leans on help". This changes the parent report only: nothing a kid sees or has to do is different. The help table now counts Small hints.</li></ul>
<p><b>Why:</b> A third review found the two buttons that did the same thing, a controller ring that could slip behind a pop-up, and a parent report that could call a skill mastered when every answer used a hint.</p></div>
<div class="news" id="news-2026-12-14-pad"><h3>December 14, 2026 — Number pad, controller and second-review fixes</h3><ul>
<li><b>Number pad:</b> a question that asks you to type a number now has big number keys right under it. Tap them, click them, or type on a keyboard. The number you type is big and easy to read.</li>
<li><b>Controller on the TV:</b> press any button to wake the controller, move the yellow ring with the d-pad or stick, and press A to pick. It works on every Storm HQ screen. No button ever makes you leave.</li>
<li><b>Go storm chasing moved up:</b> Storm Scouts is right under the picture on the home screen.</li>
<li><b>Math tools on a phone:</b> the tool is the first thing you see. The number line's extra buttons are behind <b>Options</b>.</li>
<li><b>Reading tools</b> are never cut off: on a wide screen they wrap to a second row.</li>
<li><b>Glossary words:</b> the meaning opens under the word, not on top of it. A <b>Words on this page</b> button lists them all, so a controller can reach them too.</li>
<li><b>Help never counts against you:</b> a right answer with a hint counts as right, just like before. Missing the extra "on your own" question changes nothing.</li>
<li><b>Small fixes:</b> "1 team" not "1 teams", your pick shows in yellow until it is checked, and a tablet gets a roomier home screen.</li>
<li><b>For parents:</b> answers from benchmarks, checks, tasks and practice show in the reports but can never set off a refresher lesson or a lock: only mission answers do, as before. If the device runs out of storage, old sync safety copies are cleared first and the Parent corner says so. Things you remove (an assignment, a playlist, a highlight) stay removed after a two-device merge.</li></ul>
<p><b>Why:</b> A second review found that hints could bring a refresher lesson sooner, which broke the rule that an update never makes things harder. That is undone. It also found typed answers could not be entered from the couch, and a few things were cut off on the TV and on a phone.</p></div>
<div class="news" id="news-2026-12-14-fixes"><h3>December 14, 2026 — Fixes after review</h3><ul>
<li><b>Home is simpler:</b> your plan is one list at the top, with anything on your To do first. Your school work is now one small strip, the <b>Briefing board</b>. The top bar is one row on a phone.</li>
<li><b>Now one on your own:</b> when you get a question right with a hint, <b>Help me solve this</b> or an example, you keep your Storm Coins. Then you can try one more like it with no hints, for +10. You can skip it, and a miss there never counts against you.</li>
<li><b>Read it again:</b> if you miss a question with a very quick tap, you get one free second look. The quick tap does not count.</li>
<li><b>Check my answers:</b> a benchmark now waits until the end. Look over every answer, change any you like, then tap to score it.</li>
<li><b>Type your answer:</b> some benchmark and field mission questions ask you to type a number, like the STAAR test does.</li>
<li><b>Two new field missions:</b> <b>Radar Road Trip</b> and <b>Thank-You Party</b>. That makes three.</li>
<li><b>Reading:</b> pick your answer first, then tap the sentence that proves it. You can change your pick until you prove it. Sentences are no longer all underlined.</li>
<li><b>Math tools</b> open in the bottom half of a phone screen, so you can always see the question and the answers. Tap <b>Hide</b> to tuck them away.</li>
<li><b>Glossary:</b> it opens on this month's words. Spanish starts off: tap <b>Español</b> to see it. Some meanings were made clearer.</li>
<li><b>Fixed:</b> a "which is greatest" question could mark the wrong number as right. A test now works every kind of question out again to make sure there is exactly one right answer.</li>
<li><b>For parents:</b> the Parent corner starts with Quick look and Where to focus, and the long lists are folded. Parent HQ shows This week, Next up and Needs you first for each kid. Saves from two devices now merge school work, tests and notes field by field. The read-aloud speed he already picked is kept (it now lives in ⚙️ Settings).</li></ul>
<p><b>Why:</b> Three reviewers checked the new school tools for bugs, looks and learning. These changes fix what they found, so the screen is calmer and a right answer means you really know it. Nothing got harder, and nothing was taken away.</p></div>
<div class="news" id="news-2026-12-14-reader"><h3>December 14, 2026 — Reader, glossary and settings</h3><ul>
<li><b>Highlighter:</b> in any lesson or reading passage, drag across words to highlight them in yellow, green or pink. Or turn on <b>🖍 Highlighter</b> and tap a sentence. Add a note to a highlight or to a whole paragraph, and bookmark a page.</li>
<li><b>My notes:</b> every highlight, note and bookmark in one list, by lesson. Tap <b>Go back to it</b> to jump to the spot. Your older lesson notes are there too.</li>
<li><b>Glossary:</b> the key words for every unit, in English and Spanish, with a search box. Tap 🔊 to hear a word. In lessons, glossary words have a dotted line under them: tap one to see what it means.</li>
<li><b>Settings (the ⚙️ at the top):</b> read-aloud speed, bigger text, easier-to-read letters, high contrast, a calm screen with less motion, and Spanish on or off in the glossary. They are saved with your progress.</li>
<li><b>For parents:</b> the Parent corner now shows mastery for every TEKS (Not started, Practicing, Got it, Mastered), a week-by-week graph, and time on task by subject and by day.</li></ul>
<p><b>Why:</b> Dad wanted your HQ to work like the tools at school: mark up what you read, look up a word, and make the screen fit you.</p></div>
<div class="news" id="news-2026-12-14-tests"><h3>December 14, 2026 — Tests, help and math tools</h3><ul>
<li><b>Gear check:</b> before a math unit, answer 6 quick questions on the skills it builds on. It tells you if your gear is ready or if a warm-up would help. You can start the unit either way.</li>
<li><b>Benchmark:</b> a mix of questions from every skill you have cleared in a wing. You see your score for each skill.</li>
<li><b>Field mission: Supply Run.</b> One real problem in 5 parts: stock 6 storm shelters before the rain. Each part earns a point.</li>
<li><b>How do you feel?</b> After a lesson or a mission, tap <b>I've got it</b>, <b>Almost</b> or <b>Need help</b>. Need help tells Mom or Dad.</li>
<li><b>Practice to help:</b> miss 2 on the same skill and your HQ adds a short practice to your To do. It starts with the skill underneath. It is never late and pays +5.</li>
<li><b>Help me solve this</b> and <b>Show an example</b> on math questions: hints for your own question, one at a time, or a worked problem like it. You keep all your coins. (Not in tests.)</li>
<li><b>Scratch pad:</b> draw your work next to any math question with a mouse, finger or pen. Closing it erases it.</li>
<li><b>Math tools:</b> a number line, base-ten blocks, fraction bars and a graph. Find them on math questions and in the Math wing.</li></ul>
<p><b>Why:</b> Dad wanted Storm HQ to check what you know the way school does, and to help you right when a question gets hard.</p></div>
<div class="news" id="news-2026-12-14-school"><h3>December 14, 2026 — School tools</h3><ul>
<li><b>Briefing board:</b> one small strip on your home screen: To do, Calendar, new notes and what is due next. Each wing shows a number when that class has something for you.</li>
<li><b>To do:</b> Mom or Dad can pick a mission or lesson for you with a due date. It turns to Done by itself when you clear it. Finish on time for +10 Storm Coins.</li>
<li>A little late? That is OK. Nothing is taken away and nothing locks: you can still do it.</li>
<li><b>Calendar:</b> see your due dates, school breaks and what your class is working on each month. Tap a day to see what is due.</li>
<li><b>Notes:</b> Mom or Dad can write you a note about a mission, and can ask you to try one again. Tap <b>Got it</b> when you have read it.</li>
<li><b>Chase routes:</b> a set of missions to do in order, on one card that shows how far you are (like 3 of 5 done). Finish the whole route on time for +20.</li></ul>
<p><b>Why:</b> Dad wanted Storm HQ to work more like school does, so you always know what to do next and when it is due.</p></div>
<div class="news"><h3>December 5, 2026 — Storm Center look</h3><ul>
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
window.__hqReportCtx=()=>({wallet:HQ.wallet(),teks:window.HQ_TEKS,lessons:LESSONS,missions:M.map(m=>({id:m.id,teks:m.teks}))});
function reportPanel(w){if(!window.HQ_REPORT)return'';const subs={};Object.keys(SUB).forEach(s=>subs[s]=SUB[s].name);
  return`<div class="panel" id="rpParent"><h3>Mastery, progress and time</h3><p class="dim">One line for every TEKS, from lessons, mission answers, benchmarks and readiness checks. Then how the weeks are going, and how long ${'he'} really spent on each subject.</p>${HQ_REPORT.html({wallet:w,teks:window.HQ_TEKS,subs,lessons:LESSONS,missions:M.map(m=>({id:m.id,teks:m.teks})),coin:'coins',ptk:window.HQ_PT?'hq':'',guides:window.HQ_GUIDES,videos:window.HQ_VIDEOS||[]})}</div>`}
function showInfo(v){INFOV=v;
  const B=$('#infoBody');const w=HQ.wallet();
  if(v==='notebook'&&window.HQ_NOTEBOOK){B.innerHTML=HQ_NOTEBOOK.kidHtml()+(window.HQ_READER?`<div class="panel" id="nbReader"><h3>🖍 Highlights and bookmarks</h3><p>${HQ_READER.count()?`You have ${HQ_READER.count()} saved from your lessons and reading passages.`:'Highlight words, add notes and bookmark pages in any lesson or reading passage.'}</p><div class="tools"><button class="btn" data-view="mynotes">📑 Open My highlights</button></div></div>`:'');HQ_NOTEBOOK.wireKid(B,()=>showInfo('notebook'));show('info');return}
  if(v==='settings'&&window.HQ_PREFS){show('info');HQ_PREFS.page(B,{speak,words:window.HQ_PREFS_WORDS});return}
  if(v==='glossary'&&window.HQ_GLOSS){show('info');HQ_GLOSS.page(B);return}
  if(v==='mynotes'&&window.HQ_READER){show('info');HQ_READER.page(B);return}
  if((v==='todo'||v==='calendar')&&window.HQ_CLASS){HQ_CLASS.page(v==='calendar'?'cal':'todo');return}
  if(v==='tools'&&window.HQ_TOOLS){HQ_TOOLS.page(B);show('info');return}
  if(v==='teks')B.innerHTML=`<h2>My TEKS map</h2><p class="dim">Everything 4th grade covers this year. Class timing is our best guess until your teachers share their plan.</p>`+
    ['math','read','sci','ss'].map(s=>`<div class="panel"><h3 style="color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Coins</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div></div>`).join('');
  if(v==='news')B.innerHTML=`<h2>What's new</h2><div class="panel">${NEWS}</div>`;
  if(v==='parent'){const played=Object.values(w.missions).reduce((a,r)=>a+r.plays,0),clears=Object.values(w.missions).reduce((a,r)=>a+r.clears,0),lost=Object.values(w.missions).reduce((a,r)=>a+(r.lost||0),0);
    const pf=w.proof&&w.proof.n?Math.round(100*w.proof.first/w.proof.n)+'% ('+w.proof.first+' of '+w.proof.n+')':'—';
    B.innerHTML=`<h2>Parent corner</h2>${HQ.saveErr?'<div class="panel" id="pcFull" role="alert" style="border:2px solid var(--yel)"><p style="margin:0"><b>⚠️ This device is out of storage room.</b> The newest progress may not be saved here. Old safety copies were already cleared to make room. Clear other browser data on this device, then answer one question so the HQ saves again. Anything already synced to the family Sheet is safe.</p></div>':''}${window.HQ_DASH?HQ_DASH.html({wallet:w,SUB,M,isFocus,locked}):''}${ptPanels()}${window.HQ_NOTEBOOK?HQ_NOTEBOOK.parentHtml():''}${window.HQ_CLASS?HQ_CLASS.parentHtml():''}${window.HQ_ASSESS?HQ_ASSESS.parentHtml():''}${reportPanel(w)}
    <div class="panel"><details class="pc-fold" id="pcGlance"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">At a glance</summary><div class="scroll"><table><tbody>
     <tr><td>Storm Coins now</td><td class="n">${fmt(w.coins)}</td></tr><tr><td>Earned in all / spent</td><td class="n">${fmt(w.earned)} / ${fmt(w.spent)}</td></tr>
     <tr><td>HQ missions played / cleared / storm got away</td><td class="n">${played} / ${clears} / ${lost}</td></tr>
     <tr><td>Survival Library stories cleared / top shelf open</td><td class="n">${M.filter(m=>m.shelf&&rec(m.id).clears>0).length} of ${M.filter(m=>m.shelf).length} / ${esc((SHELVES.find(x=>x.lv===topShelf())||{}).name||'')}</td></tr>
     <tr><td>Test Day scores (latest first)</td><td class="n">${(w.tests||[]).slice(-5).reverse().map(x=>x.pct+'%').join(', ')||'—'}</td></tr>
     <tr><td>Learn it first: lessons passed / taught in full</td><td class="n">${Object.values(w.lessons||{}).filter(x=>x.passed).length} of ${Object.keys(LESSONS).length} / ${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.taught||0),0)}</td></tr>
     <tr><td>Locked for a lesson with you (times locked in all)</td><td class="n">${lockedSkills().map(t=>esc(LESSONS[t].title)).join(', ')||'none'} (${Object.values(w.lessons||{}).reduce((a,x)=>a+(x.locks||0),0)})</td></tr>
     <tr><td>Reading: proved it on the first try</td><td class="n">${pf}</td></tr><tr><td>Small hints used</td><td class="n">${w.hints||0}</td></tr></tbody></table></div>
     <p class="dim">Storm Facts and Divide the Storm keep their own detailed reports (Fact Map, Parent corner) inside Storm Facts.</p>
     <p class="dim">🎯 Focus missions (Dec 3, 2026, picked from his school grades): Verb Tense Lab, Test Day, the Texas wing, Divide the Storm and Rescue Run Problems, and Mixture Lab. Today's plan picks these more often.</p>
     <p class="dim">Survival Library shelves: Explorer is about 5th-grade reading, Ranger 5th–6th, Expert 6th–7th. Stories are original and fact-checked. Field trip idea: <b>Fall to Earth</b> (the Spring, Texas meteorite) is free in the Grand Entry Hall of the Houston Museum of Natural Science; Meteorite Hunter and the first Explorer story go with it.</p></details></div>
    <div class="panel"><h3>Learn it first: parent PIN</h3><p>No skipping: if he misses the quick check, the full lesson comes first. If he misses the check again <b>after</b> the full lesson, that skill locks and tells him to find you. Do the lesson with him (the same lesson is a good script), then type the PIN on that screen to open it. Locked skills also show on the home screen.</p>
     <p class="dim">${w.pin?'A PIN is set.':'No PIN yet: set one here so he can\'t set it himself the first time a skill locks.'}</p>
     <div class="tools"><input id="pinOld" type="password" inputmode="numeric" maxlength="8" placeholder="${w.pin?'Current PIN':'New PIN'}" aria-label="${w.pin?'Current PIN':'New PIN'}" style="font-weight:700;font-size:18px;font-family:inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#0b141c;color:inherit">${w.pin?'<input id="pinNew" type="password" inputmode="numeric" maxlength="8" placeholder="New PIN" aria-label="New PIN" style="font-weight:700;font-size:18px;font-family:inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#0b141c;color:inherit">':''}<button class="btn pri" id="pinSave">${w.pin?'Change PIN':'Set PIN'}</button><span class="dim" id="pinMsg" role="status"></span></div></div>
    <div class="panel"><h3>Read-aloud voice</h3><p>Every <b>Read aloud</b> and <b>Read it to me</b> button uses one player at the bottom of the screen: pause, stop, volume, speed and voice. Your choice is remembered on this computer. Voices come from the device, so a phone, the PC and the Steam Deck each have their own list.</p>
     <div class="tools"><button class="btn pri" id="voiceTry">🔊 Try the voice</button></div></div>
    <div class="panel"><details class="pc-fold" id="pcHow"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">How coins work</summary><p>Right answers: math 15, science 20, Texas 20, Verb Tense Lab 15, reading and Test Day 25 (15 if the proof took more than one try). Survival Library: 25 / 30 / 35 by shelf (60% if the proof took more than one try), and clearing a story pays 40 / 60 / 80. A small hint halves that question. Passing a Learn it first lesson the first time pays 10. <b>Help me solve this</b> and <b>Show an example</b> cost nothing. A right answer with help counts as right, the same as always. After it comes an optional “Now one on your own” (+10): those tries are kept apart for this page (help used, then on their own), and a miss there never counts against a skill or brings a lesson. A mission levels up from clears done without leaning on help. A miss on a very quick tap gets one free “Read it again” look and is listed apart as rushing, not as a skill gap. Clearing a mission adds 40 (Test Day clears at 70% or better, with no strike-outs). Then the TEKS timing multiplies it: review ×1, in class now ×1.5, ahead of class ×2. Storm Facts pays 4 a fact plus 30 for finishing; Divide the Storm pays 12 a careful answer plus 30. Storm Scouts chases still pay coins too.</p>
     <p class="dim">Class timing is estimated from typical Texas 4th-grade pacing (TEKS adopted for science in 2024–25). When his teachers send their scope and sequence, the months get updated to match his class.</p></details></div>
    <div class="panel"><details id="pcByTeks"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">By TEKS: missions, right answers and coins</summary>${['math','read','sci','ss'].map(s=>`<h3 style="font-size:19px;margin-top:10px;color:${SUB[s].col}">${SUB[s].name}</h3><div class="scroll"><table class="stack"><thead><tr><th>TEKS</th><th>Skill</th><th>In class</th><th>Missions</th><th>Right</th><th>Coins</th></tr></thead><tbody>${teksRows(s)}</tbody></table></div>`).join('')}</details></div>
    <div class="panel"><details class="pc-fold" id="pcLog"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">Latest coins</summary><div class="scroll"><table class="stack"><thead><tr><th>When</th><th>From</th><th>Skill</th><th>Coins</th></tr></thead><tbody>${w.log.slice(-20).reverse().map(e=>`<tr><td>${esc(new Date(e.d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</td><td>${esc(BY[e.src]?BY[e.src].name:e.src==='chase'?'Storm Scouts':e.src==='plan'?'Storm Day bonus':e.src)}${e.note&&e.note!=='answers'?' · '+esc(e.note):''}</td><td>${e.teks&&HQ.TEKS[e.teks]?esc(HQ.TEKS[e.teks].code):''}</td><td class="n">+${fmt(e.got)}</td></tr>`).join('')||'<tr><td colspan="4" class="dim">No coins yet.</td></tr>'}</tbody></table></div></details></div>`}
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
  if(v==='parent')ptPlace(B);
  if(v==='parent'&&window.HQ_NOTEBOOK)HQ_NOTEBOOK.wireParent(B,()=>{const y=window.scrollY;showInfo('parent');const n=document.getElementById('nbParent');window.scrollTo(0,n?n.offsetTop-10:y)});
  if(v==='parent'&&window.HQ_ASSESS)HQ_ASSESS.wireParent(B,()=>{showInfo('parent');const n=document.getElementById('asParent');if(n)window.scrollTo(0,n.offsetTop-10)});
  if(v==='parent'&&window.HQ_CLASS)HQ_CLASS.wireParent(B,()=>{showInfo('parent');const n=document.getElementById('schParent');if(n)window.scrollTo(0,n.offsetTop-10)});
  show('info')}
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;const t=c.closest('table');c.dataset.l=t&&t.rows[0]&&t.rows[0].cells[i]?t.rows[0].cells[i].textContent:''}}).observe(document.body,{childList:true,subtree:true});

drawScene();
if(window.HQ_NOTEBOOK)HQ_NOTEBOOK.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),lessons:LESSONS,kid:'Captain',he:'he',open:t=>openLesson(t,null,false)});
function asSrc(id){const P=window.HQ_PREREQ||{},g=(P.own||{})[id]||((P.skills||{})[id]||{}).gen;
  if(g&&GEN[g])return()=>Object.assign(GEN[g](1),{teks:id});
  const ms=M.filter(m=>m.teks===id&&!m.hide&&!m.shelf&&((m.kind==='math'&&GEN[m.gen])||(m.kind==='sci'&&(window.HQ_BANKS[m.bank]||[]).length>=4)));
  if(!ms.length)return null;
  return()=>{const m=pick(ms);if(m.kind==='math')return GEN[m.gen](level(m.id));const b=pick(window.HQ_BANKS[m.bank]);return{q:b.q,c:b.c.slice(),a:0,teks:id,why:b.why||'',art:b.map?txMap(b.map):''}}}
const asWing=sub=>sub==='lab'||sub==='lib'?[]:[...new Set(wingMissions(sub).filter(m=>m.kind!=='soon').map(m=>m.teks))]; // Labs and the Library keep their own checks
const asCleared=sub=>sub==='lab'||sub==='lib'?[]:[...new Set(wingMissions(sub).filter(m=>rec(m.id).clears>0).map(m=>m.teks))];
if(window.HQ_TOOLS)HQ_TOOLS.init(window.HQ_TOOLS_SET||{});
if(window.HQ_Q)HQ_Q.init({speak:x=>speak(x),wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),theme:'storm',words:{bonus:'Bonus round',next:'Next bonus ▶',done:'Bonus round done',bonusSub:'A new kind of question. A miss here costs nothing.',try:'Try a bonus question',skip:'Not now',invite:'Want one more? Try a new kind of question for extra Storm Coins. A miss costs nothing, and you can stop any time.',skipped:'Bonus skipped. It will be here after your next mission.'}});
if(window.HQ_ASK)HQ_ASK.init({grade:4,theme:'storm',speak:x=>speak(x),wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),find:w=>{const e=window.HQ_GLOSS&&HQ_GLOSS.find(w);return e?{w:e.w,d:e.d}:null}});
if(window.HQ_ASSESS)HQ_ASSESS.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),earn:(n,t,s,note)=>HQ.earn(n,t,s,note),pop:(n,id,x)=>HQ.pop(n,id,x),speak:x=>{if(x)speak(x);else stopSpeak()},
  words:window.HQ_ASSESS_WORDS,pre:window.HQ_PREREQ,tasks:window.HQ_TASKS||[],teks:HQ.TEKS,lessons:LESSONS,
  subs:['math','read','sci','ss','lab','lib'].map(id=>({id,name:SUB[id].name,col:SUB[id].col,ic:SUB[id].ic})),
  info:(k,ref)=>{if(k==='l'){const L=LESSONS[ref];return L?{name:L.title,sub:(HQ.TEKS[ref]||{}).sub||'',teks:ref}:null}const m=BY[ref];return m?{name:m.name,sub:schSub(m),teks:m.teks}:null},
  src:asSrc,cleared:asCleared,wingSkills:asWing,example:genExample,again:genAgain,tally:(t,n,c)=>HQ.tally(t,n,c,true),
  tools:(mode,sub)=>!window.HQ_TOOLS?'':mode==='wing'?(sub==='math'?HQ_TOOLS.wingChip():''):HQ_TOOLS.btns(mode),
  root:()=>$('#infoBody'),show:()=>{INFOV='check';show('info')},openWing:s=>openWing(s),home:()=>goHome()});
const schSub=m=>m.shelf?'lib':m.sub;
function schCount(id,since){const m=BY[id],w=HQ.wallet();if(!m)return 0;
  if(m.kind==='game')return w.log.filter(e=>e.src===id&&e.note==='finished'&&e.d>since).length;
  if(m.kind==='test')return(w.tests||[]).filter(x=>x.id===id&&x.d>since).length+rec(id).clears; // finishing Test Day counts, whatever the score
  if(m.kind==='sim')return(LABRUN?LABRUN.done(m):0)+rec(id+'Q').clears; // a new lab goal or the lab check
  return rec(id).clears}
if(window.HQ_CLASS)HQ_CLASS.init({wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),earn:(n,t,s,note)=>HQ.earn(n,t,s,note),pop:(n,id,x)=>HQ.pop(n,id,x),
  subs:['math','read','sci','ss','lab','lib'].map(id=>({id,name:SUB[id].name,col:SUB[id].col,ic:SUB[id].ic})),
  missions:()=>M.filter(m=>m.kind!=='soon'&&!m.hide&&!locked(m)).map(m=>({id:m.id,name:m.name,sub:schSub(m),teks:m.teks})),
  mission:id=>{const m=BY[id];return m?{id:m.id,name:m.name,sub:schSub(m),teks:m.teks}:null},
  lessons:LESSONS,teksSub:t=>(HQ.TEKS[t]||{}).sub||'',count:schCount,plays:id=>rec(id).plays,pin:PIN,
  teks:window.HQ_TEKS,breaks:window.HQ_BREAKS,words:window.HQ_CLASS_WORDS,ext:window.HQ_ASSESS&&HQ_ASSESS.ext,root:()=>$('#infoBody'),show:()=>show('info')});
const PTSUB={math:SUB.math.name,read:SUB.read.name,sci:SUB.sci.name,ss:SUB.ss.name};
const INFON={teks:'My TEKS map',news:"What's new",save:'Save and sync',notebook:'My notebook',todo:'To do',calendar:'Calendar',tools:'Math tools',settings:'Settings',glossary:'Glossary',mynotes:'My highlights',check:'A check or practice'};
let INFOV='';
function ptSeen(v){if(!window.HQ_PT||!HQ_PT.track)return;let id='',title='';
  if(v==='mission'||v==='results'){if(R&&R.m){id=R.m.id;title=R.m.name}}
  else if(v==='lesson'){if(LZ){id=LZ.teks;title=(LESSONS[LZ.teks]||{}).title||'Lesson'}}
  else if(v==='wing'){id=curWing;title=((SUB[curWing]||{}).name||'')+' wing'}
  else if(v==='info'){if(INFOV==='parent')return;id=INFOV;title=INFON[INFOV]||''} // a parent's own visit is not "what he is doing"
  else if(v==='lab')title='Science Lab';else if(v==='signal'){id='rSignal';title='Storm Signal'}else if(v==='home')title='Home';
  HQ_PT.track({view:v,id,title})}
function ptPanels(){if(!window.HQ_PT)return'';
  return`<div class="panel pt-panel" id="ptTnP"><h3>🌙 Teach this tonight</h3><div id="ptTn">${HQ_PT.tonightHtml('hq')}</div></div>
   <div class="panel pt-panel" id="ptWeekP"><h3>📅 This week</h3><div id="ptWeek">${HQ_PT.weekHtml('hq')}</div></div>
   <div class="panel pt-panel"><details class="pc-fold" id="ptGuides"><summary style="cursor:pointer;min-height:44px;font-weight:800;font-size:20px">📖 How to teach each lesson, and worksheets</summary><p class="dim">A card for every lesson: the big idea, what to draw in the notebook, the two usual mistakes and three questions to ask. Worksheets print with an answer key.</p>${HQ_PT.guidesHtml('hq')}</details></div>`}
function ptPlace(B){const h=B.querySelector('#pcFull')||B.querySelector('h2');const a=B.querySelector('#ptTnP'),b=B.querySelector('#ptWeekP');if(h&&a&&b){h.after(a);a.after(b)}}
function ptRefresh(){if($('#info').classList.contains('hidden')||INFOV!=='parent')return;const a=$('#ptTn'),b=$('#ptWeek');if(a)a.innerHTML=HQ_PT.tonightHtml('hq');if(b)b.innerHTML=HQ_PT.weekHtml('hq')}
if(window.HQ_PT)HQ_PT.init({title:'Storm HQ',theme:'storm',he:'he',teks:window.HQ_TEKS,lessons:LESSONS,pre:window.HQ_PREREQ,missions:M,banks:window.HQ_BANKS,passages:window.HQ_PASSAGES,
  qitems:window.HQ_QITEMS||[],gen:GEN,guides:window.HQ_GUIDES||{},breaks:window.HQ_BREAKS||[],tasks:window.HQ_TASKS||[],words:window.HQ_ASSESS_WORDS||{},subs:PTSUB,
  wallet:()=>HQ.wallet(),state:()=>HQ.wallet().pt,saveState:pt=>{const w=HQ.wallet();w.pt=pt;HQ.saveWallet(w)},saveNow:w=>HQ.saveWallet(w),
  can:(k,ref)=>!!window.HQ_CLASS&&HQ_CLASS.can(k,ref),canAssign:()=>window.HQ_CLASS?'':'School tools did not load, so nothing can be assigned here.',
  assign:async(list,focus,wk)=>{const ids={};list.forEach(x=>{const a=HQ_CLASS.assign({k:x.k,ref:x.ref,due:x.due,note:'From the week plan',by:'hq'});if(a)ids[x.id]={asg:a.id}});
    const w=HQ.wallet();if(w.school&&Array.isArray(focus)){w.school.focus={wk,ids:focus.slice(0,3),at:Date.now()};HQ.saveWallet(w)}
    const n=Object.keys(ids).length;return{ok:n>0,ids,msg:n?`Saved ${n} to his To do.${n<list.length?' '+(list.length-n)+' could not be added here.':''}`:''}},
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
  if(on('mission')&&R&&R.m)return R.m.shelf?'lib':R.m.sub;if(on('signal'))return'read';if(on('lesson')&&LZ&&LZ.sub)return LZ.sub;if(on('wing')&&curWing)return curWing;if(on('lab'))return'lab';return'hq'}
if(window.HQ_TIME)HQ_TIME.init({sub:timeSub});
if(SIGRUN)SIGRUN.init({root:$('#signalBody'),wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),mission:'rSignal',
  earn:(n,t,src,note)=>HQ.earn(n,t,src,note),pop:(n,t,x)=>HQ.pop(n,t,x),tally:(t,n,c)=>HQ.tally(t,n,c,true),speak:x=>speak(x),stop:()=>stopSpeak(),
  coins:()=>HQ.coins(),showCoins:n=>{const e=$('#coinTxt');if(e)e.textContent=fmt(n)},
  calm:()=>!!(window.HQ_PREFS&&HQ_PREFS.calm&&HQ_PREFS.calm()),onScreen:()=>{if($('#signal').classList.contains('hidden'))show('signal');sigTop();window.scrollTo(0,0)},
  onClear:res=>{const w=HQ.wallet(),r=w.missions.rSignal||{plays:0,clears:0,best:0,lost:0,lastClear:''};r.plays++;r.clears++;r.best=Math.max(r.best||0,res.stars);r.lastClear=today();w.missions.rSignal=r;HQ.saveWallet(w);
    if(window.HQ_CLASS)return HQ_CLASS.onMission('rSignal',{right:res.right,wrong:res.wrong,cleared:true,stars:res.stars,quit:false,pct:null,hp:0})||'';return''}});
const start=(location.hash||'').slice(1);
if(INFO.includes(start))showInfo(start);else if(SUB[start]){goHome();openWing(start)}else if(start==='signal'&&SIGRUN){goHome();openSignal()}else goHome();
window.addEventListener('hashchange',()=>{const h=(location.hash||'').slice(1);if(INFO.includes(h))showInfo(h);else if(SUB[h])openWing(h);else if(h==='signal'&&SIGRUN)openSignal();else if(!h)goHome()});
window.__hq={openSignal,sigCard,wingVideos,genAgain,level,genExample,asSrc,mission:id=>BY[id],onBreak,monthsUntil,PIN,lockedSkills,needLesson,openLesson,lessonRec,LESSONS,GEN,build,txMap,speak,verbRound,isFocus,startMission,shelfOpen,locked,launch,openWing,answer:i=>answer(i),proof:(s)=>{const b=$(`#passage [data-s="${s}"]`);proof(s,b)},get R(){return R},planIds,clearedToday,finish:(c)=>finish(c)};
}
