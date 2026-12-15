(function(){
'use strict';
const D=window.HQ_SIGNAL||{tiers:[],stories:[],kinds:{},gear:{}};
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const okDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''));
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const PAY={1:15,2:18,3:20,4:22},CB={1:5,2:6,3:7,4:7},FIRST=40;

const K='#14110f';
const ink=(w)=>`stroke="${K}" stroke-width="${w||4}" stroke-linejoin="round" stroke-linecap="round"`;
const n1=v=>Math.round(v*10)/10;
function sky(top,bot,ground,gy){gy=gy==null?200:gy;const id='g'+(sky.n=(sky.n||0)+1);
  return`<defs><linearGradient id="sgS${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs>
  <rect width="400" height="240" fill="url(#sgS${id})"/><rect width="400" height="${gy}" fill="url(#sgHt)" opacity=".16"/>`+(ground?`<rect y="${gy}" width="400" height="${240-gy}" fill="${ground}"/><path d="M0 ${gy} H400" ${ink(4)}/><rect y="${gy}" width="400" height="${240-gy}" fill="url(#sgHt)" opacity=".12"/>`:'')}
function wall(c,floor,stripe){return`<rect width="400" height="240" fill="${c}"/>${stripe?Array.from({length:10},(_,i)=>`<rect x="${i*40+14}" width="12" height="200" fill="${stripe}" opacity=".35"/>`).join(''):''}<rect width="400" height="200" fill="url(#sgHt)" opacity=".1"/>
  <rect y="200" width="400" height="40" fill="${floor}"/><path d="M0 200 H400" ${ink(4)}/>${Array.from({length:6},(_,i)=>`<path d="M${i*70+20} 200 L${i*70} 240" stroke="${K}" stroke-width="2" opacity=".35"/>`).join('')}`}
const BG={
  green:()=>sky('#4f7a45','#9fbf6a','#4a6b3a'),
  storm:()=>sky('#3b4a5e','#6d7d8f','#3f5a3a'),
  sky:()=>sky('#8ecae6','#cdeaf5',null),
  day:()=>sky('#5aaef0','#bfe3ff','#69b34c'),
  hot:()=>sky('#ff9f43','#ffd98a','#d9a441'),
  dusty:()=>sky('#e88a3c','#f7cf8f','#c8a165'),
  gale:()=>sky('#5f86b0','#b4cde3',null),
  lamp:()=>wall('#a98a6a','#6d5440','#b39474')+`<rect width="400" height="240" fill="#ffd38a" opacity=".18"/>`,
  brown:()=>sky('#9c6b3c','#c4935e','#7d5530'),
  icy:()=>sky('#a9c7dc','#e6f1f8','#eef5fa'),
  room:()=>wall('#f3d9a4','#b07a4a','#e8c27e'),
  hall:()=>wall('#d9d2c3','#8a6a4a','#cfc6b3'),
  night:()=>wall('#2c3e66','#1f2b47','#34497a'),
  dark:()=>wall('#3a3f58','#262a3d','#444a66')+`<rect width="400" height="240" fill="#0b0e1a" opacity=".35"/>`,
  carin:()=>carIn(`${sky('#3b4a5e','#6d7d8f',null)}<g class="sg-fall">${hailDots(18,0)}</g>`),
  carindust:()=>carIn(`${sky('#9c6b3c','#c4935e',null)}<rect width="400" height="240" fill="url(#sgHt)" opacity=".25"/><g fill="none" stroke="#e3c08f" stroke-width="4" stroke-linecap="round" class="sg-flow"><path d="M40 70 h80 M160 100 h110 M90 150 h90 M260 60 h90"/></g>`)
};
function carIn(outside){return`${outside}
    <path d="M0 0 H400 V40 Q200 22 0 40 Z" fill="#2b2d42" ${ink(4)}/><path d="M0 186 Q200 168 400 186 V240 H0 Z" fill="#3d405b" ${ink(4)}/>
    <rect x="300" y="190" width="70" height="20" rx="6" fill="#22252f" ${ink(3)}/><circle cx="335" cy="200" r="5" fill="#ffd23f"/><path d="M40 0 L60 240 M360 0 L340 240" stroke="#2b2d42" stroke-width="18"/>`}
function hailDots(n,seed){let s='',r=seed||7;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};
  for(let i=0;i<n;i++){const x=n1(rnd()*400),y=n1(rnd()*180+10),R=n1(4+rnd()*4);s+=`<path d="M${x-3} ${y-14} L${x} ${y-4}" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="${x}" cy="${y}" r="${R}" fill="#f4fbff" stroke="${K}" stroke-width="2"/>`}return s}
function rainLines(n,seed,box){const B=box||[0,0,420,190];let s='',r=seed||3;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};
  for(let i=0;i<n;i++){const x=n1(B[0]+rnd()*B[2]),y=n1(B[1]+rnd()*B[3]);s+=`<path d="M${x} ${y} l-8 18" stroke="#cfe8ff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`}return s}
function burst(cx,cy,w,h,fill){let p='';const N=16;for(let i=0;i<N*2;i++){const a=i*Math.PI/N,rx=(i%2?w*.42:w*.62),ry=(i%2?h*.5:h*.82);p+=(i?'L':'M')+n1(cx+Math.cos(a)*rx)+' '+n1(cy+Math.sin(a)*ry)}
  return`<path d="${p}Z" fill="${fill||'#fff'}" ${ink(4)}/>`}

