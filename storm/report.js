(function(){
'use strict';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5;
const LV=[{k:'none',name:'Not started',ic:'○',say:'Nothing yet for this skill.'},
  {k:'prac',name:'Practicing',ic:'◐',say:'Some work so far: a lesson, some answers or a check. Keep going.'},
  {k:'got',name:'Got it',ic:'●',say:'70% or better on 5 or more answers (or on its benchmark questions), or the lesson is passed and a mission is cleared.'},
  {k:'mast',name:'Mastered',ic:'★',say:'Lesson passed, and 85% or better on 10 or more answers done mostly without help (or on 3 or more benchmark questions, which have no help).'}];
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const arr=x=>Array.isArray(x)?x:[];

function evidence(w,id,o){const t=obj(obj(w.teks)[id]),n=+t.n||0,c=+t.c||0,L=obj(obj(w.lessons)[id]),a=obj(w.assess);
  let bench=null;arr(a.bench).forEach(b=>{const p=obj(b.per)[id];if(p&&+p[1]>0&&(!bench||+b.d>=bench.d))bench={r:+p[0]||0,n:+p[1],d:+b.d||0}});
  let ready=null;arr(a.ready).forEach(r=>{if(r&&r.ref===id&&(!ready||+r.d>=ready.d))ready={ok:!!r.ok,r:+r.r||0,n:+r.n||0,d:+r.d||0}});
  const mids=(o.missions||[]).filter(m=>m.teks===id).map(m=>m.id);
  const cleared=mids.some(m=>{const r=obj(obj(w.missions)[m]);return(+r.clears||0)-(+r.hc||0)>0})||arr(obj(w.school).res).some(r=>r&&r.cl&&!r.hp&&(r.teks===id||(r.k==='m'&&mids.includes(r.ref))||(r.k==='l'&&r.ref===id)));
  let help=false,lastRate=null;arr(a.rate).forEach(r=>{if(r&&r.teks===id&&(!lastRate||+r.d>=+lastRate.d))lastRate=r});if(lastRate&&lastRate.v==='help'&&!lastRate.seen)help=true;
  const h=obj(obj(a.help)[id]),hq=+h.q||0,own=+h.own||0,ownN=+h.ownN||0,helped=Math.min(hq,c),solo=Math.max(0,c-helped)+own;
  const lean=helped>=3&&helped*2>c&&(solo<3||(ownN>0&&own*2<ownN))&&!(bench&&bench.n>=3&&bench.r/bench.n>=0.85);
  return{lean,hq,own,ownN,solo,noOwn:hq>0&&(+h.nf||0)>=hq,n,c,pct:n?Math.round(100*c/n):null,passed:!!L.passed,hasLesson:!!(o.lessons&&o.lessons[id]),seen:(+L.seen||0)>0||(+L.taught||0)>0,locked:!!L.locked,bench,ready,cleared,help}}
function level(e){
  const acc=e.n?e.c/e.n:0,bp=e.bench?e.bench.r/e.bench.n:0;
  const any=e.n>0||e.passed||e.seen||e.bench||e.ready||e.cleared||e.help||e.locked;
  if(!any)return 0;
  if(e.help||e.locked)return 1;
  const lessonOk=e.passed||!e.hasLesson;
  if(lessonOk&&((e.n>=10&&acc>=0.85&&!e.lean)||(e.bench&&e.bench.n>=3&&bp>=0.85)))return 3;
  if((e.n>=5&&acc>=0.7)||(e.bench&&e.bench.n>=2&&bp>=0.7)||(e.passed&&e.cleared))return 2;
  return 1}
function mastery(o){const w=obj(o.wallet);return(o.teks||[]).map(t=>{const e=evidence(w,t.id,o);return{t,e,lv:level(e)}})}
function leanTxt(e){return'leans on help: '+e.hq+' answered with help, '+(e.ownN?e.own+' of '+e.ownN+' right on their own after':e.noOwn?'and this kind of question has no try on their own':'no try on their own yet')}
function why(e){const p=[];
  if(e.hasLesson)p.push(e.passed?'lesson passed':e.locked?'lesson locked for a parent':e.seen?'lesson opened':'lesson not opened');
  if(e.n)p.push(e.pct+'% of '+e.n+' answer'+(e.n===1?'':'s'));
  if(e.bench)p.push('benchmark '+e.bench.r+' of '+e.bench.n);
  if(e.ready)p.push('readiness '+e.ready.r+' of '+e.ready.n+(e.ready.ok?'':' (warm-up suggested)'));
  if(e.cleared)p.push('mission cleared');
  if(e.help)p.push('asked for help');
  if(e.lean)p.push(leanTxt(e));
  return p.join(' · ')}

function weeks(w,now,n){const out=[];const end=new Date(now);end.setHours(12,0,0,0);
  for(let i=n-1;i>=0;i--){let a=0,c=0,coins=0;const hi=end.getTime()-i*7*DAY,lo=hi-6*DAY;
    for(let d=0;d<7;d++){const day=obj(obj(w.days)[dayKey(lo+d*DAY)]);for(const id in day){const x=arr(day[id]);a+=(+x[0]||0)+(+x[2]||0);c+=(+x[1]||0)+(+x[3]||0)}}
    const k0=dayKey(lo),k1=dayKey(hi);arr(w.log).forEach(e=>{const k=dayKey(+e.d);if(k>=k0&&k<=k1&&+e.got>0)coins+=+e.got});
    out.push({from:lo,to:hi,n:a,c,pct:a?Math.round(100*c/a):null,coins,label:new Date(lo).toLocaleDateString('en-US',{month:'short',day:'numeric'})})}
  return out}
function mins(s){s=Math.round(+s||0);if(s<=0)return'0 min';if(s<60)return'under 1 min';const m=Math.round(s/60);return m<60?m+' min':Math.floor(m/60)+' h '+(m%60?m%60+' min':'')}

function lineChart(W){const X=44,Yt=14,H=150,Wd=420,ph=H-Yt-28,pw=Wd-X-16,n=W.length;
  const x=i=>X+(n>1?i*pw/(n-1):pw/2),y=p=>Yt+ph*(1-p/100);
  const pts=W.map((k,i)=>k.pct==null?null:[x(i),y(k.pct),k]).filter(Boolean);
  const grid=[0,50,100].map(v=>`<line x1="${X}" x2="${Wd-16}" y1="${y(v)}" y2="${y(v)}" class="rp-grid"/><text x="${X-6}" y="${y(v)+4}" text-anchor="end" class="rp-ax">${v}%</text>`).join('');
  const goal=`<line x1="${X}" x2="${Wd-16}" y1="${y(70)}" y2="${y(70)}" class="rp-goal"/><text x="${Wd-18}" y="${y(70)-4}" text-anchor="end" class="rp-ax">70% goal</text>`;
  const path=pts.length>1?`<path d="${pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')}" class="rp-line"/>`:'';
  const dots=pts.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" class="rp-dot"><title>Week of ${esc(p[2].label)}: ${p[2].pct}% right (${p[2].c} of ${p[2].n})</title></circle>`).join('');
  const last=pts[pts.length-1],lab=last?`<text x="${Math.min(Wd-20,last[0]).toFixed(1)}" y="${Math.max(12,last[1]-10).toFixed(1)}" text-anchor="end" class="rp-val">${last[2].pct}%</text>`:'';
  const xl=W.map((k,i)=>i%2===(n-1)%2?`<text x="${x(i).toFixed(1)}" y="${H-8}" text-anchor="middle" class="rp-ax">${esc(k.label)}</text>`:'').join('');
  return`<svg class="rp-svg" viewBox="0 0 ${Wd} ${H}" role="img" aria-label="Right answers each week, last ${n} weeks">${grid}${goal}${path}${dots}${lab}${xl}</svg>`}
function barChart(vals,labels,titles,alt,unit){const X=44,Yt=14,H=150,Wd=420,ph=H-Yt-28,pw=Wd-X-16,n=vals.length,mx=Math.max(1,...vals);
  const top=nice(mx),bw=Math.min(34,pw/n-4),y=v=>Yt+ph*(1-v/top);
  const grid=[0,top/2,top].map(v=>`<line x1="${X}" x2="${Wd-16}" y1="${y(v)}" y2="${y(v)}" class="rp-grid"/><text x="${X-6}" y="${y(v)+4}" text-anchor="end" class="rp-ax">${Math.round(v)}</text>`).join('');
  const bars=vals.map((v,i)=>{const cx=X+(i+.5)*pw/n,h=Math.max(v>0?2:0,ph*v/top);
    return`<rect x="${(cx-bw/2).toFixed(1)}" y="${(Yt+ph-h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" class="rp-bar"><title>${esc(titles[i])}</title></rect>`+
      (labels[i]?`<text x="${cx.toFixed(1)}" y="${H-8}" text-anchor="middle" class="rp-ax">${esc(labels[i])}</text>`:'')}).join('');
  const li=vals.length-1,lv=vals[li],lab=lv>0?`<text x="${(X+(li+.5)*pw/n).toFixed(1)}" y="${(y(lv)-5).toFixed(1)}" text-anchor="middle" class="rp-val">${Math.round(lv)}${unit||''}</text>`:'';
  return`<svg class="rp-svg" viewBox="0 0 ${Wd} ${H}" role="img" aria-label="${esc(alt)}">${grid}${bars}${lab}</svg>`}
function nice(v){const p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;return(f<=1?1:f<=2?2:f<=5?5:10)*p}

const CSS=`<style>
.rp{--rp-soft:var(--panel2,var(--soft,#eee));--rp-line:var(--line,#ccc);--rp-dim:var(--dim,#667);--rp-ink:var(--ink,#111);--rp-acc:var(--accent,var(--yel,#f2791c))}
.rp h4{font-size:17px;margin:16px 0 6px}
.rp-leg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:8px;margin:8px 0}
.rp-leg div{background:var(--rp-soft);border-radius:10px;padding:8px 10px;font-size:13.5px;line-height:1.35;color:var(--rp-dim)}
.rp-leg b{display:block;color:var(--rp-ink);font-size:15px}
.rp-chip{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:2px 10px;font-size:13px;font-weight:800;white-space:nowrap;border:2px solid}
.rp-none{color:var(--rp-dim);border-color:var(--rp-line)}.rp-prac{color:light-dark(#7a5600,#f3c04a);border-color:#d9a21b}.rp-got{color:light-dark(#1d5fae,#8fc4ff);border-color:#3d8fe6}.rp-mast{color:light-dark(#157a3a,#6fe096);border-color:#27b05a}
.rp-sum{display:flex;height:16px;border-radius:8px;overflow:hidden;gap:2px;margin:6px 0 4px;background:transparent}
.rp-sum i{display:block;min-width:3px}.rp-sum .rp-s0{background:var(--rp-line)}.rp-sum .rp-s1{background:#d9a21b}.rp-sum .rp-s2{background:#3d8fe6}.rp-sum .rp-s3{background:#27b05a}
.rp-counts{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px;color:var(--rp-dim)}
.rp-sec{margin-top:8px;border-top:1px solid var(--rp-line)}.rp-sec>summary{cursor:pointer;font-weight:800;font-size:16px;padding:10px 0;min-height:44px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;list-style:none}
.rp-sec>summary::-webkit-details-marker{display:none}.rp-sec>summary::before{content:'▸';color:var(--rp-dim)}.rp-sec[open]>summary::before{content:'▾'}.rp-sec>summary span{font-weight:600;font-size:13.5px;color:var(--rp-dim)}
.rp-q{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:0 0 8px}.rp-qt{border:1px solid var(--rp-line);border-radius:12px;padding:8px 10px}.rp-qt b{display:block;font-size:22px}.rp-qt span{font-size:14px;color:var(--rp-dim)}.rp-need{margin:6px 0 10px;padding-left:20px;font-size:15px}.rp-need li{margin:3px 0}
.rp-sub{margin-top:8px}.rp-sub summary{cursor:pointer;font-weight:800;font-size:16px;padding:8px 0;min-height:44px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.rp-sub summary{list-style:none}.rp-sub summary::-webkit-details-marker{display:none}.rp-sub summary::before{content:'▸';color:var(--rp-dim)}.rp-sub[open] summary::before{content:'▾'}
.rp-sub summary span{font-weight:600;font-size:13.5px;color:var(--rp-dim)}
.rp-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:8px 0;border-top:1px solid var(--rp-line);font-size:15px}
.rp-row small{display:block;color:var(--rp-dim);font-size:13px}
.rp-row small.rp-vid{color:var(--rp-ink,inherit);font-weight:600}
.rp-row .rp-pt{min-height:40px;padding:4px 12px;font-size:14px;margin-top:4px}
.rp-charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px}
.rp-fig{background:var(--rp-soft);border-radius:12px;padding:10px 12px;margin:0}
.rp-fig figcaption{font-size:14px;font-weight:700;margin-bottom:4px}.rp-fig p{margin:4px 0 0;font-size:13px;color:var(--rp-dim)}
.rp-svg{width:100%;height:auto;display:block}
.rp-grid{stroke:var(--rp-line);stroke-width:1}.rp-goal{stroke:var(--rp-dim);stroke-width:1;stroke-dasharray:4 4}
.rp-ax{fill:var(--rp-dim);font-size:11px;font-family:inherit}.rp-val{fill:var(--rp-ink);font-size:13px;font-weight:800;font-family:inherit}
.rp-line{fill:none;stroke:var(--rp-acc);stroke-width:2;stroke-linejoin:round}.rp-dot{fill:var(--rp-acc);stroke:var(--rp-soft);stroke-width:2}.rp-bar{fill:var(--rp-acc)}
.rp-time{display:grid;grid-template-columns:minmax(6em,auto) minmax(0,1fr) auto;gap:6px 10px;align-items:center;font-size:14px}
.rp-time .tr{height:12px;border-radius:6px;background:var(--rp-line);overflow:hidden}.rp-time .tr i{display:block;height:100%;background:var(--rp-acc);border-radius:6px}
.rp-time .m{font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap;text-align:right}
.rp table{border-collapse:collapse;width:100%;font-size:13px;margin-top:6px}.rp th,.rp td{padding:4px 8px;border-bottom:1px solid var(--rp-line);text-align:left}
.rp details.rp-tab summary{cursor:pointer;font-size:13px;color:var(--rp-dim);min-height:36px;display:flex;align-items:center}
</style>`;
const QK=[['multi','Pick all that apply (multi-select)'],['order','Put in order'],['match','Match pairs'],['sort','Sort into groups'],['spot','Tap the right spot'],['type','Type the answer']];
function qtRows(w){const q=obj(obj(w).qt),by=obj(q.by);return QK.map(([k,name])=>{const b=obj(by[k]);return{k,name,n:+b.n||0,r:+b.r||0,g:+b.g||0,o:+b.o||0,tn:+b.tn||0,tr:+b.tr||0}})}
function qtHtml(w){const rows=qtRows(w),any=rows.some(x=>x.n),sets=arr(obj(obj(w).qt).sets);
  if(!any)return`<p style="font-size:14px;color:var(--rp-dim);margin:0">No answers yet. Six new kinds of questions started on December 14, 2026: pick all that apply, put in order, match pairs, sort into groups, tap the right spot and type the answer. They show up in a bonus round after missions, in benchmarks and readiness checks, and in a "New question types" practice set in every wing.</p>`;
  const weak=rows.filter(x=>x.n>=3&&x.r/x.n<0.6).sort((a,b)=>a.r/a.n-b.r/b.n);
  return`<p style="font-size:14px;margin:0 0 6px">${weak.length?`<b>Hardest kind so far:</b> ${esc(weak[0].name)} (${weak[0].r} of ${weak[0].n}). Partial credit shows whether the idea is there and only one part slipped.`:'Right means every part right; partial credit counts the parts (picks, places, pairs or cards) that were right.'}</p>
   <table data-rp-qt="1"><thead><tr><th>Kind</th><th>Right</th><th>Partial credit</th><th>In checks and benchmarks</th></tr></thead><tbody>${rows.map(x=>`<tr data-qt="${x.k}"><td>${esc(x.name)}</td><td>${x.n?x.r+' of '+x.n:'—'}</td><td>${x.o?x.g+' of '+x.o+' parts ('+Math.round(100*x.g/x.o)+'%)':'—'}</td><td>${x.tn?x.tr+' of '+x.tn:'—'}</td></tr>`).join('')}</tbody></table>
   ${sets.length?`<p style="font-size:13px;color:var(--rp-dim);margin:6px 0 0">Practice sets done: ${sets.length} · last one ${+sets[sets.length-1].r||0} of ${+sets[sets.length-1].n||0}.</p>`:''}`}
const EXTRA={hq:'Home, To do and other pages',lab:'Science Lab',lib:'Library',play:'Games'};
function ptBtn(o,id){if(!o.ptk||!((o.guides&&o.guides[id])||(o.lessons&&o.lessons[id])))return'';return`<button class="btn rp-pt" data-pt="guide" data-ptk="${esc(o.ptk)}" data-id="${esc(id)}">📖 How to teach this</button>`}
function vidLine(o,w,id){const L=arr(o.videos).filter(v=>v&&v.teks===id);if(!L.length)return'';const V=obj(w.video),seen=L.filter(v=>(+obj(V[v.id]).w||0)>0),times=seen.reduce((a,v)=>a+(+obj(V[v.id]).w||0),0);
  return`<small class="rp-vid" data-rpvid="${esc(id)}" data-n="${seen.length}">▶ Videos watched: ${seen.length} of ${L.length}${times>seen.length?' ('+times+' times in all)':''}${seen.some(v=>obj(V[v.id]).done)?' · caught both check questions':''}</small>`}
function videoCount(w,videos){const V=obj(obj(w).video);return arr(videos).filter(v=>v&&(+obj(V[v.id]).w||0)>0).length}
function html(o){o=o||{};const w=obj(o.wallet),now=o.now||Date.now(),subs=o.subs||{},coin=o.coin||'coins';
  const M=mastery(o),cnt=[0,0,0,0];M.forEach(x=>cnt[x.lv]++);const tot=M.length||1;
  const chip=l=>`<span class="rp-chip rp-${LV[l].k}"><span aria-hidden="true">${LV[l].ic}</span>${LV[l].name}</span>`;
  const legend=`<div class="rp-leg" aria-label="What the levels mean">${LV.map((l,i)=>`<div>${chip(i)}<b></b>${esc(l.say)}</div>`).join('')}</div>`;
  const sum=`<div class="rp-sum" role="img" aria-label="${LV.map((l,i)=>cnt[i]+' '+l.name).join(', ')}">${cnt.map((c,i)=>c?`<i class="rp-s${i}" style="flex:${c}" title="${c} ${LV[i].name}"></i>`:'').reverse().join('')}</div>
    <div class="rp-counts">${[3,2,1,0].map(i=>`<span>${chip(i)} ${cnt[i]} of ${tot}</span>`).join('')}</div>`;
  const bySub=Object.keys(subs).map(s=>{const rows=M.filter(x=>x.t.sub===s);if(!rows.length)return'';const c=[0,0,0,0];rows.forEach(x=>c[x.lv]++);
    return`<details class="rp-sub"><summary>${esc(subs[s])} <span>${c[3]} mastered · ${c[2]} got it · ${c[1]} practicing · ${c[0]} not started</span></summary>
     ${rows.map(x=>`<div class="rp-row" data-teks="${esc(x.t.id)}" data-lv="${LV[x.lv].k}"${x.e.lean?' data-lean="1"':''}><div><b>${esc(x.t.code)}</b> ${esc(x.t.name)}<small>${esc(why(x.e)||'no work yet')}</small>${vidLine(o,w,x.t.id)}${ptBtn(o,x.t.id)}</div>${chip(x.lv)}</div>`).join('')}</details>`}).join('');
  const W=weeks(w,now,8),hasAcc=W.some(k=>k.n>0),hasCoins=W.some(k=>k.coins>0);
  const prog=`<div class="rp-charts"><figure class="rp-fig" data-rp-chart="acc"><figcaption>Right answers each week</figcaption>${hasAcc?lineChart(W):'<p>No answers in the last 8 weeks yet.</p>'}
     ${hasAcc?`<details class="rp-tab"><summary>Show the numbers</summary><table><thead><tr><th>Week of</th><th>Right</th><th>Answers</th></tr></thead><tbody>${W.map(k=>`<tr><td>${esc(k.label)}</td><td>${k.pct==null?'—':k.pct+'%'}</td><td>${k.n}</td></tr>`).join('')}</tbody></table></details>`:''}</figure>
    <figure class="rp-fig" data-rp-chart="coins"><figcaption>${esc(coin[0].toUpperCase()+coin.slice(1))} earned each week</figcaption>${hasCoins?barChart(W.map(k=>k.coins),W.map((k,i)=>i%2===(W.length-1)%2?k.label:''),W.map(k=>`Week of ${k.label}: ${k.coins} ${coin}`),`${coin} earned each week, last 8 weeks`):`<p>No ${esc(coin)} earned in the last 8 weeks yet.</p>`}
     <p>Built from the latest 300 earnings in the save, so very old weeks can read low.</p></figure></div>`;
  const T=obj(w.time),s7=sumT(T,7,now),s30=sumT(T,30,now),keys=Object.keys(s30).sort((a,b)=>s30[b]-s30[a]),mx=Math.max(1,...keys.map(k=>s30[k]));
  const t7=Object.values(s7).reduce((a,b)=>a+b,0),t30=Object.values(s30).reduce((a,b)=>a+b,0);
  const days=[];for(let i=13;i>=0;i--){const t=now-i*DAY,d=obj(T[dayKey(t)]);let n=0;for(const s in d)n+=+d[s]||0;days.push({t,n,label:new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'})})}
  const time=keys.length?`<p style="margin:0 0 8px;font-size:14px"><b>${mins(t7)}</b> in the last 7 days · <b>${mins(t30)}</b> in the last 30 days · <b>${mins(days[13].n)}</b> today</p>
    <div class="rp-charts"><figure class="rp-fig" data-rp-chart="tsub"><figcaption>By subject, last 30 days <span style="font-weight:400">(last 7 days in brackets)</span></figcaption>
     <div class="rp-time">${keys.map(k=>`<span>${esc(subs[k]||EXTRA[k]||k)}</span><span class="tr" title="${esc(mins(s30[k]))}"><i style="width:${Math.max(2,Math.round(100*s30[k]/mx))}%"></i></span><span class="m">${esc(mins(s30[k]))} <span style="font-weight:400">(${esc(mins(s7[k]||0))})</span></span>`).join('')}</div></figure>
    <figure class="rp-fig" data-rp-chart="tday"><figcaption>Minutes each day, last 14 days</figcaption>${barChart(days.map(d=>Math.round(d.n/60)),days.map((d,i)=>i%3===1?d.label:''),days.map(d=>`${d.label}: ${mins(d.n)}`),'Minutes on task each day, last 14 days',' min')}</figure></div>
    <p style="font-size:13px;color:var(--rp-dim);margin:6px 0 0">Times are approximate. The clock only runs while the game is on screen and being used; it stops 2 minutes after the last touch (so a short think counts, and a long read with no touch is missed unless the voice is reading).</p>`
    :`<p style="font-size:14px;color:var(--rp-dim);margin:0">No time recorded yet. Time on task started counting on December 14, 2026; it shows up after the next play session.</p>`;
  const sec=(id,title,body,open)=>`<details class="rp-sec" data-rp-sec="${id}"${open?' open':''}><summary>${title}</summary>${body}</details>`;
  return`${CSS}<div class="rp" data-rpt="1"><h4>Mastery by TEKS</h4>${sum}
    ${window.HQ_FLAG&&window.HQ_ASK&&HQ_ASK.hasWallet()?sec('flags','🚩 Flagged questions <span>'+(()=>{const L=HQ_FLAG.list(w),n=L.filter(x=>!x.seen).length;return L.length?n+' new, '+L.length+' in all':'none yet'})()+'</span>',HQ_FLAG.parentHtml(w),!!o.open||HQ_FLAG.list(w).some(x=>!x.seen)):''}
    ${sec('levels','What the levels mean',legend)}${sec('skills','Every skill, by subject <span>'+M.length+' skills</span>',bySub,!!o.open)}
    ${sec('qtypes','By kind of question <span>'+(()=>{const r=qtRows(w).filter(x=>x.n);return r.length?r.map(x=>esc(x.name.replace(/ \(.*\)$/,''))+': '+x.r+' of '+x.n).join(' · '):'none yet'})()+'</span>',qtHtml(w),!!o.open)}
    ${window.HQ_ASK?sec('qask','Question check <span>'+(()=>{const q=obj(obj(w).qask);return +q.n?(+q.n)+' questions explained':'none yet'})()+'</span>',HQ_ASK.parentHtml(w),!!o.open):''}
    ${sec('progress','Progress over time <span>last 8 weeks</span>',prog,!!o.open)}${sec('time','Time on task <span>'+(keys.length?esc(mins(t7))+' in the last 7 days':'nothing recorded yet')+'</span>',time,!!o.open)}</div>`}
function quick(o){o=o||{};const w=obj(o.wallet),now=o.now||Date.now(),coin=o.coin||'coins',D=obj(w.days);let n7=0,c7=0,d7=0,n0=0,c0=0;
  for(let i=0;i<14;i++){const d=obj(D[dayKey(now-i*DAY)]);let n=0,c=0;for(const k in d){const p=arr(d[k]);n+=(+p[0]||0)+(+p[2]||0);c+=(+p[1]||0)+(+p[3]||0)}if(i<7){n7+=n;c7+=c;if(n)d7++}else{n0+=n;c0+=c}}
  const p7=n7?Math.round(100*c7/n7):null,p0=n0?Math.round(100*c0/n0):null,t7=Object.values(sumT(obj(w.time),7,now)).reduce((a,b)=>a+b,0);
  const MM=mastery(o),leans=MM.filter(x=>x.e.lean);
  const weak=MM.filter(x=>(x.lv===1&&(x.e.n>=3||x.e.help||x.e.locked||(x.e.bench&&x.e.bench.n>=2)))||(x.lv>=1&&x.e.lean)).sort((a,b)=>(b.e.locked-a.e.locked)||(b.e.help-a.e.help)||((a.lv>1)-(b.lv>1))||((a.e.pct==null?50:a.e.pct)-(b.e.pct==null?50:b.e.pct))).slice(0,4);
  const leanLine=leans.length?`<li data-rp-lean="${leans.length}"><b>Leans on help:</b> ${leans.slice(0,3).map(x=>esc(x.t.name)).join(', ')}${leans.length>3?' and '+(leans.length-3)+' more':''}. Right answers there mostly came with hints, so ${leans.length>1?'they stop':'it stops'} at Got it until some are done alone.</li>`:'';
  const need=arr(o.need).filter(Boolean).map(x=>`<li>${esc(String(x))}</li>`).join('')+leanLine;
  const tile=(v,l)=>`<div class="rp-qt"><b>${esc(String(v))}</b><span>${esc(l)}</span></div>`;
  return`${CSS}<div class="panel rp" id="rpQuick" data-rpq="1"><h3 style="margin-top:0">Quick look</h3><div class="rp-q">${tile(d7+' of 7','days played this week')}${tile(p7==null?'—':p7+'%','right this week'+(p0==null?'':' (last week '+p0+'%)'))}${tile(n7,'answers this week')}${tile(t7?mins(t7):'—','time this week')}${tile((+w.coins||0).toLocaleString('en-US'),coin+' now')}</div>
    ${need?`<ul class="rp-need">${need}</ul>`:''}
    <h3>Where to focus</h3>${weak.length?`<p style="margin:0 0 6px;font-size:14px;color:var(--rp-dim)">Weakest skills first. A short lesson together beats more questions alone.</p>${weak.map(x=>`<div class="rp-row" data-focus="${esc(x.t.id)}"${x.e.lean?' data-lean="1"':''}><div><b>${esc(x.t.name)}</b><small>${esc(why(x.e)||'')}</small>${ptBtn(o,x.t.id)}</div></div>`).join('')}`
      :`<p style="margin:0;font-size:14px;color:var(--rp-dim)">${n7?'Nothing stands out this week. Keep going.':'No answers in the last 7 days yet, so there is nothing to point at.'}</p>`}</div>`}
function sumT(time,days,end){const out={};for(let i=0;i<days;i++){const d=time[dayKey(end-i*DAY)];if(d&&typeof d==='object')for(const s in d)out[s]=(out[s]||0)+(+d[s]||0)}return out}
const api={html,quick,qt:qtHtml,LEVELS:LV,videoCount,pure:{evidence,level,mastery,weeks,mins,sumT,leanTxt,qtRows}};
if(typeof window!=='undefined')window.HQ_REPORT=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})();
