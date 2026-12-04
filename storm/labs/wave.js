(function(){
'use strict';
const N=200,DX=4,X0=0,MID=260,C=240; // 200 points × 4 px = 800 px; still water at y=260; wave speed 240 px/s
window.HQ_LABS.wave={mount(k){
  const ctx=k.ctx;let y=new Float32Array(N),yo=new Float32Array(N),yn=new Float32Array(N);
  let amp=20,freq=1,slow=false,labels=false,t=0,wall=100,broken=false,crack=0,lineHit=false;
  const LINE=70; // red line: 70 px above still water
  const g=k.group('Wave maker');
  k.slider(g,'Wave size (amplitude)',5,45,5,amp,v=>{amp=v},v=>v<=15?'small':v<=30?'medium':'huge');
  k.slider(g,'Speed (frequency)',0.5,3,0.5,freq,v=>{freq=v;if(v>=2.5)k.goal('short');k.say(`${v} waves each second. Wavelength is about ${(C/v/60).toFixed(1)} m.`+(v>=2.5?' Fast shaking makes short waves close together.':''))},v=>v+' per second');
  const g2=k.group('');
  const sb=k.button(g2,'🐢 Slow motion',b=>{slow=!slow;b.classList.toggle('sel',slow);b.textContent=slow?'🐢 Slow motion: on':'🐢 Slow motion';if(slow){k.goal('slow');k.say('Slow motion: watch one crest travel from the wave maker to the wall. The water only bobs up and down; the energy moves forward.')}});
  const lb=k.button(g2,'🏷️ Labels',b=>{labels=!labels;b.classList.toggle('sel',labels);b.textContent=labels?'🏷️ Labels: on':'🏷️ Labels';if(labels){k.goal('label');k.say('Crest = top. Trough = bottom. Wavelength = crest to crest. Amplitude = how high the crest rises above still water.')}});
  k.button(g2,'🧱 Rebuild wall',()=>{wall=100;broken=false;crack=0;y.fill(0);yo.fill(0);k.say('New sea wall. Can your waves break it?')});
  function step(dt){if(slow)dt*=0.25;const sub=6,d=dt/sub,r=(C*d/DX)**2;
    for(let s=0;s<sub;s++){t+=d;
      y[0]=amp*Math.sin(2*Math.PI*freq*t);
      for(let i=1;i<N-1;i++){const damp=broken&&i>N-40?0.94:0.99985;yn[i]=(2*y[i]-yo[i]+r*(y[i+1]-2*y[i]+y[i-1]))*damp}
      for(let i=1;i<N-1;i++)yn[i]=Math.max(-150,Math.min(150,yn[i]));yn[0]=y[0];yn[N-1]=yn[N-2]; /* the wall reflects and water piles up against it; once broken, the damping zone above lets waves run through */
      const tmp=yo;yo=y;y=yn;yn=tmp}
    // max height near the wall hits it
    const hWall=-Math.min(y[N-6],y[N-8],y[N-10]);
    if(-Math.min(...y.subarray(0,N-4))>LINE&&!lineHit){lineHit=true;k.goal('tall');k.say('Huge wave! Bigger amplitude means more energy.')}
    if(!broken&&hWall>45){wall-=(hWall-45)*dt*(slow?4:1)*3;crack=Math.max(crack,100-wall);if(wall<=0){broken=true;k.goal('wall');k.say('CRASH! The waves carried enough energy to break the sea wall. That is what storm surge does in a hurricane.')}}
    draw()}
  function draw(){ctx.clearRect(0,0,800,480);const sky=ctx.createLinearGradient(0,0,0,480);sky.addColorStop(0,'#1d3347');sky.addColorStop(1,'#0f1b26');ctx.fillStyle=sky;ctx.fillRect(0,0,800,480);
    // water
    ctx.fillStyle='#2f78b8';ctx.beginPath();ctx.moveTo(0,480);for(let i=0;i<N;i++)ctx.lineTo(i*DX,MID+y[i]);ctx.lineTo(800,480);ctx.fill();
    ctx.strokeStyle='#bfe3ff';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<N;i++)i?ctx.lineTo(i*DX,MID+y[i]):ctx.moveTo(0,MID+y[i]);ctx.stroke();
    // still-water and red line
    ctx.setLineDash([6,6]);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(0,MID);ctx.lineTo(800,MID);ctx.stroke();ctx.strokeStyle='#ff5a5f';ctx.beginPath();ctx.moveTo(0,MID-LINE);ctx.lineTo(760,MID-LINE);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#ff8a8d';ctx.font='12px system-ui';ctx.textAlign='left';ctx.fillText('red line',8,MID-LINE-6);
    // wave maker paddle
    ctx.fillStyle='#ff7a1a';ctx.fillRect(2,MID+y[0]-40,14,80);
    // sea wall + town
    const wx=780;if(!broken){ctx.fillStyle=wall>60?'#9aa7b3':wall>25?'#7d8894':'#5f6a75';ctx.fillRect(wx-6,MID-60,26,240);
      ctx.strokeStyle='#2a3440';ctx.lineWidth=2;for(let i=0;i<Math.floor(crack/14);i++){ctx.beginPath();ctx.moveTo(wx-4,MID-50+i*22);ctx.lineTo(wx+10,MID-40+i*22);ctx.lineTo(wx+2,MID-30+i*22);ctx.stroke()}}
    else{ctx.fillStyle='#5f6a75';for(let i=0;i<5;i++)ctx.fillRect(wx-10+i*6,MID+60+i*10,14,12)}
    ctx.fillStyle='#eef4fb';ctx.font='bold 13px system-ui';ctx.textAlign='right';ctx.fillText(broken?'Wall broken!':'Sea wall '+Math.max(0,Math.round(wall))+'%',770,MID-70);
    if(labels){let ci=-1,cv=1e9,ti=-1,tv=-1e9;for(let i=20;i<N-20;i++){if(y[i]<cv){cv=y[i];ci=i}if(y[i]>tv){tv=y[i];ti=i}}
      ctx.textAlign='center';ctx.font='bold 14px system-ui';
      if(ci>0&&cv<-3){ctx.fillStyle='#ffc83d';ctx.beginPath();ctx.arc(ci*DX,MID+cv,6,0,7);ctx.fill();ctx.fillText('crest',ci*DX,MID+cv-14);
        ctx.strokeStyle='#ffc83d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ci*DX+24,MID);ctx.lineTo(ci*DX+24,MID+cv);ctx.stroke();ctx.textAlign='left';ctx.fillText('amplitude',ci*DX+30,MID+cv/2+4);ctx.textAlign='center';
        const wl=C/freq;if(ci*DX+wl<780){ctx.strokeStyle='#7dffa1';ctx.beginPath();ctx.moveTo(ci*DX,MID-LINE-26);ctx.lineTo(ci*DX+wl,MID-LINE-26);ctx.moveTo(ci*DX,MID-LINE-32);ctx.lineTo(ci*DX,MID-LINE-20);ctx.moveTo(ci*DX+wl,MID-LINE-32);ctx.lineTo(ci*DX+wl,MID-LINE-20);ctx.stroke();ctx.fillStyle='#7dffa1';ctx.fillText('wavelength',ci*DX+wl/2,MID-LINE-34)}}
      if(ti>0&&tv>3){ctx.fillStyle='#9fd0ff';ctx.beginPath();ctx.arc(ti*DX,MID+tv,6,0,7);ctx.fill();ctx.fillText('trough',ti*DX,MID+tv+22)}}
    // energy meter
    const e=Math.min(1,(amp/45)**2*(0.5+freq/3));ctx.fillStyle='#152634';ctx.fillRect(20,20,220,54);ctx.strokeStyle='#2c4760';ctx.strokeRect(20,20,220,54);ctx.fillStyle='#ffc83d';ctx.font='bold 14px system-ui';ctx.textAlign='left';ctx.fillText('Wave energy',32,40);
    ctx.fillStyle='#0b141c';ctx.fillRect(32,50,196,14);ctx.fillStyle=e>.6?'#ff5a5f':e>.3?'#ffc83d':'#7dffa1';ctx.fillRect(32,50,196*e,14);
    if(slow){ctx.fillStyle='#9fd0ff';ctx.font='bold 14px system-ui';ctx.fillText('SLOW MOTION ×¼',260,40)}}
  k.loop(step);
  return{act(n,a){if(n==='set'){if(a.amp!=null)amp=a.amp;if(a.freq!=null)freq=a.freq}else if(n==='run'){for(let i=0;i<(a||300);i++)step(1/60)}else if(n==='state')return{amp,freq,wall,broken,slow,labels,lineHit}}}
}};
})();
