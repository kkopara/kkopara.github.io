(function(){
'use strict';
const N=160,DX=5,LAKE=112,LEVEL=330; // columns 0..159 (5 px each); lake from column 112; lake surface y=330
window.HQ_LABS.erosion={mount(k){
  const ctx=k.ctx;let flow=0,steep=1,cover='bare',h=new Float32Array(N),h0,pour=false,eroded=0,deposited=0,coverRun=0;
  function build(){for(let i=0;i<N;i++){const x=i/LAKE;h[i]=i<LAKE?40+(1-x)*170*steep+Math.sin(i*0.7)*2:40}h0=h.slice();eroded=0;deposited=0}
  build();
  function carved(){let tot=0,cut=0;for(let i=0;i<LAKE;i++){tot+=h0[i]-40;cut+=Math.max(0,h0[i]-h[i])}return tot?cut/tot:0}
  const g=k.group('Water');
  function setFlow(v){flow=v;if(v===3){k.goal('flood');k.say('Flood! Lots of fast water carries away much more sand.')}}
  k.slider(g,'Water flow',0,3,1,0,setFlow,v=>['off','trickle','stream','flood'][v]);
  const g2=k.group('Hill');
  k.slider(g2,'Steepness',1,2,0.5,1,v=>{steep=v;build();k.say(v===2?'A steep hill: water will run down it faster.':'The hill is rebuilt.')},v=>v===1?'gentle':v===1.5?'medium':'steep');
  k.choice(g2,[{label:'Bare sand',v:'bare'},{label:'Grass',v:'grass'},{label:'Rocks',v:'rocks'}],'bare',v=>{cover=v;coverRun=0;k.say(v==='bare'?'Bare sand washes away easily.':v==='grass'?'Grass roots grip the sand.':'Rocks cover the sand and slow the water.')});
  const g3=k.group('');const pb=k.button(g3,'💧 Pour water',b=>{pour=!pour;if(pour&&!flow){flow=1}b.classList.toggle('sel',pour);b.textContent=pour?'💧 Pouring...':'💧 Pour water'},'pri');
  k.button(g3,'Rebuild the hill',()=>{build();k.say('A fresh sand hill.')});
  const K={bare:1,grass:0.12,rocks:0.25};
  let s=0;
  function step(dt){
    if(pour&&flow>0){const Q=[0,0.6,1.2,2.4][flow];const sub=3;for(let u=0;u<sub;u++){let carried=0;
      for(let i=0;i<N-1;i++){const slope=Math.max(0,(h[i]-h[i+1])/DX);const inLake=i>=LAKE-2;
        const cap=inLake?0:Q*slope*40*K[cover];
        if(carried<cap){const e=Math.min((cap-carried)*0.25*dt*30/sub,Math.max(0,h[i]-40-(i<LAKE?0:0)));h[i]-=e;carried+=e;if(i<LAKE)eroded+=e}
        else{const d=(carried-cap)*(inLake?0.35:0.25);h[i]+=d;carried-=d;if(i>=LAKE-4)deposited+=d}}
      h[N-1]+=carried}
      // smooth tiny spikes so sand forms piles, not needles
      for(let i=1;i<N-1;i++){const m=(h[i-1]+h[i+1])/2;if(h[i]-m>3){const x=0.2*(h[i]-m);h[i]-=x;h[i-1]+=x/2;h[i+1]+=x/2}}
      if(cover!=='bare')coverRun+=dt;}
    const lost=carved();
    if(lost>0.05&&k.goal('erode'))k.say('Erosion! The fast water picked up sand and carried it downhill.');
    if(deposited>120&&k.goal('delta'))k.say('A delta! Where the water slows down in the lake, it drops its sand. That is deposition.');
    if(steep===2&&pour&&flow>0&&lost>0.03)k.goal('steep');
    if(coverRun>4&&flow>=2&&k.goal('cover'))k.say(`With ${cover} on the hill, much less sand washes away. Roots and rocks hold the soil in place.`);
    draw(lost)}
  function draw(lost){ctx.clearRect(0,0,800,480);ctx.fillStyle='#16283a';ctx.fillRect(0,0,800,480);
    // lake
    ctx.fillStyle='#2f78b8';ctx.fillRect(LAKE*DX-20,LEVEL,800,480-LEVEL);
    // sand
    ctx.fillStyle='#d8b56a';ctx.beginPath();ctx.moveTo(0,480);for(let i=0;i<N;i++)ctx.lineTo(i*DX,480-h[i]-60);ctx.lineTo(800,480);ctx.fill();
    ctx.fillStyle='#b8954e';ctx.beginPath();ctx.moveTo(0,480);for(let i=0;i<N;i++)ctx.lineTo(i*DX,480-Math.min(h[i],h0[i])*0.4-60);ctx.lineTo(800,480);ctx.fill();
    // delta highlight
    for(let i=LAKE-4;i<N;i++){const d=h[i]-h0[i];if(d>1){ctx.fillStyle='rgba(255,200,61,.55)';ctx.fillRect(i*DX,480-h[i]-60,DX,Math.min(d,40))}}
    // lake surface over the sand
    ctx.fillStyle='rgba(47,120,184,.55)';ctx.fillRect(LAKE*DX-20,LEVEL,800,Math.max(0,480-LEVEL));
    // cover
    if(cover==='grass'){ctx.strokeStyle='#5fd17a';ctx.lineWidth=2;for(let i=2;i<LAKE;i+=2){const y=480-h[i]-60;ctx.beginPath();ctx.moveTo(i*DX,y);ctx.lineTo(i*DX+2,y-9);ctx.stroke()}}
    if(cover==='rocks'){ctx.fillStyle='#8d949b';for(let i=3;i<LAKE;i+=5){const y=480-h[i]-60;ctx.beginPath();ctx.ellipse(i*DX,y-3,6,4,0,0,7);ctx.fill()}}
    // water running down the surface
    if(pour&&flow>0){ctx.strokeStyle='rgba(120,190,255,.9)';ctx.lineWidth=1+flow*2;ctx.beginPath();for(let i=0;i<LAKE;i++){const y=480-h[i]-62;i?ctx.lineTo(i*DX,y):ctx.moveTo(0,y)}ctx.stroke();
      ctx.fillStyle='#9fd0ff';const t=performance.now()/1000;for(let j=0;j<12;j++){const i=Math.floor(((t*25*flow+j*9)%LAKE));ctx.beginPath();ctx.arc(i*DX,480-h[i]-64,2.5,0,7);ctx.fill()}
      ctx.fillStyle='#4ea3ff';ctx.fillRect(4,480-h[0]-120,14,58)}
    // meters
    ctx.fillStyle='#152634';ctx.fillRect(560,20,220,90);ctx.strokeStyle='#2c4760';ctx.strokeRect(560,20,220,90);ctx.font='bold 14px system-ui';ctx.textAlign='left';ctx.fillStyle='#ffc83d';ctx.fillText('Hill washed away',572,42);
    ctx.fillStyle='#0b141c';ctx.fillRect(572,50,196,12);ctx.fillStyle='#ff8a8d';ctx.fillRect(572,50,196*Math.min(1,Math.max(0,lost)),12);ctx.fillStyle='#eef4fb';ctx.font='13px system-ui';ctx.fillText(Math.round(Math.max(0,lost)*100)+'% of the hill carved away',572,80);
    ctx.fillStyle='#ffc83d';ctx.fillText('yellow = new delta sand',572,100)}
  k.loop(step);
  return{act(n,a){if(n==='set'){if(a.flow!=null)setFlow(a.flow);if(a.steep!=null){steep=a.steep;build()}if(a.cover)cover=a.cover,coverRun=0;if(a.pour!=null&&a.pour!==pour)pb.click()}
    else if(n==='run'){for(let i=0;i<(a||60);i++)step(1/30)}else if(n==='state'){return{lost:carved(),deposited,flow,steep,cover,pour,sand:h.reduce((x,v)=>x+v,0)}}}}
}};
})();