let FACES=null;
function faceAt(x,y,r,who){if(FACES)FACES.push({x:n1(x),y:n1(y),r:n1(r),who:who||''})}
function headParts(o,sk){const hairC=o.hairC||'#2b1d14',face=o.face||'smile';let g='',back='';
  const hair={
    short:`<path d="M-17 -2 Q-18 -20 0 -20 Q18 -20 17 -2 Q10 -12 0 -11 Q-10 -12 -17 -2Z" fill="${hairC}" ${ink(3)}/>`,
    spiky:`<path d="M-17 -2 L-19 -14 L-11 -12 L-9 -23 L-2 -15 L4 -24 L8 -14 L16 -19 L17 -2 Q8 -10 0 -9 Q-8 -10 -17 -2Z" fill="${hairC}" ${ink(3)}/>`,
    pony:`<path d="M-17 0 Q-19 -21 0 -20 Q18 -20 17 0 Q6 -12 -17 0Z" fill="${hairC}" ${ink(3)}/>`,
    puff:'',
    curly:[[-12,-12],[-4,-18],[6,-18],[13,-11],[-16,-4],[16,-3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${hairC}" ${ink(2.5)}/>`).join(''),
    long:`<path d="M-18 2 Q-22 -22 0 -21 Q22 -22 18 2 L20 22 Q12 18 12 4 Q4 -10 -12 -4 Q-12 16 -20 22Z" fill="${hairC}" ${ink(3)}/>`,
    bun:`<path d="M-17 -1 Q-18 -20 0 -20 Q18 -20 17 -1 Q8 -12 0 -12 Q-8 -12 -17 -1Z" fill="${hairC}" ${ink(3)}/>`,
    cap:`<path d="M-17 -4 Q-16 -22 0 -22 Q16 -22 17 -4 Z" fill="${o.cap||'#e63946'}" ${ink(3)}/><path d="M10 -6 Q26 -8 30 -3 L12 -2Z" fill="${o.cap||'#e63946'}" ${ink(3)}/>`
  };
  if(o.hair==='pony')back+=`<circle cx="-20" cy="-8" r="8" fill="${hairC}" ${ink(3)}/>`;
  if(o.hair==='puff')back+=`<circle cx="0" cy="-8" r="24" fill="${hairC}" ${ink(3)}/>`;
  if(o.hair==='bun')back+=`<circle cx="0" cy="-23" r="8" fill="${hairC}" ${ink(3)}/>`;
  if(o.hair==='long')back+=`<path d="M-19 -4 Q-24 18 -16 26 L16 26 Q24 18 19 -4Z" fill="${hairC}" ${ink(3)}/>`;
  g+=hair[o.hair||'short']||hair.short;
  const eyes=face==='worry'||face==='shout'?`<ellipse cx="-6" cy="-2" rx="3.2" ry="3.8" fill="#fff" ${ink(1.6)}/><ellipse cx="6" cy="-2" rx="3.2" ry="3.8" fill="#fff" ${ink(1.6)}/><circle cx="-6" cy="-1.5" r="1.7" fill="${K}"/><circle cx="6" cy="-1.5" r="1.7" fill="${K}"/>`
    :face==='smile'?`<path d="M-9 -2 Q-6 -6 -3 -2 M3 -2 Q6 -6 9 -2" fill="none" ${ink(2.4)}/>`
    :`<circle cx="-6" cy="-2" r="2.6" fill="${K}"/><circle cx="6" cy="-2" r="2.6" fill="${K}"/>`;
  const brow={worry:'M-10 -8 L-3 -11 M10 -8 L3 -11',shout:'M-10 -10 L-3 -12 M10 -10 L3 -12',det:'M-10 -10 L-3 -7 M10 -10 L3 -7'}[face];
  const mouth={smile:`<path d="M-7 6 Q0 15 7 6 Z" fill="#7a1f1f" ${ink(2.2)}/><path d="M-5 6.6 H5" stroke="#fff" stroke-width="2"/>`,
    worry:`<ellipse cx="0" cy="8" rx="3" ry="3.6" fill="#7a1f1f" ${ink(2)}/>`,
    shout:`<ellipse cx="0" cy="8" rx="5" ry="6" fill="#7a1f1f" ${ink(2.5)}/>`,
    calm:`<path d="M-5 6 Q0 10 5 6" fill="none" ${ink(2.4)}/>`,
    det:`<path d="M-5 8 Q0 6.5 5 8" fill="none" ${ink(2.6)}/>`}[face]||'';
  g+=eyes+(brow?`<path d="${brow}" ${ink(2.4)}/>`:'')+(o.mask?'':mouth);
  if(face!=='det'&&face!=='shout')g+=`<circle cx="-11" cy="5" r="3" fill="#ff7b7b" opacity=".5"/><circle cx="11" cy="5" r="3" fill="#ff7b7b" opacity=".5"/>`;
  if(o.stache&&!o.mask)g+=`<path d="M-8 4 Q-4 1 0 3 Q4 1 8 4 Q4 7 0 5 Q-4 7 -8 4Z" fill="${o.hairC||'#2b1d14'}" ${ink(1.5)}/>`;
  if(o.beard&&!o.mask)g+=`<path d="M-16 0 Q-16 18 0 19 Q16 18 16 0 Q12 12 0 12 Q-12 12 -16 0Z" fill="${o.hairC||'#2b1d14'}" ${ink(2)}/>`;
  if(o.glasses)g+=`<g fill="#ffffff55" ${ink(2)}><circle cx="-6.5" cy="-2" r="5"/><circle cx="6.5" cy="-2" r="5"/></g><path d="M-1.5 -2 H1.5" ${ink(2)}/>`;
  if(o.mask)g+=`<path d="M-16 2 Q0 6 16 2 L14 16 Q0 22 -14 16Z" fill="${o.shirt||'#3a86ff'}" ${ink(3)}/>`;
  if(o.helmet)g+=`<path d="M-19 -4 Q-18 -26 0 -26 Q18 -26 19 -4Z" fill="${o.helmet}" ${ink(3)}/>`;
  if(o.hat==='hat')g+=`<ellipse cx="0" cy="-12" rx="29" ry="5.5" fill="#b07a4a" ${ink(2.5)}/><path d="M-13 -13 Q-14 -30 0 -29 Q14 -30 13 -13Z" fill="#b07a4a" ${ink(2.5)}/><path d="M-13 -16 H13" stroke="#6d4c41" stroke-width="3"/>`;
  if(o.hat==='sun')g+=`<ellipse cx="0" cy="-13" rx="27" ry="6" fill="#f6e7b4" ${ink(2.5)}/><path d="M-12 -14 Q-12 -28 0 -28 Q12 -28 12 -14Z" fill="#f6e7b4" ${ink(2.5)}/><path d="M-12 -16 H12" stroke="#ef476f" stroke-width="3"/>`;
  if(o.hat==='beanie')g+=`<path d="M-18 -6 Q-18 -26 0 -26 Q18 -26 18 -6Z" fill="${o.beanie||'#e63946'}" ${ink(3)}/><rect x="-19" y="-9" width="38" height="7" rx="3" fill="#fff" ${ink(2)}/><circle cx="0" cy="-27" r="5" fill="#fff" ${ink(2)}/>`;
  if(o.dizzy)g+=`<g fill="none" stroke="#7ad7ff" stroke-width="2.5"><path d="M-20 -26 q6 -6 12 0 q-6 6 -12 0"/><path d="M8 -28 q6 -6 12 0 q-6 6 -12 0"/></g>`;
  return{back,front:`<circle cx="0" cy="0" r="17" fill="${sk}" class="sg-face" ${ink(3.5)}/>`+g}}
function riderHead(o,x,y,s,flip){const sk=o.skin||'#e0ac69',h=headParts(o,sk);
  return`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${h.back}${h.front}</g>`}
function person(o,adult){
  const big=o.b==='big',slim=o.b==='slim';
  const s=(o.s||1)*(adult?1.1:1),sk=o.skin||'#e0ac69',sh=o.shirt||'#3a86ff',pants=adult?(big?'#3d405b':'#2b2d42'):'#264653';
  const arm=o.arm||'down',sit=!!o.sit;
  const L=adult?(big?38:40):30,W=adult?(big?21:slim?13:16):14,T=adult?(big?42:40):33; /* leg length, half body width, body height */
  const limb=(d,c,w)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${(w||6)+5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w||6}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lw=adult?(big?8:7):6;
  let g='';
  if(sit)g+=limb(`M-7 -30 L18 -26 L20 -4`,pants,lw)+limb(`M7 -30 L28 -24 L30 -4`,pants,lw);
  else if(arm==='run')g+=limb(`M-6 ${-L} L-16 ${-L/2} L-24 -2`,pants,lw)+limb(`M6 ${-L} L12 ${-L/2} L22 -4`,pants,lw);
  else g+=limb(`M-7 ${-L} L-8 -2`,pants,lw)+limb(`M7 ${-L} L8 -2`,pants,lw);
  if(!sit)g+=`<ellipse cx="${arm==='run'?-26:-10}" cy="0" rx="9" ry="5" fill="${K}"/><ellipse cx="${arm==='run'?24:10}" cy="-1" rx="9" ry="5" fill="${K}"/>`;
  const hip=sit?-30+18:-L,top=hip-T,hc=top-21,sy=top+4,sx=W-2; /* hip, body top, head centre, shoulder */
  const arms={down:[`M${-sx} ${sy} L${-sx-6} ${sy+26}`,`M${sx} ${sy} L${sx+6} ${sy+26}`],up:[`M${-sx} ${sy} L${-sx-11} ${sy-26}`,`M${sx} ${sy} L${sx+11} ${sy-26}`],
    point:[`M${-sx} ${sy} L${-sx-5} ${sy+26}`,`M${sx} ${sy} L${sx+29} ${sy-12}`],run:[`M${-sx} ${sy} L${-sx-15} ${sy+16}`,`M${sx} ${sy} L${sx+13} ${sy+12}`],
    hold:[`M${-sx} ${sy} L8 ${sy+16}`,`M${sx} ${sy} L${sx+9} ${sy+16}`]};
  const A=arms[arm]||arms.down,aw=adult?7:6;
  g+=limb(A[0],sk,aw);
  g+=`<path d="M${-W} ${top+6} Q${-W-1} ${top} ${-W+7} ${top} H${W-7} Q${W+1} ${top} ${W} ${top+6} L${W+1} ${hip} H${-W-1} Z" fill="${sh}" ${ink(3.5)}/><path d="M${W-9} ${top+2} Q${W} ${top+4} ${W} ${top+12} L${W+1} ${hip-2} H${W-7} Z" fill="${K}" opacity=".18"/>`;
  if(o.whistle)g+=`<path d="M-6 ${top+1} L0 ${top+14} L6 ${top+1}" fill="none" stroke="#e63946" stroke-width="2"/><rect x="-4" y="${top+13}" width="8" height="5" rx="2" fill="#c0c4cc" ${ink(1.5)}/>`;
  const h=headParts(o,sk);
  const head=`<g transform="translate(0 ${hc})">${h.back}${h.front}</g>`;
  if(o.jacket){/* the jacket goes up over the head, like a hood */g+=head+`<path d="M-30 ${top} Q-30 ${hc-30} 0 ${hc-30} Q30 ${hc-30} 30 ${top} L22 ${top+2} Q22 ${hc-18} 0 ${hc-18} Q-22 ${hc-18} -22 ${top+2}Z" fill="${o.jacket}" ${ink(3.5)}/>`}
  else g+=head;
  g+=limb(A[1],sk,aw);
  if(arm==='hold'){const h2=o.hold,hx=sx+9,hy=sy+16;
    if(h2==='bottle')g+=`<rect x="${hx-6}" y="${hy-16}" width="12" height="22" rx="4" fill="#7ad7ff" ${ink(3)}/><rect x="${hx-4}" y="${hy-21}" width="8" height="6" fill="#1d3557" ${ink(2)}/>`;
    if(h2==='helmet')g+=`<path d="M${hx-16} ${hy+2} Q${hx-14} ${hy-20} ${hx+4} ${hy-20} Q${hx+20} ${hy-20} ${hx+20} ${hy+2}Z" fill="#ffd23f" ${ink(3)}/>`;
    if(h2==='rope')g+=`<path d="M${hx} ${hy} Q${hx+28} ${hy+10} ${hx+48} ${hy+26}" fill="none" stroke="#c9a14a" stroke-width="4"/>`;
    if(h2==='phone')g+=`<rect x="${hx-6}" y="${hy-14}" width="12" height="20" rx="3" fill="#22252f" ${ink(2.5)}/><rect x="${hx-4}" y="${hy-11}" width="8" height="12" fill="#7ad7ff"/>`}
  faceAt(o.x+(o.ox||0),o.y+(o.oy||0)+hc*s,17*s+2,o.who);
  return`<g transform="translate(${o.x} ${o.y}) scale(${o.flip?-s:s} ${s})" data-who="${esc(o.who||'')}">${g}</g>`}

function cloudShape(cx,cy,s,dark){const f=dark?'#55606f':'#f4f6f8',f2=dark?'#3e4855':'#d9e0e6';
  return`<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-46 14 Q-58 14 -56 0 Q-56 -14 -40 -14 Q-36 -32 -14 -30 Q-2 -46 18 -36 Q36 -40 42 -22 Q60 -20 58 -2 Q58 14 44 14 Z" fill="${f}" ${ink(4/s)}/><path d="M-50 8 Q0 18 52 8 L44 14 H-46Z" fill="${f2}"/></g>`}
function carShape(o){const c=o.c||'#e63946',x=o.x,y=o.y,f=o.flip?-1:1,s=o.s||1;
  const win1='M-12 -40 H8 V-24 H-24Z',win2='M14 -40 H28 L40 -24 H14Z';
  let g=`<path d="M-62 4 Q-64 -18 -46 -20 L-30 -22 L-16 -42 Q-12 -46 -4 -46 H26 Q34 -46 38 -40 L50 -22 Q64 -20 64 -6 V4 Z" fill="${c}" ${ink(4)}/>
   <path d="${win1}" fill="${o.dog?'#bfe8ff':'#a8dcff'}" ${ink(3)}/><path d="${win2}" fill="#a8dcff" ${ink(3)}/>`;
  const ppl=(o.ppl||[]).slice(0,2);
  if(ppl.length){ppl.forEach((r,i)=>{const hx=i?-4:26,hy=-31,hs=.52;g+=riderHead(r,hx,hy,hs,false);faceAt(x+f*s*hx,y+s*hy,s*hs*17+1.5,r.who)});
    g+=`<path d="M-64 4 Q-64 -18 -46 -20 L-28 -23 H52 Q64 -20 64 -6 V4Z" fill="${c}" ${ink(3)}/><path d="${win1}" fill="#fff" opacity=".18"/><path d="${win2}" fill="#fff" opacity=".18"/>`}
  g+=`<path d="M-56 -8 H58" stroke="#fff" stroke-width="3" opacity=".5"/><circle cx="-36" cy="6" r="13" fill="#22252f" ${ink(3)}/><circle cx="-36" cy="6" r="5" fill="#c0c4cc"/><circle cx="38" cy="6" r="13" fill="#22252f" ${ink(3)}/><circle cx="38" cy="6" r="5" fill="#c0c4cc"/>`;
  if(!o.off)g+=`<path d="M60 -14 h6 v6 h-6z" fill="#fff3b0" ${ink(2)}/>`;
  if(o.dim)g+=`<path d="M66 -12 L120 -24 V4 Z" fill="#fff3b0" opacity=".35"/>`;
  if(o.flash)g+=`<g class="sg-blink"><circle cx="-60" cy="-12" r="6" fill="#ffb703" ${ink(2)}/><circle cx="64" cy="-12" r="6" fill="#ffb703" ${ink(2)}/></g>`;
  if(o.dents)g+=`<path d="M-8 -46 q4 4 8 0 M16 -46 q4 5 9 0 M-50 -20 q5 3 10 0" fill="none" ${ink(2.5)}/>`;
  if(o.dog)g+=`<g transform="translate(-2 -30)"><ellipse cx="0" cy="0" rx="9" ry="8" fill="#c68642" ${ink(2.5)}/><ellipse cx="-8" cy="-2" rx="3" ry="6" fill="#8b5a2b"/><circle cx="3" cy="-1" r="1.6" fill="${K}"/><path d="M4 4 q2 4 5 2" fill="#ff7b7b" stroke="${K}" stroke-width="1.5"/></g>`;
  if(o.heat)g+=`<g class="sg-wave" fill="none" stroke="#ff5a3d" stroke-width="3" stroke-linecap="round"><path d="M-30 -58 q6 -8 0 -16 q-6 -8 0 -16"/><path d="M0 -60 q6 -8 0 -16 q-6 -8 0 -16"/><path d="M30 -58 q6 -8 0 -16 q-6 -8 0 -16"/></g>`;
  if(o.packed)g+=`<rect x="-30" y="-58" width="50" height="14" rx="3" fill="#8d6e63" ${ink(3)}/><path d="M-30 -52 H20" ${ink(2)}/>`;
  if(o.lines)g+=`<path d="M-80 -30 h-18 M-84 -16 h-24 M-80 -2 h-16" ${ink(3)} opacity=".7"/>`;
  return`<g transform="translate(${x} ${y}) scale(${f*s} ${s})">${g}</g>`}

const P={
  cloud:o=>cloudShape(o.x,o.y,o.s||1,o.dark),
  road:()=>`<path d="M0 196 H400 V236 H0Z" fill="#4a4e5a"/><path d="M0 196 H400" ${ink(3)}/><path d="M0 218 H400" stroke="#ffd23f" stroke-width="4" stroke-dasharray="26 18"/>`,
  field:()=>`<path d="M0 206 Q200 188 400 206 V240 H0Z" fill="#c9965a" ${ink(3)}/><path d="M170 214 l14 -8 l14 8 l-14 8z" fill="#fff" ${ink(2)}/>`,
  car:o=>carShape(o),
  truck:o=>`<g transform="translate(${o.x} ${o.y}) rotate(${o.tilt||0})"><path d="M-70 4 V-30 H6 V4Z" fill="${o.c||'#6c757d'}" ${ink(4)}/><path d="M6 4 V-40 H40 L58 -18 V4Z" fill="${o.c||'#6c757d'}" ${ink(4)}/><path d="M12 -34 H36 L48 -20 H12Z" fill="#a8dcff" ${ink(3)}/><circle cx="-46" cy="6" r="14" fill="#22252f" ${ink(3)}/><circle cx="32" cy="6" r="14" fill="#22252f" ${ink(3)}/></g>`,
  kid:o=>person(o,false),adult:o=>person(o,true),
  hail:o=>`<g class="sg-fall">${hailDots(o.n||16,11)}</g>`,
  rain:o=>`<g class="sg-rain">${rainLines(o.n||24,5)}</g>`,
  sun:o=>{const s=o.s||1;return`<g transform="translate(${o.x} ${o.y}) scale(${s})"><g class="sg-spin">${Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return`<path d="M${n1(Math.cos(a)*30)} ${n1(Math.sin(a)*30)} L${n1(Math.cos(a)*44)} ${n1(Math.sin(a)*44)}" stroke="#ffb703" stroke-width="6" stroke-linecap="round"/>`}).join('')}</g><circle r="24" fill="#ffd23f" ${ink(4)}/></g>`},
  updraft:()=>`<g fill="none" stroke="#e63946" stroke-width="5" stroke-linecap="round"><path d="M150 210 Q140 140 160 70" /><path d="M160 70 l-12 10 M160 70 l8 14"/></g>
    <g fill="none" stroke="#3a86ff" stroke-width="5" stroke-linecap="round"><path d="M240 70 Q262 140 250 206"/><path d="M250 206 l-12 -10 M250 206 l10 -12"/></g>
    <g class="sg-bob"><circle cx="160" cy="120" r="7" fill="#f4fbff" ${ink(2.5)}/><circle cx="250" cy="140" r="10" fill="#f4fbff" ${ink(2.5)}/></g>
    <text x="118" y="232" font-size="15" font-weight="800" fill="${K}">UP</text><text x="262" y="232" font-size="15" font-weight="800" fill="${K}">DOWN</text>`,
  stone:o=>`<g transform="translate(${o.x} ${o.y})"><circle r="${o.r}" fill="#f4fbff" ${ink(4)}/><circle r="${o.r*.68}" fill="none" stroke="#7ad7ff" stroke-width="3"/><circle r="${o.r*.36}" fill="none" stroke="#7ad7ff" stroke-width="3"/><path d="M${-o.r-6} 0 H${-o.r-26}" ${ink(3)}/><rect x="-36" y="${o.r+8}" width="72" height="24" rx="12" fill="#fff" ${ink(3)}/><text y="${o.r+25}" font-size="15" font-weight="900" text-anchor="middle" fill="${K}">layers!</text></g>`,
  bolt:o=>{const s=o.s||1;return`<g class="sg-flash" transform="translate(${o.x} ${o.y}) scale(${s})"><path d="M8 -20 L-16 30 H2 L-10 80 L26 16 H8 L20 -20Z" fill="#ffe14d" ${ink(4/s)}/></g>`},
  watch:o=>`<g transform="translate(${o.x} ${o.y}) scale(${o.s||1})"><rect x="-6" y="-38" width="12" height="10" fill="#9aa5b1" ${ink(3)}/><circle r="28" fill="#fff" ${ink(4)}/><path d="M0 0 L0 -20" ${ink(3)} class="sg-tick"/><text y="14" font-size="16" font-weight="900" text-anchor="middle" fill="#e63946">12</text></g>`,
  miles:()=>`<path d="M90 150 H330" ${ink(3)}/><g>${[0,1,2].map(i=>`<path d="M${90+i*100} 142 V158" ${ink(3)}/><text x="${90+i*100}" y="176" font-size="14" font-weight="800" text-anchor="middle" fill="${K}">${i} mi</text>`).join('')}</g>
    <path d="M90 128 Q200 100 300 128" fill="none" stroke="#e63946" stroke-width="4" stroke-dasharray="8 7"/><text x="200" y="102" font-size="15" font-weight="800" text-anchor="middle" fill="${K}">5 seconds = about 1 mile</text>`,
  gym:o=>`<g transform="translate(${o.x} ${o.y})"><path d="M-70 0 V-80 L0 -110 L70 -80 V0Z" fill="#e9c46a" ${ink(4)}/><rect x="-18" y="-46" width="36" height="46" fill="#6d4c41" ${ink(3)}/><text y="-70" font-size="18" font-weight="900" text-anchor="middle" fill="${K}">GYM</text></g>`,
  tree:o=>{const s=o.s||1,ice=o.ice;return`<g transform="translate(${o.x} ${o.y}) scale(${s})"><path d="M-6 0 L-4 -40 L4 -40 L6 0Z" fill="#7a5233" ${ink(3/s)}/>${ice?`<path d="M0 -40 Q-30 -50 -44 -20 M0 -40 Q26 -56 42 -22 M0 -42 Q-4 -70 6 -82" fill="none" stroke="#7a5233" stroke-width="5"/><path d="M0 -40 Q-30 -50 -44 -20 M0 -40 Q26 -56 42 -22 M0 -42 Q-4 -70 6 -82" fill="none" stroke="#dff4ff" stroke-width="2.5"/>${[[-44,-20],[42,-22],[-30,-38],[24,-44]].map(([x,y])=>`<path d="M${x} ${y} l2 10 l2 -10" fill="#dff4ff" ${ink(1.5)}/>`).join('')}`:`<circle cx="0" cy="-64" r="30" fill="#3f9a5a" ${ink(4/s)}/><circle cx="-22" cy="-46" r="20" fill="#3f9a5a" ${ink(4/s)}/><circle cx="22" cy="-46" r="20" fill="#3f9a5a" ${ink(4/s)}/><circle cx="-6" cy="-70" r="10" fill="#6cc17e"/>`}</g>`},
  nope:o=>`<g transform="translate(${o.x} ${o.y})"><circle r="56" fill="none" stroke="#e63946" stroke-width="10"/><path d="M-40 40 L40 -40" stroke="#e63946" stroke-width="10"/></g>`,
  clock:o=>`<g transform="translate(${o.x} ${o.y})"><circle r="34" fill="#fff" ${ink(4)}/><path d="M0 0 V-24 M0 0 L16 8" ${ink(4)}/><text y="52" font-size="14" font-weight="800" text-anchor="middle" fill="${K}">30 minutes</text></g>`,
  hills:()=>`<path d="M0 170 Q60 120 130 160 Q200 110 280 150 Q340 120 400 150 V200 H0Z" fill="#5f8f4a" ${ink(3)}/>`,
  water:o=>`<g class="${o.fast?'sg-flow':''}"><path d="M-40 ${o.y} q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V240 H-40Z" fill="#8b6a43" ${ink(3)}/>${o.fast?`<path d="M20 ${o.y+16} h40 M140 ${o.y+26} h50 M260 ${o.y+14} h40 M320 ${o.y+34} h40" stroke="#e8d5b5" stroke-width="3" stroke-linecap="round"/>`:''}</g>`,
  sign:o=>{const L=String(o.t||'').split('\n');return`<g transform="translate(${o.x} ${o.y})"><rect x="-4" y="-60" width="8" height="60" fill="#9aa5b1" ${ink(3)}/><rect x="-62" y="-114" width="124" height="${18+L.length*20}" rx="4" fill="#ffd23f" ${ink(4)}/>${L.map((t,i)=>`<text y="${-92+i*20}" font-size="15" font-weight="900" text-anchor="middle" fill="${K}">${esc(t)}</text>`).join('')}</g>`},
  ruler:()=>`<rect x="40" y="40" width="34" height="170" fill="#ffd23f" ${ink(3)}/>${Array.from({length:9},(_,i)=>`<path d="M40 ${200-i*18} h${i%2?10:18}" ${ink(2)}/>`).join('')}
    <path d="M0 176 H400 V240 H0Z" fill="#8b6a43" opacity=".9"/><path d="M0 176 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" ${ink(3)}/>
    ${person({x:150,y:208,shirt:'#ef476f',skin:'#c68642',hair:'long',face:'shout',arm:'up',s:.9},true)}
    <g class="sg-bob">${carShape({x:300,y:150,c:'#8338ec'})}</g>
    <rect x="74" y="215" width="152" height="23" rx="4" fill="${K}"/><text x="150" y="232" font-size="15" font-weight="900" text-anchor="middle" fill="#fff">6 in.: knocks down</text><rect x="232" y="215" width="140" height="23" rx="4" fill="${K}"/><text x="302" y="232" font-size="15" font-weight="900" text-anchor="middle" fill="#fff">1 ft: floats a car</text>`,
  phone:o=>`<g transform="translate(${o.x} ${o.y})"><rect x="-28" y="-50" width="56" height="96" rx="10" fill="#22252f" ${ink(4)}/><rect x="-21" y="-40" width="42" height="72" rx="4" fill="#7ad7ff"/><text y="6" font-size="20" font-weight="900" text-anchor="middle" fill="${K}">${esc(o.t||'')}</text></g>`,
  washout:()=>`<path d="M0 196 H150 L170 236 H0Z M250 196 H400 V236 H230Z" fill="#4a4e5a" ${ink(3)}/><path d="M150 196 L170 236 H230 L250 196" fill="#5a3d24" ${ink(3)}/><path d="M150 196 Q200 230 250 196" fill="#8b6a43" ${ink(2)}/><path d="M0 218 H140 M262 218 H400" stroke="#ffd23f" stroke-width="4" stroke-dasharray="26 18"/>`,
  house:o=>`<g transform="translate(${o.x} ${o.y})"><g class="${o.shake?'sg-shake':''}"><path d="M-62 0 V-70 H62 V0Z" fill="#f1faee" ${ink(4)}/><path d="M-74 -66 L0 -118 L74 -66Z" fill="#c1121f" ${ink(4)}/><rect x="-14" y="-40" width="28" height="40" fill="#6d4c41" ${ink(3)}/><rect x="-50" y="-56" width="26" height="22" fill="#a8dcff" ${ink(3)}/><rect x="24" y="-56" width="26" height="22" fill="#a8dcff" ${ink(3)}/></g></g>`,
  thermo:o=>{const v=o.v==null?.6:o.v;return`<g transform="translate(${o.x} ${o.y})"><rect x="-12" y="-70" width="24" height="120" rx="12" fill="#fff" ${ink(4)}/><circle cy="58" r="20" fill="#e63946" ${ink(4)}/><rect x="-5" y="${n1(46-v*108)}" width="10" height="${n1(v*108+6)}" fill="#e63946"/>${[0,1,2,3].map(i=>`<path d="M12 ${-50+i*26} h8" ${ink(2)}/>`).join('')}</g>`},
  lot:()=>`<path d="M0 196 H400 V240 H0Z" fill="#6c6f7a"/><path d="M0 196 H400" ${ink(3)}/><path d="M60 196 L50 240 M340 196 L350 240" stroke="#fff" stroke-width="4"/>`,
  dog:o=>`<g transform="translate(${o.x} ${o.y})"><ellipse cx="0" cy="-24" rx="34" ry="18" fill="#c68642" ${ink(3.5)}/><path d="M-24 -10 V0 M-10 -10 V0 M12 -10 V0 M26 -10 V0" ${ink(6)}/><path d="M-24 -10 V0 M-10 -10 V0 M12 -10 V0 M26 -10 V0" stroke="#c68642" stroke-width="2.5"/>
    <g transform="translate(${o.drink?36:38} ${o.drink?-14:-40})"><ellipse rx="16" ry="14" fill="#c68642" ${ink(3.5)}/><ellipse cx="-10" cy="-2" rx="6" ry="11" fill="#8b5a2b" ${ink(2)}/><circle cx="6" cy="-4" r="2.5" fill="${K}"/><ellipse cx="14" cy="2" rx="4" ry="3" fill="${K}"/></g><path d="M-34 -30 q-14 -6 -12 -18" fill="none" ${ink(5)}/>
    ${o.drink?`<ellipse cx="56" cy="-2" rx="22" ry="7" fill="#7ad7ff" ${ink(3)}/>`:''}</g>`,
  tv:o=>`<g transform="translate(${o.x} ${o.y})"><rect x="-90" y="-62" width="180" height="114" rx="10" fill="#22252f" ${ink(4)}/><rect x="-80" y="-52" width="160" height="94" rx="4" fill="${o.off?'#11131a':'#0e3b2a'}"/>
    ${o.off?'':o.spiral?`<g transform="translate(0 -6)"><g class="sg-spin2"><path d="M0 0 m-30 0 a30 30 0 0 1 30 -30 M0 0 m30 0 a30 30 0 0 1 -30 30 M0 0 m0 -14 a14 14 0 0 1 14 14 M0 0 m0 14 a14 14 0 0 1 -14 -14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="#fff"/></g></g><text y="36" font-size="14" font-weight="900" text-anchor="middle" fill="#ffd23f">3 DAYS AWAY</text>`
      :`<rect x="-76" y="-20" width="152" height="30" fill="${o.c||'#ffd23f'}"/><text y="1" font-size="15" font-weight="900" text-anchor="middle" fill="${K}">${esc(o.t||'')}</text><path d="M-60 26 q20 -10 40 0 t40 0 t40 0" fill="none" stroke="#3ddc84" stroke-width="3"/>`}
    <path d="M-30 52 L-40 70 M30 52 L40 70" ${ink(4)}/></g>`,
  closet:o=>`<g transform="translate(${o.x} ${o.y})"><rect x="-60" y="-150" width="120" height="150" fill="#f4ede1" ${ink(4)}/><rect x="-52" y="-142" width="104" height="142" fill="#5c4a3d"/><path d="M-52 -100 H52" ${ink(3)}/>
    <path d="M-40 -100 Q-38 -122 -20 -122 Q-2 -122 0 -100Z" fill="#ffd23f" ${ink(3)}/><path d="M6 -100 Q8 -122 26 -122 Q44 -122 46 -100Z" fill="#3a86ff" ${ink(3)}/><rect x="-36" y="-30" width="34" height="18" rx="6" fill="#e63946" ${ink(3)}/><rect x="10" y="-40" width="12" height="34" rx="3" fill="#ffd23f" ${ink(3)}/></g>`,
  radio:o=>`<g transform="translate(${o.x} ${o.y}) scale(${o.s||1})"><rect x="-50" y="-34" width="100" height="62" rx="10" fill="#e63946" ${ink(4)}/><path d="M30 -34 L44 -66" ${ink(4)}/><circle cx="-22" cy="-3" r="17" fill="#22252f" ${ink(3)}/><rect x="6" y="-20" width="34" height="16" rx="3" fill="#ffd23f" ${ink(2.5)}/><g class="sg-blink" fill="none" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"><path d="M56 -40 q10 12 0 24"/><path d="M66 -48 q16 20 0 40"/></g></g>`,
  huddle:o=>`<g transform="translate(${o.x} ${o.y})"><rect x="-130" y="-186" width="260" height="186" fill="#5c4a3d" ${ink(4)}/><rect x="-118" y="-174" width="236" height="20" fill="#7a6250"/>${(o.ppl||[]).map((q,i,a)=>person(Object.assign({},q,{x:-96+i*(192/Math.max(1,a.length-1)),y:0,ox:o.x,oy:o.y,sit:1,helmet:'#ffd23f',hat:'',s:q.s||(i===0||i===a.length-1?1.05:.85)}),i===0||i===a.length-1)).join('')}</g>`,
  funnel:o=>`<g transform="translate(${o.x} ${o.y})"><g class="sg-twist">${cloudShape(0,0,1.8,true)}<path d="M-40 20 Q-10 60 -16 100 Q-14 140 -2 166 L8 166 Q4 140 10 100 Q20 60 44 20Z" fill="#6b7280" ${ink(4)}/><path d="M-20 50 Q4 56 26 46 M-12 90 Q4 96 16 88 M-8 130 Q2 134 10 128" fill="none" ${ink(2.5)}/></g></g>`,
  debris:()=>`<g class="sg-spin3"><rect x="40" y="70" width="18" height="8" fill="#8d6e63" ${ink(2)} transform="rotate(30 49 74)"/><rect x="260" y="150" width="14" height="6" fill="#8d6e63" ${ink(2)}/><circle cx="230" cy="100" r="5" fill="#3f9a5a" ${ink(2)}/></g><g fill="none" stroke="#fff" stroke-width="3" opacity=".7"><path d="M20 120 h60 M30 140 h80 M200 70 h50"/></g>`,
  branch:o=>`<g transform="translate(${o.x} ${o.y})"><path d="M-60 0 Q0 -12 60 4" fill="none" stroke="#7a5233" stroke-width="12" stroke-linecap="round"/><path d="M-60 0 Q0 -12 60 4" fill="none" ${ink(3)}/><circle cx="40" cy="-10" r="16" fill="#3f9a5a" ${ink(3)}/><circle cx="58" cy="-2" r="12" fill="#3f9a5a" ${ink(3)}/></g>`,
  dustwall:o=>{/* Round 1 (visuals review): a tall rolling wall of dust, taller than the panel, with a billowing front edge,
     swirls inside and dust drifting ahead of it. far: lighter, further back. */const x=o.x,f=!!o.far,c1=f?'#c08a50':'#8f5f30',c2=f?'#d9a86c':'#a8733f',c3=f?'#e8c08a':'#c48d55';
    const E=[[10,204],[-14,176],[-2,146],[-26,116],[-10,86],[-32,56],[-16,26],[-34,-4],[-20,-30]].map(([dx,y])=>[x+dx,y]);
    return`<g class="sg-roll"><path d="M${E.map(p=>p.join(' ')).join(' L')} L430 -30 L430 204 Z" fill="${c1}"/>
    ${E.map(([px,py],i)=>`<circle cx="${px}" cy="${py}" r="${i%2?27:33}" fill="${c2}" ${ink(3)}/>`).join('')}
    ${E.slice(0,-1).map(([px,py],i)=>`<circle cx="${px+46}" cy="${py+8}" r="${i%2?20:24}" fill="${c3}" opacity=".55"/>`).join('')}
    ${[70,140,210,280,350].map((dx,j)=>[0,1,2,3,4].map(k=>`<circle cx="${x+dx}" cy="${10+k*46+(j%2)*22}" r="${24+((j+k)%3)*5}" fill="${k%2?c2:c3}" opacity=".45"/>`).join('')).join('')}
    <g fill="none" stroke="${c3}" stroke-width="5" stroke-linecap="round"><path d="M${x+70} 70 q18 -20 36 0 q-12 16 -24 4"/><path d="M${x+150} 40 q20 -22 40 0 q-14 18 -26 4"/><path d="M${x+110} 140 q20 -22 40 0 q-14 18 -26 4"/><path d="M${x+200} 120 q16 -18 32 0"/></g>
    <rect x="${x-40}" y="150" width="${470-x}" height="54" fill="#5a3a1c" opacity=".25"/><rect x="${x-40}" y="-30" width="${470-x}" height="234" fill="url(#sgHt)" opacity=".16"/></g>
    <g class="sg-drift" fill="${c3}">${Array.from({length:16},(_,i)=>`<circle cx="${n1(x-50-((i*53)%150))}" cy="${n1(40+((i*37)%150))}" r="${2+(i%3)}" opacity=".85"/>`).join('')}</g>`},
  haze:o=>`<rect width="400" height="240" fill="#b98a55" opacity="${o.light?.4:.55}"/><rect width="400" height="240" fill="url(#sgHt)" opacity=".3"/><g fill="none" stroke="#e3c08f" stroke-width="4" stroke-linecap="round" class="sg-flow"><path d="M-20 60 h80 M120 90 h120 M40 140 h90 M260 40 h90"/></g>`,
  kit:o=>`<g transform="translate(${o.x} ${o.y})"><rect x="-120" y="-90" width="240" height="90" rx="8" fill="#e76f51" ${ink(4)}/><path d="M-120 -60 H120" ${ink(3)}/><text y="-68" font-size="16" font-weight="900" text-anchor="middle" fill="#fff">STORM KIT</text>
    ${[-90,-60].map(x=>`<rect x="${x}" y="-150" width="26" height="60" rx="6" fill="#bfe8ff" ${ink(3)}/><rect x="${x+7}" y="-158" width="12" height="9" fill="#1d3557" ${ink(2)}/>`).join('')}
    <rect x="-26" y="-130" width="30" height="40" rx="3" fill="#adb5bd" ${ink(3)}/><rect x="-22" y="-120" width="22" height="14" fill="#e63946"/><rect x="10" y="-112" width="44" height="22" rx="4" fill="#ffd23f" ${ink(3)}/><path d="M54 -101 h14" ${ink(5)}/>
    <rect x="76" y="-128" width="34" height="38" rx="4" fill="#fff" ${ink(3)}/><path d="M93 -120 v22 M82 -109 h22" stroke="#e63946" stroke-width="6"/>
    <text x="-77" y="-160" font-size="14" font-weight="900" text-anchor="middle" fill="${K}">1 gallon each, each day</text></g>`,
  chair:o=>`<g transform="translate(${o.x} ${o.y})"><path d="M-24 0 V-34 H24 V0 M-24 -34 V-64 H18 V-34" fill="none" stroke="#ffffff" stroke-width="7"/><path d="M-24 0 V-34 H24 V0 M-24 -34 V-64 H18 V-34" fill="none" ${ink(2)}/><path d="M24 -34 Q60 -40 80 -16" fill="none" stroke="#c9a14a" stroke-width="4"/></g>`,
  surge:()=>`<path d="M0 196 H400 V240 H0Z" fill="#e0c88e"/><path d="M0 196 H400" ${ink(3)}/>${[200,280,360].map((x,i)=>`<g transform="translate(${x} 198) scale(${1.1-i*.08})"><path d="M-30 0 V-40 H30 V0Z" fill="#f1faee" ${ink(3)}/><path d="M-38 -38 L0 -66 L38 -38Z" fill="#c1121f" ${ink(3)}/><rect x="-10" y="-22" width="20" height="22" fill="#6d4c41" ${ink(2.5)}/></g>`).join('')}
    <g class="sg-surge"><path d="M-40 240 V130 Q10 70 60 110 Q100 60 150 104 Q180 84 200 112 Q214 150 230 168 V240Z" fill="#1d7fc0" ${ink(4)}/><path d="M60 110 q14 -22 40 -10 M150 104 q10 -16 30 -8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-10 150 q20 -14 40 0 M70 150 q20 -14 40 0 M140 170 q20 -14 40 0" fill="none" stroke="#bfe8ff" stroke-width="4"/></g>
    <g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M14 46 H150 M128 30 l22 16 l-22 16"/></g><rect x="40" y="56" width="70" height="22" rx="4" fill="${K}"/><text x="75" y="72" font-size="15" font-weight="900" text-anchor="middle" fill="#fff">WIND</text><rect x="20" y="206" width="150" height="24" rx="4" fill="${K}"/><text x="95" y="223" font-size="15" font-weight="900" text-anchor="middle" fill="#fff">STORM SURGE</text>`,
  window:o=>`<g transform="translate(${o.x} ${o.y}) scale(${o.s||1})"><rect x="-80" y="-90" width="160" height="130" fill="${o.c||'#9fb4c7'}" ${ink(5)}/>${o.rain?`<g class="sg-rain" clip-path="url(#sgWin)">${rainLines(16,9,[-74,-100,160,130])}</g>`:''}<path d="M0 -90 V40 M-80 -25 H80" ${ink(5)}/><rect x="-90" y="40" width="180" height="12" fill="#f4ede1" ${ink(4)}/></g>`,
  pole:o=>`<g transform="translate(${o.x} ${o.y})">${o.down?`<path d="M-30 0 L-20 -150" stroke="#8d6e63" stroke-width="14"/><path d="M-30 0 L-20 -150" fill="none" ${ink(3)}/><path d="M-20 -140 Q40 -60 90 -4 Q140 4 200 -2" fill="none" ${ink(4)}/>
      <g class="sg-blink" fill="#ffd23f" ${ink(2)}><path d="M80 -14 l8 -14 l2 10 l10 -10 l-4 16 l12 -2 l-14 12z"/></g><path d="M150 8 H240" stroke="#e63946" stroke-width="5" stroke-dasharray="10 8"/><text x="200" y="-14" font-size="14" font-weight="900" text-anchor="middle" fill="#c1121f">STAY BACK</text>`
    :`<path d="M0 0 V-160 M-40 -146 H40" stroke="#8d6e63" stroke-width="12"/><path d="M0 0 V-160 M-40 -146 H40" fill="none" ${ink(3)}/><path d="M-40 -146 Q-160 -${o.sag?70:120} -300 -130 M40 -146 Q120 -${o.sag?80:130} 160 -136" fill="none" ${ink(4)}/><path d="M-40 -146 Q-160 -${o.sag?70:120} -300 -130" fill="none" stroke="#dff4ff" stroke-width="2"/>`}</g>`,
  blanket:o=>{const pp=o.ppl||[],xs=[-80,0,74];return`<g transform="translate(${o.x} ${o.y})"><ellipse cx="0" cy="-70" rx="190" ry="110" fill="#ffe08a" opacity=".45"/>
    ${pp.map((q,i)=>person(Object.assign({},q,{x:xs[i]||0,y:0,ox:o.x,oy:o.y,sit:1,s:q.s||(i?.9:1.05)}),i===0)).join('')}
    <path d="M-140 -2 Q-130 -34 -60 -30 Q0 -38 60 -30 Q130 -34 140 -2 Z" fill="#e63946" ${ink(4)}/><path d="M-120 -14 H120" stroke="#fff" stroke-width="4" opacity=".6"/><g transform="translate(150 -24)"><rect x="-10" y="-30" width="20" height="30" rx="3" fill="#ffd23f" ${ink(2.5)}/><circle cx="0" cy="-16" r="6" fill="#fff8c4"/><path d="M-6 -30 Q0 -40 6 -30" fill="none" ${ink(2.5)}/></g></g>`},
  icicles:()=>`<path d="M0 0 H400 V14 H0Z" fill="#dff4ff" ${ink(3)}/>${Array.from({length:14},(_,i)=>`<path d="M${i*30+6} 14 l6 ${18+(i%3)*10} l6 -${18+(i%3)*10}" fill="#dff4ff" ${ink(2)}/><circle class="sg-drip" cx="${i*30+12}" cy="${36+(i%3)*10}" r="2.5" fill="#7ad7ff" style="animation-delay:${(i%4)*.4}s"/>`).join('')}`
};
function art(list,faces){const b=BG[list[0]]||BG.sky;let s=b();FACES=faces||null;
  try{for(const it of list.slice(1)){if(!Array.isArray(it))continue;const f=P[it[0]];if(!f)continue;s+=f(Object.assign({x:it[1],y:it[2]},it[3]||{}))}}finally{FACES=null}
  return s}
function facesOf(p){const f=[];art(p.art||['sky'],f);return f}
const fxSize=fx=>{const t=String(fx.t),fs=(t.length>7?26:30)*(fx.s||1);return{t,fs,w:t.length*fs*.62+20,h:fs*1.25}};
function fxBox(fx){if(!fx)return null;const{w,h}=fxSize(fx),a=(fx.r||0)*Math.PI/180,rx=w*.62,ry=h*.82,ex=Math.abs(rx*Math.cos(a))+Math.abs(ry*Math.sin(a)),ey=Math.abs(rx*Math.sin(a))+Math.abs(ry*Math.cos(a));
  return[n1(fx.x-ex),n1(fx.y-ey),n1(fx.x+ex),n1(fx.y+ey)]}
function fxSvg(fx){if(!fx)return'';const{t,fs,w,h}=fxSize(fx);
  return`<g transform="translate(${fx.x} ${fx.y}) rotate(${fx.r||0})"><g class="sg-fx">${burst(0,0,w,h,fx.c||'#ffd23f')}<text y="${fs*.36}" font-size="${fs}" text-anchor="middle" font-family="'Lilita One',system-ui,sans-serif" fill="#e63946" stroke="${K}" stroke-width="5" paint-order="stroke" letter-spacing="1">${esc(t)}</text></g></g>`}
function panelSvg(p,i){return`<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${art(p.art||['sky'])}${fxSvg(p.fx)}</svg>`}

function scoutSvg(have,fresh){const on=k=>have.includes(k),cls=k=>(on(k)?'sg-g on':'sg-g')+(fresh===k?' sg-new':''),G=D.gear||{},c=k=>(G[k]||{}).col||'#fff';
  const dim='fill="none" stroke="#3ddc84" stroke-width="2" stroke-dasharray="4 4" opacity=".55"';
  const piece=(k,shape)=>`<g class="${cls(k)}">${on(k)?shape.replace(/@F/g,`fill="${c(k)}" ${ink(3)}`):shape.replace(/@F/g,dim)}</g>`;
  return`<svg viewBox="0 0 160 200" class="sg-scout" role="img" aria-label="Your Storm Scout with ${have.length} of 8 gear pieces powered up">
  <ellipse cx="80" cy="192" rx="46" ry="6" fill="#3ddc84" opacity=".25"/>
  ${piece('pack','<rect x="44" y="76" width="22" height="50" rx="6" @F/>')}
  ${person({x:80,y:184,shirt:'#ff7a1a',skin:'#c68642',hair:'short',face:'smile',arm:'down',s:1.45},false)}
  ${piece('boots','<path d="M58 168 h18 v18 h-24 z M84 168 h18 v18 h-24 z" @F/>')}
  ${piece('cleats','<path d="M52 190 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6 M80 190 l3 6 l3 -6 l3 6 l3 -6 l3 6 l3 -6" @F/>')}
  ${piece('canteen','<ellipse cx="108" cy="128" rx="10" ry="12" @F/>')}
  ${piece('radio','<rect x="46" y="118" width="16" height="22" rx="3" @F/>')}
  ${piece('timer','<circle cx="112" cy="104" r="8" @F/>')}
  ${piece('helmet','<path d="M52 40 Q54 8 80 8 Q106 8 108 40 Z" @F/>')}
  ${piece('goggles','<rect x="60" y="40" width="40" height="14" rx="7" @F/>')}
  </svg>`}

const ID=/^[a-z0-9-]{1,40}$/,QID=/^[a-z0-9-]{1,40}\.\d{1,2}$/;
const own=x=>Object.keys(obj(x)?x:{}).filter(k=>k!=='__proto__');
const cp=(...xs)=>{const o={};xs.forEach(x=>own(x).forEach(k=>{o[k]=x[k]}));return o};
const N6=v=>Math.max(0,Math.min(1e6,Math.round(+v||0)));
function norm(s){const o={v:1,st:{},miss:{},back:[],seen:{d:'',q:[]},n:0,ok:0};if(!obj(s))return o;
  const st=obj(s.st)?s.st:{};own(st).forEach(k=>{if(!ID.test(k)||!obj(st[k]))return;const x=st[k];
    o.st[k]=cp(x,{c:N6(x.c),best:Math.min(3,N6(x.best)),fp:N6(x.fp),pd:okDay(x.pd)?x.pd:'',first:okDay(x.first)?x.first:''})});
  const mi=obj(s.miss)?s.miss:{};own(mi).forEach(k=>{if(QID.test(k))o.miss[k]=N6(mi[k])});
  o.back=(Array.isArray(s.back)?s.back:[]).filter(x=>typeof x==='string'&&QID.test(x)).slice(-40);
  o.n=N6(s.n);o.ok=N6(s.ok);
  const se=obj(s.seen)?s.seen:{};o.seen={d:okDay(se.d)?se.d:'',q:(Array.isArray(se.q)?se.q:[]).filter(x=>typeof x==='string'&&QID.test(x)).slice(-60)};
  own(s).forEach(k=>{if(!Object.prototype.hasOwnProperty.call(o,k))o[k]=s[k]}); /* a newer build's fields are kept */
  return o}

function validate(data,teks){const out=[],T=new Set(teks||[]),K2=Object.keys(data.kinds||{}),G2=Object.keys(data.gear||{});
  const tiers=(data.tiers||[]).map(t=>t.lv);
  tiers.forEach(lv=>{const n=(data.stories||[]).filter(s=>s.tier===lv).length;if(n!==2)out.push('tier '+lv+' has '+n+' stories')});
  const seen=new Set(),gears=new Set();
  (data.stories||[]).forEach(s=>{const at=s.id||'?';
    if(!ID.test(at)||seen.has(at))out.push(at+': bad or repeated id');seen.add(at);
    if(!tiers.includes(s.tier))out.push(at+': unknown tier');
    if(!G2.includes(s.gear)||gears.has(s.gear))out.push(at+': gear');gears.add(s.gear);
    if(!s.name||!s.short||!s.smarts||!s.storm)out.push(at+': missing words');
    if(!Array.isArray(s.blip)||!(s.blip[1]>0&&s.blip[1]<=0.9))out.push(at+': blip');
    const np=(s.panels||[]).length;if(np<4||np>6)out.push(at+': '+np+' panels');
    (s.panels||[]).forEach((p,i)=>{if(!p.cap)out.push(at+' panel '+(i+1)+': no caption');if(!Array.isArray(p.art)||!BG[p.art[0]])out.push(at+' panel '+(i+1)+': background');
      (p.art||[]).slice(1).forEach(it=>{if(!Array.isArray(it)||!P[it[0]])out.push(at+' panel '+(i+1)+': prop '+(it&&it[0]))});
      (p.say||[]).forEach(b=>{if(!b.w||!b.t)out.push(at+' panel '+(i+1)+': bubble')})});
    const qs=s.q||[];if(qs.length<3||qs.length>4)out.push(at+': '+qs.length+' questions');
    if(!qs[0]||qs[0].k!=='main')out.push(at+': main idea is not first');
    qs.forEach((q,i)=>{const w=at+' q'+(i+1);
      if(!K2.includes(q.k))out.push(w+': kind '+q.k);
      if(!T.has(q.teks))out.push(w+': TEKS '+q.teks);
      if(!q.q||!q.why)out.push(w+': words');
      if(!Array.isArray(q.c)||q.c.length!==4||new Set(q.c.map(x=>String(x).trim().toLowerCase())).size!==4||q.c.some(x=>!String(x).trim()))out.push(w+': choices');
      if(!Number.isInteger(q.a)||q.a<0||q.a>=(q.c||[]).length)out.push(w+': right answer');
      if(!Array.isArray(q.proof)||!q.proof.length||q.proof.some(p=>!Number.isInteger(p)||p<1||p>np))out.push(w+': proof');
      const x=q.alt;if(!obj(x))out.push(w+': no comeback question');else{
        if(!x.q||!x.why||x.q===q.q)out.push(w+' comeback: words');
        if(!Array.isArray(x.c)||x.c.length!==4||new Set(x.c.map(c=>String(c).trim().toLowerCase())).size!==4)out.push(w+' comeback: choices');
        if(!Number.isInteger(x.a)||x.a<0||x.a>=(x.c||[]).length)out.push(w+' comeback: right answer');
        if(!Array.isArray(x.proof)||!x.proof.length||x.proof.some(p=>!Number.isInteger(p)||p<1||p>np))out.push(w+' comeback: proof')}});
    (s.panels||[]).forEach((p,i)=>{if(!Array.isArray(p.art)||!BG[p.art[0]])return;const fs=facesOf(p),who=new Set(fs.map(f=>f.who));
      (p.say||[]).forEach(b=>{if(!who.has(b.w))out.push(at+' panel '+(i+1)+': '+b.w+' speaks but is not drawn')});
      const fb=fxBox(p.fx);if(fb){fs.forEach(f=>{if(!(fb[2]<f.x-f.r||fb[0]>f.x+f.r||fb[3]<f.y-f.r||fb[1]>f.y+f.r))out.push(at+' panel '+(i+1)+': the sound word covers '+(f.who||'a face'))});
        if(fb[0]<-8||fb[1]<-8||fb[2]>408||fb[3]>248)out.push(at+' panel '+(i+1)+': the sound word runs off the picture')}})});
  return out}

let O=null,V='room',S=null,timers=[];
const $=s=>O.root.querySelector(s),$$=s=>Array.from(O.root.querySelectorAll(s));
const calm=()=>!!(O&&O.calm&&O.calm());
function later(f,ms){const t=setTimeout(f,calm()?0:ms);timers.push(t);return t}
let counting=false;
function clearT(){timers.forEach(clearTimeout);timers=[];if(counting){counting=false;try{if(O&&O.showCoins&&O.coins)O.showCoins(+O.coins())}catch(e){}}}
function wal(){return O.wallet()}
function sig(){return norm(wal().signal)}
function putSig(s){const w=wal();w.signal=s;O.save(w)}
function seenToday(s){return new Set(s.seen&&s.seen.d===today()?s.seen.q:[])}
function addSeen(s,qid){const d=today();if(!s.seen||s.seen.d!==d)s.seen={d,q:[]};if(!s.seen.q.includes(qid))s.seen.q.push(qid);s.seen.q=s.seen.q.slice(-60)}
const story=id=>(D.stories||[]).find(s=>s.id===id);
const tierOf=lv=>(D.tiers||[]).find(t=>t.lv===lv)||{name:'Tier '+lv};
function tierOpen(lv,s){if(lv<=1)return true;s=s||sig();const below=(D.stories||[]).filter(x=>x.tier===lv-1);return below.length>0&&below.every(x=>(s.st[x.id]||{}).c>0)}
function status(st,s){if(!tierOpen(st.tier,s))return'locked';const r=s.st[st.id];return r&&r.c>0?(r.pd===today()?'today':'done'):'new'}
function gearHave(s){return(D.stories||[]).filter(x=>(s.st[x.id]||{}).c>0).map(x=>x.gear)}
function focusEl(el){if(!el)return;try{el.focus({preventScroll:true})}catch(e){}}
function into(el){if(!el)return;try{el.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}catch(e){}}
function say(t){try{O.speak(t)}catch(e){}}
function hush(){try{O.stop()}catch(e){}}
function screen(v){V=v;O.root.dataset.screen=v;if(O.onScreen)O.onScreen(v)}

function room(){clearT();hush();S=null;screen('room');const s=sig(),list=D.stories||[];
  const blips=list.map(st=>{const a=st.blip[0]*Math.PI/180,r=st.blip[1]*46,x=50+Math.sin(a)*r,y=50-Math.cos(a)*r,k=status(st,s),T=tierOf(st.tier);
    const lab=`${st.name}. ${T.name} tier. ${k==='locked'?'Locked: clear the tier before it.':k==='new'?'New story.':k==='today'?'Locked on today.':'Locked on before.'}`;
    return`<button type="button" class="sg-blip st-${k}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%" data-sg="open" data-id="${st.id}" ${k==='locked'?'disabled':''} aria-label="${esc(lab)}"><i aria-hidden="true"></i><span>${k==='locked'?'🔒 ':''}${esc(st.short)}</span></button>`}).join('');
  const log=(D.tiers||[]).map(t=>{const open=tierOpen(t.lv,s);return`<div class="sg-tier${open?'':' shut'}"><h4><span>Tier ${t.lv}</span> ${esc(t.name)}${open?'':' 🔒'}</h4>${list.filter(x=>x.tier===t.lv).map(st=>{const k=status(st,s),r=s.st[st.id];
    return`<button type="button" class="sg-row st-${k}" data-sg="open" data-id="${st.id}" ${k==='locked'?'disabled':''}><i aria-hidden="true"></i><span><b>${esc(st.name)}</b><small>${esc(st.storm)} · ${k==='locked'?'Opens after Tier '+(st.tier-1):k==='new'?'New':k==='today'?'Locked on today ✓':'Locked on ✓'}${r&&r.best?' · '+'★'.repeat(r.best):''}</small></span></button>`}).join('')}</div>`}).join('');
  const have=gearHave(s),G=D.gear||{};
  O.root.innerHTML=`<div class="sg-room">
   <div class="sg-head"><h2>STORM <b>SIGNAL</b></h2><p>Pick a blip to open a story. Find the main idea, prove it with a panel, and lock on the storm.</p></div>
   <div class="sg-roomgrid">
    <div class="sg-scopebox"><div class="sg-scope">${scopeSvg()}${blips}</div></div>
    <div class="sg-side">
     <div class="sg-log" aria-label="Story blips">${log}</div>
     <div class="sg-gearcard">${scoutSvg(have)}<div><h4>Storm Scout gear <span>${have.length} of 8</span></h4><p>Each storm you lock on powers up one piece. Just for looks: it shows how far you've come.</p>
      <ul class="sg-gl">${(D.stories||[]).map(st=>{const g=G[st.gear]||{},on=have.includes(st.gear);return`<li class="${on?'on':''}"><i style="--c:${g.col}"></i>${esc(g.name)}${on?' ✓':''}</li>`}).join('')}</ul></div></div>
    </div>
   </div></div>`;
  const first=$('.sg-blip.st-new')||$('.sg-blip:not([disabled])');focusEl(first)}
function scopeSvg(){return`<svg viewBox="0 0 400 400" class="sg-scopesvg" aria-hidden="true" focusable="false">
  <defs><radialGradient id="sgScope" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1b6b3f"/><stop offset=".7" stop-color="#0b3a22"/><stop offset="1" stop-color="#05190f"/></radialGradient>
   <linearGradient id="sgSweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3ddc84" stop-opacity="0"/><stop offset="1" stop-color="#3ddc84" stop-opacity=".55"/></linearGradient></defs>
  <circle cx="200" cy="200" r="196" fill="#0a1510" stroke="#24493a" stroke-width="6"/>
  <circle cx="200" cy="200" r="184" fill="url(#sgScope)" stroke="#3ddc84" stroke-width="3"/>
  ${[46,92,138].map(r=>`<circle cx="200" cy="200" r="${r}" fill="none" stroke="#3ddc84" stroke-opacity=".35" stroke-width="1.5"/>`).join('')}
  <path d="M200 16 V384 M16 200 H384" stroke="#3ddc84" stroke-opacity=".3" stroke-width="1.5"/>
  ${Array.from({length:72},(_,i)=>{const a=i*5*Math.PI/180,r1=i%6?178:170;return`<path d="M${n1(200+Math.sin(a)*r1)} ${n1(200-Math.cos(a)*r1)} L${n1(200+Math.sin(a)*184)} ${n1(200-Math.cos(a)*184)}" stroke="#3ddc84" stroke-opacity=".5" stroke-width="1.5"/>`}).join('')}
  <g class="sg-sweep"><path d="M200 200 L200 16 A184 184 0 0 1 330 70 Z" fill="url(#sgSweep)" transform="rotate(-45 200 200)"/><path d="M200 200 L330 70" stroke="#7dffb2" stroke-width="2.5" transform="rotate(-45 200 200)"/></g>
  <circle cx="200" cy="200" r="5" fill="#7dffb2"/>
  <text x="200" y="36" font-size="16" text-anchor="middle" fill="#7dffb2" opacity=".7" font-weight="700">N</text>
 </svg>`}

function openStory(id){const st=story(id),s=sig();if(!st||status(st,s)==='locked')return false;clearT();hush();
  const rest=st.q.map((_,i)=>i).slice(1),back=rest.filter(i=>s.back.includes(st.id+'.'+i)),sn=seenToday(s);
  S={st,queue:[0].concat(back,rest.filter(i=>!back.includes(i))),solved:new Set(),won:new Set(),cb:new Set(),slip:new Set(),help:{},seen:new Set(st.q.map((_,i)=>i).filter(i=>sn.has(st.id+'.'+i))),shown:1,phase:'read',cur:null,missed:0,first:0,log:[]};
  screen('story');
  const pan=st.panels.map((p,i)=>panelHtml(p,i)).join('');
  O.root.innerHTML=`<div class="sg-story" data-phase="read">
   <div class="sg-bar"><div class="sg-ttl"><span class="sg-tg">Tier ${st.tier} · ${esc(tierOf(st.tier).name)} · ${esc(st.storm)}</span><h2>${esc(st.name)}</h2></div>
    <div class="sg-meter" role="img" aria-label="Signal: 0 of ${st.q.length}"><span>SIGNAL</span><div class="sg-segs">${st.q.map(()=>'<i></i>').join('')}</div></div></div>
   <div class="sg-body"><div class="sg-grid">${pan}</div><aside class="sg-dock" id="sgDock"></aside></div></div>`;
  dockRead();revealed(1,true);return true}
function panelHtml(p,i){const n=i+1,faces=facesOf(p),fb=fxBox(p.fx);
  const ob=faces.map(f=>[n1(f.x-f.r-3),n1(f.y-f.r-3),n1(f.x+f.r+3),n1(f.y+f.r+3),'f',f.who]).concat(fb?[[fb[0],fb[1],fb[2],fb[3],'x','']]:[],(p.keep||[]).map(k=>[k[0],k[1],k[2],k[3],'x','']));
  const two=(p.say||[]).length>1;
  const bub=(p.say||[]).map(b=>`<div class="sg-bub sg-${b.at==='l'?'l':'r'}${two?' sg-two':''}" data-who="${esc(b.w)}"><b>${esc(b.w)}</b>${esc(b.t)}</div>`).join('');
  return`<article class="sg-pan${n>1?' sg-wait':''}" data-p="${n}" aria-label="Panel ${n}">
   <div class="sg-cap"><span class="sg-pn">${n}</span><span>${esc(p.cap)}</span></div>
   <div class="sg-art" data-ob="${esc(JSON.stringify(ob))}">${panelSvg(p,i)}${bub}</div>
   <div class="sg-pf"><button type="button" class="sg-say" data-sg="say" data-p="${n}">🔊 Read aloud</button><button type="button" class="sg-prove" data-sg="proof" data-p="${n}">✋ Panel ${n} proves it</button></div></article>`}
function layoutBubs(scope){(scope||O.root).querySelectorAll('.sg-art').forEach(art=>{const bs=Array.from(art.querySelectorAll('.sg-bub'));if(!bs.length)return;
  const W=art.clientWidth,H=art.clientHeight;if(!W||!H)return;const k=W/400,ky=H/240;let ob=[];try{ob=JSON.parse(art.dataset.ob||'[]')}catch(e){}
  const OB=ob.map(o=>({x0:o[0]*k,y0:o[1]*ky,x1:o[2]*k,y1:o[3]*ky,f:o[4]==='f',who:o[5]}));
  const area=(a,b)=>Math.max(0,Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0))*Math.max(0,Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0));
  const placed=[];
  bs.forEach(b=>{b.classList.remove('sg-tight','sg-up');let best=null;
    for(const tight of[false,true]){b.classList.toggle('sg-tight',tight);b.style.left='0px';b.style.right='auto';b.style.top='0px';const bw=b.offsetWidth,bh=b.offsetHeight,M=6,T=14;
      const side=b.classList.contains('sg-l')?'l':'r',xs=side==='l'?[M,W-bw-M,(W-bw)/2]:[W-bw-M,M,(W-bw)/2];
      const me=OB.find(o=>o.f&&o.who===b.dataset.who);
      for(let xi=0;xi<xs.length;xi++){const x=Math.max(M,Math.min(W-bw-M,xs[xi]));
        for(let y=M;y<=H-bh-M+.1;y+=4){const up=!!me&&(me.y0+me.y1)/2<y;const box={x0:x,y0:up?y-T:y,x1:x+bw,y1:up?y+bh:y+bh+T};
          let s=0;OB.forEach(o=>{const a=area(box,o);if(a)s+=o.f?2e6+a*200:1e6+a*100});placed.forEach(q=>{const a=area(box,q);if(a)s+=2e6+a*200});
          s+=xi*300+y*6+(tight?250:0);if(!best||s<best.s)best={s,x,y,up,tight,bw,bh}}}
      if(best&&best.s<1e6)break}
    b.classList.toggle('sg-tight',best.tight);b.classList.toggle('sg-up',best.up);b.style.left=Math.round(best.x)+'px';b.style.right='auto';b.style.top=Math.round(best.y)+'px';
    const me=OB.find(o=>o.f&&o.who===b.dataset.who),tx=me?Math.max(12,Math.min(best.bw-30,(me.x0+me.x1)/2-best.x-9)):(b.classList.contains('sg-l')?20:best.bw-38);b.style.setProperty('--tx',Math.round(tx)+'px');
    placed.push({x0:best.x,y0:best.up?best.y-14:best.y,x1:best.x+best.bw,y1:best.up?best.y+best.bh:best.y+best.bh+14})})})}
