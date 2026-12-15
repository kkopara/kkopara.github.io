(function(){
'use strict';
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C={theme:'',tools:['line','graph'],neg:false,quad:1,title:'Math tools',sub:'Tools you can touch: build it, see it, then answer.'};
const NAME={line:['Number line','📏','Line'],blocks:['Base-ten blocks','🧱','Blocks'],bars:['Fraction bars','🍫','Bars'],tiles:['Algebra tiles','🟩','Tiles'],graph:['Coordinate graph','📈','Graph'],ratio:['Ratio table','🎚️','Ratio']};
const ABOUT={line:'Place points, make jumps, zoom from hundreds down to hundredths.',blocks:'Build a number with thousands, hundreds, tens and ones. Regroup 10 for 1.',bars:'Stack halves, thirds, fourths and more. Shade pieces and compare.',
  tiles:'Build an expression or an equation with x tiles and unit tiles. Take out zero pairs.',graph:'Tap to plot points. Connect them or draw a line.',ratio:'Set a ratio, see it as a tape diagram and as a table of equal ratios.'};
const fmt=n=>Number(n).toLocaleString('en-US',{maximumFractionDigits:2});
const neg=n=>n<0?'−'+fmt(-n):fmt(n);

function css(){if(document.getElementById('mtCss'))return;const s=document.createElement('style');s.id='mtCss';s.textContent=`
#mtDock{position:fixed;z-index:9000;background:var(--panel,#152634);color:var(--ink,#eef4fb);border:2px solid var(--yel,#ffc83d);display:flex;flex-direction:column;box-shadow:0 0 30px #000a;left:0;right:0;bottom:0;height:min(46vh,430px);border-radius:16px 16px 0 0;border-bottom:0}
body.mt-on{padding-bottom:min(46vh,430px)}
#mtDock.mt-min{height:auto}#mtDock.mt-min .mt-body,#mtDock.mt-min .mt-tabs,#mtDock.mt-min .mt-qrow,#mtDock.mt-min .mt-head .mt-hide{display:none}body.mt-on.mt-min{padding-bottom:64px}
.mt-unfold{display:none}#mtDock.mt-min .mt-unfold{display:inline-block}
.mt-qrow{display:flex;gap:6px;align-items:center;margin:6px 8px 0}.mt-qrow .mt-q{flex:1 1 auto;min-width:0;margin:0}.mt-qrow .mt-fold{flex:none;white-space:nowrap}
.mt-q{margin:6px 8px 0;padding:6px 10px;border-radius:10px;background:#0000004d;border-left:4px solid var(--yel,#ffc83d);font-size:15px;line-height:1.35;font-weight:700;max-height:3.2em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mt-q:empty{display:none}.mt-wide{display:none}
.mt-optbtn{display:none}.mt-head .mt-fold{display:none}
@media(max-width:899px){#mtDock .mt-tool{display:flex;flex-direction:column}#mtDock .mt-tool>.mt-svg{order:-1}#mtDock .mt-tool>.mt-row{margin:4px 0}
 #mtDock .mt-opts{display:none}#mtDock .mt-opts.open{display:block;order:-2}#mtDock .mt-optbtn{display:inline-block;margin-left:auto}
 #mtDock[data-kind=tools] .mt-qrow{display:none}#mtDock .mt-head .mt-fold{display:inline-block}#mtDock.mt-min .mt-head .mt-fold{display:none}
 #mtDock .mt-body{padding:6px 8px}}
.mt-tabs .mt-b i{font-style:normal}.mt-tabs .mt-long{display:none}
@media(max-width:899px){body.mt-on header.top{position:static}.mt-head .mt-long{display:none}#mtDock .mt-head{flex-wrap:nowrap}.mt-tabs{flex-wrap:nowrap;overflow-x:auto}.mt-tabs .mt-b{flex:0 0 auto;padding:6px 10px;font-size:14px}}
@media(max-width:560px){#mtLine text{font-size:22px}#mtBlocks text{font-size:22px}#mtBars text{font-size:20px}#mtRatio text{font-size:16px}#mtGraph text{font-size:14px}.mt-head{padding:4px 8px}.mt-head b{font-size:16px}}
@media(min-width:900px){#mtDock{left:auto;top:0;right:0;bottom:0;height:auto;width:min(42vw,540px);border-radius:16px 0 0 16px;border-right:0;border-bottom:2px solid var(--yel,#ffc83d)}body.mt-on,body.mt-on.mt-min{padding-bottom:0;padding-right:min(42vw,540px)}body.mt-on .wrap{padding-left:max(2vw,14px);padding-right:max(2vw,14px)}
 .mt-qrow{display:none}.mt-tabs .mt-long{display:inline}.mt-tabs .mt-short{display:none}
 #mtDock #mtLine text{font-size:19px}#mtDock #mtBlocks text{font-size:19px}#mtDock #mtBars text{font-size:17px}#mtDock #mtRatio text{font-size:18px}#mtDock #mtGraph text{font-size:12.5px}#mtDock #mtTiles text{font-size:17px}.mt-row .lab{font-size:15px}.mt-b{font-size:16px}}
.mt-head{display:flex;gap:6px;align-items:center;padding:6px 8px;border-bottom:2px solid var(--line,#2c4760);flex-wrap:wrap}
.mt-head b{font-size:17px;margin-right:auto;white-space:nowrap}
.mt-b{min-height:44px;min-width:44px;padding:6px 12px;border-radius:10px;border:2px solid var(--line,#2c4760);background:var(--panel2,#1b3043);color:inherit;font-weight:700;font-size:15px;line-height:1.1;font-family:inherit;cursor:pointer}
.mt-b:hover{border-color:var(--dim,#a8bccf)}.mt-b.sel{border-color:var(--yel,#ffc83d);background:#3a2f0c;color:#ffe9a8}.mt-b[disabled]{opacity:.4;cursor:default}
.mt-b.x{background:transparent}
.mt-body{flex:1;min-height:0;overflow:auto;padding:8px;position:relative}
.mt-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:6px 8px 0}
.mt-pad{position:absolute;inset:0;touch-action:none;cursor:crosshair;background:#0a1016;display:block;width:100%;height:100%}
.mt-dot{width:22px;height:22px;border-radius:50%;display:block;border:2px solid #0006}
.mt-tool{font-size:16px;line-height:1.4}
.mt-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0}
.mt-row .lab{font-size:14px;font-weight:800;color:var(--dim,#a8bccf)}
.mt-svg{display:block;width:100%;height:auto;background:#0a1016;border-radius:12px;touch-action:none;user-select:none;-webkit-user-select:none}
.mt-svg text{font-family:inherit;fill:#eef4fb}
.mt-out{background:#0000004d;border-left:4px solid var(--yel,#ffc83d);border-radius:10px;padding:8px 12px;margin-top:6px;font-size:17px;font-weight:700;overflow-wrap:anywhere}
.mt-page{max-width:900px;margin:0 auto}.mt-page h2{font-size:clamp(28px,4vw,40px)}
.mt-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px;margin:12px 0}
.mt-card{display:flex;flex-direction:column;gap:4px;text-align:left;min-height:84px;border-radius:14px;border:2px solid var(--line,#2c4760);background:var(--panel,#152634);color:inherit;font:inherit;padding:10px 14px;cursor:pointer}
.mt-card.sel,.mt-card:hover{border-color:var(--yel,#ffc83d)}.mt-card b{font-size:19px}.mt-card small{font-size:14px;color:var(--dim,#a8bccf);line-height:1.3}
.mt-stage{background:var(--panel,#152634);border:2px solid var(--line,#2c4760);border-radius:16px;padding:12px}
.mt-tile{cursor:grab}.mt-tile.sel rect{stroke:#fff;stroke-width:3}
`;document.head.appendChild(s)}

function tool(el,html,onClick){const draw=()=>{el.innerHTML=html()};el.onclick=e=>{const b=e.target.closest('[data-t]');if(b&&el.contains(b)&&!b.disabled){onClick(b.dataset.t,b);draw()}};draw();return draw}
const btn=(t,label,o)=>`<button class="mt-b${o&&o.sel?' sel':''}" data-t="${t}"${o&&o.v!=null?` data-v="${o.v}"`:''}${o&&o.off?' disabled':''}${o&&o.alt?` aria-label="${o.alt}"`:''}>${label}</button>`;
function svgPt(svg,e){const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return{x:(e.clientX-r.left)/r.width*vb.width,y:(e.clientY-r.top)/r.height*vb.height}}

function lineTool(el){
  const INT=[1,2,5,10,100],DEC=[0.1,0.01],DEN=[2,3,4,5,6,8,10,12];
  const S={mode:'int',zi:0,den:4,lo:C.neg?-10:0,pts:[],jumps:[],size:2};
  const N=()=>S.mode==='frac'?2*S.den:20;
  const unit=()=>S.mode==='int'?INT[S.zi]:S.mode==='dec'?DEC[S.zi]:1/S.den;
  const val=k=>S.mode==='frac'?k/S.den:Math.round(k*unit()*100)/100;
  const lab=k=>{if(S.mode==='frac'){if(k%S.den===0)return neg(k/S.den);return(k<0?'−':'')+Math.abs(k)+'/'+S.den}return S.mode==='dec'?(k<0?'−':'')+Math.abs(val(k)).toFixed(S.zi?2:1):neg(val(k))};
  const reset=()=>{S.pts=[];S.jumps=[];S.lo=C.neg?-N()/2:0};
  const X=k=>30+(k-S.lo)*580/N();
  const html=()=>{const n=N();let tk='';
    for(let k=S.lo;k<=S.lo+n;k++){const whole=S.mode==='frac'?k%S.den===0:S.mode==='dec'?Math.abs(k)%10===0:true,show=S.mode==='frac'?(S.den<=6||whole||(S.den%2===0&&k%(S.den/2)===0)):(k-S.lo)%2===0;
      tk+=`<line x1="${X(k)}" y1="${whole?84:90}" x2="${X(k)}" y2="${whole?116:110}" stroke="${k===0?'#ffc83d':'#a8bccf'}" stroke-width="${whole?3:2}"/>${show?`<text x="${X(k)}" y="134" font-size="${S.mode==='frac'&&S.den>6?11:13}" text-anchor="middle"${whole?' font-weight="800"':''}>${lab(k)}</text>`:''}`}
    const jm=S.jumps.map(j=>{const a=X(j[0]),b=X(j[1]),up=j[1]>j[0];return`<path d="M${a} 96 Q${(a+b)/2} ${Math.max(14,96-Math.abs(b-a)*.55)} ${b} 96" fill="none" stroke="${up?'#35c2b4':'#ff8fa3'}" stroke-width="3"/><text x="${(a+b)/2}" y="${Math.max(24,90-Math.abs(b-a)*.3)}" font-size="13" font-weight="800" text-anchor="middle" style="fill:${up?'#35c2b4':'#ff8fa3'}">${up?'+':'−'}${lab(Math.abs(j[1]-j[0]))}</text>`}).join('');
    const pts=S.pts.map(k=>`<circle cx="${X(k)}" cy="100" r="9" fill="#ffc83d" stroke="#1a1200" stroke-width="2"/><text x="${X(k)}" y="${76}" font-size="14" font-weight="800" text-anchor="middle" style="fill:#ffc83d">${lab(k)}</text>`).join('');
    const last=S.pts.length?S.pts[S.pts.length-1]:null,lj=S.jumps[S.jumps.length-1];
    return`<div class="mt-tool" data-tool="line"><div class="mt-opts${S.opt?' open':''}" id="mtOpts"><div class="mt-row"><span class="lab">Show</span>${btn('mode','Whole numbers',{v:'int',sel:S.mode==='int'})}${btn('mode','Fractions',{v:'frac',sel:S.mode==='frac'})}${btn('mode','Decimals',{v:'dec',sel:S.mode==='dec'})}</div>
     <div class="mt-row"><span class="lab">${S.mode==='frac'?'Pieces in one whole':'Zoom'}</span>${S.mode==='frac'?DEN.map(d=>btn('den',d,{v:d,sel:S.den===d,alt:d+' pieces in one whole'})).join(''):btn('zoom','🔍 In',{v:-1,off:S.mode==='int'?S.zi===0:S.zi===DEC.length-1,alt:'Zoom in'})+btn('zoom','🔍 Out',{v:1,off:S.mode==='int'?S.zi===INT.length-1:S.zi===0,alt:'Zoom out'})+`<span class="lab">each mark = ${S.mode==='dec'?unit():fmt(unit())}</span>`}
      </div></div>
     <svg class="mt-svg" id="mtLine" viewBox="0 0 640 146" role="img" aria-label="Number line from ${lab(S.lo)} to ${lab(S.lo+n)}"><line x1="14" y1="100" x2="626" y2="100" stroke="#eef4fb" stroke-width="3"/><path d="M8 100 l10 -6 v12z M632 100 l-10 -6 v12z" fill="#eef4fb"/>${tk}${jm}${pts}</svg>
     <div class="mt-row"><span class="lab">Jump</span>${btn('size','−',{v:-1,off:S.size<=1,alt:'Smaller jump'})}<b style="min-width:2.4em;text-align:center">${lab(S.size)}</b>${btn('size','+',{v:1,off:S.size>=10,alt:'Bigger jump'})}${btn('jump','◀ Jump back',{v:-1})}${btn('jump','Jump on ▶',{v:1})}${btn('undo','Undo',{off:!S.pts.length})}${btn('clear','Clear',{off:!S.pts.length&&!S.jumps.length})}</div>
     <div class="mt-row"><span class="lab">Slide</span>${btn('pan','◀',{v:-1,off:!C.neg&&S.lo<=0,alt:'Slide left'})}${btn('pan','▶',{v:1,alt:'Slide right'})}<button class="mt-b mt-optbtn${S.opt?' sel':''}" data-t="opt" aria-expanded="${!!S.opt}" aria-controls="mtOpts">⚙︎ Options</button></div>
     <div class="mt-out" id="mtOut">${lj?`Start at ${lab(lj[0])}, jump ${lj[1]>lj[0]?'on':'back'} ${lab(Math.abs(lj[1]-lj[0]))}, land on ${lab(lj[1])}.`:S.pts.length?`Point${S.pts.length>1?'s':''} at ${S.pts.map(lab).join(', ')}.`:'Tap the line to place a point. Then try a jump.'}${last!=null&&S.mode==='frac'&&last%S.den?` (${lab(last)} = ${fmt(val(last))})`:''}</div></div>`};
  const draw=tool(el,html,(t,b)=>{const v=+b.dataset.v;
    if(t==='opt')S.opt=!S.opt;
    else if(t==='mode'){S.mode=b.dataset.v;S.zi=0;reset()}
    else if(t==='den'){S.den=v;reset()}
    else if(t==='zoom'){S.zi=Math.max(0,Math.min((S.mode==='int'?INT:DEC).length-1,S.zi+(S.mode==='int'?v:-v)));reset()}
    else if(t==='pan'){S.lo+=v*N()/2;if(!C.neg)S.lo=Math.max(0,S.lo)}
    else if(t==='size')S.size=Math.max(1,Math.min(10,S.size+v));
    else if(t==='jump'){const from=S.pts.length?S.pts[S.pts.length-1]:S.lo+(v>0?0:N()),to=Math.max(S.lo,Math.min(S.lo+N(),from+v*S.size));if(to!==from){if(!S.pts.length)S.pts.push(from);S.jumps.push([from,to]);S.pts.push(to)}}
    else if(t==='undo'){const k=S.pts.pop();const j=S.jumps[S.jumps.length-1];if(j&&j[1]===k)S.jumps.pop()}
    else if(t==='clear'){S.pts=[];S.jumps=[]}});
  el.onpointerdown=e=>{const svg=e.target.closest&&e.target.closest('#mtLine');if(!svg)return;const p=svgPt(svg,e),k=Math.round((p.x-30)*N()/580)+S.lo;if(k<S.lo||k>S.lo+N())return;
    const i=S.pts.indexOf(k);if(i>=0){S.pts.splice(i,1);S.jumps=S.jumps.filter(j=>j[0]!==k&&j[1]!==k)}else S.pts.push(k);draw()};
  return{get:()=>({tool:'line',mode:S.mode,unit:unit(),lo:val(S.lo),hi:val(S.lo+N()),points:S.pts.map(val),jumps:S.jumps.map(j=>[val(j[0]),val(j[1])]),labels:S.pts.map(lab)})}}

function blocksTool(el){
  const K=['th','h','t','o'],NM={th:['thousand','thousands',1000],h:['hundred','hundreds',100],t:['ten','tens',10],o:['one','ones',1]},COL={th:'#c58cff',h:'#6fa8ff',t:'#35c2b4',o:'#ffc83d'};
  const S={th:0,h:1,t:2,o:3};
  const piece=(k,i)=>{const x0=K.indexOf(k)*160+10;
    if(k==='o'){const c=i%8,r=Math.floor(i/8);return`<rect x="${x0+c*17}" y="${40+r*17}" width="14" height="14" rx="2" fill="${COL.o}"/>`}
    if(k==='t'){const c=i%10,r=Math.floor(i/10);return`<rect x="${x0+c*14}" y="${40+r*86}" width="11" height="80" rx="2" fill="${COL.t}"/>${Array.from({length:9},(_,j)=>`<line x1="${x0+c*14}" x2="${x0+c*14+11}" y1="${48+r*86+j*8}" y2="${48+r*86+j*8}" stroke="#0a1016" stroke-width="1"/>`).join('')}`}
    if(k==='h'){const c=i%3,r=Math.floor(i/3);return`<g transform="translate(${x0+c*48} ${40+r*48})"><rect width="44" height="44" rx="2" fill="${COL.h}"/><path d="${Array.from({length:9},(_,j)=>`M${4.4*(j+1)} 0V44M0 ${4.4*(j+1)}H44`).join('')}" stroke="#0a1016" stroke-width=".7"/></g>`}
    const c=i%3,r=Math.floor(i/3);return`<g transform="translate(${x0+c*48} ${48+r*52})"><path d="M0 0 l8 -8 h36 v36 l-8 8z" fill="#8a5fc0"/><rect width="36" height="36" rx="2" fill="${COL.th}"/><path d="M12 0V36M24 0V36M0 12H36M0 24H36" stroke="#0a1016" stroke-width=".8"/></g>`};
  const total=()=>S.th*1000+S.h*100+S.t*10+S.o;
  const html=()=>`<div class="mt-tool" data-tool="blocks">
    <svg class="mt-svg" id="mtBlocks" viewBox="0 0 640 230" role="img" aria-label="Place-value mat showing ${fmt(total())}">${K.map((k,i)=>`<rect x="${i*160+2}" y="2" width="156" height="226" rx="10" fill="none" stroke="#2c4760" stroke-width="2"/><text x="${i*160+80}" y="24" font-size="15" font-weight="800" text-anchor="middle" style="fill:${COL[k]}">${NM[k][1][0].toUpperCase()+NM[k][1].slice(1)}: ${S[k]}</text>${Array.from({length:S[k]},(_,j)=>piece(k,j)).join('')}`).join('')}</svg>
    <div class="mt-row" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr))">${K.map(k=>`<span style="display:flex;gap:4px;justify-content:center">${btn('sub','−',{v:k,off:!S[k],alt:'Take away one '+NM[k][0]})}${btn('add','+',{v:k,off:S[k]>=(k==='o'?24:k==='t'?20:9),alt:'Add one '+NM[k][0]})}</span>`).join('')}</div>
    <div class="mt-row">${btn('regroup','Regroup 10 for 1',{off:!(S.o>=10||S.t>=10||(S.h>=10&&S.th<9))})}${btn('break','Break a ten',{v:'t',off:!S.t||S.o>14})}${btn('break','Break a hundred',{v:'h',off:!S.h||S.t>10})}${btn('break','Break a thousand',{v:'th',off:!S.th||S.h>2})}${btn('clear','Clear',{off:!total()})}</div>
    <div class="mt-out" id="mtOut">${K.filter(k=>S[k]).map(k=>S[k]+' '+NM[k][S[k]===1?0:1]).join(' + ')||'0'} = ${fmt(total())}${S.o>=10||S.t>=10||S.h>=10?' · 10 or more in one place: you can regroup.':''}</div></div>`;
  tool(el,html,(t,b)=>{const k=b.dataset.v;
    if(t==='add')S[k]++;else if(t==='sub')S[k]=Math.max(0,S[k]-1);
    else if(t==='regroup'){if(S.o>=10){S.o-=10;S.t++}else if(S.t>=10){S.t-=10;S.h++}else if(S.h>=10){S.h-=10;S.th++}}
    else if(t==='break'){const dn={th:'h',h:'t',t:'o'}[k];if(S[k]&&S[dn]+10<=({h:12,t:20,o:24})[dn]){S[k]--;S[dn]+=10}}
    else if(t==='clear'){S.th=S.h=S.t=S.o=0}});
  return{get:()=>({tool:'blocks',th:S.th,h:S.h,t:S.t,o:S.o,total:total()})}}

function barsTool(el){
  const DEN=[2,3,4,5,6,8,10,12],COL=['#6fa8ff','#35c2b4','#ffc83d','#ff8fa3','#c58cff'];
  const S={rows:[{d:2,on:[true,false]},{d:4,on:[true,true,false,false]}]};
  const cnt=r=>r.on.filter(Boolean).length;
  const cmp=()=>{const r=S.rows.filter(x=>cnt(x)>0);if(r.length<2)return S.rows.length?'Tap pieces to shade them. Shade two rows to compare.':'Add a row to start.';const a=r[0],b=r[1],x=cnt(a)*b.d,y=cnt(b)*a.d;
    return`${cnt(a)}/${a.d} ${x===y?'=':x>y?'>':'<'} ${cnt(b)}/${b.d}${x===y?' (the same amount)':''}`};
  const html=()=>{const H=44,rows=S.rows.map((r,i)=>{const w=580/r.d;return r.on.map((on,j)=>`<rect data-row="${i}" data-j="${j}" x="${50+j*w}" y="${52+i*H}" width="${w}" height="${H-8}" fill="${on?COL[i%5]:'#0b141c'}" stroke="#a8bccf" stroke-width="2" style="cursor:pointer"/><text x="${50+j*w+w/2}" y="${52+i*H+23}" font-size="${r.d>8?10:13}" text-anchor="middle" pointer-events="none" style="fill:${on?'#10131a':'#a8bccf'}">1/${r.d}</text>`).join('')+`<text x="44" y="${52+i*H+23}" font-size="15" font-weight="800" text-anchor="end">${cnt(r)}/${r.d}</text>`}).join('');
    return`<div class="mt-tool" data-tool="bars"><div class="mt-row"><span class="lab">Add a row of</span>${DEN.map(d=>btn('add',d===2?'halves':d===3?'thirds':d===4?'fourths':d+'ths',{v:d,off:S.rows.length>=5})).join('')}</div>
     <svg class="mt-svg" id="mtBars" viewBox="0 0 640 ${60+S.rows.length*H}" role="img" aria-label="Fraction bars"><rect x="50" y="8" width="580" height="36" fill="#eef4fb" stroke="#a8bccf" stroke-width="2"/><text x="340" y="32" font-size="15" font-weight="800" text-anchor="middle" style="fill:#10131a">1 whole</text><text x="44" y="32" font-size="15" font-weight="800" text-anchor="end">1</text>${rows}</svg>
     <div class="mt-row">${btn('pop','Take off the last row',{off:!S.rows.length})}${btn('clear','Clear shading',{off:!S.rows.some(cnt)})}</div><div class="mt-out" id="mtOut">${cmp()}</div></div>`};
  const draw=tool(el,html,(t,b)=>{if(t==='add'&&S.rows.length<5)S.rows.push({d:+b.dataset.v,on:Array(+b.dataset.v).fill(false)});else if(t==='pop')S.rows.pop();else if(t==='clear')S.rows.forEach(r=>r.on.fill(false))});
  el.onpointerdown=e=>{const r=e.target.closest&&e.target.closest('[data-row]');if(!r)return;const row=S.rows[+r.dataset.row];if(!row)return;row.on[+r.dataset.j]=!row.on[+r.dataset.j];draw()};
  return{get:()=>({tool:'bars',rows:S.rows.map(r=>({d:r.d,n:cnt(r)})),says:cmp()})}}

function tilesTool(el){
  const KIND={x:{w:28,h:76,c:'#5fd17a',l:'x',s:1,v:'x'},'-x':{w:28,h:76,c:'#ff5a5f',l:'−x',s:-1,v:'x'},'1':{w:28,h:28,c:'#ffc83d',l:'1',s:1,v:'1'},'-1':{w:28,h:28,c:'#ff5a5f',l:'−1',s:-1,v:'1'}};
  const S={tiles:[],side:'L',sel:-1,n:0,eq:true};let drag=null;
  const sideOf=t=>!S.eq||t.x+14<320?'L':'R';
  const spot=(side,k)=>{const mine=S.tiles.filter(t=>sideOf(t)===side&&KIND[t.t].v===KIND[k].v).length,per=S.eq?8:17,x0=side==='L'?14:334;
    return KIND[k].v==='x'?{x:x0+(mine%per)*34,y:36+Math.floor(mine/per)*82}:{x:x0+(mine%per)*34,y:204+Math.floor(mine/per)*34}};
  const count=side=>{const c={x:0,u:0,zx:0,zu:0};const px=S.tiles.filter(t=>sideOf(t)===side);const n=k=>px.filter(t=>t.t===k).length;
    c.x=n('x')-n('-x');c.u=n('1')-n('-1');c.zx=Math.min(n('x'),n('-x'));c.zu=Math.min(n('1'),n('-1'));c.any=px.length;return c};
  const expr=c=>{if(!c.any)return'(empty)';const p=[];if(c.x)p.push((c.x===1?'':c.x===-1?'−':neg(c.x))+'x');if(c.u)p.push(p.length?(c.u<0?'− '+(-c.u):'+ '+c.u):neg(c.u));return p.length?p.join(' '):'0'};
  const says=()=>{const L=count('L'),R=count('R'),z=L.zx+L.zu+R.zx+R.zu;if(!S.tiles.length)return'Add tiles to build '+(S.eq?'each side of your equation.':'your expression.');return(S.eq?`${expr(L)}  =  ${expr(R)}`:expr(L))+(z?` · ${z} zero pair${z>1?'s':''} to take out`:'')};
  const html=()=>`<div class="mt-tool" data-tool="tiles"><div class="mt-row"><span class="lab">Add</span>${Object.keys(KIND).map(k=>`<button class="mt-b" data-t="add" data-v="${k}" aria-label="Add a ${KIND[k].l} tile"><span style="display:inline-block;vertical-align:middle;width:${KIND[k].v==='x'?14:18}px;height:${KIND[k].v==='x'?30:18}px;border-radius:3px;background:${KIND[k].c};margin-right:6px"></span>${KIND[k].l}</button>`).join('')}
     ${S.eq?`<span class="lab">to the</span>${btn('side','left side',{v:'L',sel:S.side==='L'})}${btn('side','right side',{v:'R',sel:S.side==='R'})}`:''}</div>
    <svg class="mt-svg" id="mtTiles" viewBox="0 0 640 300" role="img" aria-label="Algebra tile mat: ${esc(says())}">${S.eq?`<line x1="320" y1="6" x2="320" y2="294" stroke="#a8bccf" stroke-width="3" stroke-dasharray="8 6"/><text x="320" y="24" font-size="22" font-weight="800" text-anchor="middle" style="fill:#ffc83d;paint-order:stroke;stroke:#0a1016;stroke-width:8px">=</text><text x="160" y="22" font-size="13" text-anchor="middle" style="fill:#a8bccf">left side</text><text x="480" y="22" font-size="13" text-anchor="middle" style="fill:#a8bccf">right side</text>`:''}
     ${S.tiles.map((t,i)=>{const k=KIND[t.t];return`<g class="mt-tile${S.sel===t.id?' sel':''}" data-id="${t.id}" transform="translate(${t.x} ${t.y})"><rect width="${k.w}" height="${k.h}" rx="4" fill="${k.c}" stroke="#0a1016" stroke-width="2"/><text x="${k.w/2}" y="${k.h/2+5}" font-size="14" font-weight="800" text-anchor="middle" pointer-events="none" style="fill:#10131a">${k.l}</text></g>`}).join('')}</svg>
    <div class="mt-row">${btn('zero','Take out zero pairs',{off:!['L','R'].some(s=>{const c=count(s);return c.zx+c.zu})})}${btn('flip','Flip the picked tile',{off:S.sel<0})}${btn('remove','Remove the picked tile',{off:S.sel<0})}${btn('mat',S.eq?'One side only':'Two sides (equation)')}${btn('clear','Clear',{off:!S.tiles.length})}</div>
    <div class="mt-out" id="mtOut">${esc(says())}</div><p style="margin:6px 0 0;font-size:14px;color:var(--dim,#a8bccf)">Drag a tile to move it. Tap a tile to pick it. A green x and a red −x make zero, and so do 1 and −1.</p></div>`;
  const draw=tool(el,html,(t,b)=>{
    if(t==='add'&&S.tiles.length<60){const k=b.dataset.v,p=spot(S.eq?S.side:'L',k);S.tiles.push({id:++S.n,t:k,x:p.x,y:p.y})}
    else if(t==='side')S.side=b.dataset.v;
    else if(t==='mat'){S.eq=!S.eq;S.side='L'}
    else if(t==='clear'){S.tiles=[];S.sel=-1}
    else if(t==='flip'){const x=S.tiles.find(z=>z.id===S.sel);if(x)x.t=x.t[0]==='-'?x.t.slice(1):'-'+x.t}
    else if(t==='remove'){S.tiles=S.tiles.filter(z=>z.id!==S.sel);S.sel=-1}
    else if(t==='zero'){['L','R'].forEach(s=>{[['x','-x'],['1','-1']].forEach(([a,b2])=>{for(;;){const p=S.tiles.find(z=>z.t===a&&sideOf(z)===s),q=S.tiles.find(z=>z.t===b2&&sideOf(z)===s);if(!p||!q)break;S.tiles=S.tiles.filter(z=>z!==p&&z!==q)}})});S.sel=-1}});
  el.onpointerdown=e=>{const g=e.target.closest&&e.target.closest('.mt-tile');if(!g)return;const svg=g.ownerSVGElement,t=S.tiles.find(z=>z.id===+g.dataset.id);if(!t)return;const p=svgPt(svg,e);
    drag={t,dx:p.x-t.x,dy:p.y-t.y,moved:false,g,svg,sx:p.x,sy:p.y};try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()};
  el.onpointermove=e=>{if(!drag)return;const p=svgPt(drag.svg,e),k=KIND[drag.t.t];if(Math.abs(p.x-drag.sx)+Math.abs(p.y-drag.sy)>4)drag.moved=true;
    drag.t.x=Math.max(2,Math.min(638-k.w,p.x-drag.dx));drag.t.y=Math.max(28,Math.min(298-k.h,p.y-drag.dy));drag.g.setAttribute('transform',`translate(${drag.t.x} ${drag.t.y})`)};
  el.onpointerup=el.onpointercancel=e=>{if(!drag)return;const d=drag;drag=null;if(!d.moved)S.sel=S.sel===d.t.id?-1:d.t.id;draw()};
  return{get:()=>{const L=count('L'),R=count('R');return{tool:'tiles',n:S.tiles.length,left:{x:L.x,u:L.u},right:{x:R.x,u:R.u},zero:L.zx+L.zu+R.zx+R.zu,says:says(),eq:S.eq,tiles:S.tiles.map(t=>({id:t.id,t:t.t,x:Math.round(t.x),y:Math.round(t.y)}))}}}}

function graphTool(el){
  const Q4=C.quad===4,S={pts:[],join:false,line:false};
  const lo=Q4?-10:0,hi=10,cell=Q4?16:30,m=Q4?20:36,size=m+(hi-lo)*cell+(Q4?20:14);
  const X=x=>m+(x-lo)*cell,Y=y=>size-m-(y-lo)*cell+(Q4?0:0);
  const nm=i=>String.fromCharCode(65+i%26),pt=p=>`(${neg(p[0])}, ${neg(p[1])})`;
  const quad=p=>!p[0]||!p[1]?(p[0]||p[1]?'on an axis':'the origin'):'Quadrant '+(p[0]>0?(p[1]>0?'I':'IV'):(p[1]>0?'II':'III'));
  const says=()=>{if(!S.pts.length)return'Tap the grid to plot a point. Go across first (x), then up or down (y).';const p=S.pts[S.pts.length-1];let s=`${S.pts.map((q,i)=>nm(i)+' '+pt(q)).join(' · ')}`;
    if(Q4)s+=` · ${nm(S.pts.length-1)} is ${quad(p).startsWith('Q')?'in ':''}${quad(p)}`;
    if(S.pts.length>1){const a=S.pts[0],b=S.pts[1],dx=b[0]-a[0],dy=b[1]-a[1];s+=` · A to B: ${dx?(dx>0?'right ':'left ')+Math.abs(dx):''}${dx&&dy?', ':''}${dy?(dy>0?'up ':'down ')+Math.abs(dy):''}`}return s};
  const html=()=>{let g='';for(let v=lo;v<=hi;v++){const ax=v===0;g+=`<line x1="${X(v)}" y1="${Y(lo)}" x2="${X(v)}" y2="${Y(hi)}" stroke="${ax?'#eef4fb':'#2c4760'}" stroke-width="${ax?2.5:1}"/><line x1="${X(lo)}" y1="${Y(v)}" x2="${X(hi)}" y2="${Y(v)}" stroke="${ax?'#eef4fb':'#2c4760'}" stroke-width="${ax?2.5:1}"/>`;
      if(!Q4||v%2===0){if(v||!Q4)g+=`<text x="${X(v)}" y="${Y(0)+14}" font-size="10" text-anchor="middle">${neg(v)}</text>`;if(v)g+=`<text x="${X(0)-5}" y="${Y(v)+4}" font-size="10" text-anchor="end">${neg(v)}</text>`}}
    let ln='';if(S.line&&S.pts.length>1){const a=S.pts[0],b=S.pts[1],dx=b[0]-a[0],dy=b[1]-a[1];if(dx||dy){const T=40;ln=`<line x1="${X(a[0]-dx*T)}" y1="${Y(a[1]-dy*T)}" x2="${X(a[0]+dx*T)}" y2="${Y(a[1]+dy*T)}" stroke="#ff8fa3" stroke-width="2.5" clip-path="url(#mtClip)"/>`}}
    const join=S.join&&S.pts.length>1?`<polyline points="${S.pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="none" stroke="#35c2b4" stroke-width="3"/>`:'';
    return`<div class="mt-tool" data-tool="graph"><svg class="mt-svg" id="mtGraph" viewBox="0 0 ${size} ${size}" style="max-width:${Q4?460:420}px;margin:0 auto" role="img" aria-label="Coordinate grid, ${Q4?'four quadrants':'quadrant one'}"><defs><clipPath id="mtClip"><rect x="${X(lo)}" y="${Y(hi)}" width="${(hi-lo)*cell}" height="${(hi-lo)*cell}"/></clipPath></defs>${g}
      <text x="${X(hi)+4}" y="${Y(0)-6}" font-size="13" font-weight="800" text-anchor="end">x</text><text x="${X(0)+8}" y="${Y(hi)+4}" font-size="13" font-weight="800">y</text>${ln}${join}
      ${S.pts.map((p,i)=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="#ffc83d" stroke="#1a1200" stroke-width="2"/><text x="${X(p[0])+(p[0]>=hi-1?-9:9)}" y="${Y(p[1])-8}" font-size="13" font-weight="800" text-anchor="${p[0]>=hi-1?'end':'start'}" style="fill:#ffc83d;paint-order:stroke;stroke:#0a1016;stroke-width:4px">${nm(i)}</text>`).join('')}</svg>
     <div class="mt-row">${btn('join','Connect the dots',{sel:S.join})}${btn('line','Line through A and B',{sel:S.line})}${btn('undo','Undo',{off:!S.pts.length})}${btn('clear','Clear',{off:!S.pts.length})}</div><div class="mt-out" id="mtOut">${esc(says())}</div></div>`};
  const draw=tool(el,html,t=>{if(t==='join')S.join=!S.join;else if(t==='line')S.line=!S.line;else if(t==='undo')S.pts.pop();else if(t==='clear')S.pts=[]});
  el.onpointerdown=e=>{const svg=e.target.closest&&e.target.closest('#mtGraph');if(!svg)return;const p=svgPt(svg,e),x=Math.round((p.x-m)/cell)+lo,y=Math.round((size-m-p.y)/cell)+lo;if(x<lo||x>hi||y<lo||y>hi)return;
    const i=S.pts.findIndex(q=>q[0]===x&&q[1]===y);if(i>=0)S.pts.splice(i,1);else if(S.pts.length<12)S.pts.push([x,y]);draw()};
  return{get:()=>({tool:'graph',quad:Q4?4:1,points:S.pts.map(p=>p.slice()),join:S.join,line:S.line,says:says()})}}

function ratioTool(el){
  const S={a:2,b:3,u:1};
  const step=(k,lab)=>`<span style="display:inline-flex;gap:4px;align-items:center"><span class="lab">${lab}</span>${btn('dec','−',{v:k,off:S[k]<=1,alt:lab+' down'})}<b style="min-width:1.8em;text-align:center;font-size:19px">${S[k]}</b>${btn('inc','+',{v:k,off:S[k]>=(k==='u'?20:10),alt:lab+' up'})}</span>`;
  const html=()=>{const w=Math.min(52,560/Math.max(S.a,S.b)),tape=(n,y,c)=>Array.from({length:n},(_,i)=>`<rect x="${70+i*w}" y="${y}" width="${w}" height="38" fill="${c}" stroke="#0a1016" stroke-width="2"/><text x="${70+i*w+w/2}" y="${y+25}" font-size="14" font-weight="800" text-anchor="middle" style="fill:#10131a">${S.u}</text>`).join('');
    return`<div class="mt-tool" data-tool="ratio"><div class="mt-row">${step('a','First')}${step('b','Second')}${step('u','One box is worth')}</div>
     <svg class="mt-svg" id="mtRatio" viewBox="0 0 640 112" role="img" aria-label="Tape diagram for ${S.a} to ${S.b}"><text x="62" y="35" font-size="14" font-weight="800" text-anchor="end">First</text>${tape(S.a,10,'#ff8fa3')}<text x="62" y="87" font-size="14" font-weight="800" text-anchor="end">Second</text>${tape(S.b,62,'#7bdff2')}</svg>
     <div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:16px;margin-top:6px" id="mtRatioTable"><tbody><tr><th style="text-align:left;padding:4px 8px">First</th>${[1,2,3,4,5,6].map(k=>`<td style="border:2px solid var(--line,#2c4760);padding:4px 6px;text-align:center${k===S.u?';background:#3a2f0c':''}">${S.a*k}</td>`).join('')}</tr><tr><th style="text-align:left;padding:4px 8px">Second</th>${[1,2,3,4,5,6].map(k=>`<td style="border:2px solid var(--line,#2c4760);padding:4px 6px;text-align:center${k===S.u?';background:#3a2f0c':''}">${S.b*k}</td>`).join('')}</tr></tbody></table></div>
     <div class="mt-out" id="mtOut">${S.a} : ${S.b}${S.u>1?` = ${S.a*S.u} : ${S.b*S.u}`:''} · ${S.a+S.b} boxes in all${S.u>1?`, worth ${(S.a+S.b)*S.u}`:''}. Every column of the table is the same ratio.</div></div>`};
  tool(el,html,(t,b)=>{const k=b.dataset.v;if(t==='inc')S[k]=Math.min(k==='u'?20:10,S[k]+1);else if(t==='dec')S[k]=Math.max(1,S[k]-1)});
  return{get:()=>({tool:'ratio',a:S.a,b:S.b,u:S.u,first:S.a*S.u,second:S.b*S.u,total:(S.a+S.b)*S.u})}}
const MAKE={line:lineTool,blocks:blocksTool,bars:barsTool,tiles:tilesTool,graph:graphTool,ratio:ratioTool};

let D=null,CUR=null; // D = the open dock {kind, el}; CUR = the tool object whose state() tests read
function close(){if(D&&D.el&&D.el.parentNode)D.el.parentNode.removeChild(D.el);if(D&&D.ro)try{D.ro.disconnect()}catch(e){}D=null;CUR=null;document.body.classList.remove('mt-on','mt-tall','mt-min');
  document.querySelectorAll('[data-mt]').forEach(b=>b.classList.remove('sel'))}
function dock(kind,title){close();css();const el=document.createElement('div');el.id='mtDock';el.dataset.kind=kind;el.setAttribute('role','dialog');el.setAttribute('aria-label',title);
  try{if(window.innerWidth<900)el.setAttribute('data-padscope','1')}catch(e){}
  document.body.appendChild(el);document.body.classList.add('mt-on');document.body.classList.toggle('mt-tall',kind==='tools');D={kind,el};
  document.querySelectorAll(`[data-mt="${kind==='pad'?'pad':'tools'}"]`).forEach(b=>b.classList.add('sel'));
  try{const q=qEl();if(q&&window.innerWidth<900)setTimeout(()=>{try{(q.closest('.qbox,.as-card')||q).scrollIntoView({block:'start'})}catch(e){}},30)}catch(e){}
  return el}
function qEl(){return document.querySelector('#asOwnQ')||document.querySelector('#asQ')||document.querySelector('#qText')||document.querySelector('[data-mtq]')}
function qText(){const q=qEl();return q?String(q.textContent||'').replace(/\s+/g,' ').trim().slice(0,240):''}
const qStrip=()=>`<div class="mt-qrow"><div class="mt-q" id="mtQ" aria-label="The question">${esc(qText())}</div><button class="mt-b mt-fold" data-mtfold="1" aria-expanded="true" aria-label="Fold this down to see the whole question">🔽 Hide</button></div>`;
const foldBtn=()=>`<button class="mt-b mt-unfold" data-mtfold="1" aria-expanded="false">🔼 Back to the ${D&&D.kind==='pad'?'scratch pad':'tool'}</button>`;
function fold(){if(!D)return;const m=!D.el.classList.contains('mt-min');D.el.classList.toggle('mt-min',m);document.body.classList.toggle('mt-min',m)}
const PEN=['#ffffff','#ffc83d','#7bdff2'];
function pad(){const el=dock('pad','Scratch pad');const P={mode:'pen',col:PEN[0],strokes:0,down:false};
  el.innerHTML=`<div class="mt-head"><b>✏️<span class="mt-long"> Scratch pad</span></b>${PEN.map((c,i)=>`<button class="mt-b mt-hide${i?'':' sel'}" data-pad="col" data-c="${c}" title="${['White','Yellow','Blue'][i]} pen" aria-label="${['White','Yellow','Blue'][i]} pen"><i class="mt-dot" style="background:${c}"></i></button>`).join('')}
    <button class="mt-b mt-hide" data-pad="erase" aria-label="Eraser">🧽<span class="mt-long"> Eraser</span></button><button class="mt-b mt-hide" data-pad="clear">Clear</button>${foldBtn()}<button class="mt-b x" data-pad="close" aria-label="Close the scratch pad">✕</button></div>${qStrip()}
   <div class="mt-body" style="padding:0;overflow:hidden"><canvas class="mt-pad" id="mtPad" aria-label="Scratch pad: draw here"></canvas></div>`;
  const cv=el.querySelector('#mtPad'),ctx=cv.getContext('2d');
  const fit=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(cv.width===w&&cv.height===h)return;
    let keep=null;if(P.strokes&&cv.width>1){keep=document.createElement('canvas');keep.width=cv.width;keep.height=cv.height;keep.getContext('2d').drawImage(cv,0,0)}
    cv.width=w;cv.height=h;if(keep)ctx.drawImage(keep,0,0);P.dpr=dpr};
  fit();if(window.ResizeObserver){D.ro=new ResizeObserver(fit);D.ro.observe(cv)}
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*P.dpr,(e.clientY-r.top)*P.dpr]};
  const style=e=>{const er=P.mode==='erase';ctx.globalCompositeOperation=er?'destination-out':'source-over';ctx.strokeStyle=ctx.fillStyle=er?'#000':P.col;ctx.lineCap=ctx.lineJoin='round';
    ctx.lineWidth=(er?26:e.pointerType==='pen'&&e.pressure?1.5+e.pressure*4:3.2)*P.dpr};
  cv.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}P.down=true;P.last=at(e);style(e);ctx.beginPath();ctx.arc(P.last[0],P.last[1],ctx.lineWidth/2,0,7);ctx.fill();P.strokes++});
  cv.addEventListener('pointermove',e=>{if(!P.down)return;e.preventDefault();const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];(evs.length?evs:[e]).forEach(ev=>{const p=at(ev);style(ev);ctx.beginPath();ctx.moveTo(P.last[0],P.last[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();P.last=p})});
  const up=()=>{P.down=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pad]');if(!b)return;const a=b.dataset.pad;
    if(a==='close')return close();
    if(a==='clear'){ctx.clearRect(0,0,cv.width,cv.height);P.strokes=0;return}
    P.mode=a==='erase'?'erase':'pen';if(a==='col')P.col=b.dataset.c;
    el.querySelectorAll('[data-pad="col"],[data-pad="erase"]').forEach(x=>x.classList.toggle('sel',P.mode==='erase'?x.dataset.pad==='erase':x.dataset.c===P.col))});
  CUR={get:()=>({tool:'pad',mode:P.mode,color:P.col,strokes:P.strokes,ink:(()=>{try{const d=ctx.getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n}catch(e){return-1}})()})};
  return true}
let LAST=null;
function open(id){if(!C.tools.includes(id))id=LAST&&C.tools.includes(LAST)?LAST:C.tools[0];if(!id)return false;LAST=id;const el=dock('tools',C.title);
  el.innerHTML=`<div class="mt-head"><b>🧰 ${esc(C.title)}</b>${foldBtn()}<button class="mt-b mt-fold" data-mtfold="1" aria-expanded="true" aria-label="Fold this down to see the whole question">🔽 Hide</button><button class="mt-b x" data-mtclose="1" aria-label="Close the tools">✕ Close</button></div>${qStrip()}
   <div class="mt-tabs" role="tablist">${C.tools.map(t=>`<button class="mt-b${t===id?' sel':''}" role="tab" aria-selected="${t===id}" data-mtopen="${t}" aria-label="${NAME[t][0]}">${NAME[t][1]} <span class="mt-long">${NAME[t][0]}</span><span class="mt-short">${NAME[t][2]}</span></button>`).join('')}</div><div class="mt-body" id="mtBody"></div>`;
  CUR=MAKE[id](el.querySelector('#mtBody'));return true}
function page(root,id){if(!root)return;css();close();id=C.tools.includes(id)?id:(LAST&&C.tools.includes(LAST)?LAST:C.tools[0]);LAST=id;
  root.innerHTML=`<div class="mt-page" id="mtPage"><h2>🧰 ${esc(C.title)}</h2><p class="dim" style="margin:6px 0 0">${esc(C.sub)}</p>
   <div class="mt-cards">${C.tools.map(t=>`<button class="mt-card${t===id?' sel':''}" data-mtpage="${t}" aria-pressed="${t===id}"><b>${NAME[t][1]} ${NAME[t][0]}</b><small>${ABOUT[t]}</small></button>`).join('')}</div>
   <div class="mt-stage"><h3 style="margin:0 0 8px;font-size:22px">${NAME[id][1]} ${NAME[id][0]}</h3><div id="mtStage"></div></div></div>`;
  CUR=MAKE[id](root.querySelector('#mtStage'))}
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
  const b=t.closest('[data-mt]');if(b){const a=b.dataset.mt;if(a==='pad'){if(D&&D.kind==='pad')close();else pad()}else if(a==='tools'){if(D&&D.kind==='tools')close();else open(b.dataset.tool||'')}return}
  if(t.closest('[data-mtclose]'))return close();
  if(t.closest('[data-mtfold]'))return fold();
  const o=t.closest('[data-mtopen]');if(o)return void open(o.dataset.mtopen);
  const p=t.closest('[data-mtpage]');if(p){const r=p.closest('#mtPage');if(r&&r.parentNode)page(r.parentNode,p.dataset.mtpage)}});
window.addEventListener('keydown',e=>{if(!D)return;if(e.key==='Escape'){close();return}if(D.el.contains(document.activeElement)&&/^[1-4]$|^Enter$/.test(e.key)&&document.activeElement.tagName!=='BUTTON')e.stopPropagation();
  else if(D.el.contains(document.activeElement)&&/^[1-4]$/.test(e.key))e.stopPropagation()},true);

window.HQ_TOOLS={init(o){C=Object.assign(C,o||{});C.tools=(C.tools||[]).filter(t=>MAKE[t]);return this},
  btns(mode){css();return`<button class="btn mt-open" data-mt="pad" aria-label="Scratch pad: draw your work">✏️ Scratch pad</button>${mode==='test'||!C.tools.length?'':`<button class="btn mt-open" data-mt="tools">🧰 Tools</button>`}`},
  wingChip(){return C.tools.length?`<button class="as-chip" data-view="tools"><b>🧰 ${esc(C.title)}</b><small>${C.tools.map(t=>NAME[t][0]).join(', ')}</small></button>`:''},
  pad,open,close,page,fold,names:NAME,get isOpen(){return D?D.kind:''},state(){return CUR?CUR.get():null},get set(){return C}};
})();
