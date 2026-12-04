(function(){
'use strict';
const SURF={ice:{name:'Ice',mu:0.08,col:'#bfe6ff'},wood:{name:'Wood',mu:0.2,col:'#b07a44'},carpet:{name:'Carpet',mu:0.45,col:'#8a5aa8'},sand:{name:'Sand',mu:0.9,col:'#d8b56a'}};
const X0=200,FL=380,PX=60; // floor starts at x=200 (0 m), y=380; 60 px per meter, 8 m → x=680
window.HQ_LABS.ramp={mount(k){
  const ctx=k.ctx;let h=0.6,surf='wood',run=null,zone=null,log=[],tried=new Set(),heights=new Set();
  function newZone(){const a=2+Math.random()*3;zone=[+a.toFixed(1),+(a+0.6).toFixed(1)]}
  newZone();
  const g=k.group('Ramp');
  k.slider(g,'Ramp height',0.2,1,0.2,h,v=>{h=v},v=>v.toFixed(1)+' m');
  const gs=k.group('Floor');k.choice(gs,Object.keys(SURF).map(s=>({label:SURF[s].name,v:s})),surf,v=>{surf=v});
  const ga=k.group('');const go=k.button(ga,'▶ Let it roll',()=>start(),'pri');k.button(ga,'New parking zone',()=>{newZone();k.say(`New zone: ${zone[0]} to ${zone[1]} m. Which height and surface will stop the truck there?`)});
  function start(){if(run&&!run.done)return;run={phase:'ramp',s:0,v:0,x:0,h,surf,done:false,t:0};k.say('Gravity pulls the truck down the ramp...')}
  const rampLen=()=>Math.hypot(150,h*200); // pixels along the slope; top of ramp at (50, FL-h*200) to (200,FL)
  function finish(){run.done=true;const d=Math.min(8,run.x/PX);const r={h:run.h,surf:run.surf,d:+d.toFixed(2)};log.unshift(r);log=log.slice(0,6);tried.add(r.surf);heights.add(r.h);
    let note='';
    if(d>=8){note='It hit the bumper! Low friction lets it keep going.';k.goal('far')}
    else if(d>=zone[0]&&d<=zone[1]){note='Parked in the zone!';k.goal('park')}
    if(tried.size>=4)k.goal('all');
    if(heights.has(0.2)&&heights.has(1))k.goal('high');
    if(log[1]&&log[1].h===r.h&&log[1].surf!==r.surf){k.goal('fair');note+=` Fair test: same height, so the surface caused the difference (${SURF[log[1].surf].name} ${log[1].d} m vs ${SURF[r.surf].name} ${r.d} m).`}
    k.say(`${SURF[r.surf].name} from ${r.h.toFixed(1)} m: the truck rolled ${r.d.toFixed(1)} m. ${note||(SURF[r.surf].mu>0.4?'Lots of friction stopped it fast.':'Friction slowly slowed it down.')}`)}
  function step(dt){
    if(run&&!run.done){const sub=4;for(let i=0;i<sub;i++){const d=dt/sub;
      if(run.phase==='ramp'){const L=rampLen(),sin=run.h*200/L;run.v+=9.8*60*(sin-0.05*(150/L))*d*0.55;run.s+=run.v*d;if(run.s>=L){run.phase='floor';run.v=2.1*Math.sqrt(run.h)*PX/* bottom speed depends only on height; floor distance = 0.9h/mu m */}}
      else{const a=SURF[run.surf].mu*9.8*0.25*PX;run.v=Math.max(0,run.v-a*d);run.x+=run.v*d;if(run.x>=8*PX){run.x=8*PX;run.v=0}if(run.v<=0){finish();break}}}}
    draw()}
  function truck(x,y,ang){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.fillStyle='#ff7a1a';ctx.fillRect(-26,-22,44,16);ctx.fillStyle='#ff8f3a';ctx.beginPath();ctx.moveTo(18,-22);ctx.lineTo(26,-22);ctx.lineTo(32,-12);ctx.lineTo(32,-6);ctx.lineTo(18,-6);ctx.fill();
    ctx.fillStyle='#9fd0ff';ctx.fillRect(21,-20,7,7);ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-16,-4,6,0,7);ctx.arc(22,-4,6,0,7);ctx.fill();ctx.restore()}
  function draw(){ctx.clearRect(0,0,800,480);ctx.fillStyle='#0f1b26';ctx.fillRect(0,0,800,480);
    const top=FL-h*200;
    // ramp
    ctx.fillStyle='#4b6378';ctx.beginPath();ctx.moveTo(50,FL);ctx.lineTo(50,top);ctx.lineTo(X0,FL);ctx.fill();
    // floor
    ctx.fillStyle=SURF[run&&!run.done?run.surf:surf].col;ctx.fillRect(X0,FL,8*PX,12);ctx.fillStyle='#2b3c4c';ctx.fillRect(0,FL+12,800,90);
    ctx.fillStyle='#eef4fb';ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.fillText((run&&!run.done?run.h:h).toFixed(1)+' m high',60,top-12);
    // zone + marks
    ctx.fillStyle='rgba(255,200,61,.28)';ctx.fillRect(X0+zone[0]*PX,FL-40,(zone[1]-zone[0])*PX,40);ctx.strokeStyle='#ffc83d';ctx.lineWidth=2;ctx.strokeRect(X0+zone[0]*PX,FL-40,(zone[1]-zone[0])*PX,40);
    ctx.fillStyle='#ffc83d';ctx.font='bold 13px system-ui';ctx.fillText('PARK',X0+(zone[0]+zone[1])/2*PX,FL-46);
    ctx.fillStyle='#a8bccf';ctx.font='13px system-ui';for(let m=0;m<=8;m++){ctx.fillRect(X0+m*PX-1,FL+12,2,8);ctx.fillText(m+' m',X0+m*PX,FL+36)}
    ctx.fillStyle='#e2463f';ctx.fillRect(X0+8*PX,FL-30,10,30);
    // truck
    if(run&&run.phase==='ramp'){const L=rampLen(),f=Math.min(1,run.s/L);const ang=Math.atan2(run.h*200,150);truck(50+150*f,FL-run.h*200*(1-f),ang)}
    else if(run){truck(X0+run.x,FL,0)}else{truck(62,top+12,Math.atan2(h*200,150))}
    // log
    ctx.textAlign='left';ctx.fillStyle='#152634';ctx.fillRect(520,20,260,170);ctx.strokeStyle='#2c4760';ctx.strokeRect(520,20,260,170);ctx.fillStyle='#ffc83d';ctx.font='bold 15px system-ui';ctx.fillText('Lab log',532,42);
    ctx.font='14px system-ui';ctx.fillStyle='#a8bccf';ctx.fillText('Height   Surface   Distance',532,64);ctx.fillStyle='#eef4fb';
    log.forEach((r,i)=>ctx.fillText(`${r.h.toFixed(1)} m      ${SURF[r.surf].name.padEnd(8,' ')}  ${r.d>=8?'8+ m (bumper)':r.d.toFixed(1)+' m'}`,532,86+i*18));
    if(!log.length){ctx.fillStyle='#8ea3b8';ctx.fillText('No runs yet',532,86)}
    ctx.fillStyle='#a8bccf';ctx.font='14px system-ui';ctx.fillText('Gravity ↓ pulls it down the ramp.  Friction ← slows it on the floor.',40,460)}
  k.loop(step);
  return{act(n,a){if(n==='set'){if(a.h!=null)h=a.h;if(a.surf)surf=a.surf;if(a.zone)zone=a.zone}else if(n==='roll'){start();for(let i=0;i<4000&&!run.done;i++)step(1/60);return log[0]}else if(n==='state')return{h,surf,zone,log:log.slice()}}}
}};
})();
