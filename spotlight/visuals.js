(function(){
'use strict';
const C={ink:'#eef4fb',dim:'#b6c6d6',line:'#5a7792',yel:'#ffc83d',grn:'#5fd17a',red:'#ff6b6f',blu:'#6fa8ff',org:'#ff9a4a',pur:'#c58cff',teal:'#35c2b4',pink:'#ff8fc1',brn:'#c08a52',dark:'#0b141c',sky:'#9fd3ff'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const col=c=>C[c]||c||C.yel;
const CSS=`
.vz{margin:12px 0 4px;padding:0}
.vz-art{display:flex;justify-content:center;overflow-x:auto;padding:4px 0}.vz-art svg{max-width:100%;height:auto;display:block}
.vz figcaption{margin-top:8px;font-size:16px;line-height:1.45;color:var(--ink,#eef4fb);background:#0b141c;border-radius:12px;padding:8px 12px;border-left:4px solid var(--teal,#35c2b4)}
.vz figcaption b{color:var(--teal,#35c2b4)}
.vz-flow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center}
.vz-flow .bx{background:#0b141c;border:2px solid #3b5671;border-radius:12px;padding:6px 10px;text-align:center;font-size:16px;line-height:1.25;max-width:12em}
.vz-flow .bx i{display:block;font-style:normal;font-size:28px;line-height:1.1}
.vz-flow .ar{color:#ffc83d;font-weight:900;font-size:22px}
.vz-flow .lp{flex-basis:100%;text-align:center;color:#b6c6d6;font-size:14px}
.vz-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;width:100%}
.vz-cols>div{background:#0b141c;border-radius:12px;padding:8px 12px;border-top:5px solid #ffc83d;font-size:16px;line-height:1.35}
.vz-cols h4{margin:0 0 4px;font-size:18px}.vz-cols h4 i{font-style:normal;font-size:26px;margin-right:6px;vertical-align:-3px}
.vz-cols ul{margin:0;padding-left:18px}.vz-cols li{margin:2px 0}
.vz-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px;width:100%}
.vz-tiles>div{background:#0b141c;border-radius:12px;padding:8px;text-align:center;border-bottom:4px solid #3b5671;font-size:15px;line-height:1.25}
.vz-chain .bx.now{border-color:#ffc83d;box-shadow:0 0 0 3px rgba(255,200,61,.25)}.vz-chain .bx.wait{border-style:dashed;opacity:.5}.vz-chain .bx.end{border-color:#5fd17a;background:#0f2a18}
.vz-pass{background:#f3ecd2;color:#1b2430;border-radius:12px;padding:10px 14px;font-size:17px;line-height:1.6;max-width:560px;font-family:Georgia,serif}
.vz-hl{background:var(--hc);color:#111;border-radius:4px;padding:1px 3px;font-weight:700}.vz-hl.old{background:transparent;box-shadow:inset 0 -4px 0 var(--hc);font-weight:600}.vz-hl sup{font:700 11px system-ui,sans-serif;margin-left:3px;color:#111;background:#fff8;border-radius:4px;padding:0 3px}
.vz-tiles i{display:block;font-style:normal;font-size:34px;line-height:1.15}.vz-tiles b{display:block;font-size:16px}.vz-tiles span{color:#b6c6d6;font-size:14px}
`;
function css(){if(typeof document==='undefined'||document.getElementById('vzCss'))return;const s=document.createElement('style');s.id='vzCss';s.textContent=CSS;document.head.appendChild(s)}
if(typeof document!=='undefined'){if(document.head)css();else document.addEventListener('DOMContentLoaded',css)}

const svg=(w,h,body,label)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"${label?` aria-label="${esc(label)}"`:''} font-family="system-ui,sans-serif">${body}</svg>`;
const tx=(x,y,t,o)=>{o=o||{};return`<text x="${x}" y="${y}" fill="${col(o.c||C.ink)}" font-size="${o.s||14}" text-anchor="${o.a||'middle'}"${o.b?' font-weight="700"':''}>${t}</text>`};
const ln=(x1,y1,x2,y2,c,w,extra)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col(c||C.dim)}" stroke-width="${w||2}"${extra||''}/>`;
const arrowHead=(id,c)=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col(c)}"/></marker></defs>`;
let uid=0;const nid=()=>'vz'+(++uid);

function fig(art,cap){return`<figure class="vz"><div class="vz-art">${art}</div>${cap?`<figcaption><b>👀 What you're seeing:</b> ${cap}</figcaption>`:''}</figure>`}
function item(x){if(Array.isArray(x))return`<div class="bx"><i>${x[0]}</i>${x[1]}</div>`;return`<div class="bx">${x}</div>`}
function flow(items,o){o=o||{};return`<div class="vz-flow">${items.map((x,i)=>(i?`<span class="ar">${o.syms&&o.syms[i-1]||o.sym||'→'}</span>`:'')+item(x)).join('')}${o.loop?`<div class="lp">↺ ${o.loop===true?'and back to the start':o.loop}</div>`:''}</div>`}
function cols(cards){return`<div class="vz-cols">${cards.map(c=>`<div style="border-top-color:${col(c.col)}"><h4>${c.icon?`<i>${c.icon}</i>`:''}${c.h}</h4>${c.lines&&c.lines.length?`<ul>${c.lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}</div>`).join('')}</div>`}
function tiles(list){return`<div class="vz-tiles">${list.map(t=>`<div style="border-bottom-color:${col(t[3]||'#3b5671')}"><i>${t[0]}</i><b>${t[1]}</b>${t[2]?`<span>${t[2]}</span>`:''}</div>`).join('')}</div>`}

function numline(o){
  const min=o.min,max=o.max,step=o.step||1,every=o.every||step,W=o.w||360,pad=24,H=o.h||(o.jumps&&o.jumps.length?96:74),y=H-34;
  const X=v=>pad+(v-min)/(max-min)*(W-2*pad);let b=arrowHead('nl'+(++uid),C.dim);const id='nl'+uid;
  b+=ln(pad-14,y,W-pad+14,y,C.dim,3,` marker-start="url(#${id})" marker-end="url(#${id})"`);
  for(let v=min;v<=max+1e-9;v+=step){const big=Math.abs((v-min)/every-Math.round((v-min)/every))<1e-6;b+=ln(X(v),y-(big?9:5),X(v),y+(big?9:5),C.ink,2);
    if(big)b+=tx(X(v),y+26,o.label?o.label(v):String(Math.round(v*1000)/1000).replace('-','−'),{s:13})}
  if(o.ray){const r=o.ray,x=X(r.v),end=r.dir>0?W-pad+10:pad-10,rid=nid();b+=arrowHead(rid,C.teal)+`<line x1="${x}" y1="${y}" x2="${end}" y2="${y}" stroke="${C.teal}" stroke-width="6" marker-end="url(#${rid})"/>`+`<circle cx="${x}" cy="${y}" r="7" fill="${r.open?C.dark:C.teal}" stroke="${C.teal}" stroke-width="3"/>`}
  (o.jumps||[]).forEach((j,i)=>{const x1=X(j.a),x2=X(j.b),mx=(x1+x2)/2,top=y-30-(i%2)*0,jid=nid();b+=arrowHead(jid,j.col||C.yel)+`<path d="M${x1} ${y-6} Q${mx} ${top-14} ${x2} ${y-6}" fill="none" stroke="${col(j.col||C.yel)}" stroke-width="2.5" marker-end="url(#${jid})"/>`;if(j.t)b+=tx(mx,top-12,j.t,{s:13,c:j.col||C.yel,b:1})});
  (o.marks||[]).forEach(m=>{b+=`<circle cx="${X(m.v)}" cy="${y}" r="7" fill="${col(m.col||C.yel)}"/>`;if(m.t)b+=tx(X(m.v),y-14,m.t,{s:13,c:m.col||C.yel,b:1})});
  return svg(W,H,b,o.aria||'number line')}

function bars(rows,o){o=o||{};const W=o.w||380,lw=o.lw||110,bh=26,gap=10,H=rows.length*(bh+gap)+8,max=o.max||Math.max(...rows.map(r=>r[1]));let b='';
  const room=Math.max(50,...rows.map(r=>String(r[3]!=null?r[3]:r[1]+(o.unit||'')).length*8+12));
  rows.forEach((r,i)=>{const y=4+i*(bh+gap),w=Math.max(2,(W-lw-room)*r[1]/max);b+=tx(lw-8,y+bh/2+5,r[0],{a:'end',s:14})+`<rect x="${lw}" y="${y}" width="${w}" height="${bh}" rx="6" fill="${col(r[2]||C.blu)}"/>`+tx(lw+w+6,y+bh/2+5,(r[3]!=null?r[3]:r[1])+(o.unit||''),{a:'start',s:14,b:1})});
  return svg(W,H,b,o.aria||'bar graph')}

function groups(n,size,o){o=o||{};const per=Math.min(n,o.perRow||5),rows=Math.ceil(n/per),R=34,W=per*(R*2+12)+8,H=rows*(R*2+12)+(o.label?26:6);let b='';
  for(let g=0;g<n;g++){const cx=4+R+6+(g%per)*(R*2+12),cy=4+R+Math.floor(g/per)*(R*2+12);b+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#0b141c" stroke="${col(o.col||C.yel)}" stroke-width="2.5"/>`;
    const k=Math.ceil(Math.sqrt(size)),sp=Math.min(14,(R*1.3)/k);for(let d=0;d<size;d++){const dx=(d%k-(k-1)/2)*sp,dy=(Math.floor(d/k)-(Math.ceil(size/k)-1)/2)*sp;b+=o.icon?`<text x="${cx+dx}" y="${cy+dy+5}" font-size="12" text-anchor="middle">${o.icon}</text>`:`<circle cx="${cx+dx}" cy="${cy+dy}" r="4.5" fill="${col(o.dot||C.ink)}"/>`}}
  if(o.label)b+=tx(W/2,H-6,o.label,{s:15,b:1,c:C.yel});return svg(W,H,b,o.aria||`${n} groups of ${size}`)}

