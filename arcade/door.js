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
function add(){var a=document.createElement('a');a.id='faDoor';a.href=door;a.textContent='◀ Who\u2019s playing';a.setAttribute('aria-label','Back to the front door');
  a.style.cssText='display:inline-block;margin:8px 0 0 8px;min-height:36px;padding:9px 12px;border-radius:6px;border:2px solid rgba(255,214,120,.9);background:rgba(26,12,32,.82);color:#ffe7b0;text-decoration:none;font:800 14px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif';
  document.body.insertBefore(a,document.body.firstChild)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
