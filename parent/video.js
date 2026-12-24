(function(){
'use strict';
const W=960,H=540,WPS=2.6,MIN_S=60,MAX_S=120,WATCHED=.85;
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const back=p=>{const c=1.6;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const okDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''));
const words=s=>String(s||'').trim().split(/\s+/).filter(Boolean).length;
const sentences=s=>(String(s||'').replace(/\s+/g,' ').match(/(?:[^.!?]|[.!?](?=[^\s"')\]]))+[.!?]*["')\]]*\s*/g)||[]).map(x=>x.trim()).filter(Boolean);
const fmtT=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

const PROPS={
  truck:(C,f)=>`<rect x="-52" y="-22" width="70" height="34" rx="6" fill="${f||C.acc}"/><path d="M18 -14 h20 l14 14 v12 h-34z" fill="${f||C.acc}"/><path d="M24 -9 h12 l9 9 h-21z" fill="${C.bg2}"/><rect x="-40" y="-34" width="34" height="8" rx="3" fill="${C.ink}"/><path d="M-30 -34 l6 -14 l6 14" fill="none" stroke="${C.ink}" stroke-width="4"/><circle cx="-30" cy="14" r="11" fill="#111" stroke="${C.ink}" stroke-width="3"/><circle cx="30" cy="14" r="11" fill="#111" stroke="${C.ink}" stroke-width="3"/><rect x="-52" y="-6" width="70" height="5" fill="${C.bg}" opacity=".35"/>`,
  crate:(C,f)=>`<rect x="-20" y="-20" width="40" height="40" rx="4" fill="${f||C.a3}" stroke="${C.bg}" stroke-width="3"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="${C.bg}" stroke-width="3" opacity=".55"/>`,
  bundle:(C,f)=>`<rect x="-14" y="-40" width="28" height="80" rx="5" fill="${f||C.a3}" stroke="${C.bg}" stroke-width="3"/><path d="M-14 -24 h28 M-14 -8 h28 M-14 8 h28 M-14 24 h28" stroke="${C.bg}" stroke-width="2" opacity=".5"/><text x="0" y="5" font-size="16" text-anchor="middle" font-weight="800" fill="${C.bg}">10</text>`,
  depot:(C,f)=>`<path d="M-60 -10 L0 -50 L60 -10 Z" fill="${C.line}"/><rect x="-54" y="-10" width="108" height="60" fill="${f||C.bg2}" stroke="${C.line}" stroke-width="4"/><rect x="-18" y="14" width="36" height="36" fill="${C.bg}"/>`,
  cloud:(C,f)=>`<g fill="${f||C.dim}"><circle cx="-26" cy="4" r="22"/><circle cx="2" cy="-10" r="30"/><circle cx="30" cy="4" r="22"/><rect x="-48" y="4" width="98" height="22" rx="11"/></g>`,
  rain:(C,f)=>`<g fill="${f||'#7d8da0'}"><circle cx="-26" cy="4" r="22"/><circle cx="2" cy="-10" r="30"/><circle cx="30" cy="4" r="22"/><rect x="-48" y="4" width="98" height="22" rx="11"/></g><path d="M-30 36 l-6 14 M-6 36 l-6 14 M18 36 l-6 14 M38 36 l-6 14" stroke="${C.a2}" stroke-width="4" stroke-linecap="round"/>`,
  drop:(C,f)=>`<path d="M0 -24 C10 -8 16 0 16 9 A16 16 0 0 1 -16 9 C-16 0 -10 -8 0 -24Z" fill="${f||C.a2}"/>`,
  bolt:(C,f)=>`<path d="M6 -40 L-16 6 H0 L-8 40 L18 -8 H2 Z" fill="${f||C.acc}"/>`,
  sun:(C,f)=>`<g stroke="${f||C.acc}" stroke-width="5" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="${(32*Math.cos(a*Math.PI/180)).toFixed(1)}" y1="${(32*Math.sin(a*Math.PI/180)).toFixed(1)}" x2="${(44*Math.cos(a*Math.PI/180)).toFixed(1)}" y2="${(44*Math.sin(a*Math.PI/180)).toFixed(1)}"/>`).join('')}</g><circle r="24" fill="${f||C.acc}"/>`,
  earth:(C,f)=>`<circle r="40" fill="${f||'#2f6fb0'}"/><path d="M-22 -26 c10 -6 22 2 18 12 c-4 8 -16 6 -20 14 c-4 6 -14 0 -12 -10 c2 -8 8 -12 14 -16z M10 6 c8 -4 20 2 18 12 c-2 10 -14 14 -20 8 c-6 -6 -4 -16 2 -20z" fill="#4fae6a"/>`,
  phase:(C,f,o)=>{const p=((+o||0)%1+1)%1,r=36,k=Math.cos(p*2*Math.PI)*r,lit=f||'#f3efd8';
    const right=p<.5,a=Math.abs(k),sweepOut=right?1:0,inner=(p<.25||p>.75)?(right?0:1):(right?1:0);
    return`<circle r="${r}" fill="#2a3340" stroke="${C.line}" stroke-width="2"/>`+(p<.01||p>.99?'':`<path d="M0 ${-r} A${r} ${r} 0 0 ${sweepOut} 0 ${r} A${a.toFixed(1)} ${r} 0 0 ${inner} 0 ${-r}Z" fill="${lit}"/>`)},
  house:(C,f)=>`<path d="M-34 -6 L0 -36 L34 -6Z" fill="${C.a3}"/><rect x="-28" y="-6" width="56" height="40" fill="${f||C.dim}"/><rect x="-8" y="10" width="16" height="24" fill="${C.bg2}"/>`,
  tree:(C,f)=>`<rect x="-5" y="4" width="10" height="34" fill="#7a5233"/><circle cx="0" cy="-14" r="26" fill="${f||'#3f9a5a'}"/><circle cx="-16" cy="2" r="16" fill="${f||'#3f9a5a'}"/><circle cx="16" cy="2" r="16" fill="${f||'#3f9a5a'}"/>`,
  rock:(C,f)=>`<path d="M-40 20 L-30 -12 L-6 -26 L22 -20 L40 4 L34 20 Z" fill="${f||'#8b8f99'}" stroke="${C.bg}" stroke-width="3"/>`,
  mountain:(C,f)=>`<path d="M-60 30 L-14 -40 L8 -10 L22 -26 L60 30Z" fill="${f||'#6d7a8c'}"/><path d="M-14 -40 L-24 -24 L-8 -22 Z" fill="#eef4fb"/>`,
  tornado:(C,f)=>`<g fill="none" stroke="${f||C.dim}" stroke-width="7" stroke-linecap="round"><path d="M-44 -40 h88"/><path d="M-34 -24 h66"/><path d="M-22 -8 h46"/><path d="M-12 8 h28"/><path d="M-4 24 h14"/></g>`,
  person:(C,f)=>`<circle cx="0" cy="-26" r="12" fill="${C.skin||'#d8a77f'}"/><path d="M-16 24 v-24 a16 16 0 0 1 32 0 v24z" fill="${f||C.a2}"/>`,
  flag:(C,f)=>`<line x1="-20" y1="-40" x2="-20" y2="40" stroke="${C.ink}" stroke-width="4"/><path d="M-20 -40 h44 l-10 14 l10 14 h-44z" fill="${f||C.acc}"/>`,
  book:(C,f)=>`<path d="M-44 -26 q22 -10 44 0 v52 q-22 -10 -44 0z" fill="${f||C.ink}"/><path d="M44 -26 q-22 -10 -44 0 v52 q22 -10 44 0z" fill="${f||C.ink}" opacity=".85"/><path d="M-36 -14 q14 -6 28 0 M-36 -2 q14 -6 28 0 M8 -14 q14 -6 28 0 M8 -2 q14 -6 28 0" stroke="${C.bg}" stroke-width="2" fill="none" opacity=".5"/>`,
  scroll:(C,f)=>`<rect x="-34" y="-30" width="68" height="60" fill="${f||'#e8dcc0'}"/><rect x="-40" y="-36" width="80" height="10" rx="5" fill="#b89a6a"/><rect x="-40" y="26" width="80" height="10" rx="5" fill="#b89a6a"/><path d="M-24 -14 h48 M-24 -2 h48 M-24 10 h34" stroke="#6b5a3e" stroke-width="3"/>`,
  umbrella:(C,f)=>`<path d="M-60 0 A60 50 0 0 1 60 0 Q45 -10 30 0 Q15 -10 0 0 Q-15 -10 -30 0 Q-45 -10 -60 0Z" fill="${f||C.acc}"/><path d="M0 0 V48 a8 8 0 0 1 -16 0" fill="none" stroke="${C.ink}" stroke-width="4"/>`,
  lamp:(C,f)=>`<path d="M-18 -14 L18 -14 L26 16 L-26 16Z" fill="${C.line}"/><ellipse cx="0" cy="16" rx="26" ry="7" fill="${f||C.acc}"/><rect x="-4" y="-34" width="8" height="20" fill="${C.line}"/>`,
  mask:(C,f)=>`<path d="M-30 -26 Q0 -36 30 -26 Q34 6 0 30 Q-34 6 -30 -26Z" fill="${f||C.ink}"/><path d="M-18 -10 q6 -6 12 0 M6 -10 q6 -6 12 0" stroke="${C.bg}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-12 10 q12 10 24 0" stroke="${C.bg}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  sadmask:(C,f)=>`<path d="M-30 -26 Q0 -36 30 -26 Q34 6 0 30 Q-34 6 -30 -26Z" fill="${f||C.a2}"/><path d="M-18 -6 q6 -6 12 0 M6 -6 q6 -6 12 0" stroke="${C.bg}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-12 16 q12 -10 24 0" stroke="${C.bg}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  candle:(C,f)=>`<rect x="-9" y="-10" width="18" height="44" rx="3" fill="${f||'#efe6d2'}"/><path d="M0 -30 q8 10 0 18 q-8 -8 0 -18z" fill="${C.acc}"/>`,
  ticket:(C,f)=>`<path d="M-44 -22 h88 v12 a10 10 0 0 0 0 20 v12 h-88 v-12 a10 10 0 0 0 0 -20z" fill="${f||C.acc}"/><path d="M20 -22 v44" stroke="${C.bg}" stroke-width="2" stroke-dasharray="4 4"/>`,
  gavel:(C,f)=>`<rect x="-30" y="-18" width="40" height="22" rx="4" fill="${f||'#a0703f'}" transform="rotate(-30)"/><rect x="-4" y="-6" width="56" height="8" rx="3" fill="#7a5233" transform="rotate(-30)"/>`,
  quill:(C,f)=>`<path d="M30 -40 Q-6 -20 -22 30 L-16 32 Q4 -10 30 -40Z" fill="${f||C.ink}"/><line x1="-22" y1="30" x2="-28" y2="42" stroke="${C.ink}" stroke-width="3"/>`,
  castle:(C,f)=>`<path d="M-50 40 V-10 h12 v-10 h10 v10 h12 V-30 h10 v-10 h12 v10 h10 v20 h12 v-10 h10 v10 h12 V40Z" fill="${f||C.line}"/><path d="M-8 40 v-22 a8 8 0 0 1 16 0 v22z" fill="${C.bg}"/>`,
  factory:(C,f)=>`<path d="M-50 40 V-4 l20 -14 v14 l20 -14 v14 l20 -14 V40Z" fill="${f||'#7a6a66'}"/><rect x="20" y="-44" width="14" height="84" fill="${f||'#7a6a66'}"/><circle cx="30" cy="-56" r="9" fill="#9aa0a8" opacity=".7"/><circle cx="40" cy="-70" r="12" fill="#9aa0a8" opacity=".5"/>`,
  ship:(C,f)=>`<path d="M-44 6 h88 l-14 20 h-60z" fill="${f||'#a0703f'}"/><line x1="0" y1="6" x2="0" y2="-44" stroke="${C.ink}" stroke-width="4"/><path d="M2 -42 L34 -2 H2Z" fill="#efe6d2"/><path d="M-2 -36 L-28 -2 H-2Z" fill="#efe6d2"/>`,
  cart:(C,f)=>`<rect x="-34" y="-18" width="68" height="26" rx="8" fill="${f||C.acc}"/><circle cx="-20" cy="12" r="8" fill="${C.ink}"/><circle cx="20" cy="12" r="8" fill="${C.ink}"/><circle cx="0" cy="-26" r="8" fill="${C.skin||'#d8a77f'}"/>`,
  cell:(C,f)=>`<ellipse rx="60" ry="42" fill="${f||'#4c8a5e'}" opacity=".85" stroke="${C.ink}" stroke-width="4"/><circle cx="10" cy="-4" r="16" fill="#7b4fa0" stroke="${C.ink}" stroke-width="3"/>`,
  bacteria:(C,f)=>`<rect x="-46" y="-20" width="92" height="40" rx="20" fill="${f||'#c7a24a'}" stroke="${C.ink}" stroke-width="4"/><path d="M-26 -2 q10 -10 20 0 t20 0 t18 0" stroke="#6b4a2a" stroke-width="4" fill="none"/>`,
  tipi:(C,f)=>`<path d="M0 -40 L32 34 H-32Z" fill="${f||'#c9a46b'}"/><path d="M0 34 v-22 l-8 22z" fill="${C.bg2}"/><path d="M-6 -48 L6 -32 M6 -48 L-6 -32" stroke="#7a5233" stroke-width="3"/>`,
  grasshouse:(C,f)=>`<path d="M-36 34 Q-38 -30 0 -42 Q38 -30 36 34Z" fill="${f||'#b99a4a'}"/><path d="M-20 34 Q-22 -20 0 -34 M20 34 Q22 -20 0 -34" stroke="#8a6f30" stroke-width="3" fill="none"/><rect x="-8" y="14" width="16" height="20" fill="${C.bg2}"/>`,
  fish:(C,f)=>`<path d="M-30 0 Q0 -22 26 0 Q0 22 -30 0Z" fill="${f||C.a2}"/><path d="M26 0 L42 -14 V14Z" fill="${f||C.a2}"/><circle cx="-14" cy="-3" r="3" fill="${C.bg}"/>`,
  buffalo:(C,f)=>`<path d="M-40 10 Q-44 -22 -10 -26 Q20 -30 34 -14 Q46 -4 40 10 Z" fill="${f||'#6b4a2a'}"/><rect x="-34" y="8" width="8" height="20" fill="${f||'#6b4a2a'}"/><rect x="24" y="8" width="8" height="20" fill="${f||'#6b4a2a'}"/><path d="M38 -12 q10 -8 8 -18" stroke="#e8dcc0" stroke-width="3" fill="none"/>`,
  corn:(C,f)=>`<path d="M0 34 V-30" stroke="#3f9a5a" stroke-width="5"/><path d="M0 0 q-20 -6 -26 -24 M0 10 q20 -6 26 -24" stroke="#3f9a5a" stroke-width="4" fill="none"/><ellipse cx="0" cy="-30" rx="7" ry="14" fill="${f||'#e9c44a'}"/>`,
  mission:(C,f)=>`<path d="M-50 40 V-6 h100 V40Z" fill="${f||'#e8dcc0'}"/><path d="M-18 -6 V-30 q18 -22 36 0 V-6Z" fill="${f||'#e8dcc0'}"/><path d="M0 -52 v18 M-7 -45 h14" stroke="#7a5233" stroke-width="4"/><path d="M-10 40 v-24 a10 10 0 0 1 20 0 v24z" fill="#7a5233"/>`,
  fort:(C,f)=>`<path d="M-54 40 V-14 h108 V40Z" fill="${f||'#a07a52'}"/><path d="M-54 -14 v-10 h10 v10 h10 v-10 h10 v10 h10 v-10 h10 v10 h10 v-10 h10 v10 h10 v-10 h10 v10 h8 v-10 h10 v10" fill="${f||'#a07a52'}"/><rect x="-10" y="14" width="20" height="26" fill="#4a3220"/>`,
  oil:(C,f)=>`<path d="M-24 40 L0 -44 L24 40 M-16 12 h32 M-10 -12 h20" stroke="${f||C.ink}" stroke-width="4" fill="none"/>`,
  thermo:(C,f)=>`<rect x="-10" y="-60" width="20" height="100" rx="10" fill="${C.bg2}" stroke="${C.ink}" stroke-width="3"/><circle cx="0" cy="48" r="16" fill="${f||C.bad}" stroke="${C.ink}" stroke-width="3"/>`,
  compass:(C,f)=>`<circle r="30" fill="none" stroke="${C.dim}" stroke-width="3"/><path d="M0 -40 L8 0 L0 -6 L-8 0Z" fill="${f||C.acc}"/><text x="0" y="-44" font-size="16" text-anchor="middle" font-weight="800" fill="${f||C.acc}">N</text>`,
  pan:(C,f)=>`<path d="M-50 0 h100 l-14 22 h-72z" fill="${f||C.dim}"/>`,
  star:(C,f)=>`<path d="M0 -30 L8 -9 L30 -9 L12 4 L19 26 L0 13 L-19 26 L-12 4 L-30 -9 L-8 -9Z" fill="${f||C.acc}"/>`,
  gear:(C,f)=>`<circle r="26" fill="none" stroke="${f||C.dim}" stroke-width="10" stroke-dasharray="10 7"/><circle r="18" fill="${f||C.dim}"/><circle r="7" fill="${C.bg}"/>`,
  spring:(C,f)=>`<path d="M-60 0 ${Array.from({length:12},(_,i)=>`q5 ${i%2?24:-24} 10 0`).join(' ')}" fill="none" stroke="${f||C.a2}" stroke-width="4"/>`,
  bulb:(C,f)=>`<circle cx="0" cy="-8" r="20" fill="${f||C.acc}"/><rect x="-10" y="10" width="20" height="14" rx="3" fill="${C.dim}"/>`,
  battery:(C,f)=>`<rect x="-30" y="-14" width="56" height="28" rx="4" fill="${f||C.good}"/><rect x="26" y="-6" width="6" height="12" fill="${C.ink}"/>`
};
function bg(name,C){
  const g=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  switch(name){
    case'sky':return`<defs>${g('hvSky','#3c4c63','#1b2635')}</defs><rect width="${W}" height="${H}" fill="url(#hvSky)"/><rect y="440" width="${W}" height="100" fill="#2a3a2c"/>`;
    case'night':return`<rect width="${W}" height="${H}" fill="#070b16"/><g fill="#cfd8ea" opacity=".6">${[[80,60],[200,120],[330,40],[520,90],[690,50],[850,130],[900,40],[140,300],[880,330],[60,460],[760,470]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`;
    case'map':return`<rect width="${W}" height="${H}" fill="#0c2230"/><path d="${Array.from({length:12},(_,i)=>`M${i*80} 0 V${H}`).join('')}${Array.from({length:7},(_,i)=>`M0 ${i*80} H${W}`).join('')}" stroke="#16384b" stroke-width="2"/>`;
    case'stage':return`<defs><radialGradient id="hvSpot" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="${C.glow||'#5a3a6e'}" stop-opacity=".55"/><stop offset="1" stop-color="${C.bg}" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="${C.bg}"/><ellipse cx="480" cy="300" rx="420" ry="260" fill="url(#hvSpot)"/><rect y="470" width="${W}" height="70" fill="#2a1424"/><path d="M0 0 H70 Q50 270 74 540 H0Z M${W} 0 H${W-70} Q${W-50} 270 ${W-74} 540 H${W}Z" fill="${C.curtain||'#7a1f3a'}"/><path d="M0 0 H${W} V26 Q${W*.75} 46 ${W/2} 26 Q${W/4} 46 0 26Z" fill="${C.curtain||'#7a1f3a'}"/>`;
    case'gothic':return`<rect width="${W}" height="${H}" fill="${C.bg}"/><path d="M380 520 V170 Q480 40 580 170 V520" fill="none" stroke="${C.line}" stroke-width="10" opacity=".55"/><path d="M480 72 V520 M380 300 H580" stroke="${C.line}" stroke-width="5" opacity=".4"/><rect y="490" width="${W}" height="50" fill="#1a0e1c"/>`;
    case'page':return`<rect width="${W}" height="${H}" fill="${C.bg}"/><rect x="60" y="40" width="840" height="460" rx="14" fill="#efe6d2" opacity=".07" stroke="${C.line}" stroke-width="3"/>`;
    default:/* radar */return`<rect width="${W}" height="${H}" fill="${C.bg}"/><g fill="none" stroke="${C.grid||'#15324a'}" stroke-width="2">${[120,220,320,420].map(r=>`<circle cx="${W/2}" cy="${H/2}" r="${r}"/>`).join('')}<path d="M${W/2} 0 V${H} M0 ${H/2} H${W}"/></g>`}}

const VERBS={in:.5,out:.5,pop:.5,move:.9,by:.9,grow:.6,draw:1,count:1.2,swap:.4,col:.3,hl:.8,orbit:1.6,spin:1,pulse:2.4,float:3,loop:2};
const WIGGLE={pulse:1,float:1,loop:1};
function flat(els,out,par){(els||[]).forEach(e=>{if(!obj(e))return;out.push({e,par});if(e.k==='g')flat(e.kids,out,e)});return out}
function parse(str){const acts=[];String(str||'').split(';').map(s=>s.trim()).filter(Boolean).forEach(s=>{
  const p=s.split(/\s+/),v=p.shift(),id=p.shift();let at=0,d=null;const args=[];
  p.forEach(x=>{if(x[0]==='@')at=+x.slice(1);else if(x==='~*')d='*';else if(x[0]==='~')d=+x.slice(1);else args.push(x)});
  acts.push({v,id,args,at,d:d==null?VERBS[v]:d,src:s})});return acts}
function compile(video,rate,opt){rate=+rate||1;opt=opt||{};const sc=[];let t=0;
  (video.scenes||[]).forEach((s,si)=>{const reg={},list=flat(s.els,[],null);list.forEach(x=>{if(x.e.id)reg[x.e.id]=x.e});
    const beats=[];let lt=0;
    (s.beats||[]).forEach((b,bi)=>{const acts=parse(b.do),rd=words(b.say)/(WPS*rate)+0.7;let end=0;acts.forEach(a=>{end=Math.max(end,a.at+(a.d==='*'?VERBS[a.v]:a.d))});
      const dur=Math.max(rd,end+0.35,+b.min||0);acts.forEach(a=>{if(a.d==='*')a.d=Math.max(.5,dur-a.at)});
      beats.push({si,bi,say:b.say,sents:sentences(b.say),acts,t0:lt,dur,actEnd:end,g0:t+lt});lt+=dur});
    const first={},drawn={},gone={};beats.forEach(b=>b.acts.forEach(a=>{if(!(a.id in first)&&!WIGGLE[a.v])first[a.id]=a.v;if(a.v==='draw')drawn[a.id]=1}));
    const seen=[];if(!opt.noAuto)beats.forEach(b=>{b.acts.forEach(a=>{if(a.v==='out')gone[a.id]=1;else if(a.v==='in'||a.v==='pop')delete gone[a.id]});
      let fin=0;b.acts.forEach(a=>{fin=Math.max(fin,a.at+a.d)});const left=b.dur-fin;
      const ok=a=>!WIGGLE[a.v]&&a.v!=='out'&&!gone[a.id]&&reg[a.id];
      const cand=b.acts.filter(ok).sort((x,y)=>(y.at+y.d)-(x.at+x.d))[0]||seen.filter(ok).pop();/* everything this beat touched left: breathe an earlier one */
      b.acts.forEach(a=>{if(!a.auto)seen.push(a)});
      if(left>=1.2&&cand)b.acts.push({v:'pulse',id:cand.id,args:['.03','2.6'],at:fin,d:left,auto:1,src:'(auto) pulse '+cand.id})});
    sc.push({si,title:s.title,bg:s.bg,els:s.els||[],ph:Array.isArray(s.ph)?s.ph:[],stack:s.stack,reg,beats,first,drawn,t0:t,dur:lt});t+=lt});
  return{scenes:sc,total:t,beats:sc.flatMap(s=>s.beats)}}
function gaps(video,opt){const c=compile(video,1,opt);return c.scenes.map(S=>{const iv=[];S.beats.forEach(b=>b.acts.forEach(a=>iv.push([b.t0+a.at,b.t0+a.at+a.d])));iv.sort((a,b)=>a[0]-b[0]);
  let cur=0,g=0;for(const [s,e] of iv){if(s>cur)g=Math.max(g,s-cur);cur=Math.max(cur,e)}return Math.max(g,S.dur-cur)})}
function still(video){const c=compile(video,1,{noAuto:1});return c.scenes.map(S=>{const iv=[];S.beats.forEach(b=>b.acts.forEach(a=>{if(a.v==='pulse'&&Math.abs(+a.args[0]||.04)<.04)return;iv.push([b.t0+a.at,b.t0+a.at+a.d])}));iv.sort((a,b)=>a[0]-b[0]);
  let cur=0,g=0,at=0;for(const [s,e] of iv){if(s-cur>g){g=s-cur;at=cur}cur=Math.max(cur,e)}if(S.dur-cur>g){g=S.dur-cur;at=cur}return{gap:g,at}})}
function mvTo(e,i,n,port){const q=port&&Array.isArray(e.pm)?e.pm[i-1]:null;return Array.isArray(q)&&q.length===2?[+q[0],+q[1]]:[n[0],n[1]]}
function anchor(e){return e.k==='l'?[0,0]:e.k==='p'?[0,0]:[+e.x||0,+e.y||0]}
function pivot(e){if(e.k==='r')return[(+e.x||0)+(+e.w||0)/2,(+e.y||0)+(+e.h||0)/2];if(e.k==='l')return[((+e.x1||0)+(+e.x2||0))/2,((+e.y1||0)+(+e.y2||0))/2];if(e.k==='p')return e.px!=null||e.py!=null?[+e.px||0,+e.py||0]:pathMid(e.d);return[+e.x||0,+e.y||0]}
function pathMid(d){d=String(d||'');if(/[a-z]/.test(d.replace(/e[-+]?\d/g,'')))return[0,0];const n=(d.match(/-?\d*\.?\d+/g)||[]).map(Number);if(n.length<2)return[0,0];
  let a=1e9,b=1e9,c=-1e9,f=-1e9;for(let i=0;i+1<n.length;i+=2){a=Math.min(a,n[i]);c=Math.max(c,n[i]);b=Math.min(b,n[i+1]);f=Math.max(f,n[i+1])}return[(a+c)/2,(b+f)/2]}
function sortedActs(S){if(S._acts)return S._acts;const acts=[];S.beats.forEach(b=>b.acts.forEach(a=>acts.push({a,start:b.t0+a.at})));acts.sort((x,y)=>x.start-y.start);
  try{Object.defineProperty(S,'_acts',{value:acts,enumerable:false})}catch(e){}return acts}
function stateAt(S,T,calm,port){const st={},mi={};
  for(const id in S.reg){const e=S.reg[id],f=S.first[id];st[id]={dx:0,dy:0,s:e.sc0!=null?+e.sc0:1,o:e.o!=null?+e.o:(f==='in'||f==='pop'?0:1),dr:S.drawn[id]?0:1,n:e.n0!=null?+e.n0:0,ti:0,f:null,rot:0,hl:0,ox:0,oy:0,os:1}}
  for(const {a,start} of sortedActs(S)){if(T<start)break;const x=st[a.id];if(!x)continue;const e=S.reg[a.id];const d=Math.max(.01,a.d);
    const p=clamp((T-start)/d,0,1),fade=clamp((T-start)/(calm?.3:d),0,1),k=calm?1:ease(p),n=a.args.map(Number);
    if(p<=0&&!calm)continue;
    if(WIGGLE[a.v]){if(calm||p>=1)continue;const el=T-start,env=Math.min(1,el/.4,(d-el)/.4);
      if(a.v==='pulse')x.os*=1+(n[0]||.04)*Math.sin(2*Math.PI*el/(n[1]||2.4))*env;
      else if(a.v==='float'){const w=Math.sin(2*Math.PI*el/(n[1]||3));x.oy+=(a.args.length?n[0]:6)*w*env;if(n[2])x.ox+=n[2]*Math.cos(2*Math.PI*el/(n[1]||3))*env}
      else if(a.v==='loop'){const f=(el/(n[2]||2))%1;x.ox+=(n[0]||0)*f;x.oy+=(n[1]||0)*f}
      continue}
    switch(a.v){
      case'in':x.o=x.o+(1-x.o)*(calm?fade:k);break;
      case'out':x.o=x.o*(1-(calm?fade:k));break;
      case'pop':x.o=calm?fade:Math.min(1,p*2.5);if(!calm)x.s=.3+.7*back(p);break;
      case'move':{const [ax,ay]=anchor(e),q=mvTo(e,mi[a.id]=(mi[a.id]||0)+1,n,port),tx=q[0]-ax,ty=q[1]-ay;x.dx+=(tx-x.dx)*k;x.dy+=(ty-x.dy)*k;break}
      case'by':{const sx=x.dx,sy=x.dy;x.dx=sx+(n[0]||0)*k;x.dy=sy+(n[1]||0)*k;break}
      case'grow':x.s+=((n[0]||1)-x.s)*k;break;
      case'draw':x.dr+=((a.args.length?n[0]:1)-x.dr)*k;break;
      case'count':{const from=a.args.length>1?n[0]:x.n,to=a.args.length>1?n[1]:n[0];x.n=from+(to-from)*k;break}
      case'swap':{const nv=n[0]||0;if(calm){x.ti=nv}else{x.ti=p<.5?x.ti:nv;x.o=x.o*Math.abs(1-2*p)}break}
      case'col':x.f=a.args[0];break;
      case'hl':if(!calm&&p<1)x.hl=Math.sin(Math.PI*p);break;
      case'orbit':{const [ax,ay]=anchor(e),ang=((n[3]||0)+((n[4]||0)-(n[3]||0))*(calm?1:p))*Math.PI/180;x.dx=n[0]+n[2]*Math.cos(ang)-ax;x.dy=n[1]+n[2]*Math.sin(ang)-ay;break}
      case'spin':x.rot+=((n[0]||0)-x.rot)*k;break}}
  return st}

function validate(v,o){o=o||{};const bad=[],say=m=>bad.push((v&&v.id||'?')+': '+m);
  if(!obj(v)){return['not an object']}
  if(!/^[a-z0-9-]{3,40}$/.test(v.id||''))say('id must be lower-case letters, digits and dashes');
  if(!v.title||!String(v.title).trim())say('no title');if(v.st!=null&&!(String(v.st).trim()&&String(v.st).length<=24))say('short title (st) must be 1 to 24 letters');if(!v.sum||!String(v.sum).trim())say('no summary');if(!v.next||!String(v.next).trim())say('no "leads to" line');
  if(o.teks&&!o.teks[v.teks])say('TEKS '+v.teks+' is not in this HQ');
  if(o.teks&&o.teks[v.teks]&&o.teks[v.teks].sub!==v.sub)say('subject does not match its TEKS');
  const S=v.scenes||[];if(S.length<3||S.length>6)say(S.length+' scenes (want 3 to 6)');
  S.forEach((s,si)=>{const L=flat(s.els,[],null),ids={};if(!s.title)say('scene '+(si+1)+' has no title');
    if(L.length>40)say('scene '+(si+1)+' has '+L.length+' elements (40 at most)');
    L.forEach(({e})=>{if(!e.k||!'rctlpug'.includes(e.k))say('scene '+(si+1)+': unknown element kind '+e.k);if(e.id){if(ids[e.id])say('scene '+(si+1)+': element id used twice: '+e.id);ids[e.id]=1}
      if(e.k==='u'&&!PROPS[e.use])say('scene '+(si+1)+': unknown prop '+e.use);if(e.k==='t'&&!String(e.t||'').trim()&&!(e.ts&&e.ts.length))say('scene '+(si+1)+': empty words '+e.id)});
    if(!(s.beats||[]).length)say('scene '+(si+1)+' has no beats');
    if(s.ph!=null){if(!Array.isArray(s.ph))say('scene '+(si+1)+': ph must be a list');else s.ph.forEach(q=>{if(!Array.isArray(q)||isNaN(+q[0])||isNaN(+q[1])||typeof q[2]!=='string'||(q[3]!=null&&!(+q[3]>=0))||(q.length>4&&(isNaN(+q[4])||isNaN(+q[5]))))say('scene '+(si+1)+': odd phone layout entry '+JSON.stringify(q));
      else q[2].split(/\s+/).filter(Boolean).forEach(id=>{if(!ids[id])say('scene '+(si+1)+': phone layout names no element '+id)})})}
    {const nm={};(s.beats||[]).forEach(b=>parse(b.do).forEach(a=>{if(a.v==='move')nm[a.id]=(nm[a.id]||0)+1}));
     L.forEach(({e})=>{if(e.pm==null)return;if(!Array.isArray(e.pm)||e.pm.some(q=>q!=null&&!(Array.isArray(q)&&q.length===2&&q.every(x=>isFinite(+x))))||e.pm.length>(nm[e.id]||0))say('scene '+(si+1)+': '+e.id+' phone moves (pm) must be one [x, y] or null for each of its moves')})}
    L.forEach(({e})=>{if(e.pt!=null&&(e.k!=='t'||e.ts||String(e.pt).replace(/\s+/g,' ').trim()!==String(e.t||'').replace(/\s+/g,' ').trim()))say('scene '+(si+1)+': '+e.id+' phone words (pt) must be the same words as t, with other line breaks')});
    {const fv={};(s.beats||[]).forEach(b=>parse(b.do).forEach(a=>{if(!(a.id in fv)&&!WIGGLE[a.v])fv[a.id]=a.v}));L.forEach(({e})=>{if(e.id&&e.o!=null&&+e.o>0&&(fv[e.id]==='in'||fv[e.id]==='pop'))say(`scene ${si+1}: ${e.id} fades in but starts at opacity ${e.o}, so it shows before its moment (use a see-through colour)`)})}
    (s.beats||[]).forEach((b,bi)=>{if(words(b.say)<3)say(`scene ${si+1} beat ${bi+1}: narration too short`);
      parse(b.do).forEach(a=>{if(!(a.v in VERBS))say(`scene ${si+1} beat ${bi+1}: unknown verb "${a.v}"`);else if(!ids[a.id])say(`scene ${si+1} beat ${bi+1}: "${a.src}" names no element in the scene`);
        if(!(a.at>=0&&a.at<=20)||!(a.d==='*'||a.d>0&&a.d<=20))say(`scene ${si+1} beat ${bi+1}: odd timing in "${a.src}"`);
        if(a.v==='draw'){const e=L.find(z=>z.e.id===a.id);if(e&&e.e.k==='l'&&Math.hypot((+e.e.x2||0)-(+e.e.x1||0),(+e.e.y2||0)-(+e.e.y1||0))<1)say(`scene ${si+1} beat ${bi+1}: "${a.src}" draws a line with no length`)}
        if(a.v==='col'){const e=L.find(z=>z.e.id===a.id);if(e&&e.e.k==='u')say(`scene ${si+1} beat ${bi+1}: "${a.src}" cannot recolour a prop`)}
        const need={move:2,by:2,grow:1,count:1,swap:1,col:1,orbit:5,spin:1}[a.v]||0;if(a.args.length<need)say(`scene ${si+1} beat ${bi+1}: "${a.src}" needs ${need} numbers`);
        if(a.v!=='col'&&a.args.some(x=>isNaN(+x)))say(`scene ${si+1} beat ${bi+1}: "${a.src}" has a word where a number goes`);
        if(a.v==='swap'){const e=L.find(z=>z.e.id===a.id);if(!e||!e.e.ts||!(+a.args[0]<e.e.ts.length))say(`scene ${si+1} beat ${bi+1}: "${a.src}" swaps to text that is not there`)}})})});
  const T=compile(v,1).total;if(T<MIN_S||T>MAX_S)say(`runs ${Math.round(T)} s (want ${MIN_S} to ${MAX_S})`);
  const Q=v.check||[];if(Q.length!==2)say(Q.length+' check questions (want exactly 2)');
  Q.forEach((q,i)=>{if(!q||!String(q.q||'').trim())say('check '+(i+1)+' has no question');const c=(q&&q.c)||[];if(c.length<3||c.length>4)say('check '+(i+1)+' needs 3 or 4 choices');
    const lc=c.map(x=>String(x).trim().toLowerCase());if(new Set(lc).size!==lc.length||lc.some(x=>!x))say('check '+(i+1)+' has a repeated or empty choice, so it may not have exactly one right answer');
    if(!q||!String(q.why||'').trim())say('check '+(i+1)+' has no "why"')});
  return bad}
function validateAll(list,o){const bad=[],seen={};(list||[]).forEach(v=>{if(v&&seen[v.id])bad.push(v.id+': id used twice');if(v)seen[v.id]=1;bad.push(...validate(v,o))});return bad}

function norm(x){const o={};if(!obj(x))return o;for(const k in x){if(!/^[a-z0-9-]{1,40}$/.test(k)||!obj(x[k]))continue;const r=x[k];
  o[k]={w:Math.max(0,Math.min(9999,Math.round(+r.w||0))),last:okDay(r.last)?r.last:'',done:r.done?1:0,pd:okDay(r.pd)?r.pd:''}}return o}

let CFG={videos:[],theme:{col:{}},track:true},P=null,TH=null;
const CSS=`
.hv-wrap{position:fixed;inset:0;z-index:10060;background:rgba(3,6,12,.82);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:14px 10px 20px}
.hv{width:min(980px,100%);background:var(--hv-panel);color:var(--hv-ink);border:3px solid var(--hv-acc);border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.6);padding:12px;font-family:inherit}
.hv.theater{width:100%;max-width:none;min-height:100%;border-radius:0;border-width:0;padding:8px 12px}
.hv-top{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-bottom:8px}
.hv-kick{font-size:14px;font-weight:800;letter-spacing:.5px;text-transform:uppercase;color:var(--hv-acc)}
.hv h2{margin:2px 0 0;font-size:clamp(20px,2.8vw,30px);line-height:1.15}
.hv-stage{position:relative;background:#000;border-radius:14px;overflow:hidden;aspect-ratio:16/9}
.hv-svg{position:absolute;inset:0}
.hv-stage svg{display:block;width:100%;height:100%;transition:opacity .3s}
.hv.theater .hv-stage{max-height:calc(100vh - 300px);margin:0 auto;aspect-ratio:16/9;width:auto;max-width:100%}
.hv.theater .hv-top{margin-bottom:4px}.hv.theater h2{font-size:22px}
.hv-scene{position:absolute;left:10px;top:8px;background:rgba(0,0,0,.6);color:#fff;border-radius:10px;padding:3px 10px;font-size:15px;font-weight:700;pointer-events:none}
.hv-cap{box-sizing:border-box;height:calc(4.2em + 16px);overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;margin-top:8px;background:#000;color:#fff;border-radius:12px;padding:8px 14px;font-size:20px;line-height:1.4;font-weight:600}
.hv-cap .now{color:var(--hv-acc)}.hv-cap .dimc{opacity:.7}.hv-capin{flex:none}
.hv-cap[hidden]{display:none}
.hv-st{display:none}
.hv-bar{position:relative;margin:10px 4px 4px;height:28px}
.hv-bar input{position:absolute;inset:0;width:100%;margin:0;accent-color:var(--hv-acc);height:28px;background:transparent}
.hv-mk{position:absolute;top:2px;width:4px;height:24px;border-radius:2px;background:var(--hv-acc);opacity:.75;pointer-events:none;transform:translateX(-2px)}
.hv-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px}
.hv-top button,.hv-ctl button,.hv-end button,.hv-q button{font:inherit;font-weight:800;font-size:16px;color:var(--hv-ink);min-height:46px;min-width:46px;padding:6px 12px;border-radius:12px;border:2px solid var(--hv-line);background:var(--hv-panel2);cursor:pointer}
.hv-ctl button.pp{background:var(--hv-acc);border-color:var(--hv-acc);color:#1a1200;min-width:104px}
.hv-ctl button[aria-pressed="true"]{border-color:var(--hv-acc)}
.hv-time{font-size:15px;font-weight:700;opacity:.85;margin-left:auto;white-space:nowrap}
.hv-x{margin-left:auto}
.hv-end,.hv-q{position:absolute;inset:0;overflow:auto;background:var(--hv-panel);padding:18px 22px;display:flex;flex-direction:column;gap:10px}
.hv-q h3,.hv-end h3{margin:0;font-size:24px}.hv-q p,.hv-end p{margin:0;font-size:19px;line-height:1.45}
.hv-q .ch{display:grid;gap:8px}.hv-q p[tabindex]{outline:none}.hv-q .ch button{text-align:left;font-weight:700;font-size:18px}
.hv-q .ch button.right{border-color:#5fd17a;background:#12301f}.hv-q .ch button.wrong{border-color:#ff5a5f;background:#3a1416}
.hv-q .fb b{color:var(--hv-acc)}
.hv-end .row{display:flex;flex-wrap:wrap;gap:10px}.hv-end button.pri{background:var(--hv-acc);border-color:var(--hv-acc);color:#1a1200}
.hv-shelf{margin-top:14px}.hv-shelf h3{margin:0 0 4px}
.hv-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin-top:8px}
.hv-card{text-align:left;display:flex;flex-direction:column;gap:4px;border-radius:14px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);color:inherit;font:inherit;padding:10px 12px;cursor:pointer;min-height:84px}
.hv-card b{font-size:18px}.hv-card span{font-size:15px;opacity:.85}.hv-card .ok{color:var(--grn,#5fd17a);font-weight:800;opacity:1}
.hv-watch{font:inherit;font-weight:800;border-radius:999px;border:2px solid var(--yel,#ffc83d);background:transparent;color:inherit;padding:6px 14px;min-height:44px;cursor:pointer}
.hv-chip{display:inline-block;border-radius:999px;border:2px solid var(--yel,#ffc83d);padding:1px 10px;font-size:14px;font-weight:800;cursor:pointer}
@media(max-width:600px){.hv-lt{display:none}.hv-st{display:inline}.hv-wrap{padding:0}.hv{border-radius:0;border-width:0;padding:8px;min-height:100%;box-sizing:border-box}.hv h2{font-size:20px}.hv-top button{min-height:42px}
 .hv-top>div{min-width:0;flex:1 1 auto}.hv h2,.hv-kick{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv h2{font-size:19px;height:1.2em;line-height:1.2}.hv-x{flex:none;white-space:nowrap}
 .hv-stage,.hv.theater .hv-stage{aspect-ratio:auto;width:100%;height:clamp(240px,47vh,410px);max-height:none}
 .hv-svg{top:26px}.hv-scene{top:3px;left:8px;right:8px;padding:2px 8px;background:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.9}
 .hv-cap{font-size:17px;padding:6px 10px;height:calc(8em + 12px)}.hv-ctl{gap:4px;flex-wrap:wrap}.hv-ctl button{flex:1 1 0;min-width:40px;padding:4px 2px;font-size:15px}.hv-ctl button.pp{flex:1.7 1 0;min-width:70px}.hv-time{flex-basis:100%;margin-left:0;order:-1}.hv-q,.hv-end{padding:10px 12px}.hv-q h3,.hv-end h3{font-size:19px}.hv-q p,.hv-end p{font-size:16px}.hv-q .ch button{font-size:16px;min-height:44px}.hv-scene{font-size:13px}}
html.hq-hc .hv{background:#000!important;border-color:#fff!important}html.hq-hc .hv-cap{border:2px solid #fff}
`;
function css(){if(document.getElementById('hvCss'))return;const s=document.createElement('style');s.id='hvCss';s.textContent=CSS;document.head.appendChild(s)}
function theme(){return TH||CFG.theme||{}}
function C(){return Object.assign({bg:'#07121c',bg2:'#10273a',panel:'#0f1d29',panel2:'#1b3043',ink:'#eef4fb',dim:'#9fb6c9',acc:'#ffc83d',a2:'#35c2b4',a3:'#ff8a4c',good:'#5fd17a',bad:'#ff6b6b',line:'#2c4760'},theme().col||{})}
function col(c){const P=C();return c&&P[c]?P[c]:c}
function calm(){try{return window.HQ_PREFS?HQ_PREFS.calm():!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function rate(){try{return window.HQ_PREFS?HQ_PREFS.rate():.95}catch(e){return .95}}

function shape(e){const f=e.f==null?'':esc(col(e.f)),s=e.s==null?'':esc(col(e.s)),sw=+(e.sw!=null?e.sw:3)||0;
  switch(e.k){
    case'r':return`<rect x="${+e.x||0}" y="${+e.y||0}" width="${+e.w||0}" height="${+e.h||0}" rx="${e.rx!=null?e.rx:8}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw}"`:''}/>`;
    case'c':return`<circle cx="${+e.x||0}" cy="${+e.y||0}" r="${+e.r||10}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${sw}"`:''}/>`;
    case'l':{const d=`M${+e.x1||0} ${+e.y1||0} L${+e.x2||0} ${+e.y2||0}`;let h=`<path data-dr="1"${e.dash?` data-dash="${esc(e.dash)}"`:' pathLength="1"'} d="${d}" stroke="${s||C().ink}" stroke-width="${+e.sw||5}" stroke-linecap="${e.cap==='butt'?'butt':'round'}" fill="none"${e.dash?` stroke-dasharray="${esc(e.dash)}"`:''}/>`;
      if(e.ar){const a=Math.atan2((+e.y2||0)-(+e.y1||0),(+e.x2||0)-(+e.x1||0)),L=18,x=+e.x2||0,y=+e.y2||0;h+=`<path data-head="1" d="M${x} ${y} L${(x-L*Math.cos(a-.45)).toFixed(1)} ${(y-L*Math.sin(a-.45)).toFixed(1)} L${(x-L*Math.cos(a+.45)).toFixed(1)} ${(y-L*Math.sin(a+.45)).toFixed(1)}Z" fill="${s||C().ink}"/>`}return h}
    case'p':return`<path data-dr="1"${e.dash?` data-dash="${esc(e.dash)}"`:' pathLength="1"'} d="${esc(e.d)}" fill="${f||'none'}"${s||!f?` stroke="${s||C().ink}" stroke-width="${+e.sw||4}" stroke-linecap="round" stroke-linejoin="round"`:''}${e.dash?` stroke-dasharray="${esc(e.dash)}"`:''}/>`;
    case't':{const z=e.z||32,lines=String((e.ts?e.ts[0]:txtOf(e))||'').split('\n');return`<text style="white-space:pre" x="${+e.x||0}" y="${+e.y||0}" font-size="${z}" font-weight="${e.w||800}" text-anchor="${e.a==='s'?'start':e.a==='e'?'end':'middle'}" fill="${f||C().ink}" paint-order="stroke" stroke="${esc(col(e.halo)||C().bg)}" stroke-width="${Math.max(3,z*.14).toFixed(1)}" stroke-linejoin="round" font-family="inherit">${lines.map((ln,i)=>`<tspan x="${+e.x||0}" dy="${i?z*1.15:0}">${esc(ln.replace('{n}',e.n0!=null?Math.round(e.n0):''))}</tspan>`).join('')}</text>`}
    case'u':{const fn=PROPS[e.use];return`<g transform="translate(${+e.x||0} ${+e.y||0}) scale(${+e.sc||1})">${fn?fn(C(),e.f==null?'':esc(col(e.f)),e.opt):''}</g>`}
    case'g':{let cp='';if(Array.isArray(e.clip)&&e.clip.length===4){const cid='hvc'+hash(String(e.id)+e.clip.join(','));cp=`<clipPath id="${cid}"><rect x="${+e.clip[0]||0}" y="${+e.clip[1]||0}" width="${+e.clip[2]||0}" height="${+e.clip[3]||0}"/></clipPath>`;
      return`${cp}<g clip-path="url(#${cid})"><g transform="translate(${+e.x||0} ${+e.y||0})">${(e.kids||[]).map(node).join('')}</g></g>`}
      return`<g transform="translate(${+e.x||0} ${+e.y||0})">${(e.kids||[]).map(node).join('')}</g>`}}
  return''}
function node(e){return`<g data-v="${esc(e.id||'')}">${shape(e)}</g>`}
function txtOf(e){return P&&P.port&&e.id&&P.wrap&&P.wrap[e.id]!=null&&!e.ts?P.wrap[e.id]:P&&P.port&&e.pt!=null&&!e.ts?String(e.pt):e.t}

function sceneSvg(S){const b=S.bg||theme().bg||'radar',c=C(),fill=b==='night'?'#070b16':b==='map'?'#0c2230':b==='sky'?'#1b2635':c.bg;
  return`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(S.title)}" font-family="system-ui,-apple-system,'Segoe UI',sans-serif"><rect x="${-W}" y="${-H}" width="${3*W}" height="${3*H}" fill="${esc(fill)}"/>${bg(b,c)}${ambSvg(b,c)}${S.els.map(node).join('')}</svg>`}

function open(id,o){css();const v=(CFG.videos||[]).find(x=>x.id===id);if(!v)return false;
  let comp;try{comp=compile(v,rate()/.95);if(!comp.total||!comp.scenes.length)return false}catch(e){return false}  /* a broken script never opens a broken player */
  close();o=o||{};TH=(CFG.themeOf&&CFG.themeOf(v))||CFG.theme||{};
  try{if(window.SV)SV.stop()}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  const wrap=document.createElement('div');wrap.className='hv-wrap';wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label','Video: '+v.title);
  const c=C();wrap.style.cssText=`--hv-panel:${c.panel};--hv-panel2:${c.panel2};--hv-ink:${c.ink};--hv-acc:${c.acc};--hv-line:${c.line}`;
  const th=theme(),nb=comp.beats.length;
  wrap.innerHTML=`<div class="hv" data-hv>
   <div class="hv-top"><div><div class="hv-kick">${esc(th.kicker||'Watch it')} · ${esc(v.mins||fmtT(comp.total))}</div><h2 title="${esc(v.title)}">${v.st?`<span class="hv-lt">${esc(v.title)}</span><span class="hv-st">${esc(v.st)}</span>`:esc(v.title)}</h2></div><button type="button" class="hv-x" data-hv="close" aria-label="Close the video">✕ Close</button></div>
   <div class="hv-stage" data-hv-stage><div class="hv-svg" data-hv-svg></div><div class="hv-scene" data-hv-scn></div></div>
   <div class="hv-cap" data-hv-cap aria-live="polite"><div class="hv-capin" data-hv-capin></div></div>
   <div class="hv-bar"><input type="range" min="0" max="${Math.max(1,nb-1)}" step="1" value="0" data-hv="seek" aria-label="Where in the video (one step is one sentence)">${comp.scenes.map(s=>`<i class="hv-mk" style="left:${(100*comp.beats.findIndex(b=>b.si===s.si)/Math.max(1,nb-1)).toFixed(2)}%" title="${esc(s.title)}"></i>`).join('')}</div>
   <div class="hv-ctl"><button type="button" data-hv="prev" aria-label="Back one scene">⏮</button><button type="button" data-hv="back10" aria-label="Back 10 seconds">⟲10</button><button type="button" class="pp pri" data-hv="pp">▶ Play</button><button type="button" data-hv="next" aria-label="Next scene">⏭</button>
    <button type="button" data-hv="speed" aria-label="Speed">1×</button><button type="button" data-hv="cc" aria-pressed="true" aria-label="Captions">CC</button><button type="button" data-hv="theater" aria-pressed="false" aria-label="Big screen">⛶</button><span class="hv-time" data-hv-time></span></div></div>`;
  document.body.appendChild(wrap);
  P={v,o,comp,wrap,t:0,amb:0,played:0,cov:[],playing:false,si:-1,bi:-1,raf:0,last:0,speed:1,cc:true,th:false,svg:null,nodes:{},applied:{},ctl:{},tok:++navTok,
     voice:{on:false,said:-1,sent:0,done:false,started:false,run:0,sid:0,t0:0,miss:0,wd:0},watched:false,ended:false,calm:calm()};
  wrap.addEventListener('click',onClick);wrap.addEventListener('input',onInput);wrap.addEventListener('change',onInput);wrap.addEventListener('keydown',onKey);
  const sv=document.getElementById('svBar');if(sv)sv.hidden=true;
  navPush(P.tok);
  scene(0);draw();
  setTimeout(()=>{if(P&&P.wrap===wrap&&o.autoplay!==false)play()},60);
  try{wrap.querySelector('[data-hv="pp"]').focus({preventScroll:true})}catch(e){}
  return true}
function close(how){if(!P)return;stopVoice();cancelAnimationFrame(P.raf);const w=P.wrap,o=P.o,id=P.v.id,tok=P.tok;P=null;try{w.remove()}catch(e){}
  if(how!=='nav')navPop(tok);
  if(o&&o.onClose)try{o.onClose()}catch(e){}if(CFG.onClose)try{CFG.onClose(id)}catch(e){}
  try{let f=o&&o.from&&o.from.isConnected?o.from:null;
    if(!f&&o&&o.from){const cls=(o.from.className||'').split(' ')[0],L=[...document.querySelectorAll('[data-video]')].filter(x=>x.getAttribute('data-video')===id&&!x.closest('.hv-wrap'));f=L.find(x=>cls&&x.classList.contains(cls))||L[0]||null}
    if(f)f.focus({preventScroll:true})}catch(e){}}

let navTok=Math.floor(Math.random()*1e9),backPending=0,wantPush=0;
const hst=()=>{try{return history.state}catch(e){return null}};
let lastSt=hst();
function navPush(tok){if(backPending){wantPush=tok;return}try{const st=Object.assign({},hst()||{});delete st.hv;history.replaceState(Object.assign({},st,{hvBase:tok}),'');
  delete st.hvBase;history.pushState(Object.assign(st,{hv:tok}),'');lastSt=hst()}catch(e){}}
function navPop(tok){try{if(history.state&&history.state.hv===tok){backPending=Date.now();history.back();
  setTimeout(()=>{if(backPending&&Date.now()-backPending>=380){backPending=0;flushPush()}},400)}}catch(e){backPending=0}}
function flushPush(){const t=wantPush;wantPush=0;if(t&&P&&P.tok===t)navPush(t)}
window.addEventListener('popstate',()=>{const was=lastSt;lastSt=hst();if(backPending){backPending=0;flushPush();return}if(P){close('nav');return}
  const st=lastSt;if(st&&st.hv){const fwd=!!(was&&was.hvBase===st.hv);try{fwd?history.forward():history.back()}catch(e){}}});
window.addEventListener('hashchange',()=>{const st=hst();if(P){const mine=!!(st&&st.hv===P.tok);close(mine?undefined:'nav')}lastSt=hst()});

const WATCH={wps:2.2,pad:2.5,misses:2};
function syn(){return window.speechSynthesis||null}
function voices(){try{const s=syn();return s?s.getVoices().filter(v=>/^en(-|_|$)/i.test(v.lang||'')):[]}catch(e){return[]}}
function hasVoice(){return!!(syn()&&window.SpeechSynthesisUtterance&&voices().length)&&!CFG.noVoice&&!(P&&P.voiceBroken)}
function pickVoice(){const vs=voices();let name='';try{name=window.SV&&SV.cfg&&SV.cfg.voice||''}catch(e){}
  const pref=[/natural/i,/neural/i,/google us english/i,/samantha/i,/jenny/i,/ava/i,/allison/i,/zira/i];
  return vs.find(v=>v.name===name)||pref.map(r=>vs.find(v=>r.test(v.name))).find(Boolean)||vs.find(v=>/en-us/i.test(v.lang))||vs[0]||null}
function stopVoice(){if(!P)return;const V=P.voice;V.run++;V.on=false;clearTimeout(V.wd);V.wd=0;try{const s=syn();if(s)s.cancel()}catch(e){}}
function voiceMiss(){if(!P)return false;const V=P.voice;V.miss++;if(V.miss>=WATCH.misses){P.voiceBroken=true;stopVoice();V.done=false;capt();return true}return false}
function speakFrom(b,k){if(!P)return;stopVoice();const V=P.voice;V.said=b.g0;V.sent=k;V.done=false;V.started=false;
  if(!hasVoice()||!P.playing){V.on=false;return}
  const my=++V.run;V.on=true;
  const go=i=>{if(!P||my!==V.run)return;clearTimeout(V.wd);if(i>=b.sents.length){V.done=true;V.on=false;capt();return}V.sent=i;V.started=false;V.t0=performance.now();capt();
    const sid=++V.sid,mine=()=>P&&my===V.run&&sid===V.sid;
    const u=new SpeechSynthesisUtterance(b.sents[i]);const vc=pickVoice();if(vc){u.voice=vc;u.lang=vc.lang}
    const r=clamp(rate()*P.speed,.5,2);u.rate=r;try{u.volume=window.SV&&SV.cfg?SV.cfg.vol:1}catch(e){}
    const skip=()=>{if(!mine())return;V.sid++;try{syn().cancel()}catch(e){}if(!voiceMiss())go(i+1)};
    u.onstart=()=>{if(mine())V.started=true};u.onend=()=>{if(mine()){if(V.started)V.miss=0;go(i+1)}};   /* a sentence spoken to its end clears the misses */
    u.onerror=()=>{if(!mine())return;if(V.started)go(i+1);else skip()};   /* an error before it ever started is a miss */
    V.wd=setTimeout(skip,(words(b.sents[i])/(WATCH.wps*r)+WATCH.pad)*1000);
    try{syn().speak(u)}catch(e){V.on=false;V.done=true;clearTimeout(V.wd)}};
  go(k||0)}

function beatAt(t){const B=P.comp.beats;for(let i=B.length-1;i>=0;i--)if(t>=B[i].g0-1e-6)return B[i];return B[0]}
function beatIx(t){const B=P.comp.beats;for(let i=B.length-1;i>=0;i--)if(t>=B[i].g0-1e-6)return i;return 0}
function play(){if(!P)return;if(P.ended){P.ended=false;P.t=0;P.played=0;P.cov=[];P.watched=false;hidePanels()}P.playing=true;P.last=performance.now();const b=beatAt(P.t);
  if(P.voice.said!==b.g0||!P.voice.done)speakFrom(b,P.voice.said===b.g0?P.voice.sent:0);paintCtl();loop()}
function pause(){if(!P)return;P.playing=false;cancelAnimationFrame(P.raf);P.raf=0;stopVoice();paintCtl()}
function toggle(){if(!P)return;P.playing?pause():play()}
function loop(){if(!P||!P.playing)return;cancelAnimationFrame(P.raf);P.raf=requestAnimationFrame(tick)}
function tick(now){if(!P||!P.playing)return;const dt=Math.min(.25,(now-P.last)/1000)*P.speed;P.last=now;advance(dt,now);if(P&&P.playing)P.raf=requestAnimationFrame(tick)}
function advance(dt,now){dt=clamp(+dt||0,0,1);const b=beatAt(P.t),end=b.g0+b.dur,V=P.voice;let t=P.t+dt;P.amb+=dt;
  if(V.on&&V.said===b.g0){
    if(!V.started&&now-V.t0>WATCH.pad*1000){V.sid++;try{syn().cancel()}catch(e){}if(!voiceMiss()){const k=V.sent;speakFromNext(b,k+1)}}
    else if(t>=end-0.02)t=end-0.02}                    /* hold the picture until the sentence is spoken */
  else if(V.done&&V.said===b.g0&&t>=b.g0+b.actEnd+0.3&&t<end-0.05)t=end; /* spoken early: move on once the moves are done */
  t=Math.min(t,P.comp.total);if(t>P.t){P.played+=t-P.t;cover(P.t,t)}P.t=t;
  if(P.t>=P.comp.total-1e-6){draw();finish();return}
  const nb=beatAt(P.t);if(nb.g0!==b.g0)speakFrom(nb,0);
  draw()}
function cover(a,b){const B=P.comp.beats;let i=beatIx(a);while(a<b-1e-9&&i<B.length){const e=Math.min(b,B[i].g0+B[i].dur);if(e>a){P.cov[i]=Math.min(B[i].dur,(P.cov[i]||0)+(e-a));a=e}i++}}
function covered(){return P?P.cov.reduce((x,y)=>x+(y||0),0):0}
function speakFromNext(b,k){if(!P)return;if(k>=b.sents.length){stopVoice();P.voice.said=b.g0;P.voice.done=true;capt();return}speakFrom(b,k)}
function seek(t,snap){if(!P)return;t=clamp(+t||0,0,Math.max(0,P.comp.total-0.05));if(snap!==false)t=beatAt(t).g0;P.t=t;P.ended=false;hidePanels();
  stopVoice();P.voice.said=-1;P.voice.done=false;draw();if(P.playing){speakFrom(beatAt(P.t),0);P.last=performance.now();loop()}}
function sceneStart(i){return P.comp.scenes[clamp(i,0,P.comp.scenes.length-1)].t0}
function next(){if(!P)return;const s=P.comp.scenes,i=curScene();if(i<s.length-1)seek(s[i+1].t0);else seek(P.comp.total-0.05,false)}
function prev(){if(!P)return;const i=curScene(),s=P.comp.scenes[i];seek(P.t-s.t0>2||i===0?s.t0:P.comp.scenes[i-1].t0)}
function back10(){if(!P)return;seek(P.t-10)}
function curScene(){const S=P.comp.scenes;for(let i=S.length-1;i>=0;i--)if(P.t>=S[i].t0-1e-6)return i;return 0}

function portrait(host){const r=host.getBoundingClientRect();return!!(r.width&&r.height&&r.width/r.height<=1.7)}
function scene(i){const S=P.comp.scenes[i],prevBg=P.si>=0?(P.comp.scenes[P.si].bg||''):null;P.si=i;P.wr={};const host=P.wrap.querySelector('[data-hv-svg]');
  P.port=portrait(host);P.mo={};P.ms={};P.pz={};if(P.port)S.ph.forEach(([dx,dy,ids,k,ox,oy])=>String(ids).split(/\s+/).filter(Boolean).forEach(id=>{if(!S.reg[id])return;
    if(ox!=null&&oy!=null){P.pz[id]={k:k!=null?+k:1,o:[+ox||0,+oy||0],d:[+dx||0,+dy||0]};return}   /* scaled as one set, around ox, oy */
    P.mo[id]=[+dx||0,+dy||0];if(k!=null&&+k!==1)P.ms[id]=+k}));  /* scale 0: left out on a phone (a repeat the picture shows anyway) */
  P.moA=P.mo;
  host.innerHTML=sceneSvg(S);P.svg=host.firstChild;P.nodes={};P.applied={};P.amb_v=null;
  P.svg.querySelectorAll('[data-v]').forEach(g=>{const id=g.getAttribute('data-v');if(id)P.nodes[id]=g});P.amb_n=P.svg.querySelector('[data-amb]');if(P.calm&&P.amb_n){P.amb_n.setAttribute('display','none');P.amb_n=null}  /* calm: no background motion at all */
  fit();
  if(prevBg===null||prevBg!==(S.bg||'')){P.svg.style.opacity='0';if(!P.calm)requestAnimationFrame(()=>{if(P&&P.svg)P.svg.style.opacity='1'});else setTimeout(()=>{if(P&&P.svg)P.svg.style.opacity='1'},20)}
  const sc=P.wrap.querySelector('[data-hv-scn]');if(sc)sc.textContent=`Scene ${i+1} of ${P.comp.scenes.length}: ${S.title}`}
function reach(S){const m={};const R=id=>m[id]||(m[id]={g:S.reg[id]&&S.reg[id].sc0!=null?+S.reg[id].sc0:1,h:1,p:1,mx:0,my:0});
  for(const id in S.reg){const e=S.reg[id];R(id);if(idleOf(e)==='breathe')m[id].p=Math.max(m[id].p,1.03);if(idleOf(e)==='bob')m[id].my=Math.max(m[id].my,4);if(idleOf(e)==='drift')m[id].mx=Math.max(m[id].mx,6)}
  S.beats.forEach(b=>b.acts.forEach(a=>{if(!S.reg[a.id])return;const x=R(a.id),n=a.args.map(Number);
    if(a.v==='pop')x.g=Math.max(x.g,1.07);else if(a.v==='hl')x.h=1.14;else if(a.v==='pulse')x.p=Math.max(x.p,1+Math.abs(n[0]||.04));else if(a.v==='grow'){x.g=Math.max(x.g,n[0]||1);if(n[0]>0&&n[0]<1)x.sh=Math.min(x.sh||1,n[0])}
    else if(a.v==='float'){x.my=Math.max(x.my,Math.abs(a.args.length?n[0]:6));x.mx=Math.max(x.mx,Math.abs(n[2]||0))}else if(a.v==='loop'){x.mx=Math.max(x.mx,Math.abs(n[0]||0));x.my=Math.max(x.my,Math.abs(n[1]||0))}}));
  for(const id in m)m[id].k=m[id].g*m[id].h*m[id].p;return m}
function shifts(S){const sh={},mi={};sortedActs(S).forEach(({a})=>{const e=S.reg[a.id];if(!e)return;const n=a.args.map(Number),[ax,ay]=anchor(e),L=(sh[a.id]=sh[a.id]||[[0,0]]);
  if(a.v==='move'){const q=mvTo(e,mi[a.id]=(mi[a.id]||0)+1,n,P&&P.port);L.push([q[0]-ax,q[1]-ay])}else if(a.v==='by'){const l=L[L.length-1];L.push([l[0]+(n[0]||0),l[1]+(n[1]||0)])}
  else if(a.v==='orbit')L.push([n[0]-n[2]-ax,n[1]-n[2]-ay],[n[0]+n[2]-ax,n[1]+n[2]-ay])});return sh}
function boxOf(g,svg,sh){const bb=g.getBBox();let ox=0,oy=0,offs=[[0,0]];
  for(let n=g.parentNode;n&&n!==svg;n=n.parentNode){if(!n.getAttribute)continue;const id=n.getAttribute('data-v');
    if(id!=null){if(sh[id]){const L=[];offs.forEach(o=>sh[id].forEach(s=>L.push([o[0]+s[0],o[1]+s[1]])));offs=L.slice(0,40)}continue}
    const m=/^translate\(([-\d.e]+)[ ,]+([-\d.e]+)\)/.exec(n.getAttribute('transform')||'');if(m){ox+=+m[1];oy+=+m[2]}}
  const own=sh[g.getAttribute('data-v')]||[[0,0]],L=[];offs.forEach(o=>own.forEach(s=>L.push([o[0]+s[0]+ox,o[1]+s[1]+oy])));return{bb,offs:L,ox,oy}}
function fit(){if(!P||!P.svg)return;const svg=P.svg,host=P.wrap.querySelector('[data-hv-svg]'),r=host.getBoundingClientRect();
  const full=`0 0 ${W} ${H}`;P.tb=1;P.tbOf={};P.applied={};if(!portrait(host)){svg.setAttribute('viewBox',full);P.vb=[0,0,W,H];return}
  const S=P.comp.scenes[P.si];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=(a,b,c,d)=>{x0=Math.min(x0,a);y0=Math.min(y0,b);x1=Math.max(x1,c);y1=Math.max(y1,d)};
  const sh=shifts(S),rc=reach(S),T=[];
  P.mo={};for(const id in P.moA||{})P.mo[id]=P.moA[id].slice();P.auto=null;
  if(P.wr){const ids=Object.keys(P.wr);P.wr={};ids.forEach(id=>{if(P.nodes[id]&&S.reg[id])P.nodes[id].innerHTML=shape(S.reg[id])})}else P.wr={};
  if(!S.ph.length&&S.stack!==0){try{P.auto=autoStack(S,svg,sh,rc,r.width/r.height);if(P.auto)for(const id in P.auto)P.mo[id]=P.auto[id]}catch(e){P.auto=null}}
  for(const id in P.mo){const [mx,my]=P.mo[id];sh[id]=(sh[id]||[[0,0]]).map(([a,b])=>[a+mx,b+my])}
  for(const id in P.ms){if(rc[id])rc[id].k*=P.ms[id]}
  try{for(const id in P.nodes){const g=P.nodes[id],e=S.reg[id];if(!e||P.ms[id]===0)continue;const top=g.parentNode===svg;if(!top&&e.k!=='t')continue;
      const {bb,offs}=boxOf(g,svg,sh);if(!bb.width&&!bb.height)continue;if(top&&'rplc'.includes(e.k)&&bb.width>=.9*W)continue;/* a backdrop (sea, ground, a long road) may be cropped at the sides */
      let gk=1,gs=1;for(let n=g.parentNode;n&&n!==svg;n=n.parentNode){const aid=n.getAttribute&&n.getAttribute('data-v');if(aid&&rc[aid]){gk*=rc[aid].k;gs*=rc[aid].sh||1}}
      const x0=rc[id]||{k:1,mx:0,my:0},x=gk>1?Object.assign({},x0,{k:x0.k*gk}):x0,[px,py]=pivot(e),k=x.k;
      const L=px-(px-bb.x)*k,R=px+(bb.x+bb.width-px)*k,U=py-(py-bb.y)*k,D=py+(bb.y+bb.height-py)*k;
      const ks=k*(x0.sh||1)*gs,Ls=px-(px-bb.x)*ks,Rs=px+(bb.x+bb.width-px)*ks,Us=py-(py-bb.y)*ks,Ds=py+(bb.y+bb.height-py)*ks,shr=ks<k;
      let A=null,Z=null,n=g;while(n.parentNode&&n.parentNode!==svg)n=n.parentNode;const aid=n.getAttribute&&n.getAttribute('data-v');
      if(aid&&P.pz[aid])Z=P.pz[aid];else if(!top&&aid&&P.ms[aid]&&S.reg[aid])A={k:P.ms[aid],pv:pivot(S.reg[aid]),sh:sh[aid]||[[0,0]]};
      offs.forEach(([dx,dy],oi)=>{const b=shr&&oi>0?[Ls+dx-x.mx,Us+dy-x.my,Rs+dx+x.mx,Ds+dy+x.my]:[L+dx-x.mx,U+dy-x.my,R+dx+x.mx,D+dy+x.my];
        if(Z){const f=(v,i)=>Z.o[i]+Z.d[i]+(v-Z.o[i])*Z.k;return add(f(b[0],0),f(b[1],1),f(b[2],0),f(b[3],1))}
        if(!A)return add(...b);
        A.sh.forEach(([sx,sy])=>{const f=(v,c,s)=>c+s+(v-s-c)*A.k;add(f(b[0],A.pv[0],sx),f(b[1],A.pv[1],sy),f(b[2],A.pv[0],sx),f(b[3],A.pv[1],sy))})});
      if(e.k==='t'){if(A||Z)P.tbOf[id]=1;else T.push({id,bb,offs,px,py,x})}}}catch(e){}
  if(!(x1>x0)){svg.setAttribute('viewBox',full);P.vb=[0,0,W,H];return}
  const pad=16;if(P.auto){x0-=pad;y0-=pad;x1+=pad;y1+=pad}else{x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(W,x1+pad);y1=Math.min(H,y1+pad)}
  const asp=r.width/r.height;let w=x1-x0,h=y1-y0;if(w/h>asp)h=w/asp;else w=h*asp;
  if(w>W){w=W;h=W/asp}let cx=(x0+x1)/2,cy=(y0+y1)/2,vx=cx-w/2,vy=cy-h/2;
  if(P.auto){}else{if(w<=W)vx=clamp(vx,0,W-w);if(h<=H)vy=clamp(vy,0,H-h);else vy=H/2-h/2}
  P.vb=[vx,vy,w,h];svg.setAttribute('viewBox',`${vx.toFixed(1)} ${vy.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  const zs=r.width/w,want=id=>clamp(Math.max(.5/zs,12.5/((+S.reg[id].z||32)*zs)),1,1.45);
  P.tb=Math.max(clamp(.5/zs,1,1.15),...T.map(q=>want(q.id)));
  if(P.tb>1){const m=Math.max(6,12/zs);T.forEach(({id,bb,offs,px,py,x})=>{const tw=want(id);let s=tw*x.k;const l=px-bb.x,rr=bb.x+bb.width-px,u=py-bb.y,d=bb.y+bb.height-py;
    offs.forEach(([dx,dy])=>{const ax=px+dx,ay=py+dy;
      if(l>1)s=Math.min(s,(ax-x.mx-vx-m)/l);if(rr>1)s=Math.min(s,(vx+w-m-x.mx-ax)/rr);if(u>1)s=Math.min(s,(ay-x.my-vy-m)/u);if(d>1)s=Math.min(s,(vy+h-m-x.my-ay)/d)});
    P.tbOf[id]=clamp(s/x.k,1,tw)});
    const R=[];for(const id in P.nodes){const e=S.reg[id];if(!e||e.k!=='r'||P.ms[id]===0)continue;try{const {bb,offs}=boxOf(P.nodes[id],svg,sh);const o=offs[0]||[0,0];R.push([bb.x+o[0],bb.y+o[1],bb.width,bb.height])}catch(e){}}
    T.forEach(({id,bb,offs,px,py})=>{const o=offs[0]||[0,0],cx=bb.x+o[0]+bb.width/2,cy=bb.y+o[1]+bb.height/2;let lim=P.tbOf[id];
      const L=bb.x+o[0],Rr=L+bb.width,U=bb.y+o[1],D=U+bb.height,ax=px+o[0],ay=py+o[1],cap=v=>{lim=Math.min(lim,Math.max(1,v))};
      R.forEach(([rx,ry,rw,rh])=>{if(cx<rx||cx>rx+rw||cy<ry||cy>ry+rh||rh>bb.height*6||rw>bb.width*3)return;
        if(Rr>ax+1)cap((rx+rw-5-ax)/(Rr-ax));if(L<ax-1)cap((ax-rx-5)/(ax-L));if(D>ay+1)cap((ry+rh-3-ay)/(D-ay));if(U<ay-1)cap((ay-ry-3)/(ay-U))});
      P.tbOf[id]=lim});
    const bx=(q,k,o)=>{const K=k*q.x.k;return[q.px+(q.bb.x-q.px)*K+o[0]-q.x.mx,q.py+(q.bb.y-q.py)*K+o[1]-q.x.my,q.px+(q.bb.x+q.bb.width-q.px)*K+o[0]+q.x.mx,q.py+(q.bb.y+q.bb.height-q.py)*K+o[1]+q.x.my]};
    const hit=(A,B,m)=>A[0]<B[2]+m&&B[0]<A[2]+m&&A[1]<B[3]+m&&B[1]<A[3]+m;
    const clash=(a,b,ka,kb,m)=>a.offs.slice(0,6).some(oa=>b.offs.slice(0,6).some(ob=>hit(bx(a,ka,oa),bx(b,kb,ob),m)));
    for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],b=T[j],ka=P.tbOf[a.id],kb=P.tbOf[b.id];if(ka<=1&&kb<=1)continue;
      if(clash(a,b,1,1,-1))continue;   /* they meet only where one is drawn smaller (a card shrunk into a bin) */const m=clash(a,b,1,1,3)?-1:3;if(!clash(a,b,ka,kb,m))continue;
      let lo=0,hi=1;for(let n=0;n<8;n++){const f=(lo+hi)/2;if(clash(a,b,1+(ka-1)*f,1+(kb-1)*f,m))hi=f;else lo=f}
      P.tbOf[a.id]=1+(ka-1)*lo;P.tbOf[b.id]=1+(kb-1)*lo}}}
function wrapAt(t){const s=String(t);if(s.includes('\n')||s.includes('{n}'))return null;const m=s.length/2;let best=-1;
  for(let i=0;i<s.length;i++)if(s[i]===' '&&(best<0||Math.abs(i-m)<Math.abs(best-m)))best=i;
  if(best<0||best<s.length*.25||best>s.length*.75)return null;return s.slice(0,best)+'\n'+s.slice(best+1)}
function autoStack(S,svg,sh,rc,asp){const G=18;
  const ext=id=>{const g=P.nodes[id],e=S.reg[id];let a=1e9,b=1e9,c=-1e9,d=-1e9;
    [g,...g.querySelectorAll('[data-v]')].forEach((n,ix)=>{const nid=n.getAttribute('data-v'),ne=S.reg[nid];if(!ne)return;if(ix&&!sh[nid]&&!(rc[nid]&&rc[nid].k>1))return;
      const {bb,offs}=boxOf(n,svg,sh);if(!bb.width&&!bb.height)return;const x=rc[nid]||{k:1,mx:0,my:0},[px,py]=ix?pivot(ne):pivot(e),k=x.k;
      const L=px-(px-bb.x)*k,R=px+(bb.x+bb.width-px)*k,U=py-(py-bb.y)*k,D=py+(bb.y+bb.height-py)*k;
      offs.forEach(([dx,dy])=>{a=Math.min(a,L+dx-x.mx);b=Math.min(b,U+dy-x.my);c=Math.max(c,R+dx+x.mx);d=Math.max(d,D+dy+x.my)})});
    return{id,a,b,c,d}};
  const items=[];for(const id in P.nodes){const e=S.reg[id];if(!e||P.nodes[id].parentNode!==svg)continue;const x=ext(id);if(!(x.c>x.a))continue;
    if(x.c-x.a>=.9*W)return null;   /* a backdrop or a long line across the whole picture: keep the TV layout */
    items.push(x)}
  if(items.length<2)return null;
  const box=L=>L.reduce((m,i)=>({a:Math.min(m.a,i.a),b:Math.min(m.b,i.b),c:Math.max(m.c,i.c),d:Math.max(m.d,i.d)}),{a:1e9,b:1e9,c:-1e9,d:-1e9});
  const cuts=(L,lo,hi)=>{const s=L.slice().sort((p,q)=>p[lo]-q[lo]),out=[];let end=-1e9;s.forEach((i,k)=>{if(k&&i[lo]>end+2)out.push(k);end=Math.max(end,i[hi])});return{s,out}};
  const bands=L=>{const {s,out}=cuts(L,'b','d');const res=[];let k0=0;out.concat([s.length]).forEach(k=>{res.push(s.slice(k0,k));k0=k});return res};
  const halves=L=>{const {s,out}=cuts(L,'a','c');if(!out.length)return null;const B=box(L),mid=(B.a+B.c)/2;let best=null,bd=1e9;
    out.forEach(k=>{const l=box(s.slice(0,k)),r=box(s.slice(k));const dd=Math.abs((l.c+r.a)/2-mid);if(Math.min(l.c-l.a,r.c-r.a)<.18*(B.c-B.a))return;if(dd<bd){bd=dd;best=[s.slice(0,k),s.slice(k)]}});return best};
  const mk=(L,dx)=>({L,dx:dx||0});
  const score=Bs=>{let x0=1e9,x1=-1e9,th=-G;Bs.forEach(B=>{const x=box(B.L);x0=Math.min(x0,x.a+B.dx);x1=Math.max(x1,x.c+B.dx);th+=x.d-x.b+G});return Math.min(asp/(x1-x0+24),1/(th+24))};
  const base=box(items);let blocks=bands(items).map(L=>mk(L)),best=Math.min(asp/(base.c-base.a+24),1/(base.d-base.b+24)),done=false;const wrapped={};
  const tryIt=nb=>{const sc=score(nb);if(sc>best*1.04){blocks=nb;best=sc;done=true;return true}return false};
  for(let it=0;it<12;it++){const order=blocks.map((B,i)=>({i,w:box(B.L).c-box(B.L).a})).sort((p,q)=>q.w-p.w);let took=false;
    for(const {i} of order){const B=blocks[i];
      if(B.L.length===1){const id=B.L[0].id,e=S.reg[id];if(e.k==='t'&&!e.ts&&e.pt==null&&!wrapped[id]){const t2=wrapAt(e.t);if(!t2)continue;
          const g=P.nodes[id],old=g.innerHTML;P.wr[id]=t2;g.innerHTML=shape(e);const n=ext(id),nb=blocks.slice();nb[i]=mk([n],B.dx+((B.L[0].a+B.L[0].c)-(n.a+n.c))/2*0);
          if(tryIt(nb)){wrapped[id]=1;took=true;break}
          delete P.wr[id];g.innerHTML=old}continue}
      const sub=bands(B.L).map((L,k)=>({L,k,w:box(L).c-box(L).a})).sort((p,q)=>q.w-p.w);
      for(const {L,k} of sub){const h=halves(L);if(!h)continue;const bs=bands(B.L),bx=box(L),cx=(bx.a+bx.c)/2+B.dx,nb=blocks.slice(0,i);
        if(k>0)nb.push(mk([].concat(...bs.slice(0,k)),B.dx));h.forEach(Q=>{const q=box(Q);nb.push(mk(Q,cx-(q.a+q.c)/2))});if(k<bs.length-1)nb.push(mk([].concat(...bs.slice(k+1)),B.dx));
        if(tryIt(nb.concat(blocks.slice(i+1)))){took=true;break}}
      if(took)break}
    if(!took)break}
  if(!done)return null;
  let th=-G;blocks.forEach(B=>{const x=box(B.L);th+=x.d-x.b+G});let y=H/2-th/2;const mo={};
  blocks.forEach(B=>{const x=box(B.L),dy=y-x.b;B.L.forEach(i=>{mo[i.id]=[B.dx,dy]});y+=x.d-x.b+G});
  return mo}
window.addEventListener('resize',()=>{if(!P)return;const h=P.wrap.querySelector('[data-hv-svg]');if(h&&portrait(h)!==!!P.port){P.si=-1;draw()}else fit()});
function draw(){if(!P)return;const i=curScene();if(i!==P.si)scene(i);const S=P.comp.scenes[i],st=stateAt(S,P.t-S.t0,P.calm,P.port),am=P.calm?0:P.amb;
  for(const id in st){const g=P.nodes[id];if(!g)continue;const x=st[id],e=S.reg[id],[px,py]=pivot(e);let sc=x.s*(1+.14*x.hl)*x.os*(e.k==='t'&&P.tb>1?(P.tbOf&&P.tbOf[id]!=null?P.tbOf[id]:P.tb):1)*(P.ms[id]||1),ox=x.ox,oy=x.oy,rot=x.rot;const mo=P.mo[id];if(mo){ox+=mo[0];oy+=mo[1]}
    if(am){const k=idleOf(e);if(k){const h=hash(id+S.si),w=Math.sin(2*Math.PI*am/(7+h%5)+h);
      if(k==='bob')oy+=3.5*w;else if(k==='sway')rot+=2.2*w;else if(k==='spin')rot+=am*24%360;else if(k==='drift')ox+=6*w;else if(k==='breathe')sc*=1+.025*w}}
    const z=P.pz[id],tr=(z?`translate(${z.o[0]+z.d[0]} ${z.o[1]+z.d[1]}) scale(${z.k}) translate(${-z.o[0]} ${-z.o[1]}) `:'')+`translate(${(x.dx+ox+px).toFixed(1)} ${(x.dy+oy+py).toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(3)}) translate(${-px} ${-py})`,op=P.ms[id]===0?'0':clamp(x.o,0,1).toFixed(3);
    const a=P.applied[id]||(P.applied[id]={});
    if(a.tr!==tr){g.setAttribute('transform',tr);a.tr=tr}if(a.op!==op){g.setAttribute('opacity',op);a.op=op}
    if(S.drawn[id]){const dr=clamp(x.dr,0,1).toFixed(3);if(a.dr!==dr){g.querySelectorAll('[data-dr]').forEach(p=>{const ds=p.getAttribute('data-dash');
      if(ds&&+dr>=.999){p.removeAttribute('pathLength');p.style.strokeDasharray=ds;p.style.strokeDashoffset='0';return}if(ds)p.setAttribute('pathLength','1');
      p.style.strokeDasharray='1 1';p.style.strokeDashoffset=String(1-dr)});g.querySelectorAll('[data-head]').forEach(h=>h.setAttribute('opacity',dr>.95?1:0));a.dr=dr}}
    if(e.k==='t'){const txt=(e.ts?e.ts[x.ti]||'':txtOf(e)||'').replace('{n}',e.comma?Math.round(x.n).toLocaleString('en-US'):String(Math.round(x.n)));if(a.tx!==txt){const ts=g.querySelectorAll('tspan'),ls=txt.split('\n');if(ts.length===ls.length)ts.forEach((t,k)=>t.textContent=ls[k]);else{const t=g.querySelector('text');if(t)t.textContent=txt.replace(/\n/g,' ')}a.tx=txt}}
    if(x.f!==a.f){const fill=col(x.f);const n=g.querySelector(e.k==='t'?'text':e.k==='l'?'path[data-dr]':'rect,circle,path');if(n&&(x.f||a.f)){const at=e.k==='l'?'stroke':'fill',k='f0'+at;if(n.dataset[k]==null)n.dataset[k]=n.getAttribute(at)||'';n.setAttribute(at,x.f?fill:n.dataset[k]);if(e.k==='l'){const hd=g.querySelector('[data-head]');if(hd)hd.setAttribute('fill',x.f?fill:n.dataset[k])}}a.f=x.f}}
  ambient(am);capt();paintCtl()}
function idleOf(e){if(e.idle===0||e.idle===false)return'';if(typeof e.idle==='string')return e.idle;if(e.idle)return'bob';return e.k==='u'?(e.use==='gear'?'spin':'bob'):''}
function hash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%9973;return h}
function ambSvg(name,C){switch(name){
  case'sky':return`<g data-amb="drift" opacity=".38"><g transform="translate(160 90) scale(1.4)">${PROPS.cloud(C,'#c9d4e2')}</g><g transform="translate(700 140) scale(1.1)">${PROPS.cloud(C,'#c9d4e2')}</g></g>`;
  case'night':return`<g data-amb="twinkle" fill="#eef4fb">${[[120,90],[420,60],[610,130],[800,80],[260,200],[900,250]].map(([x,y],i)=>`<circle data-tw="${i}" cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`;
  case'map':return`<g data-amb="scan"><rect x="0" y="-30" width="${W}" height="30" fill="${C.a2}" opacity=".09"/><rect x="0" y="0" width="${W}" height="4" fill="${C.a2}" opacity=".36"/></g>`;
  case'stage':return`<ellipse data-amb="spot" cx="480" cy="330" rx="240" ry="190" fill="${C.glow||'#fff4cc'}" opacity=".18"/>`;
  case'gothic':return`<path data-amb="glow" d="M392 510 V176 Q480 60 568 176 V510Z" fill="${C.acc}" opacity=".06"/>`;
  case'page':return`<rect data-amb="sheen" x="-200" y="40" width="120" height="460" fill="#ffffff" opacity=".09" transform="skewX(-12)"/>`;
  default:return`<g data-amb="sweep"><path d="M${W/2} ${H/2} L${W/2+430} ${H/2} A430 430 0 0 0 ${(W/2+430*Math.cos(-.5)).toFixed(1)} ${(H/2+430*Math.sin(-.5)).toFixed(1)}Z" fill="${C.a2}" opacity=".15"/><line x1="${W/2}" y1="${H/2}" x2="${W/2+430}" y2="${H/2}" stroke="${C.a2}" stroke-width="3" opacity=".48"/></g>`}}
function ambient(am){const n=P&&P.amb_n;if(!n)return;const k=n.getAttribute('data-amb');let v='';
  if(k==='sweep')v=`rotate(${(am*40%360).toFixed(1)} ${W/2} ${H/2})`;else if(k==='drift')v=`translate(${(am*9%1100-140).toFixed(1)} 0)`;
  else if(k==='scan')v=`translate(0 ${(am*30%H).toFixed(1)})`;else if(k==='spot')v=`translate(${(130*Math.sin(am/3)).toFixed(1)} ${(18*Math.sin(am/2.1)).toFixed(1)})`;
  else if(k==='glow')v=(0.11+0.07*Math.sin(am*1.7)+0.025*Math.sin(am*4.3)).toFixed(3);else if(k==='sheen')v=`translate(${(am*70%1500).toFixed(1)} 0) skewX(-12)`;
  else if(k==='twinkle')v=(Math.floor(am*4)%24).toString();
  if(P.amb_v===v)return;P.amb_v=v;
  if(k==='glow')n.setAttribute('opacity',v);else if(k==='twinkle')n.querySelectorAll('circle').forEach((c,i)=>c.setAttribute('opacity',(.25+.75*Math.abs(Math.sin(am*.9+i*1.7))).toFixed(2)));else n.setAttribute('transform',v)}
function capt(){if(!P)return;const el=P.wrap.querySelector('[data-hv-cap]');if(!el)return;el.hidden=!P.cc;if(!P.cc)return;const b=beatAt(P.t);
  let k=0;if(P.voice.on&&P.voice.said===b.g0)k=P.voice.sent;else if(P.voice.done&&P.voice.said===b.g0)k=b.sents.length-1;else{const f=clamp((P.t-b.g0)/Math.max(.1,b.dur-.35),0,.999);let acc=0;const tot=b.sents.reduce((a,s)=>a+words(s),0)||1;for(let i=0;i<b.sents.length;i++){acc+=words(b.sents[i]);if(f<acc/tot){k=i;break}k=i}}
  const lo=Math.max(0,k-1),h=b.sents.slice(lo,k+1).map((s,j)=>`<span class="${j+lo===k?'now':'dimc'}">${esc(s)}</span>`).join(' ');if(el._h!==h){const inn=el.querySelector('[data-hv-capin]')||el;inn.innerHTML=h;el._h=h;el.dataset.k=k}}
function paintCtl(){if(!P)return;const w=P.wrap,K=P.ctl,ppT=P.playing?'⏸ Pause':P.ended?'↻ Replay':'▶ Play';
  if(K.pp!==ppT){const pp=w.querySelector('[data-hv="pp"]');if(pp)pp.textContent=ppT;K.pp=ppT}
  const sk=w.querySelector('[data-hv="seek"]'),bi=String(beatIx(P.t));if(sk&&document.activeElement!==sk&&K.sk!==bi){sk.value=bi;sk.setAttribute('aria-valuetext',fmtT(P.t));K.sk=bi}
  const tmT=fmtT(P.t)+' / '+fmtT(P.comp.total);if(K.tm!==tmT){const tm=w.querySelector('[data-hv-time]');if(tm)tm.textContent=tmT;K.tm=tmT}}
function hidePanels(){if(!P)return;P.wrap.querySelectorAll('.hv-q,.hv-end').forEach(x=>x.remove())}

function finish(){if(!P)return;P.playing=false;P.ended=true;cancelAnimationFrame(P.raf);stopVoice();paintCtl();
  P.counted=covered()>=WATCHED*P.comp.total-0.01;
  if(!P.watched&&P.counted){P.watched=true;record(r=>{r.w=(r.w||0)+1;r.last=today()})}
  P.q={i:0,right:0,order:P.v.check.map(q=>shuffle(q.c.map((_,k)=>k)))};askQ()}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function askQ(){hidePanels();const Q=P.v.check[P.q.i],ord=P.q.order[P.q.i];const d=document.createElement('div');d.className='hv-q';d.setAttribute('data-hv-check','1');
  d.innerHTML=`<h3>Did you catch it? <span style="opacity:.75;font-size:.8em">${P.q.i+1} of ${P.v.check.length}</span></h3><p tabindex="-1" data-hv-qtext>${esc(Q.q)}</p><div class="ch">${ord.map((ci,j)=>`<button type="button" data-hv="ans" data-j="${j}"${j===0?' class="qt-first"':''}>${esc(Q.c[ci])}</button>`).join('')}</div><p class="fb" role="status" data-hv-fb></p>`;
  P.wrap.querySelector('[data-hv-stage]').appendChild(d);
  try{(window.HQ_PAD&&HQ_PAD.on?d.querySelector('[data-hv="ans"]'):d.querySelector('[data-hv-qtext]')).focus({preventScroll:true})}catch(e){}
  askVid(d,Q,ord)}
function askVid(d,Q,ord){const A=window.HQ_ASK,v=P.v,qi=P.q.i,p0=P;if(!A||!A.hasWallet||!A.hasWallet())return;
  if(window.HQ_FLAG)try{HQ_FLAG.button(d,()=>{const w=d.querySelector('[data-hv="ans"].wrong'),r=d.querySelector('[data-hv="ans"].right'),done=!!d.dataset.done;
    return{sub:v.sub,teks:v.teks,where:'Video: '+(v.title||''),q:Q.q,c:Q.c.slice(),right:Q.c[0],pick:done?((w||r)||{}).textContent||'':'',ok:done?!w:null}})}catch(e){}
  if(!A.on())return;d.dataset.asking='1';
  A.gate({host:d,before:d.querySelector('[data-hv-qtext]'),hide:[d.querySelector('[data-hv-qtext]'),d.querySelector('.ch'),d.querySelector('[data-hv-fb]')],q:Q.q,sub:v.sub,kind:'video check, multiple choice',words:false,
    onDone:()=>{delete d.dataset.asking;if(P!==p0||P.q.i!==qi)return;const b=d.querySelector('[data-hv="ans"]');if(b)try{b.focus({preventScroll:true})}catch(e){}}})}
function answer(j){const Q=P.v.check[P.q.i],ord=P.q.order[P.q.i];const box=P.wrap.querySelector('.hv-q');if(!box||box.dataset.done||box.dataset.asking)return;box.dataset.done='1';const ok=ord[j]===0;if(ok)P.q.right++;
  box.querySelectorAll('[data-hv="ans"]').forEach((b,k)=>{b.disabled=true;if(ord[k]===0)b.classList.add('right');else if(k===j)b.classList.add('wrong')});
  const fb=box.querySelector('[data-hv-fb]');fb.innerHTML=`<b>${ok?'Yes!':'Not quite.'}</b> ${esc(Q.why)}`;
  const nb=document.createElement('button');nb.type='button';nb.dataset.hv='qnext';nb.className='pri';nb.textContent=P.q.i<P.v.check.length-1?'Next question ▶':'Finish ▶';nb.style.cssText='align-self:flex-start;background:var(--hv-acc);border-color:var(--hv-acc);color:#1a1200';box.appendChild(nb);try{nb.focus({preventScroll:true})}catch(e){}}
function endCard(){hidePanels();const v=P.v,r=P.q.right,n=v.check.length;let got=0;
  if(CFG.track!==false){const rec=norm(store())[v.id]||{};const pay=P.counted&&rec.pd!==today()&&r>0;
    if(P.counted)record(x=>{if(r===n)x.done=1;if(pay)x.pd=today()});
    if(pay&&CFG.earn)try{got=CFG.earn(4*r,v.teks)||0;if(got&&CFG.pop)setTimeout(()=>{try{CFG.pop(got,v.teks)}catch(e){}},200)}catch(e){}}
  const les=P.o.onLesson||(P.o.onLesson===undefined||P.o.onLesson===null)&&(CFG.hasLesson&&CFG.hasLesson(v.teks)&&CFG.openLesson?()=>CFG.openLesson(v.teks):null);P.les=les;
  const d=document.createElement('div');d.className='hv-end';d.setAttribute('data-hv-endcard','1');
  d.innerHTML=`<h3>${r===n?'You caught it all!':r?'You caught '+r+' of '+n+'.':'Good watching.'}</h3><p>${r===n?'Nice listening.':'That one is tricky. Watch again and look for it, or try the lesson.'}${got?` <b>+${got} ${esc(CFG.coin||'coins')}</b>`:CFG.track===false?'':P.counted?' <span style="opacity:.8">(Check coins come once a day for each video.)</span>':' <span style="opacity:.8">(Watch the whole video to earn check coins and a ✓.)</span>'}</p>
   <p><b>Where it leads:</b> ${esc(v.next)}</p><div class="row"><button type="button" class="pri" data-hv="again">↻ Watch again</button>${les?`<button type="button" data-hv="lesson">📘 ${P.o.here?'Back to the lesson':'Go to the lesson'}</button>`:''}<button type="button" data-hv="close">Done</button></div>`;
  P.wrap.querySelector('[data-hv-stage]').appendChild(d);try{d.querySelector('button').focus({preventScroll:true})}catch(e){}}
function store(){try{return CFG.store?CFG.store.get():{}}catch(e){return{}}}
function record(fn){if(CFG.track===false||!CFG.store||!P)return;try{const all=norm(store()),r=all[P.v.id]||{w:0,last:'',done:0,pd:''};fn(r);all[P.v.id]=r;CFG.store.set(all)}catch(e){}}

function onClick(e){const b=e.target.closest('[data-hv]');if(!b||!P)return;const a=b.dataset.hv;
  if(a==='close')return close();if(a==='pp')return P.ended?replay():toggle();if(a==='next')return next();if(a==='prev')return prev();if(a==='back10')return back10();
  if(a==='speed'){setSpeed(P.speed===1?1.25:P.speed===1.25?.75:1);return}
  if(a==='cc'){setCC(!P.cc);return}if(a==='theater'){setTheater(!P.th);return}
  if(a==='ans')return answer(+b.dataset.j);
  if(a==='qnext'){if(P.q.i<P.v.check.length-1){P.q.i++;askQ()}else endCard();return}
  if(a==='again')return replay();
  if(a==='lesson'){const f=P.les;close();if(f)f();return}}
function onInput(e){if(!P||e.target.dataset.hv!=='seek')return;const B=P.comp.beats,b=B[clamp(Math.round(+e.target.value)||0,0,B.length-1)];if(b&&Math.abs(b.g0-P.t)>1e-6)seek(b.g0);P.ctl.sk=null}
function onKey(e){if(!P)return;const tag=(e.target.tagName||'').toLowerCase();if(tag==='textarea'||e.target.isContentEditable||(tag==='input'&&e.target.type!=='range'))return; /* typing in the question check */if(tag==='input'&&e.target.type==='range'&&/Arrow/.test(e.key))return;
  if(e.key===' '||e.key==='k'){if(tag==='button'&&e.key===' ')return;e.preventDefault();toggle()}else if(e.key==='ArrowRight'||e.key==='l'){if(tag!=='button'||e.key==='l'){e.preventDefault();next()}}
  else if(e.key==='ArrowLeft'||e.key==='j'){if(tag!=='button'||e.key==='j'){e.preventDefault();back10()}}else if(e.key==='c')setCC(!P.cc);else if(e.key==='f')setTheater(!P.th);else if(e.key==='Escape')close()}
function setSpeed(x){if(!P)return;P.speed=x;const b=P.wrap.querySelector('[data-hv="speed"]');if(b)b.textContent=(x===1?'1':String(x))+'×';if(P.playing&&P.voice.on){const bt=beatAt(P.t);speakFrom(bt,P.voice.sent)}}
function setCC(on){if(!P)return;P.cc=!!on;const b=P.wrap.querySelector('[data-hv="cc"]');if(b)b.setAttribute('aria-pressed',P.cc?'true':'false');const el=P.wrap.querySelector('[data-hv-cap]');if(el){el._h='';el.hidden=!P.cc}capt()}
function setTheater(on){if(!P)return;P.th=!!on;P.wrap.querySelector('.hv').classList.toggle('theater',P.th);const b=P.wrap.querySelector('[data-hv="theater"]');if(b)b.setAttribute('aria-pressed',P.th?'true':'false')}
function replay(){if(!P)return;P.watched=false;P.ended=false;P.played=0;P.cov=[];P.counted=false;hidePanels();P.t=0;P.voice.said=-1;draw();play()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&P&&P.playing)pause()});
window.addEventListener('pagehide',()=>{if(P)pause()});
const openFrom=b=>open(b.getAttribute('data-video'),{from:b,here:b.hasAttribute('data-hv-here'),onLesson:b.hasAttribute('data-hv-here')?()=>{}:null});
document.addEventListener('click',e=>{const b=e.target.closest('[data-video]');if(!b||b.closest('.hv-wrap'))return;e.preventDefault();e.stopPropagation();openFrom(b)},true);
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const b=e.target&&e.target.closest&&e.target.closest('[data-video]');if(!b||b.tagName==='BUTTON'||b.closest('.hv-wrap'))return;e.preventDefault();e.stopPropagation();openFrom(b)},true);

function list(){return CFG.videos||[]}
function forTeks(t){return list().filter(v=>v.teks===t)}
function rec(id){return norm(store())[id]||null}
function lenOf(v){return fmtT(compile(v,1).total)}
function btnHtml(t,label,here){const L=forTeks(t);if(!L.length)return'';return`<div class="hv-btns" data-hv-for="${esc(t)}">${L.map(v=>{const r=rec(v.id);return`<button type="button" class="hv-watch" data-video="${esc(v.id)}"${here?' data-hv-here="1"':''}>▶ ${esc(label||'Watch it')}: ${esc(v.title)} <span style="opacity:.8;font-weight:600">(${lenOf(v)})${r&&r.w?' ✓':''}</span></button>`}).join(' ')}</div>`}
function chipHtml(t){const v=forTeks(t)[0];if(!v)return'';const r=rec(v.id);return`<span class="hv-chip" role="button" tabindex="0" data-video="${esc(v.id)}" aria-label="Watch the video: ${esc(v.title)}" title="Watch the video: ${esc(v.title)}">▶ Video${r&&r.w?' ✓':''}</span>`}
function shelfHtml(sub,o){o=o||{};const L=list().filter(v=>v.sub===sub);if(!L.length)return'';const T=(window.HQ&&HQ.timing)?HQ.timing:()=>'';
  const order={now:0,ahead:1,review:2};L.sort((a,b)=>(order[T(a.teks)]??3)-(order[T(b.teks)]??3));
  return`<div class="hv-shelf" data-hv-shelf="${esc(sub)}"><h3>🎬 Videos</h3><p class="dim" style="margin:0">Short cartoons that show the idea moving. Watch any of them, any time.</p><div class="hv-cards">${L.map(v=>{const r=rec(v.id),t=T(v.teks);
    return`<button type="button" class="hv-card" data-video="${esc(v.id)}"><b>▶ ${esc(v.title)}</b><span>${esc(v.sum)}</span><span>${lenOf(v)}${t==='now'?' · In class now':t==='ahead'?' · Coming up in class':''}${r&&r.w?` · <span class="ok">Watched ✓${r.w>1?' ×'+r.w:''}</span>`:''}</span></button>`}).join('')}</div></div>`}
function watched(t){return forTeks(t).filter(v=>{const r=rec(v.id);return r&&r.w>0}).length}

window.HQ_VIDEO={init(cfg){CFG=Object.assign({videos:[],theme:{},track:true},cfg||{});return this},open,close,forTeks,btnHtml,chipHtml,shelfHtml,watched,rec,list,lenOf,
  get open_(){return!!P},
  get state(){return P?{id:P.v.id,t:P.t,total:P.comp.total,playing:P.playing,ended:P.ended,scene:curScene(),scenes:P.comp.scenes.length,speed:P.speed,cc:P.cc,theater:P.th,calm:P.calm,
    voice:{on:P.voice.on,done:P.voice.done,sent:P.voice.sent,broken:!!P.voiceBroken,miss:P.voice.miss},beat:beatAt(P.t).g0,played:P.played,covered:covered(),counted:!!P.counted,vb:P.vb?P.vb.slice():null,auto:!!P.auto,amb:P.amb,check:P.q?{i:P.q.i,right:P.q.right}:null}:null},
  play,pause,toggle,seek,next,prev,back10,setSpeed,setCC,setTheater,replay,
  step(s){if(!P)return;const was=P.playing;P.playing=true;advance(+s||0,performance.now());if(P)P.playing=was&&!P.ended;if(P&&!P.playing)cancelAnimationFrame(P.raf)},
  pure:{compile,gaps,still,validate,validateAll,stateAt,pivot,norm,words,sentences,PROPS,VERBS,W,H,MIN_S,MAX_S,WATCH,WATCHED,idleOf}};
})();
