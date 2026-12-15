(function(){
'use strict';
const ST={};let raf=0,dirAt=0,dirKey='',on=false,active='',chkAt=0,quiet=0;
const SEL='button,a[href],input,select,textarea,summary,[tabindex]:not([tabindex="-1"])';
const down=b=>!!(b&&(b.pressed||b.value>.5));
function pads(){let ps=[];try{ps=navigator.getGamepads?Array.from(navigator.getGamepads()||[]):[]}catch(e){ps=[]}
  ps=ps.filter(p=>p&&p.connected!==false&&p.buttons);let woke=false;
  for(const p of ps){const k=p.index+'|'+p.id,s=ST[k]||(ST[k]={arm:[],prev:[],aarm:[],aprev:[],live:false,hold:false});let edge=false;
    for(let i=0;i<16&&i<p.buttons.length;i++){const d=down(p.buttons[i]);
      if(!d){if(s.prev[i]&&!s.arm[i])edge=true;s.arm[i]=true} /* let go of the button that was down at first sight: a real press */
      else if(s.arm[i]&&!s.prev[i])edge=true;
      s.prev[i]=d}
    const ax=p.axes||[];for(let i=0;i<2;i++){const v=+ax[i]||0;if(Math.abs(v)<.3)s.aarm[i]=true;const d=!!s.aarm[i]&&Math.abs(v)>.6;if(d&&!s.aprev[i]&&s.live)edge=true;s.aprev[i]=d}
    if(edge){if(!s.live){s.live=true;s.hold=down(p.buttons[0])||down(p.buttons[1]);woke=true}active=k}}
  return{ps:ps.filter(p=>ST[p.index+'|'+p.id].live),woke}}
function vis(el){if(!el||el.disabled||el.hidden)return false;if(el.offsetParent===null&&getComputedStyle(el).position!=='fixed')return false;
  const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cs=getComputedStyle(el);return cs.visibility!=='hidden'&&cs.pointerEvents!=='none'}
function scope(){const m=Array.from(document.querySelectorAll('[data-padscope],[aria-modal="true"],dialog[open]')).filter(vis);if(!m.length)return document;
  let best=m[0],bz=-1e9;for(const el of m){const z=parseInt(getComputedStyle(el).zIndex,10)||0;if(z>=bz){bz=z;best=el}}return best}
function list(){return Array.from(scope().querySelectorAll(SEL)).filter(vis)}
function first(bs){return bs.find(b=>b.matches('.as-k,.as-c,.choice,.qt-first'))||bs.find(b=>b.classList.contains('pri')&&!b.classList.contains('hidden'))||bs.find(b=>b.getBoundingClientRect().top>=0&&!b.closest('header'))||bs.find(b=>b.getBoundingClientRect().top>=0&&b.id!=='topBack')||bs[0]}
function ring(){if(!on){on=true;document.documentElement.classList.add('hq-pad');try{window.dispatchEvent(new Event('hq-pad'))}catch(e){}}}
function focus(el){try{el.focus({preventScroll:true})}catch(e){}try{el.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}}
function move(dx,dy){const bs=list();if(!bs.length)return;const a=document.activeElement;
  if(!a||!bs.includes(a)){focus(first(bs));return}
  const body=dy&&a.closest('[data-padbody]');
  if(body){const inb=bs.filter(b=>body.contains(b)),to=near(a,inb,0,dy);if(to){focus(to);return}
    if(dy>0){const g=body.closest('[data-padgroup]'),nx=g&&Array.from(g.querySelectorAll('[data-padnext]')).find(b=>bs.includes(b));if(nx){focus(nx);return}}}
  if(a.tagName==='INPUT'&&a.type==='range'&&dx){const st=+a.step||1,v=Math.max(+a.min,Math.min(+a.max,+a.value+dx*st));if(v!==+a.value){a.value=v;a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}))}return}
  const best=near(a,bs,dx,dy);
  if(best)focus(best);else window.scrollBy({top:dy*220,left:0})}