function grid(r,c,o){o=o||{};const s=o.s||Math.min(30,Math.floor(300/c)),W=c*s+70+(o.wide||0),H=r*s+50,x0=50,y0=26;let b='';
  for(let i=0;i<r;i++)for(let j=0;j<c;j++){const part=o.split?o.split.findIndex(k=>j<k):0;let fill=o.split?[C.blu,C.org,C.grn,C.pur][part<0?o.split.length:part]:col(o.col||C.blu);if(o.fillN!=null&&i*c+j>=o.fillN)fill=C.dark;b+=`<rect x="${x0+j*s}" y="${y0+i*s}" width="${s}" height="${s}" fill="${fill}" fill-opacity="${o.fillN!=null&&i*c+j<o.fillN?.9:.55}" stroke="${C.ink}" stroke-width="1.5"/>`}
  b+=`<rect x="${x0}" y="${y0}" width="${c*s}" height="${r*s}" fill="none" stroke="${C.yel}" stroke-width="3"/>`;
  b+=tx(x0+c*s/2,y0-8,o.top||c,{s:15,b:1,c:C.yel})+tx(x0-10,y0+r*s/2+5,o.side||r,{s:15,b:1,c:C.yel,a:'end'});
  if(o.under)b+=tx(x0+c*s/2,y0+r*s+20,o.under,{s:14});return svg(W,H,b,o.aria||`${r} by ${c} grid`)}

function frac(n,d,o){o=o||{};const w=o.w||280,cw=w/d,lw=o.label?60:0;let b='';for(let i=0;i<d;i++)b+=`<rect x="${lw+2+i*cw}" y="2" width="${cw}" height="34" fill="${i<n?col(o.col||C.org):C.dark}" stroke="${C.dim}" stroke-width="2"/>`;
  if(o.label)b+=tx(lw-8,25,o.label,{a:'end',s:16,b:1});return svg(w+lw+4,38,b,o.aria||`${n} of ${d} parts`)}

function stack(rows,o){o=o||{};const W=o.w||340,bh=o.bh||36,H=rows.length*bh+4;let b='';
  rows.forEach((r,i)=>{const y=2+i*bh;b+=`<rect x="2" y="${y}" width="${W-4}" height="${bh-3}" rx="8" fill="${col(r[1])}" fill-opacity=".85"/>`+tx(14,y+bh/2+4,r[0],{a:'start',s:15,b:1,c:C.dark})+(r[2]?tx(W-12,y+bh/2+4,r[2],{a:'end',s:13,c:C.dark}):'')});
  return svg(W,H,b,o.aria||'layers')}

function rings(rows,o){o=o||{};const W=o.w||340,R=o.r||110,cx=R+6,cy=R+6,H=2*R+12;let b='';const n=rows.length;
  rows.forEach((r,i)=>{const rr=R*(1-i/(n+0.3));b+=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${col(r[1])}" stroke="${C.dark}" stroke-width="2"/>`});
  rows.forEach((r,i)=>{const rr=R*(1-i/(n+0.3)),rn=R*(1-(i+1)/(n+0.3)),ly=cy-(i<n-1?(rr+rn)/2:0),lx=2*R+30;b+=ln(cx,ly,lx-4,ly,C.ink,1.5)+`<circle cx="${cx}" cy="${ly}" r="3" fill="${C.ink}"/>`+tx(lx,ly+5,r[0],{a:'start',s:15,b:1})});
  return svg(Math.max(W,2*R+150),H,b,o.aria||'layers')}

function cycle(items,o){o=o||{};const n=items.length,R=o.r||(n>4?104:92),W=2*R+300,H=2*R+120,cx=W/2,cy=H/2;let b=arrowHead('cy'+(++uid),C.yel);const id='cy'+uid;
  for(let i=0;i<n;i++){const a1=-Math.PI/2+(i+.28)*2*Math.PI/n,a2=-Math.PI/2+(i+1-.28)*2*Math.PI/n;b+=`<path d="M${cx+R*Math.cos(a1)} ${cy+R*Math.sin(a1)} A${R} ${R} 0 0 1 ${cx+R*Math.cos(a2)} ${cy+R*Math.sin(a2)}" fill="none" stroke="${C.yel}" stroke-width="3" marker-end="url(#${id})"/>`}
  items.forEach((it,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);b+=`<circle cx="${x}" cy="${y}" r="26" fill="${C.dark}" stroke="${col(it[2]||C.teal)}" stroke-width="3"/><text x="${x}" y="${y+9}" font-size="24" text-anchor="middle">${it[0]}</text>`;
    const side=Math.cos(a),vert=Math.abs(side)<0.5,below=vert&&Math.sin(a)>0,above=vert&&Math.sin(a)<0;b+=tx(x+(above||below?0:side*34),y+(below?44:above?-34:5),it[1],{s:14,b:1,a:above||below?'middle':side>0?'start':'end'})});
  if(o.center)b+=tx(cx,cy+5,o.center,{s:15,b:1,c:C.dim});return svg(W,H,b,o.aria||'cycle')}

function hub(center,spokes,o){o=o||{};const n=spokes.length,W=o.w||380,H=o.h||250,cx=W/2,cy=H/2,rx=W/2-62,ry=H/2-34;let b='';
  spokes.forEach((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);b+=ln(cx,cy,x,y,C.line,2.5)});
  b+=`<ellipse cx="${cx}" cy="${cy}" rx="78" ry="34" fill="${col(o.col||C.yel)}"/><text x="${cx}" y="${cy-4}" font-size="20" text-anchor="middle">${center[0]}</text>`+tx(cx,cy+18,center[1],{s:14,b:1,c:C.dark});
  spokes.forEach((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);b+=`<rect x="${x-58}" y="${y-22}" width="116" height="44" rx="10" fill="${C.dark}" stroke="${col(s[2]||C.teal)}" stroke-width="2"/><text x="${x}" y="${y-3}" font-size="16" text-anchor="middle">${s[0]}</text>`+tx(x,y+15,s[1],{s:12})});
  return svg(W,H,b,o.aria||'idea map')}

function scale(L,R,o){o=o||{};const tip=o.tip||0,W=360,H=190,cx=180,py=50,arm=130,dy=tip*16;let b='';
  b+=`<path d="M${cx-40} ${H-8}L${cx+40} ${H-8}L${cx} ${py}z" fill="#3b5671"/>`;
  b+=ln(cx-arm,py-dy,cx+arm,py+dy,C.ink,5);b+=`<circle cx="${cx}" cy="${py}" r="7" fill="${C.yel}"/>`;
  [[-1,L],[1,R]].forEach(([s,t])=>{const x=cx+s*arm,y=py+s*dy;b+=ln(x,y,x-38,y+50,C.dim,1.5)+ln(x,y,x+38,y+50,C.dim,1.5)+`<path d="M${x-50} ${y+50}h100l-12 18h-76z" fill="${C.dark}" stroke="${C.yel}" stroke-width="2"/>`+tx(x,y+44,t,{s:17,b:1})});
  if(o.note)b+=tx(cx,16,o.note,{s:14,c:C.yel,b:1});return svg(W,H,b,o.aria||'balance scale')}

