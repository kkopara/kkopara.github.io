/* Family website only (Dec 13, 2026): a small way back to the front door ("Who's playing?") from Storm HQ, Spotlight HQ and Parent HQ.
   publish.py adds this to each HQ page. It sits at the very end of the page, so it never covers the HQ's own buttons. */
(function(){
'use strict';
function add(){if(document.getElementById('faDoor'))return;var w=document.createElement('p');w.style.cssText='text-align:center;margin:26px 0 76px;padding:0 12px';
  var a=document.createElement('a');a.id='faDoor';a.href='../';a.textContent='◀ Who\u2019s playing';a.setAttribute('aria-label','Back to the front door');
  a.style.cssText='display:inline-block;min-height:40px;padding:10px 16px;border-radius:8px;border:2px solid currentColor;color:inherit;opacity:.85;text-decoration:none;font:800 15px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif';
  w.appendChild(a);document.body.appendChild(w)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();
