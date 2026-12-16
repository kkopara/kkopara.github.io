(function(){
'use strict';
const CAP=300;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function key(q){let h=2166136261;const s=String(q||'');for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
function tidy(w){if(!w.qmiss||typeof w.qmiss!=='object'||Array.isArray(w.qmiss))w.qmiss={};return w.qmiss}
function note(w,o){if(!w||!o||!o.q)return w;const Q=tidy(w),k=key(o.q),now=Date.now();
  const r=Q[k]||(Q[k]={q:String(o.q).slice(0,300),a:'',m:'',n:0,x:0,p:'',d:0,dx:0});
  r.a=String(o.right||'').slice(0,200);r.m=String(o.mname||'').slice(0,80);r.n=(+r.n||0)+1;r.d=now;r.l=o.ok?1:0;
  if(!o.ok){r.x=(+r.x||0)+1;r.p=String(o.pick||'').slice(0,200);r.dx=now}
  const ks=Object.keys(Q);if(ks.length>CAP)ks.sort((a,b)=>(Q[a].d||0)-(Q[b].d||0)).slice(0,ks.length-CAP).forEach(x=>delete Q[x]);
  return w}
function list(w){const Q=(w&&w.qmiss&&typeof w.qmiss==='object')?w.qmiss:{};return Object.keys(Q).map(k=>Object.assign({k},Q[k])).filter(r=>r&&r.q&&+r.n>0)}
function when(ms){if(!ms)return'';try{return new Date(ms).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return''}}
function html(w,opts){opts=opts||{};const L=list(w);
  if(!L.length)return`<p class="dim" style="margin:4px 0">No tracked questions yet. Each Final Review question she answers from now on shows up here.</p>`;
  const miss=L.filter(r=>+r.x>0).sort((a,b)=>(b.x/b.n)-(a.x/a.n)||b.x-a.x||(b.dx||0)-(a.dx||0)),clean=L.length-miss.length;
  const seen=L.reduce((s,r)=>s+(+r.n||0),0),wrong=L.reduce((s,r)=>s+(+r.x||0),0);
  const top=`<p style="margin:4px 0"><b>${L.length}</b> different questions answered ${seen} times · <b>${miss.length}</b> missed at least once · <b>${clean}</b> right every time · ${seen?Math.round(100*(seen-wrong)/seen):0}% right overall</p>`;
  if(!miss.length)return top+`<p class="dim" style="margin:4px 0">She has not missed a tracked question yet.</p>`;
  const rows=miss.slice(0,opts.max||40).map(r=>`<tr><td>${esc(r.q)}<br><span class="dim">${esc(r.m)}</span></td><td class="n">${r.x} of ${r.n}${r.l===1?' <span class="dim">(right the last time)</span>':''}</td><td>${esc(r.p)}</td><td><b>${esc(r.a)}</b></td><td class="dim">${esc(when(r.dx))}</td></tr>`).join('');
  return top+`<div class="scroll"><table class="stack qmiss"><thead><tr><th>Question</th><th>Missed</th><th>Her last wrong pick</th><th>Right answer</th><th>Last missed</th></tr></thead><tbody>${rows}</tbody></table></div>`+
    (miss.length>(opts.max||40)?`<p class="dim">Showing the ${opts.max||40} she misses most.</p>`:'')}
window.HQ_QMISS={note,list,html,key};
})();
