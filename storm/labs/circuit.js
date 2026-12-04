(function(){
'use strict';
const PART={
  wire:{name:'Wire',cond:true},bulb:{name:'Bulb',cond:true,load:'light'},sw:{name:'Switch',cond:true},buzz:{name:'Buzzer',cond:true,load:'sound'},motor:{name:'Motor + fan',cond:true,load:'motion'},
  clip:{name:'Paper clip',cond:true,mat:'metal'},penny:{name:'Penny',cond:true,mat:'metal'},foil:{name:'Foil',cond:true,mat:'metal'},
  rubber:{name:'Rubber band',cond:false,mat:'rubber'},wood:{name:'Wood stick',cond:false,mat:'wood'},spoon:{name:'Plastic spoon',cond:false,mat:'plastic'}};
const SLOTS=[{x:400,y:100,h:true},{x:680,y:250,h:false},{x:400,y:400,h:true}];
const L=120,R=680,Tp=100,B=400;
window.HQ_LABS.circuit={mount(k){
  const ctx=k.ctx;const slot=[null,null,null],open=[false,false,false];let pick='wire',flow=0,t=0;
  const cond=new Set(),ins=new Set();let swSeen={off:false};
  function closed(){return slot.every((p,i)=>p&&PART[p].cond&&!(p==='sw'&&open[i]))}
  function gapText(){const i=slot.findIndex((p,i)=>!p||!PART[p].cond||(p==='sw'&&open[i]));const where=['top','right side','bottom'][i];const p=slot[i];
    return!p?`Open circuit: there is a gap on the ${where}.`:p==='sw'?`Open circuit: the switch on the ${where} is off.`:`Open circuit: the ${PART[p].name.toLowerCase()} on the ${where} is an insulator, so electricity can't pass.`}
  function check(){
    const c=closed(),loads=slot.filter(p=>p&&PART[p].load);
    // a test material that completes the loop is a conductor; one that is the only thing breaking a loop is an insulator
    slot.forEach((p,i)=>{if(!p||!PART[p].mat)return;const others=slot.every((q,j)=>j===i||(q&&PART[q].cond&&!(q==='sw'&&open[j])));if(!others)return;
      if(PART[p].cond)cond.add(p);else ins.add(p)});
    if(c&&slot.includes('bulb'))k.goal('light');
    if(cond.size>=2)k.goal('cond');if(ins.size>=2)k.goal('ins');
    if(c&&(slot.includes('buzz')||slot.includes('motor')))k.goal('change');
    const nb=slot.filter(p=>p==='bulb').length;
    if(c)k.say(`Closed circuit! Electricity flows from the battery through ${slot.map(p=>PART[p].name.toLowerCase()).join(', ')} and back. `+
      (loads.length?loads.map(p=>({light:nb>1?`${nb} bulbs share the energy, so each glows dimmer`:'The bulb changes electrical energy into light and heat',sound:'The buzzer changes electrical energy into sound',motion:'The motor changes electrical energy into motion'})[PART[p].load]).filter((v,i,a)=>a.indexOf(v)===i).join('. ')+'.':'Nothing uses the energy yet. Add a bulb, buzzer or motor.'));
    else k.say(gapText()+(slot.some(p=>p&&PART[p].mat&&!PART[p].cond)?' Rubber, wood and plastic are insulators.':''))}
  function place(i){if(pick==='remove'){slot[i]=null;open[i]=false}else if(pick==='sw'&&slot[i]==='sw'){open[i]=!open[i];swFlip(i)}else{slot[i]=pick;open[i]=false}check()}
  function swFlip(i){const otherOk=slot.every((q,j)=>j===i||(q&&PART[q].cond&&!(q==='sw'&&open[j])));if(!otherOk)return;if(open[i])swSeen.off=true;else if(swSeen.off)k.goal('switch')}
  const g1=k.group('Parts');const parts=['wire','bulb','sw','buzz','motor'],mats=['clip','penny','foil','rubber','wood','spoon'];
  const all=[];const sel=v=>{pick=v;all.forEach(b=>b.classList.toggle('sel',b.dataset.v===v))};
  parts.forEach(p=>{const b=k.button(g1,PART[p].name,()=>sel(p),'chip');b.dataset.v=p;all.push(b)});
  const g2=k.group('Test materials');mats.forEach(p=>{const b=k.button(g2,PART[p].name,()=>sel(p),'chip');b.dataset.v=p;all.push(b)});
  const g3=k.group('');const rb=k.button(g3,'✋ Remove a part',()=>sel('remove'),'chip');rb.dataset.v='remove';all.push(rb);
  k.button(g3,'🔀 Flip switches',()=>{slot.forEach((p,i)=>{if(p==='sw'){open[i]=!open[i];swFlip(i)}});check()});
  k.button(g3,'Clear',()=>{slot.fill(null);open.fill(false);check()});
  sel('wire');
  k.on('pointerdown',pt=>{let best=-1,bd=1e9;SLOTS.forEach((s,i)=>{const d=Math.hypot(pt.x-s.x,pt.y-s.y);if(d<bd){bd=d;best=i}});if(bd<90)place(best)});
  // path around the loop for the moving dots (clockwise from battery)
  const path=[[L,250],[L,Tp],[R,Tp],[R,B],[L,B],[L,250]];const seg=[];let len=0;for(let i=0;i<path.length-1;i++){const d=Math.hypot(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);seg.push(d);len+=d}
  function at(s){s=((s%len)+len)%len;for(let i=0;i<seg.length;i++){if(s<=seg[i]){const f=s/seg[i];return[path[i][0]+(path[i+1][0]-path[i][0])*f,path[i][1]+(path[i+1][1]-path[i][1])*f]}s-=seg[i]}return path[0]}
  function drawPart(p,s,i){const x=s.x,y=s.y;ctx.save();ctx.translate(x,y);if(!s.h)ctx.rotate(Math.PI/2);
    const c=closed(),nb=slot.filter(q=>q==='bulb').length;
    ctx.fillStyle='#0f1b26';ctx.fillRect(-62,-14,124,28); // cover the wire under the gap
    if(!p){ctx.strokeStyle='#ffc83d';ctx.setLineDash([6,6]);ctx.lineWidth=2;ctx.strokeRect(-56,-24,112,48);ctx.setLineDash([]);ctx.restore();
      ctx.fillStyle='#ffc83d';ctx.font='bold 14px system-ui';ctx.textAlign='center';if(s.h)ctx.fillText('tap to add',x,y<250?y+44:y-34);else ctx.fillText('tap to add',x-80,y+5);return}
    ctx.strokeStyle='#e0b25a';ctx.lineWidth=5;
    if(p==='wire'||PART[p].mat){ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(60,0);ctx.stroke();
      if(PART[p].mat){const col={metal:'#c9d3da',rubber:'#d65a5a',wood:'#b07a44',plastic:'#7fc7ff'}[PART[p].mat];ctx.fillStyle=col;ctx.fillRect(-34,-10,68,20);ctx.strokeStyle='#e0b25a';ctx.lineWidth=5;
        if(!PART[p].cond){ctx.fillStyle='#0f1b26';ctx.fillRect(-60,-3,26,6)}}}
    else if(p==='bulb'){ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(-18,0);ctx.moveTo(18,0);ctx.lineTo(60,0);ctx.stroke();
      const lit=c?1/nb:0;if(lit){const g=ctx.createRadialGradient(0,-8,2,0,-8,60*lit+10);g.addColorStop(0,'rgba(255,236,140,'+(0.9*lit+0.1)+')');g.addColorStop(1,'rgba(255,236,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,-8,70,0,7);ctx.fill()}
      ctx.fillStyle=lit?'#fff2a8':'#3a4a58';ctx.strokeStyle='#cfe3f5';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-10,16,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#8a96a3';ctx.fillRect(-9,4,18,10)}
    else if(p==='sw'){ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(-24,0);ctx.moveTo(24,0);ctx.lineTo(60,0);ctx.stroke();ctx.fillStyle='#e0b25a';ctx.beginPath();ctx.arc(-24,0,5,0,7);ctx.arc(24,0,5,0,7);ctx.fill();
      ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-24,0);open[i]?ctx.lineTo(16,-26):ctx.lineTo(24,0);ctx.stroke();ctx.fillStyle=open[i]?'#ff8a8d':'#7dffa1';ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.fillText(open[i]?'OFF':'ON',0,s.h?26:28)}
    else if(p==='buzz'){ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(-22,0);ctx.moveTo(22,0);ctx.lineTo(60,0);ctx.stroke();ctx.fillStyle='#2b2f36';ctx.beginPath();ctx.arc(0,0,22,0,7);ctx.fill();ctx.fillStyle='#555d66';ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();
      if(c){ctx.strokeStyle='#9fd0ff';ctx.lineWidth=2;for(let r=0;r<3;r++){const rr=30+((t*60+r*14)%42);ctx.globalAlpha=1-(rr-30)/42;ctx.beginPath();ctx.arc(0,0,rr,-0.6,0.6);ctx.stroke();ctx.beginPath();ctx.arc(0,0,rr,Math.PI-0.6,Math.PI+0.6);ctx.stroke()}ctx.globalAlpha=1}}
    else if(p==='motor'){ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(-20,0);ctx.moveTo(20,0);ctx.lineTo(60,0);ctx.stroke();ctx.fillStyle='#4d6a85';ctx.fillRect(-20,-16,40,32);
      ctx.save();ctx.translate(0,-34);ctx.rotate(c?t*12:0);ctx.fillStyle='#9fd0ff';for(let b=0;b<3;b++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.ellipse(0,-12,5,12,0,0,7);ctx.fill()}ctx.restore()}
    ctx.restore();ctx.fillStyle='#eef4fb';ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.fillText(PART[p].name,s.h?x:x-86,s.h?(y<250?y+46:y+44):y+5)}
  function draw(dt){t+=dt;const c=closed();ctx.clearRect(0,0,800,480);ctx.fillStyle='#0f1b26';ctx.fillRect(0,0,800,480);
    ctx.strokeStyle='#e0b25a';ctx.lineWidth=5;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(L,215);ctx.lineTo(L,Tp);ctx.lineTo(R,Tp);ctx.lineTo(R,B);ctx.lineTo(L,B);ctx.lineTo(L,285);ctx.stroke();
    // battery
    ctx.fillStyle='#2a3a48';ctx.fillRect(L-26,212,52,76);ctx.fillStyle='#ff7a1a';ctx.fillRect(L-26,212,52,30);ctx.fillStyle='#d7dde2';ctx.fillRect(L-8,204,16,8);
    ctx.fillStyle='#fff';ctx.font='bold 18px system-ui';ctx.textAlign='center';ctx.fillText('+',L,234);ctx.fillText('−',L,276);ctx.fillStyle='#a8bccf';ctx.font='13px system-ui';ctx.fillText('Battery',L,306);
    if(c){flow+=dt*120/Math.max(1,slot.filter(p=>p&&PART[p].load).length);ctx.fillStyle='#9fd0ff';for(let s=0;s<len;s+=40){const [x,y]=at(s+flow);ctx.beginPath();ctx.arc(x,y,3.5,0,7);ctx.fill()}}
    SLOTS.forEach((s,i)=>drawPart(slot[i],s,i));
    ctx.fillStyle=c?'#7dffa1':'#ff8a8d';ctx.font='bold 20px system-ui';ctx.textAlign='center';ctx.fillText(c?'CLOSED circuit: electricity flows':'OPEN circuit: no flow',400,250);
    ctx.fillStyle='#a8bccf';ctx.font='14px system-ui';ctx.fillText('Pick a part below, then tap a dashed box or a part in the circuit',400,465)}
  k.loop(draw);check();
  return{act(n,a){if(n==='pick')sel(a);else if(n==='place')place(a);else if(n==='flip'){slot.forEach((p,i)=>{if(p==='sw'){open[i]=!open[i];swFlip(i)}});check()}else if(n==='state')return{slot:slot.slice(),open:open.slice(),closed:closed(),cond:[...cond],ins:[...ins]}}}
}};
})();