function plane(points,o){o=o||{};const n=o.n||5,s=o.s||24,W=2*n*s+60,H=W,c=W/2;let b='';
  for(let i=-n;i<=n;i++){b+=ln(c+i*s,c-n*s,c+i*s,c+n*s,'#2a4258',1)+ln(c-n*s,c+i*s,c+n*s,c+i*s,'#2a4258',1)}
  for(let i=-n;i<=n;i++)if(i){b+=tx(c+i*s,c+15,String(i).replace('-','−'),{s:10,c:C.dim})+tx(c-6,c-i*s+4,String(i).replace('-','−'),{s:10,c:C.dim,a:'end'})}
  b+=ln(c-n*s-10,c,c+n*s+10,c,C.ink,2.5)+ln(c,c-n*s-10,c,c+n*s+10,C.ink,2.5)+tx(c+n*s+18,c+5,'x',{s:15,b:1,c:C.yel})+tx(c,c-n*s-14,'y',{s:15,b:1,c:C.yel});
  if(o.quads)[['II  (−,+)',-1,-1],['I  (+,+)',1,-1],['III  (−,−)',-1,1],['IV  (+,−)',1,1]].forEach(q=>b+=tx(c+q[1]*n*s/2,c+q[2]*n*s/2+5,q[0],{s:14,b:1,c:C.dim}));
  (points||[]).forEach(p=>{const x=c+p.x*s,y=c-p.y*s;if(p.walk)b+=`<path d="M${c} ${c}H${x}V${y}" fill="none" stroke="${col(p.col||C.yel)}" stroke-width="3" stroke-dasharray="6 4"/>`;b+=`<circle cx="${x}" cy="${y}" r="7" fill="${col(p.col||C.yel)}"/>`+(p.t?tx(x+(p.x<0?-10:10),y-10,p.t,{s:14,b:1,c:p.col||C.yel,a:p.x<0?'end':'start'}):'')});
  return svg(W,H,b,o.aria||'coordinate plane')}

function forces(list,o){o=o||{};const W=380,H=o.h||170,cx=W/2,cy=H/2;let b='';const ids={};
  b+=`<rect x="${cx-34}" y="${cy-30}" width="68" height="60" rx="8" fill="${C.brn}"/>`+(o.icon?`<text x="${cx}" y="${cy+10}" font-size="28" text-anchor="middle">${o.icon}</text>`:'');
  list.forEach(f=>{const len=Math.min(140,18+f.n*(o.k||5)),c=col(f.col||C.yel),id=nid();b+=arrowHead(id,c);let x1=cx,y1=cy,x2=cx,y2=cy,lx,ly;
    if(f.dir==='R'){x1=cx+36;x2=x1+len;lx=x2-len/2;ly=cy-12}if(f.dir==='L'){x1=cx-36;x2=x1-len;lx=x2+len/2;ly=cy-12}if(f.dir==='U'){y1=cy-32;y2=y1-Math.min(len,50);lx=cx+12;ly=(y1+y2)/2}if(f.dir==='D'){y1=cy+32;y2=y1+Math.min(len,50);lx=cx+12;ly=(y1+y2)/2}
    b+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="7" marker-end="url(#${id})"/>`;if(f.t)b+=tx(lx,ly,f.t,{s:14,b:1,c:c,a:f.dir==='U'||f.dir==='D'?'start':'middle'})});
  if(o.note)b+=tx(cx,H-6,o.note,{s:15,b:1,c:C.yel});return svg(W,H,b,o.aria||'forces')}

function moon(){const names=['new','waxing crescent','first quarter','waxing gibbous','full','waning gibbous','third quarter','waning crescent'];const W=8*64+8,H=118;let b='';
  names.forEach((nm,i)=>{const cx=36+i*64,cy=40,r=24,f=i/8,rx=Math.abs(r*Math.cos(2*Math.PI*f)),L='#f3ecd2';let p='';
    if(i===4)p=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${L}"/>`;
    else if(i){const wax=i<4,outer=`M${cx} ${cy-r}A${r} ${r} 0 0 ${wax?1:0} ${cx} ${cy+r}`;
      const term=(i===2||i===6)?`L${cx} ${cy-r}`:`A${rx} ${r} 0 0 ${i===1||i===5?0:1} ${cx} ${cy-r}`;
      p=`<path d="${outer}${term}z" fill="${L}"/>`}
    b+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#26323d" stroke="#5a6b7a" stroke-width="1.5"/>`+p;
    b+=tx(cx,cy+42,nm.split(' ')[0],{s:12})+(nm.includes(' ')?tx(cx,cy+56,nm.split(' ')[1],{s:12}):'')});
  const id=nid();b+=arrowHead(id,C.yel)+`<line x1="30" y1="112" x2="${W-30}" y2="112" stroke="${C.yel}" stroke-width="2" marker-end="url(#${id})"/>`+tx(W/2,108,'about 29½ days',{s:12,c:C.yel,b:1});
  return svg(W,H+6,b,'Moon phases in order')}
function shadows(){const W=380,H=200;let b='';const g=160;b+=`<rect x="0" y="${g}" width="${W}" height="${H-g}" fill="#2f5a2f"/>`;
  b+=`<path d="M30 ${g} Q190 -10 350 ${g}" fill="none" stroke="${C.yel}" stroke-dasharray="5 6" stroke-width="2"/>`;
  [[48,112,'morning',1],[190,40,'noon',0],[332,112,'evening',-1]].forEach(([x,y,t,d])=>{b+=`<circle cx="${x}" cy="${y}" r="15" fill="${C.yel}"/>`+tx(x,y-22,t,{s:13,b:1,c:C.yel})});
  const px=190;b+=`<rect x="${px-4}" y="${g-46}" width="8" height="46" fill="${C.ink}"/>`;
  b+=`<path d="M${px} ${g}h120v6h-120z" fill="#000" fill-opacity=".55"/>`+tx(px+8,g+24,'morning: long, points west',{s:12,a:'start'});
  b+=`<path d="M${px-120} ${g+8}h120v6h-120z" fill="#000" fill-opacity=".55"/>`+tx(px-8,g+36,'evening: long, points east',{s:12,a:'end'});
  b+=`<ellipse cx="${px}" cy="${g+2}" rx="10" ry="3" fill="#000" fill-opacity=".8"/>`+tx(W-6,20,'W',{s:15,b:1,a:'end'})+tx(10,20,'E',{s:15,b:1,a:'start'});
  return svg(W,H,b,'Shadows through the day')}
function compass(){const W=220,H=220,c=110;let b=`<circle cx="${c}" cy="${c}" r="96" fill="${C.dark}" stroke="${C.line}" stroke-width="2"/>`;
  [[0,'N',C.red],[90,'E',C.ink],[180,'S',C.ink],[270,'W',C.ink]].forEach(([a,t,cl])=>{const r=a*Math.PI/180,x=c+Math.sin(r)*70,y=c-Math.cos(r)*70,lx=c+Math.sin(r)*90,ly=c-Math.cos(r)*90+6;b+=`<path d="M${c-Math.cos(r)*10} ${c-Math.sin(r)*10}L${x} ${y}L${c+Math.cos(r)*10} ${c+Math.sin(r)*10}z" fill="${cl}"/>`+tx(lx,ly,t,{s:18,b:1,c:cl===C.red?C.red:C.yel})});
  [[45,'NE'],[135,'SE'],[225,'SW'],[315,'NW']].forEach(([a,t])=>{const r=a*Math.PI/180;b+=ln(c,c,c+Math.sin(r)*48,c-Math.cos(r)*48,C.dim,3)+tx(c+Math.sin(r)*62,c-Math.cos(r)*62+5,t,{s:13,b:1,c:C.dim})});
  return svg(W,H,b,'Compass rose')}
