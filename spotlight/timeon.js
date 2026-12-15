(function(){
'use strict';
if(window.HQ_TIME)return;
const IDLE=120000,TICK=5000,CHUNK=20,MIN=5,KEEP=120;
let subFn=null,last=0,lastTick=0,pend={},timer=null,skew=0;
const now=()=>Date.now()+skew;
function dayKey(t){const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function total(){let n=0;for(const k in pend)n+=pend[k];return n}
function showing(){return document.visibilityState!=='hidden'}
function touch(){const t=now();if(!last||t-last>IDLE)lastTick=t;last=t}
function listening(){try{return!!(window.speechSynthesis&&speechSynthesis.speaking&&!speechSynthesis.paused)}catch(e){return false}}
function tick(){const t=now();
  if(last&&showing()&&listening()&&t-last<=IDLE*5)last=Math.max(last,t-IDLE+TICK*2); // keeps the clock alive while the voice reads
  if(!last||!showing()||t-last>IDLE){lastTick=t;return}
  const dt=Math.min(TICK*2,Math.max(0,t-lastTick))/1000;lastTick=t;if(!dt)return;
  let s='hq';try{s=String((subFn&&subFn())||'hq')}catch(e){}
  pend[s]=(pend[s]||0)+dt;if(total()>=CHUNK)flush(true)}
function flush(force){const n=total();if(n<(force?1:MIN))return;
  try{if(!window.HQ||!HQ.wallet)return;const w=HQ.wallet();
    if(!w.time||typeof w.time!=='object'||Array.isArray(w.time))w.time={};
    const k=dayKey(now()),day=w.time[k]||(w.time[k]={});
    for(const s in pend){const v=Math.round(pend[s]);if(v>0)day[s]=Math.round(+day[s]||0)+v}
    const ks=Object.keys(w.time).sort();if(ks.length>KEEP)ks.slice(0,ks.length-KEEP).forEach(z=>delete w.time[z]);
    HQ.saveWallet(w);pend={}}catch(e){}}
function init(o){subFn=o&&o.sub||null;if(timer)return;
  ['pointerdown','keydown','touchstart','wheel'].forEach(ev=>window.addEventListener(ev,touch,{capture:true,passive:true}));
  window.addEventListener('scroll',touch,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{if(!showing()){tick();flush(false)}else lastTick=now()});
  window.addEventListener('pagehide',()=>{tick();flush(false)});
  lastTick=now();timer=setInterval(tick,TICK)}
function sum(time,days,end){const out={};if(!time||typeof time!=='object')return out;end=end||Date.now();
  for(let i=0;i<days;i++){const d=time[dayKey(end-i*864e5)];if(d)for(const s in d)out[s]=(out[s]||0)+(+d[s]||0)}return out}
function day(time,t){const d=time&&time[dayKey(t)];let n=0;if(d)for(const s in d)n+=+d[s]||0;return n}
window.HQ_TIME={init,flush:()=>flush(true),pure:{sum,day,dayKey},
  _advance(ms){const steps=Math.ceil(ms/TICK);for(let i=0;i<steps;i++){skew+=Math.min(TICK,ms-i*TICK);tick()}},
  _pending:()=>Object.assign({},pend)};
const me=document.currentScript,ds=me&&me.getAttribute('data-sub');
if(ds)init({sub:()=>ds});
})();