function near(a,bs,dx,dy){const ra=a.getBoundingClientRect(),ax=ra.left+ra.width/2,ay=ra.top+ra.height/2;let best=null,sc=1e9;
  for(const b of bs){if(b===a)continue;const r=b.getBoundingClientRect(),x=r.left+r.width/2-ax,y=r.top+r.height/2-ay,
    along=dx?(dx>0?r.left-ra.right:ra.left-r.right):(dy>0?r.top-ra.bottom:ra.top-r.bottom),
    lap=dx?Math.max(0,Math.min(r.bottom,ra.bottom)-Math.max(r.top,ra.top)):Math.max(0,Math.min(r.right,ra.right)-Math.max(r.left,ra.left));
    if(along<-4||(x*dx+y*dy)<=4)continue;const perp=lap>0?0:Math.abs(dx?y:x);const s=Math.max(0,along)+perp*2.4+(lap>0?0:300);if(s<sc){sc=s;best=b}}
  return best}
function press(){const a=document.activeElement,bs=list();if(!a||!bs.includes(a)){if(bs.length)focus(first(bs));return}
  if(a.tagName==='SELECT'){a.selectedIndex=(a.selectedIndex+1)%a.options.length;a.dispatchEvent(new Event('change',{bubbles:true}));return}
  if(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&!/^(checkbox|radio|button|submit)$/.test(a.type)))return; // typing needs a keyboard; the number pad has its own keys
  a.click()}
function tick(now){raf=requestAnimationFrame(tick);step(now)}
function keep(){const a=document.activeElement,sc=scope();
  if(a&&a!==document.body&&a!==document.documentElement&&a.isConnected&&vis(a)&&(sc===document||sc.contains(a)))return;
  const bs=list();if(bs.length){focus(first(bs));return true}}
function step(now){if(document.visibilityState==='hidden')return;const r=pads(),ps=r.ps;if(!ps.length)return;
  if(r.woke){ring();dirKey='wake';const a=document.activeElement,bs=list(),typing=a&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&!/^(range|checkbox|radio|button|submit)$/.test(a.type)));
    if(bs.length&&(!bs.includes(a)||typing))focus(first(bs));chkAt=now+120;return}
  if(on&&now>=chkAt){chkAt=now+120;if(keep())quiet=now+300}
  const p=ps.find(x=>x.index+'|'+x.id===active)||ps[0],s=ST[p.index+'|'+p.id],b=i=>!!s.arm[i]&&down(p.buttons[i]),ax=p.axes||[],av=i=>s.aarm[i]?+ax[i]||0:0;
  let dx=0,dy=0;if(b(14)||av(0)<-.6)dx=-1;else if(b(15)||av(0)>.6)dx=1;if(b(12)||av(1)<-.6)dy=-1;else if(b(13)||av(1)>.6)dy=1;
  const ok=b(0)||b(1);
  if(dx&&dy){if(dirKey[0]==='x')dy=0;else dx=0}
  const key=dx?'x'+dx:dy?'y'+dy:'';
  if(key){ring();if(dirKey==='wake'){/* the press that woke the pad is used up */}else if(key!==dirKey){dirKey=key;dirAt=now+380;move(dx,dy)}else if(now>=dirAt){dirAt=now+150;move(dx,dy)}}else dirKey='';
  if(ok){if(!s.hold){s.hold=true;ring();if(now>=quiet){press();chkAt=now+60}}}else s.hold=false}
function start(){if(!raf)raf=requestAnimationFrame(tick)}
window.addEventListener('gamepadconnected',start);
window.addEventListener('gamepaddisconnected',e=>{try{const p=e.gamepad;if(p){const k=p.index+'|'+p.id;delete ST[k];if(active===k)active=''}}catch(x){}});
try{if(navigator.getGamepads&&Array.from(navigator.getGamepads()||[]).some(Boolean))start()}catch(e){}
['pointerdown','touchstart'].forEach(t=>window.addEventListener(t,()=>{if(on){on=false;document.documentElement.classList.remove('hq-pad')}},{passive:true,capture:true}));
const st=document.createElement('style');st.textContent='html.hq-pad :focus{outline:4px solid var(--yel,#ffd60a)!important;outline-offset:3px!important}html.hq-pad{scroll-padding-top:var(--hq-top,96px);scroll-padding-bottom:24px}';document.head.appendChild(st);
window.HQ_PAD={get on(){return on},get active(){return active},start,move,press,list,scope,keep,step:t=>step(t==null?performance.now():t)};
})();
