(function(){
'use strict';
const URL_=String(window.FA_SYNC_URL||'').trim();
const ME=document.currentScript;const MAIN=!!(ME&&ME.dataset&&ME.dataset.main);
const GAMES={
  stormhq:{main:'zhq-v1',keys:['zhq-v1','stormfacts-v1','sc-save','zhq-voice'],prefixes:[],word:'STORM',name:'Storm HQ',coin:'Storm Coins',color:'#ffc83d',bg:'#14202e'},
  spotlight:{main:'ahq-v1',keys:['ahq-v1','energy-detective-v1','pebble-atelier-v1','script-doctor-v1','world-tour-v1'],prefixes:['du-'],word:'STAR',name:'Spotlight HQ',coin:'Spotlight Gems',color:'#ffd166',bg:'#2a1030'}};
const HQKEY=(window.HQ&&HQ.KEY)||'';
const GAME=Object.keys(GAMES).find(g=>GAMES[g].main===HQKEY)||'';
const G=GAMES[GAME];
const META='fa-sync-'+GAME,BACKUP='fa-sync-backup-'+GAME,HOUSES=["Dad's house","Mom's house",'School','Somewhere else'];

function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lset(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
(function(){if(!G||ls(META)!=null)return;try{const o=JSON.parse(ls('fa-sync')||'null');if(o&&o.code&&String(o.code).toUpperCase().startsWith(G.word+'-'))lset(META,JSON.stringify(o))}catch(e){}})();
function meta(){try{const m=JSON.parse(ls(META));return m&&typeof m==='object'?m:{}}catch(e){return{}}}
function setMeta(p){const m=Object.assign(meta(),p);lset(META,JSON.stringify(m));return m}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)+'.'+s.length}

function collect(){const keys={};
  G.keys.forEach(k=>{const v=ls(k);if(v!=null)keys[k]=v});
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&G.prefixes.some(p=>k.startsWith(p)))keys[k]=localStorage.getItem(k)}}catch(e){}
  return{v:1,game:GAME,keys}}
function body(p){const o={};Object.keys(p.keys).sort().forEach(k=>o[k]=p.keys[k]);return JSON.stringify(o)}
function earned(p){try{const w=JSON.parse(p.keys[G.main]);return Math.max(0,+w.earned||0)}catch(e){return 0}}
function hasProgress(p){return earned(p)>0||Object.keys(p.keys).some(k=>k!==G.main&&k!=='zhq-voice')}
function applyPayload(p){if(!p||!p.keys)return false;let ok=true;
  for(const k in p.keys){if(G.keys.includes(k)||G.prefixes.some(x=>k.startsWith(x)))ok=lset(k,String(p.keys[k]))&&ok}
  return ok}

async function api(params,post){
  if(!URL_)throw new Error('off');
  const ctl=typeof AbortController!=='undefined'?new AbortController():null;const t=setTimeout(()=>ctl&&ctl.abort(),12000);
  try{let r;
    if(post)r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(params),signal:ctl&&ctl.signal});
    else r=await fetch(URL_+(URL_.includes('?')?'&':'?')+new URLSearchParams(params).toString(),{signal:ctl&&ctl.signal});
    const j=await r.json();return j}
  finally{clearTimeout(t)}}

function applyUnlocks(list){if(!Array.isArray(list)||!list.length)return[];const done=[];
  try{const w=JSON.parse(ls(G.main)||'{}');w.lessons=w.lessons||{};
    list.forEach(u=>{const t=u&&u.teks;if(!t)return;const x=w.lessons[t];if(x){x.locked=0;x.mustTeach=false;x.parentAt=Date.now();x.remote=(x.remote||0)+1}done.push(t)});
    lset(G.main,JSON.stringify(w))}catch(e){}
  return done}

function applyAnswers(list){if(!Array.isArray(list)||!list.length||!window.HQ_NOTEBOOK||typeof HQ_NOTEBOOK.answer!=='function')return[];const done=[];
  list.forEach(x=>{if(!x||!x.id)return;try{HQ_NOTEBOOK.answer(x.id,String(x.a||''));done.push('ans:'+x.id)}catch(e){}});return done}