function globe(o){o=o||{};const W=380,H=230,c=115,R=100;let b=`<circle cx="${c}" cy="${c}" r="${R}" fill="#16466e" stroke="${C.ink}" stroke-width="2"/>`;
  if(o.only!=='lon'){[-60,-30,30,60].forEach(l=>{const y=c-R*Math.sin(l*Math.PI/180),hw=R*Math.cos(l*Math.PI/180);b+=ln(c-hw,y,c+hw,y,C.sky,1.5)});b+=ln(c-R,c,c+R,c,C.yel,3)}
  if(o.only!=='lat'){[-60,-30,30,60].forEach(l=>{const rx=R*Math.abs(Math.sin(l*Math.PI/180));b+=`<ellipse cx="${c}" cy="${c}" rx="${rx}" ry="${R}" fill="none" stroke="${C.pink}" stroke-width="1.5"/>`});b+=ln(c,c-R,c,c+R,C.org,3);
    b+=`<circle cx="${c}" cy="${c-R}" r="5" fill="${C.ink}"/><circle cx="${c}" cy="${c+R}" r="5" fill="${C.ink}"/>`+tx(c,c-R-6,'North Pole',{s:12,b:1})}
  if(o.pin)b+=`<circle cx="${c-38}" cy="${c-50}" r="7" fill="${C.red}" stroke="${C.ink}" stroke-width="2"/>`+tx(c-38,c-62,o.pin,{s:13,b:1,c:C.red});
  if(o.only)return svg(2*R+30,H+6,b,o.only==='lat'?'Latitude lines':'Longitude lines');
  const lx=2*R+40;b+=tx(lx,40,'— Latitude: side to side',{a:'start',s:14,b:1,c:C.sky})+tx(lx+12,58,'measures N or S',{a:'start',s:13})+tx(lx,96,'— Equator = 0°',{a:'start',s:14,b:1,c:C.yel})+tx(lx,134,'| Longitude: pole to pole',{a:'start',s:14,b:1,c:C.pink})+tx(lx+12,152,'measures E or W',{a:'start',s:13})+tx(lx,190,'| Prime Meridian = 0°',{a:'start',s:14,b:1,c:C.org});
  return svg(W+56,H,b,'Globe with latitude and longitude lines')}
function circuit(closed){const W=360,H=180;let b='';const c=closed?C.yel:C.dim;
  b+=`<rect x="30" y="70" width="40" height="60" rx="6" fill="${C.dark}" stroke="${C.ink}" stroke-width="2"/>`+tx(50,105,'🔋',{s:22})+tx(50,150,'battery',{s:13});
  b+=`<path d="M50 70V30H170" fill="none" stroke="${c}" stroke-width="4"/><path d="M220 30H310V100" fill="none" stroke="${c}" stroke-width="4"/><path d="M310 140V160H50V130" fill="none" stroke="${c}" stroke-width="4"/>`;
  b+=closed?`<line x1="170" y1="30" x2="220" y2="30" stroke="${c}" stroke-width="4"/>`:`<line x1="170" y1="30" x2="212" y2="6" stroke="${C.ink}" stroke-width="4"/>`;
  b+=`<circle cx="170" cy="30" r="5" fill="${C.ink}"/><circle cx="220" cy="30" r="5" fill="${C.ink}"/>`+tx(195,closed?56:56,closed?'switch closed':'switch open',{s:13,b:1,c:closed?C.grn:C.red});
  b+=`<circle cx="310" cy="120" r="20" fill="${closed?'#ffe680':'#2a3540'}" stroke="${C.ink}" stroke-width="2"/>`+(closed?`<circle cx="310" cy="120" r="32" fill="${C.yel}" fill-opacity=".18"/>`:'')+tx(340,124,'bulb',{s:13,a:'start'});
  return svg(W+20,H,b,closed?'Closed circuit, bulb on':'Open circuit, bulb off')}
function tilt(){const W=400,H=200;/* labels on two lines so they fit (Dec 4, 2026) */let b=`<circle cx="200" cy="100" r="34" fill="${C.yel}"/>`+tx(200,150,'Sun',{s:14,b:1,c:C.yel});
  [[70,'June: Texas is','tilted toward Sun',1],[330,'December: Texas','tilts away',-1]].forEach(([x,t,t2,s])=>{b+=`<g transform="rotate(${s>0?23:23} ${x} 100)"><circle cx="${x}" cy="100" r="28" fill="#2f6fb0"/>${ln(x,60,x,140,C.ink,2)}</g>`;b+=tx(x,172,t,{s:12,b:1})+tx(x,188,t2,{s:12,b:1})});
  b+=`<circle cx="${70+28*Math.sin(23*Math.PI/180)*0.3}" cy="88" r="4" fill="${C.red}"/><circle cx="${330-28*0.4}" cy="88" r="4" fill="${C.red}"/>`;
  b+=`<path d="M104 100H160" stroke="${C.yel}" stroke-width="3"/><path d="M240 100H296" stroke="${C.yel}" stroke-width="3"/>`+tx(70,32,'more direct light',{s:12,c:C.grn})+tx(330,32,'slanted light',{s:12,c:C.sky});
  return svg(W,H,b,'Earth tilted toward and away from the Sun')}
function tides(){const W=380,H=180;let b='';
  const row=(y,moonX,moonY,t,sub)=>{let s=`<circle cx="30" cy="${y}" r="20" fill="${C.yel}"/><ellipse cx="190" cy="${y}" rx="${moonY===y?42:30}" ry="${moonY===y?28:40}" fill="#2f6fb0" fill-opacity=".55"/><circle cx="190" cy="${y}" r="20" fill="#2f8f4f"/><circle cx="${moonX}" cy="${moonY}" r="9" fill="#ddd"/>`;s+=tx(270,y-4,t,{a:'start',s:14,b:1,c:C.yel})+tx(270,y+14,sub,{a:'start',s:12});return s};
  b+=row(50,240,50,'Spring tide','in a line: bigger tides');b+=row(135,190,95,'Neap tide','right angle: smaller tides');
  return svg(W,H,b,'Spring and neap tides')}
function wave(kind,o){o=o||{};const W=380,H=110,amp=o.amp||28,n=o.n||2;let b='';
  if(kind==='long'){let x=12,i=0,tight=0,loose=0,minS=99,maxS=0;while(x<368){b+=ln(x,26,x,84,C.teal,2.5);const sp=4+13*(1+Math.sin(i*0.42))/2;if(x<200&&sp<minS){minS=sp;tight=x}if(x<240&&sp>maxS){maxS=sp;loose=x}x+=sp;i++}
    b+=tx(tight,100,'squeeze',{s:13,b:1,c:C.yel})+tx(loose+8,100,'stretch',{s:13,b:1,c:C.yel})+(o.label?tx(370,104,o.label,{a:'end',s:13,b:1,c:C.yel}):'');return svg(W,H,b,'Longitudinal wave')}
  let d='M10 55';for(let x=10;x<=370;x+=2)d+=`L${x} ${55-amp*Math.sin((x-10)/360*2*n*Math.PI)}`;b+=`<path d="${d}" fill="none" stroke="${col(o.col||C.teal)}" stroke-width="3"/>`+ln(10,55,370,55,C.line,1,' stroke-dasharray="4 4"');
  if(!o.plain){const q=10+360/n/4,wl=360/n;b+=ln(q,55-amp,q,55,C.yel,2.5)+tx(q+5,55-amp/2+4,'amplitude',{a:'start',s:12,b:1,c:C.yel})+`<path d="M${q} ${55-amp-8}H${q+wl}" stroke="${C.pink}" stroke-width="2.5"/>`+tx(q+wl/2,55-amp-13,'one wavelength',{s:12,b:1,c:C.pink})}
  if(o.label)b+=tx(370,104,o.label,{a:'end',s:13,b:1,c:C.yel});
  return svg(W,H,b,'Transverse wave')}
function cell(nucleus){const W=200,H=150;let b=nucleus?`<ellipse cx="100" cy="72" rx="86" ry="56" fill="#2a6a4a" stroke="${C.grn}" stroke-width="4"/><circle cx="92" cy="70" r="22" fill="${C.pur}"/>`+tx(92,75,'nucleus',{s:11,b:1,c:C.dark}):`<rect x="30" y="40" width="140" height="64" rx="32" fill="#5a4a2a" stroke="${C.org}" stroke-width="4"/><path d="M60 72c10-14 20 14 30 0s20 14 30 0 20 14 30 0" fill="none" stroke="${C.pur}" stroke-width="2.5"/>`+tx(100,94,'loose DNA',{s:11,b:1});
  b+=tx(100,H-6,nucleus?'eukaryote: HAS a nucleus':'prokaryote: NO nucleus',{s:13,b:1,c:nucleus?C.grn:C.org});return svg(W,H,b,nucleus?'Cell with a nucleus':'Cell without a nucleus')}