function panelWords(n){const p=S.st.panels[n-1];return`Panel ${n}. ${p.cap} `+(p.say||[]).map(b=>`${b.w} says: ${b.t}`).join(' ')}
function dockRead(){const st=S.st,n=S.shown,N=st.panels.length,last=n>=N;
  $('#sgDock').innerHTML=`<div class="sg-card sg-readcard"><div class="sg-tag">INCOMING STORY · Panel ${n} of ${N}</div>
   <div class="sg-dots">${st.panels.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>
   <p class="sg-hint">${last?'That\'s the whole story. Now find the main idea, and prove every answer with a panel.':'Read each panel, or tap 🔊 to hear it. Then reveal the next one.'}</p>
   <div class="sg-acts">${last?'<button type="button" class="btn pri" data-sg="ask">Answer the questions ▶</button>':'<button type="button" class="btn pri" data-sg="next">Next panel ▶</button>'}<button type="button" class="btn" data-sg="sayall">🔊 Read the story so far</button></div></div>`;
  focusEl($('#sgDock .btn.pri'))}
function revealed(n,firstTime){const el=$(`.sg-pan[data-p="${n}"]`);if(!el)return;el.classList.remove('sg-wait');if(!firstTime||n===1)el.classList.add('sg-in');layoutBubs(el);if(n>1)into(el)}
function nextPanel(){if(!S||S.phase!=='read'||S.shown>=S.st.panels.length)return;hush();S.shown++;revealed(S.shown);dockRead()}
function startQs(){if(!S)return;hush();S.phase='q';S.st.panels.forEach((_,i)=>revealed(i+1,true));$('.sg-story').dataset.phase='q';ask();
  const d=$('#sgDock');if(d&&getComputedStyle(d).position==='sticky')topOf($('.sg-grid'));else dockIn(true)}
