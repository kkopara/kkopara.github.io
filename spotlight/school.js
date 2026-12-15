(function(){
'use strict';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function key(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dateOf(k){const p=String(k||'').split('-').map(Number);return new Date(p[0]||2026,(p[1]||1)-1,p[2]||1,12)}
function plus(k,n){const d=dateOf(k);d.setDate(d.getDate()+n);return key(d)}
function okDay(k){return/^\d{4}-\d{2}-\d{2}$/.test(String(k||''))&&!isNaN(dateOf(k).getTime())}
function nice(k){try{return dateOf(k).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}catch(e){return k}}
const when=d=>{try{return new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return''}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

function fresh(){return{v:1,asg:[],pl:[],cm:[],res:[],lp:{},rx:[]}}
function norm(s){
  if(!s||typeof s!=='object'||Array.isArray(s))return fresh();
  for(const k of['asg','pl','cm','res','rx'])if(!Array.isArray(s[k]))s[k]=[];
  if(!s.lp||typeof s.lp!=='object'||Array.isArray(s.lp))s.lp={};
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
  const str=(o,k,max)=>{o[k]=o[k]==null?'':String(o[k]).slice(0,max||200)},num=(o,k)=>{o[k]=Math.max(0,+o[k]||0)};
  const item=a=>{str(a,'id',60);str(a,'ref',80);str(a,'name');str(a,'sub',20);str(a,'teks',40);a.k=a.k?String(a.k).slice(0,2):'m';num(a,'made');num(a,'at');
    a.st=a.st==='done'||a.st==='prog'?a.st:'new';if(a.bonus!=null)num(a,'bonus');
    a.base=obj(a.base)?{c:+a.base.c||0,p:+a.base.p||0}:{c:0,p:0}};
  s.asg=s.asg.filter(a=>obj(a)&&a.id&&a.ref);
  s.asg.forEach(a=>{item(a);str(a,'note',300);if(!okDay(a.due))a.due=key(new Date(a.made||Date.now()))});
  s.pl=s.pl.filter(p=>obj(p)&&p.id&&Array.isArray(p.steps));
  s.pl.forEach(p=>{p.steps=p.steps.filter(x=>obj(x)&&x.ref);p.steps.forEach(item);str(p,'id',60);str(p,'name',60);str(p,'note',300);num(p,'made');num(p,'at');if(p.bonus!=null)num(p,'bonus');
    if(!okDay(p.due))p.due=key(new Date(p.made||Date.now()))});
  s.cm=s.cm.filter(c=>obj(c)&&c.id);s.cm.forEach(c=>{str(c,'id',60);str(c,'text',600);str(c,'name');str(c,'sub',20);str(c,'ref',80);str(c,'k',2);num(c,'d');num(c,'read');str(c,'redo',60)});
  s.res=s.res.filter(obj);s.res.forEach(r=>{num(r,'d');num(r,'r');num(r,'n');r.st=Math.min(3,Math.max(0,Math.round(+r.st||0)));r.pct=r.pct==null||isNaN(+r.pct)?null:Math.round(+r.pct);str(r,'name');str(r,'sub',20);str(r,'ref',80);str(r,'k',2)});
  s.rx=s.rx.filter(x=>typeof x==='string');
  if(s.del!=null)s.del=(Array.isArray(s.del)?s.del:[]).filter(x=>typeof x==='string').map(x=>x.slice(0,60)).slice(-60);
  if(s.rxErr!=null)s.rxErr=(Array.isArray(s.rxErr)?s.rxErr:[]).filter(x=>obj(x)&&x.id).map(x=>({id:String(x.id).slice(0,60),why:String(x.why||'').slice(0,60)}));
  for(const k in s.lp)s.lp[k]=Math.max(0,+s.lp[k]||0);
  if(s.focus!=null){const f=s.focus;s.focus=obj(f)&&okDay(f.wk)?{wk:String(f.wk),ids:(Array.isArray(f.ids)?f.ids:[]).map(z=>String(z).slice(0,40)).slice(0,3),at:Math.max(0,+f.at||0)}:undefined;if(!s.focus)delete s.focus}
  s.v=1;return s}
function status(a,today){today=today||key();if(a.st==='done')return'done';if(a.due&&today>a.due&&!a.auto)return'late';return a.st==='prog'?'prog':'new'}
function plStatus(p,today){today=today||key();const n=p.steps.filter(x=>x.st==='done').length;
  if(p.steps.length&&n===p.steps.length)return'done';if(p.due&&today>p.due)return'late';
  return n||p.steps.some(x=>x.st==='prog')?'prog':'new'}

let O={wallet:()=>({}),save:()=>{},earn:()=>0,pop:()=>{},subs:[],missions:()=>[],mission:()=>null,lessons:{},teksSub:()=>'',count:()=>0,plays:()=>0,
  pin:null,teks:[],breaks:[],words:{},root:()=>null,show:()=>{}};
const DEF={auto:'Practice to help',autoWhy:'Your HQ added this to help with a tricky skill. It is never late.',theme:'',board:'School desk',boardSub:'What is due, new notes and your latest score in every class.',todo:'To do',todoSub:'Work picked for you, with the day it is due.',
  planFirst:'First: your To do',planFrom:'From Mom or Dad',planThen:"Then: today's plan",helpWord:'Need help',notesWord:'New notes',
  cal:'Calendar',calSub:'Due dates, school breaks and what class is on each month.',playlist:'Playlist',coin:'coins',parents:'Mom or Dad',
  bonus:{item:10,playlist:20,auto:5},soonDays:7,cardMin:280,
  st:{new:'Assigned',prog:'In progress',done:'Done',late:'A little late'},
  lateMsg:'A little late. That is OK: you can still do it.',onTime:'done on time',redoNote:'Try this one again.',
  empty:'Nothing to do right now. Nice work!',weekNote:'From the week plan',noScore:'No scores yet',noDue:'Nothing due',gotIt:'Got it'};
function T(k){const w=O.words||{};return w[k]!=null?w[k]:DEF[k]}
function TS(k){return Object.assign({},DEF.st,(O.words||{}).st)[k]}
function bonusFor(k){return Math.max(0,Math.round(+Object.assign({},DEF.bonus,(O.words||{}).bonus)[k]||0))}
function W(){const w=O.wallet()||{};w.school=norm(w.school);return w}
function subOf(id){return O.subs.find(s=>s.id===id)||{id:'',name:'',col:'var(--line)',ic:'•'}}
function info(k,ref){
  if(k==='l'){const L=O.lessons[ref];return L?{name:String(L.title||ref),sub:O.teksSub(ref)||'',teks:ref}:null}
  if(k&&k!=='m'){let x=null;try{x=O.ext&&O.ext.info?O.ext.info(k,ref):null}catch(e){}return x?{name:String(x.name||ref),sub:x.sub||'',teks:x.teks||''}:null}
  const m=O.mission(ref);return m?{name:String(m.name||ref),sub:m.sub||'',teks:m.teks||''}:null}
function countOf(w,it){
  if(it.k==='l'){const x=(w.lessons||{})[it.ref];return(+w.school.lp[it.ref]||0)+(x&&x.passed?1:0)}
  if(it.k!=='m'){try{return+(O.ext&&O.ext.count?O.ext.count(it.k,it.ref,it.made||0,w):0)||0}catch(e){return 0}}
  return+O.count(it.ref,it.made||0)||0}
function kOf(k,ref){return k==='l'?'l':k&&k!=='m'&&info(k,ref)?k:'m'}
function playsOf(w,it){if(it.k==='l'){const x=(w.lessons||{})[it.ref];return x?+x.seen||0:0}
  if(it.k!=='m'){try{return+(O.ext&&O.ext.plays?O.ext.plays(it.k,it.ref):0)||0}catch(e){return 0}}return+O.plays(it.ref)||0}
function mkItem(w,k,ref,made){const i=info(k,ref);if(!i)return null;
  const it={id:uid(),k,ref,name:i.name,sub:i.sub,teks:i.teks,st:'new',made,at:0};it.base={c:countOf(w,it),p:playsOf(w,it)};return it}
function trim(s){
  if(s.asg.length>80){const done=s.asg.filter(a=>a.st==='done').sort((a,b)=>(a.at||0)-(b.at||0));const drop=new Set(done.slice(0,s.asg.length-80).map(a=>a.id));s.asg=s.asg.filter(a=>!drop.has(a.id))}
  if(s.pl.length>20)s.pl=s.pl.slice(-20);if(s.cm.length>60)s.cm=s.cm.slice(-60);if(s.res.length>40)s.res=s.res.slice(-40);if(s.rx.length>60)s.rx=s.rx.slice(-60);
  if(s.rxErr&&s.rxErr.length>20)s.rxErr=s.rxErr.slice(-20)}

function assign(x){x=x||{};const w=W(),made=Date.now(),it=mkItem(w,kOf(x.k,String(x.ref||'')),String(x.ref||''),made);if(!it)return null;
  if(x.auto)it.auto=true;
  it.due=okDay(x.due)?x.due:plus(key(),3);
  if(!x.redo&&!x.auto){const dup=w.school.asg.find(a=>a&&a.st!=='done'&&!a.redo&&!a.auto&&a.k===it.k&&a.ref===it.ref&&a.due===it.due);if(dup)return dup}it.note=String(x.note||'').trim().slice(0,300);it.by=x.by||'hq';
  if(x.redo)it.redo=true;if(x.cm)it.cm=String(x.cm);if(x.id)it.id=String(x.id);
  w.school.asg.push(it);trim(w.school);O.save(w);return it}
function buried(s,id){s.del=(Array.isArray(s.del)?s.del:[]).filter(x=>x!==id).concat(String(id)).slice(-60)}
function removeAsg(id){const w=W(),n=w.school.asg.length;w.school.asg=w.school.asg.filter(a=>a.id!==id);if(w.school.asg.length!==n){buried(w.school,id);O.save(w)}}
function addPlaylist(x){x=x||{};const w=W(),made=Date.now();
  const steps=(Array.isArray(x.steps)?x.steps:[]).slice(0,12).map(s=>mkItem(w,kOf(s&&s.k,String(s&&s.ref||'')),String(s&&s.ref||''),made)).filter(Boolean);
  if(!steps.length)return null;
  const p={id:x.id?String(x.id):uid(),name:String(x.name||'').trim().slice(0,60)||T('playlist'),due:okDay(x.due)?x.due:plus(key(),7),note:String(x.note||'').trim().slice(0,300),made,by:x.by||'hq',steps,at:0};
  w.school.pl.push(p);trim(w.school);O.save(w);return p}
function removePlaylist(id){const w=W(),n=w.school.pl.length;w.school.pl=w.school.pl.filter(p=>p.id!==id);if(w.school.pl.length!==n){buried(w.school,id);O.save(w)}}
function comment(x){x=x||{};const text=String(x.text||'').trim().slice(0,600);if(!text)return null;
  const ref=String(x.ref||''),k=kOf(x.k,ref),i=ref?info(k,ref):null;
  const c={id:x.id?String(x.id):uid(),d:Date.now(),text,k,ref,name:i?i.name:String(x.name||''),sub:i?i.sub:String(x.sub||''),rd:+x.rd||0,read:0,redo:''};
  if(x.redo&&i){const a=assign({k,ref,due:x.due,note:T('redoNote'),redo:true,cm:c.id,by:x.by});if(a)c.redo=a.id}
  const w=W();w.school.cm.push(c);trim(w.school);O.save(w);return c}
function markRead(id){const w=W();let ch=false;w.school.cm.forEach(c=>{if((id==null||c.id===id)&&!c.read){c.read=Date.now();ch=true}});if(ch)O.save(w);return ch}
function unread(sub){return W().school.cm.filter(c=>!c.read&&(sub==null||c.sub===sub))}

function sweep(){
  const w=W(),s=w.school,today=key(),now=Date.now(),pay=[],done=[];let ch=false;
  const check=it=>{if(it.st==='done')return false;if(!it.base)it.base={c:0,p:0};
    if(countOf(w,it)>(+it.base.c||0)){it.st='done';it.at=now;ch=true;return true}
    if(it.st!=='prog'&&playsOf(w,it)>(+it.base.p||0)){it.st='prog';ch=true}return false};
  s.asg.forEach(a=>{if(check(a)){a.ok=!!a.auto||!a.due||today<=a.due;done.push({name:a.name,ok:a.ok});if(a.ok)pay.push({kind:'asg',id:a.id,n:bonusFor(a.auto?'auto':'item'),teks:a.auto?'':a.teks,name:a.name})}});
  s.pl.forEach(p=>{let any=false;p.steps.forEach(x=>{if(check(x)){any=true;done.push({name:x.name,ok:true,step:p.name})}});
    if(any&&!p.at&&p.steps.every(x=>x.st==='done')){p.at=now;p.ok=!p.due||today<=p.due;done.push({name:p.name,ok:p.ok,pl:true});if(p.ok)pay.push({kind:'pl',id:p.id,n:bonusFor('playlist'),teks:'',name:p.name})}});
  if(!ch)return{done,bonus:0};
  O.save(w);
  let bonus=0;const got={};
  pay.forEach(x=>{if(!x.n)return;const g=+O.earn(x.n,x.teks,'school',(T('onTime')+': '+x.name).slice(0,80))||0;got[x.kind+x.id]=g;bonus+=g});
  if(bonus){const w2=W();w2.school.asg.forEach(a=>{if(got['asg'+a.id])a.bonus=got['asg'+a.id]});w2.school.pl.forEach(p=>{if(got['pl'+p.id])p.bonus=got['pl'+p.id]});O.save(w2);
    setTimeout(()=>{try{O.pop(bonus,'',T('todo')+' '+T('onTime')+'!')}catch(e){}},1800)}
  return{done,bonus}}
function started(k,ref){const w=W();let ch=false;const f=it=>{if(it.k===k&&it.ref===ref&&it.st==='new'){it.st='prog';ch=true}};
  w.school.asg.forEach(f);w.school.pl.forEach(p=>p.steps.forEach(f));if(ch)O.save(w)}
function addRes(r){const w=W();w.school.res.push(r);trim(w.school);O.save(w)}
function doneHtml(r){if(!r.done.length)return'';
  return`<div class="sch-donebox" role="status">${r.done.map(x=>`<div>✅ <b>${esc(T('todo'))} ${esc(TS('done').toLowerCase())}:</b> ${esc(x.name)}${x.step?' <span class="dim">('+esc(x.step)+')</span>':''}${x.pl?' <span class="dim">('+esc(T('playlist'))+')</span>':''}</div>`).join('')}${r.bonus?`<div><b>+${r.bonus} ${esc(T('coin'))}</b> ${esc(T('onTime'))}</div>`:''}</div>`}
function onMission(id,r){r=r||{};const i=info('m',id);if(!i)return'';const n=(+r.right||0)+(+r.wrong||0);
  if(n||r.cleared)addRes(Object.assign({d:Date.now(),k:'m',ref:id,name:i.name,sub:i.sub,r:+r.right||0,n,cl:!!r.cleared,st:+r.stars||0,pct:r.pct!=null?+r.pct:null},r.hp?{hp:1}:{}));
  return doneHtml(sweep())}
function onExt(k,ref,r){r=r||{};const i=info(k,ref);if(!i)return'';
  if(+r.n)addRes({d:Date.now(),k,ref,name:i.name,sub:i.sub,r:+r.right||0,n:+r.n,cl:true,st:0,pct:r.pct!=null?+r.pct:null});
  return doneHtml(sweep())}
function onLesson(id,r){r=r||{};const i=info('l',id);if(!i)return;
  if(r.passed){const w=W();w.school.lp[id]=(+w.school.lp[id]||0)+1;O.save(w)}
  if(+r.total)addRes({d:Date.now(),k:'l',ref:id,name:i.name,sub:i.sub,r:+r.right||0,n:+r.total,cl:!!r.passed,st:0,pct:null});
  sweep()}
function results(w){const s=w.school,out=s.res.slice();
  (w.log||[]).forEach(e=>{if(!e||!e.d)return;let k='',ref='';
    if(e.note==='clear'||e.note==='finished'){k='m';ref=e.src}else if(e.note==='lesson passed'){k='l';ref=e.teks}else return;
    if(out.some(x=>x.k===k&&x.ref===ref&&Math.abs(x.d-e.d)<15000))return;const i=info(k,ref);if(!i)return;
    out.push({d:e.d,k,ref,name:i.name,sub:i.sub,r:0,n:0,cl:true,st:0,pct:null,old:true})});
  return out.sort((a,b)=>b.d-a.d)}
function score(r){if(r.pct!=null)return r.pct+'%';if(r.n)return r.r+' of '+r.n+' right'+(r.st?' '+'★'.repeat(r.st):'');return r.cl?(r.k==='l'?'Passed ✓':r.k&&r.k!=='m'?'Done ✓':'Cleared ✓'):'Tried it'}
const KIC={l:'📘 ',r:'🚦 ',b:'📊 ',t:'🎯 ',p:'🛟 '};const kic=it=>KIC[it.k]||'';

let READY=false;
function remote(id,json){id=String(id||'');if(!READY)return null;const w0=W();if(!id||w0.school.rx.includes(id))return false;
  let m=null,made=null,why='';try{m=typeof json==='string'?JSON.parse(json):json}catch(e){m=null}
  if(m&&typeof m==='object'){const x=m.x||{};
    if(m.t==='asg'){const k=String(x.k||'m'),ref=String(x.ref||'');
      if((k==='m'||k==='l'||(k&&info(k,ref)))&&info(k,ref))made=assign({k,ref,due:x.due,note:x.note,by:'parent-hq'}); // a kind or a mission this HQ does not have is not turned into something else
      if(!made)why='not in this game'}
    else if(m.t==='pl'){made=addPlaylist({name:x.name,due:x.due,note:x.note,steps:x.steps,by:'parent-hq'});if(!made)why='no steps this game has'}
    else if(m.t==='wk'){const all=Array.isArray(x.items)?x.items:[],its=all.slice(0,40);let n=0; // more than 40 in one message: the rest is counted as not added
      its.forEach(it=>{if(!it||typeof it!=='object')return;const k=String(it.k||'m'),ref=String(it.ref||'');if(!info(k,ref))return;if(assign({k,ref,due:it.due,note:T('weekNote'),by:'parent-hq'}))n++});
      if(Array.isArray(x.focus)&&/^\d{4}-\d{2}-\d{2}$/.test(String(x.wk||''))){const w1=W();w1.school.focus={wk:String(x.wk),ids:x.focus.map(z=>String(z).slice(0,40)).slice(0,3),at:Date.now()};O.save(w1)}
      made=n?{n}:null;if(!n)why='not in this game';else if(n<all.length)why='added '+n+' of '+all.length+'; the rest are not in this game'}
    else if(m.t==='cm'){made=comment({text:x.text,k:x.k,ref:x.ref,rd:x.rd,redo:!!x.redo,due:x.due,by:'parent-hq'});if(!made)why='empty comment'}
    else why='unknown kind'}
  else why='could not be read';
  const w=W();w.school.rx.push(id);if(!made||why){w.school.rxErr=(w.school.rxErr||[]).concat({id,why})}trim(w.school);O.save(w);return true}

function css(){if(document.getElementById('schCss'))return;const s=document.createElement('style');s.id='schCss';s.textContent=`
.sch-board{margin-top:14px}
.sch-strip{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;padding:10px 12px;border-radius:14px;border:2px solid var(--line);background:var(--panel)}
.sch-strip-h{font-size:17px;margin-right:4px;white-space:nowrap}
.sch-strip .sch-sb{min-height:44px;padding:6px 14px;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.sch-next{flex:1 1 200px;min-width:0;font-size:15px;color:var(--dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sch-next b{color:var(--ink)}.sch-next.late b{color:var(--yel)}
.sch-n{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:var(--yel);color:#1a1200;font-size:15px;font-weight:800;margin-left:6px;vertical-align:middle}
.btn.pri .sch-n{background:#1a1200;color:#fff}
.sch-planlab{font-size:15px;font-weight:800;letter-spacing:.3px;color:var(--yel);margin:10px 0 6px}.sch-planlab:first-child{margin-top:0}
.ticket.sch-tk{border-style:dashed;border-color:var(--yel)}.ticket.sch-tk.late{border-style:solid}
.sch-more{display:block;width:100%;text-align:left;min-height:44px;margin:-2px 0 8px;padding:6px 12px;border-radius:12px;border:2px dashed var(--line);background:transparent;color:var(--dim);font:inherit;font-weight:700;font-size:15px;cursor:pointer}
.sch-wb{display:inline-block;border-radius:999px;padding:1px 10px;font-size:14px;font-weight:800;background:var(--yel);color:#1a1200;white-space:nowrap;align-self:flex-start}
.sch-classes{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px;font-size:15px}
.sch-cchip{min-height:44px;padding:6px 14px;border-radius:999px;border:2px solid var(--c,var(--line));background:transparent;color:inherit;font:inherit;font-weight:700;font-size:15px;cursor:pointer}
.sch-ic{width:46px;height:46px;border-radius:10px;display:grid;place-items:center;background:var(--c,var(--line));color:#10131a;font-weight:800;font-size:19px}
.sch-badge{display:inline-block;border-radius:999px;padding:1px 9px;font-size:14px;font-weight:800;background:var(--yel);color:#1a1200;white-space:nowrap}
@media(max-width:560px){.sch-strip{padding:8px}.sch-strip-h{flex:1 1 100%;font-size:16px}.sch-strip .sch-sb{flex:1 1 auto;justify-content:center;padding:6px 10px}.sch-next{flex:1 1 100%;font-size:14px}}
.sch h2{font-size:clamp(30px,4vw,44px)}.sch h3{font-size:24px;margin:0 0 6px}
.sch-sec{margin-top:22px}
.sch-list{display:grid;gap:10px;margin-top:10px}
.sch-item{display:grid;grid-template-columns:46px minmax(0,1fr) auto;gap:8px 12px;align-items:center;background:var(--panel);border:2px solid var(--line);border-left:6px solid var(--c,var(--line));border-radius:14px;padding:10px 12px}
.sch-item .sch-ic{grid-row:auto}
.sch-item b.t{display:block;font-size:19px;line-height:1.25}.sch-item small{display:block;color:var(--dim);font-size:15px}
.sch-item .note{margin-top:4px;font-size:16px;color:var(--ink)}
.sch-item.done{border-left-color:var(--grn)}
.sch-go{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.sch-chip{display:inline-block;border-radius:999px;padding:1px 10px;font-size:14px;font-weight:800;white-space:nowrap;background:#ffffff14;color:var(--ink);margin-right:6px}
.sch-chip.auto{background:#3b2a52;color:#e7d4ff}.sch-chip.new{background:#27405c;color:#cfe4ff}.sch-chip.prog{background:#12403c;color:#aef0e6}.sch-chip.done{background:#12301f;color:#a5e8b5}.sch-chip.late{background:#3a2f0c;color:#ffe9a8}
.sch-pl{background:var(--panel);border:2px solid var(--line);border-radius:16px;padding:14px 16px;margin-top:10px}
.sch-pl h4{margin:0;font-size:22px;font-family:inherit;line-height:1.2}.sch-pl .top{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between}
.sch-bar{height:12px;border-radius:8px;background:#0000004d;overflow:hidden;margin:10px 0 4px}.sch-bar i{display:block;height:100%;background:var(--grn);border-radius:8px}
.sch-steps{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px;counter-reset:st}
.sch-steps li{counter-increment:st;display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--panel2);border-radius:12px;padding:8px 10px}
.sch-steps li::before{content:counter(st);width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:var(--line);color:var(--ink)}
.sch-steps li.done::before{content:'✓';background:var(--grn);color:#062010}.sch-steps li.next{box-shadow:inset 0 0 0 2px var(--yel)}
.sch-steps b{display:block;line-height:1.25}.sch-steps small{color:var(--dim);font-size:15px}
@media(min-width:1024px){.sch-chip,.sch-badge,.sch-wb{font-size:15px}.sch-day small,.sch-cal .hd{font-size:15px}.sch-next,.sch-leg,.sch-item small{font-size:16px}.sch-planlab{font-size:16px}}
.sch-cm{background:var(--panel2);border-radius:12px;padding:10px 14px;margin-top:10px;border-left:5px solid var(--line)}
.sch-cm.new{border-left-color:var(--yel)}.sch-cm .txt{font-size:18px;white-space:pre-wrap;overflow-wrap:anywhere;margin:4px 0 8px}
.sch-donebox{margin:14px auto 0;max-width:520px;text-align:left;background:#12301f;border:2px solid var(--grn);border-radius:14px;padding:10px 14px;font-size:17px}
.sch-calnav{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:14px}.sch-calnav b{font-size:22px;min-width:9.5em;text-align:center}
.sch-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin-top:10px}
.sch-cal .hd{text-align:center;font-size:14px;font-weight:800;color:var(--dim);padding:2px 0}
.sch-day{position:relative;min-height:66px;border-radius:10px;border:2px solid var(--line);background:var(--panel);padding:4px 6px;text-align:left;display:flex;flex-direction:column;gap:2px;font-size:15px}
.sch-day.out{visibility:hidden}.sch-day .n{font-weight:800}
.sch-day.brk{background:repeating-linear-gradient(135deg,#ffffff2e 0 6px,#0000 6px 12px),var(--panel2)}
.sch-day.today{border-color:var(--yel)}.sch-day.sel{box-shadow:0 0 0 3px var(--yel)}
.sch-day .dots{display:none;flex-wrap:wrap;gap:3px}.sch-day .dots i{width:11px;height:11px;border-radius:50%;background:var(--yel)}
.sch-day small{font-size:14px;color:var(--dim);line-height:1.15}.sch-day.has small.cnt{align-self:flex-start;background:var(--yel);color:#1a1200;font-weight:800;border-radius:999px;padding:1px 8px}
.sch-leg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:15px;color:var(--dim);margin-top:8px}.sch-leg span{display:flex;align-items:center;gap:6px}
.sch-leg i{width:14px;height:14px;border-radius:4px;border:2px solid var(--line);display:inline-block}.sch-leg i.d{border-radius:50%;border:0;background:var(--yel);width:10px;height:10px}
.sch-leg i.b{background:repeating-linear-gradient(135deg,#ffffff59 0 4px,#0000 4px 8px)}.sch-leg i.t{border-color:var(--yel)}
.sch-units{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:10px;margin-top:8px}
.sch-unitcol{background:var(--panel2);border-radius:12px;padding:10px 12px;border-top:4px solid var(--c,var(--line))}
.sch-unitcol b.s{display:block;font-size:17px;margin-bottom:4px}.sch-unit{display:block;font-size:15px;line-height:1.35;margin:4px 0}.sch-unit small{color:var(--dim);font-size:15px}
.sch-in{font-weight:600;font-size:17px;line-height:1.3;font-family:inherit;min-height:46px;max-width:100%;padding:8px 12px;border-radius:12px;border:2px solid var(--line);background:#0000004d;color:inherit}
select.sch-in{width:min(100%,26em)}textarea.sch-in{width:100%;min-height:70px;font-weight:400}
.sch-form{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}.sch-form label{display:flex;flex-direction:column;gap:2px;font-size:14px;font-weight:700;color:var(--dim);max-width:100%}
.sch-row{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between;padding:8px 0;border-top:1px solid var(--line)}
.sch-row>span:first-child{flex:1 1 240px}
.sch-sub{font-size:20px;margin:16px 0 0}
@media(max-width:560px){.sch-item{grid-template-columns:46px minmax(0,1fr)}.sch-go{grid-column:1/-1;justify-content:stretch}.sch-go .btn{flex:1}
 .sch-steps li{grid-template-columns:34px minmax(0,1fr)}.sch-steps li .btn{grid-column:1/-1}
 .sch-day{min-height:52px;padding:3px 4px;font-size:14px}.sch-day small{display:none}.sch-day .dots{display:flex}.sch-day .dots i{width:8px;height:8px}.sch-cal{gap:3px}
 .sch-calnav b{min-width:0;flex:1}}
`;document.head.appendChild(s)}
function theme(){return'sch'+(T('theme')?' sch-'+T('theme'):'')}

function openItems(w){const today=key(),out=[];
  w.school.asg.forEach(a=>{if(a.st!=='done')out.push({name:a.name,sub:a.sub,due:a.auto&&a.due<today?today:a.due,late:status(a,today)==='late'})});
  w.school.pl.forEach(p=>{if(plStatus(p,today)==='done')return;const late=plStatus(p,today)==='late';p.steps.forEach(x=>{if(x.st!=='done')out.push({name:x.name,sub:x.sub,due:p.due,late,pl:p.name})})});
  return out.sort((a,b)=>String(a.due).localeCompare(String(b.due)))}
function dueWord(due,today){if(due===today)return'today';if(due===plus(today,1))return'tomorrow';return nice(due)}
function todoCount(w){const today=key();return w.school.asg.filter(a=>a.st!=='done').length+w.school.pl.filter(p=>plStatus(p,today)!=='done').length}
function flagList(){try{return O.ext&&O.ext.flags?O.ext.flags()||[]:[]}catch(e){return[]}}
function openRows(w,today){const rank={late:0,prog:1,new:2},out=[];
  w.school.asg.forEach(a=>{const st=status(a,today);if(st!=='done')out.push({it:a,st,due:a.due,auto:!!a.auto,name:a.name,sub:a.sub})});
  w.school.pl.forEach(p=>{const st=plStatus(p,today);if(st==='done')return;const x=p.steps.find(z=>z.st!=='done');if(x)out.push({it:x,st,due:p.due,pl:p.name,name:x.name,sub:x.sub})});
  return out.sort((x,y)=>(x.auto-y.auto)||rank[x.st]-rank[y.st]||String(x.due).localeCompare(String(y.due)))}
function home(){const el=document.getElementById('schBoard');if(!el)return;css();sweep();
  const w=W(),today=key(),rows=openRows(w,today),n=todoCount(w),un=w.school.cm.filter(c=>!c.read).length,fl=flagList().length,first=rows[0];
  el.className='sch-board '+theme();
  el.innerHTML=`<div class="sch-strip" id="schStrip"><b class="sch-strip-h">🎒 ${esc(T('board'))}</b>
   <button class="btn sch-sb${n?' pri':''}" data-sch="todo">📋 ${esc(T('todo'))}${n?`<span class="sch-n" aria-label="${n} to do">${n}</span>`:''}</button>
   <button class="btn sch-sb" data-sch="cal">🗓️ ${esc(T('cal'))}</button>
   ${un?`<button class="btn sch-sb pri" data-sch="todo" data-go="schNotes">💬 ${esc(T('notesWord'))}<span class="sch-n" aria-label="${un} new">${un}</span></button>`:''}
   ${fl?`<button class="btn sch-sb" data-sch="todo" data-go="schHelp">🙋 ${esc(T('helpWord'))}<span class="sch-n" aria-label="${fl}">${fl}</span></button>`:''}
   <span class="sch-next${first&&first.st==='late'?' late':''}">${first?`Next: <b>${esc(first.name)}</b> · ${first.auto?'any time':first.st==='late'?esc(TS('late').toLowerCase()):'due '+esc(dueWord(first.due,today))}`:esc(T('noDue'))}</span></div>`}
function planHtml(max){css();sweep();const w=W(),today=key(),rows=openRows(w,today),show=rows.slice(0,max||3);if(!rows.length)return'';
  return`<div class="sch-planlab" id="schPlanFirst"><b>${esc(T('planFirst'))}</b></div>${show.map(r=>{const s=subOf(r.sub),it=r.it,attr=it.k==='l'?`data-lesson="${esc(it.ref)}"`:it.k&&it.k!=='m'?`data-asx="${esc(it.k+':'+it.ref)}"`:`data-start="${esc(it.ref)}"`;
    return`<button class="ticket sch-tk ${r.st}" ${attr}><span class="ic" style="background:${s.col}">${esc(s.ic)}</span>
     <span><b>${kic(it)}${esc(r.name)}</b><small>${r.auto?'🛟 '+esc(T('auto')):esc(T('planFrom'))}${s.name?' · '+esc(s.name):''}${r.pl?' · '+esc(r.pl):''} · ${r.auto?'any time':r.st==='late'?esc(TS('late').toLowerCase()):'due '+esc(dueWord(r.due,today))}</small></span>
     <span class="pay">${r.st==='prog'||r.st==='late'?'Keep going':'Start'} ▶</span></button>`}).join('')}${rows.length>show.length?`<button class="sch-more" data-sch="todo">+${rows.length-show.length} more in ${esc(T('todo'))} ▶</button>`:''}
   <div class="sch-planlab" id="schPlanThen"><b>${esc(T('planThen'))}</b></div>`}
function badge(sub){const w=W(),today=key(),rows=openRows(w,today).filter(r=>r.sub===sub),cm=w.school.cm.filter(c=>!c.read&&c.sub===sub).length;
  if(!rows.length&&!cm)return'';return`<span class="sch-wb">${rows.length?'📋 '+rows.length+' to do':''}${rows.length&&cm?' · ':''}${cm?'💬 '+cm+' new':''}</span>`}

function goBtn(it,label,cls){return it.k==='l'?`<button class="btn ${cls||''}" data-lesson="${esc(it.ref)}">${label}</button>`:it.k&&it.k!=='m'?`<button class="btn ${cls||''}" data-asx="${esc(it.k+':'+it.ref)}">${label}</button>`:`<button class="btn ${cls||''}" data-start="${esc(it.ref)}">${label}</button>`}
function dueLine(a,st,today){
  if(st==='done')return`${esc(TS('done'))} ${esc(when(a.at))}${+a.bonus?' · +'+(+a.bonus)+' '+esc(T('coin'))+' '+esc(T('onTime')):''}`;
  if(st==='late')return`${esc(T('lateMsg'))} <span class="dim">(It was due ${esc(nice(a.due))}.)</span>`;
  return`Due ${esc(dueWord(a.due,today))}`}
function itemHtml(a,today){const st=status(a,today),s=subOf(a.sub);
  return`<div class="sch-item ${st}" data-asg="${esc(a.id)}" style="--c:${s.col}"><span class="sch-ic" aria-hidden="true">${esc(s.ic)}</span>
   <span><b class="t">${kic(a)}${esc(a.name)}</b><small>${a.auto?`<span class="sch-chip auto">🛟 ${esc(T('auto'))}</span>`:''}<span class="sch-chip ${st}">${a.redo&&st!=='done'?'↻ ':''}${esc(TS(st))}</span>${esc(s.name)} · ${a.auto&&st!=='done'?esc(T('autoWhy')):dueLine(a,st,today)}</small>${a.note&&!a.auto?`<div class="note">📝 ${esc(a.note)}</div>`:''}</span>
   <span class="sch-go">${goBtn(a,st==='done'?'Play again':st==='prog'||st==='late'?'Keep going':'Start',st==='done'?'':'pri')}</span></div>`}
function plHtml(p,today){const st=plStatus(p,today),n=p.steps.filter(x=>x.st==='done').length,next=p.steps.find(x=>x.st!=='done');
  return`<div class="sch-pl ${st}" data-pl="${esc(p.id)}"><div class="top"><h4>🎞️ ${esc(p.name)}</h4><span><span class="sch-chip ${st}">${esc(TS(st))}</span><span class="dim">${st==='done'?esc(TS('done'))+' '+esc(when(p.at))+(+p.bonus?' · +'+(+p.bonus)+' '+esc(T('coin')):''):st==='late'?esc(T('lateMsg')):'Due '+esc(dueWord(p.due,today))}</span></span></div>
   ${p.note?`<div class="note">📝 ${esc(p.note)}</div>`:''}
   <div class="sch-bar" role="img" aria-label="${n} of ${p.steps.length} done"><i style="width:${p.steps.length?Math.round(100*n/p.steps.length):0}%"></i></div><b class="sch-prog">${n} of ${p.steps.length} done</b>
   <ol class="sch-steps">${p.steps.map(x=>{const s=subOf(x.sub);return`<li class="${x.st==='done'?'done':x===next?'next':''}"><span><b>${kic(x)}${esc(x.name)}</b><small>${esc(s.name)}${x.st==='done'?' · done ✓':x===next?' · do this one next':''}</small></span>${goBtn(x,x.st==='done'?'Again':x===next?'Start':'Open',x===next?'pri':'')}</li>`}).join('')}</ol></div>`}
function cmHtml(c){const s=subOf(c.sub),w=W(),a=c.redo?w.school.asg.find(z=>z.id===c.redo):null;
  return`<div class="sch-cm${c.read?'':' new'}" data-cm="${esc(c.id)}"><div class="dim" style="font-size:14px">${esc(when(c.d))}${c.name?' · about '+esc(c.name):''}${s.name?' · '+esc(s.name):''}</div>
   <div class="txt">${c.read?'':'<b>New!</b> '}${esc(c.text)}</div>
   <div class="sch-go" style="justify-content:flex-start">${c.read?'':`<button class="btn pri" data-sch="read" data-id="${esc(c.id)}">👍 ${esc(T('gotIt'))}</button>`}${a&&a.st!=='done'?goBtn(a,'↻ Try it again',c.read?'pri':''):a?'<span class="sch-chip done">Redo done ✓</span>':''}</div></div>`}
let CUR={v:'',sub:'',m:null,day:''};
function todoHtml(sub){const w=W(),s=w.school,today=key(),f=x=>sub==null||x.sub===sub;
  const rank={late:0,prog:1,new:2,done:3};
  const open=s.asg.filter(a=>f(a)&&a.st!=='done').sort((a,b)=>rank[status(a,today)]-rank[status(b,today)]||String(a.due).localeCompare(String(b.due)));
  const pls=s.pl.filter(p=>sub==null||p.steps.some(x=>x.sub===sub)),plOpen=pls.filter(p=>plStatus(p,today)!=='done'),plDone=pls.filter(p=>plStatus(p,today)==='done').slice(-4).reverse();
  const done=s.asg.filter(a=>f(a)&&a.st==='done'&&!plDone.some(p=>p.steps.some(x=>x.k===a.k&&x.ref===a.ref))).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,8);
  const cmNew=s.cm.filter(c=>f(c)&&!c.read).reverse(),cmOld=s.cm.filter(c=>f(c)&&c.read).reverse().slice(0,8);
  const fl=flagList().filter(f),res=sub==null?results(w):[];
  const classes=sub==null?O.subs.filter(x=>s.asg.some(a=>a.sub===x.id)||s.pl.some(p=>p.steps.some(z=>z.sub===x.id))||s.cm.some(c=>c.sub===x.id)||res.some(r=>r.sub===x.id)):[];
  return`${classes.length?`<div class="sch-classes" id="schClasses"><span class="dim">By class:</span>${classes.map(x=>`<button class="sch-cchip" data-sch="class" data-sub="${esc(x.id)}" style="--c:${x.col}">${esc(x.name)}</button>`).join('')}</div>`:''}${cmNew.length?`<div class="sch-sec" id="schNotes"><h3>💬 New notes from ${esc(T('parents'))}</h3>${cmNew.map(cmHtml).join('')}</div>`:''}
   <div class="sch-sec" id="schOpen"><h3>📋 ${sub==null?'To do now':'To do'}</h3>${open.length||plOpen.length?`${plOpen.map(p=>plHtml(p,today)).join('')}<div class="sch-list">${open.map(a=>itemHtml(a,today)).join('')}</div>`:`<p class="dim" id="schEmpty">${esc(T('empty'))}</p>`}</div>
   ${fl.length?`<div class="sch-sec" id="schHelp"><h3>🙋 You asked for help with</h3>${fl.map(r=>`<div class="sch-cm"><b>${esc(r.name)}</b><div class="dim" style="font-size:15px">${esc(T('parents'))} will see it. Asking for help is a smart move.</div></div>`).join('')}</div>`:''}
   ${done.length||plDone.length?`<div class="sch-sec" id="schDone"><h3>✅ Done</h3>${plDone.map(p=>plHtml(p,today)).join('')}<div class="sch-list">${done.map(a=>itemHtml(a,today)).join('')}</div></div>`:''}
   ${cmOld.length?`<div class="sch-sec"><details><summary style="cursor:pointer;font-weight:700;font-size:18px;min-height:44px">💬 Notes you have read (${cmOld.length})</summary>${cmOld.map(cmHtml).join('')}</details></div>`:''}`}
function unitsFor(y,m){const sm=(m+5)%12;if(sm>9)return[];return(O.teks||[]).filter(t=>t&&!t.g3&&Array.isArray(t.when)&&sm>=t.when[0]&&sm<=t.when[1]).map(t=>({t,sm,allYear:t.when[0]===0&&t.when[1]>=9,starts:t.when[0]===sm,ends:t.when[1]===sm}))}
function dueOn(w,day){const out=[];w.school.asg.forEach(a=>{if(a.due===day)out.push({a})});w.school.pl.forEach(p=>{if(p.due===day)out.push({p})});return out}
function calHtml(){const w=W(),today=key();if(!CUR.m){const d=new Date();CUR.m=[d.getFullYear(),d.getMonth()]}
  const y=CUR.m[0],m=CUR.m[1],first=new Date(y,m,1,12),lead=first.getDay(),days=new Date(y,m+1,0).getDate(),brk=k=>(O.breaks||[]).find(b=>k>=b.from&&k<=b.to);
  if(!CUR.day||!CUR.day.startsWith(y+'-'+String(m+1).padStart(2,'0')))CUR.day=today.startsWith(y+'-'+String(m+1).padStart(2,'0'))?today:'';
  let cells='';for(let i=0;i<lead;i++)cells+='<span class="sch-day out" aria-hidden="true"></span>';
  for(let d=1;d<=days;d++){const k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),due=dueOn(w,k),b=brk(k);
    cells+=`<button class="sch-day${k===today?' today':''}${b?' brk':''}${due.length?' has':''}${k===CUR.day?' sel':''}" data-sch="day" data-day="${k}" aria-label="${esc(nice(k))}${due.length?': '+due.length+' due':''}${b?', '+esc(b.name):''}"><span class="n">${d}</span>
     <span class="dots">${due.slice(0,4).map(()=>'<i></i>').join('')}</span>${due.length?`<small class="cnt">${due.length} due</small>`:b&&(d===1||k===b.from)?`<small>${esc(b.name)}</small>`:''}</button>`}
  const U=unitsFor(y,m),bySub={};U.forEach(u=>{const s=O.teksSub(u.t.id)||u.t.sub;(bySub[s]=bySub[s]||[]).push(u)});
  const units=Object.keys(bySub).length?`<div class="sch-units">${Object.keys(bySub).map(sid=>{const s=subOf(sid),list=bySub[sid].slice().sort((a,b)=>a.allYear-b.allYear);
    return`<div class="sch-unitcol" style="--c:${s.col}"><b class="s">${esc(s.name||sid)}</b>${list.map(u=>`<span class="sch-unit">${esc(u.t.name)} <small>${u.allYear?'all year':u.starts&&u.ends?'this month':u.starts?'starts this month':u.ends?'wraps up this month':''}</small></span>`).join('')}</div>`}).join('')}</div>`
    :'<p class="dim">Summer: no class units this month.</p>';
  return`<h2>🗓️ ${esc(T('cal'))}</h2><p class="dim" style="margin:6px 0 0">${esc(T('calSub'))}</p>
   <div class="sch-calnav"><button class="btn" data-sch="calmove" data-n="-1" aria-label="Month before">◀</button><b id="schMonth">${MON[m]} ${y}</b><button class="btn" data-sch="calmove" data-n="1" aria-label="Next month">▶</button><button class="btn ghost" data-sch="calmove" data-n="0">Today</button></div>
   <div class="sch-cal">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<span class="hd">${d}</span>`).join('')}${cells}</div>
   <div class="sch-leg"><span><i class="d"></i>Something is due</span><span><i class="t"></i>Today</span><span><i class="b"></i>School break</span></div>
   <div class="panel" id="schDay" aria-live="polite">${dayHtml(w,CUR.day,today)}</div>
   <div class="panel" id="schUnits"><h3>In class in ${MON[m]}</h3><p class="dim" style="margin:0">Our best guess at what your class is working on this month.</p>${units}</div>`}
function dayHtml(w,day,today){if(!day)return'<p class="dim" style="margin:0">Tap a day to see what is due.</p>';
  const due=dueOn(w,day),b=(O.breaks||[]).find(x=>day>=x.from&&day<=x.to);
  return`<h3>${esc(nice(day))}${day===today?' · today':''}</h3>${b?`<p style="margin:0 0 6px">🏖️ <b>${esc(b.name)}</b>: no school today.</p>`:''}
   ${due.length?due.map(x=>x.a?itemHtml(x.a,today):plHtml(x.p,today)).join(''):'<p class="dim" style="margin:0">Nothing is due this day.</p>'}`}
function classHtml(sub){const s=subOf(sub),w=W(),res=results(w).filter(r=>r.sub===sub).slice(0,6);
  return`<h2 style="color:${s.col}">${esc(s.name)}</h2><p class="dim" style="margin:6px 0 0">Your ${esc(s.name)} class: what is due, notes from ${esc(T('parents'))} and your latest scores.</p>
   <div class="sch-go" style="justify-content:flex-start;margin-top:12px"><button class="btn pri" data-wing="${esc(sub)}">Open ${esc(s.name)} missions</button><button class="btn" data-sch="todo">📋 All my ${esc(T('todo')).toLowerCase()}</button><button class="btn" data-sch="cal">🗓️ ${esc(T('cal'))}</button></div>
   ${todoHtml(sub)}
   <div class="sch-sec"><h3>⭐ Latest scores</h3>${res.length?`<div class="sch-list">${res.map(r=>`<div class="sch-item" style="--c:${s.col}"><span class="sch-ic" aria-hidden="true">${esc(s.ic)}</span><span><b class="t">${kic(r)}${esc(r.name)}</b><small>${esc(when(r.d))}</small></span><span class="sch-go"><b class="sch-score">${esc(score(r))}</b></span></div>`).join('')}</div>`:`<p class="dim">${esc(T('noScore'))}. Play a mission and it shows up here.</p>`}</div>`}
function page(v,sub){const R=O.root();if(!R)return;css();sweep();
  if(v==='day')v='cal';CUR.v=v;CUR.sub=sub||'';
  R.innerHTML=`<div class="${theme()}" id="schPage" data-page="${esc(v)}">${v==='cal'?calHtml():v==='class'?classHtml(sub):`<h2>📋 ${esc(T('todo'))}</h2><p class="dim" style="margin:6px 0 0">${esc(T('todoSub'))}</p><div class="sch-go" style="justify-content:flex-start;margin-top:12px"><button class="btn" data-sch="cal">🗓️ ${esc(T('cal'))}</button></div>${todoHtml(null)}`}</div>`;
  O.show()}
function redrawPage(){const y=window.scrollY;page(CUR.v||'todo',CUR.sub);window.scrollTo(0,y)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sch]');if(!b)return;const a=b.dataset.sch;
  if(a==='todo'||a==='cal'){page(a);const go=b.dataset.go&&document.getElementById(b.dataset.go);if(go)try{go.scrollIntoView({block:'start'})}catch(x){}}
  else if(a==='class')page('class',b.dataset.sub);
  else if(a==='read'){markRead(b.dataset.id);redrawPage()}
  else if(a==='calmove'){const n=+b.dataset.n;if(!n){const d=new Date();CUR.m=[d.getFullYear(),d.getMonth()];CUR.day=key()}else{const d=new Date(CUR.m[0],CUR.m[1]+n,1,12);CUR.m=[d.getFullYear(),d.getMonth()];CUR.day=''}redrawPage()}
  else if(a==='day'){CUR.day=b.dataset.day;redrawPage();const el=document.getElementById('schDay');if(el&&el.scrollIntoView)try{el.scrollIntoView({block:'nearest'})}catch(x){}}});

let OPEN=false,DRAFT={name:'',due:'',note:'',steps:[]};
function pickHtml(id){const ms=O.missions(),ls=Object.keys(O.lessons||{});
  return`<select class="sch-in" id="${id}" aria-label="Pick a mission or lesson"><option value="">Pick a mission or lesson…</option>${O.subs.map(s=>{const a=ms.filter(m=>m.sub===s.id),b=ls.filter(t=>(O.teksSub(t)||'')===s.id);
    let x=[];try{x=(O.ext&&O.ext.list?O.ext.list():[]).filter(e=>e.sub===s.id)}catch(e){}
    return(a.length?`<optgroup label="${esc(s.name)}: missions">${a.map(m=>`<option value="m:${esc(m.id)}">${esc(m.name)}</option>`).join('')}</optgroup>`:'')+(b.length?`<optgroup label="${esc(s.name)}: lessons">${b.map(t=>`<option value="l:${esc(t)}">📘 ${esc(O.lessons[t].title)}</option>`).join('')}</optgroup>`:'')
     +(x.length?`<optgroup label="${esc(s.name)}: tests and practice">${x.map(e=>`<option value="${esc(e.k+':'+e.ref)}">${KIC[e.k]||''}${esc(e.name)}</option>`).join('')}</optgroup>`:'')}).join('')}</select>`}
function parentHtml(){css();sweep();const w=W(),s=w.school,today=key(),pin=O.pin&&O.pin.has&&O.pin.has();
  const rows=s.asg.slice().reverse().slice(0,30),res=results(w).slice(0,12);
  const stat=(st)=>`<span class="sch-chip ${st}">${esc(TS(st))}</span>`;
  const list=`${rows.length?rows.map(a=>{const st=status(a,today);return`<div class="sch-row"><span>${stat(st)}<b>${kic(a)}${esc(a.name)}</b>${a.redo?' <span class="dim">(redo)</span>':''}${a.auto?' <span class="dim">(added by the HQ: '+esc(T('auto')).toLowerCase()+')</span>':''}<br><span class="dim">${esc(subOf(a.sub).name)} · due ${esc(nice(a.due))}${st==='done'?' · done '+esc(when(a.at))+(a.ok?' (on time'+(+a.bonus?', +'+(+a.bonus):'')+')':' (after the due date)'):''}${a.by==='parent-hq'?' · from Parent HQ':''}${a.note?' · “'+esc(a.note)+'”':''}</span></span>${OPEN?`<button class="btn" data-schp="rm" data-id="${esc(a.id)}">Remove</button>`:''}</div>`}).join(''):'<p class="dim">Nothing assigned yet.</p>'}`;
  const pls=s.pl.slice().reverse().slice(0,10).map(p=>{const st=plStatus(p,today),n=p.steps.filter(x=>x.st==='done').length;
    return`<div class="sch-row"><span>${stat(st)}<b>🎞️ ${esc(p.name)}</b> <span class="dim">${n} of ${p.steps.length} done · due ${esc(nice(p.due))}</span><br><span class="dim">${p.steps.map(x=>(x.st==='done'?'✓ ':'')+esc(x.name)).join(' → ')}</span></span>${OPEN?`<button class="btn" data-schp="rmpl" data-id="${esc(p.id)}">Remove</button>`:''}</div>`}).join('');
  const cms=s.cm.slice().reverse().slice(0,10).map(c=>`<div class="sch-row"><span><b>${esc(c.name||'Note')}</b> <span class="dim">${esc(when(c.d))} · ${c.read?'read '+esc(when(c.read)):'not read yet'}${c.redo?' · sent back to redo':''}</span><br>${esc(c.text)}</span></div>`).join('');
  const lock=!pin?`<p id="schNoPin"><b>🔒 Set a parent PIN first</b> (in the parent PIN box on this page). Then type it here to assign work.</p>`
    :`<div class="sch-form" id="schLock"><label>Parent PIN<input class="sch-in" id="schPin" type="password" inputmode="numeric" maxlength="8" style="width:9em" autocomplete="off"></label><button class="btn pri" id="schUnlock">Unlock to assign work</button><span class="dim" id="schPinMsg" role="status"></span></div>`;
  const tools=!OPEN?lock:`
   <h4 class="sch-sub">Assign a mission or lesson</h4>
   <div class="sch-form">${pickHtml('schPick')}<label>Due<input class="sch-in" id="schDue" type="date" min="${today}" value="${plus(today,3)}"></label><input class="sch-in" id="schNote" maxlength="300" placeholder="Note (optional)" aria-label="Note" style="flex:1 1 220px"><button class="btn pri" id="schAssign">Assign</button><span class="dim" id="schMsg" role="status"></span></div>
   <h4 class="sch-sub">Build a playlist</h4><p class="dim" style="margin:2px 0 0">An ordered set of missions and lessons, shown as one card with progress. Up to 12 steps.</p>
   <div class="sch-form"><input class="sch-in" id="schPlName" maxlength="60" placeholder="Playlist name" aria-label="Playlist name" value="${esc(DRAFT.name)}" style="flex:1 1 200px">${pickHtml('schPlPick')}<button class="btn" id="schPlAdd">Add step</button></div>
   <ol id="schPlSteps" style="margin:8px 0 0;padding-left:26px">${DRAFT.steps.map((x,i)=>{const inf=info(x.k,x.ref);return`<li style="margin:4px 0">${x.k==='l'?'📘 ':''}${esc(inf?inf.name:x.ref)} <button class="btn" data-schp="up" data-i="${i}" aria-label="Move up" style="min-height:40px;padding:4px 12px"${i?'':' disabled'}>↑</button> <button class="btn" data-schp="del" data-i="${i}" aria-label="Take out" style="min-height:40px;padding:4px 12px">✕</button></li>`}).join('')}</ol>
   <div class="sch-form"><label>Due<input class="sch-in" id="schPlDue" type="date" min="${today}" value="${esc(DRAFT.due||plus(today,7))}"></label><button class="btn pri" id="schPlGo"${DRAFT.steps.length?'':' disabled'}>Assign playlist</button><span class="dim" id="schPlMsg" role="status"></span></div>
   <h4 class="sch-sub">Comment on a recent result</h4><p class="dim" style="margin:2px 0 0">The note shows on that class card until it is read. “Send back to redo” also adds it to the To do list.</p>
   ${res.length?res.map((r,i)=>`<details class="sch-cm" data-res="${i}"><summary style="cursor:pointer;min-height:44px;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center"><b>${r.k==='l'?'📘 ':''}${esc(r.name)}</b><span class="dim">${esc(subOf(r.sub).name)} · ${esc(when(r.d))} · ${esc(score(r))}</span></summary>
     <textarea class="sch-in" data-schtxt="${i}" maxlength="600" placeholder="Write a comment" aria-label="Comment"></textarea>
     <div class="sch-form"><label style="flex-direction:row;align-items:center;gap:8px;font-size:16px;color:inherit;min-height:44px"><input type="checkbox" data-schredo="${i}" style="width:22px;height:22px"> Send back to redo</label><label>Redo due<input class="sch-in" type="date" data-schdue="${i}" min="${today}" value="${plus(today,3)}"></label><button class="btn pri" data-schp="cm" data-i="${i}">Send comment</button></div></details>`).join(''):'<p class="dim">No results yet. They show up here after a mission or lesson.</p>'}
   <div class="sch-form"><button class="btn ghost" id="schLockBtn">🔒 Lock again</button></div>`;
  return`<div class="panel ${theme()}" id="schParent"><h3>🎒 School tools: assignments, playlists and comments</h3>
   <p class="dim" style="margin:0 0 6px">Assign any mission or lesson with a due date. It turns to Done by itself when it is cleared or passed; on time pays a small bonus (+${bonusFor('item')}, playlist +${bonusFor('playlist')}). Late is only a gentle label: nothing is taken away or locked.</p>
   <h4 class="sch-sub" style="margin-top:6px">Assignments</h4><div id="schAsgList">${list}</div>
   ${pls?`<h4 class="sch-sub">Playlists</h4><div id="schPlList">${pls}</div>`:''}${cms?`<h4 class="sch-sub">Comments sent</h4><div id="schCmList">${cms}</div>`:''}
   ${tools}</div>`}
function wireParent(root,redraw){const $=s=>root.querySelector(s),split=v=>{const i=String(v||'').indexOf(':');return i<1?null:{k:v.slice(0,i),ref:v.slice(i+1)}};
  const keep=()=>{const n=$('#schPlName'),d=$('#schPlDue');if(n)DRAFT.name=n.value;if(d)DRAFT.due=d.value};
  const again=()=>{keep();redraw()};const RES=results(W()).slice(0,12);
  const u=$('#schUnlock');if(u){const go=()=>{const v=$('#schPin').value.trim();if(O.pin&&O.pin.check(v)){OPEN=true;redraw()}else $('#schPinMsg').textContent='That PIN is not right.'};u.onclick=go;$('#schPin').addEventListener('keydown',e=>{if(e.key==='Enter')go()})}
  if(!OPEN)return;
  const lk=$('#schLockBtn');if(lk)lk.onclick=()=>{OPEN=false;redraw()};
  const as=$('#schAssign');if(as)as.onclick=()=>{const p=split($('#schPick').value),due=$('#schDue').value;
    if(!p){$('#schMsg').textContent='Pick a mission or lesson first.';return}if(!okDay(due)){$('#schMsg').textContent='Pick a due date.';return}
    assign({k:p.k,ref:p.ref,due,note:$('#schNote').value});again()};
  const pa=$('#schPlAdd');if(pa)pa.onclick=()=>{const p=split($('#schPlPick').value);if(!p){$('#schPlMsg').textContent='Pick a step to add.';return}if(DRAFT.steps.length>=12){$('#schPlMsg').textContent='12 steps is the most.';return}DRAFT.steps.push(p);again()};
  const pg=$('#schPlGo');if(pg)pg.onclick=()=>{keep();if(!DRAFT.steps.length)return;if(!okDay(DRAFT.due)){$('#schPlMsg').textContent='Pick a due date.';return}
    addPlaylist({name:DRAFT.name,due:DRAFT.due,steps:DRAFT.steps});DRAFT={name:'',due:'',note:'',steps:[]};redraw()};
  root.querySelectorAll('[data-schp]').forEach(b=>b.onclick=()=>{const a=b.dataset.schp,i=+b.dataset.i;
    if(a==='rm'){removeAsg(b.dataset.id);again()}
    else if(a==='rmpl'){removePlaylist(b.dataset.id);again()}
    else if(a==='up'){if(i>0){const t=DRAFT.steps[i-1];DRAFT.steps[i-1]=DRAFT.steps[i];DRAFT.steps[i]=t}again()}
    else if(a==='del'){DRAFT.steps.splice(i,1);again()}
    else if(a==='cm'){const r=RES[i],t=root.querySelector(`[data-schtxt="${i}"]`);if(!r||!t||!t.value.trim()){t&&t.focus();return}
      const redo=root.querySelector(`[data-schredo="${i}"]`),due=root.querySelector(`[data-schdue="${i}"]`);
      comment({text:t.value,k:r.k,ref:r.ref,rd:r.d,redo:!!(redo&&redo.checked),due:due&&due.value});again()}})}

function can(k,ref){try{return!!info(kOf(k,String(ref||'')),String(ref||''))&&(k==='m'||k==='l'||kOf(k,String(ref||''))===k)}catch(e){return false}}
window.HQ_CLASS={init(o){O=Object.assign(O,o||{});READY=true;return this},can,get ready(){return READY},home,planHtml,badge,page,parentHtml,wireParent,assign,removeAsg,addPlaylist,removePlaylist,comment,markRead,unread,sweep,started,onMission,onLesson,onExt,remote,results:()=>results(W()),
  state:()=>W().school,lock(){OPEN=false},pure:{fresh,norm,status,plStatus,key,plus,nice}};
})();