const row=(...arts)=>`<div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:flex-end">${arts.join('')}</div>`;
const colm=(...arts)=>`<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${arts.join('')}</div>`;
function table(rows,head,o){o=o||{};return`<table class="vz-t" style="border-collapse:collapse;font-size:18px">${head?`<tr>${head.map(h=>`<th style="border:2px solid #3b5671;padding:6px 12px;background:#1b3043;color:${C.yel}">${h}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map((c,i)=>`<td style="border:2px solid #3b5671;padding:6px 12px;text-align:center${o.hi&&o.hi.includes(i)?`;color:${C.yel};font-weight:700`:''}">${c}</td>`).join('')}</tr>`).join('')}</table>`}
function barmodel(n,each,total,o){o=o||{};const W=360,bw=(W-20)/n;let b='';for(let i=0;i<n;i++)b+=`<rect x="${10+i*bw}" y="40" width="${bw}" height="38" fill="${col(o.col||C.blu)}" fill-opacity=".6" stroke="${C.ink}" stroke-width="2"/>`+tx(10+i*bw+bw/2,64,each,{s:14,b:1});
  b+=`<path d="M10 30V22H${W-10}V30" fill="none" stroke="${C.yel}" stroke-width="2.5"/>`+tx(W/2,16,total,{s:15,b:1,c:C.yel});if(o.under)b+=tx(W/2,100,o.under,{s:14});return svg(W,o.under?108:84,b,'bar model')}
function rect(l,w,o){o=o||{};const W=360,H=200,x=60,y=40,rw=220,rh=110;let b=`<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${col(o.col||'#2a4f6e')}" stroke="${C.yel}" stroke-width="4"${o.dash?' stroke-dasharray="10 6"':''}/>`;
  b+=tx(x+rw/2,y-10,l,{s:16,b:1,c:C.yel})+tx(x+rw/2,y+rh+22,o.bottom||l,{s:16,b:1,c:C.yel})+tx(x-10,y+rh/2+5,w,{s:16,b:1,c:C.yel,a:'end'})+tx(x+rw+10,y+rh/2+5,o.right||w,{s:16,b:1,c:C.yel,a:'start'});
  if(o.inside)b+=tx(x+rw/2,y+rh/2+6,o.inside,{s:17,b:1});if(o.walk){const id=nid();b+=arrowHead(id,C.grn)+`<path d="M${x-14} ${y-14}H${x+rw+14}V${y+rh+14}H${x-14}V${y+8}" fill="none" stroke="${C.grn}" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#${id})"/>`}
  if(o.note)b+=tx(W/2,H-6,o.note,{s:15,b:1,c:C.grn});return svg(W,H,b,'rectangle')}
function states(){const W=390,H=150;let b='';const box=(x,t,pts)=>{let s=`<rect x="${x}" y="10" width="110" height="100" rx="8" fill="${C.dark}" stroke="${C.line}" stroke-width="2"/>`;pts.forEach(p=>s+=`<circle cx="${x+p[0]}" cy="${10+p[1]}" r="7" fill="${C.blu}"/>`);return s+tx(x+55,132,t,{s:15,b:1})};
  const solid=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)solid.push([25+j*20,40+i*18]);const liquid=[[20,80],[38,86],[56,78],[74,88],[92,80],[28,62],[48,66],[66,60],[86,64],[40,46],[70,44]];const gas=[[18,20],[80,28],[50,60],[22,84],[92,90],[64,14]];
  b+=box(5,'solid: packed tight',solid)+box(140,'liquid: slides',liquid)+box(275,'gas: spreads out',gas);return svg(W,H,b,'Particles in a solid, a liquid and a gas')}
function moonOrbit(){const W=360,H=260,cx=210,cy=130,R=90;let b=`<circle cx="24" cy="${cy}" r="20" fill="${C.yel}"/>`+tx(24,cy+38,'Sun',{s:13,b:1,c:C.yel});
  for(let i=0;i<5;i++)b+=ln(48,cy-60+i*30,100,cy-60+i*30,C.yel,1.5,' stroke-dasharray="4 4"');
  b+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.line}" stroke-dasharray="4 5"/><circle cx="${cx}" cy="${cy}" r="22" fill="#2f6fb0"/>`+tx(cx,cy+5,'Earth',{s:11,b:1});
  for(let i=0;i<8;i++){const a=i*Math.PI/4,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),r=12;b+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#26323d" stroke="#5a6b7a"/><path d="M${x} ${y-r}A${r} ${r} 0 0 0 ${x} ${y+r}z" fill="#f3ecd2"/>`}
  return svg(W,H,b,'The Moon around Earth, always half lit by the Sun')}
function web(nodes,edges,o){o=o||{};const W=o.w||380,H=o.h||260,P={};let b='';nodes.forEach(n=>P[n[0]]=n);const id=nid();b+=arrowHead(id,C.yel);
  edges.forEach(e=>{const a=P[e[0]],z=P[e[1]];const dx=z[3]-a[3],dy=z[4]-a[4],L=Math.hypot(dx,dy),k=26/L;b+=`<line x1="${a[3]+dx*k}" y1="${a[4]+dy*k}" x2="${z[3]-dx*k}" y2="${z[4]-dy*k}" stroke="${C.yel}" stroke-width="2.5" marker-end="url(#${id})"/>`});
  nodes.forEach(n=>{b+=`<circle cx="${n[3]}" cy="${n[4]}" r="22" fill="${C.dark}" stroke="${col(n[5]||C.teal)}" stroke-width="2.5"/><text x="${n[3]}" y="${n[4]+8}" font-size="22" text-anchor="middle">${n[1]}</text>`+tx(n[3],n[4]+38,n[2],{s:12,b:1})});
  return svg(W,H,b,o.aria||'food web')}
function profile(zones,o){o=o||{};const W=400,H=200,n=zones.length,zw=(W-20)/n;let b='';
  let d=`M10 150`;zones.forEach((z,i)=>{const y=150-z.h*90;d+=`L${10+i*zw} ${y}L${10+(i+1)*zw} ${y-(z.slope||0)}`});d+=`L${W-10} 150z`;
  zones.forEach((z,i)=>{const y=150-z.h*90;b+=`<rect x="${10+i*zw}" y="${y}" width="${zw}" height="${150-y}" fill="${col(z.col)}" fill-opacity=".85"/>`+tx(10+i*zw+zw/2,170,z.t,{s:12,b:1})+(z.t2?tx(10+i*zw+zw/2,185,z.t2,{s:12,b:1}):'')+(z.icon?`<text x="${10+i*zw+zw/2}" y="${y-8}" font-size="20" text-anchor="middle">${z.icon}</text>`:'')});
  b+=`<rect x="${W-14}" y="140" width="14" height="10" fill="${C.blu}"/>`+tx(12,16,'◀ WEST: higher, drier',{a:'start',s:13,b:1,c:C.org})+tx(W-12,16,'EAST: lower, wetter ▶',{a:'end',s:13,b:1,c:C.grn});
  return svg(W,H+4,b,o.aria||'side view of the land')}
function fronts(){const W=380,H=150;let b='';
  b+=`<path d="M20 40H180" stroke="${C.blu}" stroke-width="4"/>`;for(let x=30;x<180;x+=30)b+=`<path d="M${x} 40l10-16l10 16z" fill="${C.blu}"/>`;b+=tx(200,46,'cold front',{a:'start',s:15,b:1,c:C.blu});
  b+=`<path d="M20 95H180" stroke="${C.red}" stroke-width="4"/>`;for(let x=40;x<180;x+=32)b+=`<path d="M${x-10} 95a10 10 0 0 1 20 0z" fill="${C.red}"/>`;b+=tx(200,101,'warm front',{a:'start',s:15,b:1,c:C.red});
  b+=tx(40,140,'H',{s:26,b:1,c:C.blu})+tx(66,138,'high pressure',{a:'start',s:13})+tx(210,140,'L',{s:26,b:1,c:C.red})+tx(234,138,'low pressure',{a:'start',s:13});return svg(W,H,b,'Weather map legend')}
function board(c,r,mark,o){o=o||{};const s=40,W=c*s+40,H=r*s+40;let b='';const L='ABCDEFGH';
  for(let j=0;j<c;j++)b+=tx(32+j*s+s/2,22,L[j],{s:15,b:1,c:C.yel});for(let i=0;i<r;i++)b+=tx(16,30+i*s+s/2+5,i+1,{s:15,b:1,c:C.yel});
  for(let i=0;i<r;i++)for(let j=0;j<c;j++){const on=mark&&L[j]+(i+1)===mark;b+=`<rect x="${32+j*s}" y="${30+i*s}" width="${s}" height="${s}" fill="${on?C.yel:'#16324a'}" stroke="${C.line}"/>`+(on?tx(32+j*s+s/2,30+i*s+s/2+6,mark,{s:15,b:1,c:C.dark}):'')}
  return svg(W+8,H+8,b,'Map grid')}
