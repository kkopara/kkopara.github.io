(function(){
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const when=d=>{try{return new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return''}};
let O={wallet:()=>({}),save:()=>{},lessons:{},kid:'',he:'they'};
function W(){const w=O.wallet()||{};if(!w.notes||typeof w.notes!=='object'||Array.isArray(w.notes))w.notes={};if(!Array.isArray(w.asks))w.asks=[];return w}
function title(t){return t&&O.lessons[t]?O.lessons[t].title:''}
function note(t){const n=W().notes[t];return n&&n.t||''}
function setNote(t,v){const w=W();v=String(v||'');if(v.trim())w.notes[t]={t:v.slice(0,4000),d:Date.now()};else delete w.notes[t];O.save(w)}
function ask(t,q,where){q=String(q||'').trim();if(!q)return null;const w=W();const x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),d:Date.now(),teks:t||'',where:String(where||'').slice(0,160),q:q.slice(0,600),a:'',ad:0,seen:false};
  w.asks.push(x);if(w.asks.length>200)w.asks=w.asks.slice(-200);O.save(w);badge();return x}
function answer(id,a){const w=W(),x=w.asks.find(z=>z.id===id);if(!x)return;x.a=String(a||'').trim().slice(0,1200);x.ad=x.a?Date.now():0;x.seen=false;O.save(w)}
function waiting(){return W().asks.filter(x=>!x.a)}
function fresh(){return W().asks.filter(x=>x.a&&!x.seen)}
function badge(){try{const n=fresh().length;document.querySelectorAll('[data-view="notebook"]').forEach(b=>{b.textContent='📒 My notebook'+(n?` (${n} new answer${n>1?'s':''})`:'');b.classList.toggle('pri',!!n)})}catch(e){}}
function forLesson(t){return{notes:{get:()=>note(t),set:v=>setNote(t,v)},ask:(q,where)=>ask(t,q,where),asks:()=>W().asks.filter(x=>x.teks===t).map(x=>({q:x.q,a:x.a}))}}

