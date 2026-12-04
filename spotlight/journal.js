(function(){
'use strict';
const CC_DATA={
  gems:30,
  minLen:12, // characters, so "idk" doesn't count
  prompts:[
    {k:'learned',label:'One thing I learned today',hint:'Say it in your own words, like you were explaining it to Captain. Any class counts.',need:true},
    {k:'turned',label:'What I turned in today',hint:'Classwork, homework, a quiz… or "nothing was due".',need:true},
    {k:'owe',label:'What I still owe (missing, late or due soon)',hint:'Check Canvas or your grades page. Write "nothing" only if it really is nothing.',need:false},
    {k:'tomorrow',label:'My one thing for tomorrow',hint:'The single most important thing. Small and doable beats big and vague.',need:true}],
  moods:[
    {id:'great',ic:'✨',nm:'Bright'},
    {id:'calm',ic:'🌙',nm:'Calm'},
    {id:'meh',ic:'🖤',nm:'Meh'},
    {id:'wired',ic:'⚡',nm:'Wired'},
    {id:'rough',ic:'🌧️',nm:'Rough'}]
};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let O={wallet:()=>({}),save:()=>{},grant:()=>0,pop:()=>{}};
function key(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function W(){const w=O.wallet()||{};if(!w.journal||typeof w.journal!=='object'||Array.isArray(w.journal))w.journal={};return w}
function entry(k){return W().journal[k||key()]||null}
function complete(e){return!!e&&CC_DATA.prompts.every(p=>!p.need||String(e[p.k]||'').trim().length>=CC_DATA.minLen||(p.k==='turned'&&String(e[p.k]||'').trim().length>=4))&&!!e.mood}
function doneToday(){return complete(entry())}
function streak(now){const j=W().journal;let d=new Date(now||Date.now()),n=0;if(!complete(j[key(d)]))d.setDate(d.getDate()-1);
  while(complete(j[key(d)])){n++;d.setDate(d.getDate()-1)}return n}
function saveEntry(vals){const w=W(),k=key(),old=w.journal[k]||{};const e={...old};
  CC_DATA.prompts.forEach(p=>{e[p.k]=String(vals[p.k]||'').slice(0,1500)});e.mood=CC_DATA.moods.some(m=>m.id===vals.mood)?vals.mood:'';e.d=Date.now();
  w.journal[k]=e;const ks=Object.keys(w.journal).sort();if(ks.length>120)ks.slice(0,ks.length-120).forEach(z=>delete w.journal[z]);
  let got=0;if(complete(e)&&!e.paid){e.paid=true;O.save(w);got=O.grant(CC_DATA.gems,'journal','Curtain Call journal')||0}else O.save(w);
  return{complete:complete(e),got}}
function candles(n){const lit=Math.min(7,n);let s='';for(let i=0;i<7;i++){const on=i<lit;
  s+=`<svg viewBox="0 0 20 44" width="22" height="48" aria-hidden="true"><rect x="5" y="16" width="10" height="26" rx="2" fill="${on?'#efe4d0':'#5a4a62'}"/>${on?'<path class="flame" d="M10 2 C15 9 14 14 10 15 C6 14 5 9 10 2z" fill="#ffb347"/><circle cx="10" cy="11" r="2" fill="#fff4c2"/>':''}</svg>`}
  return s}
function moodOf(id){return CC_DATA.moods.find(m=>m.id===id)}
function kidHtml(){const e=entry()||{},done=complete(e),n=streak();
  return`<style>.cc{background:linear-gradient(#1b0f24,#0f0714);border:2px solid #5b3a6e;border-radius:20px;padding:18px}
   .cc h2{font-size:clamp(28px,4vw,40px)}.cc .cand{display:flex;gap:4px;align-items:flex-end;margin:8px 0}
   .cc label{display:block;font-weight:800;margin-top:14px}.cc .hint{display:block;color:var(--dim);font-size:15px;font-weight:400}
   .cc textarea{width:100%;min-height:70px;margin-top:6px;padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:#120818;color:inherit;font:inherit}
   .cc .moods{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.cc .mood{min-height:46px;padding:8px 14px;border-radius:999px;border:2px solid var(--line);background:var(--panel2);font-weight:700}
   .cc .mood[aria-pressed=true]{border-color:var(--yel);background:#3a2a10}
   .flame{animation:fl 1.1s infinite alternate;transform-origin:10px 15px}@keyframes fl{from{transform:scale(1)}to{transform:scale(.85,1.08)}}</style>
  <div class="cc" id="ccBox"><h2>🕯️ Curtain Call</h2>
   <p class="dim">The show's over. Before the lights go out, write tonight's journal. Finish it for <b>+${CC_DATA.gems} gems</b> once a day, and light a candle for every night in a row.</p>
   <div class="cand" aria-label="${n} night streak">${candles(n)}<b style="margin-left:8px">${n} night${n===1?'':'s'} in a row</b></div>
   ${done?'<p style="color:var(--grn);font-weight:700">Tonight\'s journal is done ✓ You can still change it.</p>':''}
   ${CC_DATA.prompts.map(p=>`<label for="cc-${p.k}">${esc(p.label)}${p.need?'':' <span class="dim">(if any)</span>'}<span class="hint">${esc(p.hint)}</span></label><textarea id="cc-${p.k}" data-cc="${p.k}">${esc(e[p.k]||'')}</textarea>`).join('')}
   <label>How did today feel?</label><div class="moods" role="group" aria-label="How did today feel?">${CC_DATA.moods.map(m=>`<button class="mood" data-mood="${m.id}" aria-pressed="${e.mood===m.id}">${m.ic} ${esc(m.nm)}</button>`).join('')}</div>
   <div class="tools" style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn pri" id="ccSave">${done?'Update journal':'Close the curtain'}</button><span id="ccMsg" role="status" class="dim"></span></div>
   <p class="dim" style="margin-top:14px">Dad and Mama Net can read this. If something's bothering you, you can also ask them in 📒 My notebook.</p></div>
   ${pastHtml(false)}`}
function pastHtml(parent){const j=W().journal,ks=Object.keys(j).sort().reverse().filter(k=>k!==(parent?'':key())).slice(0,parent?7:5);
  if(!ks.length)return parent?'<p class="dim">No journal entries yet.</p>':'';
  return(parent?'':'<div class="panel"><h3>Past nights</h3>')+ks.map(k=>{const e=j[k],m=moodOf(e.mood);const d=new Date(k+'T12:00:00');
    return`<div style="border-top:1px solid var(--line);padding:8px 0"><b>${esc(d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}))}</b> ${m?m.ic+' '+esc(m.nm):''}${complete(e)?'':' <span class="dim">(not finished)</span>'}
     ${CC_DATA.prompts.map(p=>e[p.k]?`<div><span class="dim">${esc(p.label)}:</span> ${esc(e[p.k])}</div>`:'').join('')}</div>`}).join('')+(parent?'':'</div>')}
function wireKid(root,redraw){let mood=(entry()||{}).mood||'';
  root.querySelectorAll('[data-mood]').forEach(b=>b.onclick=()=>{mood=b.dataset.mood;root.querySelectorAll('[data-mood]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  const msg=root.querySelector('#ccMsg');
  root.querySelector('#ccSave').onclick=()=>{const vals={mood};root.querySelectorAll('[data-cc]').forEach(t=>vals[t.dataset.cc]=t.value.trim());
    const miss=CC_DATA.prompts.filter(p=>p.need&&!(vals[p.k].length>=(p.k==='turned'?4:CC_DATA.minLen)));
    const r=saveEntry(vals);
    if(!r.complete){msg.textContent=miss.length?'Saved. To finish, write a bit more for: '+miss.map(p=>p.label.toLowerCase()).join('; ')+'.':'Saved. Pick how today felt to finish.';return}
    if(r.got)O.pop(r.got,'','Curtain Call · '+streak()+' night'+(streak()===1?'':'s')+' in a row');
    redraw();const m=document.getElementById('ccMsg');if(m)m.textContent=r.got?'Curtain closed. Goodnight ✨':'Updated.'}}
function parentHtml(){const n=streak(),k=key(),e=entry(k);const w=W();const last14=Object.keys(w.journal).filter(x=>{const t=new Date(x+'T12:00:00').getTime();return Date.now()-t<14*864e5&&complete(w.journal[x])}).length;
  const owes=Object.keys(w.journal).sort().reverse().slice(0,3).map(x=>w.journal[x].owe).filter(s=>s&&!/^(nothing|none|no|n\/a)\.?$/i.test(s.trim()));
  return`<div class="panel" id="ccParent"><h3>🕯️ Curtain Call journal (review of the day)</h3>
   <p>Tonight: <b>${complete(e)?'done ✓':'not yet'}</b> · Streak: <b>${n}</b> night${n===1?'':'s'} · Finished in the last 14 days: <b>${last14}</b></p>
   ${owes.length?`<p><b>She says she still owes:</b> ${owes.map(esc).join(' · ')}</p>`:''}
   <p class="dim">Each finished journal pays ${CC_DATA.gems} gems once a day. Prompts live in journal.js.</p>${pastHtml(true)}</div>`}
window.HQ_JOURNAL={init(o){O=Object.assign(O,o||{})},kidHtml,wireKid,parentHtml,doneToday,streak,complete,saveEntry,key,DATA:CC_DATA};
})();
