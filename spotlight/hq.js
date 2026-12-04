(function(){
'use strict';
const KEY='ahq-v1';
const GAME_KEYS={detective:'energy-detective-v1'};
function fresh(){return{v:1,coins:0,earned:0,spent:0,log:[],missions:{},teks:{},plan:{d:'',ids:[],done:[],bonus:false},owned:[],prizes:[],days:{},lessons:{},born:Date.now()}}
function norm(o){
  const f=fresh();if(!o||typeof o!=='object'||Array.isArray(o))return f;
  for(const k in f)if(o[k]===undefined||o[k]===null)o[k]=f[k];
  o.coins=Math.max(0,Math.round(+o.coins||0));o.earned=Math.max(0,Math.round(+o.earned||0));o.spent=Math.max(0,Math.round(+o.spent||0));
  if(!Array.isArray(o.log))o.log=[];
  for(const k of['missions','teks','plan','days','lessons'])if(typeof o[k]!=='object'||Array.isArray(o[k]))o[k]=f[k];
  if(!Array.isArray(o.owned))o.owned=[];if(!Array.isArray(o.prizes))o.prizes=[];if(!Array.isArray(o.plan.ids))o.plan.ids=[];if(!Array.isArray(o.plan.done))o.plan.done=[];
  o.v=1;return o}
function read(){try{return norm(JSON.parse(localStorage.getItem(KEY)))}catch(e){return fresh()}}
let W=read();
function save(){try{localStorage.setItem(KEY,JSON.stringify(W))}catch(e){}}

const TEKS={};(window.HQ_TEKS||[]).forEach(t=>TEKS[t.id]=t);
// school-year month: August = 0 ... July = 11
function schoolMonth(d){d=d||new Date();return(d.getMonth()+5)%12}
function timing(id,d){
  const t=TEKS[id];if(!t)return'review';
  if(t.g3)return'review';
  const m=schoolMonth(d);if(m>9)return'review';
  if(m<t.when[0])return'ahead';if(m>t.when[1])return'review';return'now'}
const LABEL={review:'Review',now:'In class now',ahead:'Ahead of class'};
function mult(id,d){return(window.HQ_MULT||{})[timing(id,d)]||1}

function earn(base,id,src,note){
  base=Math.max(0,Math.round(+base||0));if(!base)return 0;
  W=read();const m=mult(id),got=Math.round(base*m);
  W.coins+=got;W.earned+=got;
  W.log.push({d:Date.now(),src:String(src||''),teks:id||'',base,m,got,note:String(note||'').slice(0,80)});
  if(W.log.length>300)W.log=W.log.slice(-300);
  if(id){const s=W.teks[id]||(W.teks[id]={n:0,c:0,coins:0,last:0});s.coins+=got;s.last=Date.now()}
  save();return got}
function grant(n,src,note){n=Math.max(0,Math.round(+n||0));if(!n)return 0;W=read();W.coins+=n;W.earned+=n;W.log.push({d:Date.now(),src,teks:'',base:n,m:1,got:n,note:String(note||'')});save();return n}
function dayKey(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function tally(id,n,c){if(!id)return;W=read();const s=W.teks[id]||(W.teks[id]={n:0,c:0,coins:0,last:0});s.n+=n;s.c+=c;s.last=Date.now();
  const k=dayKey(),day=W.days[k]||(W.days[k]={}),x=day[id]||(day[id]=[0,0]);x[0]+=+n||0;x[1]+=+c||0;
  const ks=Object.keys(W.days).sort();if(ks.length>120)ks.slice(0,ks.length-120).forEach(z=>delete W.days[z]);
  save()}
function coins(){W=read();return W.coins}
function setCoins(v){W=read();v=Math.max(0,Math.round(+v||0));if(v<W.coins)W.spent+=W.coins-v;else if(v>W.coins)W.earned+=v-W.coins;W.coins=v;save()}

function spendLog(n,src,note){W.log.push({d:Date.now(),src,teks:'',base:-n,m:1,got:-n,note:String(note||'').slice(0,80)});if(W.log.length>300)W.log=W.log.slice(-300)}
function owns(key){W=read();return W.owned.includes(key)}
function price(slot,id){const w=(window.HQ_WARDROBE||[]).find(x=>x.slot===slot&&x.id===id);return w?w.price:0}
function buy(key){W=read();const [slot,id]=String(key).split(':');const w=(window.HQ_WARDROBE||[]).find(x=>x.slot===slot&&x.id===id);
  if(!w||W.owned.includes(key)||W.coins<w.price)return false;W.coins-=w.price;W.spent+=w.price;W.owned.push(key);spendLog(w.price,'shop',w.nm);save();return true}
function askPrize(id){W=read();const p=(window.HQ_PRIZES||[]).find(x=>x.id===id);if(!p||W.coins<p.price)return false;
  W.coins-=p.price;W.spent+=p.price;W.prizes.push({k:Date.now()+'-'+id,id,nm:p.nm,price:p.price,asked:Date.now(),st:'asked'});spendLog(p.price,'prize',p.nm);save();return true}
function settlePrize(k,give){W=read();const r=W.prizes.find(x=>x.k===k&&x.st==='asked');if(!r)return false;
  if(give){r.st='given';r.done=Date.now()}else{r.st='declined';r.done=Date.now();W.coins+=r.price;W.spent=Math.max(0,W.spent-r.price);W.log.push({d:Date.now(),src:'prize',teks:'',base:r.price,m:1,got:r.price,note:'Gems back: '+r.nm})}
  save();return true}

function pop(got,id,extra){
  if(!got)return;
  try{
    let el=document.getElementById('hqPop');
    if(!el){el=document.createElement('div');el.id='hqPop';el.setAttribute('role','status');
      el.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9999;background:#2a1030;color:#fff;border:2px solid #ffd166;border-radius:14px;padding:10px 16px;font:700 18px/1.3 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.45);text-align:center;max-width:92vw;pointer-events:none;transition:opacity .4s';
      document.body.appendChild(el)}
    const t=id?timing(id):'';
    el.textContent='+'+got+' Spotlight Gems'+(t==='ahead'?' (ahead of class ×2)':t==='now'?' (in class now ×1.5)':'')+(extra?' · '+extra:'');
    el.style.opacity='1';clearTimeout(pop.t);pop.t=setTimeout(()=>{el.style.opacity='0'},3200)
  }catch(e){}
}

function b64e(s){return btoa(unescape(encodeURIComponent(s)))}
function b64d(s){return decodeURIComponent(escape(atob(s)))}
function studioKeys(){const out=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('du-'))out.push(k)}}catch(e){}return out}
function exportCode(){
  const o={hq:read()};
  for(const k in GAME_KEYS){try{const r=localStorage.getItem(GAME_KEYS[k]);if(r)o[k]=JSON.parse(r)}catch(e){}}
  const st={};studioKeys().forEach(k=>{try{st[k]=localStorage.getItem(k)}catch(e){}});if(Object.keys(st).length)o.studio=st;
  return'AHQ1-'+b64e(JSON.stringify(o))}
function readCode(code){
  code=String(code||'').replace(/\s+/g,'');
  try{
    if(code.startsWith('AHQ1-')){const o=JSON.parse(b64d(code.slice(5)));if(!o||typeof o!=='object'||!o.hq)throw 0;
      const h=norm(o.hq);
      return{ok:true,what:`${h.coins} Spotlight Gems`+(o.detective?', Energy Detective progress':'')+(o.studio?', Starstitch Studio closet':''),
        apply(){try{localStorage.setItem(KEY,JSON.stringify(h));if(o.detective)localStorage.setItem(GAME_KEYS.detective,JSON.stringify(o.detective));
          if(o.studio&&typeof o.studio==='object')for(const k in o.studio)if(k.startsWith('du-')&&typeof o.studio[k]==='string')localStorage.setItem(k,o.studio[k]);
          W=read();return true}catch(e){return false}}}}
  }catch(e){}
  return{ok:false}}

window.HQ={KEY,TEKS,timing,LABEL,mult,earn,grant,tally,coins,setCoins,pop,owns,price,buy,askPrize,settlePrize,exportCode,readCode,schoolMonth,
  wallet(){return read()},
  saveWallet(w){W=norm(w);save()},
  inHQ:true};
})();
