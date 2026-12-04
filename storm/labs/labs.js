(function(){
'use strict';
window.HQ_LABS=window.HQ_LABS||{};
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GOAL_PAY=25,CLEAR_PAY=40;
let cur=null;
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function progress(id){const w=HQ.wallet();const p=(w.labs&&w.labs[id])||{goals:[]};return{goals:Array.isArray(p.goals)?p.goals.slice():[]}}
function done(m){const D=window.HQ_LAB_DATA[m.lab];return D?progress(m.id).goals.filter(g=>D.goals.some(x=>x.id===g)).length:0}
function total(m){const D=window.HQ_LAB_DATA[m.lab];return D?D.goals.length:0}
function makeCanvas(host){
  const c=document.createElement('canvas');c.className='labcv';host.appendChild(c);const ctx=c.getContext('2d');const V={W:800,H:480,s:1};
  function fit(){const w=Math.max(280,host.clientWidth||800),h=Math.round(w*0.6),dpr=Math.min(2,window.devicePixelRatio||1);
    c.style.width=w+'px';c.style.height=h+'px';c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);V.s=w/800;ctx.setTransform(V.s*dpr,0,0,V.s*dpr,0,0)}
  fit();const ro=window.ResizeObserver?new ResizeObserver(fit):null;if(ro)ro.observe(host);
  function pt(e){const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*800/r.width,y:(e.clientY-r.top)*480/r.height}}
  return{c,ctx,W:800,H:480,pt,off(){if(ro)ro.disconnect()}}}
function loop(fn){let last=performance.now(),on=true,id=0;
  function f(t){if(!on)return;const dt=Math.min(0.05,Math.max(0,(t-last)/1000));last=t;try{fn(dt)}catch(e){on=false;throw e}id=requestAnimationFrame(f)}
  id=requestAnimationFrame(f);return()=>{on=false;cancelAnimationFrame(id)}}
