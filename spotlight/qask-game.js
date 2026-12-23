(function(){
  const me=document.currentScript,GAME=(me&&me.dataset.game)||'',SUB=(me&&me.dataset.sub)||'';
  const NAME={detective:'Energy Detective',atelier:"Pebble's Atelier",scriptdoctor:'The Script Doctor',worldtour:'World Tour'}[GAME]||'Game';
  const KEEP='.vis,.card-sort,.psg,.qa-box,#qaBox,.qf-wrap';
  let asking=null,host=null,done=new Set(),pend=false;
  const txt=el=>el?String(el.textContent||'').replace(/\s+/g,' ').trim():'';
  const clean=s=>String(s||'').replace(/^\d+\s*/,'').trim();
  function ready(){return !!(window.HQ&&window.HQ_ASK&&HQ_ASK.hasWallet&&HQ_ASK.hasWallet())}
  function init(){if(!window.HQ||!window.HQ_ASK||typeof HQ.wallet!=='function')return false;
    const speak=x=>{try{if(typeof window.say==='function')return window.say(x);const u=new SpeechSynthesisUtterance(x);speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
    HQ_ASK.init({grade:6,theme:'stage',speak,wallet:()=>HQ.wallet(),save:w=>HQ.saveWallet(w),find:()=>null});return true}
  function card(q){return q.closest('.qcard,.panel')||q.parentNode}
  function keyOf(h,q){const tag=h.querySelector('.cust,.qhead,.qtitle')||document.querySelector('.qtitle,.cust');
    const dots=document.querySelector('.dots .dot.cur'),i=dots?[...dots.parentNode.children].indexOf(dots):-1;
    return txt(tag)+'|'+i+'|'+txt(q)+'|'+(h.dataset.qid||'')}
  function flagCtx(h,q){return()=>{const cs=[...h.querySelectorAll('.choice')],answered=cs.some(b=>b.disabled);
    const right=h.querySelector('.choice.ok,.choice.right'),wrong=h.querySelector('.choice.no,.choice.wrong'),sort=h.querySelector('.card-sort');
    return{sub:SUB,teks:'',where:NAME,q:txt(q)+(sort?': '+txt(sort):''),c:cs.map(b=>clean(txt(b))),right:answered&&right?clean(txt(right)):'',
      pick:answered?clean(txt(wrong||right)):'',ok:answered?!wrong:null}}}
  function scan(){pend=false;if(!ready())return;const app=document.getElementById('app');if(!app)return;
    const q=app.querySelector('.qtext');if(!q){asking=null;host=null;return}
    const h=card(q);if(window.HQ_FLAG&&!h.querySelector('.qf-wrap'))try{HQ_FLAG.button(h,flagCtx(h,q))}catch(e){}
    const k=keyOf(h,q);if(done.has(k))return;
    if(asking===k&&h.querySelector('#qaBox'))return;
    if(!HQ_ASK.on()){done.add(k);return}
    // everything after the question in its card hides, except pictures, a sort card and a passage
    const hide=[q];let n=q.nextElementSibling;while(n){if(!n.matches(KEEP))hide.push(n);n=n.nextElementSibling}
    const sort=h.querySelector('.card-sort'),build=!!h.querySelector('.tiles');
    asking=k;host=h;
    HQ_ASK.gate({host:h,before:q,hide,q:txt(q)+(sort?': '+txt(sort):''),sub:SUB,kind:'question in '+NAME+(h.querySelector('.choice')?', multiple choice':''),
      passage:h.querySelector('.psg')?'the passage above':'',words:!build,
      onDone:()=>{done.add(k);if(asking===k){asking=null;host=null}
        const b=h.querySelector('.choice:not([disabled]),.evt,.tile:not([disabled])');if(b)try{b.focus({preventScroll:true})}catch(e){}}})}
  function soon(){if(pend)return;pend=true;Promise.resolve().then(scan)}
  function inBox(t){return !!(t&&t.closest&&t.closest('#qaBox,.qf-wrap,#readP'))} /* #readP reads the passage aloud */
  // taps inside the question card do nothing until the check is done (Leave sits outside the card)
  window.addEventListener('click',e=>{if(!asking||!host||!host.isConnected)return;const t=e.target;
    if(host.contains(t)&&!inBox(t)){e.preventDefault();e.stopImmediatePropagation()}},true);
  // number keys and Enter would pick a hidden answer or go on: stopped while the check is up, except inside the check
  window.addEventListener('keydown',e=>{if(!asking||!host||!host.isConnected)return;if(inBox(e.target))return;
    if(/^[0-9]$/.test(e.key)||e.key==='Enter'||e.key===' '){if(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;e.preventDefault();e.stopImmediatePropagation()}},true);
  // (typing in the check never reaches the game's own key handlers: qask.js stops those keys at its text box)
  function start(){if(!init())return;const app=document.getElementById('app');if(!app)return;
    new MutationObserver(soon).observe(app,{childList:true,subtree:true});soon()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  window.HQ_QGAME={state:()=>({asking,done:[...done]}),scan};
})();
