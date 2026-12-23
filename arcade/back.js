(function(){
'use strict';
var ID=(document.currentScript&&document.currentScript.dataset.game)||'';
var HOLD=1.2,held=0,last=performance.now(),escDown=false,ring=null,btn=null,fade=0,gone=false;
try{var s=JSON.parse(localStorage.getItem('fa-night')||'{}');if(!s||typeof s!=='object'||Array.isArray(s))s={};
  if(typeof s.played!=='object'||!s.played||Array.isArray(s.played))s.played={};
  s.last=ID;s.played[ID]=(+s.played[ID]||0)+1;s.at=Date.now();localStorage.setItem('fa-night',JSON.stringify(s))}catch(e){}
function home(){if(gone)return;gone=true;try{if(held>=HOLD)sessionStorage.setItem('fa-held',String(Date.now()))}catch(e){}try{location.href='../index.html'}catch(e){}
  setTimeout(function again(){if(document.visibilityState!=='visible'){setTimeout(again,1000);return}gone=false;held=0;escDown=false;if(ring)ring.style.display='none';last=performance.now();requestAnimationFrame(loop)},2500)} /* still here: start again. The stamp tells the hall's front-door hold to wait for a release (Dec 15, 2026) */
var FONT='font:800 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;';
function make(){
  btn=document.createElement('button');btn.type='button';btn.id='faNightBack';btn.textContent='◀ Arcade';btn.setAttribute('aria-label','Back to the Family Arcade');
  btn.style.cssText='position:fixed;left:8px;bottom:8px;z-index:2147483600;min-height:34px;padding:8px 12px;border-radius:6px;border:2px solid rgba(255,214,120,.9);background:rgba(26,12,32,.82);color:#ffe7b0;cursor:pointer;opacity:.85;transition:opacity .4s;letter-spacing:.02em;'+FONT;
  btn.addEventListener('click',function(e){e.stopPropagation();home()});
  btn.addEventListener('keydown',function(e){e.stopPropagation()});
  ring=document.createElement('div');ring.id='faNightHold';ring.setAttribute('role','status');
  ring.style.cssText='position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483601;display:none;padding:10px 16px;border-radius:8px;background:rgba(26,12,32,.92);color:#ffe7b0;border:2px solid #ffd678;'+FONT+'font-size:16px;';
  document.body.appendChild(btn);document.body.appendChild(ring);
  ['mousemove','pointerdown','touchstart'].forEach(function(t){window.addEventListener(t,function(){fade=0;btn.style.opacity='.85'},{passive:true})});
}
window.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(gone){e.preventDefault();return}escDown=true},true); /* a repeating Esc must not stop the move */
window.addEventListener('keyup',function(e){if(e.key==='Escape')escDown=false},true);
window.addEventListener('blur',function(){escDown=false});
function loop(now){
  var dt=Math.min(.1,(now-last)/1000);last=now;
  var hold=escDown;
  try{var pads=navigator.getGamepads?navigator.getGamepads():[];for(var i=0;i<pads.length;i++){var p=pads[i];if(p&&p.connected&&p.buttons&&p.buttons[8]&&(p.buttons[8].pressed||p.buttons[8].value>.5))hold=true}}catch(e){}
  if(document.visibilityState!=='visible')hold=false;
  held=hold?held+dt:0;
  if(ring){if(held>.25){ring.style.display='block';ring.textContent='Back to the Arcade… '+Math.min(100,Math.round(held/HOLD*100))+'%'}else ring.style.display='none'}
  if(btn){fade+=dt;if(fade>4)btn.style.opacity='.35'}
  if(held>=HOLD){home();return}
  requestAnimationFrame(loop)}
function start(){make();requestAnimationFrame(loop)}
window.addEventListener('pageshow',function(e){if(!e.persisted||!gone)return;gone=false;held=0;escDown=false;last=performance.now();if(ring)ring.style.display='none';requestAnimationFrame(loop)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.__faNight={home:home,get held(){return held}};
})();