function open(m,env){
  stop();const D=window.HQ_LAB_DATA[m.lab],L=window.HQ_LABS[m.lab];if(!D||!L)return false;
  const host=env.root;
  host.innerHTML=`<h2 id="labTitle" style="margin-top:4px">${esc(m.name)}</h2><p class="dim" style="margin:4px 0 0">${esc(m.blurb)}</p>
   <div class="labgrid"><div><div class="labstage" id="labStage"></div><div class="labstat" id="labStat" role="status" aria-live="polite"></div><div class="labctl" id="labCtl"></div></div>
   <aside class="labside"><div class="panel" style="margin-top:0"><h3>Lab goals</h3><ul class="goals" id="labGoals"></ul><p class="dim" style="font-size:14px;margin:6px 0 0">Each goal pays ${GOAL_PAY} coins the first time. Finish them all for a ${CLEAR_PAY}-coin bonus.</p></div>
    <div class="panel"><h3>How it works</h3><ol class="labhow">${D.how.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
     <div class="tools"><button class="btn" id="labSay">🔊 Read it to me</button><button class="btn pri" id="labQuiz">Lab check: 5 questions</button></div></div></aside></div>`;
  const $=s=>host.querySelector(s);
  const paint=()=>{const g=progress(m.id).goals;$('#labGoals').innerHTML=D.goals.map(x=>`<li class="${g.includes(x.id)?'on':''}" data-goal="${esc(x.id)}"><span class="ck" aria-hidden="true">${g.includes(x.id)?'✓':''}</span>${esc(x.t)}${g.includes(x.id)?'<span class="sr"> (done)</span>':''}</li>`).join('')};
  paint();
  $('#labSay').onclick=()=>env.speak(m.name+'. '+D.tip+' '+D.how.join(' '));
  $('#labQuiz').onclick=()=>env.startMission(m.id+'Q');
  const stage=$('#labStage'),ctl=$('#labCtl'),stat=$('#labStat');
  const cv=makeCanvas(stage);const stops=[()=>cv.off()];
  function say(t){stat.textContent=t||''}
  say(D.tip);
  function goal(id){if(!D.goals.some(x=>x.id===id))return false;const w=HQ.wallet();w.labs=w.labs||{};const p=w.labs[m.id]||(w.labs[m.id]={goals:[]});if(p.goals.includes(id))return false;
    p.goals.push(id);HQ.saveWallet(w);let got=HQ.earn(GOAL_PAY,m.teks,m.id,'lab goal');
    if(D.goals.every(x=>p.goals.includes(x.id))){const w2=HQ.wallet();const r=w2.missions[m.id]||{plays:0,clears:0,best:0,lost:0,lastClear:''};r.plays++;r.clears++;r.best=3;r.lastClear=today();w2.missions[m.id]=r;HQ.saveWallet(w2);
      got+=HQ.earn(CLEAR_PAY,m.teks,m.id,'clear');HQ.pop(got,m.teks,'Every lab goal done!')}
    else HQ.pop(got,m.teks,'Lab goal done!');
    paint();env.renderTop();const li=host.querySelector(`[data-goal="${id}"]`);if(li){li.classList.add('flash');setTimeout(()=>li.classList.remove('flash'),1200)}
    return true}
  function group(label){const g=document.createElement('div');g.className='lgroup';if(label)g.innerHTML=`<span class="lglab">${esc(label)}</span>`;ctl.appendChild(g);return g}
  function button(g,label,fn,cls){const b=document.createElement('button');b.type='button';b.className='btn'+(cls?' '+cls:'');b.textContent=label;b.onclick=()=>fn(b);g.appendChild(b);return b}
  function slider(g,label,min,max,step,val,fn,fmt){const w=document.createElement('label');w.className='lslide';const id='ls'+Math.random().toString(36).slice(2,8);
    w.innerHTML=`<span>${esc(label)}: <b id="${id}">${fmt?fmt(val):val}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${esc(label)}">`;
    const inp=w.querySelector('input');inp.oninput=()=>{w.querySelector('b').textContent=fmt?fmt(+inp.value):inp.value;fn(+inp.value)};g.appendChild(w);return inp}
  function choice(g,opts,val,fn){const bs=opts.map(o=>{const b=button(g,o.label,()=>{bs.forEach(x=>x.classList.toggle('sel',x===b));b.setAttribute('aria-pressed','true');bs.forEach(x=>{if(x!==b)x.setAttribute('aria-pressed','false')});fn(o.v)},'chip');b.dataset.v=o.v;b.setAttribute('aria-pressed',o.v===val?'true':'false');if(o.v===val)b.classList.add('sel');return b});return bs}
  const kit={cv,ctx:cv.ctx,W:800,H:480,say,goal,group,button,slider,choice,loop:fn=>{const s=loop(fn);stops.push(s);return s},
    on:(ev,fn)=>{const h=e=>fn(cv.pt(e),e);cv.c.addEventListener(ev,h);stops.push(()=>cv.c.removeEventListener(ev,h))},has:id=>progress(m.id).goals.includes(id)};
  const api=L.mount(kit)||{};
  cur={m,api,stops};
  return true}
function stop(){if(!cur)return;try{cur.api.stop&&cur.api.stop()}catch(e){}cur.stops.forEach(f=>{try{f()}catch(e){}});cur=null}
function act(name,arg){return cur&&cur.api.act?cur.api.act(name,arg):undefined}
function quizMissions(){return(window.HQ_LAB_MISSIONS||[]).map(m=>({id:m.id+'Q',sub:'lab',teks:m.teks,kind:'sci',bank:'lab_'+m.lab,pay:20,hide:true,name:m.name+': Lab check',blurb:''}))}
function banks(){const out={};for(const k in window.HQ_LAB_DATA)out['lab_'+k]=window.HQ_LAB_DATA[k].quiz;return out}
window.HQ_LABRUN={open,stop,act,done,total,progress,quizMissions,banks,get current(){return cur&&cur.m.id}};
})();
