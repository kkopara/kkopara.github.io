(function(){
'use strict';
const O={sun:{n:'Sun',e:'☀️',x:70,y:60},grass:{n:'Grass',e:'🌾',x:220,y:410,role:'producer'},oak:{n:'Oak tree',e:'🌳',x:470,y:410,role:'producer'},
  hopper:{n:'Grasshopper',e:'🦗',x:120,y:290,role:'herbivore'},rabbit:{n:'Rabbit',e:'🐇',x:300,y:290,role:'herbivore'},mouse:{n:'Mouse',e:'🐭',x:480,y:290,role:'omnivore'},
  frog:{n:'Frog',e:'🐸',x:150,y:170,role:'carnivore'},snake:{n:'Snake',e:'🐍',x:350,y:170,role:'carnivore'},fox:{n:'Fox',e:'🦊',x:560,y:170,role:'omnivore'},
  hawk:{n:'Hawk',e:'🦅',x:350,y:60,role:'carnivore'},shroom:{n:'Mushroom',e:'🍄',x:700,y:400,role:'decomposer'}};
// food → eater
const EDGES=[['sun','grass'],['sun','oak'],['grass','hopper'],['grass','rabbit'],['grass','mouse'],['oak','mouse'],['hopper','mouse'],['hopper','frog'],['frog','snake'],['mouse','snake'],['mouse','hawk'],['mouse','fox'],['rabbit','fox'],['rabbit','hawk'],['snake','hawk'],['frog','hawk']];
const DEAD=['grass','oak','hopper','rabbit','mouse','frog','snake','fox','hawk']; // anything → mushroom
const PL={grass:'grass',oak:'oak trees',hopper:'grasshoppers',rabbit:'rabbits',mouse:'mice',frog:'frogs',snake:'snakes',fox:'foxes',hawk:'hawks'};
const has=(a,b)=>EDGES.some(e=>e[0]===a&&e[1]===b);
window.HQ_LABS.web={mount(k){
  const ctx=k.ctx;let sel=null,links=[],gone=null,flash=null;const R=30;
  function hit(p){for(const id in O){const o=O[id];if(Math.hypot(p.x-o.x,p.y-o.y)<R+8)return id}return null}
  function link(a,b){if(a===b)return;
    if(links.some(l=>l[0]===a&&l[1]===b)){k.say('That arrow is already there.');return}
    if(b==='shroom'&&DEAD.includes(a)){links.push([a,b]);k.goal('decomp');k.say(`When the ${O[a].n.toLowerCase()} dies, the mushroom breaks it down and returns nutrients to the soil. Decomposers recycle.`);after();return}
    if(has(a,b)){links.push([a,b]);k.goal('first');k.say(`Yes! ${a==='sun'?`The ${O[b].n.toLowerCase()} uses sunlight to make its own food. It is a producer.`:`The ${O[b].n.toLowerCase()} eats the ${O[a].n.toLowerCase()}, so energy moves from the ${O[a].n.toLowerCase()} to the ${O[b].n.toLowerCase()}.`}`);after();return}
    flash={a,b,t:1.2};
    if(has(b,a))k.say(`Close! The ${O[a].n.toLowerCase()} eats the ${O[b].n.toLowerCase()}, not the other way around. Tap the food first, then the eater.`);
    else if(a==='shroom')k.say('Mushrooms are decomposers. Tap a living thing first, then the mushroom, to show it breaking down dead things.');
    else k.say(`${PL[b]?PL[b][0].toUpperCase()+PL[b].slice(1):O[b].n} don't eat ${a==='sun'?'sunlight':PL[a]||O[a].n.toLowerCase()} in this habitat. Try another arrow.`)}
  function after(){const real=links.filter(l=>has(l[0],l[1])).length;if(real>=10)k.goal('ten');
    // chain: grass → ... → hawk using player links
    const adj={};links.forEach(([a,b])=>(adj[a]=adj[a]||[]).push(b));const seen=new Set(['grass']),q=['grass'];while(q.length){const c=q.shift();(adj[c]||[]).forEach(n=>{if(!seen.has(n)){seen.add(n);q.push(n)}})}
    if(seen.has('hawk')){if(k.goal('chain'))k.say('A food chain from grass to hawk! The energy from the Sun travels all the way to the top predator.')}}
  function whatIf(){if(!sel||sel==='sun'||sel==='shroom'){k.say('Pick an animal or plant first (tap it), then press What if it disappears?');return}
    gone=sel;const up=EDGES.filter(e=>e[1]===gone).map(e=>e[0]).filter(x=>x!=='sun'),down=EDGES.filter(e=>e[0]===gone).map(e=>e[1]);
    k.goal('what');k.say(`If the ${PL[gone]} disappear${gone==='grass'?'s':''}: ${down.length?down.map(x=>PL[x]).join(', ')+' lose food and go down':'nothing eats it here'}${up.length?'; '+up.map(x=>PL[x]).join(', ')+' are not eaten as much and go up':''}. One change ripples through the whole web.`)}
  const g=k.group('');k.button(g,'❓ What if it disappears?',whatIf);k.button(g,'Bring everything back',()=>{gone=null;k.say('Everything is back.')});k.button(g,'Erase arrows',()=>{links=[];k.say('Arrows erased.')});
  k.on('pointerdown',p=>{const id=hit(p);if(!id){sel=null;return}if(id===gone){k.say('That one is gone right now. Press Bring everything back.');return}
    if(sel&&sel!==id){link(sel,id);sel=null}else sel=id===sel?null:id});
  function arrow(a,b,col,w){const A=O[a],B=O[b];const ang=Math.atan2(B.y-A.y,B.x-A.x);const sx=A.x+Math.cos(ang)*(R+4),sy=A.y+Math.sin(ang)*(R+4),ex=B.x-Math.cos(ang)*(R+6),ey=B.y-Math.sin(ang)*(R+6);
    ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=w||3;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);ctx.stroke();ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex-Math.cos(ang-0.4)*14,ey-Math.sin(ang-0.4)*14);ctx.lineTo(ex-Math.cos(ang+0.4)*14,ey-Math.sin(ang+0.4)*14);ctx.fill()}
  function draw(dt){ctx.clearRect(0,0,800,480);ctx.fillStyle='#132a1c';ctx.fillRect(0,0,800,480);ctx.fillStyle='#1a3624';ctx.fillRect(0,360,800,120);
    links.forEach(([a,b])=>arrow(a,b,b==='shroom'?'#c58cff':'#ffc83d'));
    if(flash){flash.t-=dt;arrow(flash.a,flash.b,'rgba(255,90,95,'+Math.max(0,flash.t)+')',3);if(flash.t<=0)flash=null}
    const up=gone?EDGES.filter(e=>e[1]===gone).map(e=>e[0]):[],down=gone?EDGES.filter(e=>e[0]===gone).map(e=>e[1]):[];
    for(const id in O){const o=O[id];const off=id===gone;ctx.globalAlpha=off?0.25:1;ctx.fillStyle=sel===id?'#3a2f0c':'#0f1b26';ctx.strokeStyle=sel===id?'#ffc83d':o.role==='producer'?'#5fd17a':o.role==='decomposer'?'#c58cff':id==='sun'?'#ffc83d':'#9fd0ff';ctx.lineWidth=sel===id?4:2.5;
      ctx.beginPath();ctx.arc(o.x,o.y,R,0,7);ctx.fill();ctx.stroke();ctx.font='30px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.e,o.x,o.y+1);ctx.textBaseline='alphabetic';
      ctx.fillStyle='#eef4fb';ctx.font='bold 13px system-ui';ctx.fillText(o.n,o.x,o.y+R+16);ctx.globalAlpha=1;
      if(up.includes(id)&&id!=='sun'){ctx.fillStyle='#7dffa1';ctx.font='bold 22px system-ui';ctx.fillText('▲',o.x+R+10,o.y)}if(down.includes(id)){ctx.fillStyle='#ff8a8d';ctx.font='bold 22px system-ui';ctx.fillText('▼',o.x+R+10,o.y)}
      if(off){ctx.strokeStyle='#ff5a5f';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(o.x-22,o.y-22);ctx.lineTo(o.x+22,o.y+22);ctx.stroke()}}
    ctx.textAlign='left';ctx.fillStyle='#152634';ctx.fillRect(610,20,175,120);ctx.strokeStyle='#2c4760';ctx.strokeRect(610,20,175,120);ctx.font='bold 14px system-ui';ctx.fillStyle='#ffc83d';ctx.fillText('Key',622,40);
    ctx.font='13px system-ui';[['#5fd17a','Producer'],['#9fd0ff','Consumer'],['#c58cff','Decomposer'],['#ffc83d','→ energy flows to the eater']].forEach(([c,t],i)=>{ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(630,60+i*22,6,0,7);ctx.stroke();ctx.fillStyle='#eef4fb';ctx.fillText(t,642,64+i*22)});
    ctx.fillStyle='#eef4fb';ctx.font='bold 15px system-ui';ctx.fillText(`Arrows: ${links.filter(l=>has(l[0],l[1])).length} correct`,610,165);
    if(sel){ctx.fillStyle='#ffc83d';ctx.font='bold 14px system-ui';ctx.fillText(`${O[sel].n} picked: now tap what eats it`,20,470)}}
  k.loop(draw);
  return{act(n,a){if(n==='link')link(a[0],a[1]);else if(n==='pick')sel=a;else if(n==='whatif'){sel=a;whatIf()}else if(n==='state')return{links:links.slice(),gone,sel}}}
}};
})();
