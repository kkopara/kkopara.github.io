(function(){
'use strict';
const KIND={dry:{n:'Clear skies',top:0},cumulus:{n:'Fair-weather cumulus',top:90},tower:{n:'Towering cumulus (rain shower)',top:170},thunder:{n:'Thunderstorm',top:235},super:{n:'Supercell',top:240},tornado:{n:'Tornadic supercell',top:240}};
function decide(m,i,lift,sh){if(m<30)return'dry';if(i<35&&!lift)return'cumulus';if(i<35)return'cumulus';if(i<65||!lift||m<50)return'tower';if(sh<55)return'thunder';if(sh>=80&&m>=70)return'tornado';return'super'}
window.HQ_LABS.storm={mount(k){
  const ctx=k.ctx;let moist=60,inst=50,lift=true,shear=20,kind=null,grow=0,t=0,flash=0;
  const g=k.group('Ingredients');
  k.slider(g,'Moisture',0,100,10,moist,v=>{moist=v},v=>v<30?'dry':v<60?'humid':'very humid');
  k.slider(g,'Unstable air',0,100,10,inst,v=>{inst=v},v=>v<35?'stable':v<65?'unstable':'very unstable');
  k.slider(g,'Wind shear',0,100,10,shear,v=>{shear=v},v=>v<55?'weak':v<80?'strong':'extreme');
  const g2=k.group('');k.choice(g2,[{label:'Cold front (lift)',v:true},{label:'No front',v:false}],true,v=>{lift=v});
  k.button(g2,'⛈️ Build the storm',()=>build(),'pri');
  function build(){kind=decide(moist,inst,lift,shear);grow=0;
    const why={dry:'Too dry: rising air never has enough water vapor to condense into a cloud. No storm today.',
      cumulus:inst<35?'Puffy cumulus: warm moist air rose a little, cooled and condensed. The air is too stable to go higher.':'Puffy cumulus.',
      tower:!lift?'Towering cumulus: the air is unstable, but nothing lifts it hard enough to start a big storm. Add a cold front.':m50()?'Towering cumulus with a rain shower: it needs more moisture to become a full thunderstorm.':'Towering cumulus with a rain shower. More unstable air would push it higher.',
      thunder:'Thunderstorm! Moisture, unstable air and lift from the front built a cumulonimbus with an anvil top. Lightning heats the air and makes thunder.',
      super:'Supercell! Strong wind shear made the updraft rotate. Look for the wall cloud under the storm.',
      tornado:'TORNADO! A supercell with extreme shear and very humid air near the ground. Tornado warning: get to the lowest floor, in a small inside room.'}[kind];
    k.say(why);const map={dry:'dry',cumulus:'cloud',thunder:'thunder',super:'super',tornado:'tornado'};if(map[kind])k.goal(map[kind]);if(kind==='super'||kind==='tornado')k.goal('thunder');if(kind==='tornado')k.goal('super');if(kind!=='dry')k.goal('cloud')}
  const m50=()=>moist<50;
  function cloud(cx,base,top,w,col){ctx.fillStyle=col;const n=9;for(let i=0;i<n;i++){const f=i/(n-1),y=base-(base-top)*f,r=w*(0.55-0.25*f)+Math.sin(i*2.1+t)*3;ctx.beginPath();ctx.arc(cx+Math.sin(i*1.7)*w*0.18,y,r,0,7);ctx.fill()}}
  function draw(dt){t+=dt;if(kind)grow=Math.min(1,grow+dt/3);
    const night=kind==='thunder'||kind==='super'||kind==='tornado';
    const sky=ctx.createLinearGradient(0,0,0,480);sky.addColorStop(0,night&&grow>0.6?'#2a3542':'#3d6f9e');sky.addColorStop(1,night&&grow>0.6?'#55606b':'#9cc7ea');ctx.fillStyle=sky;ctx.fillRect(0,0,800,480);
    ctx.fillStyle='#5c6b35';ctx.fillRect(0,410,800,70);ctx.fillStyle='#3a3a3a';ctx.fillRect(0,440,800,12);
    // chase truck for scale
    ctx.fillStyle='#ff7a1a';ctx.fillRect(110,418,40,14);ctx.fillStyle='#111';ctx.beginPath();ctx.arc(118,434,5,0,7);ctx.arc(144,434,5,0,7);ctx.fill();
    // front
    if(lift){ctx.strokeStyle='#4ea3ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(40,400);ctx.lineTo(240,400);ctx.stroke();ctx.fillStyle='#4ea3ff';for(let x=50;x<240;x+=30){ctx.beginPath();ctx.moveTo(x,400);ctx.lineTo(x+10,388);ctx.lineTo(x+20,400);ctx.fill()}ctx.font='12px system-ui';ctx.fillText('cold front',100,384)}
    if(kind&&kind!=='dry'){const K=KIND[kind],base=kind==='cumulus'?250:290,top=base-K.top*grow,cx=470,w=kind==='cumulus'?70:120;
      const col=night?'#c9ced4':'#ffffff';
      if(kind==='super'||kind==='tornado'){ctx.save();ctx.translate(cx,base);ctx.scale(1,0.35);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;for(let r=60;r<170;r+=26){ctx.beginPath();ctx.arc(0,0,r,t*1.5+r,t*1.5+r+2.4);ctx.stroke()}ctx.restore()}
      cloud(cx,base,top,w*(0.6+0.4*grow),col);
      if((kind==='thunder'||kind==='super'||kind==='tornado')&&grow>0.85){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(cx+60,top+10,220,26,0,0,7);ctx.fill();ctx.fillStyle='#eef4fb';ctx.font='12px system-ui';ctx.textAlign='left';ctx.fillText('anvil',cx+200,top-20)}
      ctx.fillStyle='rgba(60,70,80,.85)';ctx.fillRect(cx-w*0.8,base-6,w*1.6,16);
      if(kind!=='cumulus'&&grow>0.6){ctx.fillStyle='rgba(120,150,180,.45)';ctx.fillRect(cx+10,base+10,90,400-base)}
      if((kind==='super'||kind==='tornado')&&grow>0.7){ctx.fillStyle='#4a535c';ctx.fillRect(cx-70,base+8,70,22);ctx.fillStyle='#eef4fb';ctx.font='12px system-ui';ctx.textAlign='right';ctx.fillText('wall cloud',cx-74,base+24)}
      if(kind==='tornado'&&grow>0.9){ctx.fillStyle='#2b3138';ctx.beginPath();ctx.moveTo(cx-60,base+28);ctx.quadraticCurveTo(cx-40+Math.sin(t*3)*6,320,cx-30+Math.sin(t*2)*10,410);ctx.lineTo(cx-22+Math.sin(t*2)*10,410);ctx.quadraticCurveTo(cx-20,320,cx-20,base+28);ctx.fill();
        ctx.fillStyle='rgba(150,120,90,.5)';ctx.beginPath();ctx.ellipse(cx-26+Math.sin(t*2)*10,408,30,10,0,0,7);ctx.fill()}
      if(night&&grow>0.85){flash-=dt;if(flash<=0){flash=1.2+Math.random()*1.5;draw.bolt=0.15}if(draw.bolt>0){draw.bolt-=dt;ctx.strokeStyle='#fff7b0';ctx.lineWidth=3;ctx.beginPath();let x=cx+40,y=base+10;ctx.moveTo(x,y);while(y<405){x+=(Math.random()-.5)*30;y+=25;ctx.lineTo(x,y)}ctx.stroke()}}}
    // ingredient panel
    ctx.textAlign='left';ctx.fillStyle='rgba(14,26,36,.85)';ctx.fillRect(20,20,250,130);ctx.fillStyle='#ffc83d';ctx.font='bold 14px system-ui';ctx.fillText(kind?KIND[kind].n:'Set the ingredients',32,42);
    [['Moisture',moist],['Unstable air',inst],['Wind shear',shear]].forEach(([n,v],i)=>{ctx.fillStyle='#a8bccf';ctx.font='12px system-ui';ctx.fillText(n,32,66+i*26);ctx.fillStyle='#0b141c';ctx.fillRect(120,56+i*26,138,12);ctx.fillStyle='#4ea3ff';ctx.fillRect(120,56+i*26,138*v/100,12)});
    ctx.fillStyle='#a8bccf';ctx.fillText('Lift: '+(lift?'cold front':'none'),32,140)}
  k.loop(draw);
  return{act(n,a){if(n==='set'){if(a.moist!=null)moist=a.moist;if(a.inst!=null)inst=a.inst;if(a.lift!=null)lift=a.lift;if(a.shear!=null)shear=a.shear}else if(n==='build')build();else if(n==='state')return{kind,moist,inst,lift,shear}}}
}};
})();