function topOf(el){if(!el)return;try{const y=el.getBoundingClientRect().top+window.scrollY-(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hq-top'))||66)-14;window.scrollTo({top:Math.max(0,y),behavior:calm()?'auto':'smooth'})}catch(e){}}
function dockIn(top){const d=$('#sgDock');if(!d||getComputedStyle(d).position==='sticky')return;try{const y=d.getBoundingClientRect().top+window.scrollY-(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hq-top'))||60)-8;if(top||d.getBoundingClientRect().top<0||d.getBoundingClientRect().top>innerHeight*.5)window.scrollTo({top:Math.max(0,y),behavior:calm()?'auto':'smooth'})}catch(e){}}

function ask(){clearT();hush();if(!S.queue.length){lockOn();return}
  const qi=S.queue[0],base=S.st.q[qi],h=S.help[qi]||0,K3=(D.kinds||{})[base.k]||{name:base.k};
  const alt=h===1&&obj(base.alt),q=alt?Object.assign({k:base.k,teks:base.teks},base.alt):base;
  let order=shuffle(q.c.map((_,i)=>i));const wrong=order.filter(i=>i!==q.a);const gone=new Set(shuffle(wrong).slice(0,h>=2?3:h));
  order=order.filter(i=>!gone.has(i));
  S.cur={qi,q,order,pick:null,state:'pick',ptries:0,proved:false,second:false,hint:h>=2,alt:!!alt};
  const done=S.solved.size,N=S.st.q.length;
  $('#sgDock').innerHTML=`<div class="sg-card sg-qcard" data-padgroup>
   <div class="sg-tag sg-qtag"><span>${esc(K3.name).toUpperCase()}${h?' · BACK AGAIN':''}</span><span class="sg-mm" aria-hidden="true">${S.st.q.map(()=>'<i></i>').join('')}</span><button type="button" class="sg-sayq" data-sg="sayq" aria-label="Read the question aloud">🔊</button></div>
   <div class="sg-left">${N-done===1?'Last one to lock on the storm!':`Signal ${done} of ${N}: ${N-done} more to lock on`}</div>
   <div class="sg-q" id="sgQ">${esc(q.q)}</div>
   <div class="sg-chs" data-padbody>${order.map((ci,k)=>`<button type="button" class="sg-ch" data-sg="pick" data-c="${ci}"><span class="sg-k">${'ABCD'[k]}</span><span>${esc(q.c[ci])}</span></button>`).join('')}</div>
   <div class="sg-chips"><span>Which panel proves it?</span>${S.st.panels.map((_,i)=>`<button type="button" class="sg-chip" data-sg="proof" data-p="${i+1}" aria-label="Panel ${i+1} proves it">${i+1}</button>`).join('')}</div>
   <div class="sg-fb" id="sgFb" role="status">${h>=2?'Here is the answer. Read the glowing panel, then tap the answer and the panel that proves it.':h?'This one is back, asked a new way, and a wrong choice is gone. Pick your answer, then find the panel that proves it.':'Pick your answer. Then tap the panel that proves it.'}</div>
   <div class="sg-acts"><button type="button" class="btn pri hidden" data-sg="go" data-padnext>Next ▶</button></div></div>`;
  $$('.sg-pan').forEach(p=>p.classList.remove('sg-yes','sg-no','sg-hint','sg-picking'));
  if(h>=2)q.proof.forEach(p=>{const el=$(`.sg-pan[data-p="${p}"]`);if(el)el.classList.add('sg-hint')});
  meter();focusEl($('.sg-ch'));if(S.solved.size||S.missed)dockIn()}
function pick(ci){const C=S&&S.cur;if(!C||C.state==='done')return;const q=C.q;
  C.pick=ci;$$('.sg-ch').forEach(b=>{const on=+b.dataset.c===ci;b.classList.toggle('picked',on);b.setAttribute('aria-pressed',String(on))});
  if(C.proved){grade();return}
  C.state='proof';O.root.querySelector('.sg-story').classList.add('sg-proving');
  const fb=$('#sgFb'),pt=((D.kinds||{})[q.k]||{}).proof;fb.className='sg-fb note';fb.innerHTML=`You picked "<b>${esc(q.c[ci])}</b>". Now tap the panel that proves it.${pt?' '+esc(pt):' You can still change your pick.'}`;
  $$('.sg-pan').forEach(p=>p.classList.add('sg-picking'))}
function proof(n){const C=S&&S.cur;if(C&&C.state==='pick'&&!C.proved){const f=$('#sgFb');f.className='sg-fb note';f.innerHTML='<b>Pick an answer first.</b> Then tap the panel that proves it.';return}if(!C||C.state!=='proof')return;const q=C.q,el=$(`.sg-pan[data-p="${n}"]`),fb=$('#sgFb');
  if(q.proof.includes(n)){C.proved=true;if(el)el.classList.add('sg-yes');
    if(C.pick===q.a){grade();return}
    C.second=true;C.state='pick';fb.className='sg-fb note';
    {const s=sig();addSeen(s,S.st.id+'.'+C.qi);putSig(s)}
    fb.innerHTML=`<b>Panel ${n} is the proof!</b> Read it again. Does it match your answer? Pick the answer that panel ${n} proves.`;focusEl($('.sg-ch'));dockIn();return}
  C.ptries++;if(el){el.classList.add('sg-no');later(()=>el.classList.remove('sg-no'),700)}
  fb.className='sg-fb';
  if(C.ptries>=2&&!C.hint){C.hint=true;{const s=sig();addSeen(s,S.st.id+'.'+C.qi);putSig(s)}q.proof.forEach(p=>{const e=$(`.sg-pan[data-p="${p}"]`);if(e)e.classList.add('sg-hint')});fb.innerHTML='Not that one. The glowing panel has the proof. Read it and tap it.'}
  else fb.innerHTML='Not that panel. Look for the panel that shows your answer is true.';if(!O.root.querySelector('.sg-chips')||getComputedStyle(O.root.querySelector('.sg-chips')).display==='none')return;if(el&&!el.contains(document.activeElement))dockIn()}
function grade(){const C=S.cur,q=C.q,ok=C.pick===q.a,fb=$('#sgFb'),s=sig(),qid=S.st.id+'.'+C.qi;C.state='done';
  $('.sg-story').classList.remove('sg-proving');$$('.sg-pan').forEach(p=>p.classList.remove('sg-picking','sg-hint'));
  $$('.sg-ch').forEach(b=>{b.disabled=true;const c=+b.dataset.c;if(c===q.a)b.classList.add('right');else if(c===C.pick)b.classList.add('wrong')});
  const card=$('.sg-qcard');if(card)card.classList.add('sg-graded');
  q.proof.forEach(p=>{const e=$(`.sg-pan[data-p="${p}"]`);if(e)e.classList.add('sg-yes')});
  s.n++;if(ok)s.ok++;
  S.log.push({qi:C.qi,teks:q.teks,ok,first:ok&&C.ptries===0&&!C.hint&&!C.second});try{O.tally(q.teks,1,ok?1:0)}catch(e){}
  if(ok){S.queue.shift();S.solved.add(C.qi);if(!S.help[C.qi]&&!C.second&&!C.hint&&!S.seen.has(C.qi))S.won.add(C.qi);else S.cb.add(C.qi);if(C.second){S.missed++;S.slip.add(C.qi)}else if(C.hint&&!S.slip.has(C.qi)){S.missed++;S.slip.add(C.qi)}
    if(C.ptries===0&&!C.hint&&!C.second)S.first++;s.back=s.back.filter(x=>x!==qid);
    fb.className='sg-fb good';fb.innerHTML=`<b>Signal up! ⚡</b> ${C.ptries===0&&!C.hint&&!C.second?'Right answer, right proof, first try. ':'Right answer, and you proved it. '}${esc(q.why)}`;meter(true)}
  else{S.queue.push(S.queue.shift());S.help[C.qi]=(S.help[C.qi]||0)+1;S.missed++;S.slip.add(C.qi);s.miss[qid]=(s.miss[qid]||0)+1;if(!s.back.includes(qid))s.back.push(qid);s.back=s.back.slice(-40);addSeen(s,qid);
    const tip=((D.kinds||{})[q.k]||{}).tip||'';
    fb.className='sg-fb miss';fb.innerHTML=`<b>Not this time, and that's okay.</b> The right answer is in green. ${esc(q.why)} <span class="sg-tip">${esc(tip)}</span> <span class="sg-back">↻ This one will come back, asked a new way.</span>`;
    const d=$('#sgDock'),pe=$(`.sg-pan[data-p="${q.proof[0]}"]`);if(d&&pe&&getComputedStyle(d).position==='sticky'){const r=pe.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight)into(pe)}}
  putSig(s);
  const go=$('[data-sg="go"]');go.classList.remove('hidden');go.textContent=S.queue.length?'Next question ▶':'Lock on the storm ▶';focusEl(go);cardInView(go)}
function cardInView(go){const d=$('#sgDock');if(!d||getComputedStyle(d).position==='sticky')return;try{const top=(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hq-top'))||60)+6,r=d.getBoundingClientRect(),g=go.getBoundingClientRect();
  let dy=0;if(g.bottom>innerHeight-8)dy=Math.min(g.bottom-innerHeight+12,r.top-top);if(r.top<top)dy=r.top-top;if(Math.abs(dy)>2)window.scrollTo({top:Math.max(0,window.scrollY+dy),behavior:'auto'})}catch(e){}}
function meter(pulse){if(!S)return;const n=S.solved.size,N=S.st.q.length,m=$('.sg-meter');if(!m)return;
  m.setAttribute('aria-label',`Signal: ${n} of ${N}`);$$('.sg-segs i,.sg-mm i').forEach(i=>{const k=Array.from(i.parentNode.children).indexOf(i);i.classList.toggle('on',k<n);i.classList.toggle('pop',!!pulse&&k===n-1)});m.classList.toggle('full',n>=N)}

function lockOn(){if(!S)return;const st=S.st,s=sig(),d=today(),r=s.st[st.id]||{c:0,best:0,fp:0,pd:'',first:''};
  const firstEver=!(r.c>0),pays=r.pd!==d;let got=0,base=0,back=0;
  const payBy=(set,rate,note)=>{const per={};let t=0;st.q.forEach((q,i)=>{if(set.has(i))per[q.teks]=(per[q.teks]||0)+rate});
    for(const k in per)t+=+O.earn(per[k],k,O.mission||'rSignal',note)||0;return t};
  if(pays){base=payBy(S.won,PAY[st.tier],'right answers');back=payBy(S.cb,CB[st.tier]||5,'comebacks');got=base+back}
  if(firstEver){const g3=+O.earn(FIRST,st.q[0].teks,O.mission||'rSignal','first lock-on')||0;got+=g3}
  const N0=st.q.length,sl=S.slip.size,stars=sl===0?3:sl===1?2:1;
  const s2=sig();const r2=s2.st[st.id]||{c:0,best:0,fp:0,pd:'',first:''};
  r2.c=(r2.c||0)+1;r2.best=Math.max(r2.best||0,stars);r2.fp=Math.max(r2.fp||0,S.first);if(pays)r2.pd=d;if(!r2.first)r2.first=d;s2.st[st.id]=r2;putSig(s2);
  const res={id:st.id,right:S.won.size,wrong:N0-S.won.size,stars,first:S.first,coins:got,paid:pays,firstEver};
  let extra='';try{extra=O.onClear?O.onClear(res)||'':''}catch(e){}
  const g=(D.gear||{})[st.gear]||{},have=gearHave(s2),N=st.q.length,won=S.won.size,cb=N-won;
  screen('lock');hush();clearT();O.root.dataset.last=st.id;
  const how=cb?`${cb===1?'One question':cb+' questions'} came back, and you got ${cb===1?'it':'them'} back.`:'Every answer right the first time!';
  const coinWhy=pays?`${won} right the first time${base?` · +${base}`:''}${cb?` · ${cb} comeback${cb===1?'':'s'}${back?` · +${back}`:''}`:''}${firstEver?` · first lock-on bonus`:''}`:'';
  O.root.innerHTML=`<div class="sg-lock">
   <div class="sg-lockart">${lockSvg(st)}</div>
   <div class="sg-lockcard">
    <h2 class="sg-lockh">LOCKED ON!</h2>
    <p class="sg-locksub">${esc(st.storm)} tracked: <b>${esc(st.name)}</b></p>
    <div class="sg-meter full" role="img" aria-label="Signal: ${N} of ${N}"><span>SIGNAL</span><div class="sg-segs">${st.q.map(()=>'<i class="on"></i>').join('')}</div></div>
    <div class="sg-power">${scoutSvg(have,st.gear)}<div>${firstEver?'<span class="sg-newtag">NEW!</span>':''}<b>${esc(g.name||'Gear')} ${firstEver?'powered up!':'fully charged!'}</b><span>${have.length} of 8 gear pieces powered</span></div></div>
    <div class="sg-got"><svg class="coin" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="#ffc83d" stroke="#b38600" stroke-width="2"/><path d="M15.5 6 9 15h5l-1.5 7L19 12.5h-5z" fill="#7a5200"/></svg>${got?`+<span class="sg-count" data-to="${got}">${got}</span> Storm Coins`:pays?'No coins this time':'Practice run'}</div>
    ${coinWhy?`<p class="sg-coinwhy">${esc(coinWhy)}</p>`:''}
    <p class="sg-stat"><span class="sg-best">Best so far: ${'★'.repeat(r2.best)}<i>${'★'.repeat(3-r2.best)}</i></span> ${esc(how)}</p>
    ${got||!pays?'':'<p class="sg-note">No coins this time. Coins come from answers you get right, and every comeback makes you stronger.</p>'}
    ${pays?'':'<p class="sg-note">Coins for this story come once a day, and you already got them today. A reread still makes you a sharper reader.</p>'}
    <div class="sg-smarts"><b>Storm smarts:</b> ${esc(st.smarts)}</div>
    ${extra}
    <div class="sg-acts"><button type="button" class="btn pri" data-sg="room">Back to the radar ▶</button><button type="button" class="btn" data-sg="again">Read it again</button></div>
   </div></div>`;
  countUp($('.sg-count'),got);
  S=null;focusEl($('[data-sg="room"]'))}
function countUp(el,got){const hc=v=>{try{if(O.showCoins)O.showCoins(v)}catch(e){}};let end=null;try{end=O.coins?+O.coins():null}catch(e){}
  if(!el)return;const to=+el.dataset.to||0;if(calm()||to<2){el.textContent=to;return}el.textContent='0';const steps=18,from=end==null?null:end-(got||0);
  if(from!=null){hc(from);counting=true}
  for(let i=1;i<=steps;i++)later(()=>{el.textContent=Math.round(to*i/steps);if(from!=null)hc(from+Math.round((got||0)*i/steps));if(i===steps)counting=false},520+i*45)}
const DISC={hail:'#5aaef0',bolt:'#3b4a8c',flood:'#2f8f6a',heat:'#ff8a3d',twister:'#6b7a8f',dust:'#c88a4a',hurricane:'#1d6fa3',ice:'#9fd3f0'};
function stormIcon(id){const at=(s)=>`<g transform="translate(200 150)">${s}</g>`;
  const cl=cloudShape(0,-12,.6,true);
  const I={hail:cl+[[-18,12],[-2,20],[14,10],[24,24],[-12,30]].map(([x,y])=>`<path d="M${x+5} ${y-11} L${x+1} ${y-3}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M${x} ${y-5} L${x+5} ${y} L${x} ${y+5} L${x-5} ${y}Z" fill="#f4fbff" ${ink(2)}/>`).join(''),
    bolt:cl+`<path d="M4 2 L-8 24 H0 L-6 44 L12 16 H4 L10 2Z" fill="#ffe14d" ${ink(2.5)}/>`,
    flood:`<path d="M-36 0 q9 -8 18 0 t18 0 t18 0 t18 0 V24 H-36Z" fill="#8b6a43" ${ink(3)}/><path d="M-36 -18 q9 -8 18 0 t18 0 t18 0 t18 0" fill="none" stroke="#7ad7ff" stroke-width="5"/>`,
    heat:`<g transform="scale(.7)">${P.sun({x:0,y:0})}</g>`,
    twister:`<path d="M-30 -30 H30 Q14 -10 10 6 Q6 24 2 36 H-2 Q-4 22 -8 6 Q-14 -12 -30 -30Z" fill="#c9d1db" ${ink(3)}/>`,
    dust:`<path d="M-34 30 Q-40 -10 -14 -30 Q20 -40 34 -20 Q22 0 34 30Z" fill="#8a5a2c" ${ink(3)}/><path d="M-20 0 q10 -8 20 0 q10 8 20 0" fill="none" stroke="#e3c08f" stroke-width="4"/>`,
    hurricane:`<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M0 0 m-26 0 a26 26 0 0 1 26 -26"/><path d="M0 0 m26 0 a26 26 0 0 1 -26 26"/></g><circle r="8" fill="#fff" ${ink(2)}/>`,
    ice:`<g stroke="#fff" stroke-width="6" stroke-linecap="round">${[0,60,120].map(a=>`<path d="M0 -30 V30" transform="rotate(${a})"/>`).join('')}</g><g stroke="${K}" stroke-width="2" fill="none">${[0,60,120].map(a=>`<path d="M0 -30 V30" transform="rotate(${a})" stroke-opacity=".5"/>`).join('')}</g>`};
  return at(`<circle r="40" fill="${DISC[id]||'#ffd23f'}" ${ink(4)}/>`+(I[id]||''))}
const LOCKW={hail:'CLANK!',bolt:'ZZZAP!',flood:'SPLASH!',heat:'SIZZLE!',twister:'ROOOAR!',dust:'WHOOSH!',hurricane:'SPLOOSH!',ice:'CRACK!'};
function lockSvg(st){const w=LOCKW[st.id]||'ZZZAP!',bw=Math.max(200,w.length*31*.62+46);return`<svg viewBox="0 0 400 324" aria-hidden="true" focusable="false">
  <rect width="400" height="324" fill="#04140c"/><rect width="400" height="324" fill="url(#sgHt)" opacity=".12"/>
  <circle cx="200" cy="140" r="122" fill="#0b3a22" stroke="#3ddc84" stroke-width="3"/>
  ${[42,84].map(r=>`<circle cx="200" cy="140" r="${r}" fill="none" stroke="#3ddc84" stroke-opacity=".35" stroke-width="1.5"/>`).join('')}
  <g class="sg-sweep2"><path d="M200 140 L200 18 A122 122 0 0 1 286 54 Z" fill="#3ddc84" opacity=".25"/></g>
  <circle cx="200" cy="140" r="44" fill="none" stroke="#fff" stroke-width="6" class="sg-pulse"/>
  <g class="sg-storm" transform="translate(0 -10)"><circle cx="200" cy="150" r="34" fill="none" stroke="#ffd23f" stroke-width="3" class="sg-ring"/>${stormIcon(st.id)}</g>
  <g class="sg-reticle" fill="none" stroke="#ff5a3d" stroke-width="6" stroke-linecap="round">
   <path d="M150 102 V90 H162 M238 90 H250 V102 M250 178 V190 H238 M162 190 H150 V178"/></g>
  <rect width="400" height="324" fill="#fff" class="sg-flashw" opacity="0"/>
  <g transform="translate(200 288)"><g class="sg-zap" data-w="${esc(w)}">${burst(0,0,bw,40,'#ffd23f')}<text y="11" font-size="31" text-anchor="middle" font-family="'Lilita One',system-ui,sans-serif" fill="#e63946" stroke="${K}" stroke-width="5" paint-order="stroke">${esc(w)}</text></g></g>
 </svg>`}

function onClick(e){const b=e.target.closest('[data-sg]');
  if(!b){/* a tap anywhere on a panel proves with that panel */const pan=e.target.closest('.sg-pan');if(pan&&S&&S.cur&&(S.cur.state==='proof'||S.cur.state==='pick'))proof(+pan.dataset.p);return}
  const a=b.dataset.sg;
  if(a==='open')openStory(b.dataset.id);
  else if(a==='say')say(panelWords(+b.dataset.p));
  else if(a==='sayall')say(S.st.panels.slice(0,S.shown).map((_,i)=>panelWords(i+1)).join(' '));
  else if(a==='next')nextPanel();
  else if(a==='ask')startQs();
  else if(a==='pick')pick(+b.dataset.c);
  else if(a==='proof')proof(+b.dataset.p);
  else if(a==='sayq'){const q=S.cur.q;say(q.q+' '+S.cur.order.map((c,k)=>'ABCD'[k]+'. '+q.c[c]).join('. '))}
  else if(a==='go')ask();
  else if(a==='room')room();
  else if(a==='again')openStory(O.root.dataset.last);}
function onKey(e){if(!O||!O.root.isConnected||O.root.closest('.hidden'))return;if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return; /* round 1 (m1): shortcuts like Ctrl+C stay the browser's */if(e.target&&e.target.closest&&e.target.closest('input,textarea,select'))return;
  if(V==='story'&&S&&S.phase==='q'&&S.cur&&/^[1-4a-dA-D]$/.test(e.key)){const k=/[1-4]/.test(e.key)?+e.key-1:'abcd'.indexOf(e.key.toLowerCase());const b=$$('.sg-ch')[k];if(b&&!b.disabled){e.preventDefault();b.click()}}}

let rz=0;function init(o){O=o;O.root.addEventListener('click',onClick);document.addEventListener('keydown',onKey);
  window.addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(O&&V==='story')layoutBubs()},120)});
  if(!document.getElementById('sgDefs')){const d=document.createElement('div');d.id='sgDefs';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML='<svg width="0" height="0"><defs><pattern id="sgHt" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#000"/><circle cx="6" cy="6" r="1.4" fill="#000"/></pattern><clipPath id="sgWin"><rect x="-80" y="-90" width="160" height="130"/></clipPath></defs></svg>';document.body.appendChild(d)}}
window.HQ_SIGNAL_RUN={init,
  open(){room()},
  openStory(id){return openStory(id)},
  back(){if(V==='story'||V==='lock'){room();return true}return false},
  where(){return V},
  stop(){clearT();hush();S=null},
  get state(){return S?{id:S.st.id,phase:S.phase,queue:S.queue.slice(),solved:S.solved.size,won:S.won.size,shown:S.shown,missed:S.missed,first:S.first,cur:S.cur?{qi:S.cur.qi,state:S.cur.state,pick:S.cur.pick,order:S.cur.order.slice(),a:S.cur.q.a,proof:S.cur.q.proof.slice(),q:S.cur.q.q,alt:S.cur.alt}:null}:null},
  status:id=>{const st=story(id);return st?status(st,sig()):''},
  layout:()=>layoutBubs(),
  pure:{validate,norm,shuffle,art,facesOf,fxBox,PAY,CB,FIRST,LOCKW}};
})();
