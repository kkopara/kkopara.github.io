(function(){
const T=window.HQ_TX_MAP||null,k=24,P=([lon,lat])=>[+((lon+106.8)*k).toFixed(1),+((36.7-lat)*k).toFixed(1)];
const NAMES={mb:'Mountains and Basins',gp:'Great Plains',ncp:'North Central Plains',cp:'Coastal Plains'};
const AT={mb:[P([-104.6,30.9])],gp:[P([-101.6,33.4])],ncp:[P([-99.0,32.6])],cp:[P([-96.0,31.0])]};
function txArt(extra){if(!T)return{vb:[320,270],bg:'',regions:[]};
  const regions=Object.keys(NAMES).map(id=>({id,name:NAMES[id],poly:T.regions[id].poly.map(P),at:AT[id][0]}));
  const FILL={mb:'#4a3f5c',gp:'#3d5a3e',ncp:'#5a4a32',cp:'#2f4f6b'};
  const bg=Object.keys(NAMES).map(id=>`<polygon points="${T.regions[id].poly.map(P).map(p=>p.join(',')).join(' ')}" fill="${FILL[id]}" stroke="#0e1a24" stroke-width="1.5"/>`).join('')+
    `<polygon points="${T.outline.map(P).map(p=>p.join(',')).join(' ')}" fill="none" stroke="#eef4fb" stroke-width="2.5"/><text x="316" y="226" fill="#9fd0ff" font-size="12" text-anchor="end">Gulf of Mexico</text><g transform="translate(26 236)"><path d="M0 -16 L5 0 L0 -4 L-5 0 Z" fill="#ffc83d"/><text x="0" y="12" fill="#ffc83d" font-size="11" text-anchor="middle">N</text></g>`;
  return{vb:[320,270],bg,fg:extra||'',regions}}
const hou=P([-95.37,29.76]);
const mountain={vb:[600,300],
  bg:`<path d="M30 250 H170 L320 62 L470 230 H580" fill="none" stroke="#ff7a1a" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><text x="24" y="32" class="qt-lab" font-size="20">Story mountain</text>`,
  regions:[{id:'expo',name:'The beginning (exposition): characters and setting',rect:[30,214,140,62],at:[100,270]},
    {id:'rise',name:'Rising action: the problem grows',poly:[[176,262],[332,72],[304,46],[150,238]],at:[232,156]},
    {id:'climax',name:'The climax: the most exciting part',circle:[320,62,34],at:[320,62]},
    {id:'fall',name:'Falling action: things calm down',poly:[[322,82],[350,54],[492,214],[462,244]],at:[407,150]},
    {id:'end',name:'The resolution: how it ends',rect:[470,196,110,80],at:[528,264]}]};
const river={vb:[600,320],
  bg:`<rect width="600" height="320" fill="#24394d"/><rect y="150" width="600" height="170" fill="#6b6a35"/><rect x="548" y="0" width="52" height="320" fill="#2f6fa8"/>
   <polygon points="0,210 70,58 130,170 180,96 262,210" fill="#7d8b97"/><polygon points="52,96 70,58 88,96" fill="#eef2f5"/><polygon points="166,124 180,96 194,124" fill="#eef2f5"/>
   <path d="M150 170 C210 175 230 200 280 192 S 380 205 430 232 S 500 250 548 262" fill="none" stroke="#5fb0ff" stroke-width="12" stroke-linecap="round"/>
   <path d="M268 178 L292 172 M268 206 L292 212" stroke="#4b3b22" stroke-width="5"/>
   <polygon points="474,248 548,214 548,312 486,312" fill="#c9a14a" opacity=".85"/><path d="M490 262 L548 240 M496 280 L548 268 M500 298 L548 292" stroke="#5fb0ff" stroke-width="4"/>
   <text x="574" y="30" fill="#e6f3ff" font-size="14" text-anchor="middle">sea</text>`,
  regions:[{id:'peak',name:'The mountain top',poly:[[32,128],[70,52],[108,128]],at:[70,104]},
    {id:'canyon',name:'The canyon the river is carving',poly:[[232,160],[330,172],[330,222],[232,210]],at:[282,192]},
    {id:'flat',name:'Flat land far from the river',rect:[318,40,130,80],at:[383,80]},
    {id:'delta',name:"The delta at the river's mouth",poly:[[472,246],[548,212],[548,314],[484,314]],at:[516,278]},
    {id:'sea',name:'The open sea',rect:[550,40,48,150],at:[574,110]}]};
const moon={vb:[600,300],
  bg:`<circle cx="0" cy="150" r="78" fill="#ffc83d"/><path d="M90 110 h50 M96 150 h56 M90 190 h50" stroke="#ffc83d" stroke-width="5" stroke-linecap="round"/><path d="M140 102 l12 8 -12 8 M152 142 l12 8 -12 8 M140 182 l12 8 -12 8" fill="none" stroke="#ffc83d" stroke-width="4"/>
   <circle cx="300" cy="150" r="110" fill="none" stroke="#a8bccf" stroke-width="2" stroke-dasharray="6 8"/>
   <circle cx="300" cy="150" r="34" fill="#1d3b6b"/><path d="M300 116 a34 34 0 0 0 0 68 z" fill="#6fa8ff"/>
   ${[[190,150],[300,40],[410,150],[300,260]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="20" fill="#3a4654"/><path d="M${x} ${y-20} a20 20 0 0 0 0 40 z" fill="#e8edf2"/>`).join('')}
   <text x="22" y="40" class="qt-lab" font-size="18">Sun</text><text x="300" y="205" class="qt-lab" font-size="16" text-anchor="middle">Earth</text>`,
  regions:[{id:'left',name:'Between Earth and the Sun (a new moon)',circle:[190,150,26],at:[190,238]},{id:'top',name:'Off to one side of Earth (a quarter moon)',circle:[300,40,26],at:[358,40]},
    {id:'right',name:'On the far side of Earth from the Sun (a full moon)',circle:[410,150,26],at:[468,150]},{id:'bottom',name:'Off to the other side of Earth (a quarter moon)',circle:[300,260,26],at:[358,262]}]};

window.HQ_QITEMS = [
  {id:'sq-m-div12',t:'multi',sub:'math',teks:'m4.4e',pick:2,q:'Which division problems have a quotient of 12?',c:['48 ÷ 4','60 ÷ 5','36 ÷ 4','72 ÷ 8','84 ÷ 6'],ok:[0,1],
   why:'48 ÷ 4 = 12 because 4 × 12 = 48, and 60 ÷ 5 = 12 because 5 × 12 = 60. The others are 9, 9 and 14.'},
  {id:'sq-m-rem4',t:'multi',sub:'math',teks:'m4.4e',pick:'all',q:'Which numbers leave a remainder when you divide them by 4?',c:['26','32','45','60','71'],ok:[0,2,4],
   why:'4 × 8 = 32 and 4 × 15 = 60, so those divide evenly. 26 ÷ 4 is 6 R2, 45 ÷ 4 is 11 R1, and 71 ÷ 4 is 17 R3.'},
  {id:'sq-m-dist',t:'order',sub:'math',teks:'m4.2',q:'Four storm chasers counted lightning flashes in one season. Put their counts in order from least to greatest (top = least).',items:['45,089 flashes','45,908 flashes','45,980 flashes','54,089 flashes'],
   why:'Compare from the left. Three start with 45 thousand, so look at the hundreds: 0, 9, 9. Then the tens break the tie: 45,908 is less than 45,980. 54,089 has 54 thousand, the most.'},
  {id:'sq-m-long',t:'order',sub:'math',teks:'m4.4e',q:'Put the steps for 156 ÷ 6 in order, the way long division goes.',
   items:['Divide: 15 ÷ 6 is 2. Write 2 over the 5.','Multiply 2 × 6 = 12, then subtract: 15 − 12 = 3.','Bring down the 6 to make 36.','Divide: 36 ÷ 6 = 6. So 156 ÷ 6 = 26.'],
   why:'Long division repeats divide, multiply, subtract, bring down. 6 × 26 = 156, so the answer checks out.'},
  {id:'sq-m-facts',t:'match',sub:'math',teks:'m4.4d',q:'Match each problem to its answer.',pairs:[['7 × 30','210'],['240 ÷ 6','40'],['25 × 4','100'],['96 ÷ 8','12']],
   why:'7 × 3 tens is 21 tens = 210. 24 tens ÷ 6 = 4 tens = 40. 25 × 4 = 100, like four quarters. 8 × 12 = 96.'},
  {id:'sq-m-eqfr',t:'match',sub:'math',teks:'m4.3',q:'Match each fraction to the fraction that names the same amount.',pairs:[['1/2','4/8'],['1/3','2/6'],['3/4','6/8'],['2/5','4/10']],
   why:'Multiply the top and the bottom by the same number: 1/2 = 4/8 (× 4), 1/3 = 2/6 (× 2), 3/4 = 6/8 (× 2), 2/5 = 4/10 (× 2).'},
  {id:'sq-m-by3',t:'sort',sub:'math',teks:'m4.4e',q:'Sort the numbers: does 3 go into them evenly, or is there a remainder?',bins:['Divides evenly by 3','Has a remainder'],
   items:[['27',0],['34',1],['51',0],['62',1],['75',0],['88',1]],why:'3 × 9 = 27, 3 × 17 = 51 and 3 × 25 = 75. 34 ÷ 3 is 11 R1, 62 ÷ 3 is 20 R2, and 88 ÷ 3 is 29 R1.'},
  {id:'sq-m-half',t:'sort',sub:'math',teks:'m4.3',q:'Sort each fraction: less than 1/2, equal to 1/2, or more than 1/2?',bins:['Less than 1/2','Equal to 1/2','More than 1/2'],
   items:[['1/4',0],['3/6',1],['5/8',2],['2/10',0],['4/8',1],['7/10',2]],why:'Half of the bottom number is the "half" mark: half of 6 is 3, half of 8 is 4, half of 10 is 5. A top number below that is less than 1/2, above it is more.'},
  {id:'sq-m-nl34',t:'spot',sub:'math',teks:'m4.3',q:'The number line from 0 to 1 is cut into eighths. Tap where 3/4 goes.',alt:'A number line from 0 to 1 with 8 equal parts',
   art:{numline:{min:0,max:1,n:8,labels:{0:'0',8:'1'},names:['0','1/8','2/8 (1/4)','3/8','4/8 (1/2)','5/8','6/8 (3/4)','7/8','1']}},ok:'n6',
   why:'3/4 is the same as 6/8, so count 6 eighths from 0.'},
  {id:'sq-m-nl07',t:'spot',sub:'math',teks:'m4.2e',q:'The number line from 0 to 1 is cut into tenths. Tap where 0.7 goes.',alt:'A number line from 0 to 1 with 10 equal parts',
   art:{numline:{min:0,max:1,n:10,labels:{0:'0',10:'1'}}},ok:'n7',why:'0.7 means 7 tenths, so count 7 equal jumps from 0. It is closer to 1 than to 0, only 3 tenths away.'},

  {id:'sq-r-past',t:'multi',sub:'read',teks:'r4.11d',pick:2,q:'Which sentences are in the past tense?',c:['The wind blew the sign down.','The chasers will drive north.','Hail froze on the windshield.','Thunder rumbles across the plains.','We are watching the radar.'],ok:[0,2],
   why:'"Blew" and "froze" are irregular past-tense verbs: blow → blew, freeze → froze. "Will drive" is future, and "rumbles" and "are watching" are present.'},
  {id:'sq-r-play',t:'multi',sub:'read',teks:'r4.9a',pick:'all',q:'Which of these do you find in a play?',c:['Stage directions','A list of the characters','Lines of dialogue with the speaker\'s name','An index at the back','Chapter titles with page numbers'],ok:[0,1,2],
   why:'A play is written to be acted, so it has a cast of characters, dialogue with each speaker\'s name, and stage directions that tell the actors what to do. An index belongs in a nonfiction book.'},
  {id:'sq-r-kite',t:'order',sub:'read',teks:'r4.8',q:'Read the story: Lena\'s kite got stuck in an oak tree. She ran to ask her brother for help. He carried a ladder out of the garage. Together they freed the kite, and soon it was flying again. Put the events in order.',
   items:['The kite gets stuck in a tree','Lena asks her brother for help','Her brother brings a ladder','The kite flies again'],why:'Signal words help: first the problem (the stuck kite), then asking for help, then the ladder, and "soon" it was flying again.'},
  {id:'sq-r-radar',t:'order',sub:'read',teks:'r4.9d',q:'Radar helps chasers see inside a storm. Put the steps in the order radar does them.',
   items:['The radar sends out a pulse of energy','The pulse hits raindrops or hail','Some of the energy bounces back to the station','A computer turns the echoes into a colorful map'],
   why:'This is a process, so think step by step: send a pulse, hit the rain, bounce back as an echo, then the computer makes the map.'},
  {id:'sq-r-pre',t:'match',sub:'read',teks:'r4.3',q:'Match each prefix to what it means.',pairs:[['un-','not'],['re-','again'],['pre-','before'],['mis-','wrongly']],
   why:'Unsafe = not safe. Rebuild = build again. Preview = see before. Misread = read wrongly.'},
  {id:'sq-r-irr',t:'match',sub:'read',teks:'r4.11d',q:'Match each verb to its past tense.',pairs:[['blow','blew'],['catch','caught'],['freeze','froze'],['bring','brought']],
   why:'These are irregular verbs: they do not add -ed. Blowed, catched, freezed and bringed are common mistakes.'},
  {id:'sq-r-fact',t:'sort',sub:'read',teks:'r4.10',q:'Sort the sentences: fact (can be proved) or opinion (what someone thinks)?',bins:['Fact','Opinion'],
   items:[['Galveston is on an island in the Gulf of Mexico.',0],['Storm chasing is the best job in the world.',1],['Radar sends out pulses of energy.',0],['Hail is the scariest kind of weather.',1],['A tornado is a spinning column of air.',0],['Everyone should watch the weather news.',1]],
   why:'A fact can be checked in a book or with a tool. Words like best, scariest and should tell you it is an opinion.'},
  {id:'sq-r-genre',t:'sort',sub:'read',teks:'r4.9a',q:'Sort each clue: does it point to a poem, a play or a myth?',bins:['Poem','Play','Myth'],
   items:[['Written in stanzas',0],['Uses line breaks and rhythm',0],['Has a cast list and stage directions',1],['Each speaker\'s name comes before their lines',1],['Explains how something in nature began',2],['Has gods or heroes with special powers',2]],
   why:'Poems are built from lines and stanzas. Plays are written to be acted. Myths are old stories that explain nature, often with gods or heroes.'},
  {id:'sq-r-mtn',t:'spot',sub:'read',teks:'r4.8',q:'On this story mountain, tap the climax: the most exciting part, where the problem is at its biggest.',alt:'A story mountain: a flat start, a slope up, a peak, a slope down and a flat end',art:mountain,ok:'climax',
   why:'The climax is the top of the story mountain. Before it, the problem keeps growing (rising action); after it, things calm down until the end.'},
  {id:'sq-r-recede',t:'type',sub:'read',teks:'r4.3',q:'Read: "The flood waters receded, and by morning the street was dry again." Type the word that means "went back" or "moved away."',accept:['receded'],reject:['dry','preceded','seceded','proceeded'],
   why:'The clue is "by morning the street was dry again": the water went back. Receded means moved back or away.'},
  {id:'sq-r-blew',t:'type',sub:'read',teks:'r4.11d',q:'Type the past tense of "blow" to finish the sentence: Yesterday the wind ___ the shingles off the barn.',accept:['blew'],reject:['blowed','blown','blows'],
   why:'"Yesterday" means past tense. Blow is irregular: blow → blew (not blowed).'},

  {id:'sq-s-weath',t:'multi',sub:'sci',teks:'s4.10',pick:'all',q:'Which of these can weather (break down) a rock?',c:['Water freezing in a crack in the rock','Plant roots growing into the rock','Wind blowing sand against the rock','A rock sitting in a glass case in a museum','A rock being photographed'],ok:[0,1,2],
   why:'Ice wedging, roots and blowing sand all break rock into smaller pieces over time. A rock kept safe indoors is not being weathered.'},
  {id:'sq-s-spin',t:'multi',sub:'sci',teks:'s4.9',pick:2,q:'Which two happen because Earth spins on its axis?',c:['Day and night','The Sun seeming to move across the sky','The four seasons','The phases of the Moon','A year going by'],ok:[0,1],
   why:'Earth turns once a day, so your side faces the Sun (day) and then away (night), and the Sun seems to cross the sky. Seasons come from Earth\'s tilt as it orbits; Moon phases come from the Moon\'s orbit.'},
  {id:'sq-s-canyon',t:'order',sub:'sci',teks:'s4.10',q:'Put the steps in order: how a river carves a canyon and builds new land.',
   items:['Rain and a river run over layers of rock','Freezing water, roots and wind crack the rock into smaller pieces (weathering)','The river carries the bits away (erosion)','The bits settle where the river slows down (deposition)'],
   why:'Weathering breaks rock into pieces, erosion carries them away, and deposition drops them somewhere new. A river does all three over a very long time.'},
  {id:'sq-s-phase',t:'order',sub:'sci',teks:'s4.9',q:'Put the Moon\'s phases in order, starting with the new moon.',items:['New moon','First quarter','Full moon','Third quarter'],
   why:'After a new moon the lit part grows to a first quarter, then a full moon, then shrinks to a third quarter and back to new. The cycle takes about a month.'},
  {id:'sq-s-words',t:'match',sub:'sci',teks:'s4.10',q:'Match each word to what it means.',pairs:[['Weathering','Breaking rock into smaller pieces'],['Erosion','Moving rock and soil to a new place'],['Deposition','Dropping sediment in a new place'],['Sediment','Small bits of rock, sand and soil']],
   why:'Break (weathering), move (erosion), drop (deposition). Sediment is the stuff that gets moved and dropped.'},
  {id:'sq-s-energy',t:'match',sub:'sci',teks:'s4.8',q:'Match each thing to the kind of energy it gives off most.',pairs:[['A plucked guitar string','Sound energy'],['A lit flashlight','Light energy'],['A campfire','Thermal (heat) energy'],['A rolling ball','Mechanical (motion) energy']],
   why:'A vibrating string makes sound, a flashlight bulb makes light, a fire makes heat, and anything moving has mechanical energy.'},
  {id:'sq-s-fast',t:'sort',sub:'sci',teks:'s4.10',q:'Sort the changes to Earth\'s surface: fast or slow?',bins:['Fast change','Slow change'],
   items:[['A landslide',0],['A river carving a canyon',1],['A volcano erupting',0],['Wind moving a sand dune',1],['An earthquake',0],['A delta building up at a river\'s mouth',1]],
   why:'Landslides, eruptions and earthquakes change the land in minutes or days. Canyons, dunes and deltas take years to thousands of years.'},
  {id:'sq-s-cond',t:'sort',sub:'sci',teks:'s4.8',q:'Sort the materials: does electricity flow through it easily (conductor) or not (insulator)?',bins:['Conductor','Insulator'],
   items:[['Copper wire',0],['Rubber glove',1],['Aluminum foil',0],['Plastic spoon',1],['Steel paper clip',0],['Wooden craft stick',1]],
   why:'Metals like copper, aluminum and steel are conductors. Rubber, plastic and wood are insulators, which is why wires are covered in plastic.'},
  {id:'sq-s-delta',t:'spot',sub:'sci',teks:'s4.10',q:'Tap the place where the river slows down, drops its sediment and builds new land.',alt:'Mountains on the left, a river crossing the land, and the sea on the right',art:river,ok:'delta',
   why:'Where a river meets the sea it slows down and drops the sand and mud it carried. That is deposition, and over time it builds a delta.'},
  {id:'sq-s-full',t:'spot',sub:'sci',teks:'s4.9',q:'Sunlight comes from the left. Tap where the Moon must be for people on Earth to see a full moon.',alt:'The Sun on the left, Earth in the middle and four places for the Moon around it',art:moon,ok:'right',
   why:'We see a full moon when the Moon is on the far side of Earth from the Sun, so its whole sunlit half faces us.'},
  {id:'sq-s-eros',t:'type',sub:'sci',teks:'s4.10',q:'What is the word for wind, water or ice moving weathered rock and soil to a new place?',accept:['erosion'],reject:['deposition','weathering'],
   why:'Erosion is the moving part. Weathering breaks rock first, and deposition is when the pieces are dropped.'},
  {id:'sq-s-weat',t:'type',sub:'sci',teks:'s4.10',q:'Ice, plant roots and blowing sand break rocks into smaller pieces. What is this called?',accept:['weathering'],reject:['erosion','deposition','weather'],
   why:'Breaking rock down is weathering. The pieces can then be moved away by erosion.'},

  {id:'sq-t-mb',t:'spot',sub:'ss',teks:'ss4.6',q:'Tap the Mountains and Basins region.',alt:'A map of Texas split into its four regions',art:txArt(),ok:'mb',
   why:'Mountains and Basins is the far west of Texas, around El Paso and Big Bend. It is the driest region.'},
  {id:'sq-t-hou',t:'spot',sub:'ss',teks:'ss4.6',q:'Houston is the dot on the map. Tap the region Houston is in.',alt:'A map of Texas split into its four regions, with a dot for Houston',
   art:txArt(`<circle cx="${hou[0]}" cy="${hou[1]}" r="5" fill="#ffc83d" stroke="#0e1a24" stroke-width="2"/><text x="${hou[0]-7}" y="${hou[1]+16}" fill="#ffc83d" font-size="12" font-weight="700" text-anchor="end">Houston</text>`),ok:'cp',
   why:'Houston is near the Gulf of Mexico, in the Coastal Plains: the biggest region, and home to Houston, one of the biggest cities in the country.'},
  {id:'sq-t-mbtrue',t:'multi',sub:'ss',teks:'ss4.6',pick:2,q:'Which two are true about the Mountains and Basins region?',c:['It is the driest region of Texas','It has Guadalupe Peak, the highest point in Texas','It has the most people of any region','It is on the Gulf of Mexico','It is covered in thick pine forests'],ok:[0,1],
   why:'Mountains and Basins gets the least rain and has Guadalupe Peak. The pine forests and the Gulf are in the Coastal Plains, far to the east.'},
  {id:'sq-t-rivers',t:'multi',sub:'ss',teks:'ss4.7',pick:'all',q:'Why did many early Texans settle near rivers?',c:['Fresh water to drink','Water for crops and animals','Boats could carry goods on some rivers','Rivers kept all storms away','Rivers turned the land into mountains'],ok:[0,1,2],
   why:'Rivers gave people water for drinking, farming and animals, and on some rivers a way to move goods by boat. They do not stop storms.'},
  {id:'sq-t-time',t:'order',sub:'ss',teks:'ss4.2',q:'Put these Texas events in order, earliest first.',items:['Caddo people farm in the East Texas forests (long before 1500)','Cabeza de Vaca is shipwrecked on the Texas coast (1528)','The mission later called the Alamo is founded (1718)','Texas becomes a state (1845)'],
   why:'American Indians lived in Texas for thousands of years before Europeans came. Then the Spanish explorers, then the missions, and much later statehood.'},
  {id:'sq-t-ns',t:'order',sub:'ss',teks:'ss4.map',q:'Put these Texas cities in order from north to south (top = farthest north). Clue: the Panhandle is the top of Texas, and the Rio Grande Valley is the very bottom.',items:['Amarillo','Fort Worth','San Antonio','Brownsville'],
   why:'Amarillo is in the Panhandle at the top of the map. Fort Worth is in North Texas, San Antonio is in South Central Texas, and Brownsville is at the southern tip, on the Rio Grande.'},
  {id:'sq-t-first',t:'match',sub:'ss',teks:'ss4.1',q:'Match each American Indian group to how they lived.',pairs:[['Caddo','Farmed corn and beans in the East Texas forests'],['Karankawa','Fished and gathered along the Gulf Coast'],['Comanche','Hunted buffalo on horseback on the plains'],['Jumano','Traded goods along the Rio Grande and across Texas']],
   why:'Each group used what its land offered: forests and rich soil for the Caddo, the coast for the Karankawa, buffalo on the plains for the Comanche, and trade routes for the Jumano. The Comanche came to Texas later, in the 1700s.'},
  {id:'sq-t-tools',t:'match',sub:'ss',teks:'ss4.map',q:'Match each map tool to its job.',pairs:[['Compass rose','Shows directions'],['Legend (key)','Tells what the symbols mean'],['Scale','Helps measure real distance'],['Grid','Finds a place by letter and number']],
   why:'The compass rose gives N, S, E and W; the legend explains symbols; the scale turns map inches into miles; the grid gives a place an address like B4.'},
  {id:'sq-t-place',t:'sort',sub:'ss',teks:'ss4.6',q:'Sort the places into their region.',bins:['Coastal Plains','Mountains and Basins'],
   items:[['Houston',0],['El Paso',1],['The Piney Woods',0],['Big Bend National Park',1],['Corpus Christi',0],['Guadalupe Peak',1]],
   why:'Houston, Corpus Christi and the Piney Woods are near the Gulf in the east. El Paso, Big Bend and Guadalupe Peak are in the dry, mountainous far west.'},
  {id:'sq-t-res',t:'sort',sub:'ss',teks:'ss4.7',q:'Sort them: a natural resource, or something made by people?',bins:['Natural resource','Made by people'],
   items:[['Oil',0],['Rich soil',0],['A highway',1],['Fresh water',0],['A railroad',1],['A port with docks',1]],
   why:'Natural resources come from nature and draw people to settle. Highways, railroads and ports are built by people, often to use those resources.'},
  {id:'sq-t-legend',t:'type',sub:'ss',teks:'ss4.map',q:'What is the box on a map that tells what each symbol means?',accept:['legend','map legend','key','map key'],
   why:'The legend (also called the key) explains the map\'s symbols, like a star for a capital city.'},
  {id:'sq-t-gulf',t:'type',sub:'ss',teks:'ss4.6',q:'Type the name of the Texas region that touches the Gulf of Mexico.',accept:['Coastal Plains','Coastal Plain','Gulf Coastal Plains','Gulf Coastal Plain','Gulf Coast','Gulf Coast Plains'],
   why:'The Coastal Plains stretch along the Gulf of Mexico in the east and south of Texas.'}
];
})();