let busy=false,lastSent='';
async function push(force){
  const m=meta();if(!m.code||busy)return;
  const p=collect(),b=body(p),h=hash(b);
  if(!force&&(h===m.hash||h===lastSent))return;
  busy=true;status('saving');
  let conflict=false;
  try{const r=await api({a:'put',code:m.code,game:GAME,hash:h,base:m.hash||'',house:m.house||'',payload:p,acks:m.acks||[]},true);
    if(r&&r.ok){setMeta({hash:h,upd:r.upd,acks:[],at:Date.now()});lastSent=h;status('ok')}
    else if(r&&r.err==='conflict')conflict=true;
    else if(r&&r.err==='code'){status('badcode')}else status('off')}
  catch(e){status('off')}
  finally{busy=false}
  // the Sheet changed at the other house since this device last synced: sort it out without losing either side
  if(conflict&&MAIN&&!push.retry){push.retry=1;try{if(await pull())location.reload()}finally{push.retry=0}}
  else if(conflict)status('off')}
function beacon(){const m=meta();if(!m.code||!URL_||!navigator.sendBeacon)return;
  const p=collect(),b=body(p),h=hash(b);if(h===m.hash||h===lastSent)return;
  try{if(navigator.sendBeacon(URL_,new Blob([JSON.stringify({a:'put',code:m.code,game:GAME,hash:h,base:m.hash||'',house:m.house||'',payload:p,acks:m.acks||[]})],{type:'text/plain'})))lastSent=h}catch(e){}}
  // meta is not updated here: if the Sheet refused it (changed elsewhere), the next visit sorts it out

async function pull(){
  const m=meta();if(!m.code)return false;status('saving');
  let r;try{r=await api({a:'get',code:m.code,game:GAME})}catch(e){status('off');return false}
  if(!r||!r.ok){status(r&&r.err==='code'?'badcode':'off');return false}
  let reload=false;
  const local=collect(),lh=hash(body(local));
  if(r.payload&&r.hash&&r.hash!==lh){
    const localChanged=lh!==m.hash&&hasProgress(local),remoteChanged=r.hash!==m.hash;
    let useRemote=remoteChanged&&!localChanged;
    if(remoteChanged&&localChanged){useRemote=earned(r.payload)>=earned(local);
      lset(BACKUP,JSON.stringify({at:Date.now(),kept:useRemote?'sheet':'device',payload:useRemote?local:r.payload}))}
    if(useRemote){if(applyPayload(r.payload)){setMeta({hash:r.hash,upd:r.upd});reload=true}} // remember the Sheet's hash: keys only this device has go up next visit (storing the merged hash made pages reload forever)
    else setMeta({hash:r.hash,upd:r.upd}); // seen the Sheet copy; this device's save goes up next
  }else if(r.hash===lh)setMeta({hash:lh,upd:r.upd});
  if(r.unlocks&&r.unlocks.length){const done=applyUnlocks(r.unlocks);if(done.length){setMeta({acks:(meta().acks||[]).concat(done)});reload=true}}
  if(r.answers&&r.answers.length){const done=applyAnswers(r.answers);if(done.length){setMeta({acks:(meta().acks||[]).concat(done)});reload=true}}
  status('ok');
  if(reload)return true;
  await push(false);return false}

let chip=null,st='';
const TXT={ok:'☁ Saved',saving:'☁ Saving…',off:'☁ Offline: saving here',badcode:'☁ Check your code',none:'☁ Player code'};
function status(s){st=s;if(chip){chip.textContent=TXT[s]||TXT.none;chip.dataset.state=s}}
function css(){if(document.getElementById('faSyncCss'))return;const s=document.createElement('style');s.id='faSyncCss';
  s.textContent=`#faChip{position:fixed;right:10px;bottom:10px;z-index:9997;background:${G.bg};color:#fff;border:2px solid ${G.color};border-radius:999px;padding:7px 12px;font:700 14px/1.2 system-ui,sans-serif;cursor:pointer;opacity:.92}
#faChip[data-state=off],#faChip[data-state=badcode]{border-color:#ff8a65}
#faLogin{position:fixed;inset:0;z-index:10000;background:rgba(5,8,14,.86);display:flex;align-items:center;justify-content:center;padding:16px}
#faLogin .box{background:${G.bg};color:#fff;border:3px solid ${G.color};border-radius:18px;max-width:420px;width:100%;padding:20px;font:16px/1.45 system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.5)}
#faLogin h2{margin:0 0 6px;font-size:24px;color:${G.color}}#faLogin p{margin:6px 0}
#faLogin input{width:100%;box-sizing:border-box;font:700 24px/1.2 ui-monospace,monospace;letter-spacing:2px;text-transform:uppercase;padding:10px;border-radius:10px;border:2px solid ${G.color};background:#0b1019;color:#fff;margin:8px 0}
#faLogin .houses{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}#faLogin .houses button{flex:1 1 45%}
#faLogin button{font:700 16px/1.2 system-ui,sans-serif;border-radius:10px;padding:10px 12px;border:2px solid ${G.color};background:transparent;color:#fff;cursor:pointer}
#faLogin button.go,#faLogin .houses button.on{background:${G.color};color:#111}
#faLogin .msg{min-height:1.4em;color:#ffb199;font-weight:700}#faLogin .skip{background:none;border:none;color:#bbb;text-decoration:underline;font-weight:400;padding:6px 0}`;
  document.head.appendChild(s)}
