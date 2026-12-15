(function(){
'use strict';
if(window.SV)return;
const KEY='zhq-voice',syn=window.speechSynthesis||null,Utt=window.SpeechSynthesisUtterance||null;
const DEF={voice:'',vol:0.6,rate:0.95};
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));return Object.assign({},DEF,s&&typeof s==='object'?s:{})}catch(e){return Object.assign({},DEF)}}
function store(){try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}}
let cfg=load();
const PREFER=[/natural/i,/neural/i,/google us english/i,/samantha/i,/ari\x61/i,/jenny/i,/ava/i,/allison/i,/google uk english female/i,/zira/i];
function voices(){try{return syn?syn.getVoices().filter(v=>/^en(-|_|$)/i.test(v.lang)):[]}catch(e){return[]}}
function pickVoice(){const vs=voices();if(!vs.length)return null;
  if(cfg.voice){const v=vs.find(x=>x.name===cfg.voice);if(v)return v}
  for(const re of PREFER){const v=vs.find(x=>re.test(x.name));if(v)return v}
  return vs.find(v=>/en-us/i.test(v.lang))||vs[0]}
function label(v){return v.name.replace(/^(Microsoft|Google|Apple)\s+/,'').replace(/\s*-\s*English.*$/,'').replace(/\s*\(.*\)$/,'')+(/en-gb/i.test(v.lang)?' (UK)':/en-au/i.test(v.lang)?' (Australia)':/en-in/i.test(v.lang)?' (India)':'')}
function chunks(t){return String(t||'').replace(/\s+/g,' ').match(/[^.!?]+[.!?]*["')\]]*\s*/g)||[]}
let parts=[],idx=0,state='idle',run=0;
function speakFrom(i){
  if(!syn||!Utt)return;run++;const my=run;
  try{syn.cancel()}catch(e){}
  if(i>=parts.length){finish();return}
  idx=i;state='playing';paint();
  const u=new Utt(parts[i].trim());const v=pickVoice();if(v){u.voice=v;u.lang=v.lang}
  u.volume=cfg.vol;u.rate=cfg.rate;
  u.onend=()=>{if(my!==run||state!=='playing')return;speakFrom(i+1)};
  u.onerror=()=>{if(my!==run||state!=='playing')return;speakFrom(i+1)};
  try{syn.speak(u)}catch(e){finish()}}
function say(text){parts=chunks(text).filter(s=>s.trim());if(!parts.length)return;bar();speakFrom(0)}
function pause(){if(state!=='playing')return;state='paused';run++;try{syn&&syn.cancel()}catch(e){}paint()}
function resume(){if(state!=='paused')return;speakFrom(idx)}
function toggle(){state==='playing'?pause():resume()}
function stop(){run++;state='idle';parts=[];idx=0;try{syn&&syn.cancel()}catch(e){}paint()}
function finish(){state='idle';paint()}
const css=`#svBar{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:10050;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;
 max-width:calc(100vw - 24px);padding:10px 12px;border-radius:16px;background:#0e1822;border:2px solid #ffc83d;color:#eef4fb;box-shadow:0 10px 30px rgba(0,0,0,.55);font:600 15px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif}
#svBar[hidden]{display:none}#svBar *{box-sizing:border-box}
#svBar button{font:inherit;font-weight:800;color:inherit;min-height:44px;min-width:44px;padding:6px 12px;border-radius:12px;border:2px solid #2c4760;background:#1b3043;cursor:pointer}
#svBar button:focus-visible,#svBar select:focus-visible,#svBar input:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}
#svBar .pp{background:#ffc83d;border-color:#ffc83d;color:#2a1a00;min-width:112px}
#svBar label{display:flex;align-items:center;gap:6px}#svBar input[type=range]{width:96px;accent-color:#ffc83d}
#svBar select{font:inherit;min-height:44px;max-width:190px;border-radius:12px;border:2px solid #2c4760;background:#1b3043;color:#eef4fb;padding:4px 8px}
body.sv-on{padding-bottom:132px}
#svBar .st{color:#a8bccf;font-size:13px;min-width:70px;text-align:center}`;
function bar(){
  let b=document.getElementById('svBar');if(b)return b;
  if(!document.getElementById('svCss')){const s=document.createElement('style');s.id='svCss';s.textContent=css;document.head.appendChild(s)}
  b=document.createElement('div');b.id='svBar';b.hidden=true;b.setAttribute('role','region');b.setAttribute('aria-label','Read aloud player');
  b.innerHTML=`<button type="button" class="pp" data-sv="pp">⏸ Pause</button><button type="button" data-sv="stop" aria-label="Stop reading">⏹ Stop</button>
   <label title="Volume">🔉<input type="range" min="0.1" max="1" step="0.1" data-sv="vol" aria-label="Volume"></label>
   <label title="Speed">🐢<input type="range" min="0.6" max="1.4" step="0.05" data-sv="rate" aria-label="Reading speed">🐇</label>
   <select data-sv="voice" aria-label="Voice"></select><span class="st" data-sv="st" aria-live="polite"></span>`;
  b.addEventListener('click',e=>e.stopPropagation());
  b.querySelector('[data-sv="pp"]').onclick=toggle;b.querySelector('[data-sv="stop"]').onclick=stop;
  const vol=b.querySelector('[data-sv="vol"]'),rate=b.querySelector('[data-sv="rate"]'),sel=b.querySelector('[data-sv="voice"]');
  vol.value=cfg.vol;rate.value=cfg.rate;
  vol.oninput=()=>{cfg.vol=+vol.value;store()};vol.onchange=()=>{if(state==='playing')speakFrom(idx)};
  rate.oninput=()=>{cfg.rate=+rate.value;store()};rate.onchange=()=>{if(window.HQ_PREFS)HQ_PREFS.set('rate',+rate.value);if(state==='playing')speakFrom(idx)}; // Build 3: the speed is one setting, saved with the progress
  sel.onchange=()=>{cfg.voice=sel.value;store();if(state==='playing')speakFrom(idx)};
  document.body.appendChild(b);fillVoices();return b}
function fillVoices(){const b=document.getElementById('svBar');if(!b)return;const sel=b.querySelector('[data-sv="voice"]');const vs=voices(),cur=pickVoice();
  sel.innerHTML=vs.length?vs.map(v=>`<option value="${v.name.replace(/"/g,'&quot;')}"${cur&&v.name===cur.name?' selected':''}>${label(v).replace(/</g,'&lt;')}</option>`).join(''):'<option value="">Default voice</option>';
  sel.disabled=vs.length<2}
if(syn){try{syn.addEventListener?syn.addEventListener('voiceschanged',fillVoices):(syn.onvoiceschanged=fillVoices)}catch(e){}}
function paint(){const b=document.getElementById('svBar');if(!b)return;b.hidden=state==='idle';document.body.classList.toggle('sv-on',state!=='idle');
  b.querySelector('[data-sv="pp"]').textContent=state==='paused'?'▶ Resume':'⏸ Pause';
  b.querySelector('[data-sv="st"]').textContent=state==='idle'?'':(state==='paused'?'Paused · ':'')+(idx+1)+' of '+parts.length}
document.addEventListener('keydown',e=>{if(state==='idle')return;if(e.key==='Escape'&&!document.getElementById('fgWrap')){stop()}});
window.addEventListener('pagehide',stop);
window.SV={say,pause,resume,stop,toggle,voices,setVoice:n=>{cfg.voice=n;store();fillVoices()},setVol:v=>{cfg.vol=+v;store()},setRate:v=>{v=+v;if(!(v>=0.6&&v<=1.4)||v===cfg.rate)return;cfg.rate=v;store();const b=document.getElementById('svBar'),r=b&&b.querySelector('[data-sv="rate"]');if(r)r.value=v},get state(){return state},get idx(){return idx},get parts(){return parts.slice()},get cfg(){return Object.assign({},cfg)},ok:!!(syn&&Utt)};
})();
