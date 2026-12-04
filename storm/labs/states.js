(function(){
'use strict';
const JX0=250,JX1=550,JTOP=110,JBOT=400,N=80,MG=2.5; // each molecule stands for 2.5 g → 200 g of water
window.HQ_LABS.states={mount(k){
  const ctx=k.ctx;let temp=20,lid=true,state='liquid',lidBoiled=false;
  const mol=[];for(let i=0;i<N;i++){const c=i%10,r=Math.floor(i/10);mol.push({hx:JX0+30+c*26,hy:JBOT-16-r*18,x:JX0+30+Math.random()*240,y:JBOT-20-Math.random()*130,vx:0,vy:0,out:false})}
  const st=t=>t<0?'solid':t<100?'liquid':'gas';
  const g=k.group('Heat');
  const sl=k.slider(g,'Temperature',-30,130,5,temp,v=>{temp=v;change()},v=>v+' °C ('+Math.round(v*9/5+32)+' °F)');
  const g2=k.group('');
  const lb=k.button(g2,'Lid: ON',b=>{lid=!lid;b.textContent='Lid: '+(lid?'ON':'OFF');k.say(lid?'Lid on: nothing can escape the jar.':'Lid off: if the water turns to gas, the vapor can float away into the room.')});
  k.button(g2,'Refill the jar',()=>{mol.forEach(m=>{m.out=false;m.x=JX0+30+Math.random()*240;m.y=JBOT-20-Math.random()*100});k.say('Fresh water: 200 g.')});
  function change(){const s=st(temp);if(s===state)return;const from=state;state=s;
    const msg={'liquid>solid':['freeze','Freezing! The molecules slowed down and locked into a pattern. Ice keeps its own shape.'],'solid>liquid':['melt','Melting! The molecules got enough energy to slide past each other. Now it takes the shape of the jar.'],
      'liquid>gas':['boil','Boiling! The molecules move so fast they fly apart and fill the jar. This gas is water vapor.'],'gas>liquid':['condense','Condensing! The vapor cooled, slowed down and came back together as liquid water.'],
      'solid>gas':['boil','It went from solid ice straight past liquid into gas because the temperature jumped so fast.'],'gas>solid':['freeze','The vapor cooled all the way into ice.']}[from+'>'+s];
    if(msg){k.goal(msg[0]);if(from==='solid'&&s==='gas')k.goal('melt');k.say(msg[1])}
    if(s==='gas'&&lid){lidBoiled=true}}
  function mass(){return Math.round(mol.filter(m=>!m.out).length*MG)}
  function step(dt){const s=state,inJar=mol.filter(m=>!m.out),n=inJar.length;
    const sp=Math.sqrt(Math.max(1,temp+273))/17; // ~1 at room temperature
    const levelTop=JBOT-Math.ceil(n/10)*18-6;
    for(const m of inJar){
      if(s==='solid'){const j=0.4+Math.max(0,temp+30)/30;m.x+=(m.hx-m.x)*dt*8+(Math.random()-.5)*j;m.y+=(m.hy-m.y)*dt*8+(Math.random()-.5)*j}
      else if(s==='liquid'){m.vx+=(Math.random()-.5)*400*sp*dt;m.vy+=(Math.random()-.5)*400*sp*dt+300*dt;m.vx*=0.9;m.vy*=0.9;m.x+=m.vx*dt*1.4;m.y+=m.vy*dt*1.4;
        if(m.y<levelTop){m.y=levelTop;m.vy=Math.abs(m.vy)}}
      else{if(Math.hypot(m.vx,m.vy)<40){const a=Math.random()*6.28;m.vx=Math.cos(a)*170*sp;m.vy=Math.sin(a)*170*sp}
        const v=Math.hypot(m.vx,m.vy),want=170*sp;m.vx*=want/v;m.vy*=want/v;m.x+=m.vx*dt;m.y+=m.vy*dt;
        if(m.y<JTOP+8){if(!lid){m.out=true;m.y=JTOP-10;continue}m.y=JTOP+8;m.vy=Math.abs(m.vy)}}
      if(m.x<JX0+8){m.x=JX0+8;m.vx=Math.abs(m.vx)}if(m.x>JX1-8){m.x=JX1-8;m.vx=-Math.abs(m.vx)}if(m.y>JBOT-8){m.y=JBOT-8;m.vy=-Math.abs(m.vy)}}
    for(const m of mol)if(m.out&&m.y>-20){m.y-=60*dt;m.x+=(Math.random()-.5)*2}
    if(state==='gas'&&lid&&lidBoiled&&mass()===200&&!k.has('lid')){if((step.t=(step.t||0)+dt)>2){k.goal('lid');k.say('Lid on: all 80 molecules are still in the jar as gas, so the scale still reads 200 g. Changing state never destroys matter.')}}else step.t=0;
    if(!lid&&state==='gas'&&mass()<200&&!step.warned){step.warned=true;k.say('Lid off: water vapor is escaping into the room, so the mass on the scale goes down. It is not destroyed, just somewhere else.')}
    draw()}
  function draw(){ctx.clearRect(0,0,800,480);ctx.fillStyle='#0f1b26';ctx.fillRect(0,0,800,480);
    // burner/ice tray glow
    const hot=Math.max(0,Math.min(1,(temp-20)/110)),cold=Math.max(0,Math.min(1,(10-temp)/40));
    ctx.fillStyle='#2b3c4c';ctx.fillRect(220,410,360,26);ctx.fillStyle='#0b141c';ctx.fillRect(345,415,110,18);ctx.fillStyle='#7dffa1';ctx.font='bold 15px ui-monospace,monospace';ctx.textAlign='center';ctx.fillText(mass()+' g',400,429);
    if(hot>0){ctx.fillStyle=`rgba(255,110,40,${hot*0.8})`;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(320+i*40,452);ctx.quadraticCurveTo(330+i*40,452-30*hot-Math.random()*8,340+i*40,452);ctx.fill()}}
    if(cold>0){ctx.fillStyle=`rgba(160,220,255,${cold*0.35})`;ctx.fillRect(JX0-20,JTOP,JX1-JX0+40,JBOT-JTOP+10)}
    // molecules
    const col=state==='solid'?'#bfe6ff':state==='liquid'?'#4ea3ff':'#cfe3f5';
    if(state==='solid'){ctx.strokeStyle='rgba(191,230,255,.35)';ctx.lineWidth=1.5;const inJ=mol.filter(m=>!m.out);inJ.forEach((m,i)=>{const r=inJ[i+1];if(r&&i%10!==9){ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(r.x,r.y);ctx.stroke()}const u=inJ[i+10];if(u){ctx.beginPath();ctx.moveTo(m.x,m.y);ctx.lineTo(u.x,u.y);ctx.stroke()}})}
    for(const m of mol){ctx.fillStyle=m.out?'rgba(207,227,245,.4)':col;ctx.beginPath();ctx.arc(m.x,m.y,6,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(m.x-2,m.y-2,2,0,7);ctx.fill()}
    // jar
    ctx.strokeStyle='#cfe3f5';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(JX0,JTOP);ctx.lineTo(JX0,JBOT);ctx.lineTo(JX1,JBOT);ctx.lineTo(JX1,JTOP);ctx.stroke();
    if(lid){ctx.fillStyle='#8a96a3';ctx.fillRect(JX0-10,JTOP-12,JX1-JX0+20,12)}
    // thermometer
    const tx=640,tb=400,tt=110,f=(temp+30)/160;ctx.fillStyle='#152634';ctx.fillRect(tx-14,tt-10,28,tb-tt+30);ctx.fillStyle='#ff5a5f';ctx.fillRect(tx-5,tb-(tb-tt)*f,10,(tb-tt)*f);ctx.beginPath();ctx.arc(tx,tb+8,12,0,7);ctx.fill();
    ctx.fillStyle='#a8bccf';ctx.font='13px system-ui';ctx.textAlign='left';[[-30,''],[0,'0 °C freezes'],[100,'100 °C boils']].forEach(([v,l])=>{const y=tb-(tb-tt)*(v+30)/160;ctx.fillRect(tx+14,y,10,2);if(l)ctx.fillText(l,tx+28,y+5)});
    ctx.fillStyle='#eef4fb';ctx.font='bold 16px system-ui';ctx.fillText(temp+' °C',tx-18,tt-18);
    // state badge
    ctx.textAlign='left';ctx.fillStyle='#152634';ctx.fillRect(30,110,180,150);ctx.strokeStyle='#2c4760';ctx.strokeRect(30,110,180,150);
    ctx.fillStyle='#ffc83d';ctx.font='bold 15px system-ui';ctx.fillText('State',44,134);ctx.fillStyle='#eef4fb';ctx.font='bold 26px system-ui';ctx.fillText(state==='solid'?'SOLID':state==='liquid'?'LIQUID':'GAS',44,166);
    ctx.font='14px system-ui';ctx.fillStyle='#a8bccf';const lines={solid:['Ice. Molecules packed','tight, wiggling in place.'],liquid:['Water. Molecules slide','past each other.'],gas:['Water vapor. Molecules','zoom and fill the jar.']}[state];
    lines.forEach((l,i)=>ctx.fillText(l,44,194+i*20));ctx.fillText('Scale: mass in grams',44,246)}
  k.loop(step);
  return{act(n,a){if(n==='temp'){sl.value=a;temp=a;change()}else if(n==='lid'){if(lid!==a)lb.click()}else if(n==='run'){for(let i=0;i<(a||60);i++)step(1/30)}else if(n==='state')return{temp,state,lid,mass:mass()}}}
}};
})();