function makeChip(){css();chip=document.createElement('button');chip.id='faChip';chip.type='button';chip.onclick=()=>login(true);document.body.appendChild(chip);status(meta().code?(st||'ok'):'none')}
function login(manual){
  if(document.getElementById('faLogin'))return;css();const m=meta();
  const d=document.createElement('div');d.id='faLogin';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  let house=m.house||'';
  d.innerHTML=`<div class="box"><h2>${G.name}</h2>
   <p>${m.code?'You are signed in on this device. Your progress saves to the cloud, so it is there at both houses.':'Type your <b>player code</b> so your '+G.coin+' and progress follow you to every house.'}</p>
   <input id="faCode" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16" placeholder="CODE-1234" aria-label="Player code" value="${m.code?String(m.code).replace(/[^A-Z0-9-]/gi,''):''}">
   <p><b>Where are you playing?</b></p><div class="houses">${HOUSES.map(h=>`<button type="button" data-h="${h}" class="${h===house?'on':''}">${h}</button>`).join('')}</div>
   <div class="msg" id="faMsg" role="status" aria-live="polite"></div>
   <button type="button" class="go" id="faGo">${m.code?'Save':'Let\'s go'}</button>
   ${m.code?'<button type="button" id="faOut" style="margin-left:6px">Sign out of this device</button>':''}
   <div><button type="button" class="skip" id="faSkip">${m.code?'Close':'Not now (saves on this device only)'}</button></div></div>`;
  document.body.appendChild(d);
  const $=s=>d.querySelector(s),msg=t=>{$('#faMsg').textContent=t};
  d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{house=b.dataset.h;d.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x===b))});
  $('#faSkip').onclick=()=>{if(!m.code)setMeta({skip:Date.now()});d.remove()};
  if($('#faOut'))$('#faOut').onclick=()=>{setMeta({code:'',hash:'',upd:0});status('none');d.remove()};
  $('#faCode').addEventListener('keydown',e=>{if(e.key==='Enter')$('#faGo').click()});
  $('#faGo').onclick=async()=>{
    const code=$('#faCode').value.trim().toUpperCase().replace(/\s+/g,'');
    if(!/^[A-Z]+-?\d{3,6}$/.test(code)){msg('Codes look like WORD-1234. Ask Mom or Dad for yours.');return}
    if(!house){msg('Tap where you are playing.');return}
    if(code===m.code){setMeta({house});d.remove();push(true);return}
    msg('Checking…');let r;
    try{r=await api({a:'get',code,game:GAME})}catch(e){msg('No internet right now. Try again in a minute.');return}
    if(!r||!r.ok){msg(r&&r.err==='game'?'That code is for the other HQ.':'That code didn\'t work. Check the letters and numbers.');return}
    // first sign-in on this device: never throw away progress
    const local=collect();
    if(r.payload&&hasProgress(local)&&hash(body(local))!==r.hash){
      const keepSheet=earned(r.payload)>=earned(local);
      lset(BACKUP,JSON.stringify({at:Date.now(),kept:keepSheet?'sheet':'device',payload:keepSheet?local:r.payload}));
      if(keepSheet)applyPayload(r.payload)}
    else if(r.payload)applyPayload(r.payload);
    setMeta({code,house,skip:0,hash:r.hash||'',upd:r.upd||0});
    msg('Got it! Loading your progress…');await push(true);location.reload()};
  setTimeout(()=>{try{$('#faCode').focus()}catch(e){}},50)}

function start(){
  if(!URL_||!G)return;
  if(MAIN){makeChip();const m=meta();
    if(m.code)pull().then(rl=>{if(rl)location.reload()});
    else if(!m.skip)login(false)}
  setInterval(()=>{if(document.visibilityState!=='hidden')push(false)},20000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')beacon()});
  window.addEventListener('pagehide',beacon)}
window.FA_SYNC={on:!!URL_&&!!G,game:GAME,collect,hash:p=>hash(body(p)),push,pull,meta,login,GAMES};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
