window.HQ_WARDROBE = [
  {slot:'head',  id:'sh_startiara', nm:'Star tiara',          price:250},
  {slot:'head',  id:'sh_tophat',    nm:'Stage top hat',       price:300},
  {slot:'glasses',id:'sh_masq',     nm:'Masquerade mask',     price:300},
  {slot:'neck',  id:'sh_starpend',  nm:'Star pendant',        price:200},
  {slot:'hold',  id:'sh_rose',      nm:'Opening-night rose',  price:200},
  {slot:'hold',  id:'sh_script',    nm:'Script',              price:250},
  {slot:'hold',  id:'sh_fan',       nm:'Folding fan',         price:350},
  {slot:'back',  id:'sh_velvet',    nm:'Velvet curtain cape', price:500}
];
window.HQ_PRIZES = [
  {id:'movie',  nm:'Pick the family movie for movie night', price:500},
  {id:'peach',  nm:'45 minutes of Princess Peach on the Switch', price:600},
  {id:'vr',     nm:'Extra VR time with Dad (30 minutes)', price:700},
  {id:'late',   nm:'Stay up 30 minutes later on a weekend night', price:800},
  {id:'cook',   nm:'Cook a recipe from the anime cookbook with Dad', price:1200},
  {id:'ddd',    nm:'Choose the next Daddy Daughter Day activity', price:1500},
  {id:'manga',  nm:'A manga volume from your wishlist', price:3000}
];
window.HQ_WARDROBE_ADD = function(cat,h){
  const {P,C,E,ST,R,starD,flower,f1,CX}=h;
  Object.assign(cat.head,{
    sh_startiara:{shop:'head:sh_startiara',nm:'Star tiara',c:'#ffd166',d:k=>ST('M102 76Q150 50 198 76',k.L,8)+ST('M102 76Q150 50 198 76',k.F,4.4)+P(starD(150,40,20,8.5),k.F,k.L,2.2)+C(150,40,4,'#ff7eb6','#c2306f',1.4)+P(starD(118,64,7,3),k.F,k.L,1.6)+P(starD(182,64,7,3),k.F,k.L,1.6)},
    sh_tophat:{shop:'head:sh_tophat',nm:'Stage top hat',c:'#2b2738',d:k=>E(150,70,70,12,k.F,k.L)+P('M114 70L119 4L181 4L186 70Z',k.F,k.L)+P('M116 52L184 52L185 66L115 66Z','#c2224f',k.L,2)+P(starD(170,59,6,2.6),'#ffd166')}
  });
  Object.assign(cat.glasses,{
    sh_masq:{shop:'glasses:sh_masq',nm:'Masquerade mask',c:'#8b5cf6',d:k=>`<path fill-rule="evenodd" d="M84 124Q86 104 112 106Q150 114 188 106Q214 104 216 124Q214 148 188 148Q160 144 150 134Q140 144 112 148Q86 148 84 124ZM110 128a14 11 0 1 0 28 0a14 11 0 1 0 -28 0ZM162 128a14 11 0 1 0 28 0a14 11 0 1 0 -28 0Z" fill="${k.F}" stroke="${k.L}" stroke-width="2.4"/>`+P('M212 114Q240 70 232 40Q222 78 206 108Z','#ffd166',k.L,1.8)+P('M214 120Q252 96 256 64Q238 96 210 114Z','#ff7eb6',k.L,1.8)+C(96,118,2.6,'#ffd166')+C(204,118,2.6,'#ffd166')}
  });
  Object.assign(cat.neck,{
    sh_starpend:{shop:'neck:sh_starpend',nm:'Star pendant',c:'#ffd166',d:k=>ST('M126 204Q150 236 174 204','#e0b25d',1.8)+P(starD(150,238,11,4.6),k.F,k.L,2)+C(150,238,2.4,'#ffffff')}
  });
  Object.assign(cat.hold,{
    sh_rose:{shop:'hold:sh_rose',nm:'Opening-night rose',c:'#e8384f',d:(k,x,y)=>ST(`M${f1(x)} ${f1(y+14)}L${f1(x+8)} ${f1(y-50)}`,'#3fbf6f',3.4)+P(`M${f1(x+4)} ${f1(y-22)}q-14 -4 -16 -14q12 0 16 10z`,'#5ee6a0','#2fa37f',1.4)+C(x+9,y-58,11,k.F,k.L)+ST(`M${f1(x+3)} ${f1(y-60)}q6 -6 12 0q-6 6 -12 0`,k.L,1.4)},
    sh_script:{shop:'hold:sh_script',nm:'Script',c:'#fff6e8',d:(k,x,y)=>R(x-6,y-44,36,46,3,k.F,k.L)+R(x-2,y-48,36,46,3,k.F,k.L)+ST(`M${f1(x+4)} ${f1(y-36)}h22M${f1(x+4)} ${f1(y-28)}h18M${f1(x+4)} ${f1(y-20)}h22M${f1(x+4)} ${f1(y-12)}h14`,'#7a6a90',1.6)},
    sh_fan:{shop:'hold:sh_fan',nm:'Folding fan',c:'#ff7eb6',d:(k,x,y)=>{let o='';for(let i=0;i<7;i++){const a=(-160+i*20)*Math.PI/180,b=(-140+i*20)*Math.PI/180;o+=P(`M${f1(x)} ${f1(y)}L${f1(x+46*Math.cos(a))} ${f1(y+46*Math.sin(a))}L${f1(x+46*Math.cos(b))} ${f1(y+46*Math.sin(b))}Z`,i%2?k.F:'#ffffff',k.L,1.6)}return o+C(x,y,3.5,'#ffd166',k.L,1.4)}}
  });
  Object.assign(cat.back,{
    sh_velvet:{shop:'back:sh_velvet',nm:'Velvet curtain cape',c:'#c2224f',d:k=>{const g=k.g,d=`M${f1(CX-g.sw+6)} 210L${f1(CX+g.sw-6)} 210L${CX+98} 472Q150 490 ${CX-98} 472Z`;return P(d,k.F,'#ffd166',4)+ST(`M${CX-40} 230L${CX-60} 470M${CX} 232L${CX} 482M${CX+40} 230L${CX+60} 470`,'#1a1026',2,' opacity=".18"')}}
  });
};
