(function(){
'use strict';
if(window.HQ_ASK)return;
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let O={grade:4,theme:'storm',wallet:null,save:null,speak:null,find:null};
let SAMPLE=null,DICT=null,ready=false;
const MEAN={}; // word meanings Claude gave this visit

function hook(){if(ready)return;ready=true;try{if(!window.claude||typeof window.claude.use!=='function')return;
  window.claude.use('sample').then(s=>{SAMPLE=s||null;refresh()}).catch(()=>{});
  window.claude.use('dictation').then(d=>{DICT=d||null;refresh()}).catch(()=>{})}catch(e){}}
const testing=()=>!!window.HQ_ASK_TEST;
const canClaude=()=>testing()?!!window.HQ_ASK_FAKE:!!SAMPLE;
async function ask(kind,input){if(testing()){if(!window.HQ_ASK_FAKE)throw{code:'unavailable'};return window.HQ_ASK_FAKE(kind,input)}
  if(!SAMPLE)throw{code:'unavailable'};return SAMPLE.json(input,{modelTier:'quick'})}

function fresh(){return{v:1,on:1,n:0,got1:0,helped:0,self:0,words:{},log:[]}}
function norm(q){const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);if(!obj(q))return fresh();const n=v=>{const x=+v;return Number.isFinite(x)&&x>0?Math.round(x):0};
  q.on=q.on===0?0:1;for(const k of['n','got1','helped','self'])q[k]=n(q[k]);
  if(!obj(q.words))q.words={};const ws=Object.keys(q.words).filter(k=>/^[a-z][a-z'-]{0,29}$/.test(k)).sort((a,b)=>n(q.words[b])-n(q.words[a])).slice(0,60),w2={};ws.forEach(k=>w2[k]=n(q.words[k]));q.words=w2;
  q.log=(Array.isArray(q.log)?q.log:[]).filter(obj).map(x=>({d:n(x.d),sub:String(x.sub||'').slice(0,12),q:String(x.q||'').slice(0,120),said:String(x.said||'').slice(0,200),v:['got','close','help','self'].includes(x.v)?x.v:'self',t:n(x.t)})).slice(-40);
  q.v=1;return q}
function wal(){if(!O.wallet)return null;let w=null;try{w=O.wallet()}catch(e){}return w||null}
function put(w){try{if(O.save)O.save(w)}catch(e){}}
function peek(){const w=wal();return w&&w.qask?norm(w.qask):fresh()}
function on(){return peek().on!==0}
function set(v){const w=wal();if(!w)return;w.qask=norm(w.qask);w.qask.on=v?1:0;put(w)}
function logWord(word){const w=wal();if(!w)return;w.qask=norm(w.qask);const k=word.toLowerCase();if(!/^[a-z][a-z'-]{0,29}$/.test(k))return;w.qask.words[k]=(w.qask.words[k]||0)+1;put(w)}
function logDone(o){const w=wal();if(!w)return;const q=w.qask=norm(w.qask);q.n++;if(o.v==='got'&&o.t===1)q.got1++;if(o.v==='help')q.helped++;if(o.v==='self')q.self++;
  q.log.push({d:Date.now(),sub:o.sub||'',q:String(o.q||'').slice(0,120),said:String(o.said||'').slice(0,200),v:o.v,t:o.t||0});if(q.log.length>40)q.log=q.log.slice(-40);put(w)}

const G={
  4:{title:'First: what is this question asking?',
     tell:'Tell me in your own words what it wants you to find or do. Don\'t answer it yet!',
     starts:['It wants me to find…','It asks which…','It wants me to figure out why…','It wants me to put…'],
     words:'Tap any word you don\'t know.'},
  6:{title:'Before you answer: what is it really asking?',
     tell:'In your own words, say what the question wants you to do. Name the key words too (like NOT, best, each, most likely). Don\'t answer it yet.',
     starts:['I need to figure out…','It\'s asking me to choose…','The key words are…','It wants the reason why…'],
     words:'Tap any word you\'re not sure about.'}};
const gw=()=>G[O.grade>=6?6:4];

function css(){if(document.getElementById('qaCss'))return;const s=document.createElement('style');s.id='qaCss';s.textContent=`
.qa-box{border:2px solid var(--yel,#ffc83d);background:var(--panel2,#1b3043);color:var(--ink,#eef4fb);border-radius:16px;padding:12px 14px;margin:0 0 12px}
.qa-box h4{margin:0 0 6px;font-size:19px;color:var(--yel,#ffc83d)}
.qa-q{font-size:20px;font-weight:700;line-height:1.5;margin:4px 0 2px}
.qa-w{all:unset;cursor:pointer;border-radius:6px;padding:0 2px;margin:0 -1px;border-bottom:2px dotted transparent}
.qa-w:hover,.qa-w:focus-visible{background:rgba(255,255,255,.14);border-bottom-color:var(--yel,#ffc83d);outline:none}
.qa-w.gl{border-bottom-color:var(--teal,#35c2b4)}
.qa-dim{color:var(--dim,#a8bccf);font-size:15px;margin:2px 0 8px}
.qa-mean{background:var(--panel,#152634);border:2px solid var(--teal,#35c2b4);border-radius:12px;padding:8px 12px;margin:6px 0 8px;font-size:17px}
.qa-tell{font-size:17px;margin:8px 0 6px}
.qa-starts{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
.qa-start{min-height:40px;border-radius:999px;border:2px solid var(--line,#2c4760);background:transparent;color:inherit;font:inherit;font-size:15px;padding:4px 12px;cursor:pointer}
.qa-in{width:100%;box-sizing:border-box;min-height:76px;border-radius:12px;border:2px solid var(--line,#2c4760);background:var(--bg,#0e1a24);color:var(--ink,#eef4fb);font:inherit;font-size:18px;padding:8px 10px;resize:vertical}
.qa-in:focus{outline:3px solid var(--yel,#ffc83d);outline-offset:1px}
.qa-acts{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0;align-items:center}
.qa-acts .btn{min-height:46px}
.qa-mic.on{border-color:var(--red,#ff5a5f);color:var(--red,#ff5a5f)}
.qa-fb{margin:8px 0 0;font-size:17px;min-height:1px}
.qa-fb.ok{color:var(--grn,#5fd17a);font-weight:700}
.qa-fb.no{color:var(--yel,#ffc83d)}
.qa-model{background:var(--panel,#152634);border-left:4px solid var(--teal,#35c2b4);border-radius:8px;padding:8px 12px;margin:8px 0 0;font-size:17px}
.qa-done{border-style:dashed;padding:8px 12px}
.qa-done p{margin:0;font-size:15px;color:var(--dim,#a8bccf)}
.qa-done b{color:var(--grn,#5fd17a)}
.qa-hide{display:none!important}
.qf-wrap{margin:10px 0 0}
.qf-btn{min-height:42px;font-size:15px;opacity:.9}
.qf-pop{border:2px solid var(--org,#ff7a1a);background:var(--panel2,#1b3043);border-radius:14px;padding:10px 12px;margin:8px 0 0}
.qf-h{margin:0 0 8px;font-weight:700;font-size:17px}
.qf-why{display:grid;gap:6px;margin:0 0 8px}
.qf-r{min-height:46px;text-align:left;border-radius:12px;border:2px solid var(--line,#2c4760);background:var(--bg,#0e1a24);color:inherit;font:inherit;font-size:16px;padding:6px 12px;cursor:pointer}
.qf-r.on{border-color:var(--org,#ff7a1a);background:var(--panel,#152634);font-weight:700}
@media (max-width:560px){.qa-q{font-size:18px}.qa-box{padding:10px}}`;document.head.appendChild(s)}

function wordsHtml(q,look){q=String(q||'');if(look===false)return esc(q);let out='',last=0;const re=/[A-Za-z][A-Za-z'’-]*[A-Za-z]|[A-Za-z]/g;let m;
  while((m=re.exec(q))){out+=esc(q.slice(last,m.index));const w=m[0],bare=w.replace(/[’']s$/,''),g=O.find&&bare.length>2?O.find(bare):null;
    out+=`<button type="button" class="qa-w${g?' gl':''}" data-qaw="${esc(bare)}">${esc(w)}</button>`;last=m.index+w.length}
  return out+esc(q.slice(last))}

const LIVE=new Set();
function refresh(){LIVE.forEach(c=>{try{c.paintActs()}catch(e){}})}

function gate(o){o=o||{};const host=o.host,hide=(o.hide||[]).filter(Boolean),done=r=>{try{if(o.onDone)o.onDone(r)}catch(e){}};
  const C={done:false,skip(){finish('test',0,'')}};
  if(!host||!o.q){done({v:'off',tries:0});C.done=true;return C}
  if(!O.wallet||!on()){done({v:'off',tries:0});C.done=true;return C} // no wallet = a page that never set this up (Parent HQ)
  if(navigator.webdriver&&!testing()){done({v:'test',tries:0});C.done=true;return C}
  lastSaid='';hook();css();const g=gw();let tries=0,busy=false,listening=false,said='',lastFb='';
  hide.forEach(e=>e.classList.add('qa-hide'));
  const box=document.createElement('div');box.className='qa-box';box.id='qaBox';box.setAttribute('data-qa','ask');box.setAttribute('role','group');box.setAttribute('aria-label',g.title);
  box.innerHTML=`<h4>🧭 ${esc(g.title)}</h4>
    <div class="qa-q" id="qaQ">${wordsHtml(o.q,o.words)}</div>
    ${o.words===false?'':`<p class="qa-dim">${esc(g.words)}${O.find?' Words with a <span style="border-bottom:2px dotted var(--teal,#35c2b4)">green dotted line</span> are in the Glossary.':''}</p>`}
    <div class="qa-mean" id="qaMean" hidden></div>
    <p class="qa-tell">${esc(g.tell)}</p>
    <div class="qa-starts">${g.starts.map(s=>`<button type="button" class="qa-start" data-qas="${esc(s.replace('…',''))}">${esc(s)}</button>`).join('')}</div>
    <textarea class="qa-in" id="qaIn" rows="2" maxlength="300" aria-label="What is the question asking? Your own words" placeholder="It wants me to…"></textarea>
    <div class="qa-acts" id="qaActs"></div>
    <div class="qa-fb" id="qaFb" role="status" aria-live="polite"></div>
    <div id="qaModel"></div>`;
  host.insertBefore(box,o.before&&o.before.parentNode===host?o.before:host.firstChild);
  const $=s=>box.querySelector(s),inp=$('#qaIn');
  function paintActs(){if(C.done)return;const cl=canClaude();
    $('#qaActs').innerHTML=(DICT||testing()&&window.HQ_ASK_MIC?`<button type="button" class="btn qa-mic${listening?' on':''}" data-qa-act="mic">${listening?'⏹ Stop':'🎤 Say it'}</button>`:'')+
      `<button type="button" class="btn" data-qa-act="read">🔊 Read the question</button>`+
      (cl?`<button type="button" class="btn pri" data-qa-act="check">${busy?'Checking…':'Check my words ▶'}</button>`
         :`<button type="button" class="btn pri" data-qa-act="self">I said it out loud ▶</button>`);
    if(!cl&&!lastFb){$('#qaFb').className='qa-fb';$('#qaFb').textContent='Read the question out loud and say what it asks, to a grown-up or to yourself. Typing it helps too: a grown-up can read it later.'}}
  C.paintActs=paintActs;LIVE.add(C);paintActs();
  function fb(t,cls){lastFb=t;const f=$('#qaFb');f.className='qa-fb'+(cls?' '+cls:'');f.textContent=t}
  function finish(v,t,text){if(C.done)return;C.done=true;LIVE.delete(C);stopMic();
    lastSaid=text||'';if(v!=='test')logDone({v,t,sub:o.sub,q:o.q,said:text});
    hide.forEach(e=>e.classList.remove('qa-hide'));
    const msg={got:'You know what it\'s asking. Now answer it!',close:'Good thinking. Now answer it!',help:'Now you know what it\'s asking. Answer it!',self:'Now answer it!',test:''}[v]||'';
    box.className='qa-box qa-done';box.setAttribute('data-qa','done');box.setAttribute('data-qav',v);
    box.innerHTML=`<p>${v==='got'||v==='close'?'<b>✓</b> ':''}${text?`You said: “${esc(text)}”. `:''}${esc(msg)}</p>`;
    done({v,tries:t})}
  async function check(){if(busy||C.done)return;const text=inp.value.trim();
    if(text.split(/\s+/).filter(Boolean).length<3){fb('Say a little more: what does the question want you to find or do?','no');inp.focus();return}
    busy=true;paintActs();fb('Claude is reading your words…','');tries++;said=text;
    const lvl=O.grade>=6?'6th grader (about 11 years old)':'4th grader (about 9 years old, reads at about a 3rd-grade level)';
    const prompt=`You are a kind reading coach for a ${lvl}. The student must say, in their own words, what a quiz question is ASKING them to do, before they see the answer choices. They must NOT answer it. Judge only whether they understood the task.

Question${o.kind?` (${o.kind})`:''}: "${o.q}"${o.passage?`\nIt is about a reading passage called "${o.passage}".`:''}
Student's words: "${text}"
This is try ${tries} of 2.

Rules:
- "got_it": they name what they have to find, choose or do. Simple words, spelling mistakes and missing small details are fine.${O.grade>=6?' For this older student, a key word that changes the task (NOT, EXCEPT, best, most likely, each, in all, main idea, which paragraph) should be in their words if the question has one.':' For this young student, be generous: the main job is enough.'}
- "close": partly right, but they missed something that changes the task (for example the word NOT, "in all" versus "each", "why" versus "what", which character or part).
- "not_yet": off track, too vague to tell, or they just gave an answer instead of explaining the question.
- Never give, hint at, or rule out the answer to the question itself. Do not solve anything.
- "say": one or two short, warm sentences in simple words a ${O.grade>=6?'6th':'3rd'} grader can read. For got_it, say what they did well. For close or not_yet, ask ONE guiding question that points at what is missing (for example "What does the word 'each' tell you to find?"). If they answered instead of explaining, say "That sounds like an answer! First tell me what the question wants you to do."
- "model": one plain sentence that starts "It's asking me to" and restates the task without answering it.

Reply with JSON only: {"verdict":"got_it"|"close"|"not_yet","say":"...","model":"..."}`;
    let r=null;try{r=await ask('check',prompt)}catch(e){r=null;if(e&&e.code==='not_granted'){SAMPLE=null}}
    busy=false;if(C.done)return;
    if(!r||typeof r!=='object'||!r.verdict){tries=Math.max(0,tries-1);fb(canClaude()?'Claude couldn\'t check that just now. Try once more, or say it out loud to a grown-up.':'Claude can\'t check words right now. Read the question out loud and say what it asks, then tap "I said it".','no');
      if(!canClaude()){paintActs()}else{$('#qaActs').insertAdjacentHTML('beforeend','<button type="button" class="btn" data-qa-act="self">I said it out loud ▶</button>')}return}
    paintActs();
    const say=String(r.say||'').slice(0,300),model=String(r.model||'').slice(0,300);
    if(r.verdict==='got_it'){fb('✓ '+(say||'Yes! You\'ve got it.'),'ok');setTimeout(()=>finish('got',tries,text),1100);return}
    if(tries>=2){fb(say||'Almost.','no');$('#qaModel').innerHTML=`<div class="qa-model"><b>Here's one way to say it:</b> ${esc(model||'It\'s asking you to work out what the question wants before you answer.')}</div><div class="qa-acts"><button type="button" class="btn pri" data-qa-act="go">Got it. Show the answers ▶</button></div>`;
      const b=$('[data-qa-act="go"]');b.onclick=()=>finish(r.verdict==='close'?'close':'help',tries,text);try{b.focus()}catch(e){}return}
    fb(say||'Not quite. Read it again: what does it want you to find?','no');try{inp.focus()}catch(e){}}
  function stopMic(){if(listening&&DICT){try{DICT.stop()}catch(e){}}listening=false}
  function mic(){if(!DICT){return}if(listening){stopMic();paintActs();return}
    let p;try{p=DICT.start()}catch(e){p=Promise.reject(e)}
    listening=true;paintActs();
    try{DICT.onFinal(({text})=>{if(C.done||!text)return;inp.value=(inp.value.trim()+' '+text).trim()});DICT.onState(({state})=>{if(state==='idle'&&listening){listening=false;paintActs()}})}catch(e){}
    Promise.resolve(p).catch(e=>{listening=false;if(e&&e.code==='not_granted')DICT=null;paintActs()})}
  async function mean(word,btn){const m=$('#qaMean');m.hidden=false;logWord(word);
    const g=O.find?O.find(word):null;
    if(g){m.innerHTML=`<b>${esc(g.w)}</b>: ${esc(g.d)}`;return}
    const k=word.toLowerCase();if(MEAN[k]){m.innerHTML=`<b>${esc(word)}</b>: ${esc(MEAN[k])}`;return}
    if(!canClaude()){m.innerHTML=`<b>${esc(word)}</b>: this one isn't in the Glossary. Ask a grown-up what it means, or read the sentence again and guess from the words around it.`;return}
    m.textContent='Looking up “'+word+'”…';
    let r=null;try{r=await ask('word',`A ${O.grade>=6?'6th':'4th'} grader tapped the word "${word}" in this quiz question: "${o.q}". Explain what the word means here, in one short sentence a ${O.grade>=6?'6th':'3rd'} grader can read. Do not answer or hint at the question. Reply with JSON only: {"meaning":"..."}`)}catch(e){r=null}
    if(C.done)return;const t=r&&typeof r==='object'?String(r.meaning||'').slice(0,240):'';
    if(t){MEAN[k]=t;m.innerHTML=`<b>${esc(word)}</b>: ${esc(t)}`}else m.innerHTML=`<b>${esc(word)}</b>: I couldn't look that up just now. Ask a grown-up, or check the Glossary.`}
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!box.contains(b)||C.done)return;
    if(b.dataset.qaw){mean(b.dataset.qaw,b);return}
    if(b.dataset.qas!=null){const s=b.dataset.qas;if(!inp.value.trim().toLowerCase().startsWith(s.toLowerCase().trim()))inp.value=s+(inp.value.trim()?' '+inp.value.trim():' ');try{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length)}catch(x){}return}
    const a=b.dataset.qaAct;
    if(a==='check')check();
    else if(a==='self')finish('self',tries,inp.value.trim());
    else if(a==='read')say(o.q);
    else if(a==='mic')mic()});
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();e.stopPropagation();if(canClaude())check()}else e.stopPropagation()});
  return C}

function say(t){try{if(O.speak){O.speak(t);return}const S=window.speechSynthesis;if(!S)return;S.cancel();S.speak(new SpeechSynthesisUtterance(t))}catch(e){}}

function parentHtml(w){const q=w&&w.qask?norm(JSON.parse(JSON.stringify(w.qask))):fresh();
  const pct=q.n?Math.round(100*q.got1/q.n):0,words=Object.keys(q.words).slice(0,12);
  const tag={got:'✓ got it',close:'close',help:'needed help',self:'said out loud'};
  return`<div data-qa-parent="1"><p style="font-size:14px;margin:0 0 6px">Before the answers show, the question check asks for what the question is asking, in the kid's own words. On claude.ai Claude checks it; elsewhere the kid says it out loud.</p>
   <p style="font-size:14px;margin:0 0 6px">${q.n?`<b>${q.n}</b> questions checked · <b>${pct}%</b> explained right on the first try · <b>${q.helped}</b> needed the model sentence · <b>${q.self}</b> said out loud (not checked)`:'No checks yet.'}</p>
   ${words.length?`<p style="font-size:14px;margin:0 0 6px"><b>Words looked up most:</b> ${words.map(k=>esc(k)+(q.words[k]>1?' ('+q.words[k]+')':'')).join(', ')}</p>`:''}
   ${q.log.length?`<details><summary style="font-size:14px">Last ${Math.min(10,q.log.length)} explanations, in their own words</summary><ul style="font-size:14px;margin:6px 0 0;padding-left:18px">${q.log.slice(-10).reverse().map(x=>`<li><i>${esc(x.q)}</i><br>“${esc(x.said||'(nothing typed)')}” · ${tag[x.v]||x.v}</li>`).join('')}</ul></details>`:''}
   ${O.wallet?'':'<!--'}   <p style="margin:8px 0 0"><button type="button" class="btn" data-qa-switch="${q.on?0:1}">${q.on?'Turn the question check off':'Turn the question check on'}</button> <span style="font-size:13px;opacity:.8">It is ${q.on?'on':'off'} on this device.</span></p>${O.wallet?'':'-->'}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-qa-switch]');if(!b)return;set(b.dataset.qaSwitch==='1');const box=b.closest('[data-qa-parent]');if(box){const w=wal();box.outerHTML=parentHtml(w)}});


const WHY={wrong:'I got it wrong and I don\'t get why',mistake:'I think the question or the answer has a mistake',ask:'I don\'t get what the question is asking',other:'Something else'};
const WHY_P={wrong:'Got it wrong, doesn\'t get why',mistake:'Thinks the question or answer has a mistake',ask:'Didn\'t get what it was asking',other:'Something else'};
function fnorm(f){const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);if(!obj(f))f={};const s=(v,n)=>String(v==null?'':v).slice(0,n);
  f.list=(Array.isArray(f.list)?f.list:[]).filter(obj).map(x=>({id:s(x.id,24),d:Math.max(0,+x.d||0),sub:s(x.sub,12),teks:s(x.teks,16),where:s(x.where,80),q:s(x.q,400),
    c:(Array.isArray(x.c)?x.c:[]).slice(0,6).map(v=>s(v,160)),right:s(x.right,200),pick:s(x.pick,200),ok:x.ok===1||x.ok===0?x.ok:-1,said:s(x.said,200),
    why:WHY[x.why]?x.why:'other',note:s(x.note,300),seen:x.seen?1:0})).slice(-60);f.v=1;return f}
function flist(w){return w&&w.flags?fnorm(JSON.parse(JSON.stringify(w.flags))).list.slice().reverse():[]}
let lastSaid='';
function fbutton(host,ctx){if(!host)return null;css();const wrap=document.createElement('div');wrap.className='qf-wrap';
  wrap.innerHTML=`<button type="button" class="btn qf-btn" data-qf="open" aria-expanded="false">🚩 Flag this question</button><div class="qf-pop" hidden></div>`;host.appendChild(wrap);
  const pop=wrap.querySelector('.qf-pop'),btn=wrap.querySelector('[data-qf="open"]');let why='';
  function draw(){pop.innerHTML=`<p class="qf-h">What's up with this question? A grown-up will see it.</p>
    <div class="qf-why">${Object.keys(WHY).map(k=>`<button type="button" class="qf-r${why===k?' on':''}" data-qfw="${k}" aria-pressed="${why===k}">${esc(WHY[k])}</button>`).join('')}</div>
    <textarea class="qa-in qf-note" rows="2" maxlength="300" aria-label="Tell your grown-up more (you can skip this)" placeholder="Tell your grown-up more (you can skip this)"></textarea>
    <div class="qa-acts"><button type="button" class="btn pri" data-qf="send"${why?'':' disabled'}>Send to my grown-ups</button><button type="button" class="btn" data-qf="close">Never mind</button></div><p class="qa-fb" role="status"></p>`}
  wrap.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!wrap.contains(b))return;
    if(b.dataset.qf==='open'){if(!pop.hidden){pop.hidden=true;btn.setAttribute('aria-expanded','false');return}why='';draw();pop.hidden=false;btn.setAttribute('aria-expanded','true');return}
    if(b.dataset.qfw){why=b.dataset.qfw;const note=pop.querySelector('.qf-note').value;draw();pop.querySelector('.qf-note').value=note;return}
    if(b.dataset.qf==='close'){pop.hidden=true;btn.setAttribute('aria-expanded','false');return}
    if(b.dataset.qf==='send'&&why){let c={};try{c=ctx()||{}}catch(x){}const w=wal();if(!w)return;w.flags=fnorm(w.flags);
      w.flags.list.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),d:Date.now(),sub:c.sub,teks:c.teks,where:c.where,q:c.q,c:c.c||[],right:c.right,pick:c.pick,
        ok:c.ok===true?1:c.ok===false?0:-1,said:c.said!=null?c.said:lastSaid,why,note:pop.querySelector('.qf-note').value.trim(),seen:0});
      w.flags=fnorm(w.flags);put(w);
      pop.innerHTML='<p class="qa-fb ok">🚩 Sent! Your grown-ups will see this question in the Parent corner.</p>';btn.disabled=true;btn.textContent='🚩 Flagged';
      setTimeout(()=>{pop.hidden=true},2200)}});
  wrap.addEventListener('keydown',e=>e.stopPropagation());
  return wrap}
function fparentHtml(w){const L=flist(w);const nw=L.filter(x=>!x.seen).length;
  if(!L.length)return`<p style="font-size:14px;margin:0">No flagged questions. A 🚩 button on every question lets the kid mark one they got wrong and don't understand, or one they think has a mistake, with a note.</p>`;
  return`<div data-qf-parent="1"><p style="font-size:14px;margin:0 0 6px"><b>${nw}</b> new · ${L.length} in all (newest first).</p><ul style="list-style:none;padding:0;margin:0">${L.slice(0,15).map(x=>`<li data-qf-id="${esc(x.id)}" style="border-top:1px solid rgba(128,128,128,.35);padding:8px 0;font-size:14px${x.seen?';opacity:.65':''}">
    <b>${x.seen?'':'🆕 '}${esc(WHY_P[x.why])}</b> · ${esc(new Date(x.d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}${x.where?' · '+esc(x.where):''}<br>
    <i>${esc(x.q)}</i>${x.c.length?`<br>Choices: ${x.c.map(esc).join(' · ')}`:''}
    ${x.right?`<br>Right answer: <b>${esc(x.right)}</b>`:''}${x.pick?` · They picked: <b>${esc(x.pick)}</b>${x.ok===1?' (right)':x.ok===0?' (wrong)':''}`:x.ok===-1?' · Flagged before answering':''}
    ${x.said?`<br>What they said the question asks: “${esc(x.said)}”`:''}${x.note?`<br>Their note: “${esc(x.note)}”`:''}
    ${x.seen?'':`<br><button type="button" class="btn" data-qf-seen="${esc(x.id)}" style="margin-top:4px">Mark as looked at</button>`}</li>`).join('')}</ul></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-qf-seen]');if(!b)return;const w=wal();if(!w)return;w.flags=fnorm(w.flags);
  const f=w.flags.list.find(x=>x.id===b.dataset.qfSeen);if(f)f.seen=1;put(w);const box=b.closest('[data-qf-parent]');if(box)box.outerHTML=fparentHtml(w)});
window.HQ_FLAG={button:fbutton,parentHtml:fparentHtml,list:flist,norm:fnorm,WHY,WHY_P};
function init(o){O=Object.assign(O,o||{});hook();return api}
const api={init,on,set,gate,parentHtml,norm,hasWallet:()=>!!O.wallet,_live:LIVE};
window.HQ_ASK=api;
})();
