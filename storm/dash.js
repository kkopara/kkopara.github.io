(function(){
'use strict';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5;
function key(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function back(n){const d=new Date();d.setHours(12,0,0,0);d.setTime(d.getTime()-n*DAY);return d}
const pct=(c,n)=>n?Math.round(100*c/n):null;
function answers(w,from,to,filter){let n=0,c=0;for(let i=from;i<to;i++){const day=w.days[key(back(i))];if(!day)continue;
  for(const id in day){if(filter&&!filter(id))continue;n+=day[id][0]+(+day[id][2]||0);c+=day[id][1]+(+day[id][3]||0)}}return{n,c}}
function coinsIn(w,from,to){const lo=back(to-1);lo.setHours(0,0,0,0);const hi=back(from);hi.setHours(23,59,59,999);
  return w.log.filter(e=>e.d>=lo.getTime()&&e.d<=hi.getTime()).reduce((a,e)=>a+(+e.got||0),0)}
function clearsIn(w,from,to){const lo=back(to-1);lo.setHours(0,0,0,0);const hi=back(from);hi.setHours(23,59,59,999);
  return w.log.filter(e=>e.d>=lo.getTime()&&e.d<=hi.getTime()&&(e.note==='clear'||e.note==='finished')).length}
function daysPlayed(w,from,to){let k=0;for(let i=from;i<to;i++){const s=key(back(i));if(w.days[s]||w.log.some(e=>key(new Date(e.d))===s))k++}return k}
function delta(now,before,unit){
  if(now==null||before==null)return'<span class="dl">no data last week yet</span>';
  const d=now-before;if(d===0)return'<span class="dl">same as last week</span>';
  return`<span class="dl ${d>0?'up':'down'}">${d>0?'▲':'▼'} ${Math.abs(d)}${unit||''} vs last week</span>`}
function status(p,n){
  if(!n)return{k:'none',ic:'○',t:'Not practiced yet'};
  if(n<4)return{k:'none',ic:'…',t:'Just started'};
  if(p<70)return{k:'bad',ic:'▼',t:'Needs work'};
  if(p<85)return{k:'mid',ic:'●',t:'Getting there'};
  return{k:'good',ic:'▲',t:'Strong'}}
function leanLine(){try{if(!window.HQ_REPORT||!window.__hqReportCtx)return'';const L=HQ_REPORT.pure.mastery(window.__hqReportCtx()).filter(x=>x.e.lean);if(!L.length)return'';
  return`<p id="dashLean" data-n="${L.length}" style="margin:10px 0 0"><b>Leans on help:</b> ${L.slice(0,3).map(x=>esc(x.t.name)+' <span class="dim">('+esc(HQ_REPORT.pure.leanTxt(x.e).replace(/^leans on help: /,''))+')</span>').join('; ')}${L.length>3?' and '+(L.length-3)+' more':''}. Right answers there mostly came with hints, so ${L.length>1?'they stop':'it stops'} at Got it until some are done alone.</p>`}catch(e){return''}}
function html(ctx){
  const w=ctx.wallet,SUB=ctx.SUB,M=ctx.M,isFocus=ctx.isFocus,TEKS=HQ.TEKS;
  const subOf=id=>(TEKS[id]||{}).sub;
  const a7=answers(w,0,7),a14=answers(w,7,14);
  // answer history starts Dec 3, 2026: only compare answers when there is a week before this one
  const prior=Object.keys(w.days).some(k=>k<key(back(6)));
  const p7=pct(a7.c,a7.n),p14=prior?pct(a14.c,a14.n):null;
  const c7=coinsIn(w,0,7),c14=coinsIn(w,7,14),m7=clearsIn(w,0,7),m14=clearsIn(w,7,14),d7=daysPlayed(w,0,7),d14=daysPlayed(w,7,14);
  const tiles=`<div class="dtiles">
   <div class="dtile"><span class="lab">Questions answered</span><b>${a7.n}</b>${delta(a7.n,prior?a14.n:null)}</div>
   <div class="dtile"><span class="lab">Right answers</span><b>${p7==null?'—':p7+'%'}</b>${p7==null?'<span class="dl">no answers this week</span>':delta(p7,p14,' pts')}</div>
   <div class="dtile"><span class="lab">Missions finished</span><b>${m7}</b>${delta(m7,m14)}</div>
   <div class="dtile"><span class="lab">Days played</span><b>${d7} <small>of 7</small></b>${delta(d7,d14)}</div>
   <div class="dtile"><span class="lab">Coins earned</span><b>${c7.toLocaleString('en-US')}</b>${delta(c7,c14)}</div></div>`;
  const focusTeks=new Set(M.filter(isFocus).map(m=>m.teks));
  const ids=Object.keys(TEKS).filter(id=>(w.teks[id]&&w.teks[id].n)||focusTeks.has(id));
  const rows=ids.map(id=>{const s=w.teks[id]||{n:0,c:0},p=pct(s.c,s.n),st=status(p,s.n);
    const r7=answers(w,0,7,x=>x===id),rb=answers(w,7,60,x=>x===id),q7=pct(r7.c,r7.n),qb=pct(rb.c,rb.n);
    const tr=r7.n>=3&&rb.n>=3?(q7-qb>=5?'<span class="dl up">▲ growing</span>':qb-q7>=5?'<span class="dl down">▼ slipping</span>':'<span class="dl">steady</span>'):'';
    const ms=M.filter(m=>m.teks===id&&m.kind!=='soon'&&!(ctx.locked&&ctx.locked(m)));const go=ms.find(isFocus)||ms[0];
    // rank: needs work first, then focus skills not practiced, then getting there, then strong
    const rank=(st.k==='bad'?0:st.k==='none'?(focusTeks.has(id)?1:3):st.k==='mid'?2:4)*1000+(p==null?50:p);
    return{id,s,p,st,tr,go,rank,focus:focusTeks.has(id)}}).sort((a,b)=>a.rank-b.rank);
  const top=rows.slice(0,6);
  const focusList=top.length?`<ul class="dfocus">${top.map(r=>`<li class="${r.st.k}">
    <span class="dst ${r.st.k}"><i aria-hidden="true">${r.st.ic}</i> ${r.st.t}</span>
    <span class="dsk"><b>${esc(TEKS[r.id].name)}</b><small>${esc(SUB[subOf(r.id)]?SUB[subOf(r.id)].name:'')} · ${esc(TEKS[r.id].code)}${r.focus?' · 🎯 from his grades':''}</small>${window.HQ_PT&&window.HQ_GUIDES&&HQ_GUIDES[r.id]?`<button class="btn pt-mini" data-pt="guide" data-ptk="hq" data-id="${esc(r.id)}" style="margin-top:4px">📖 How to teach this</button>`:''}</span>
    <span class="dbar" title="${r.p==null?'No answers yet':r.p+'% right of '+r.s.n}"><i style="width:${r.p||0}%"></i><em>${r.p==null?'—':r.p+'%'}</em></span>
    <span class="dtr">${r.tr||(r.s.n?`<span class="dl">${r.s.n} answers</span>`:'')}</span>
    ${r.go?`<button class="btn" data-start="${esc(r.go.id)}">Practice</button>`:'<span></span>'}</li>`).join('')}</ul>`:'<p class="dim">Play a few missions and this fills in.</p>';
  const S=window.HQ_SCHOOL||{points:[],goals:{},pass:70};const last=S.points[S.points.length-1]||{},first=S.points[0]||{};
  const subs=['math','read','sci','ss'];
  const cmp=subs.map(sub=>{const all=Object.keys(w.teks).filter(id=>subOf(id)===sub).reduce((a,id)=>({n:a.n+w.teks[id].n,c:a.c+w.teks[id].c}),{n:0,c:0});
    const g=pct(all.c,all.n),r7=answers(w,0,7,id=>subOf(id)===sub),g7=pct(r7.c,r7.n);
    const sc=last[sub],goal=S.goals[sub],trend=S.points.map(p=>p[sub]).filter(v=>v!=null);
    const sd=trend.length>1?trend[trend.length-1]-trend[0]:0;
    return`<div class="dcmp"><div class="dcl"><b style="color:${SUB[sub].col}">${SUB[sub].name}</b>
       <small>School: ${trend.join(' → ')}${sd?` <span class="dl ${sd>0?'up':'down'}">${sd>0?'▲':'▼'} ${Math.abs(sd)}</span>`:''}</small>
       <small>Storm HQ: ${g==null?'no answers yet':g+'% right'}${g7!=null?` · this week ${g7}%`:''}</small></div>
      <div class="dscale" role="img" aria-label="${SUB[sub].name}: school grade ${sc}, goal ${goal}, Storm HQ ${g==null?'no data':g+' percent right'}">
       <i class="gbar" style="width:${g||0}%" title="Storm HQ: ${g==null?'no answers yet':g+'% right of '+all.n}"></i>
       <i class="pass" style="left:${S.pass}%" title="Passing: ${S.pass}"></i>
       ${goal?`<i class="goal" style="left:${goal}%" title="Goal: ${goal}"></i>`:''}
       ${sc!=null?`<i class="school" style="left:${sc}%" title="School grade: ${sc} (${esc(last.label||'')})"><em>${sc}</em></i>`:''}</div></div>`}).join('');
  const legend=`<div class="dleg"><span><i class="k gbar"></i>Storm HQ right answers</span><span><i class="k school"></i>School grade (${esc(last.label||'')})</span><span><i class="k goal"></i>Goal</span><span><i class="k pass"></i>Passing (70)</span></div>`;
  const days=[];for(let i=13;i>=0;i--){const d=back(i),k=key(d);const lo=new Date(d);lo.setHours(0,0,0,0);const hi=new Date(d);hi.setHours(23,59,59,999);
    const coins=w.log.filter(e=>e.d>=lo.getTime()&&e.d<=hi.getTime()).reduce((a,e)=>a+(+e.got||0),0),an=w.days[k]?Object.values(w.days[k]).reduce((a,x)=>a+x[0]+(+x[2]||0),0):0;
    days.push({d,coins,an})}
  const mx=Math.max(1,...days.map(x=>x.coins));
  const cols=`<div class="dcols" role="img" aria-label="Coins earned each day for the last 14 days">${days.map((x,i)=>`<div class="dcol" title="${x.d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}: ${x.coins} coins${x.an?', '+x.an+' answers':''}">
     <i style="height:${Math.round(100*x.coins/mx)}%"></i><small>${i%2===1||i===13?x.d.toLocaleDateString('en-US',{month:'numeric',day:'numeric'}):''}</small></div>`).join('')}</div>`;
  const T=(w.tests||[]).slice(-10);
  const tests=T.length?(()=>{const W=300,H=120,x=i=>T.length>1?20+i*(W-40)/(T.length-1):W/2,y=v=>H-14-(v/100)*(H-28);
    return`<svg class="dline" viewBox="0 0 ${W} ${H}" role="img" aria-label="Test Day scores: ${T.map(t=>t.pct+'%').join(', ')}">
     <line x1="10" x2="${W-10}" y1="${y(70)}" y2="${y(70)}" class="pass"/><text x="${W-12}" y="${y(70)-4}" text-anchor="end" class="ax">70 passing</text>
     ${T.length>1?`<polyline points="${T.map((t,i)=>x(i)+','+y(t.pct)).join(' ')}" class="ln"/>`:''}
     ${T.map((t,i)=>`<g><title>${new Date(t.d).toLocaleDateString('en-US',{month:'short',day:'numeric'})}: ${t.pct}% (${t.right} of ${t.n})</title><circle cx="${x(i)}" cy="${y(t.pct)}" r="6" class="pt"/>${i===T.length-1||i===0?`<text x="${x(i)}" y="${y(t.pct)-10}" text-anchor="middle" class="vl">${t.pct}%</text>`:''}</g>`).join('')}</svg>`})():'<p class="dim">No practice tests yet. Test Day is in the Reading wing.</p>';
  return`<div class="panel dash"><h3>Quick look</h3>
   <p class="dim" style="margin-top:0">This week (last 7 days) compared with the week before. Right-answer history started Dec 3, 2026, so growth arrows fill in as he plays.</p>${tiles}</div>
   <div class="panel dash"><h3>Where to focus</h3><p class="dim" style="margin-top:0">Weakest skills first. 🎯 marks the ones his school grades point to. Practice opens the best mission for it.</p>${focusList}${leanLine()}</div>
   <div class="panel dash"><h3>Storm HQ vs school</h3><p class="dim" style="margin-top:0">Is game practice showing up in his grades? Hover or tap a mark for the number.</p>${legend}${cmp}</div>
   <div class="dgrid"><div class="panel dash"><h3>Coins each day</h3><p class="dim" style="margin-top:0">Last 14 days. Hover a bar for answers that day.</p>${cols}</div>
   <div class="panel dash"><h3>Test Day scores</h3>${tests}</div></div>
   <h2 style="margin-top:26px">Full data</h2>`}
window.HQ_DASH={html,answers,status};
})();
