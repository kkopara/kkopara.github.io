(function(){
'use strict';
const CSS=`
.lz{max-width:860px;margin:0 auto}
.lz-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
.lz-kick{font-size:14px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;color:var(--yel,#ffc83d)}
.lz h2{font-size:clamp(26px,3.6vw,38px);margin:4px 0 0;line-height:1.15}
.lz-dots{display:flex;gap:6px;margin:14px 0 4px;flex-wrap:wrap}
.lz-dots i{width:26px;height:8px;border-radius:4px;background:var(--line,#2c4760)}.lz-dots i.on{background:var(--yel,#ffc83d)}.lz-dots i.done{background:var(--grn,#5fd17a)}
.lz-card{background:var(--panel,#152634);border:2px solid var(--line,#2c4760);border-radius:18px;padding:18px 20px;margin-top:12px;font-size:19px;line-height:1.55}
.lz-card h3{font-size:24px;margin:0 0 8px;color:var(--ink,#eef4fb)}
.lz-card p{margin:0 0 10px}.lz-card ul{margin:6px 0 10px;padding-left:22px}.lz-card li{margin:4px 0}
.lz-big{font-size:22px;font-weight:700}
.lz-cap{margin-top:8px!important;font-size:16px;background:#0b141c;border-radius:12px;padding:8px 12px;border-left:4px solid var(--teal,#35c2b4)}.lz-cap b{color:var(--teal,#35c2b4)}
.lz .vz figcaption{font-size:16px}
.lz-card .vz-art svg,.lz-card .vz .lz-art svg{width:100%;max-width:540px;max-height:400px;height:auto}
.lz-art{display:flex;justify-content:center;margin:12px 0;overflow-x:auto}.lz-art svg{max-width:100%;height:auto}
.lz-art table{border-collapse:collapse;font-size:18px}.lz-art td,.lz-art th{border:2px solid var(--line,#2c4760);padding:6px 12px;text-align:center}
.lz-art th{background:var(--panel2,#1b3043);color:var(--yel,#ffc83d)}
.lz-way{display:inline-block;border-radius:10px;padding:2px 10px;font-size:14px;font-weight:800;background:#0b141c;color:var(--dim,#a8bccf);margin-bottom:6px}
.lz-steps{list-style:none;padding:0!important;margin:10px 0}
.lz-steps li{border-left:4px solid var(--yel,#ffc83d);background:var(--panel2,#1b3043);border-radius:10px;padding:8px 12px;margin:8px 0!important}
.lz-steps li b{color:var(--yel,#ffc83d)}
.lz-why{display:grid;gap:10px}
.lz-why div{background:var(--panel2,#1b3043);border-radius:12px;padding:10px 14px}.lz-why b{display:block;font-size:14px;color:var(--yel,#ffc83d);text-transform:uppercase;letter-spacing:.4px}
.lz-words{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.lz-words span{background:#0b141c;border-radius:10px;padding:4px 10px;font-size:16px}.lz-words b{color:var(--yel,#ffc83d)}
.lz-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;align-items:center}
.lz-acts .lz-skip{margin-left:auto}
.lz-q{font-size:21px;font-weight:700;margin:0 0 12px}
.lz-ch{display:grid;gap:10px}
.lz-c{min-height:52px;text-align:left;border-radius:14px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);padding:10px 14px;font-weight:600;font-size:18px;line-height:1.35;font-family:inherit;color:inherit;cursor:pointer}
.lz-c.right{background:#12301f;border-color:var(--grn,#5fd17a)}.lz-c.wrong{background:#3a1416;border-color:var(--red,#ff5a5f)}
.lz-fb{margin-top:12px;font-size:18px}.lz-fb b{color:var(--grn,#5fd17a)}.lz-fb.bad b{color:#ff8a8d}
.lz-door{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:14px}
.lz-door button{text-align:left;border-radius:16px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);padding:14px 16px;color:inherit;font:inherit;cursor:pointer;min-height:96px}
.lz-door button:hover{border-color:var(--dim,#a8bccf)}.lz-door button.pri{border-color:var(--yel,#ffc83d);background:#2c240c}
.lz-door b{display:block;font-size:21px}.lz-door span{color:var(--dim,#a8bccf);font-size:16px}
.lz-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.lz-tabs button{border-radius:999px;border:2px solid var(--line,#2c4760);background:transparent;color:inherit;padding:4px 12px;font-weight:700;font-size:15px;font-family:inherit;cursor:pointer;min-height:36px}
.lz-tabs button.sel{border-color:var(--yel,#ffc83d);background:#2c240c}
.lz-steps li.now{background:#2c240c}
.lz-tools{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;padding-top:10px;border-top:2px dashed var(--line,#2c4760)}
.lz-tools button{border-radius:999px;border:2px solid var(--line,#2c4760);background:transparent;color:inherit;padding:6px 14px;font-family:inherit;font-weight:700;font-size:16px;cursor:pointer;min-height:42px}
.lz-tools button.sel{border-color:var(--teal,#35c2b4);background:#0e2b2a}
.lz-pad{background:var(--panel,#152634);border:2px solid var(--teal,#35c2b4);border-radius:16px;padding:14px 16px;margin-top:10px;font-size:17px}
.lz-pad h4{margin:0 0 6px;font-size:19px}.lz-pad textarea{width:100%;min-height:110px;font-family:inherit;font-size:17px;line-height:1.45;background:#0b141c;color:inherit;border:2px solid var(--line,#2c4760);border-radius:12px;padding:10px;resize:vertical}
.lz-pad .lz-qs{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:8px}.lz-pad .lz-qs li{background:#0b141c;border-radius:12px;padding:8px 12px}
.lz-pad .lz-qs .a{display:block;margin-top:4px;color:var(--grn,#5fd17a)}.lz-pad .lz-qs .w{display:block;margin-top:4px;color:var(--dim,#a8bccf);font-size:15px}
@media(max-width:600px){.lz-card{padding:14px;font-size:18px}.lz-acts .lz-skip{margin-left:0}}
`;
function css(){if(document.getElementById('lzCss'))return;const s=document.createElement('style');s.id='lzCss';s.textContent=CSS;document.head.appendChild(s)}
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const plain=h=>String(h||'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<table[\s\S]*?<\/table>/g,' ').replace(/<[^>]+>/g,' ').replace(/&times;/g,'times').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

let S=null;
function open(L,o){
  css();o=o||{};S={L,o,i:0,mode:o.locked?'lock':'door',qi:0,right:0,qs:[],taught:false,way:0,must:!!o.mustTeach,used:(o.used||[]).slice()};render()}
function state(x){const s=S;if(!s)return;if('mustTeach'in x)s.must=x.mustTeach;if(s.o.onState)try{s.o.onState(Object.assign({mustTeach:s.must,locked:s.mode==='lock',used:s.used.slice()},x))}catch(e){}}
function close(){if(S&&S.o.stop)try{S.o.stop()}catch(e){}S=null}
function say(t){if(S&&S.o.speak)try{S.o.speak(plain(t))}catch(e){}}
function done(passed,skipped){const s=S;if(!s)return;const r={passed:!!passed,right:s.right,total:s.qs.length,taught:s.taught,skipped:!!skipped,parent:!!s.parent,used:s.used.slice()};close();if(s.o.onDone)s.o.onDone(r)}
function steps(L){const a=[{k:'big'}];(L.ways||[]).forEach((w,i)=>a.push({k:'way',i}));if(L.example)a.push({k:'ex'});if(L.why)a.push({k:'why'});return a}
function head(kick){const L=S.L,o=S.o;return`<div class="lz-top"><div><div class="lz-kick">${esc(kick)}</div><h2>${esc(L.title)}</h2></div></div>`}
function skipBtn(){if(!S.o.allowSkip)return S.o.mission?'':`<button class="btn ghost lz-skip" data-lz="leave">Done for now</button>`;return S.o.mission?`<button class="btn ghost lz-skip" data-lz="skip">Skip to ${esc(S.o.mission)} ▶</button>`:`<button class="btn ghost lz-skip" data-lz="leave">Done for now</button>`}
function pic(a,c){if(!a)return'';if(a.indexOf('class="vz"')>=0)return a;return`<figure class="vz"><div class="lz-art">${a}</div>${c?`<figcaption><b>👀 What you're seeing:</b> ${c}</figcaption>`:''}</figure>`}
function where(){const s=S;if(!s)return'';const L=s.L;if(s.mode==='teach'){const cur=steps(L)[s.i];return cur.k==='big'?'The big idea':cur.k==='way'?`Way ${cur.i+1}: ${plain(L.ways[cur.i].name)}${L.ways[cur.i].walk?`, step ${s.exShown||1}`:''}`:cur.k==='ex'?`Watch me do one, step ${s.exShown||1}`:'Why this matters'}
  if(s.mode==='check'){const q=s.qs[s.qi];return`Quick check: ${plain(q&&q.q).slice(0,120)}`}return s.mode==='door'?'Start of the lesson':s.mode==='lock'?'Locked for a parent':'End of the lesson'}
function canNote(){return!!(S&&S.o.notes)&&S.mode!=='check'}
function tools(){const s=S;if(!s||!(s.o.notes||s.o.ask))return'';if(s.pad==='notes'&&!canNote())s.pad=null;
  return`<div class="lz-tools">${s.o.notes?(canNote()?`<button data-lz="pad" data-p="notes" class="${s.pad==='notes'?'sel':''}">📝 Write a note</button>`:'<span class="dim" style="align-self:center;font-size:15px">📝 Notes come back after the quick check.</span>'):''}${s.o.ask?`<button data-lz="pad" data-p="ask" class="${s.pad==='ask'?'sel':''}">❓ Ask a question</button>`:''}</div><div id="lzPad">${padHtml()}</div>`}
function padHtml(){const s=S;if(!s||!s.pad)return'';
  if(s.pad==='notes'){let v='';try{v=s.o.notes.get()||''}catch(e){}
    return`<div class="lz-pad"><h4>📝 My note for this lesson: ${esc(s.L.title)}</h4><p class="dim" style="margin:0 0 8px;font-size:15px">Write it in your own words, draw it with symbols, or copy a picture's idea. Notes save as you type, and they live in your notebook on the home screen.</p><textarea id="lzNote" aria-label="My notes for this lesson" placeholder="What I learned, a trick that helps me, what still confuses me...">${esc(v)}</textarea><p class="dim" id="lzNoteMsg" role="status" style="margin:6px 0 0;font-size:14px"></p></div>`}
  let list=[];try{list=(s.o.asks&&s.o.asks())||[]}catch(e){}
  return`<div class="lz-pad"><h4>❓ Ask Mom or Dad a question</h4><p class="dim" style="margin:0 0 8px;font-size:15px">Stuck or curious? Type it here. It goes to the Parent corner with the screen you're on (${esc(where())}), and the answer shows up right here and in your notebook.</p>
   <textarea id="lzAsk" aria-label="Your question" placeholder="I don't get why..."></textarea><div class="lz-acts" style="margin-top:8px"><button class="btn pri" data-lz="asksend">Send my question</button><span class="dim" id="lzAskMsg" role="status"></span></div>
   ${list.length?`<ul class="lz-qs">${list.slice().reverse().map(x=>`<li><b>You asked:</b> ${esc(x.q)}${x.a?`<span class="a"><b>Answer:</b> ${esc(x.a)}</span>`:'<span class="w">Waiting for an answer</span>'}</li>`).join('')}</ul>`:''}</div>`}
function watch(){const w=S&&S.o.watch;return w?`<div class="lz-watch" style="margin:10px 0">${w}</div>`:''}
function readBtn(){return`<button class="btn" data-lz="read">🔊 Read it to me</button>`}
function render(){
  const s=S;if(!s)return;const L=s.L,root=s.o.root;let h='';
  if(s.mode==='door'){
    h=head(s.o.refresh?'Quick refresher':'Learn it first')+
     `<div class="lz-card"><p class="lz-big" data-rp="big">${L.big}</p>${pic(L.bigArt,L.bigCap)}${watch()}${s.o.refresh?'<p class="dim">This skill has been tricky lately. A two-minute look at it again makes the mission go a lot smoother.</p>':''}</div>
     ${s.must?'<div class="lz-card"><p><b>The last quick check had some misses, so this time it\'s the full lesson.</b> Then you get a fresh quick check.</p></div>':''}
     <div class="lz-door"><button class="pri" data-lz="teach"><b>📘 Teach me</b><span>The idea, ${(L.ways||[]).length} different ways to see it, one worked out step by step, and why it matters. About 3 minutes.</span></button>
      ${s.must?'':`<button data-lz="check"><b>⚡ I know it: quick check</b><span>${checkN()} questions. Get them right and go straight to ${s.o.mission?esc(s.o.mission):'practice'}. Miss and the full lesson comes first.</span></button>`}</div>
     <div class="lz-acts">${readBtn()}${skipBtn()}</div>`}
  else if(s.mode==='teach'){
    const st=steps(L),cur=st[s.i];s.taught=true;
    const dots=`<div class="lz-dots" aria-hidden="true">${st.map((_,j)=>`<i class="${j<s.i?'done':j===s.i?'on':''}"></i>`).join('')}<i></i></div>`;
    let body='';
    if(cur.k==='big')body=`<h3>The big idea</h3><p class="lz-big" data-rp="big">${L.big}</p>${watch()}${pic(L.bigArt,L.bigCap)}${L.words&&L.words.length?`<div class="lz-words">${L.words.map(w=>`<span><b>${esc(w[0])}</b>: ${esc(w[1])}</span>`).join('')}</div>`:''}`;
    if(cur.k==='way'&&L.ways[cur.i].walk){const w=L.ways[cur.i],wk=w.walk,shown=Math.min(s.exShown||1,wk.length),f=wk[shown-1];
      body=`<div class="lz-way">Way ${cur.i+1} of ${L.ways.length}</div><h3>${w.icon?w.icon+' ':''}${esc(w.name)}</h3><p data-rp="w${cur.i}">${w.text}</p><ol class="lz-steps">${wk.slice(0,shown).map((x,j)=>`<li data-rp="w${cur.i}s${j}" class="${j===shown-1?'now':''}"><b>Step ${j+1}.</b> ${x.t}</li>`).join('')}</ol>${pic(f.art,f.cap)}`}
    else if(cur.k==='way'){const w=L.ways[cur.i];body=`<div class="lz-way">Way ${cur.i+1} of ${L.ways.length}</div><h3>${w.icon?w.icon+' ':''}${esc(w.name)}</h3><p data-rp="w${cur.i}">${w.text}</p>${w.art?(w.art.indexOf('class="vz"')>=0?w.art:`<div class="lz-art">${w.art}</div>`):''}${w.cap&&w.art&&w.art.indexOf('figcaption')<0?`<p class="lz-cap"><b>👀 What you're seeing:</b> ${w.cap}</p>`:''}`}
    if(cur.k==='ex'){const ex=L.example,shown=s.exShown||1,end=shown>=ex.steps.length,sa=ex.stepArt&&ex.stepArt[shown-1];
      body=`<h3>Watch me do one</h3><p class="lz-big" data-rp="exq">${ex.q}</p><ol class="lz-steps">${ex.steps.slice(0,shown).map((t,j)=>`<li data-rp="ex${j}" class="${sa&&j===shown-1?'now':''}"><b>Step ${j+1}.</b> ${t}</li>`).join('')}</ol>${end&&ex.answer?`<p class="lz-big" data-rp="exa">✅ ${ex.answer}</p>`:''}${sa?pic(sa,ex.stepCap&&ex.stepCap[shown-1]):end?pic(ex.art,ex.cap):''}`}
    if(cur.k==='why'){const w=L.why;body=`<h3>Why this matters</h3><div class="lz-why">${w.now?`<div data-rp="why0"><b>In school now</b> ${w.now}</div>`:''}${w.later?`<div data-rp="why1"><b>Where it leads</b> ${w.later}</div>`:''}${w.life?`<div data-rp="why2"><b>In real life</b> ${w.life}</div>`:''}</div>`}
    const exMore=(cur.k==='ex'&&(s.exShown||1)<L.example.steps.length)||(cur.k==='way'&&L.ways[cur.i].walk&&(s.exShown||1)<L.ways[cur.i].walk.length);
    h=head('Learn it first')+dots+`<div class="lz-card" id="lzCard">${body}</div>
     <div class="lz-acts">${s.i>0||(s.exShown||1)>1?`<button class="btn" data-lz="back">${(s.exShown||1)>1?'◀ Step back':'◀ Back'}</button>`:''}${exMore?'<button class="btn pri" data-lz="step">Next step ▶</button>':`<button class="btn pri" data-lz="next">${s.i<st.length-1?'Next ▶':'Quick check ▶'}</button>`}${readBtn()}${skipBtn()}</div>`}
  else if(s.mode==='check'){
    const q=s.qs[s.qi];
    h=head('Quick check')+`<div class="lz-dots" aria-hidden="true">${s.qs.map((_,j)=>`<i class="${j<s.qi?'done':j===s.qi?'on':''}"></i>`).join('')}</div>
     <div class="lz-card" id="lzCard"><p class="dim" style="margin:0 0 4px">Question ${s.qi+1} of ${s.qs.length}</p><p class="lz-q">${q.q}</p>${q.art?`<div class="lz-art">${q.art}</div>`:''}
     <div class="lz-ch">${q.order.map((ci,j)=>`<button class="lz-c" data-lz="ans" data-j="${j}">${q.c[ci]}</button>`).join('')}</div><div class="lz-fb" id="lzFb" role="status"></div></div>
     <div class="lz-acts" id="lzActs">${readBtn()}${skipBtn()}</div>`}
  else if(s.mode==='lock'){
    const has=!!(s.o.pin&&s.o.pin.has&&s.o.pin.has());
    h=head('Time for a parent')+`<div class="lz-card" style="border-color:var(--yel,#ffc83d)"><p class="lz-big">🔒 Go find Mom or Dad.</p>
     <p>This one needs a lesson together. That's not a bad thing: it's exactly what parents are for. Your work is saved, and this skill will wait right here.</p></div>
     <div class="lz-card"><h3>Parents</h3><p class="dim" style="margin:0 0 8px">${has?'After the lesson together, type the parent PIN to open the skill again.':'Make a 4-digit parent PIN. You\'ll use it to open locked skills after a lesson together.'}</p>
     <div class="lz-acts" style="margin-top:6px"><input id="lzPin" type="password" inputmode="numeric" maxlength="8" autocomplete="off" aria-label="Parent PIN" placeholder="PIN" style="font-weight:700;font-size:20px;font-family:inherit;width:9em;padding:8px 12px;border-radius:12px;border:2px solid var(--line,#2c4760);background:#0b141c;color:inherit">
     <button class="btn pri" data-lz="unlock">${has?'Unlock':'Save PIN and unlock'}</button></div><p class="lz-fb bad" id="lzPinMsg" role="status"></p></div>
     <div class="lz-acts">${readBtn()}<button class="btn ghost lz-skip" data-lz="leave">Leave for now</button></div>`}
  else if(s.mode==='end'){
    const pass=passed();
    if(!pass&&!s.o.allowSkip){h=head('Let\'s learn it')+`<div class="lz-card"><p class="lz-big">${s.right} of ${s.qs.length} right. Let's go through the lesson, then try a fresh quick check.</p><p>Missing a few is how you find out what to learn. Nothing is lost.</p></div>
     <div class="lz-acts"><button class="btn pri" data-lz="teach">📘 Teach me</button></div>`}
    else h=head(pass?'You\'ve got it':'Let\'s look again')+`<div class="lz-card"><p class="lz-big">${pass?`${s.right} of ${s.qs.length} right. You understand it.`:`${s.right} of ${s.qs.length} right. Nothing wrong with that: it means the lesson will help.`}</p>
     <p>${pass?(s.o.mission?'Now put it to work in the mission.':'Nice work.'):'Go through the different ways again. One of them usually makes it click.'}</p></div>
     ${pass&&s.o.endHtml?endHtml():''}
     <div class="lz-acts">${pass?(s.o.mission?`<button class="btn pri" data-lz="go">Start ${esc(s.o.mission)} ▶</button>`:'<button class="btn pri" data-lz="leave">Done</button>'):`<button class="btn pri" data-lz="again">📘 Teach me again</button>${s.o.mission?`<button class="btn" data-lz="goanyway">Start the mission anyway</button>`:'<button class="btn" data-lz="leave">Done for now</button>'}`}</div>`}
  const rd=(s.mode==='door'||s.mode==='teach');
  root.innerHTML=`<div class="lz"${rd&&s.o.rdoc?` data-rdoc="${esc(s.o.rdoc)}"`:''}${rd&&s.o.gloss?` data-gloss="${esc(s.o.gloss)}"`:''}>${h}${rd&&s.o.rdoc?'<div data-rbar></div>':''}${tools()}</div>`;
  const f=root.querySelector('.btn.pri,.lz-door .pri');if(f&&s.mode!=='door')try{f.focus({preventScroll:true})}catch(e){}
  if(s.mode==='check')askCheck(s,root)
}
function askCheck(s,root){const A=window.HQ_ASK,q=s.qs[s.qi];if(!A||!A.hasWallet()||!q)return;const card=root.querySelector('#lzCard');if(!card)return;
  const txt=h=>{const d=document.createElement('div');d.innerHTML=String(h||'');return d.textContent.replace(/\s+/g,' ').trim()},qi=s.qi;
  if(window.HQ_FLAG&&!card.querySelector('.qf-wrap'))HQ_FLAG.button(card,()=>{const w=root.querySelector('.lz-c.wrong'),r=root.querySelector('.lz-c.right');
    return{sub:s.L&&s.L.sub,teks:s.o.teks,where:'Quick check'+(s.L&&s.L.title?': '+txt(s.L.title):''),q:txt(q.q),c:q.c.map(txt),right:txt(q.c[0]),pick:q.done?txt((w||r||{}).innerHTML):'',ok:q.done?!w:null}});
  if(q.asked||q.done)return;q.asking=true;
  A.gate({host:card,before:card.querySelector('.lz-q'),hide:[card.querySelector('.lz-q'),card.querySelector('.lz-ch'),card.querySelector('#lzFb')],q:txt(q.q),sub:s.L&&s.L.sub,kind:'quick check, multiple choice',words:false,
    onDone:()=>{q.asking=false;q.asked=true;if(S!==s||s.qi!==qi)return;const b=root.querySelector('.lz-c:not([disabled])');if(b)try{b.focus({preventScroll:true})}catch(e){}}})}
function goto(p){const s=S;if(!s||s.mode==='lock'||s.mode==='check')return;const st=steps(s.L);p=String(p);let i=0,ex=1,m;
  if((m=p.match(/^w(\d+)(?:s(\d+))?$/))){i=st.findIndex(x=>x.k==='way'&&x.i===+m[1]);ex=m[2]?+m[2]+1:1}
  else if(p.slice(0,2)==='ex'){i=st.findIndex(x=>x.k==='ex');ex=p==='exa'?s.L.example.steps.length:p==='exq'?1:(+p.slice(2)||0)+1}
  else if(p.slice(0,3)==='why')i=st.findIndex(x=>x.k==='why');
  if(i<0)i=0;s.mode='teach';s.i=i;s.exShown=ex;render()}
function endHtml(){try{return String(S.o.endHtml()||'')}catch(e){return''}}
function passed(){const s=S;const n=s.qs.length;return n<=2?s.right===n:s.right>=n-1}
function checkN(){const n=(S.L.check||[]).length;return Math.min(n,S.o.checkN||3)}
function startCheck(){const s=S,all=(s.L.check||[]).map((q,i)=>i),n=checkN();
  let fresh=shuffle(all.filter(i=>!s.used.includes(i)));if(fresh.length<n){s.used=[];fresh=shuffle(all)}
  const pick=fresh.slice(0,n).sort((a,b)=>a-b);s.used=s.used.concat(pick);state({});
  s.qs=pick.map(i=>Object.assign({},s.L.check[i],{order:shuffle(s.L.check[i].c.map((_,k)=>k))}));s.qi=0;s.right=0;s.mode=s.qs.length?'check':'end';render()}
function afterCheck(){const s=S;if(s.o.allowSkip||passed()){if(passed())state({mustTeach:false});s.mode='end';return}
  if(s.taught){s.mode='lock';state({mustTeach:false,locked:true});return}
  s.mode='end';state({mustTeach:true})}
function answer(j){const s=S,q=s.qs[s.qi];if(q.done||q.asking)return;q.done=true;const ok=q.order[j]===0;if(ok)s.right++;
  const root=s.o.root;root.querySelectorAll('.lz-c').forEach((b,k)=>{b.disabled=true;if(q.order[k]===0)b.classList.add('right');else if(k===j)b.classList.add('wrong')});
  const fb=root.querySelector('#lzFb');fb.className='lz-fb'+(ok?'':' bad');fb.innerHTML=`<b>${ok?'Right!':'Not quite.'}</b> ${q.why||''}`;
  const acts=root.querySelector('#lzActs');acts.insertAdjacentHTML('afterbegin',`<button class="btn pri" data-lz="nextq">${s.qi<s.qs.length-1?'Next question ▶':'See how I did ▶'}</button>`);
  acts.querySelector('.btn.pri').focus({preventScroll:true})}
function click(e){const b=e.target.closest('[data-lz]');if(!b||!S||!S.o.root.contains(b))return;const s=S,a=b.dataset.lz;
  if(a==='pad'){s.pad=s.pad===b.dataset.p?null:b.dataset.p;const t=s.o.root.querySelector('.lz-tools');if(t)t.outerHTML=tools().replace(/<div id="lzPad">[\s\S]*$/,'');const p=s.o.root.querySelector('#lzPad');if(p){p.innerHTML=padHtml();const f=p.querySelector('textarea');if(f)try{f.focus({preventScroll:true});f.scrollIntoView({block:'nearest'})}catch(e){}}return}
  if(a==='asksend'){const inp=s.o.root.querySelector('#lzAsk'),msg=s.o.root.querySelector('#lzAskMsg'),v=String(inp&&inp.value||'').trim();if(!v){if(msg)msg.textContent='Type your question first.';return}
    try{s.o.ask(v.slice(0,600),where())}catch(e){}const p=s.o.root.querySelector('#lzPad');if(p){p.innerHTML=padHtml();const m=p.querySelector('#lzAskMsg');if(m)m.textContent='Sent! Mom or Dad will see it in the Parent corner.'}return}
  if(a==='read'){const card=s.o.root.querySelector('#lzCard')||s.o.root.querySelector('.lz-card');say(card?card.innerHTML:s.L.big);return}
  if(s.o.stop)try{s.o.stop()}catch(e){}
  if(a==='teach'){s.mode='teach';s.i=0;s.exShown=1}
  else if(a==='check')return startCheck();
  else if(a==='next'){const st=steps(s.L);if(s.i<st.length-1){s.i++;s.exShown=1}else return startCheck()}
  else if(a==='back'){if((s.exShown||1)>1&&s.mode==='teach')s.exShown--;else{s.i=Math.max(0,s.i-1);s.exShown=1}}
  else if(a==='step')s.exShown=(s.exShown||1)+1;
  else if(a==='ans')return answer(+b.dataset.j);
  else if(a==='nextq'){if(s.qi<s.qs.length-1)s.qi++;else afterCheck()}
  else if(a==='unlock'){const inp=s.o.root.querySelector('#lzPin'),msg=s.o.root.querySelector('#lzPinMsg'),v=String(inp.value||'').trim(),P=s.o.pin||{};
    if(!(P.has&&P.has())){if(!/^\d{4,8}$/.test(v)){msg.textContent='Use 4 to 8 digits.';return}if(P.set)P.set(v)}
    else if(!(P.check&&P.check(v))){msg.textContent='That PIN is not right.';inp.value='';return}
    s.parent=true;state({locked:false,mustTeach:false});return done(true,false)}
  else if(a==='again'){s.mode='teach';s.i=Math.min(1,steps(s.L).length-1);s.exShown=1}
  else if(a==='go')return done(true,false);
  else if(a==='goanyway')return done(false,false);
  else if(a==='skip')return done(false,true);
  else if(a==='leave'){const p=s.mode==='end'&&passed();const r={passed:p,right:s.right,total:s.qs.length,taught:s.taught,skipped:false,leave:true,used:s.used.slice()};close();if(s.o.onLeave)s.o.onLeave(r);return}
  render();try{s.o.root.scrollIntoView({block:'start'})}catch(e){}}
document.addEventListener('click',click);
document.addEventListener('input',e=>{if(!S||!S.o.notes||e.target.id!=='lzNote'||!S.o.root.contains(e.target))return;try{S.o.notes.set(String(e.target.value).slice(0,4000))}catch(x){}const m=S.o.root.querySelector('#lzNoteMsg');if(m)m.textContent='Saved ✓'});
window.HQ_LESSON={open,close,goto,get state(){return S?{mode:S.mode,i:S.i,qi:S.qi,right:S.right,total:S.qs.length,steps:steps(S.L).length,must:S.must,used:S.used.slice(),qs:S.qs.map(q=>q.q),pad:S.pad||null,where:where()}:null},
  pick(ok){if(!S||S.mode!=='check')return;const q=S.qs[S.qi];answer(q.order.findIndex(ci=>ok?ci===0:ci!==0))}};
})();