function thermo(marks){const W=200,H=240,x=70,top=20,bot=200,min=-10,max=10,Y=v=>bot-(v-min)/(max-min)*(bot-top);let b=`<rect x="${x-10}" y="${top-6}" width="20" height="${bot-top+12}" rx="10" fill="${C.dark}" stroke="${C.ink}" stroke-width="2"/><circle cx="${x}" cy="${bot+16}" r="16" fill="${C.red}"/>`;
  for(let v=min;v<=max;v+=5)b+=ln(x+12,Y(v),x+22,Y(v),C.ink,2)+tx(x+28,Y(v)+5,(v<0?'−':'')+Math.abs(v)+'°',{a:'start',s:13,b:v===0,c:v===0?C.yel:C.ink});
  (marks||[]).forEach(m=>b+=`<circle cx="${x}" cy="${Y(m.v)}" r="6" fill="${col(m.col||C.sky)}"/>`+tx(x-16,Y(m.v)+5,m.t,{a:'end',s:13,b:1,c:m.col||C.sky}));
  b+=tx(x+74,Y(8),'warmer ▲',{s:12,c:C.org,b:1,a:'start'})+tx(x+74,Y(-8),'colder ▼',{s:12,c:C.sky,b:1,a:'start'});return svg(W,H+20,b,'Thermometer')}
function halfbox(o){o=o||{};const W=360,H=190,x=60,y=30,w=220,h=120;let b=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${C.line}" stroke-width="2" stroke-dasharray="6 5"/>`;
  b+=`<path d="M${x} ${y+h}L${x+w*(o.apex==null?0.35:o.apex)} ${y}L${x+w} ${y+h}z" fill="${C.org}" fill-opacity=".7" stroke="${C.yel}" stroke-width="3"/>`;
  const ax=x+w*(o.apex==null?0.35:o.apex);b+=ln(ax,y,ax,y+h,C.grn,2.5,' stroke-dasharray="5 4"')+tx(ax+6,y+h/2,'h = '+(o.h||'h'),{a:'start',s:15,b:1,c:C.grn})+tx(x+w/2,y+h+22,'b = '+(o.b||'b'),{s:15,b:1,c:C.yel});
  if(o.note)b+=tx(W/2,H-2,o.note,{s:14,b:1});return svg(W,H+4,b,'A triangle is half of a box')}
function trapz(o){o=o||{};const W=360,H=190,y=40,h=110;let b=`<path d="M90 ${y}H230L300 ${y+h}H40z" fill="${C.teal}" fill-opacity=".55" stroke="${C.yel}" stroke-width="3"/>`;
  b+=tx(160,y-10,'b₁ = '+(o.b1||4),{s:15,b:1,c:C.yel})+tx(170,y+h+22,'b₂ = '+(o.b2||8),{s:15,b:1,c:C.yel})+ln(65,y+h/2,265,y+h/2,C.pink,2.5,' stroke-dasharray="6 4"')+tx(165,y+h/2-6,'average = '+(o.avg||6),{s:14,b:1,c:C.pink})+ln(250,y,250,y+h,C.grn,2.5)+tx(256,y+30,'h = '+(o.h||3),{a:'start',s:14,b:1,c:C.grn});
  return svg(W,H,b,'Trapezoid')}
function heightvs(){const W=340,H=170;let b=`<path d="M40 140H280L110 30z" fill="${C.org}" fill-opacity=".55" stroke="${C.ink}" stroke-width="2"/>`;
  b+=ln(110,30,110,140,C.grn,3,' stroke-dasharray="6 4"')+`<rect x="110" y="128" width="12" height="12" fill="none" stroke="${C.grn}" stroke-width="2"/>`+tx(100,95,'✅ height',{a:'end',s:14,b:1,c:C.grn});
  b+=ln(110,30,280,140,C.red,4)+tx(210,72,'❌ slanted side',{a:'start',s:14,b:1,c:C.red})+tx(160,162,'base',{s:14,b:1,c:C.yel});return svg(W,H,b,'Height versus slanted side')}
function pillars(roof,cs){const n=cs.length,W=380,H=200,pw=(W-40)/n;let b=`<path d="M10 60L${W/2} 10L${W-10} 60z" fill="${C.yel}"/>`+tx(W/2,48,roof,{s:15,b:1,c:C.dark});
  cs.forEach((c,i)=>{const x=20+i*pw+pw*0.15;b+=`<rect x="${x}" y="64" width="${pw*0.7}" height="110" fill="#3b5671" stroke="${C.ink}" stroke-width="1.5"/>`;c.split('|').forEach((t,k)=>b+=tx(x+pw*0.35,110+k*16,t,{s:12,b:1}))});
  b+=`<rect x="10" y="176" width="${W-20}" height="12" fill="#3b5671"/>`;return svg(W,H,b,'Details hold up the central idea')}