function kidHtml(){const w=W(),qs=w.asks.slice().reverse(),ns=Object.keys(w.notes).filter(t=>w.notes[t]&&w.notes[t].t).sort((a,b)=>w.notes[b].d-w.notes[a].d);
  return`<h2>📒 My notebook</h2><p class="dim">Your notes from every lesson and your questions for Mom or Dad, all in one place.</p>
  <div class="panel"><h3>❓ Ask a question</h3><p>About a lesson, a mission, or anything you're wondering. It goes to the Parent corner.</p>
   <textarea id="nbAsk" aria-label="Your question" style="font-family:inherit;font-size:17px;line-height:1.45;min-height:80px" placeholder="I'm wondering..."></textarea>
   <div class="tools"><button class="btn pri" id="nbSend">Send my question</button><span class="dim" id="nbMsg" role="status"></span></div></div>
  <div class="panel"><h3>My questions</h3>${qs.length?qs.map(x=>`<div class="nb-q${x.a&&!x.seen?' new':''}"><div class="dim" style="font-size:14px">${esc(when(x.d))}${x.teks?' · '+esc(title(x.teks)):''}${x.where?' · '+esc(x.where):''}</div><div><b>You asked:</b> ${esc(x.q)}</div>${x.a?`<div class="nb-a">${x.a&&!x.seen?'<b>New answer!</b> ':'<b>Answer:</b> '}${esc(x.a)}</div>`:'<div class="dim">Waiting for an answer.</div>'}</div>`).join(''):'<p class="dim">No questions yet. Every lesson has a ❓ Ask a question button too.</p>'}</div>
  <div class="panel"><h3>📝 My lesson notes</h3>${ns.length?ns.map(t=>`<div class="nb-n"><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center"><b>${esc(title(t)||t)}</b><span class="dim" style="font-size:14px">${esc(when(w.notes[t].d))}</span></div><div class="nb-t">${esc(w.notes[t].t)}</div>${O.open&&title(t)?`<button class="btn" data-lesson="${esc(t)}" style="margin-top:6px">↩ Go back to it</button>`:''}</div>`).join(''):'<p class="dim">No notes yet. Open any lesson and tap <b>📝 Write a note</b> to write one.</p>'}</div>
  <style>.nb-q,.nb-n{background:var(--panel2);border-radius:12px;padding:10px 14px;margin-top:10px;border-left:4px solid var(--line)}.nb-q.new{border-left-color:var(--grn)}.nb-a{margin-top:6px;color:var(--grn)}.nb-t{white-space:pre-wrap;margin-top:6px;font-size:17px}</style>`}
function wireKid(root,redraw){const b=root.querySelector('#nbSend');if(b)b.onclick=()=>{const i=root.querySelector('#nbAsk');if(!ask('',i.value,'My notebook')){root.querySelector('#nbMsg').textContent='Type your question first.';return}redraw();const m=root.querySelector('#nbMsg');if(m)m.textContent='Sent!'};
  setTimeout(()=>{const w=W();let ch=false;w.asks.forEach(x=>{if(x.a&&!x.seen){x.seen=true;ch=true}});if(ch){O.save(w);badge()}},1500)}

function parentHtml(){const w=W(),open=w.asks.filter(x=>!x.a).reverse(),done=w.asks.filter(x=>x.a).reverse().slice(0,15),ns=Object.keys(w.notes).filter(t=>w.notes[t]&&w.notes[t].t);
  const row=(x,ans)=>`<div class="nb-q"><div class="dim" style="font-size:14px">${esc(when(x.d))}${x.teks?' · '+esc(title(x.teks)):' · not about one lesson'}${x.where?' · on: '+esc(x.where):''}</div><div style="font-size:18px"><b>${esc(O.kid||'Your kid')} asked:</b> ${esc(x.q)}</div>
   ${ans?`<div class="nb-a"><b>Your answer:</b> ${esc(x.a)} <span class="dim">(${x.seen?'seen':'not seen yet'})</span></div>`:''}
   <textarea data-nbans="${esc(x.id)}" aria-label="Answer" style="font-family:inherit;font-size:16px;line-height:1.4;min-height:60px;margin-top:6px" placeholder="Type an answer ${esc(O.he)} will see in the lesson and the notebook">${ans?esc(x.a):''}</textarea>
   <div class="tools" style="margin-top:6px"><button class="btn${ans?'':' pri'}" data-nbsave="${esc(x.id)}">${ans?'Update answer':'Send answer'}</button>${!ans?`<button class="btn ghost" data-nbtalk="${esc(x.id)}">We talked it through</button>`:''}</div></div>`;
  return`<div class="panel" id="nbParent"><h3>❓ Questions from ${esc(O.kid||'your kid')}${open.length?` <span style="color:var(--yel)">(${open.length} waiting)</span>`:''}</h3>
   <p class="dim">Asked from the lessons (with the screen ${esc(O.he)} was on) or from ${O.he==='she'?'her':O.he==='he'?'his':'their'} notebook. Your answer shows up in that lesson and in the notebook.</p>
   ${open.length?open.map(x=>row(x,false)).join(''):'<p>No questions waiting.</p>'}
   ${done.length?`<details style="margin-top:10px"><summary>Answered (${done.length})</summary>${done.map(x=>row(x,true)).join('')}</details>`:''}
   <h3 style="font-size:20px;margin-top:14px">📝 ${esc(O.kid||'Their')}'s lesson notes</h3>${ns.length?ns.map(t=>`<details class="nb-n"><summary><b>${esc(title(t)||t)}</b> <span class="dim">${esc(when(w.notes[t].d))}</span></summary><div class="nb-t">${esc(w.notes[t].t)}</div></details>`).join(''):'<p class="dim">No notes yet.</p>'}
   <style>.nb-q,.nb-n{background:var(--panel2);border-radius:12px;padding:10px 14px;margin-top:10px;border-left:4px solid var(--yel)}.nb-a{margin-top:6px;color:var(--grn)}.nb-t{white-space:pre-wrap;margin-top:6px}</style></div>`}
function wireParent(root,redraw){
  root.querySelectorAll('[data-nbsave]').forEach(b=>b.onclick=()=>{const id=b.dataset.nbsave,t=root.querySelector(`[data-nbans="${id}"]`);if(!t||!t.value.trim()){t&&t.focus();return}answer(id,t.value);redraw()});
  root.querySelectorAll('[data-nbtalk]').forEach(b=>b.onclick=()=>{answer(b.dataset.nbtalk,'We talked it through together.');redraw()})}

window.HQ_NOTEBOOK={init(o){O=Object.assign(O,o||{});badge()},forLesson,note,setNote,ask,answer,waiting,fresh,badge,kidHtml,wireKid,parentHtml,wireParent};
})();
