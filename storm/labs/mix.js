(function(){
'use strict';
const T={sand:{col:'#d8b56a',r:3,fall:120,g:10,name:'sand'},salt:{col:'#f4f7fb',r:3.2,fall:90,g:10,name:'salt',dis:true},sugar:{col:'#fff3d6',r:3.2,fall:85,g:10,name:'sugar',dis:true},
  iron:{col:'#5b6670',r:2.4,fall:160,g:10,name:'iron filings',mag:true},peb:{col:'#8d949b',r:11,fall:220,g:20,name:'pebbles'}};
const BX0=250,BX1=550,BOT=400,TOP=120,FULL=170; // beaker; FULL = water surface when full (200 g)
window.HQ_LABS.mix={mount(k){
  const ctx=k.ctx;let P=[],water=200,stir=0,heat=false,magnet=0,crystals=[],tray={},msg='';const kinds=new Set();
  const surf=()=>BOT-(BOT-FULL)*(water/200);
  function add(type){if(water<=0&&T[type].dis){k.say('There is no water to dissolve it in. Press New beaker.');return}
    const n=type==='peb'?4:26;for(let i=0;i<n;i++)P.push({t:type,x:BX0+40+Math.random()*(BX1-BX0-80),y:TOP-10-Math.random()*30,vx:0,vy:0,dis:0,rest:false});
    kinds.add(type);const present=new Set(P.filter(p=>p.dis<1).map(p=>p.t).concat(P.filter(p=>p.dis>=1).map(p=>p.t)));
    if(present.size>=3&&water>0&&k.goal('mixture'))k.say('That is a mixture: every ingredient keeps its own properties, so you can separate them again.');
    else k.say(`Added ${T[type].name}. ${T[type].dis?'Stir to help it dissolve.':type==='peb'?'Pebbles sink fast.':'Watch where it settles.'}`)}
  function mass(){return Math.round(water+P.reduce((a,p)=>a+T[p.t].g/(p.t==='peb'?4:26),0)+crystals.length*0)} // dissolved still counts
  function separate(test,where){const out=P.filter(test);P=P.filter(p=>!test(p));out.forEach(p=>{const n=T[p.t].name;tray[n]=(tray[n]||0)+1});return out}
  const tools=k.group('Add');
  k.button(tools,'+ Sand',()=>add('sand'));k.button(tools,'+ Salt',()=>add('salt'));k.button(tools,'+ Sugar',()=>add('sugar'));k.button(tools,'+ Iron filings',()=>add('iron'));k.button(tools,'+ Pebbles',()=>add('peb'));
  const tg=k.group('Tools');
  k.button(tg,'🥄 Stir',()=>{stir=2.2;k.say('Stirring spreads the particles around and helps salt and sugar dissolve.')});
  k.button(tg,'🧲 Magnet',()=>{magnet=1.6;const iron=P.filter(p=>p.t==='iron');if(!iron.length){k.say('The magnet finds nothing magnetic here. Sand, salt and pebbles are not magnetic.');return}
    k.say('Iron is magnetic! The magnet pulls the iron filings out and leaves everything else.')});
  k.button(tg,'🪟 Screen',()=>{const out=separate(p=>p.t==='peb'&&p.dis<1);k.say(out.length?'The screen\'s holes are big: it catches the pebbles but sand and water fall through.':'Nothing big enough for the screen to catch.')});
  k.button(tg,'☕ Filter paper',()=>{if(water<=0){k.say('Filter paper needs water to pour through.');return}const hadSand=P.some(p=>p.t==='sand');
    const out=separate(p=>p.dis<1);
    if(hadSand&&k.goal('filter'))k.say('The tiny holes in filter paper catch the sand. Dissolved salt is so small it passes right through with the water.');
    else k.say(out.length?'The filter caught the solid bits. Anything dissolved passed through with the water.':'Nothing solid to catch. Dissolved salt and sugar go right through filter paper.')});
  const hb=k.button(tg,'🔥 Heat',b=>{heat=!heat;b.classList.toggle('sel',heat);b.textContent=heat?'🔥 Heat: on':'🔥 Heat';k.say(heat?'Heating makes the water evaporate into water vapor. Watch the scale and the water level.':'Heat off.')});
  k.button(tg,'🧪 New beaker',()=>{P=[];water=200;crystals=[];tray={};heat=false;hb.classList.remove('sel');hb.textContent='🔥 Heat';k.say('Fresh beaker: 200 grams of water.')});
  function step(dt){
    const s=surf();
    if(stir>0)stir-=dt;if(magnet>0)magnet-=dt;
    if(heat&&water>0){water=Math.max(0,water-dt*22);
      if(water<=0){heat=false;hb.classList.remove('sel');hb.textContent='🔥 Heat';
        const dis=P.filter(p=>p.dis>=1);dis.forEach(p=>{p.dis=0;p.y=BOT-4-Math.random()*6;p.rest=true;p.cry=true;p.x=BX0+30+Math.random()*(BX1-BX0-60)});
        if(dis.some(p=>p.t==='salt')&&k.goal('evap'))k.say('The water evaporated and the salt was left behind as crystals. That is how you get salt back from salt water.');
        else k.say(dis.length?'The water is gone and the dissolved crystals are left behind.':'All the water evaporated into the air.')}}
    for(const p of P){const t=T[p.t];
      if(p.dis>=1){ // dissolved: tiny particles drifting evenly through the water
        p.x+= (Math.random()-.5)*60*dt;p.y+=(Math.random()-.5)*60*dt;p.x=Math.max(BX0+8,Math.min(BX1-8,p.x));p.y=Math.max(s+6,Math.min(BOT-6,p.y));continue}
      if(magnet>0&&t.mag){p.x+=(400-p.x)*dt*3;p.y+=(TOP-40-p.y)*dt*3;if(p.y<TOP-20){p.gone=true;tray['iron filings']=(tray['iron filings']||0)+1}continue}
      if(water>0&&t.dis&&p.y>s){p.dis+=dt*(stir>0?1.1:0.06)*(p.t==='sugar'?1.4:1);if(p.dis>=1){p.y=s+10+Math.random()*(BOT-s-20);p.x=BX0+10+Math.random()*(BX1-BX0-20);
          if(k.goal('solution'))k.say('It dissolved! The '+t.name+' spread out evenly in the water. You can\'t see it, but the scale shows it is still there. That is a solution.')}}
      if(stir>0&&p.y>s){p.vx+=Math.cos(performance.now()/300+p.y)*200*dt;p.vy-=(p.t==='peb'?0:60)*dt;p.rest=false}
      const inW=water>0&&p.y>s;const v=inW?t.fall:t.fall*2;
      if(!p.rest){p.y+=v*dt+p.vy*dt;p.x+=p.vx*dt;p.vx*=0.9;p.vy*=0.9;
        const floor=BOT-t.r-2-(p.t==='peb'?0:Math.random()*4);if(p.y>=floor){p.y=floor;p.rest=true}p.x=Math.max(BX0+t.r+4,Math.min(BX1-t.r-4,p.x))}}
    const before=P.length;P=P.filter(p=>!p.gone);if(before!==P.length&&!P.some(p=>p.t==='iron')&&k.goal('magnet'))k.say('All the iron is out! A magnet separates iron because only iron has the magnetic property.');
    draw(s)}
  function draw(s){ctx.clearRect(0,0,800,480);ctx.fillStyle='#0f1b26';ctx.fillRect(0,0,800,480);
    // table and scale
    ctx.fillStyle='#2b3c4c';ctx.fillRect(0,440,800,40);ctx.fillStyle='#3d5164';ctx.fillRect(220,405,360,30);ctx.fillStyle='#0b141c';ctx.fillRect(345,411,110,20);
    ctx.fillStyle='#7dffa1';ctx.font='bold 16px ui-monospace,monospace';ctx.textAlign='center';ctx.fillText(mass()+' g',400,427);
    // flame
    if(heat){for(let i=0;i<5;i++){const fx=340+i*30,fh=18+Math.random()*12;ctx.fillStyle=i%2?'#ffb03d':'#ff6a2a';ctx.beginPath();ctx.moveTo(fx-8,440);ctx.quadraticCurveTo(fx,440-fh*2,fx+8,440);ctx.fill()}}
    // water
    if(water>0){const tint=P.some(p=>p.dis>=1)?'rgba(150,200,255,.30)':'rgba(110,170,255,.25)';ctx.fillStyle=tint;ctx.fillRect(BX0+4,s,BX1-BX0-8,BOT-s);
      ctx.strokeStyle='rgba(170,210,255,.7)';ctx.lineWidth=2;ctx.beginPath();for(let x=BX0+4;x<=BX1-4;x+=10){const y=s+Math.sin(x/18+performance.now()/(stir>0?120:600))*(stir>0?3:1);x===BX0+4?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke();
      if(heat)for(let i=0;i<6;i++){ctx.strokeStyle='rgba(255,255,255,.25)';ctx.beginPath();const x=BX0+40+i*45,y=s-20-((performance.now()/20+i*30)%60);ctx.arc(x,y,6,0,7);ctx.stroke()}}
    // particles
    for(const p of P){const t=T[p.t];if(p.dis>=1){ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(p.x,p.y,1.6,1.6);continue}
      ctx.globalAlpha=1-Math.min(.85,p.dis);ctx.fillStyle=t.col;if(p.t==='peb'){ctx.beginPath();ctx.ellipse(p.x,p.y,t.r,t.r*.75,0,0,7);ctx.fill()}else if(p.cry||p.t==='salt'||p.t==='sugar'){ctx.fillRect(p.x-t.r,p.y-t.r,t.r*2,t.r*2)}else{ctx.beginPath();ctx.arc(p.x,p.y,t.r,0,7);ctx.fill()}ctx.globalAlpha=1}
    // beaker glass
    ctx.strokeStyle='#cfe3f5';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(BX0,TOP);ctx.lineTo(BX0,BOT);ctx.lineTo(BX1,BOT);ctx.lineTo(BX1,TOP);ctx.stroke();
    ctx.fillStyle='#a8bccf';ctx.font='13px system-ui';ctx.textAlign='left';for(let i=1;i<=4;i++){const y=BOT-(BOT-FULL)*i/4;ctx.fillRect(BX1-22,y,14,2);ctx.fillText(i*50+' mL',BX1+8,y+4)}
    // stir spoon / magnet
    if(stir>0){const a=performance.now()/150;ctx.strokeStyle='#d0d6dc';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(400+Math.cos(a)*80,BOT-40);ctx.lineTo(400+Math.cos(a)*30,TOP-60);ctx.stroke()}
    if(magnet>0){ctx.lineWidth=16;ctx.strokeStyle='#e2463f';ctx.beginPath();ctx.arc(400,TOP-60,22,Math.PI,0,true);ctx.stroke();ctx.fillStyle='#d7dde2';ctx.fillRect(371,TOP-62,16,14);ctx.fillRect(413,TOP-62,16,14)}
    // tray of separated things
    ctx.fillStyle='#152634';ctx.fillRect(600,140,180,250);ctx.strokeStyle='#2c4760';ctx.lineWidth=2;ctx.strokeRect(600,140,180,250);
    ctx.fillStyle='#ffc83d';ctx.font='bold 16px system-ui';ctx.fillText('Separated out',612,164);ctx.fillStyle='#eef4fb';ctx.font='15px system-ui';
    const names=Object.keys(tray);names.forEach((n,i)=>ctx.fillText('✓ '+n,612,192+i*24));if(!names.length){ctx.fillStyle='#8ea3b8';ctx.fillText('Nothing yet',612,192)}
    ctx.fillStyle='#152634';ctx.fillRect(20,140,200,250);ctx.strokeStyle='#2c4760';ctx.strokeRect(20,140,200,250);ctx.fillStyle='#ffc83d';ctx.font='bold 16px system-ui';ctx.fillText('In the beaker',32,164);
    ctx.fillStyle='#eef4fb';ctx.font='15px system-ui';const inB={};P.forEach(p=>{const n=T[p.t].name+(p.dis>=1?' (dissolved)':p.cry?' (crystals)':'');inB[n]=1});
    const ks=Object.keys(inB);if(water>0)ks.unshift('water');ks.slice(0,8).forEach((n,i)=>ctx.fillText('• '+n,32,192+i*24));
    ctx.fillStyle='#8ea3b8';ctx.font='13px system-ui';ctx.fillText('Scale: mass in grams',32,375)}
  k.loop(step);
  return{act(n,a){if(n==='add')add(a);else if(n==='stir')stir=a||2.2;else if(n==='state')return{water,P:P.map(p=>({t:p.t,dis:p.dis})),tray:Object.assign({},tray),mass:mass(),heat}
    else if(n==='tick'){for(let i=0;i<(a||60);i++)step(1/30)}else{const b=[...document.querySelectorAll('#labCtl button')].find(x=>x.textContent.includes(n));if(b)b.click()}}}
}};
})();