function coaster(){const W=380,H=190;let b=`<path d="M10 40C70 40 90 170 170 170S260 70 300 80S350 150 370 150" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
  [[20,40,'top: most stored (potential)',C.yel,'start'],[170,170,'bottom: fastest (kinetic)',C.grn,'middle'],[300,80,'partway: some of each',C.pink,'middle']].forEach(p=>{b+=`<circle cx="${p[0]}" cy="${p[1]-8}" r="9" fill="${p[3]}"/>`+tx(p[0]+(p[4]==='start'?-6:0),p[1]+(p[1]>150?-22:-24),p[2],{s:13,b:1,c:p[3],a:p[4]})});
  return svg(W,H,b,'Roller coaster energy')}
function flash(){const W=380,H=170;let b='';
  b+=`<rect x="80" y="10" width="24" height="40" rx="4" fill="${C.dim}"/><path d="M80 50L60 120h64l-20-70z" fill="${C.yel}" fill-opacity=".35"/><ellipse cx="92" cy="122" rx="32" ry="10" fill="${C.yel}"/>`+tx(92,150,'straight down: small, bright',{s:13,b:1,c:C.yel})+tx(92,166,'(summer)',{s:12});
  b+=`<g transform="rotate(40 280 30)"><rect x="268" y="10" width="24" height="40" rx="4" fill="${C.dim}"/></g><path d="M262 48L200 122h170l-70-74z" fill="${C.yel}" fill-opacity=".18"/><ellipse cx="285" cy="122" rx="85" ry="12" fill="${C.yel}" fill-opacity=".45"/>`+tx(285,150,'tilted: spread out, dim',{s:13,b:1,c:C.sky})+tx(285,166,'(winter)',{s:12});
  return svg(W,H+4,b,'Direct versus slanted light')}
const MONO='ui-monospace,Menlo,Consolas,monospace';
const tok=t=>typeof t==='object'&&t?t:{t:String(t)};
const tw=(t,s)=>String(t).replace(/<[^>]+>/g,'').replace(/&[a-z]+;/g,'x').length*s*0.62+10;
function math(rows,o){o=o||{};const s0=o.s||22,links=o.links||[];rows=rows.map(r=>Array.isArray(r)?{t:r}:r);
  const up=rows.map(()=>0),dn=rows.map(()=>0);
  links.forEach(l=>{if(l.a[0]!==l.b[0])return;const r=l.a[0];const h=26+(l.h||0);if(l.side==='down')dn[r]=Math.max(dn[r],h+(l.t?16:4));else up[r]=Math.max(up[r],h+(l.t?16:4))});
  const sub=rows.map(r=>r.t.some(x=>tok(x).sub)?16:0);
  const widths=rows.map(r=>{const s=r.s||s0;return r.t.reduce((a,x)=>a+tw(tok(x).t,s)+4,0)+(r.note?tw(r.note,13)*0.95+16:0)});
  const W=Math.max(o.w||0,Math.max(...widths)+30+(links.some(l=>l.t&&l.a[0]!==l.b[0])?110:0),240);let y=8,b='';const P=[];const ids={};
  rows.forEach((r,ri)=>{const s=r.s||s0;y+=up[ri];const base=y+s;const tot=widths[ri]-(r.note?tw(r.note,13)*0.95+16:0);let x=(W-widths[ri])/2;P[ri]=[];
    r.t.forEach((x0,ti)=>{const k=tok(x0),w=tw(k.t,s),cx=x+w/2;
      if(k.bx)b+=`<rect x="${x+1}" y="${base-s-2}" width="${w-2}" height="${s+12}" rx="8" fill="${k.bf?col(k.bf):'none'}" fill-opacity=".25" stroke="${col(k.bx)}" stroke-width="2.5"/>`;
      b+=`<text x="${cx}" y="${base}" fill="${col(k.c||C.ink)}" font-size="${s}" font-family="${MONO}" text-anchor="middle" font-weight="700"${k.dim?' opacity=".45"':''}>${k.t}</text>`;
      if(k.sub)b+=tx(cx,base+s*0.5+10,k.sub,{s:12,c:k.c||C.dim,b:1});
      P[ri][ti]={x:cx,top:base-s-2,bot:base+10+sub[ri]};x+=w+4});
    if(r.note)b+=`<text x="${x+12}" y="${base-s*0.25}" fill="${col(r.nc||C.dim)}" font-size="13" font-weight="700">${r.note}</text>`;
    y=base+14+sub[ri]+dn[ri]+(ri<rows.length-1?(r.gap!=null?r.gap:o.gap!=null?o.gap:26):0)});
  links.forEach(l=>{const A=P[l.a[0]][l.a[1]],B=P[l.b[0]][l.b[1]],c=col(l.c||C.yel),k=(l.c||'y')+'';if(!ids[k]){ids[k]=nid();b+=arrowHead(ids[k],c)}
    const wd=l.w||2.5;
    if(l.a[0]===l.b[0]){const d=l.side==='down',yy=d?A.bot+2:A.top-2,h=26+(l.h||0),cy=d?yy+h*1.3:yy-h*1.3,mx=(A.x+B.x)/2;
      b+=`<path d="M${A.x} ${yy}Q${mx} ${cy} ${B.x} ${yy}" fill="none" stroke="${c}" stroke-width="${wd}" marker-end="url(#${ids[k]})"${l.dash?' stroke-dasharray="5 4"':''}/>`;
      if(l.t)b+=`<text x="${mx}" y="${d?yy+h+14:yy-h-4}" fill="${c}" font-size="13" font-weight="700" text-anchor="middle" stroke="#0b141c" stroke-width="4" paint-order="stroke">${l.t}</text>`}
    else{const y1=A.bot+2,y2=B.top-4,my=(y1+y2)/2;b+=`<path d="M${A.x} ${y1}C${A.x} ${my} ${B.x} ${my} ${B.x} ${y2}" fill="none" stroke="${c}" stroke-width="${wd}" marker-end="url(#${ids[k]})"${l.dash?' stroke-dasharray="5 4"':''}/>`;
      if(l.t)b+=`<text x="${(A.x+B.x)/2+(l.dx||12)}" y="${my+5}" fill="${c}" font-size="13" font-weight="700" text-anchor="${l.dx<0?'end':'start'}" stroke="#0b141c" stroke-width="4" paint-order="stroke">${l.t}</text>`}});
  return svg(W,y+8,b,o.aria||'math steps')}

function area(a,b,stage,o){o=o||{};const A=a.reduce((x,y)=>x+y,0),B=b.reduce((x,y)=>x+y,0),fmt=n=>n.toLocaleString('en-US');
  const RW=o.w||300,RH=o.h||170,x0=88,y0=64;const pw=a.map(v=>Math.max(RW*0.24,RW*v/A)),sw=pw.reduce((x,y)=>x+y,0);const ws=pw.map(v=>v*RW/sw);
  const ph=b.map(v=>Math.max(RH*0.3,RH*v/B)),sh=ph.reduce((x,y)=>x+y,0);const hs=ph.map(v=>v*RH/sh);
  const xs=[x0];ws.forEach((w,i)=>xs.push(xs[i]+w));const ys=[y0];hs.forEach((h,i)=>ys.push(ys[i]+h));
  const order=[];a.forEach((_,i)=>b.forEach((_,j)=>order.push([i,j])));const pc=[C.blu,C.org,C.grn,C.pur,C.pink,C.teal];
  const split=stage!=='whole',n=typeof stage==='number'?stage:stage==='add'?order.length:0;const W=x0+RW+30,H=y0+RH+(stage==='add'?96:24);
  const id=nid();let s=arrowHead(id,C.yel);
  s+=`<rect x="${x0}" y="${y0}" width="${RW}" height="${RH}" fill="#16324a" stroke="${C.yel}" stroke-width="3"/>`;
  if(!split){s+=tx(x0+RW/2,y0-16,fmt(A)+' wide',{s:18,b:1,c:C.yel})+tx(x0-12,y0+RH/2+6,fmt(B),{s:18,b:1,c:C.yel,a:'end'})+tx(x0-12,y0+RH/2+24,'tall',{s:13,c:C.dim,a:'end'})+tx(x0+RW/2,y0+RH/2-4,'area = '+fmt(A)+' × '+fmt(B),{s:17,b:1})+tx(x0+RW/2,y0+RH/2+20,'(the answer is how much is inside)',{s:13,c:C.dim});return svg(W,H,s,o.aria||'A rectangle for '+A+' times '+B)}
  const cur=typeof stage==='number'?order[stage-1]:null;
  order.forEach(([i,j],k)=>{const on=k<n,now=cur&&cur[0]===i&&cur[1]===j,X=xs[i],Y=ys[j],w=ws[i],h=hs[j];
    s+=`<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="${on?pc[k%pc.length]:'#16324a'}" fill-opacity="${now?.55:on?.4:1}" stroke="${now?C.yel:C.ink}" stroke-width="${now?4:2}"/>`;
    if(on){s+=tx(X+w/2,Y+h/2-4,fmt(a[i])+' × '+fmt(b[j]),{s:13,c:C.ink});s+=tx(X+w/2,Y+h/2+16,fmt(a[i]*b[j]),{s:19,b:1,c:now?C.yel:C.ink})}
    else s+=tx(X+w/2,Y+h/2+6,'?',{s:18,c:C.dim})});
  a.forEach((v,i)=>{const hot=cur&&cur[0]===i;s+=tx(xs[i]+ws[i]/2,hot?y0-34:y0-14,fmt(v),{s:hot?22:18,b:1,c:hot?C.yel:C.blu})});
  b.forEach((v,j)=>{const hot=cur&&cur[1]===j;s+=tx(hot?x0-38:x0-14,ys[j]+hs[j]/2+7,fmt(v),{s:hot?22:18,b:1,c:hot?C.yel:C.org,a:'end'})});
  if(stage==='split'){s+=tx(x0+RW/2,18,fmt(A)+' = '+a.map(fmt).join(' + '),{s:14,b:1,c:C.blu});
    s+=`<text x="10" y="${y0+RH+20}" fill="${C.org}" font-size="14" font-weight="700">${fmt(B)} = ${b.map(fmt).join(' + ')}</text>`}
  if(cur){/* follow the piece's column down and the other piece's row across: they meet at the new box */
    const [i,j]=cur,bx=xs[i]+ws[i]/2,by=ys[j]+hs[j]/2;
    s+=`<rect x="${xs[i]}" y="${y0}" width="${ws[i]}" height="${RH}" fill="${C.yel}" fill-opacity=".10" stroke="${C.yel}" stroke-width="2" stroke-dasharray="6 5"/>`;
    s+=`<rect x="${x0}" y="${ys[j]}" width="${RW}" height="${hs[j]}" fill="${C.yel}" fill-opacity=".10" stroke="${C.yel}" stroke-width="2" stroke-dasharray="6 5"/>`;
    s+=`<rect x="${xs[i]}" y="${ys[j]}" width="${ws[i]}" height="${hs[j]}" fill="none" stroke="${C.yel}" stroke-width="4"/>`;
    s+=`<path d="M${bx} ${y0-30}V${y0-4}" stroke="${C.yel}" stroke-width="3" marker-end="url(#${id})"/>`;
    s+=`<path d="M${x0-34} ${by}H${x0-4}" stroke="${C.yel}" stroke-width="3" marker-end="url(#${id})"/>`}
  if(stage==='add'){/* each part sits in a pill the same color as its box, so you can see which box it came from */
    const parts=order.map(([i,j])=>a[i]*b[j]),tot=parts.reduce((x,y)=>x+y,0),sy=y0+RH+58,pw2=58,gap=24,n2=parts.length,tw2=n2*pw2+(n2-1)*gap+90;let x=(W-tw2)/2;
    parts.forEach((v,k)=>{s+=`<rect x="${x}" y="${sy-20}" width="${pw2}" height="30" rx="8" fill="${pc[k%pc.length]}" fill-opacity=".45" stroke="${pc[k%pc.length]}" stroke-width="2"/>`+tx(x+pw2/2,sy+1,fmt(v),{s:17,b:1});x+=pw2;if(k<n2-1){s+=tx(x+gap/2,sy+1,'+',{s:18,b:1});x+=gap}});
    s+=tx(x+8,sy+1,'= '+fmt(tot),{s:19,b:1,c:C.grn,a:'start'});s+=tx(W/2,sy+30,'same color = same box',{s:12,c:C.dim})}
  return svg(W,H,s,o.aria||'Area model for '+A+' times '+B)}

function hops(a,b,n,o){o=o||{};const fmt=v=>v.toLocaleString('en-US');const t=['('];a.forEach((v,i)=>{if(i)t.push('+');t.push({t:fmt(v),c:C.blu})});t.push(')','×','(');
  const bi0=t.length;b.forEach((v,j)=>{if(j)t.push('+');t.push({t:fmt(v),c:C.org})});t.push(')');
  const ai=a.map((_,i)=>1+i*2),bi=b.map((_,j)=>bi0+j*2);const order=[];a.forEach((_,i)=>b.forEach((_,j)=>order.push([i,j])));
  const links=[];const prods=[];order.slice(0,n).forEach(([i,j],k)=>{const now=k===n-1;const ti=ai[i],tj=bi[j];
    const lit=now&&!o.done;links.push({a:[0,ti],b:[0,tj],side:i===0?'up':'down',h:j*14,c:lit?C.yel:o.done?[C.blu,C.grn,C.pur][i%3]:'#7c8fa3',w:lit?3.5:2.5,t:lit?fmt(a[i])+' × '+fmt(b[j])+' = '+fmt(a[i]*b[j]):''});
    if(lit){t[ti]=Object.assign({},t[ti],{bx:C.yel});t[tj]=Object.assign({},t[tj],{bx:C.yel})}prods.push({t:fmt(a[i]*b[j]),c:now?C.yel:C.ink})});
  const rows=[t];if(o.list!==false&&prods.length){const r=[];prods.forEach((p,k)=>{if(k)r.push('+');r.push(p)});if(n===order.length&&o.total!==false){r.push('=');r.push({t:fmt(order.reduce((s,[i,j])=>s+a[i]*b[j],0)),c:C.grn,bx:C.grn})}rows.push({t:r,s:18})}
  return math(rows,{links,s:24,gap:o.gap||14,aria:o.aria||'Each piece times each piece'})}

function longdiv(n,d,stage){const t=Math.floor(n/10),o=n%10,q1=Math.floor(t/d),r1=t-q1*d,two=r1*10+o,q2=Math.floor(two/d),r2=two-q2*d;
  const W=360,H=268,cw=26,X=120,Y=60;let s='';const id=nid();s+=arrowHead(id,C.yel);
  const dig=(x,y,v,c,b)=>`<text x="${x}" y="${y}" fill="${col(c||C.ink)}" font-size="26" font-family="${MONO}" font-weight="${b?900:700}" text-anchor="middle">${v}</text>`;
  s+=dig(X-28,Y+32,d,C.org)+`<path d="M${X-10} ${Y+40}Q${X} ${Y+20} ${X-6} ${Y+4}H${X+2*cw+20}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
  s+=dig(X+10,Y+32,t,stage===1?C.yel:C.ink,stage===1)+dig(X+10+cw,Y+32,o,stage===3?C.yel:C.ink);
  if(stage>=1)s+=dig(X+10,Y-6,q1,stage===1?C.yel:C.grn,1);
  if(stage===1)s+=`<rect x="${X-2}" y="${Y+6}" width="${cw}" height="34" rx="6" fill="none" stroke="${C.yel}" stroke-width="2.5"/>`+tx(X+80,Y+30,`how many ${d}s in ${t} tens? ${q1}`,{s:14,b:1,c:C.yel,a:'start'});
  if(stage>=2){s+=dig(X+10,Y+68,q1*d,stage===2?C.yel:C.ink)+tx(X-14,Y+66,'−',{s:22,b:1})+ln(X-6,Y+78,X+cw+4,Y+78,C.ink,2.5)+dig(X+10,Y+102,r1,stage===2?C.yel:C.ink);
    if(stage===2)s+=tx(X+80,Y+68,`${q1} × ${d} = ${q1*d}`,{s:14,b:1,c:C.yel,a:'start'})+tx(X+80,Y+100,`${t} − ${q1*d} = ${r1}`,{s:14,b:1,c:C.yel,a:'start'})}
  if(stage>=3){s+=dig(X+10+cw,Y+102,o,stage===3?C.yel:C.ink)+dig(X+10+cw,Y-6,q2,stage===3?C.yel:C.grn,1);
    if(stage===3)s+=`<path d="M${X+10+cw+14} ${Y+38}C${X+cw+60} ${Y+60} ${X+cw+50} ${Y+84} ${X+10+cw+14} ${Y+92}" fill="none" stroke="${C.yel}" stroke-width="2.5" marker-end="url(#${id})"/>`+tx(X+cw+62,Y+70,'bring down',{s:13,b:1,c:C.yel,a:'start'})+tx(X+cw+62,Y+124,`how many ${d}s in ${two}? ${q2}`,{s:14,b:1,c:C.yel,a:'start'});
    s+=dig(X+10+cw,Y+134,q2*d)+tx(X+cw-12,Y+132,'−',{s:22,b:1})+ln(X+cw-6,Y+144,X+2*cw+6,Y+144,C.ink,2.5)+dig(X+10+cw,Y+168,r2,C.org,1)+tx(X+2*cw+14,Y+166,'left over (R'+r2+')',{s:13,b:1,c:C.org,a:'start'})}
  if(stage>=4)s+=tx(W/2,H-8,`check: ${q1*10+q2} × ${d} = ${(q1*10+q2)*d}, + ${r2} = ${n} ✓`,{s:15,b:1,c:C.grn});
  return svg(W,H,s,`Long division: ${n} divided by ${d}`)}

