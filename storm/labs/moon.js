(function(){
'use strict';
const CYCLE=29.5;
function phaseName(d){const f=d/CYCLE;if(f<0.03||f>0.97)return'New moon';if(f<0.22)return'Waxing crescent';if(f<0.28)return'First quarter';if(f<0.47)return'Waxing gibbous';if(f<0.53)return'Full moon';if(f<0.72)return'Waning gibbous';if(f<0.78)return'Third quarter';return'Waning crescent'}
window.HQ_LABS.moon={mount(k){
  const ctx=k.ctx;let day=0,hour=9,play=false;
  const g=k.group('Moon');
  const ds=k.slider(g,'Day of the cycle',0,29.5,0.5,0,v=>{day=v;check()},v=>'day '+v);
  const pb=k.button(g,'▶ Play a month',b=>{play=!play;b.textContent=play?'⏸ Pause':'▶ Play a month'});
  const g2=k.group('Sun');
  const hs=k.slider(g2,'Time of day',7,19,1,9,v=>{hour=v;sun()},v=>{const h=v%12||12;return h+(v<12?' AM':' PM')});
  function check(){const n=phaseName(day);
    const goal={'Full moon':'full','New moon':'new','First quarter':'quarter','Third quarter':'quarter','Waning crescent':'wane'}[n];
    const txt={'New moon':'New moon: the Moon is between Earth and the Sun. Its lit side faces away, so we can hardly see it.','Full moon':'Full moon: Earth is between the Sun and the Moon, so we see the whole sunlit half.',
      'First quarter':'First quarter: we see half of the Moon\'s face lit, on the right side. It is a quarter of the way around its orbit.','Third quarter':'Third quarter: half lit again, now on the left side. It is three quarters of the way around.',
      'Waning crescent':'Waning crescent: a thin sliver on the left, shrinking toward the new moon.','Waxing crescent':'Waxing crescent: a sliver on the right that grows each night.','Waxing gibbous':'Waxing gibbous: more than half lit, growing toward full.','Waning gibbous':'Waning gibbous: more than half lit, shrinking after full.'}[n];
    if(goal)k.goal(goal);k.say(txt+' The Sun always lights half of the Moon.')}
  function sun(){const len=shadowLen();if(hour===13||hour===12){k.goal('shadow');k.say('Around midday the Sun is highest in the sky, so the shadow is shortest. (In Texas, clock noon in winter is close to solar noon; in summer daylight time moves it to about 1:30 PM.)')}
    else k.say(`At ${hour%12||12} ${hour<12?'AM':'PM'} the Sun is in the ${hour<12?'east':'west'}, so the shadow points ${hour<12?'west':'east'}. Shadow length: ${len.toFixed(1)}× the pole.`)}
  function elev(){return Math.max(4,58-Math.abs(hour-12.5)*9.5)} // degrees; a simple winter-afternoon curve
  function shadowLen(){return 1/Math.tan(elev()*Math.PI/180)}
  function moonFace(cx,cy,r,d){const th=2*Math.PI*d/CYCLE,c=Math.cos(th);
    ctx.fillStyle='#2a3440';ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
    ctx.fillStyle='#f1ecd8';ctx.beginPath();const waxing=th<Math.PI;
    // the lit half (right if waxing, left if waning), then the terminator ellipse
    ctx.arc(cx,cy,r,-Math.PI/2,Math.PI/2,!waxing);ctx.ellipse(cx,cy,Math.abs(c)*r,r,0,Math.PI/2,-Math.PI/2,(waxing?c>0:c<0));ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.08)';[[-.3,-.2,.18],[.25,.3,.12],[.1,-.45,.1]].forEach(([a,b,s])=>{ctx.beginPath();ctx.arc(cx+a*r,cy+b*r,s*r,0,7);ctx.fill()})}
  function draw(dt){if(play){day=(day+dt*3)%CYCLE;ds.value=Math.round(day*2)/2;const lab=ds.closest('label');if(lab)lab.querySelector('b').textContent='day '+(Math.round(day*2)/2);
      const n=phaseName(day);if(n!==draw.last){draw.last=n;check()}}
    ctx.clearRect(0,0,800,480);ctx.fillStyle='#070d14';ctx.fillRect(0,0,800,480);
    // top-down orbit view
    ctx.fillStyle='rgba(255,220,120,.08)';ctx.fillRect(0,0,420,330);ctx.fillStyle='#ffc83d';ctx.font='bold 14px system-ui';ctx.textAlign='left';ctx.fillText('Sunlight →',12,24);
    for(let y=40;y<320;y+=36){ctx.strokeStyle='rgba(255,220,120,.25)';ctx.beginPath();ctx.moveTo(10,y);ctx.lineTo(60,y);ctx.stroke()}
    const ex=230,ey=170,R=110;ctx.strokeStyle='rgba(255,255,255,.2)';ctx.setLineDash([4,6]);ctx.beginPath();ctx.arc(ex,ey,R,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#2f78b8';ctx.beginPath();ctx.arc(ex,ey,26,0,7);ctx.fill();ctx.fillStyle='#0b141c';ctx.beginPath();ctx.arc(ex,ey,26,-Math.PI/2,Math.PI/2);ctx.fill();ctx.fillStyle='#eef4fb';ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.fillText('Earth',ex,ey+44);
    const th=2*Math.PI*day/CYCLE,mx=ex-Math.cos(th)*R,my=ey+Math.sin(th)*R; // new moon on the Sun side; moves counterclockwise as seen from above the North Pole
    ctx.fillStyle='#f1ecd8';ctx.beginPath();ctx.arc(mx,my,13,0,7);ctx.fill();ctx.fillStyle='#2a3440';ctx.beginPath();ctx.arc(mx,my,13,-Math.PI/2,Math.PI/2);ctx.fill();
    ctx.fillStyle='#eef4fb';ctx.fillText('Moon',mx,my-20);
    // what you see
    ctx.fillStyle='#0b141c';ctx.fillRect(440,10,350,320);ctx.fillStyle='#ffc83d';ctx.font='bold 14px system-ui';ctx.fillText('What you see from Texas tonight',615,32);
    for(let i=0;i<40;i++){ctx.fillStyle='rgba(255,255,255,'+(0.2+((i*37)%10)/20)+')';ctx.fillRect(450+(i*83)%330,40+(i*47)%270,1.5,1.5)}
    moonFace(615,165,95,day);ctx.fillStyle='#eef4fb';ctx.font='bold 20px system-ui';ctx.fillText(phaseName(day),615,300);
    // shadow strip
    ctx.fillStyle='#16283a';ctx.fillRect(0,340,800,140);const e=elev(),az=(hour-7)/12;const sx=60+az*680,sy=470-Math.sin(e*Math.PI/180)*120;
    ctx.fillStyle='#ffc83d';ctx.beginPath();ctx.arc(sx,sy,14,0,7);ctx.fill();ctx.fillStyle='#a8bccf';ctx.font='12px system-ui';ctx.fillText('East',30,470);ctx.fillText('West',770,470);
    ctx.fillStyle='#3d5a3d';ctx.fillRect(0,440,800,40);const px=400,ph=60,L=Math.min(330,shadowLen()*ph);const dir=hour<12.5?1:-1;
    ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.moveTo(px,440);ctx.lineTo(px+dir*L,440);ctx.lineTo(px+dir*L,446);ctx.lineTo(px,446);ctx.fill();
    ctx.fillStyle='#d7dde2';ctx.fillRect(px-3,440-ph,6,ph);ctx.fillStyle='#ff5a5f';ctx.fillRect(px+3,440-ph,22,12)}
  k.loop(draw);check();
  return{act(n,a){if(n==='day'){day=a;check()}else if(n==='hour'){hour=a;sun()}else if(n==='state')return{day,hour,phase:phaseName(day),shadow:shadowLen()}}}
}};
})();
