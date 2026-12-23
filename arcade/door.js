/* Family website only (Dec 13, 2026): ties the Family Arcade to the front door ("Who's playing?").
   publish.py adds this to /arcade/index.html (with the link back) and to each arcade game (data-guard: check only).
   The arcade is for the grown-ups and guests: without one of their doors open in this tab, go back to the front door.
   This is a convenience, not security. */
(function(){
'use strict';
var me=document.currentScript,guardOnly=!!(me&&me.dataset.guard!==undefined),door=guardOnly?'../../':'../';
function ok(){var who=null;try{who=sessionStorage.getItem('fa-who')}catch(e){who='mom'}return who==='mom'||who==='dad'||who==='guest'}
function check(){if(ok())return true;try{location.replace(door)}catch(e){}return false}
if(!check())return;
window.addEventListener('pageshow',function(e){if(e.persisted)check()});
if(guardOnly)return;
var HOLD=1.2,armed={},held={},last=performance.now(),escT=0,escDown=false,gone=false,ring=null,born=performance.now(),seen={},watch=0;
function add(){var a=document.createElement('a');a.id='faDoor';a.href=door;a.textContent='\u2190 Front door';a.title='Hold − / Select (Esc on a keyboard) to go back to the front door';a.setAttribute('aria-label','Back to the front door. On a controller, hold minus or Select.');
  a.style.cssText='display:inline-block;margin:8px 0 0 8px;min-height:44px;padding:12px 16px;border-radius:999px;border:1px solid #2A211B;background:#FBF7F1;color:#2A211B;text-decoration:none;font:600 clamp(15px,1.1vw,40px)/1.2 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 2px 10px rgba(42,33,27,.18)'; /* the house's Editorial look (Dec 15, 2026) */
  document.body.insertBefore(a,document.body.firstChild);
  var bar=document.querySelector('.bar');if(bar){var s=document.createElement('span');s.id='faDoorHint';s.innerHTML='Here: <b>hold − / Select</b> (or Esc) for the front door';bar.appendChild(s);
    var st=document.createElement('style');st.textContent='@media(max-width:600px){#faDoorHint{display:none}}';document.head.appendChild(st)} /* phones use the ◀ link */
  ring=document.createElement('div');ring.id='faDoorHold';ring.setAttribute('aria-hidden','true'); /* the link's label explains the hold; no running count read aloud */
  ring.style.cssText='position:fixed;left:50%;top:'+(innerWidth<600?'64px':'18px')+';transform:translateX(-50%);z-index:2147483601;display:none;min-width:12em;padding:.6em 1em .7em;border-radius:6px;background:#FBF7F1;color:#2A211B;border:1px solid #2A211B;box-shadow:0 8px 24px rgba(42,33,27,.25);font:600 clamp(16px,1.25vw,44px)/1.1 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;white-space:nowrap;text-align:center;font-variant-numeric:tabular-nums';
  var rt=document.createElement('div');ring.appendChild(rt);var tr=document.createElement('div');tr.style.cssText='margin-top:.45em;height:.35em;border-radius:.2em;background:rgba(180,89,58,.2);overflow:hidden';
  var rb=document.createElement('div');rb.style.cssText='height:100%;width:0;background:#B4593A';tr.appendChild(rb);ring.appendChild(tr);ring._t=rt;ring._b=rb; /* a bar that fills, the same as the grown-ups' room */
  document.body.appendChild(ring)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
/* ticket 61 (Dec 14, 2026): a controller or keyboard can reach the front door from the hall too.
   Hold − / Select (button 8) or Esc for 1.2 s, the same as leaving a game, with the same ring (critics, Dec 15, 2026). A pad counts only after a press (ghost-pad rule),
   A Select already held when the hall opens must be let go first, but only when a game just sent us here by a hold
   (back.js leaves a stamp); otherwise a pad's first press may be its Select (the browser hides a pad until it presses). */
var fromHold=false;try{var hs=+sessionStorage.getItem('fa-held')||0;fromHold=Date.now()-hs<10000;sessionStorage.removeItem('fa-held')}catch(e){}
function vid(id){var m=/Vendor:\s*([0-9a-f]{4}).*Product:\s*([0-9a-f]{4})/i.exec(id||'')||/^([0-9a-f]{4})-([0-9a-f]{4})-/i.exec(id||'');return m?(m[1]+m[2]).toLowerCase():''}
function leave(){if(gone)return;gone=true;try{location.href=door}catch(e){}
  watch=setTimeout(function again(){if(document.visibilityState!=='visible'){watch=setTimeout(again,1000);return}for(var k in seen)armed[k]=false;gone=false;escDown=false;escT=0;held={};if(ring)ring.style.display='none';last=performance.now();requestAnimationFrame(poll)},2500)} /* still here (the move was stopped): start again */
function poll(now){var dt=Math.min(.1,(now-last)/1000);last=now;var pads=[];
  try{pads=Array.prototype.filter.call(navigator.getGamepads?navigator.getGamepads():[],function(p){return p&&p.connected})}catch(e){}
  var here={};
  pads.forEach(function(p){var key=p.index+'|'+p.id;here[key]=1;
    if(p.mapping!=='standard'){var v=vid(p.id);if(v&&pads.some(function(q){return q!==p&&q.mapping==='standard'&&vid(q.id)===v}))return} // one controller listed twice
    var b=p.buttons[8],down=!!(b&&(b.pressed||b.value>.5)),wait=fromHold&&performance.now()-born<1500;
    /* right after a game's hold, nothing arms for 1.5 s: a Select still held from the game (or one the browser shows a frame late) must be let go after that (Dec 15, 2026) */
    if(!seen[key]){seen[key]=1;if(!wait)armed[key]=true}
    if(!down){if(!wait)armed[key]=true;held[key]=0;return}
    if(!armed[key])return;
    held[key]=(held[key]||0)+dt});
  for(var k in seen)if(!here[k]){delete held[k];armed[k]=false} // unplugged: when it comes back, it must let go first
  if(escDown)escT+=dt;
  var most=escT;for(var h in held)if(held[h]>most)most=held[h];
  if(document.visibilityState!=='visible')most=0;
  if(ring){if(most>.25){ring.style.display='block';var pc=Math.min(100,Math.round(most/HOLD*100));ring._t.textContent='Back to the front door\u2026 '+pc+'%';ring._b.style.width=pc+'%'}else ring.style.display='none'}
  if(most>=HOLD)leave();
  if(!gone)requestAnimationFrame(poll)}
requestAnimationFrame(poll);
/* back from the front door with the browser's Back button: the page comes back from cache, so start again */
window.addEventListener('pageshow',function(e){if(!e.persisted||!ok())return;clearTimeout(watch);var was=gone;gone=false;armed={};held={};seen={};fromHold=false;escDown=false;escT=0;last=performance.now();if(ring)ring.style.display='none';if(was)requestAnimationFrame(poll)});
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(gone){e.preventDefault();return}if(!e.repeat){escDown=true;escT=0}}); /* a repeating Esc must not stop the move */
document.addEventListener('keyup',function(e){if(e.key==='Escape'){escDown=false;escT=0}});
window.addEventListener('blur',function(){escDown=false;escT=0});
})();