function chain(items,k,o){o=o||{};const last=k>=items.length-1;const all=items.concat(o.end?[o.end]:[]);
  return`<div class="vz-flow vz-chain">${all.map((x,i)=>{const isEnd=o.end&&i===items.length,show=i<=k||(isEnd&&last),now=i===k;
    const cls=isEnd&&show?'bx end':now?'bx now':show?'bx':'bx wait';const body=show?`<i>${x[0]}</i>${x[1]}`:'<i>❔</i>'+(isEnd?'the answer':'next step');
    return(i?`<span class="ar">${isEnd?(o.endSym||'='):o.sym||'→'}</span>`:'')+`<div class="${cls}">${body}</div>`}).join('')}</div>`}
const passage=h=>`<div class="vz-pass">${h}</div>`;
const hl=(t,c,tag,dim)=>`<mark class="vz-hl${dim?' old':''}" style="--hc:${col(c||C.yel)}">${t}${tag?`<sup>${tag}</sup>`:''}</mark>`;
function read(text,marks,k,o){o=o||{};let h=esc(text);marks.forEach(m=>{if(m[1]>k)return;const p=esc(m[0]);const i=h.indexOf(p);if(i<0)return;h=h.slice(0,i)+hl(p,m[3]||C.yel,m[2],m[1]<k)+h.slice(i+p.length)});
  return colm(passage('“'+h+'”'),o.under||'')}
function chainSteps(items,o){o=o||{};const n=items.length;return items.map((x,k)=>{const top=o.top?o.top(k):'';const ch=chain(items,k,o);
  const cap=(o.caps&&o.caps[k])||(k<n-1?`The yellow box is this step. The arrows show how each step leads to the next, and the ❔ boxes are still to come.`:`Every step leads to the answer${o.end?' in the green box':''}.`);
  return{art:top?colm(top,ch):ch,cap}})}
window.HQ_VIS={C,chainSteps,math,area,hops,longdiv,chain,passage,hl,read,row,colm,table,barmodel,rect,states,moonOrbit,web,profile,fronts,board,thermo,halfbox,trapz,heightvs,pillars,coaster,flash,fig,flow,cols,tiles,numline,bars,groups,grid,frac,stack,rings,cycle,hub,scale,plane,forces,moon,shadows,compass,globe,circuit,tilt,tides,wave,cell,css,
  merge(lessons,art){if(!lessons||!art)return lessons;for(const k in art){const L=lessons[k],A=art[k];if(!L||!A)continue;
    if(A.big){L.bigArt=A.big.art;L.bigCap=A.big.cap}
    if(A.ways)for(const i in A.ways){const w=(L.ways||[])[+i],x=A.ways[i];if(!w||!x)continue;if(x.art&&!w.art)w.art=x.art;if(x.cap)w.cap=x.cap}
    if(A.ways)for(const i in A.ways){const w=(L.ways||[])[+i],x=A.ways[i];if(w&&x&&x.walk)w.walk=x.walk}
    if(A.ex&&L.example){if(A.ex.art){L.example.art=A.ex.art;L.example.cap=A.ex.cap}
      if(A.ex.steps){L.example.stepArt=A.ex.steps.map(x=>x&&x.art||'');L.example.stepCap=A.ex.steps.map(x=>x&&x.cap||'')}}}
    return lessons}};
})();
