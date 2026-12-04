(function(){
'use strict';
const LIGHT={none:{n:'No light',f:0.12},some:{n:'Some light',f:0.6},lots:{n:'Lots of light',f:1}};
const WATER={none:{n:'No water',f:0},some:{n:'Some water',f:1},flood:{n:'Too much',f:0.35}};
window.HQ_LABS.plant={mount(k){
  const ctx=k.ctx;let day=0,labels=false;
  const pots=[{name:'Pot A',light:'lots',water:'some',g:0,health:1,dark:0,dry:0,x:230},{name:'Pot B',light:'none',water:'some',g:0,health:1,dark:0,dry:0,x:570}];
  pots.forEach((p,i)=>{const gr=k.group(p.name);k.choice(gr,Object.keys(LIGHT).map(v=>({label:LIGHT[v].n,v})),p.light,v=>{p.light=v});k.choice(gr,Object.keys(WATER).map(v=>({label:WATER[v].n,v})),p.water,v=>{p.water=v})});
  const g=k.group('');k.button(g,'🌱 Grow 1 day',()=>grow(1),'pri');k.button(g,'Grow 1 week',()=>grow(7));
  const lb=k.button(g,'🏷️ Label the parts',b=>{labels=!labels;b.classList.toggle('sel',labels);if(labels){if(pots.some(p=>p.g>=5)){k.goal('labels');k.say('Roots take in water and nutrients. The stem carries water up and holds the plant. Leaves make food from sunlight. Flowers make seeds.')}else k.say('Grow a plant to at least a young plant (about 5 days) so it has roots, a stem and leaves to label.')}});
  k.button(g,'Plant new seeds',()=>{day=0;pots.forEach(p=>{p.g=0;p.health=1;p.dark=0;p.dry=0});k.say('Two new bean seeds are planted. Day 0.')});
  const stage=p=>p.g>=20?'seeds':p.g>=14?'flower':p.g>=5?'young':p.g>=1?'sprout':'seed';
  function grow(n){for(let d=0;d<n;d++){day++;pots.forEach(p=>{const L=LIGHT[p.light].f,W=WATER[p.water].f;
      if(p.water==='none'){p.dry++;p.health=Math.max(0.1,p.health-0.18)}else{p.dry=0;p.health=Math.min(1,p.health+(p.water==='flood'?-0.06:0.1))}
      if(p.light==='none'&&p.g>=1)p.dark++;else if(p.light!=='none')p.dark=0;
      const rate=p.g<1?(W>0?0.5:0):L*W*p.health; // seeds sprout from stored food, even in the dark
      if(p.health>0.15)p.g+=rate*1.1})}
    const s=pots.map(stage);
    if(s.some(x=>x!=='seed'))k.goal('sprout');
    if(s.includes('flower')||s.includes('seeds'))k.goal('flower');
    if(s.includes('seeds'))k.goal('seeds');
    const dk=pots.find(p=>p.dark>=7);if(dk)k.goal('dark');
    const A=pots[0],B=pots[1];
    k.say(`Day ${day}. ${A.name}: ${words(A)}. ${B.name}: ${words(B)}.`+(dk?` ${dk.name} has been in the dark for a week: it is pale and weak because leaves need light to make food.`:'')+(s.includes('seeds')?' A bean pod with new seeds! The life cycle starts again.':''))}
  function words(p){const s=stage(p);return({seed:'still a seed',sprout:'a sprout',young:'a young plant',flower:'flowering',seeds:'has a bean pod with seeds'})[s]+(p.dry>=3?', wilting with no water':p.water==='flood'&&p.g>=1?', yellow from too much water':p.dark>=3?', pale from no light':'')}
  function plant(p){const x=p.x,base=360,s=stage(p),h=Math.min(220,p.g*11),pale=p.dark>=3,wilt=p.dry>=3,yellow=p.water==='flood'&&p.g>=3;
    const leaf=pale?'#c9d98a':yellow?'#c8c25a':wilt?'#7a8a4a':'#4caf50',stem=pale?'#d6dba0':'#5c9a3a';
    // pot and soil
    ctx.fillStyle='#a4552f';ctx.beginPath();ctx.moveTo(x-70,base);ctx.lineTo(x+70,base);ctx.lineTo(x+52,base+90);ctx.lineTo(x-52,base+90);ctx.fill();ctx.fillStyle='#4a3020';ctx.fillRect(x-68,base-4,136,14);
    if(p.water==='flood'){ctx.fillStyle='rgba(78,163,255,.6)';ctx.fillRect(x-66,base-10,132,10)}
    // roots (seen through a window in the pot)
    ctx.strokeStyle='#e8d7b0';ctx.lineWidth=2;const rl=Math.min(70,10+p.g*4);for(let r=-2;r<=2;r++){ctx.beginPath();ctx.moveTo(x,base+8);ctx.quadraticCurveTo(x+r*10,base+8+rl*0.6,x+r*18,base+8+rl);ctx.stroke()}
    if(s==='seed'){ctx.fillStyle='#e8d7b0';ctx.beginPath();ctx.ellipse(x,base+6,9,6,0,0,7);ctx.fill();return}
    const top=base-h-8,bend=wilt?30:0;
    ctx.strokeStyle=stem;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,base);ctx.quadraticCurveTo(x+bend,base-h/2,x+bend*1.6,top);ctx.stroke();
    const nl=Math.min(6,1+Math.floor(p.g/3));for(let i=0;i<nl;i++){const ly=base-(h*(i+1)/(nl+1)),side=i%2?1:-1,lx=x+bend*((base-ly)/h)*1.2;
      ctx.fillStyle=leaf;ctx.beginPath();ctx.ellipse(lx+side*22,ly+(wilt?10:0),22,10,side*(wilt?0.9:-0.4),0,7);ctx.fill()}
    if(s==='flower'||s==='seeds'){ctx.fillStyle='#f4f0ff';for(let a=0;a<5;a++){ctx.beginPath();ctx.ellipse(x+bend*1.6+Math.cos(a*1.26)*9,top+Math.sin(a*1.26)*9,7,5,a*1.26,0,7);ctx.fill()}ctx.fillStyle='#ffc83d';ctx.beginPath();ctx.arc(x+bend*1.6,top,5,0,7);ctx.fill()}
    if(s==='seeds'){ctx.fillStyle='#7fbf4f';ctx.beginPath();ctx.ellipse(x+28,top+40,8,30,0.3,0,7);ctx.fill();ctx.fillStyle='#e8d7b0';for(let b=0;b<3;b++){ctx.beginPath();ctx.arc(x+28+Math.sin(0.3)*(b-1)*16,top+40+(b-1)*16,4,0,7);ctx.fill()}}
    if(labels&&p.g>=5){ctx.font='bold 13px system-ui';ctx.fillStyle='#ffc83d';ctx.textAlign='left';const L=(t,tx,ty,px,py)=>{ctx.strokeStyle='#ffc83d';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(tx-4,ty-4);ctx.lineTo(px,py);ctx.stroke();ctx.fillText(t,tx,ty)};
      L('roots',x+80,base+60,x+30,base+50);L('stem',x+80,base-h*0.35,x+bend*0.5+3,base-h*0.35);L('leaf',x-120,base-h*0.55,x-24,base-h*0.5);if(s==='flower'||s==='seeds')L('flower',x+60,top-14,x+bend*1.6+10,top);if(s==='seeds')L('seed pod',x+60,top+60,x+34,top+48)}}
  function draw(){ctx.clearRect(0,0,800,480);ctx.fillStyle='#0f1b26';ctx.fillRect(0,0,800,480);
    pots.forEach(p=>{const L=LIGHT[p.light].f;if(p.light!=='none'){const gr=ctx.createLinearGradient(p.x,0,p.x,300);gr.addColorStop(0,`rgba(255,220,120,${0.35*L})`);gr.addColorStop(1,'rgba(255,220,120,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(p.x-30,0);ctx.lineTo(p.x+30,0);ctx.lineTo(p.x+150,360);ctx.lineTo(p.x-150,360);ctx.fill();
        ctx.font='34px system-ui';ctx.textAlign='center';ctx.fillText('☀️',p.x,40)}else{ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(p.x-160,0,320,360);ctx.fillStyle='#8ea3b8';ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.fillText('dark closet',p.x,30)}
      ctx.fillStyle='#2b3c4c';ctx.fillRect(p.x-160,450,320,30);plant(p);ctx.textAlign='center';ctx.fillStyle='#eef4fb';ctx.font='bold 16px system-ui';ctx.fillText(p.name,p.x,472)});
    ctx.fillStyle='#ffc83d';ctx.font='bold 20px system-ui';ctx.textAlign='center';ctx.fillText('Day '+day,400,30)}
  k.loop(draw);
  return{act(n,a){if(n==='set'){Object.assign(pots[a.pot],a.light?{light:a.light}:{},a.water?{water:a.water}:{})}else if(n==='grow')grow(a||1);else if(n==='labels')lb.click();else if(n==='state')return{day,pots:pots.map(p=>({g:p.g,stage:stage(p),dark:p.dark,dry:p.dry,health:p.health}))}}}
}};
})();
