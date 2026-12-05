(function(){const window={};
window.HQ_TEKS = [
  // ---------- Math (his teacher) ----------
  {id:'m4.2',  sub:'math', code:'4.2A–D', name:'Place value and rounding', when:[0,1]},
  {id:'m4.2e', sub:'math', code:'4.2E–H', name:'Decimals', when:[5,6]},
  {id:'m4.4a', sub:'math', code:'4.4A',   name:'Adding and subtracting big numbers', when:[1,2]},
  {id:'m4.4f', sub:'math', code:'3.4F',   name:'Multiplication facts to 10×10', when:[0,9], g3:true},
  {id:'m4.4d', sub:'math', code:'4.4C–D', name:'Multiplying bigger numbers', when:[2,3]},
  {id:'m4.4e', sub:'math', code:'4.4E–F', name:'Dividing', when:[3,4]},
  {id:'m4.4h', sub:'math', code:'4.4H',   name:'Multiply and divide word problems', when:[3,4]},
  {id:'m4.3',  sub:'math', code:'4.3A–G', name:'Fractions', when:[5,6]},
  {id:'m4.5',  sub:'math', code:'4.5A–D', name:'Equations, area and perimeter', when:[7,7]},
  {id:'m4.6',  sub:'math', code:'4.6–4.7', name:'Lines, angles and symmetry', when:[7,8]},
  {id:'m4.8',  sub:'math', code:'4.8',    name:'Measuring and converting units', when:[8,8]},
  {id:'m4.9',  sub:'math', code:'4.9',    name:'Reading data and graphs', when:[8,8]},
  {id:'m4.10', sub:'math', code:'4.10',   name:'Money smarts', when:[9,9]},
  // ---------- Reading (his teacher) ----------
  {id:'r4.3',  sub:'read', code:'4.3B',   name:'Word meaning from the sentence around it', when:[0,9]},
  {id:'r4.6',  sub:'read', code:'4.6F–G', name:'Inferences and proving them with the text', when:[0,9]},
  {id:'r4.9d', sub:'read', code:'4.9D',   name:'Nonfiction: central idea, cause and effect', when:[2,4]},
  {id:'r4.8',  sub:'read', code:'4.8',    name:'Stories: theme, plot and characters', when:[0,3]},
  {id:'r4.9a', sub:'read', code:'4.9A–C', name:'Poems, plays and myths', when:[4,6]},
  {id:'r4.10', sub:'read', code:'4.10',   name:"Author's purpose and craft", when:[5,8]},
  {id:'r4.11d',sub:'read', code:'4.11D',  name:'Grammar: verb tenses and irregular verbs', when:[3,4]},
  // ---------- Science (his teacher) ----------
  {id:'s4.6',  sub:'sci', code:'4.6A–C',  name:'Matter and mixtures', when:[0,1]},
  {id:'s4.7',  sub:'sci', code:'4.7',     name:'Forces: gravity, friction, magnets', when:[1,2]},
  {id:'s4.8',  sub:'sci', code:'4.8A–C',  name:'Energy: motion, waves, sound, heat, circuits', when:[2,3]},
  {id:'s4.10', sub:'sci', code:'4.10A–B', name:'Earth changes: weathering, erosion, deposits', when:[3,4]},
  {id:'s4.9',  sub:'sci', code:'4.9A–B',  name:'Sun, Earth and Moon patterns', when:[5,6]},
  {id:'s4.10c',sub:'sci', code:'4.10C',   name:'Weather and climate', when:[6,6]},
  {id:'s4.11', sub:'sci', code:'4.11',    name:'Natural resources', when:[6,6]},
  {id:'s4.12', sub:'sci', code:'4.12',    name:'Food webs and fossils', when:[7,8]},
  {id:'s4.13', sub:'sci', code:'4.13',    name:'Plant and animal parts', when:[8,9]},
  // ---------- Social Studies: Texas (added Dec 3, 2026 from his Geographic Factors grade) ----------
  {id:'ss4.6', sub:'ss', code:'4.6A–B',  name:'The four regions of Texas', when:[3,4]},
  {id:'ss4.7', sub:'ss', code:'4.7A–B',  name:'Geographic factors: where and why people settle', when:[3,4]},
  {id:'ss4.map',sub:'ss',code:'4.20A',name:'Map skills: directions, legend, scale, grid', when:[0,9]},
  // ---------- Social Studies: Texas history (added Dec 4, 2026; TEKS order until his teacher sends her calendar) ----------
  {id:'ss4.1', sub:'ss', code:'4.1A–C',  name:'The first Texans: American Indian groups', when:[4,5]},
  {id:'ss4.2', sub:'ss', code:'4.2A–C',  name:'Explorers and Spanish missions', when:[5,5]},
  {id:'ss4.3', sub:'ss', code:'4.3A–B',  name:'The Texas Revolution', when:[6,6]},
  {id:'ss4.3c',sub:'ss', code:'4.3C–E',  name:'The Republic of Texas and statehood', when:[6,7]},
  {id:'ss4.4', sub:'ss', code:'4.4A–C',  name:'Civil War, cattle drives and railroads', when:[7,8]},
  {id:'ss4.5', sub:'ss', code:'4.5A–B',  name:'Oil and 1900s Texas', when:[8,8]},
  {id:'ss4.13',sub:'ss', code:'4.13–4.16',name:'Texas government, symbols and citizenship', when:[9,9]}
];
window.HQ_MULT = {review:1, now:1.5, ahead:2};
window.HQ_SUBJECTS = {math:'Math', read:'Reading', sci:'Science', ss:'Texas'};
window.HQ_BREAKS = [
  {from:'2026-12-19', to:'2027-01-04', name:'Winter break'},
  {from:'2027-03-06', to:'2027-03-14', name:'Spring break'}
];

window.HQ_MISSIONS = [
  // ---------- Math ----------
  {id:'facts',  sub:'math', teks:'m4.4f', kind:'game', page:'facts/', name:'Storm Facts', blurb:'Your fact cards: Sprint, Chase 20, Dust Devil Drill, Fact Lab', pay:'4 coins a fact + 30 for finishing'},
  {id:'divide', sub:'math', teks:'m4.4e', kind:'game', page:'facts/#divide', name:'Divide the Storm', blurb:'Long division, step by step. Check your work for stars', pay:'12 coins a careful answer + 30 for finishing'},
  {id:'mPlace', sub:'math', teks:'m4.2',  kind:'math', gen:'place',  name:'Radar Range', blurb:'Place value and rounding storm distances'},
  {id:'mMult',  sub:'math', teks:'m4.4d', kind:'math', gen:'mult',   name:'Fuel Math', blurb:'Multiply bigger numbers to fuel the truck'},
  {id:'mWord',  sub:'math', teks:'m4.4h', kind:'math', gen:'word',   name:'Rescue Run Problems', blurb:'Word problems: rides, sandbags, shelters'},
  {id:'mFrac',  sub:'math', teks:'m4.3',  kind:'math', gen:'frac',   name:'Rain Gauge Fractions', blurb:'Equal fractions, compare, add'},
  {id:'mArea',  sub:'math', teks:'m4.5',  kind:'math', gen:'area',   name:'Shelter Builder', blurb:'Area and perimeter of storm shelters'},
  // ---------- Reading ----------
  {id:'rRadar',  sub:'read', teks:'r4.9d', kind:'read', passage:'radar',     name:'Field Report: How Radar Sees a Storm', blurb:'Nonfiction · prove it first'},
  {id:'rMarco',  sub:'read', teks:'r4.8',  kind:'read', passage:'marco',     name:'Field Report: Mile Marker 9', blurb:'Story · prove it first'},
  {id:'rGalv',   sub:'read', teks:'r4.9d', kind:'read', passage:'galveston', name:'Field Report: Galveston, 1900', blurb:'History · prove it first'},
  // ---------- Science ----------
  {id:'sEnergy', sub:'sci', teks:'s4.8',  kind:'sci', bank:'energy', name:'Energy Check', blurb:'Waves, sound, heat and circuits'},
  {id:'sEarth',  sub:'sci', teks:'s4.10', kind:'sci', bank:'earth',  name:'Canyon Patrol', blurb:'Weathering, erosion and deposits'},
  {id:'sSky',    sub:'sci', teks:'s4.9',  kind:'sci', bank:'sky',    name:'Night Sky Watch', blurb:'Day, night, seasons and Moon phases'},
  {id:'sForce',  sub:'sci', teks:'s4.7',  kind:'sci', bank:'force',  name:'Force Field', blurb:'Gravity, friction and magnets'},
  {id:'sMatter', sub:'sci', teks:'s4.6',  kind:'sci', bank:'matter', name:'Mixture Lab', blurb:'Properties, mixtures and solutions'},
  {id:'sSpace',  sub:'sci', teks:'s4.6',  kind:'sci', bank:'space',  name:'Meteorite Hunter', blurb:'Fall to Earth: test a space rock with magnets, density and clues'}
  // ---------- Labs: now in labs/data.js (Dec 3, 2026). Wave Tank keeps its id, lWave. ----------
];

window.HQ_PASSAGES = {
  radar:{title:'How Radar Sees a Storm', genre:'Nonfiction', s:[
    'A storm chaser cannot see inside a thunderstorm with her eyes.',
    'Rain and clouds block the view, and the storm may be many miles away.',
    'That is why chasers use radar.',
    'A radar station sends out short pulses of energy, like a flashlight that blinks very fast.',
    'When a pulse hits raindrops or hail, some of the energy bounces back to the station.',
    'The radar times how long each echo takes to come back.',
    'A longer wait means the rain is farther away.',
    'A computer turns all the echoes into a colorful map.',
    'Green shows light rain, and red or purple shows heavy rain or hail.',
    'Sometimes the colors curl into a hook shape.',
    'A hook echo warns that the storm may be spinning and a tornado could form.',
    'When forecasters see a hook, they can warn towns before a tornado arrives.',
    'Radar cannot stop a storm, but it gives people time to get to safety.'],
   q:[
    {teks:'r4.9d',q:'What is this passage mostly about?',c:['How radar helps people find and track storms','Why storm chasers drive so fast','How hail forms inside a cloud','What the colors in a rainbow mean'],a:0,proof:[3,12,13]},
    {teks:'r4.3',q:'In sentence 6, what does the word echo mean?',c:['Energy that bounces back to the radar','A loud shout in a canyon','A kind of storm cloud','The colorful radar map'],a:0,proof:[5]},
    {teks:'r4.9d',q:'What does it mean when an echo takes a long time to come back?',c:['The rain is farther away','The rain is very heavy','The radar is broken','The storm is spinning'],a:0,proof:[7]},
    {teks:'r4.6',q:'Why would a forecaster worry when the radar shows a hook?',c:['The storm may be spinning and could make a tornado','Hooks mean the rain is about to stop','The hook means hail is melting','A hook shows the radar needs fixing'],a:0,proof:[11]},
    {teks:'r4.10',q:'Why does the author compare radar to "a flashlight that blinks very fast"?',c:['To help readers picture how radar sends out energy','To show that radar is very small','To tell readers to carry a flashlight in storms','To show that radar runs on batteries'],a:0,proof:[4]}]},
  marco:{title:'Mile Marker 9', genre:'Story', s:[
    'Marco pressed his face to the truck window.',
    'The sky over the wheat field had turned the color of a bruise.',
    '"Stay buckled," Aunt Rosa said, her eyes fixed on the radar screen.',
    'Marco had begged for months to ride along on a real chase, and now his stomach felt like it was full of bees.',
    'A gray curtain of rain swept across the road ahead.',
    'Then the wind went strangely still.',
    '"That\'s not good," Aunt Rosa whispered, and she turned the truck south, away from the storm.',
    'Marco wanted to see the tornado up close, but he did not argue.',
    'Behind them, a funnel reached down from the clouds like a gray finger.',
    'Aunt Rosa stopped at a safe spot two miles away and handed Marco the camera.',
    'His hands shook as he snapped photo after photo.',
    '"Real chasers always keep an escape road," she said.',
    'Marco nodded. Today he had learned that being brave also means being careful.'],
   q:[
    {teks:'r4.6',q:'How does Marco feel when the chase begins?',c:['Excited and nervous','Bored and sleepy','Angry at Aunt Rosa','Sad to be in the truck'],a:0,proof:[4]},
    {teks:'r4.3',q:'In sentence 3, what does fixed mean?',c:['Held steady, not looking away','Repaired after breaking','Made a decision','Stuck down with glue'],a:0,proof:[3]},
    {teks:'r4.8',q:'Why does Aunt Rosa turn the truck south?',c:['The still wind warned her the storm was getting dangerous','She wanted to find a gas station','Marco asked her to go home','The road ahead was closed for repairs'],a:0,proof:[6,7]},
    {teks:'r4.6',q:'How does Marco show that he trusts Aunt Rosa?',c:['He does not argue when she drives away from the tornado','He takes the camera without asking','He unbuckles to get a better look','He tells her to drive closer'],a:0,proof:[8]},
    {teks:'r4.8',q:'What lesson does Marco learn?',c:['Being brave also means being careful','Tornadoes are not dangerous','Cameras work best in the rain','Wheat fields are good places to hide'],a:0,proof:[13]}]},
  galveston:{title:'Galveston, 1900', genre:'History', s:[
    'In 1900, Galveston was one of the busiest cities in Texas.',
    'The city sat on a low, sandy island in the Gulf of Mexico.',
    'Its highest point was only about nine feet above the sea.',
    'On September 8, 1900, a powerful hurricane struck the island.',
    'People had little warning, because there were no satellites or radar to track storms back then.',
    'Strong winds pushed a wall of seawater, called a storm surge, over the whole island.',
    'Thousands of people lost their lives, and much of the city was destroyed.',
    'It is still the deadliest natural disaster in United States history.',
    'The survivors chose to rebuild, but they also wanted to be ready for the next storm.',
    'They built a tall concrete seawall along the beach to hold back the waves.',
    'Then they did something amazing: they raised the whole city, lifting buildings and pumping in sand to make the island higher.',
    'When another strong hurricane hit in 1915, the seawall helped protect the city.',
    'Today, scientists use satellites and radar to warn people days before a hurricane arrives.'],
   q:[
    {teks:'r4.9d',q:'Why did the 1900 storm take people by surprise?',c:['There were no satellites or radar to track storms','The storm came in the middle of winter','The city had just built a seawall','Hurricanes had never hit Texas before'],a:0,proof:[5]},
    {teks:'r4.3',q:'What is a storm surge?',c:['Seawater pushed over the land by a storm\'s winds','A sudden burst of rain from a cloud','A kind of concrete wall','Wind that blows sand into dunes'],a:0,proof:[6]},
    {teks:'r4.9d',q:'How is most of this passage organized?',c:['In time order, from the storm to how the city got ready for the next one','By comparing two different cities','As a list of facts about sand','As a problem that is never solved'],a:0,proof:[4,9,12]},
    {teks:'r4.6',q:'Why did the people of Galveston raise the city higher?',c:['So the sea would be less likely to flood it','So more people could see the ocean','Because the old buildings were too short','To make room for a new radar station'],a:0,proof:[9,11]},
    {teks:'r4.10',q:'Why did the author include the 1915 hurricane?',c:['To show that the seawall worked','To show that storms only hit Galveston','To explain how radar was invented','To describe the beach in summer'],a:0,proof:[12]}]}
};

window.HQ_BANKS = {
  energy:[
    {q:'A toy boat bobs up and down as waves pass it. What moves across the water with the waves?',c:['Energy','The boat','All of the water','The wind'],why:'Waves carry energy. The water mostly moves up and down in place, so the boat bobs instead of riding away.'},
    {q:'What makes a sound?',c:['Something vibrating','Something getting colder','Light bouncing off a mirror','A magnet pulling metal'],why:'Every sound starts with a vibration, like a drum skin shaking.'},
    {q:'Which of these lets electricity flow through it best?',c:['A copper wire','A rubber band','A plastic spoon','A wooden stick'],why:'Metals like copper are conductors. Rubber, plastic and wood are insulators.'},
    {q:'Which cup would keep hot cocoa hot the longest?',c:['A foam cup','A metal cup','A thin foil cup','A cup made of a metal can'],why:'Foam is a thermal insulator: it slows heat from leaving. Metals are conductors and let heat escape fast.'},
    {q:'A bulb in a circuit only lights when...',c:['the path is a closed loop','one wire is unhooked','the battery is upside down in a cup of water','the switch is open'],why:'Electricity needs a complete, closed path. Open the loop anywhere and the bulb goes out.'},
    {q:'When a lit bulb gets warm, electrical energy has changed into...',c:['light and thermal energy','sound and magnetism','motion and sound','nothing at all'],why:'A bulb turns electrical energy into light and heat (thermal energy).'},
    {q:'A rolling cart crashes into a stack of blocks and they fly apart. What did the cart pass to the blocks?',c:['Energy of motion','Electricity','Heat from the sun','Sound waves only'],why:'Moving objects carry energy and pass it on when they hit something.'},
    {q:'You hit a drum harder. The sound gets louder because...',c:['the drum vibrates with bigger movements','the drum gets colder','the sound slows down','the drum stops vibrating'],why:'Bigger vibrations make louder sounds.'}],
  earth:[
    {q:'What is weathering?',c:['Breaking rock into smaller pieces','Moving soil to a new place','Dropping sand at the bottom of a river','Melting rock inside a volcano'],why:'Weathering breaks rock down. Erosion moves the pieces. Deposition drops them in a new place.'},
    {q:'What is erosion?',c:['Moving bits of rock and soil to a new place','Breaking a rock where it sits','Building a mountain','Freezing water into ice'],why:'Erosion is the moving part: water, wind, ice and gravity carry pieces away.'},
    {q:'A river slows down where it meets the ocean and drops its mud and sand. This makes a...',c:['delta','canyon','volcano','glacier'],why:'When a river slows, it deposits sediment and builds a delta.'},
    {q:'Water freezes in a crack in a rock and the ice pushes the crack wider. This is an example of...',c:['weathering','deposition','a landslide','a delta forming'],why:'Ice wedging breaks rock apart: that is weathering.'},
    {q:'Which of these can cause erosion?',c:['Wind, water and ice','Only wind','Only sunlight','Only earthquakes'],why:'Wind, moving water, ice and gravity all carry rock and soil away.'},
    {q:'How do most canyons form?',c:['Slowly, as a river erodes rock over a very long time','In one day during a storm','When a volcano explodes','When wind piles up sand'],why:'Canyons form over thousands to millions of years of erosion.'},
    {q:'Sand dunes in a desert are mostly built by...',c:['wind dropping sand','rivers carving rock','ice freezing in cracks','plant roots'],why:'Wind carries sand and deposits it in piles called dunes.'},
    {q:'Which change to Earth\'s surface happens fast?',c:['A landslide','A canyon forming','A delta growing','A mountain wearing down'],why:'Landslides happen in minutes. Most other changes take a very long time.'}],
  sky:[
    {q:'Why do we have day and night?',c:['Earth spins on its axis','The Sun moves around Earth','The Moon blocks the Sun every night','Clouds cover the Sun at night'],why:'Earth spins once about every 24 hours. Your side faces the Sun in the day and away at night.'},
    {q:'Does the Moon make its own light?',c:['No, it reflects light from the Sun','Yes, it glows like a light bulb','Yes, but only when it is full','No, it reflects light from Earth\'s cities'],why:'The Moon shines only because sunlight bounces off it.'},
    {q:'Why does the Moon seem to change shape during the month?',c:['We see different amounts of its sunlit side','The Moon shrinks and grows','Earth\'s shadow covers it every night','Clouds cover parts of it'],why:'Half of the Moon is always lit. As it orbits Earth, we see more or less of that lit half.'},
    {q:'About how long is it from one full Moon to the next?',c:['About a month','About a day','About a week','About a year'],why:'The Moon\'s phases repeat about every 29 and a half days.'},
    {q:'In Texas, how are summer days different from winter days?',c:['Summer days have more hours of daylight','Summer days have fewer hours of daylight','They have the same daylight','Summer days have no night'],why:'Summer has longer days and warmer temperatures. Winter has shorter days.'},
    {q:'After a full Moon, the lit part we see each night gets...',c:['smaller','bigger','redder','the same'],why:'After full Moon, the Moon wanes: the lit part shrinks until the new Moon.'},
    {q:'During a new Moon, we...',c:['can hardly see the Moon at all','see a full bright circle','see the Moon only in the daytime in winter','see the Moon turn red'],why:'At new Moon, the lit side faces away from Earth.'}],
  force:[
    {q:'Which force pulls a dropped ball down to the ground?',c:['Gravity','Friction','Magnetism','Wind'],why:'Gravity pulls objects toward Earth.'},
    {q:'A toy car rolls farthest on which floor?',c:['Smooth tile','Thick carpet','Grass','Sand'],why:'Smooth surfaces have less friction, so the car keeps rolling.'},
    {q:'Which object will a magnet pull?',c:['A steel paper clip','A penny','A plastic button','A wooden block'],why:'Magnets pull iron and steel. Pennies, plastic and wood are not pulled.'},
    {q:'A rolling ball slows down and stops on the carpet. What slowed it?',c:['Friction','Magnetism','Electricity','Sound'],why:'Friction between the ball and the carpet slows it down.'},
    {q:'Can a magnet push or pull without touching?',c:['Yes, magnets work at a distance','No, it has to touch','Only underwater','Only if it is very hot'],why:'Magnetism and gravity both work at a distance.'},
    {q:'You push a cart gently, then hard. What happens with the hard push?',c:['The cart speeds up more','The cart speeds up less','Nothing changes','The cart gets lighter'],why:'A bigger push (force) makes a bigger change in motion.'}],
  matter:[
    {q:'You stir salt into water until you can\'t see it. This is a...',c:['solution','magnet','solid','rock'],why:'A solution is a mixture where one thing dissolves evenly into another.'},
    {q:'You pour 100 grams of sand into 200 grams of water. What is the mass of the mixture?',c:['300 grams','100 grams','200 grams','Less than 100 grams'],why:'Matter is conserved: the mixture weighs the same as its parts added together.'},
    {q:'What happens when you pour oil into water and wait?',c:['The oil floats on top','The oil dissolves completely','The water floats on the oil','Both turn into a solid'],why:'Oil is less dense than water and does not mix in, so it floats.'},
    {q:'What is the best way to separate iron filings from sand?',c:['Use a magnet','Add water and freeze it','Shake it harder','Paint it'],why:'Iron is pulled by magnets and sand is not: magnetism is a physical property.'},
    {q:'An object sinks in water. Compared with water, it has...',c:['greater relative density','less relative density','no mass','the same temperature'],why:'Things that sink are denser than water; things that float are less dense.'},
    {q:'Ice melting into water is a change in...',c:['physical state','mass','magnetism','color only'],why:'Solid to liquid is a change of state. The amount of matter stays the same.'},
    {q:'Which mixture can you separate with a screen?',c:['Pebbles and sand','Salt water','Sugar water','Lemonade'],why:'A screen catches big pieces and lets small ones through. Dissolved salt and sugar pass right through.'}]
};


window.HQ_FOCUS_MISSIONS = [
  {id:'rVerb',  sub:'read', teks:'r4.11d', kind:'verb', pay:15, name:'Verb Tense Lab', blurb:'Past, present or future? Irregular verbs like blew, froze and caught', focus:true},
  {id:'rTest',  sub:'read', teks:'r4.9d',  kind:'test', passages:['blackout','snowflake'], name:'Test Day: Practice Test', blurb:'A full-length test, two passages, 12 questions, with a stretch break. Scored like school.', focus:true},
  {id:'tRegion',sub:'ss',   teks:'ss4.6',  kind:'sci', bank:'regions', name:'Four Regions of Texas', blurb:'Coastal Plains, North Central Plains, Great Plains, Mountains and Basins', focus:true},
  {id:'tSettle',sub:'ss',   teks:'ss4.7',  kind:'sci', bank:'settle',  name:'Where Texans Live', blurb:'Rivers, coasts, flat land and resources: why people settle where they do', focus:true},
  {id:'tMaps',  sub:'ss',   teks:'ss4.map',kind:'sci', bank:'maps',    name:'Weather Map Room', blurb:'Compass rose, legend, scale, grid and map types, on weather maps'}
];
window.HQ_FOCUS_EXTRA = ['divide','mWord','sMatter'];

window.HQ_VERBS = [
  {v:'blow',  past:'blew',   pp:'blown',  s:'blows',  t:'{c}, the wind ___ the shingles off the barn roof.', c:['Last spring','Every spring','Next spring']},
  {v:'freeze',past:'froze',  pp:'frozen', s:'freezes',t:'{c}, the rain ___ on the power lines.', c:['Last winter','Every winter','Next winter']},
  {v:'see',   past:'saw',    pp:'seen',   s:'sees',   t:'{c}, the spotter ___ a funnel cloud from the hilltop.', c:['Yesterday','Every May','Tomorrow']},
  {v:'catch', past:'caught', pp:'caught', s:'catches',t:'{c}, the radar ___ a hook echo on the screen.', c:['Last night','Every storm season','Tonight']},
  {v:'run',   past:'ran',    pp:'run',    s:'runs',   t:'{c}, my dog ___ under the bed when the thunder booms.', c:['Last night','Every time','Tonight']},
  {v:'begin', past:'began',  pp:'begun',  s:'begins', t:'{c}, hurricane season ___ on June 1.', c:['Last year','Every year','Next year']},
  {v:'rise',  past:'rose',   pp:'risen',  s:'rises',  t:'{c}, the river ___ over its banks after the rain.', c:['Last week','Every spring','Next week']},
  {v:'drive', past:'drove',  pp:'driven', s:'drives', t:'{c}, Aunt Rosa ___ the chase truck away from the storm.', c:['Yesterday','Every chase day','Tomorrow']},
  {v:'fly',   past:'flew',   pp:'flown',  s:'flies',  t:'{c}, the hurricane hunter plane ___ into the eye of the storm.', c:['Last fall','Every fall','Next fall']},
  {v:'throw', past:'threw',  pp:'thrown', s:'throws', t:'{c}, the tornado ___ a trampoline across the yard.', c:['Last April','Every spring','Next April']},
  {v:'take',  past:'took',   pp:'taken',  s:'takes',  t:'{c}, the chaser ___ photos of the wall cloud.', c:['Yesterday','Every chase day','Tomorrow']},
  {v:'shake', past:'shook',  pp:'shaken', s:'shakes', t:'{c}, the thunder ___ the windows of our house.', c:['Last night','Every big storm','Tonight']},
  {v:'break', past:'broke',  pp:'broken', s:'breaks', t:'{c}, the hail ___ the windshield of the car.', c:['Last May','Every hail season','Next May']},
  {v:'grow',  past:'grew',   pp:'grown',  s:'grows',  t:'{c}, the hailstone ___ bigger inside the cloud.', c:['During the last storm','In every hailstorm','During the next storm']},
  {v:'bring', past:'brought',pp:'brought',s:'brings', t:'{c}, the cold front ___ strong winds to Houston.', c:['Last week','Every fall','Next week']},
  {v:'hold',  past:'held',   pp:'held',   s:'holds',  t:'{c}, the sandbag wall ___ back the flood water.', c:['Last summer','Every flood','Next summer']},
  {v:'fall',  past:'fell',   pp:'fallen', s:'falls',  t:'{c}, a huge tree ___ across our street.', c:['Last night','Every ice storm','Tonight']},
  {v:'ride',  past:'rode',   pp:'ridden', s:'rides',  t:'{c}, my brother ___ his bike home before the rain.', c:['Yesterday','Every afternoon','Tomorrow']},
  {v:'write', past:'wrote',  pp:'written',s:'writes', t:'{c}, the forecaster ___ a tornado warning.', c:['Last night','Every storm','Tonight']},
  {v:'sink',  past:'sank',   pp:'sunk',   s:'sinks',  t:'{c}, the little boat ___ in the storm surge.', c:['Last summer','Every hurricane','Next summer']},
  {v:'hide',  past:'hid',    pp:'hidden', s:'hides',  t:'{c}, my cat ___ in the closet during the storm.', c:['Last night','Every storm','Tonight']},
  {v:'find',  past:'found',  pp:'found',  s:'finds',  t:'{c}, the scientist ___ a meteorite in the field.', c:['Last March','Every spring','Next March']},
  {v:'feel',  past:'felt',   pp:'felt',   s:'feels',  t:'{c}, the air ___ cool right before the storm.', c:['Yesterday','Every afternoon','Tomorrow']},
  {v:'leave', past:'left',   pp:'left',   s:'leaves', t:'{c}, the family ___ the beach when the sea pulled back.', c:['That morning','Every time','Tomorrow morning']}
];
window.HQ_VERB_TIPS = {
  past:'"{c}" means it already happened, so use the past tense.',
  present:'"{c}" means it happens again and again, so use the present tense. One subject? Add -s or -es.',
  future:'"{c}" means it has not happened yet, so use will + the verb.'
};

window.HQ_TEST_PASSAGES = {
  blackout:{title:'The Night the Lights Went Out', genre:'Story · Part 1 of 2', s:[
    'The ice storm started just after supper.',
    'At first it sounded like gentle rain tapping on the windows, but by bedtime every tree branch in the yard was wrapped in glass.',
    'Jada pressed her nose against the cold window and watched the streetlight sparkle on the frozen fence.',
    'Then, with a loud pop, the streetlight went dark, and so did every light in the house.',
    '"Power\'s out," Dad called from the hallway. "Nobody panic."',
    'Jada\'s little brother, Eli, was already panicking.',
    'He hated the dark, and now the whole house was as black as the inside of a closet.',
    'Jada remembered the storm kit she had helped pack in September.',
    'She felt her way to the kitchen, opened the bottom cabinet, and found the flashlight right where she had left it.',
    'She clicked it on and pointed the beam at the ceiling so the whole room glowed.',
    '"See?" she told Eli. "We packed this for exactly this kind of night."',
    'Dad lit a camping lantern, and Mom piled every blanket they owned onto the living room floor.',
    'Outside, branches cracked and crashed under the heavy ice, but inside, the family built a blanket fort and told stories until Eli fell asleep.',
    'In the morning, the power was still out, but the sun turned the frozen neighborhood into a glittering wonderland.',
    'Jada decided that being ready had turned a scary night into an adventure.'],
   q:[
    {teks:'r4.8',q:'What is the main problem in the story?',c:['An ice storm knocks out the power at night','Jada loses her flashlight','Eli breaks the window','The family runs out of blankets'],a:0,proof:[4]},
    {teks:'r4.3',q:'In sentence 2, what does "wrapped in glass" mean?',c:['Covered in clear ice','Put inside a glass jar','Broken into pieces','Hidden behind a window'],a:0,proof:[2]},
    {teks:'r4.6',q:'Why does Jada know where to find the flashlight?',c:['She helped pack the storm kit','Dad told her where it was','She saw it on the table','Eli was holding it'],a:0,proof:[8,9]},
    {teks:'r4.6',q:'How does Eli feel when the lights go out?',c:['Scared','Bored','Proud','Sleepy'],a:0,proof:[6,7]},
    {teks:'r4.10',q:'Why does the author compare the dark house to "the inside of a closet"?',c:['To show how completely dark it was','To show that the house was small','To explain where the kit was kept','To show that Eli liked closets'],a:0,proof:[7]},
    {teks:'r4.8',q:'What is the theme of the story?',c:['Being prepared can turn a scary time into a good one','Ice storms are always fun','Little brothers are annoying','Flashlights are better than lanterns'],a:0,proof:[15]}]},
  snowflake:{title:'How a Snowflake Grows', genre:'Nonfiction · Part 2 of 2', s:[
    'Every snowflake begins as a tiny speck floating high in a cold cloud.',
    'The speck might be a bit of dust, pollen or even sea salt.',
    'When the air is below freezing, water vapor in the cloud sticks to the speck and freezes.',
    'This makes a tiny ice crystal with six sides, called a hexagon.',
    'Why six sides? Water molecules freeze in a pattern that always forms six-sided shapes.',
    'As the crystal falls through the cloud, more water vapor freezes onto its corners.',
    'The corners stick out the farthest, so they catch the most vapor and grow into long arms.',
    'The temperature and the amount of moisture in the air change the shape of the arms.',
    'In some clouds, crystals grow into flat plates, and in others, they grow into thin needles or feathery stars.',
    'Because every crystal takes a slightly different path through the cloud, no two snowflakes grow in exactly the same way.',
    'A scientist named Wilson Bentley was one of the first people to photograph snowflakes.',
    'Starting in 1885, he caught them on a black board and photographed them through a microscope before they could melt.',
    'He took more than 5,000 snowflake photos in his lifetime.',
    'Today, scientists still study snowflakes to learn about the clouds where they formed.'],
   q:[
    {teks:'r4.9d',q:'What is this passage mostly about?',c:['How snowflakes form and why they are different','How to build a snowman','Why snow melts in the sun','Where pollen comes from'],a:0,proof:[1,10]},
    {teks:'r4.3',q:'In sentence 4, what is a hexagon?',c:['A shape with six sides','A kind of cloud','A tiny speck of dust','A microscope'],a:0,proof:[4]},
    {teks:'r4.9d',q:'Why do the corners of a crystal grow into arms?',c:['They stick out the farthest and catch the most vapor','They are warmer than the middle','Wind breaks them off','They are made of dust'],a:0,proof:[7]},
    {teks:'r4.9d',q:'What two things change the shape of a snowflake\'s arms?',c:['Temperature and moisture','Sunlight and wind','Dust and salt','Time of day and season'],a:0,proof:[8]},
    {teks:'r4.6',q:'Why did Wilson Bentley catch snowflakes on a black board?',c:['So he could see and photograph them before they melted','To keep them warm','To make them grow bigger','To sell the board'],a:0,proof:[12]},
    {teks:'r4.9d',q:'How is most of this passage organized?',c:['In order, from how a flake starts to how it grows','As a list of snowstorms','By comparing rain and hail','As a problem with no solution'],a:0,proof:[1,3,6]}]}
};

window.HQ_TX_BANKS = {
  regions:[
    {q:'Which region of Texas is highlighted?',map:'cp',c:['Coastal Plains','Great Plains','North Central Plains','Mountains and Basins'],why:'The Coastal Plains run along the Gulf of Mexico in the east and south. It is the largest region, and Houston is there.'},
    {q:'Which region of Texas is highlighted?',map:'mb',c:['Mountains and Basins','Coastal Plains','Great Plains','North Central Plains'],why:'Mountains and Basins is the far west corner of Texas, around El Paso and Big Bend.'},
    {q:'Which region of Texas is highlighted?',map:'gp',c:['Great Plains','North Central Plains','Mountains and Basins','Coastal Plains'],why:'The Great Plains include the Panhandle and the Edwards Plateau. Amarillo and Lubbock are there.'},
    {q:'Which region of Texas is highlighted?',map:'ncp',c:['North Central Plains','Great Plains','Coastal Plains','Mountains and Basins'],why:'The North Central Plains sit between the Great Plains and the Coastal Plains. Fort Worth and Abilene are there.'},
    {q:'Which region has the highest mountain in Texas, Guadalupe Peak?',map:'mb',c:['Mountains and Basins','Great Plains','Coastal Plains','North Central Plains'],why:'Guadalupe Peak (8,751 feet) is in the Mountains and Basins region.'},
    {q:'Which region is the driest, with desert land and very little rain?',c:['Mountains and Basins','Coastal Plains','North Central Plains','Great Plains'],why:'El Paso gets less than 10 inches of rain a year. Houston, on the Coastal Plains, gets about 50.'},
    {q:'Which region gets the most rain and has the Piney Woods?',c:['Coastal Plains','Mountains and Basins','Great Plains','North Central Plains'],why:'East Texas, in the Coastal Plains, is the wettest part of the state. Forests like the Piney Woods grow there.'},
    {q:'Where do the most Texans live?',c:['Coastal Plains','Mountains and Basins','Great Plains','North Central Plains'],why:'Houston, San Antonio, Austin and Dallas are all in the Coastal Plains, so most Texans live there.'},
    {q:'Flat land, wheat and cotton fields, cattle and the Panhandle describe which region?',c:['Great Plains','Coastal Plains','Mountains and Basins','North Central Plains'],why:'The Great Plains are high and flat, great for wheat, cotton and cattle.'},
    {q:'Which region is on the Gulf of Mexico and has ports and hurricanes?',c:['Coastal Plains','Great Plains','North Central Plains','Mountains and Basins'],why:'Only the Coastal Plains touch the Gulf, so they have the ports and face hurricanes.'},
    {q:'Rolling prairies and hills, ranches and the city of Fort Worth describe which region?',c:['North Central Plains','Mountains and Basins','Coastal Plains','Great Plains'],why:'The North Central Plains have rolling prairies and lots of ranching. Fort Worth is on its eastern edge.'},
    {q:'Storm chasers head to the Panhandle in spring for tornadoes. Which region is that?',map:'gp',c:['Great Plains','Coastal Plains','Mountains and Basins','North Central Plains'],why:'The Panhandle is in the Great Plains, part of the area people call Tornado Alley.'}],
  settle:[
    {q:'Why did many early towns grow up next to rivers?',c:['Rivers gave water for drinking, farming and travel','Rivers kept people cool in winter','Rivers made the land higher','Rivers stopped all storms'],why:'People need water. Rivers also gave a way to move goods before roads and railroads.'},
    {q:'Why is Houston a big city with a busy port?',c:['It is near the Gulf of Mexico, so ships can bring goods in and out','It is on top of a mountain','It is in the desert','It has no rivers or bayous'],why:'Being close to the Gulf lets ships reach Houston, so jobs and people came.'},
    {q:'Why do fewer people live in the Mountains and Basins region?',c:['It is very dry and rugged, so farming is hard','It is too close to the ocean','It rains every day','It has too many rivers'],why:'Little water and rough land make it hard to farm and build, so fewer people settled there.'},
    {q:'Flat land with good soil helps people...',c:['grow crops','build ski slopes','catch ocean fish','mine for gold'],why:'Flat, rich land is easy to plow and plant.'},
    {q:'Oil was discovered at Spindletop near Beaumont in 1901. What happened next?',c:['People and businesses rushed to the area for jobs','Everyone moved away','The town stopped using oil','Farming ended in Texas'],why:'Spindletop started the Texas oil boom. Natural resources draw people and jobs.'},
    {q:'Which river forms the border between Texas and Mexico?',c:['Rio Grande','Red River','Sabine River','Brazos River'],why:'The Rio Grande runs along the border with Mexico. The Red River is the border with Oklahoma.'},
    {q:'Which of these is a geographic factor that affects where people live?',c:['Climate','A favorite color','A sports team','A TV show'],why:'Climate, water, landforms and natural resources are geographic factors.'},
    {q:'Why might people choose NOT to build homes right on the beach?',c:['Hurricanes and storm surge can flood the coast','Sand is too soft to walk on','The beach is too quiet','There is no sunlight there'],why:'Remember Galveston, 1900: the coast is beautiful but dangerous in a hurricane.'}],
  maps:[
    {q:'What does a compass rose on a map show?',c:['Directions: north, south, east and west','How far apart places are','What the symbols mean','The temperature'],why:'A compass rose shows the cardinal directions, and often NE, NW, SE and SW too.'},
    {q:'What does a map legend (or key) tell you?',c:['What each symbol and color means','Which way is north','Who drew the map','How old the map is'],why:'The legend explains the symbols, like a lightning bolt for thunderstorms or blue for rain.'},
    {q:'A map scale shows 1 inch = 50 miles. Two cities are 3 inches apart on the map. How far apart are they?',c:['150 miles','50 miles','53 miles','3 miles'],why:'3 inches × 50 miles = 150 miles. A scale turns map distance into real distance.'},
    {q:'A weather map shows only where it is raining today. What kind of map is it?',c:['Thematic map','Political map','Physical map','Road map'],why:'A thematic map shows one topic, like rainfall, temperature or population.'},
    {q:'A map that shows mountains, rivers and plains is a...',c:['physical map','political map','thematic map','floor plan'],why:'Physical maps show landforms and bodies of water.'},
    {q:'A map that shows state borders and capital cities is a...',c:['political map','physical map','weather map','star map'],why:'Political maps show borders, countries, states and cities.'},
    {q:'Austin is north of San Antonio. If you drive from San Antonio to Austin, which way do you go?',c:['North','South','East','West'],why:'Going toward a place that is north of you means you travel north.'},
    {q:'On a map grid, the storm is in square C4. What does that tell you?',c:['Its location: column C, row 4','It is 4 miles away','It is a Category 4 storm','It will arrive at 4 o\'clock'],why:'A grid uses letters and numbers so you can find an exact square.'},
    {q:'The Gulf of Mexico is southeast of Dallas. Which direction is between south and east?',c:['Southeast','Northeast','Southwest','Northwest'],why:'Intermediate directions sit between the cardinal ones: southeast is between south and east.'}]
};

window.HQ_TX_MAP = {
  outline:[[-103.04,36.5],[-100,36.5],[-100,34.56],[-98.5,34.1],[-97.1,33.8],[-96.3,33.8],[-95.2,33.9],[-94.04,33.55],[-94.04,31.99],[-93.7,31.0],[-93.84,29.7],[-94.8,29.3],[-95.9,28.6],[-97.2,27.8],[-97.4,26.8],[-97.15,25.95],[-98.3,26.1],[-99.5,27.5],[-100.3,28.3],[-100.9,29.37],[-101.7,29.75],[-102.4,29.8],[-103.2,29.0],[-104.0,29.3],[-104.4,29.56],[-104.9,30.6],[-105.6,31.1],[-106.5,31.78],[-106.62,32.0],[-103.06,32.0]],
  regions:{
    mb:{name:'Mountains and Basins',col:'#d9925b',poly:[[-106.62,32.0],[-103.06,32.0],[-103.0,31.3],[-102.2,30.6],[-101.7,29.75],[-102.4,29.8],[-103.2,29.0],[-104.0,29.3],[-104.4,29.56],[-104.9,30.6],[-105.6,31.1],[-106.5,31.78]]},
    gp:{name:'Great Plains',col:'#e3c75a',poly:[[-103.04,36.5],[-100,36.5],[-100,34.56],[-100.8,33.7],[-101.1,32.6],[-100.4,31.7],[-99.2,31.3],[-98.3,30.4],[-98.6,29.6],[-100.3,29.4],[-100.9,29.37],[-101.7,29.75],[-102.2,30.6],[-103.0,31.3],[-103.06,32.0]]},
    ncp:{name:'North Central Plains',col:'#8fc46a',poly:[[-100,34.56],[-98.5,34.1],[-97.4,33.85],[-97.3,32.7],[-97.6,31.6],[-98.3,30.4],[-99.2,31.3],[-100.4,31.7],[-101.1,32.6],[-100.8,33.7]]},
    cp:{name:'Coastal Plains',col:'#6fa8dc',poly:[[-97.4,33.85],[-97.1,33.8],[-96.3,33.8],[-95.2,33.9],[-94.04,33.55],[-94.04,31.99],[-93.7,31.0],[-93.84,29.7],[-94.8,29.3],[-95.9,28.6],[-97.2,27.8],[-97.4,26.8],[-97.15,25.95],[-98.3,26.1],[-99.5,27.5],[-100.3,28.3],[-100.9,29.37],[-100.3,29.4],[-98.6,29.6],[-98.3,30.4],[-97.6,31.6],[-97.3,32.7]]}
  },
  cities:[['Houston',-95.37,29.76],['El Paso',-106.44,31.76],['Amarillo',-101.83,35.22],['Fort Worth',-97.33,32.75],['Lubbock',-101.85,33.58],['San Antonio',-98.49,29.42]]
};

window.HQ_SCHOOL = {points:[],goals:{read:75,math:75,sci:75,ss:75},pass:70};

(function(){
const bar=(n,d,col,w)=>{w=w||260;const cw=w/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${2+i*cw}" y="2" width="${cw}" height="34" fill="${i<n?col:'#0b141c'}" stroke="#a8bccf" stroke-width="2"/>`;return`<svg width="${w+4}" height="38" viewBox="0 0 ${w+4} 38">${s}</svg>`};
const T=(rows,head)=>`<table>${head?`<tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrows=(items)=>`<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px">${items.map((t,i)=>`${i?'<b style="color:#ffc83d">→</b>':''}<span style="background:#0b141c;border-radius:10px;padding:6px 10px">${t}</span>`).join('')}</div>`;

window.HQ_LESSONS={
'm4.2':{title:'Place value and rounding',
  big:'Every place is worth <b>10 times</b> the place to its right. Where a digit sits decides what it is worth.',
  words:[['digit','one of 0 to 9'],['place value','what a digit is worth because of where it sits'],['round','change to a close, easier number']],
  ways:[
    {name:'Place value chart',icon:'🧱',text:'Put the number in a chart. The 4 in 34,512 sits in the thousands place, so it is worth 4,000, not 4.',
     art:T([['3','4','5','1','2']],['ten thousands','thousands','hundreds','tens','ones'])},
    {name:'Expanded form',icon:'🧩',text:'Pull the number apart into what each digit is worth, then add it back together.<br><b>34,512 = 30,000 + 4,000 + 500 + 10 + 2</b>'},
    {name:'Number line for rounding',icon:'📏',text:'Rounding asks: which friendly number is <b>closer</b>? 4,720 sits between 4,000 and 5,000. It is past the halfway mark (4,500), so it rounds to <b>5,000</b>.',
     art:'<svg width="330" height="70" viewBox="0 0 330 70"><line x1="15" y1="35" x2="315" y2="35" stroke="#a8bccf" stroke-width="3"/><g fill="#eef4fb" font-size="13" text-anchor="middle"><line x1="15" y1="25" x2="15" y2="45" stroke="#eef4fb" stroke-width="3"/><text x="15" y="62">4,000</text><line x1="165" y1="28" x2="165" y2="42" stroke="#a8bccf" stroke-width="2"/><text x="165" y="62">4,500</text><line x1="315" y1="25" x2="315" y2="45" stroke="#eef4fb" stroke-width="3"/><text x="315" y="62">5,000</text></g><circle cx="231" cy="35" r="7" fill="#ffc83d"/><text x="231" y="18" fill="#ffc83d" font-size="14" text-anchor="middle">4,720</text></svg>'},
    {name:'The look-next-door rule',icon:'👉',text:'Underline the place you are rounding to. Look at the digit just to its right. <b>5 or more</b>: round up. <b>4 or less</b>: keep it the same. Then every place after it becomes 0.'}],
  example:{q:'Round 47,382 to the nearest thousand.',steps:['The thousands digit is <b>7</b> (47,382).','Look next door: the hundreds digit is <b>3</b>.','3 is 4 or less, so the 7 stays a 7.','Every place after it becomes 0.'],answer:'47,382 rounds to 47,000.'},
  why:{now:'Every big-number problem this year, and estimating to check your answers.',later:'In 5th grade the same chart keeps going to the right of the decimal point: tenths, hundredths, thousandths.',life:'Storm chasers round distances on radar ("about 40 miles out"). Prices, sports stats and population numbers are all rounded.'},
  check:[
    {q:'In 36,214, what is the 6 worth?',c:['6,000','600','60,000','6'],why:'The 6 sits in the thousands place, so it is worth 6,000.'},
    {q:'Round 2,451 to the nearest hundred.',c:['2,500','2,400','2,000','2,450'],why:'Look next door to the hundreds: the tens digit is 5, so round up to 2,500.'},
    {q:'Which number is greater?',c:['40,909','40,099','They are equal'],why:'Compare from the left. Both have 40 thousand, then 9 hundreds beats 0 hundreds.'}]},

'm4.4f':{title:'Multiplication facts',
  big:'Multiplying is adding <b>equal groups</b> fast. You do not have to memorize 100 facts cold: a few tricks unlock the hard ones.',
  words:[['factor','a number you multiply'],['product','the answer']],
  ways:[
    {name:'Turn it around',icon:'🔄',text:'7 × 3 is the same as 3 × 7. If one way is hard, flip it. That cuts the facts you need to learn almost in half.'},
    {name:'Doubles',icon:'✌️',text:'× 2 is double. × 4 is double, then double again. × 8 is double three times.<br><b>8 × 6:</b> 6 → 12 → 24 → 48.'},
    {name:'Nines are tens minus one group',icon:'9️⃣',text:'9 groups is 10 groups take away one group.<br><b>9 × 7 = 70 − 7 = 63.</b> Check: the digits of a 9s answer add to 9 (6 + 3 = 9).'},
    {name:'Break it apart',icon:'🧩',text:'Split a hard fact into two easy ones and add them.<br><b>7 × 8 = 7 × 5 + 7 × 3 = 35 + 21 = 56.</b>',
     art:T([['7 × 5 = 35','7 × 3 = 21']],['5','3'])}],
  example:{q:'What is 6 × 8?',steps:['Break the 8 into 5 + 3.','6 × 5 = 30.','6 × 3 = 18.','Add the parts: 30 + 18.'],answer:'6 × 8 = 48.'},
  why:{now:'Every multi-digit multiplication and every division problem is built out of these facts.',later:'Fractions, area, division and algebra all lean on fast facts. Kids who know them spend their brain power on the new idea instead.',life:'Counting money, sports scores, recipes, and how far the truck goes in a few hours.'},
  check:[
    {q:'9 × 6 = ?',c:['54','56','45','63'],why:'Ten groups of 6 is 60. Take one 6 away: 54.'},
    {q:'Which is a good way to break apart 7 × 8?',c:['7 × 5 + 7 × 3','7 × 5 + 8 × 3','7 + 8','7 × 4 + 7 × 3'],why:'8 = 5 + 3, and both parts still get multiplied by 7.'},
    {q:'4 × 7 = ?',c:['28','24','21','32'],why:'Double 7 is 14, double again is 28.'}]},

'm4.4d':{title:'Multiplying bigger numbers',
  big:'Break the numbers apart by <b>place value</b>, multiply the pieces, then add the pieces back together.',
  words:[['partial products','the pieces you add up'],['area model','a rectangle split into parts']],
  ways:[
    {name:'Area model',icon:'🟧',text:'An <b>area model is a rectangle</b>. A rectangle 34 wide and 26 tall holds 34 × 26 squares, so its area IS the answer. Splitting the rectangle into smaller boxes makes it easy to count. Watch it step by step.',
     art:T([['<b>20</b>','600','80'],['<b>6</b>','180','24']],['×','30','4'])},
    {name:'Partial products',icon:'📝',text:'The same pieces, written in a list:<br>30 × 20 = 600<br>4 × 20 = 80<br>30 × 6 = 180<br>4 × 6 = 24<br>600 + 80 + 180 + 24 = <b>884</b>'},
    {name:'Tens patterns',icon:'🔟',text:'Multiplying by a tens number? Do the fact, then put on the zero.<br><b>34 × 20</b> = 34 × 2 × 10 = 68 × 10 = <b>680</b>. And 40 × 30 = 4 × 3 = 12, plus two zeros = <b>1,200</b>.'},
    {name:'Standard way',icon:'✏️',text:'The stacked method is the area model squeezed onto two lines: first multiply by the ones (34 × 6 = 204), then by the tens (34 × 20 = 680), then add: <b>884</b>. If you get lost, go back to the area model to check.'}],
  example:{q:'A storm kit has 23 supplies. How many supplies are in 14 kits? (23 × 14)',steps:['23 × 14 is 14 groups of 23. Draw it as a rectangle 23 wide and 14 tall. The answer is how much fits inside (its area).','Split each number by place value: 23 = 20 + 3 and 14 = 10 + 4. Cut the rectangle on those lines: now there are 4 boxes.','<b>Every piece of 23 multiplies every piece of 14.</b> Start with the 20. It hops to the 10: 20 × 10 = 200.','The 20 hops to the 4: 20 × 4 = 80. The 20 is done.','Now the 3 takes its turn. It hops to the 10: 3 × 10 = 30.','The 3 hops to the 4: 3 × 4 = 12. Every piece has met every piece.','Four hops made four boxes. Add them: 200 + 80 + 30 + 12 = 322.'],answer:'23 × 14 = 322 supplies. Check: 20 × 15 = 300, so 322 makes sense.'},
  why:{now:'Your class does 2-digit × 2-digit and 4-digit × 1-digit this year.',later:'In 5th grade you multiply decimals with the same area model. In algebra, (x + 3)(x + 2) is the exact same rectangle.',life:'26 kids at $34 each, how many miles in 12 days of driving, how many seats in 18 rows.'},
  check:[
    {q:'23 × 4 = ?',c:['92','82','812','27'],why:'20 × 4 = 80 and 3 × 4 = 12. 80 + 12 = 92.'},
    {q:'40 × 30 = ?',c:['1,200','120','12,000','70'],why:'4 × 3 = 12, then add the two zeros: 1,200.'},
    {q:'An area model for 15 × 12 has boxes 100, 20, 50 and 10. What is 15 × 12?',c:['180','170','150','1,200'],why:'Add every box: 100 + 20 + 50 + 10 = 180.'}]},

'm4.4e':{title:'Dividing',
  big:'Dividing splits a total into <b>equal groups</b>. It is multiplication run backwards: 92 ÷ 4 asks "4 times what makes 92?"',
  words:[['dividend','the total you split'],['divisor','how many groups'],['quotient','the answer'],['remainder','what is left over']],
  ways:[
    {name:'Share it out',icon:'🍪',text:'Picture 92 sandbags shared by 4 shelters. Give each shelter 20 first (that uses 80). 12 are left, so give each 3 more. Each shelter gets <b>23</b>.'},
    {name:'Think multiplication',icon:'🔁',text:'Every division has a fact family. If 4 × 23 = 92, then 92 ÷ 4 = 23. Use the facts you know to make guesses, then check.'},
    {name:'Partial quotients',icon:'🪜',text:'Take away easy chunks of groups and keep count:<br>92 − 40 (10 groups of 4) = 52<br>52 − 40 (10 more) = 12<br>12 − 12 (3 more) = 0<br>10 + 10 + 3 = <b>23</b>'},
    {name:'Long division steps',icon:'🔂',text:'Repeat four steps: <b>Divide, Multiply, Subtract, Bring down</b>. A memory trick: "Dad, Mom, Sister, Brother." Then check: quotient × divisor + remainder should equal the dividend.'}],
  example:{q:'57 ÷ 5',steps:['<b>Divide:</b> how many 5s fit in 5 tens? 1. Write 1 in the tens place.','<b>Multiply:</b> 1 × 5 = 5. <b>Subtract:</b> 5 − 5 = 0.','<b>Bring down</b> the 7. How many 5s fit in 7? 1, with 2 left over.','<b>Check:</b> 11 × 5 = 55, plus the remainder 2 = 57. ✓'],answer:'57 ÷ 5 = 11 R2.'},
  why:{now:'Divide the Storm and your class division unit. Your report card says this is a skill to grow.',later:'Fractions ARE division (3/4 means 3 ÷ 4). Long division comes back for decimals in 5th grade and for averages in 6th.',life:'Splitting a pizza bill, how many trips the van needs, how many weeks until you save enough coins.'},
  check:[
    {q:'84 ÷ 4 = ?',c:['21','24','22','12'],why:'4 × 20 = 80 and 4 more makes 84, so 20 + 1 = 21.'},
    {q:'57 ÷ 5 = ?',c:['11 R2','11','10 R7','12 R3'],why:'5 × 11 = 55, and 57 − 55 = 2 left over.'},
    {q:'How can you check that 92 ÷ 4 = 23?',c:['23 × 4 should be 92','23 + 4 should be 92','92 − 4 should be 23','92 × 4 should be 23'],why:'Division undoes multiplication, so multiply the answer by the divisor.'}]},

'm4.4h':{title:'Multiply and divide word problems',
  big:'Read for the <b>story</b> first, then decide: are we putting equal groups together (multiply) or splitting a total into equal groups (divide)?',
  words:[['each / per','a clue for equal groups'],['in all / total','putting together'],['shared equally / split','dividing']],
  ways:[
    {name:'Find the question first',icon:'❓',text:'Read the last sentence first. Underline what it asks for. Then read the story and circle the numbers you need. Some numbers are just there to trick you.'},
    {name:'Draw a bar model',icon:'📦',text:'Draw one long bar for the total and cut it into equal boxes. If you know the boxes and want the total, multiply. If you know the total and want one box, divide.',
     art:'<svg width="300" height="80" viewBox="0 0 300 80"><text x="150" y="16" fill="#ffc83d" font-size="14" text-anchor="middle">total = 96 sandbags</text><g stroke="#a8bccf" stroke-width="2" fill="#1b3043">'+[0,1,2,3,4,5,6,7].map(i=>`<rect x="${10+i*35}" y="26" width="35" height="34"/>`).join('')+'</g><text x="150" y="76" fill="#eef4fb" font-size="13" text-anchor="middle">8 shelters, ? in each box</text></svg>'},
    {name:'Clue words (but think!)',icon:'🔎',text:'<b>Multiply</b>: each, per, groups of, rows of, times as many.<br><b>Divide</b>: shared equally, split into, how many in each, how many groups.<br>Clue words help, but always picture the story to be sure.'},
    {name:'What does the leftover mean?',icon:'🚐',text:'A remainder needs a decision. 27 kids, 6 seats in the van: 27 ÷ 6 = 4 R3. Those 3 kids still need a ride, so the van makes <b>5 trips</b>. But if the question is "how many full vans?", the answer is 4.'}],
  example:{q:'The chase truck drives 58 miles each hour. How far does it go in 6 hours?',steps:['Question: how far in all?','Picture it: 6 equal groups of 58 miles.','Equal groups put together means multiply: 58 × 6.','50 × 6 = 300 and 8 × 6 = 48. 300 + 48 = 348.','Does it make sense? About 60 miles × 6 is 360, so 348 is close. ✓'],answer:'348 miles.'},
  why:{now:'STAAR word problems: the math is often easy, deciding WHAT to do is the real test.',later:'Every grade after this, and science labs, use word problems with rates like "miles per hour".',life:'Planning trips, budgets, cooking for more people, and figuring out how long a project will take.'},
  check:[
    {q:'6 boxes each hold 24 flashlights. How many flashlights in all?',c:['144','30','4','124'],why:'Equal groups put together: 24 × 6 = 144.'},
    {q:'96 sandbags are shared equally by 8 shelters. How many does each get?',c:['12','88','104','768'],why:'Shared equally means divide: 96 ÷ 8 = 12.'},
    {q:'27 kids, and the van holds 6. How many trips?',c:['5','4','3','6'],why:'27 ÷ 6 = 4 R3. The last 3 kids need one more trip, so 5.'}]},

'm4.3':{title:'Fractions',
  big:'A fraction is <b>equal parts of one whole</b>. The bottom number says how many equal parts the whole is cut into. The top says how many you have.',
  words:[['numerator','top: how many parts you have'],['denominator','bottom: how many equal parts in the whole'],['equivalent','different names, same amount']],
  ways:[
    {name:'Fraction bars',icon:'🟦',text:'Shade the parts. Here are 3/4 and 6/8. Different numbers, same amount of the bar: they are <b>equivalent</b>.',art:'<div>'+bar(3,4,'#6fa8ff')+'<br>'+bar(6,8,'#35c2b4')+'</div>'},
    {name:'Number line',icon:'📏',text:'Cut the space from 0 to 1 into equal jumps. 3/4 is three jumps of one fourth. Fractions are numbers with a spot on the line, just like 1 and 2.',
     art:'<svg width="320" height="60" viewBox="0 0 320 60"><line x1="20" y1="30" x2="300" y2="30" stroke="#a8bccf" stroke-width="3"/>'+[0,1,2,3,4].map(i=>`<line x1="${20+i*70}" y1="20" x2="${20+i*70}" y2="40" stroke="#eef4fb" stroke-width="2"/><text x="${20+i*70}" y="56" fill="#eef4fb" font-size="13" text-anchor="middle">${['0','1/4','2/4','3/4','1'][i]}</text>`).join('')+'<circle cx="230" cy="30" r="7" fill="#ffc83d"/></svg>'},
    {name:'Same trick top and bottom',icon:'✖️',text:'Multiply (or divide) the top and bottom by the <b>same</b> number and the amount stays the same. 2/3 × 2/2 = 4/6. You just cut every piece in half.'},
    {name:'Comparing',icon:'⚖️',text:'<b>Same bottom</b>: more pieces is more (5/8 > 3/8).<br><b>Same top</b>: bigger pieces win, and smaller bottoms mean bigger pieces (3/5 > 3/8).<br><b>Neither?</b> Compare each to 1/2, or make the bottoms match.'}],
  example:{q:'Which rain gauge has more rain: 3/4 inch or 5/8 inch?',steps:['The bottoms are different (4 and 8).','Make them match: 3/4 = 6/8 (× 2 top and bottom).','Now compare 6/8 and 5/8: same size pieces.','6 pieces is more than 5.'],answer:'3/4 inch is more rain.'},
  why:{now:'Your class does fractions in the spring, so you are getting ahead (ahead-of-class pays double coins).',later:'Fractions turn into decimals and percents, ratios in 6th grade, and almost all of algebra.',life:'Recipes, inches on a ruler, "a quarter tank of gas", sharing things fairly, and music notes.'},
  check:[
    {q:'2/3 = ?/6',c:['4','3','5','2'],why:'Bottom 3 × 2 = 6, so the top 2 × 2 = 4.'},
    {q:'3/8 + 2/8 = ?',c:['5/8','5/16','1/8','6/8'],why:'Same denominator: add the tops, keep the bottom.'},
    {q:'Which is larger: 3/5 or 3/8?',c:['3/5','3/8','They are equal'],why:'Same number of pieces, but fifths are bigger pieces than eighths.'}]},

'm4.5':{title:'Area, perimeter and equations',
  big:'<b>Perimeter</b> is the distance <b>around</b> a shape (a fence). <b>Area</b> is the space <b>inside</b> it (a carpet), counted in square units.',
  words:[['perimeter','add all the sides'],['area','length × width, in square units'],['equation','a number sentence with an = sign']],
  ways:[
    {name:'Count the squares',icon:'🔲',text:'A 5 by 3 rectangle on grid paper has 3 rows of 5 squares. Counting gives 15 squares: that is the area. Multiplying is just fast counting.',
     art:'<svg width="200" height="130" viewBox="0 0 200 130"><g stroke="#35c2b4" stroke-width="2" fill="rgba(53,194,180,.25)">'+[0,1,2].map(r=>[0,1,2,3,4].map(c=>`<rect x="${20+c*32}" y="${15+r*32}" width="32" height="32"/>`).join('')).join('')+'</g><text x="100" y="125" fill="#eef4fb" font-size="13" text-anchor="middle">5 × 3 = 15 square units</text></svg>'},
    {name:'Walk the fence',icon:'🚶',text:'For perimeter, walk all the way around and add every side: 5 + 3 + 5 + 3 = 16. Shortcut for rectangles: 2 × length + 2 × width.'},
    {name:'Formulas',icon:'📐',text:'<b>Area = length × width</b>, written A = l × w.<br><b>Perimeter = 2l + 2w</b>.<br>Formulas are just the counting rules written short.'},
    {name:'Missing side = equation',icon:'❔',text:'If the area is 36 square feet and one side is 9 feet, write 9 × w = 36. What times 9 is 36? w = 4 feet. Using a letter for the missing number is the start of algebra.'}],
  example:{q:'A garden is 9 feet long and 4 feet wide. Find the area and the perimeter.',steps:['Area is inside: 9 × 4 = 36 square feet.','Perimeter is around: 9 + 4 + 9 + 4.','That is 26 feet of fence.'],answer:'Area 36 square feet, perimeter 26 feet.'},
  why:{now:'4th-grade STAAR mixes up area and perimeter on purpose. Ask yourself: inside or around?',later:'Volume in 5th grade is area × height. Area of triangles in 6th grade starts from this rectangle.',life:'How much carpet or paint to buy, how much fence for a dog yard, building a Minecraft base.'},
  check:[
    {q:'A room is 8 feet by 6 feet. What is its area?',c:['48 square feet','28 feet','14 feet','48 feet'],why:'Area is inside: 8 × 6 = 48 square feet.'},
    {q:'How much fence goes around a 7 by 3 yard?',c:['20 feet','21 feet','10 feet','21 square feet'],why:'Around means perimeter: 7 + 3 + 7 + 3 = 20.'},
    {q:'Area 36, one side 9. How long is the other side?',c:['4','27','45','324'],why:'9 × ? = 36, so the side is 36 ÷ 9 = 4.'}]},

'r4.9d':{title:'Nonfiction: central idea, cause and effect',
  big:'The <b>central idea</b> is what the whole text is mostly about. Details are the proof. <b>Cause</b> is why something happened; <b>effect</b> is what happened.',
  words:[['central idea','the big point the whole text makes'],['detail','a fact that supports it'],['cause → effect','why → what happened']],
  ways:[
    {name:'The umbrella test',icon:'☂️',text:'The central idea is an umbrella: every detail fits under it. If an answer choice only covers one paragraph, it is a detail, not the central idea.'},
    {name:'Look at the frame',icon:'🖼️',text:'Read the title, the headings, the first paragraph and the last paragraph. Authors usually tell you the central idea there, then prove it in the middle.'},
    {name:'Signal words',icon:'🚦',text:'Cause and effect hide behind words like <b>because, so, since, as a result, due to, led to, therefore</b>.',art:arrows(['Warm ocean water','Hurricane grows stronger','Storm surge floods the coast'])},
    {name:'Ask "why?" twice',icon:'🔗',text:'Effects can become causes. Why did the town flood? The storm surge. Why was the surge so big? The hurricane grew over warm water. That is a chain, and test questions love chains.'}],
  example:{q:'"Galveston had no seawall in 1900. When the hurricane came, the ocean rushed over the island. After the storm, the city built a 17-foot wall and raised the whole town." What caused the city to build the seawall?',steps:['Find the signal: "After the storm" tells us the order.','The effect is building the wall.','Look back for why: the ocean rushed over the island because there was no wall.'],answer:'The 1900 hurricane flooded the island, which had no seawall.'},
  why:{now:'Half of the STAAR reading test is nonfiction. Central idea questions show up on almost every passage.',later:'Science and history textbooks are nonfiction. Middle school essays need a central idea with proof.',life:'Telling what news articles are REALLY saying, and knowing why things happen instead of just what happened.'},
  check:[
    {q:'A text has paragraphs on tornado sirens, safe rooms and weather radios. What is its central idea?',c:['There are many ways to stay safe from tornadoes','Sirens are very loud','Weather radios need batteries','Tornadoes spin'],why:'That idea covers all three paragraphs. The others cover one detail.'},
    {q:'"Because the ground was dry, the rain ran off instead of soaking in." What is the cause?',c:['The ground was dry','The rain ran off','It rained','The rain soaked in'],why:'"Because" points to the cause: dry ground.'},
    {q:'Where do authors often state the central idea?',c:['In the first or last paragraph','Only in the pictures','In the middle of a detail','In the page numbers'],why:'The beginning and end frame the text.'}]},

'r4.8':{title:'Stories: theme, plot and characters',
  big:'<b>Plot</b> is what happens. <b>Characters</b> change because of it. The <b>theme</b> is the life lesson the story teaches, said as a full sentence.',
  words:[['conflict','the problem'],['climax','the most exciting turning point'],['resolution','how it ends'],['theme','a lesson for life']],
  ways:[
    {name:'Plot mountain',icon:'⛰️',text:'Stories climb a mountain: beginning → problem → rising action → <b>climax</b> (the top) → falling action → resolution.',art:arrows(['Beginning','Problem','Rising action','Climax','Resolution'])},
    {name:'How did the character change?',icon:'🦋',text:'Compare the character at the start and the end. Scared → brave? Selfish → kind? What changed them is usually where the theme is hiding.'},
    {name:'Topic vs. theme',icon:'💬',text:'"Courage" is a topic: one word. The theme is a sentence about it: <b>"Being brave means doing the right thing even when you are scared."</b> If it could teach someone in real life, it is a theme.'},
    {name:'Feelings and motives',icon:'❤️',text:'Ask: what does the character WANT, and why do they act that way? Their words and actions are the clues, not just what the narrator says.'}],
  example:{q:'Marco is afraid of the dark storm cellar. When his little sister is scared during a tornado warning, he takes her hand, leads her down and tells her a joke. What is the theme?',steps:['Problem: Marco is afraid, but a tornado is coming.','Change: he goes from scared to helping someone else.','What made him change? Caring about his sister.','Turn it into a life lesson sentence.'],answer:'Theme: caring for others can give you the courage to face your fears.'},
  why:{now:'STAAR fiction passages always ask about theme, plot and how characters change.',later:'Every novel you read in middle and high school, and essays about books, use these ideas.',life:'Understanding why people act the way they do, and noticing the lessons in movies and games.'},
  check:[
    {q:'Which is a theme, not a topic?',c:['Hard work helps you reach your goals','Friendship','Storms','Sports'],why:'A theme is a full-sentence life lesson.'},
    {q:'What is the climax of a story?',c:['The turning point, where the action is highest','The first page','Where the characters are introduced','The title'],why:'The climax is the top of the plot mountain.'},
    {q:'Where do you usually find clues to the theme?',c:['In how the main character changes','In the page numbers','In the first word','In the author\'s name'],why:'What the character learns is what the reader learns.'}]},

'r4.11d':{title:'Verb tenses and irregular verbs',
  big:'A verb\'s <b>tense</b> tells WHEN it happens. The time clue in the sentence decides the tense.',
  words:[['past','already happened'],['present','happens now or every time'],['future','will happen'],['irregular','does not add -ed']],
  ways:[
    {name:'Find the time clue',icon:'⏰',text:'<b>Yesterday, last week, in 1900</b> → past.<br><b>Now, every day, today</b> → present.<br><b>Tomorrow, next week, soon</b> → future.'},
    {name:'Timeline',icon:'📅',text:'Put the sentence on a timeline.',art:T([['ran','runs','will run'],['chased','chases','will chase']],['Past ◀','Now','▶ Future'])},
    {name:'Regular verbs add -ed',icon:'➕',text:'Most verbs make the past by adding <b>-ed</b>: jump → jumped, chase → chased (just add -d when it ends in e).'},
    {name:'Irregular verbs change',icon:'🔀',text:'Some verbs break the rule and must be learned: run → <b>ran</b>, begin → <b>began</b>, catch → <b>caught</b>, bring → <b>brought</b>, swim → <b>swam</b>, see → <b>saw</b>. "Runned" and "catched" are never right. If it sounds funny, say it out loud.'}],
  example:{q:'Last night the wind ___ the trash cans down the street. (blow)',steps:['Time clue: "Last night" → past.','Is "blow" regular? "Blowed" sounds wrong, so it is irregular.','The past of blow is "blew".'],answer:'Last night the wind blew the trash cans down the street.'},
  why:{now:'This came up on your grades. STAAR revising and editing questions test it every year.',later:'Clear tenses make your writing easy to follow in every essay from now on.',life:'People judge writing by its grammar: emails, applications and texts that sound right get taken seriously.'},
  check:[
    {q:'Tomorrow we ___ the storm. (chase)',c:['will chase','chased','chases','chasing'],why:'"Tomorrow" means future: will chase.'},
    {q:'Yesterday Captain ___ the whole lap. (run)',c:['ran','runned','runs','will run'],why:'"Yesterday" means past, and run is irregular: ran.'},
    {q:'Which past tense is correct?',c:['caught','catched','catch','catching'],why:'Catch is irregular: caught.'}]},

'r4.6':{title:'Inferences: reading between the lines',
  big:'An <b>inference</b> is a smart guess using <b>clues in the text + what you already know</b>. Then you prove it with the text.',
  words:[['inference','a conclusion the author does not say outright'],['evidence','the sentence that proves it']],
  ways:[
    {name:'Clues + what I know',icon:'🧠',text:'Text: "Maya grabbed her umbrella and frowned at the dark sky." What I know: dark skies mean rain; frowning means unhappy. <b>Inference:</b> it is about to rain and Maya is not happy about it.',art:arrows(['Clues in the text','+ What I know','= Inference'])},
    {name:'It says / I say / And so',icon:'🗂️',text:'Make three columns. <b>It says</b> (quote the text). <b>I say</b> (what I know). <b>And so</b> (my inference).'},
    {name:'Prove it',icon:'🔍',text:'A good inference always has a sentence you can point to. If you cannot find one, it is a guess, not an inference. That is why Storm HQ asks you to tap the proof sentence.'},
    {name:'Detective, not mind reader',icon:'🕵️',text:'Wrong answers on tests are often things that COULD be true but have no clue in the text. Pick the answer with the most proof.'}],
  example:{q:'"The streetlights flickered, then went dark. Mom lit three candles and found the radio." What can you infer?',steps:['Clue: the lights went dark.','Clue: Mom lit candles and got a radio.','What I know: people do that when the power goes out.','Proof sentence: "The streetlights flickered, then went dark."'],answer:'The power went out, probably because of the storm.'},
  why:{now:'Inference questions are on every reading passage, fiction and nonfiction.',later:'Reading science data, history sources and even math word problems needs inferences.',life:'Understanding what people mean but do not say, and spotting tricks in ads.'},
  check:[
    {q:'"Ben\'s hands shook as he walked to the stage." What can you infer?',c:['Ben is nervous','Ben is cold','Ben is angry','Ben is sleepy'],why:'Shaking hands before going on stage is a clue for nerves.'},
    {q:'What makes an inference strong?',c:['A sentence in the text that proves it','It is the longest answer','It is what you hope happens','It uses big words'],why:'Inferences are proven with evidence.'}]},

'r4.3':{title:'Figuring out new words',
  big:'You can figure out most new words from the <b>sentence around them</b> and the <b>parts inside them</b>.',
  words:[['context clue','a hint in the nearby words'],['prefix','a part added to the start'],['suffix','a part added to the end']],
  ways:[
    {name:'Definition clue',icon:'📖',text:'The sentence tells you: "The <b>meteorologist</b>, a scientist who studies weather, warned us."'},
    {name:'Opposite clue',icon:'↔️',text:'Words like <b>but, unlike, however</b> mean the opposite: "The town was <b>desolate</b>, unlike the busy city." Desolate means empty.'},
    {name:'Example clue',icon:'📋',text:'"<b>Debris</b>, such as boards, branches and glass, covered the road." The examples show debris means broken pieces of stuff.'},
    {name:'Word parts',icon:'🧩',text:'<b>un-</b> = not, <b>re-</b> = again, <b>-ful</b> = full of, <b>-less</b> = without. Unpredictable = not able to be predicted.'}],
  example:{q:'"The water in the creek began to <b>recede</b>; by morning it was back below the bridge." What does recede mean?',steps:['Look around the word: "by morning it was back below the bridge."','So the water went down, back to where it was.','Try it in the sentence: "The water began to go back down." It works.'],answer:'Recede means to go back or move away.'},
  why:{now:'Vocabulary questions are on every STAAR passage.',later:'Science and history are full of new words. Clues let you keep reading instead of getting stuck.',life:'Grown-up books, news and instructions are easier when you can figure out words on your own.'},
  check:[
    {q:'"The snake was harmless, not dangerous at all." What does harmless mean?',c:['not dangerous','very scary','long','fast'],why:'The definition is right after the comma, and -less means without (without harm).'},
    {q:'What does the prefix "re-" mean in "rebuild"?',c:['again','not','before','full of'],why:'Rebuild means build again.'}]},

's4.6':{title:'Matter and mixtures',
  big:'Matter is anything that has mass and takes up space. We sort it by its <b>properties</b>. In a <b>mixture</b>, each part keeps its own properties, so you can separate them again.',
  words:[['property','something you can observe or measure'],['mixture','things mixed that keep their own properties'],['solution','a mixture where one thing dissolves evenly']],
  ways:[
    {name:'Property checklist',icon:'✅',text:'Ask about any object: What is its <b>mass</b>? Is it a solid, liquid or gas? Is it <b>magnetic</b>? Does it <b>sink or float</b>? Does it <b>dissolve</b> in water? Does it <b>conduct</b> heat or electricity?'},
    {name:'States of matter',icon:'🧊',text:'<b>Solid</b>: particles packed tight, keeps its shape. <b>Liquid</b>: particles slide past each other, takes the shape of its container. <b>Gas</b>: particles spread out to fill any space. Heating and cooling move matter between states.'},
    {name:'The separating toolbox',icon:'🧲',text:'Use a property to pull a mixture apart:',art:T([['Magnet','iron filings (magnetic)'],['Screen','pebbles from sand (size)'],['Filter','sand from water'],['Evaporation','salt from salt water']],['Tool','Pulls out'])},
    {name:'Mass is saved',icon:'⚖️',text:'Mix 100 g of water and 20 g of salt and you get 120 g, even though the salt seems to disappear. Matter does not vanish; it just mixes.'}],
  example:{q:'How do you separate a mixture of iron filings, sand and salt?',steps:['Iron is magnetic: pull it out with a magnet.','Add water: the salt dissolves, the sand does not.','Pour it through a filter: the sand stays in the filter.','Let the salty water evaporate: the salt is left behind.'],answer:'Magnet, then water and filter, then evaporation.'},
  why:{now:'Your class just finished this unit. It is on the 5th-grade science STAAR too.',later:'Chemistry in middle school starts right here: particles, mixtures, and mass being conserved.',life:'Water filters, recycling plants that sort metal with magnets, and making sea salt all use these ideas.'},
  check:[
    {q:'Which tool pulls iron filings out of sand?',c:['A magnet','A filter','A screen','Evaporation'],why:'Iron is magnetic, sand is not.'},
    {q:'100 g of water + 20 g of salt makes a solution with a mass of:',c:['120 g','100 g','80 g','20 g'],why:'Mass is saved when things mix.'},
    {q:'What makes something a mixture?',c:['Each part keeps its own properties','It is always a liquid','It cannot be separated','It changes color'],why:'Mixed parts keep their properties, which is why you can separate them.'}]},

's4.7':{title:'Forces: gravity, friction and magnets',
  big:'A <b>force</b> is a push or a pull. Forces can start motion, stop it, speed it up, slow it down or change its direction.',
  words:[['gravity','pulls things toward Earth'],['friction','rubbing that slows things down'],['magnetism','pulls iron and pushes or pulls other magnets']],
  ways:[
    {name:'Draw arrows',icon:'➡️',text:'Show each force as an arrow. If the arrows are equal and opposite (tug of war tie), nothing changes: <b>balanced</b>. If one side is stronger, the object moves that way: <b>unbalanced</b>.'},
    {name:'Feel the surface',icon:'🧱',text:'Rough surfaces (carpet, gravel) make more friction. Smooth surfaces (ice, a waxed floor) make less. That is why a toy car rolls farther on tile than on carpet.'},
    {name:'Forces you cannot see',icon:'🌍',text:'Gravity and magnetism work without touching. Gravity pulls everything down toward Earth\'s center. Magnets pull iron and steel, and two magnets push or pull each other.'},
    {name:'Run a fair test',icon:'🧪',text:'To test what changes motion, change only <b>one thing</b> (like the surface) and keep everything else the same (same car, same ramp height). Measure and repeat.'}],
  example:{q:'A car rolls 4 m on carpet and 9 m on wood from the same ramp. Why?',steps:['Same car and same ramp, so the surface is the only change: a fair test.','Carpet is rougher than wood.','Rougher surfaces make more friction, which slows the car sooner.'],answer:'The carpet made more friction, so the car stopped sooner.'},
  why:{now:'Try it in the Ramp Run lab.',later:'Middle school science measures forces and motion with real numbers, then physics explains everything from bikes to rockets.',life:'Brakes, tire treads, seat belts, and why a storm chaser slows down on a wet road.'},
  check:[
    {q:'What force slows a sliding hockey puck?',c:['Friction','Magnetism','Gravity pulling up','Sound'],why:'Rubbing against the ice makes friction.'},
    {q:'In a fair test of surfaces, what do you change?',c:['Only the surface','The car and the surface','Everything','Nothing'],why:'Change one thing so you know it caused the difference.'},
    {q:'Two teams pull a rope with equal force. What happens?',c:['Nothing moves: the forces are balanced','The rope moves left','The rope moves right','The rope breaks'],why:'Equal and opposite forces are balanced.'}]},

's4.8':{title:'Energy: motion, sound, heat, light and circuits',
  big:'Energy makes things happen. It comes in different forms and it can <b>change from one form to another</b>, but it never just disappears.',
  words:[['mechanical','energy of motion'],['thermal','heat'],['circuit','a closed loop for electricity'],['conductor','lets electricity or heat flow']],
  ways:[
    {name:'Follow the energy',icon:'🔗',text:'Track where energy goes:',art:arrows(['Battery (stored)','Wire (electrical)','Bulb (light + heat)'])},
    {name:'A circuit is a loop',icon:'🔁',text:'Electricity only flows in a <b>closed</b> path: battery → wire → bulb → wire → back to the battery. Open the loop (a switch, a gap, a rubber band in the way) and it stops.'},
    {name:'Conductors and insulators',icon:'🪛',text:'Metals like copper and foil are <b>conductors</b>: they let electricity and heat move. Rubber, plastic, wood and glass are <b>insulators</b>: they block it. Wires are metal inside and plastic outside for that reason.'},
    {name:'Sound is shaking',icon:'🔊',text:'Sound is energy from <b>vibrations</b>. Fast vibrations make high pitch; big vibrations make loud sounds. Thunder is air shaking after lightning heats it.'}],
  example:{q:'A flashlight is switched on. What energy changes happen?',steps:['The battery stores chemical energy.','It changes to electrical energy in the wires.','The bulb changes it to light energy (and some heat).'],answer:'Stored energy → electrical energy → light and heat.'},
  why:{now:'Try it in the Circuit Builder and Wave Tank labs.',later:'Energy is the biggest idea in all of science: every grade comes back to it.',life:'Solar panels, electric cars, why the outlet cover matters, and why the phone gets warm.'},
  check:[
    {q:'Which material lets electricity flow?',c:['Copper wire','A rubber band','A wooden stick','A plastic spoon'],why:'Metals are conductors.'},
    {q:'Why does the bulb go out when you open the switch?',c:['The loop is broken','The battery breaks','The bulb gets too hot','Light gets stuck'],why:'Electricity needs a closed circuit.'},
    {q:'What causes sound?',c:['Vibrations','Magnets','Light','Friction only'],why:'Sound is energy carried by vibrations.'}]},

's4.10':{title:'Weathering, erosion and deposition',
  big:'Earth\'s surface changes in three steps: <b>weathering</b> breaks rock, <b>erosion</b> moves the pieces, <b>deposition</b> drops them somewhere new.',
  words:[['weathering','breaking rock into pieces'],['erosion','moving the pieces'],['deposition','dropping them off']],
  ways:[
    {name:'Break, move, drop',icon:'🪨',text:'Three words in order:',art:arrows(['Break (weathering)','Move (erosion)','Drop (deposition)'])},
    {name:'Who does the work?',icon:'💧',text:'<b>Water</b> (rivers, rain, waves), <b>wind</b>, <b>ice</b> (water freezing in cracks splits rock) and <b>gravity</b> (landslides). Plants weather rock too when roots crack it.'},
    {name:'Texas examples',icon:'🤠',text:'The Red River carved <b>Palo Duro Canyon</b> over millions of years (erosion). Waves move sand along the <b>Gulf beaches</b>. Rivers drop rich soil when they slow down near the coast (deposition).'},
    {name:'Slow it down',icon:'🌱',text:'Plants and rocks protect the ground: roots hold soil, rocks block wind and water. That is why people plant grass on hills and put rocks along riverbanks.'}],
  example:{q:'A river carries sand downhill and drops it where it meets the ocean, building new land. Which step is the dropping?',steps:['Weathering broke the rock into sand.','The moving river carrying the sand is erosion.','When the water slows down at the ocean, it drops the sand.'],answer:'Dropping the sand is deposition. The new land is called a delta.'},
  why:{now:'Try it in the Erosion Table lab. Your class does this unit after winter break.',later:'Geology, landforms and natural hazards in middle school all build on these three words.',life:'Why beaches shrink after hurricanes, why roads wash out, and how farmers protect soil.'},
  check:[
    {q:'Water freezes in a crack and splits a rock. This is:',c:['Weathering','Deposition','Erosion','Evaporation'],why:'Breaking rock is weathering.'},
    {q:'Wind blows sand across a desert. This is:',c:['Erosion','Weathering','Deposition','Condensation'],why:'Moving pieces is erosion.'},
    {q:'Which slows erosion on a hill?',c:['Planting grass','Removing all plants','Pouring more water','Digging a trench straight down'],why:'Roots hold soil in place.'}]},

's4.9':{title:'Sun, Earth and Moon patterns',
  big:'The Earth spins and the Moon travels around the Earth. These motions make <b>patterns you can predict</b>: day and night, shadows that change, and Moon phases.',
  words:[['rotate','spin; Earth spins once a day'],['orbit','travel around; the Moon takes about a month'],['phase','the lit shape of the Moon we see']],
  ways:[
    {name:'Shadows follow the Sun',icon:'🕰️',text:'In the morning the Sun is low in the east, so shadows are long and point west. At midday the Sun is highest, so shadows are shortest. In the evening they grow long again, pointing east.'},
    {name:'Half the Moon is always lit',icon:'🌓',text:'The Sun always lights half of the Moon. Phases happen because, as the Moon orbits, we see different amounts of that lit half.'},
    {name:'The phase order',icon:'🌙',text:'New → waxing crescent → first quarter → waxing gibbous → <b>full</b> → waning gibbous → third quarter → waning crescent → new again. About <b>29½ days</b>. "Waxing" grows, "waning" shrinks.'},
    {name:'Use data to predict',icon:'📊',text:'Record the Moon or a shadow for a few days and the pattern shows up. Scientists (and farmers and sailors) predict tides and seasons the same way.'}],
  example:{q:'Tonight is a first quarter Moon. What will it look like in about a week?',steps:['First quarter is halfway from new to full.','It keeps waxing (growing) through waxing gibbous.','About a week later it reaches full.'],answer:'About a full Moon.'},
  why:{now:'Try it in the Moon & Shadows lab.',later:'Seasons, tides and the solar system in middle school all come from these motions.',life:'Planning night storm photos with a bright Moon, telling time from shadows, and knowing when tides are high.'},
  check:[
    {q:'When is a shadow shortest?',c:['Around midday','Early morning','Sunset','At night'],why:'The Sun is highest in the sky near midday.'},
    {q:'Why does the Moon have phases?',c:['We see different amounts of its lit half as it orbits','Earth\'s shadow covers it every night','The Moon makes its own light','Clouds block it'],why:'The Sun always lights half; our view changes.'},
    {q:'About how long is the full cycle of Moon phases?',c:['About 29½ days','1 day','1 week','1 year'],why:'One trip around Earth, new Moon to new Moon.'}]},

's4.10c':{title:'Weather and climate',
  big:'<b>Weather</b> is what the air is doing today. <b>Climate</b> is the usual pattern over many years. Storms form when <b>moisture</b>, <b>unstable air</b> and <b>lift</b> come together.',
  words:[['weather','today\'s conditions'],['climate','the long-term pattern'],['front','where warm and cold air meet']],
  ways:[
    {name:'Today vs. usually',icon:'📆',text:'"It is 95°F and sunny today" is weather. "Houston summers are hot and humid" is climate. Climate tells you what to pack; weather tells you what to wear today.'},
    {name:'Storm ingredients',icon:'⛈️',text:'A thunderstorm needs: <b>moisture</b> (water vapor), <b>unstable air</b> (warm air that keeps rising), and <b>lift</b> (like a cold front pushing warm air up). Add strong wind shear and you can get a rotating supercell.'},
    {name:'Weather tools',icon:'🌡️',text:'Thermometer: temperature. Rain gauge: rain. Barometer: air pressure (falling pressure often means a storm). Anemometer: wind speed. Wind vane: wind direction.',art:T([['Thermometer','temperature'],['Rain gauge','rainfall'],['Barometer','air pressure'],['Anemometer','wind speed']],['Tool','Measures'])},
    {name:'The water cycle drives it',icon:'💧',text:'The Sun heats water so it evaporates, the vapor rises and cools and condenses into clouds, then falls as precipitation. Storms are the water cycle turned up to full power.'}],
  example:{q:'Warm, humid Gulf air meets a cold front over Houston. What could happen, and why?',steps:['Humid air = moisture. Warm air = unstable.','The cold front pushes the warm air up = lift.','All three ingredients are there.'],answer:'Thunderstorms are likely.'},
  why:{now:'Try it in the Storm Builder lab.',later:'Earth science in middle school covers fronts, air masses and climate change.',life:'Knowing when to take a tornado or hurricane warning seriously, and reading the forecast like a storm chaser.'},
  check:[
    {q:'Which is climate, not weather?',c:['Texas summers are usually hot','It is raining right now','Today\'s high is 80°F','A storm is coming tonight'],why:'Climate is the usual pattern over many years.'},
    {q:'Which tool measures air pressure?',c:['Barometer','Rain gauge','Thermometer','Wind vane'],why:'A barometer measures air pressure.'},
    {q:'Which is NOT a thunderstorm ingredient?',c:['Dry, stable air','Moisture','Lift','Unstable air'],why:'Storms need moist, unstable air and lift.'}]},

's4.12':{title:'Food webs',
  big:'Energy starts with the <b>Sun</b>. <b>Producers</b> (plants) make food from sunlight, <b>consumers</b> eat to get energy, and <b>decomposers</b> recycle what dies.',
  words:[['producer','makes its own food'],['consumer','eats other living things'],['decomposer','breaks down dead things'],['arrow','points to the eater']],
  ways:[
    {name:'Arrows show energy',icon:'➡️',text:'An arrow points <b>from the food to the eater</b>, because it shows where the energy goes. Grass → rabbit means the rabbit eats the grass.',art:arrows(['☀️ Sun','🌾 Grass','🐇 Rabbit','🦊 Fox'])},
    {name:'Chain vs. web',icon:'🕸️',text:'A food chain is one path. A food web is all the chains connected, because most animals eat more than one thing.'},
    {name:'Pull one out',icon:'❓',text:'If rabbits disappear, foxes lose food and go down, while grass gets eaten less and goes up. One change ripples through the whole web.'},
    {name:'Fossils show old food webs',icon:'🦴',text:'Fossils of sea shells found in West Texas show that land was once under a shallow sea. Fossils tell us what lived there and what the environment was like.'}],
  example:{q:'In grass → grasshopper → frog → snake → hawk, which is the producer and which are consumers?',steps:['Find what makes its own food: grass uses sunlight.','Everything that eats something else is a consumer.','The hawk is at the top: nothing here eats it.'],answer:'Grass is the producer. Grasshopper, frog, snake and hawk are consumers.'},
  why:{now:'Try it in the Food Web Builder lab.',later:'Ecosystems in 5th and 6th grade build bigger webs with energy pyramids.',life:'Why wildlife managers protect predators, why pesticides can hurt birds, and why compost works.'},
  check:[
    {q:'In "grass → rabbit", what does the arrow mean?',c:['Energy goes from the grass to the rabbit','The grass eats the rabbit','The rabbit makes grass','They live far apart'],why:'Arrows point to the eater.'},
    {q:'Which is a decomposer?',c:['Mushroom','Hawk','Oak tree','Rabbit'],why:'Mushrooms break down dead things.'},
    {q:'If all the snakes disappeared, mice would probably:',c:['Increase','Decrease','Turn into frogs','Stay exactly the same'],why:'Fewer predators means more mice survive.'}]},

's4.13':{title:'Plant and animal parts',
  big:'Every part of a living thing has a <b>job</b> that helps it survive. Plants need light, water, air and nutrients; their parts are built to get them.',
  words:[['structure','a body part'],['function','its job'],['life cycle','the stages from seed to seed']],
  ways:[
    {name:'Part and job',icon:'🌱',text:'Look at each plant part and its job:',art:T([['Roots','take in water and nutrients; hold the plant'],['Stem','carries water up; holds the plant'],['Leaves','make food from sunlight'],['Flower','makes seeds']],['Part','Job'])},
    {name:'Fair test with two pots',icon:'🪴',text:'To find what plants need, grow two the same way and change one thing, like light. The one in the dark grows pale and weak: leaves need light to make food.'},
    {name:'Life cycle',icon:'🔄',text:'Seed → sprout → young plant → flower → fruit with seeds → new seed. Animals have life cycles too: a frog goes egg → tadpole → froglet → frog.'},
    {name:'Animal parts help survival',icon:'🦅',text:'Hawk: sharp eyes and talons for hunting. Duck: webbed feet for swimming. Armadillo: armor for protection. The shape of a part tells you its job.'}],
  example:{q:'A plant in a dark closet grows tall, pale and floppy. Which part is having trouble, and why?',steps:['Pale means it is not making enough food.','Leaves make food using sunlight.','In the dark, the leaves cannot do their job.'],answer:'The leaves cannot make food without light.'},
  why:{now:'Try it in the Plant Growth lab.',later:'Cells, body systems and genetics in middle school all start from "structure fits function."',life:'Gardening, keeping houseplants alive, and understanding why animals look the way they do.'},
  check:[
    {q:'Which part takes in water from the soil?',c:['Roots','Flower','Leaves','Seed'],why:'Roots absorb water and nutrients.'},
    {q:'Which part makes food from sunlight?',c:['Leaves','Roots','Stem','Seed coat'],why:'Leaves use sunlight to make food.'},
    {q:'Why does a duck have webbed feet?',c:['To swim','To dig','To climb trees','To stay warm'],why:'Webbed feet push water like paddles.'}]},

'ss4.6':{title:'The four regions of Texas',
  big:'Texas is split into <b>four regions</b> by its land, climate and natural resources: Coastal Plains, North Central Plains, Great Plains, and Mountains and Basins.',
  words:[['region','an area with shared features'],['landform','a natural shape of the land'],['resource','something useful from nature']],
  ways:[
    {name:'Go east to west',icon:'🧭',text:'Start at the Gulf and travel west: the land gets <b>higher and drier</b>.',art:arrows(['Coastal Plains (wet, low)','North Central Plains','Great Plains','Mountains and Basins (dry, high)'])},
    {name:'One fact for each',icon:'🗺️',text:'<b>Coastal Plains</b>: flat, rainy, Houston, oil and rice. <b>North Central Plains</b>: rolling prairies, Dallas–Fort Worth, cattle. <b>Great Plains</b>: high flat land, Panhandle, wheat and Palo Duro Canyon. <b>Mountains and Basins</b>: desert and mountains, El Paso, Big Bend.'},
    {name:'Rain decides a lot',icon:'🌧️',text:'East Texas can get over 50 inches of rain a year; far West Texas gets under 10. That one difference explains the forests in the east and the deserts in the west.'},
    {name:'Where you live',icon:'📍',text:'Houston is in the Coastal Plains: flat land, humid air from the Gulf, and the hurricanes and floods that come with it.'}],
  example:{q:'A region has mountains, little rain and the city of El Paso. Which region is it?',steps:['Mountains and desert point far west.','El Paso is at the far western tip of Texas.'],answer:'Mountains and Basins.'},
  why:{now:'Your Geographic Factors grade says this is a focus skill.',later:'7th grade is a full year of Texas history, and geography explains most of it.',life:'Road trips, knowing why Houston floods and Amarillo gets snow, and where Texas food comes from.'},
  check:[
    {q:'Which region is Houston in?',c:['Coastal Plains','Great Plains','Mountains and Basins','North Central Plains'],why:'Houston is near the Gulf on flat, low land.'},
    {q:'As you travel west across Texas, the land usually gets:',c:['Higher and drier','Lower and wetter','Colder and wetter','Flatter and greener'],why:'Rain drops off and the land rises toward the west.'},
    {q:'Which region has the Panhandle and lots of wheat?',c:['Great Plains','Coastal Plains','Mountains and Basins','North Central Plains'],why:'The Great Plains are high, flat farmland.'}]},

'ss4.7':{title:'Where and why people settle',
  big:'People settle where they can meet their needs: <b>water</b>, <b>good land</b>, a <b>climate</b> they can live in, <b>resources</b> and ways to <b>travel and trade</b>.',
  words:[['settle','make a permanent home'],['push factor','a reason to leave'],['pull factor','a reason to come'],['adapt','change how you live to fit a place']],
  ways:[
    {name:'Follow the water',icon:'🏞️',text:'Almost every big Texas city grew by water: San Antonio on the San Antonio River, Austin on the Colorado River, Houston on Buffalo Bayou, Galveston on the Gulf. Water means drinking, farming and transportation.'},
    {name:'Push and pull',icon:'🧲',text:'<b>Pull</b>: cheap farmland, jobs, oil, a port. <b>Push</b>: drought, war, floods, no work. People move when the pulls are stronger than the pushes.'},
    {name:'Adapt or change it',icon:'🛠️',text:'People <b>adapt</b> to the land (air conditioning, raised houses in flood zones) or <b>modify</b> it (dams, reservoirs, the Galveston seawall, irrigation in West Texas).'},
    {name:'Resources build towns',icon:'🛢️',text:'Oil at Spindletop (1901) turned Beaumont into a boomtown overnight. Railroads made towns grow where the tracks stopped. Resources and transportation pull people in.'}],
  example:{q:'Why did Houston grow into a giant city?',steps:['Water: Buffalo Bayou connected to the Gulf.','Resources: oil was found nearby.','Trade: the Houston Ship Channel made it a major port.'],answer:'Water access, oil and the port pulled people and businesses in.'},
  why:{now:'Your Geographic Factors grade says this is a focus skill.',later:'7th-grade Texas history and 8th-grade US history are full of "why did people move here?" questions.',life:'Understanding why houses near water cost more, why towns flood, and why your family lives where it does.'},
  check:[
    {q:'Why did many Texas cities grow near rivers?',c:['Water for drinking, farming and travel','Rivers keep cities warm','Rivers stop all hurricanes','Rivers are quiet'],why:'Water meets many needs at once.'},
    {q:'A long drought makes farmers move away. The drought is a:',c:['Push factor','Pull factor','Landform','Resource'],why:'It pushes people to leave.'},
    {q:'Building a dam to make a lake is an example of:',c:['Modifying the environment','Adapting to the environment','A push factor','Weathering'],why:'People changed the land to fit their needs.'}]},

'ss4.map':{title:'Map skills',
  big:'Maps use a few shared tools so anyone can read them: a <b>compass rose</b> for direction, a <b>legend</b> for symbols, a <b>scale</b> for distance and a <b>grid</b> for finding places.',
  words:[['compass rose','shows N, S, E, W'],['legend (key)','explains the symbols'],['scale','map distance = real distance'],['grid','rows and columns to find a spot']],
  ways:[
    {name:'Never Eat Soggy Waffles',icon:'🧭',text:'Clockwise from the top: <b>N</b>orth, <b>E</b>ast, <b>S</b>outh, <b>W</b>est. In between are the intermediate directions: northeast, southeast, southwest, northwest.'},
    {name:'Read the legend first',icon:'🔑',text:'Before anything else, read the legend. On a weather map, a blue line with triangles is a cold front, red with half circles is a warm front, H is high pressure and L is low pressure.'},
    {name:'Use the scale',icon:'📏',text:'If 1 inch = 50 miles, and two towns are 3 inches apart on the map, they are 3 × 50 = <b>150 miles</b> apart. Map skills use multiplication!'},
    {name:'Grid like a game board',icon:'🔢',text:'Letters across, numbers down (or the other way). B4 means column B, row 4, just like Battleship. Real maps use latitude and longitude the same way.'}],
  example:{q:'Houston is at the bottom right of a Texas map, and Amarillo is at the top. Which direction do you drive from Houston to Amarillo?',steps:['Top of the map is north.','Amarillo is up and to the left of Houston.','Up is north, left is west.'],answer:'Northwest.'},
  why:{now:'Map questions show up in every social studies unit and on tests.',later:'Geography, history and earth science all use maps, and so do weather radar and GPS.',life:'Reading storm radar, using a trail map, and not being stuck when the phone has no signal.'},
  check:[
    {q:'Which map tool explains what the symbols mean?',c:['Legend','Scale','Compass rose','Grid'],why:'The legend (key) explains symbols.'},
    {q:'1 inch = 20 miles. Two towns are 4 inches apart. How far is that?',c:['80 miles','24 miles','5 miles','16 miles'],why:'4 × 20 = 80 miles.'},
    {q:'What direction is halfway between north and east?',c:['Northeast','Southwest','Northwest','Southeast'],why:'North + east = northeast.'}]}
};
const MORE={
'm4.2':[
 {q:'In 58,307, which digit is in the hundreds place?',c:['3','8','0','5'],why:'From the right: ones 7, tens 0, hundreds 3.'},
 {q:'Round 6,382 to the nearest thousand.',c:['6,000','7,000','6,400','6,300'],why:'Next door to the thousands is 3, which is 4 or less, so it stays 6,000.'},
 {q:'Which is 40,000 + 2,000 + 90 + 5 in standard form?',c:['42,095','42,950','4,295','42,905'],why:'There are no hundreds, so a 0 holds the hundreds place: 42,095.'}],
'm4.4f':[
 {q:'8 × 6 = ?',c:['48','42','54','46'],why:'Double 6 three times: 12, 24, 48.'},
 {q:'9 × 8 = ?',c:['72','81','63','64'],why:'Ten 8s is 80. Take away one 8: 72.'},
 {q:'Which fact is the same as 3 × 7?',c:['7 × 3','3 + 7','7 × 7','3 × 3'],why:'Turn it around: the order does not change the product.'}],
'm4.4d':[
 {q:'31 × 5 = ?',c:['155','135','150','36'],why:'30 × 5 = 150 and 1 × 5 = 5. 150 + 5 = 155.'},
 {q:'60 × 20 = ?',c:['1,200','120','80','12,000'],why:'6 × 2 = 12, then two zeros: 1,200.'},
 {q:'Which shows 24 × 13 broken apart by place value?',c:['20 × 10 + 20 × 3 + 4 × 10 + 4 × 3','20 × 10 + 4 × 3','24 + 13','2 × 1 + 4 × 3'],why:'Every part of one number multiplies every part of the other.'}],
'm4.4e':[
 {q:'72 ÷ 6 = ?',c:['12','11','13','66'],why:'6 × 10 = 60 and 6 × 2 = 12 more makes 72, so 12.'},
 {q:'38 ÷ 4 = ?',c:['9 R2','9','8 R6','10 R2'],why:'4 × 9 = 36, and 38 − 36 = 2 left over.'},
 {q:'What does the remainder mean in 25 ÷ 3 = 8 R1?',c:['1 is left over after 8 equal groups of 3','There are 1 groups','Each group has 1','The answer is 81'],why:'8 groups of 3 use 24, and 1 is left.'}],
'm4.4h':[
 {q:'A shelf holds 9 rows of 12 batteries. How many batteries?',c:['108','21','96','3'],why:'Rows of equal groups: 12 × 9 = 108.'},
 {q:'84 water bottles are packed 6 to a box. How many boxes?',c:['14','78','90','504'],why:'Split a total into groups of 6: 84 ÷ 6 = 14.'},
 {q:'33 chairs, 5 to a row. How many FULL rows?',c:['6','7','5','3'],why:'33 ÷ 5 = 6 R3. Only 6 rows are full.'}],
'm4.3':[
 {q:'3/4 = ?/8',c:['6','3','4','7'],why:'4 × 2 = 8, so 3 × 2 = 6.'},
 {q:'7/10 − 4/10 = ?',c:['3/10','3/0','11/10','3/20'],why:'Same denominator: subtract the tops, keep the bottom.'},
 {q:'Which is larger: 2/6 or 5/6?',c:['5/6','2/6','They are equal'],why:'Same size pieces, so 5 pieces is more than 2.'}],
'm4.5':[
 {q:'A rug is 5 feet by 4 feet. What is its area?',c:['20 square feet','18 feet','9 feet','20 feet'],why:'Inside means area: 5 × 4 = 20 square feet.'},
 {q:'A square has sides of 6 inches. What is its perimeter?',c:['24 inches','36 inches','12 inches','36 square inches'],why:'Four equal sides: 6 + 6 + 6 + 6 = 24.'},
 {q:'Area 40, one side 8. How long is the other side?',c:['5','32','48','320'],why:'8 × ? = 40, so 40 ÷ 8 = 5.'}],
'r4.9d':[
 {q:'A text tells how a hurricane forms, how it is tracked, and how people get ready. What is the central idea?',c:['People learn a lot about hurricanes to stay safe','Hurricanes form over water','Radar is useful','Some people buy water'],why:'That covers every part. The others are single details.'},
 {q:'"The river rose so fast that the bridge closed." What is the effect?',c:['The bridge closed','The river rose','It rained','The river was fast'],why:'"So" leads to what happened: the bridge closed.'},
 {q:'Which word signals cause and effect?',c:['as a result','also','for example','first'],why:'"As a result" shows what happened because of something.'}],
'r4.8':[
 {q:'What is the conflict in a story?',c:['The main problem','The ending','The setting','The title'],why:'The conflict is the problem the characters face.'},
 {q:'At the start, Lena laughs at a new kid. At the end, she invites him to sit with her. What changed?',c:['She became kind','She became faster','She moved away','Nothing'],why:'Compare start and end: unkind to kind.'},
 {q:'Which is the best theme for a story about a team that only wins when they stop showing off?',c:['Working together matters more than being the star','Basketball','Teams win games','Showing off is fun'],why:'A theme is a full-sentence lesson for life.'}],
'r4.11d':[
 {q:'Last week the class ___ a fort. (build)',c:['built','builded','builds','will build'],why:'"Last week" means past, and build is irregular: built.'},
 {q:'Every day she ___ her bike to school. (ride)',c:['rides','rode','will ride','ridden'],why:'"Every day" means present: rides.'},
 {q:'Next summer we ___ to Big Bend. (go)',c:['will go','went','goes','gone'],why:'"Next summer" means future: will go.'}],
'r4.6':[
 {q:'"Mia yawned, rubbed her eyes and set down her book." What can you infer?',c:['Mia is tired','Mia is hungry','Mia is angry','Mia is late'],why:'Yawning and rubbing eyes are clues for tired.'},
 {q:'"The dog hid under the bed every time thunder boomed." What can you infer?',c:['The dog is scared of thunder','The dog is sleepy','The dog likes the bed best','The dog is sick'],why:'Hiding during thunder is a clue for fear.'},
 {q:'What two things do you put together to make an inference?',c:['Clues in the text and what you already know','The title and the author','Only your opinion','The first and last words'],why:'Text clues + what I know = inference.'},
 {q:'Which answer is NOT a good inference?',c:['One with no clue in the text to prove it','One you can prove with a sentence','One that uses text clues','One that fits the whole passage'],why:'An inference needs proof in the text.'}],
'r4.3':[
 {q:'"Unlike his brave sister, Sam was timid around big dogs." What does timid mean?',c:['shy and afraid','brave','loud','tall'],why:'"Unlike" signals the opposite of brave.'},
 {q:'What does "careless" mean?',c:['without care','full of care','care again','before caring'],why:'-less means without.'},
 {q:'"Bring rain gear, such as a poncho, boots and an umbrella." Which kind of clue is this?',c:['Example clue','Opposite clue','Definition clue','No clue'],why:'"Such as" gives examples.'},
 {q:'What does "unsafe" mean?',c:['not safe','very safe','safe again','full of safety'],why:'un- means not.'}],
's4.6':[
 {q:'Which tool separates pebbles from sand?',c:['A screen','A magnet','Evaporation','A thermometer'],why:'A screen sorts by size: pebbles stay, sand falls through.'},
 {q:'How do you get salt back out of salt water?',c:['Let the water evaporate','Use a magnet','Use a screen','Shake it'],why:'The water evaporates and the salt is left behind.'},
 {q:'Which state of matter keeps its own shape?',c:['Solid','Liquid','Gas','All of them'],why:'Solid particles are packed tight.'}],
's4.7':[
 {q:'What force pulls a ball back down after you throw it up?',c:['Gravity','Friction','Magnetism','Sound'],why:'Gravity pulls things toward Earth.'},
 {q:'On which surface will a toy car roll the farthest?',c:['Smooth tile','Carpet','Gravel','Grass'],why:'Smooth surfaces make the least friction.'},
 {q:'A magnet will pull on which object?',c:['A steel paper clip','A plastic cup','A wooden block','A rubber eraser'],why:'Magnets pull iron and steel.'}],
's4.8':[
 {q:'Which material is an insulator?',c:['Plastic','Copper','Aluminum foil','A steel nail'],why:'Plastic blocks electricity and heat.'},
 {q:'A drum is hit harder. What happens to the sound?',c:['It gets louder','It gets higher','It stops','It gets quieter'],why:'Bigger vibrations make louder sounds.'},
 {q:'What energy change happens in a toaster?',c:['Electrical to thermal (heat)','Heat to electrical','Sound to light','Light to sound'],why:'Electricity heats the toaster wires.'}],
's4.10':[
 {q:'A river slows down and drops sand at its mouth. This is:',c:['Deposition','Weathering','Erosion','Melting'],why:'Dropping pieces off is deposition.'},
 {q:'Tree roots crack a sidewalk. This is:',c:['Weathering','Deposition','Erosion','Condensation'],why:'Breaking rock or concrete is weathering.'},
 {q:'Waves carry sand down the beach. This is:',c:['Erosion','Weathering','Deposition','Evaporation'],why:'Moving pieces is erosion.'}],
's4.9':[
 {q:'At 8 AM, which way does a flagpole shadow point?',c:['West','East','North','Straight down'],why:'The Sun is in the east, so the shadow points away from it.'},
 {q:'Which phase comes right after the full Moon?',c:['Waning gibbous','Waxing gibbous','New Moon','First quarter'],why:'After full, the lit part starts shrinking (waning).'},
 {q:'Why do we have day and night?',c:['Earth spins (rotates)','The Sun moves around Earth','The Moon blocks the Sun','Clouds cover the Sun'],why:'Earth rotates once a day.'}],
's4.10c':[
 {q:'Which tool measures wind speed?',c:['Anemometer','Barometer','Rain gauge','Thermometer'],why:'An anemometer spins in the wind.'},
 {q:'What gives a thunderstorm its lift?',c:['A cold front pushing warm air up','A clear sky','Very dry air','Snow on the ground'],why:'The front shoves warm air upward.'},
 {q:'"It is foggy this morning" describes:',c:['Weather','Climate','A season','A region'],why:'Today\'s conditions are weather.'}],
's4.12':[
 {q:'Which is a producer?',c:['Grass','Hawk','Mushroom','Snake'],why:'Grass makes its own food from sunlight.'},
 {q:'Where does all the energy in a food web start?',c:['The Sun','The hawk','The soil','The mushroom'],why:'Producers capture the Sun\'s energy.'},
 {q:'If the grass dried up, rabbits would probably:',c:['Decrease','Increase','Stay the same','Eat rocks'],why:'Less food means fewer rabbits.'}],
's4.13':[
 {q:'Which plant part makes seeds?',c:['Flower','Root','Stem','Leaf'],why:'Flowers make seeds.'},
 {q:'Which part carries water up the plant?',c:['Stem','Flower','Seed','Petal'],why:'The stem moves water and holds the plant up.'},
 {q:'What does a tadpole grow into?',c:['A frog','A fish','A turtle','A snake'],why:'Egg → tadpole → froglet → frog.'}],
'ss4.6':[
 {q:'Which region has El Paso and Big Bend?',c:['Mountains and Basins','Coastal Plains','Great Plains','North Central Plains'],why:'Far West Texas is mountains and desert.'},
 {q:'Dallas and Fort Worth are in which region?',c:['North Central Plains','Coastal Plains','Mountains and Basins','Great Plains'],why:'Rolling prairies in north-central Texas.'},
 {q:'Which region gets the most rain?',c:['Coastal Plains','Mountains and Basins','Great Plains','They all get the same'],why:'Rain is highest near the Gulf in the east.'}],
'ss4.7':[
 {q:'Cheap farmland drew families to Texas. That is a:',c:['Pull factor','Push factor','Landform','Region'],why:'It pulls people in.'},
 {q:'Putting a house up on stilts in a flood zone is:',c:['Adapting to the environment','Modifying the environment','A push factor','Erosion'],why:'People changed how they live to fit the place.'},
 {q:'Why did Beaumont grow fast after 1901?',c:['Oil was found at Spindletop','A volcano formed','It snowed','The river dried up'],why:'Resources pull people in.'}],
'ss4.map':[
 {q:'On a weather map, what does a big blue H mean?',c:['High pressure','Hurricane','Hot','Hail'],why:'Check the legend: H is high pressure.'},
 {q:'1 inch = 10 miles. Two towns are 7 inches apart. How far is that?',c:['70 miles','17 miles','3 miles','700 miles'],why:'7 × 10 = 70 miles.'},
 {q:'Which direction is opposite of northwest?',c:['Southeast','Southwest','Northeast','North'],why:'Flip both: north→south, west→east.'}]
};
for(const k in MORE)if(window.HQ_LESSONS[k])window.HQ_LESSONS[k].check=window.HQ_LESSONS[k].check.concat(MORE[k]);
})();

window.HQ_AHEAD_MISSIONS = [
  {id:'tFirst',  sub:'ss', teks:'ss4.1',  kind:'sci', bank:'tFirst',  name:'First Texans', blurb:'Caddo, Karankawa, Comanche, Apache and Jumano: how they lived'},
  {id:'tExplore',sub:'ss', teks:'ss4.2',  kind:'sci', bank:'tExplore',name:'Explorers and Missions', blurb:'Cabeza de Vaca, Coronado, La Salle and the Spanish missions'},
  {id:'tRev',    sub:'ss', teks:'ss4.3',  kind:'sci', bank:'tRev',    name:'Storm of Revolution', blurb:'Austin, Gonzales, the Alamo and San Jacinto'},
  {id:'tRepub',  sub:'ss', teks:'ss4.3c', kind:'sci', bank:'tRepub',  name:'Lone Star Republic', blurb:'Presidents of the Republic and how Texas became a state'},
  {id:'tCattle', sub:'ss', teks:'ss4.4',  kind:'sci', bank:'tCattle', name:'Cattle Drives and Rails', blurb:'Civil War, Juneteenth, cattle trails and railroads'},
  {id:'tOil',    sub:'ss', teks:'ss4.5',  kind:'sci', bank:'tOil',    name:'Gusher!', blurb:'Spindletop oil, hard times in the 1930s and Mission Control'},
  {id:'tGov',    sub:'ss', teks:'ss4.13', kind:'sci', bank:'tGov',    name:'Texas Capitol', blurb:'Three branches, the Texas Constitution, symbols and good citizens'}
];

window.HQ_AHEAD_BANKS = {
  tFirst:[
    {q:'The Caddo lived in East Texas. How did they get most of their food?',c:['Farming corn, beans and squash','Hunting whales','Buying it at stores','Fishing in the desert'],why:'East Texas gets lots of rain, so the Caddo could farm and stay in one place.'},
    {q:'The Karankawa lived along the Gulf Coast. They...',c:['Moved with the seasons and fished from dugout canoes','Built stone cities in the mountains','Farmed wheat on the plains','Lived in igloos'],why:'Nomads move to where the food is. On the coast that meant fish and shellfish.'},
    {q:'The Comanche on the plains were famous for...',c:['Riding horses and hunting buffalo','Building ships','Growing rice','Mining gold'],why:'Buffalo gave them food, hides for tipis, and tools.'},
    {q:'The Jumano lived in the dry west. They were known as...',c:['Traders who carried goods between groups','Ocean fishers','Cattle ranchers','Railroad builders'],why:'Some Jumano lived in adobe homes and farmed near rivers.'},
    {q:'The name "Texas" comes from a Caddo word that means...',c:['Friend','River','Buffalo','Mountain'],why:'Spanish explorers heard the Caddo word "taysha" and wrote it as Tejas.'},
    {q:'Why did Plains groups live in tipis?',c:['Tipis were easy to take down and carry while following buffalo','They were too lazy to build','There was no wood anywhere','The king told them to'],why:'People adapt their homes to how they live.'},
    {q:'Which group farmed and lived in grass houses shaped like beehives?',c:['Caddo','Karankawa','Comanche','Lipan Apache'],why:'They stayed in one place, so they built big, lasting homes.'},
    {q:'The Lipan Apache mostly...',c:['Hunted buffalo on the plains','Fished from canoes in the Gulf','Built missions','Grew cotton for trade with Europe'],why:'Like the Comanche, they followed the buffalo.'}],
  tExplore:[
    {q:'Why did Spain send explorers to Texas?',c:['To find gold, claim land and spread their religion','To go on vacation','To find a shortcut to Canada','To build railroads'],why:'People remember it as gold, glory and God.'},
    {q:'Cabeza de Vaca was shipwrecked near Galveston in 1528. What did he do later?',c:['Wrote about the land and people he saw','Founded Houston','Became the first governor','Built the Alamo'],why:'His stories made other Spaniards want to explore.'},
    {q:'Coronado traveled across Texas looking for...',c:['The Seven Cities of Gold','Oil','Buffalo to sell','The Pacific Ocean'],why:'He never found them. The "golden cities" were pueblos made of mud.'},
    {q:'La Salle was an explorer from...',c:['France','Spain','England','Mexico'],why:'He built Fort St. Louis on the Texas coast in 1685.'},
    {q:'When Spain heard about La Salle\'s French fort, Spain...',c:['Built missions in East Texas to hold the land','Gave Texas to France','Stopped exploring forever','Sold Texas to England'],why:'Spain didn\'t want France claiming Texas.'},
    {q:'A Spanish MISSION was...',c:['A church settlement to teach Christianity to American Indians','A fort for soldiers only','A gold mine','A cattle ranch for the king'],why:'A presidio was the fort that protected it.'},
    {q:'A PRESIDIO was...',c:['A fort with soldiers','A church','A farm','A ship'],why:'Missions, presidios and pueblos (towns) worked together.'},
    {q:'Mission San Antonio de Valero is better known as...',c:['The Alamo','Spindletop','The Capitol','San Jacinto'],why:'San Antonio was founded in 1718.'}],
  tRev:[
    {q:'Stephen F. Austin is called the "Father of Texas" because...',c:['He brought the first 300 American families to settle Texas','He won the Battle of the Alamo','He was the first president of the U.S.','He found oil'],why:'He was an empresario: an agent who brought settlers.'},
    {q:'Who ruled Texas when Austin brought settlers in the 1820s?',c:['Mexico','Spain','The United States','France'],why:'Mexico won independence from Spain in 1821.'},
    {q:'The first battle of the Texas Revolution was at...',c:['Gonzales','San Jacinto','The Alamo','Galveston'],why:'In October 1835 Texans flew a "Come and Take It" flag over a small cannon.'},
    {q:'What happened on March 2, 1836?',c:['Texans signed the Texas Declaration of Independence','The Alamo fell','Texas became a state','Oil was found'],why:'They signed it at Washington-on-the-Brazos.'},
    {q:'The defenders of the Alamo, including Travis, Bowie and Crockett...',c:['Lost to Santa Anna\'s army on March 6, 1836','Won easily','Ran away','Were never there'],why:'"Remember the Alamo!" became the Texans\' battle cry.'},
    {q:'Juan Seguín was a Tejano who...',c:['Carried messages out of the Alamo and fought at San Jacinto','Led the Mexican army','Was the first king of Texas','Drove cattle to Kansas'],why:'Tejanos are Texans of Mexican descent; many fought for Texas.'},
    {q:'Who won the Battle of San Jacinto on April 21, 1836?',c:['Sam Houston and the Texans','Santa Anna and Mexico','France','The Comanche'],why:'The battle took about 18 minutes and won Texas its independence.'},
    {q:'One cause of the revolution was that Santa Anna...',c:['Threw out the Mexican constitution and took more power','Gave Texans more freedom','Moved to Texas','Built them schools'],why:'Texans wanted the rights promised in the Constitution of 1824.'}],
  tRepub:[
    {q:'From 1836 to 1845, Texas was...',c:['Its own country, the Republic of Texas','A state of the U.S.','Part of France','Part of Canada'],why:'That is why Texas is called the Lone Star State.'},
    {q:'The first elected president of the Republic of Texas was...',c:['Sam Houston','Stephen F. Austin','Santa Anna','Davy Crockett'],why:'He served twice.'},
    {q:'Mirabeau B. Lamar is called the "Father of Texas Education" because he...',c:['Set aside land to pay for public schools','Built the first oil well','Won the Alamo','Wrote the U.S. Constitution'],why:'He also moved the capital to Austin.'},
    {q:'A big problem for the Republic of Texas was...',c:['It owed a lot of money and had little to pay with','It had too much money','No one lived there','It had no land'],why:'Debt was one reason many Texans wanted to join the U.S.'},
    {q:'Texas joined the United States in 1845 as the...',c:['28th state','1st state','50th state','13th state'],why:'Joining is called annexation.'},
    {q:'Anson Jones was...',c:['The last president of the Republic of Texas','A cattle driver','The first governor of Mexico','An explorer from France'],why:'He lowered the Republic\'s flag when Texas became a state.'},
    {q:'José Antonio Navarro was a Tejano leader who...',c:['Signed the Texas Declaration of Independence','Led the Mexican army','Found oil at Spindletop','Built the Alamo'],why:'He helped write Texas\'s first state constitution too.'},
    {q:'After annexation, the U.S. and Mexico fought a war. Afterward the border became the...',c:['Rio Grande','Red River','Mississippi River','Brazos River'],why:'The treaty in 1848 set the Rio Grande as the border.'}],
  tCattle:[
    {q:'During the Civil War, Texas...',c:['Joined the Confederacy','Stayed out completely','Became part of Mexico','Was its own country again'],why:'Texas left the Union in 1861.'},
    {q:'Juneteenth celebrates June 19, 1865, when...',c:['Enslaved people in Texas were told they were free','Texas became a state','Oil was found','The Alamo fell'],why:'The news was read in Galveston. It became a national holiday in 2021.'},
    {q:'Why did cowboys drive cattle north to Kansas?',c:['To reach railroads that took the cattle to buyers in the East','For a vacation','To find gold','To escape storms'],why:'A cow worth a little in Texas was worth much more up north.'},
    {q:'The most famous cattle trail was the...',c:['Chisholm Trail','Oregon Trail','Silk Road','Highway 99'],why:'It ran from Texas to Abilene, Kansas.'},
    {q:'Charles Goodnight invented the chuck wagon. What was it?',c:['A kitchen on wheels for cowboys on the trail','A train car','A kind of saddle','A cattle brand'],why:'Cowboys could eat hot food far from town.'},
    {q:'What ended the open range, where cattle roamed free?',c:['Barbed wire fences','Oil wells','Airplanes','Rain'],why:'Ranchers fenced their land, so long drives ended.'},
    {q:'When railroads came to Texas, towns along the tracks...',c:['Grew bigger','Disappeared','Became islands','Stopped trading'],why:'Trains brought people and carried goods to sell.'},
    {q:'The King Ranch in South Texas is famous for being...',c:['One of the largest ranches in the world','A gold mine','A mission','A space center'],why:'Richard King started it in the 1850s.'}],
  tOil:[
    {q:'On January 10, 1901, oil gushed out of the ground at...',c:['Spindletop, near Beaumont','The Alamo','Galveston Island','Big Bend'],why:'It shot oil over 100 feet into the air and started the Texas oil boom.'},
    {q:'Pattillo Higgins is remembered because he...',c:['Believed there was oil under Spindletop when others laughed','Led the cattle drives','Was the first astronaut','Wrote Texas\'s constitution'],why:'He kept saying it, and he was right.'},
    {q:'How did oil change Texas?',c:['Towns and jobs grew fast and Texas got richer','Everyone moved away','Farming became illegal','Texas became smaller'],why:'Oil also helped build cars and factories.'},
    {q:'The Dust Bowl of the 1930s hit the Texas Panhandle. What happened?',c:['Drought and wind blew away the dry soil in huge dust storms','Floods covered the land','It snowed for a year','Oil covered the fields'],why:'Plowed land with no rain turned to dust.'},
    {q:'The Great Depression was a time when...',c:['Many people lost jobs and money','Everyone got rich','Texas became a country','Cattle drives began'],why:'It lasted through most of the 1930s.'},
    {q:'Which World War II general and later U.S. president was born in Denison, Texas?',c:['Dwight D. Eisenhower','George Washington','Abraham Lincoln','Sam Houston'],why:'He led the Allied invasion of Europe in 1944.'},
    {q:'NASA\'s Mission Control for astronauts is in...',c:['Houston','El Paso','Amarillo','Dallas'],why:'That is why astronauts say "Houston" on the radio.'},
    {q:'Which president from Texas signed laws for civil rights in the 1960s?',c:['Lyndon B. Johnson','Sam Houston','Stephen F. Austin','Anson Jones'],why:'He grew up in the Texas Hill Country.'}],
  tGov:[
    {q:'Which branch of Texas government MAKES the laws?',c:['Legislative (the Texas Legislature)','Executive (the governor)','Judicial (the courts)','The mayor'],why:'Legislative = laws.'},
    {q:'The leader of the executive branch of Texas is the...',c:['Governor','President','Mayor','Judge'],why:'The executive branch carries out the laws.'},
    {q:'The courts are the judicial branch. They...',c:['Decide what laws mean and if they were broken','Make the laws','Collect trash','Lead the army'],why:'Judges and juries settle cases.'},
    {q:'The capital of Texas is...',c:['Austin','Houston','Dallas','San Antonio'],why:'The Capitol building is in Austin.'},
    {q:'The six flags over Texas are Spain, France, Mexico, the Republic of Texas, the Confederacy and...',c:['The United States','England','Canada','Germany'],why:'Six countries have ruled Texas.'},
    {q:'The Texas state flower is the...',c:['Bluebonnet','Rose','Sunflower','Tulip'],why:'The state bird is the mockingbird and the state tree is the pecan.'},
    {q:'A good citizen can help their community by...',c:['Voting at 18, volunteering and staying informed','Breaking rules','Never reading the news','Littering'],why:'You can volunteer now. You can vote when you turn 18.'},
    {q:'Adina De Zavala and Clara Driscoll are remembered for...',c:['Saving the Alamo from being torn down','Finding oil','Leading the cattle drives','Exploring for Spain'],why:'Citizens can protect history too.'}]
};

window.HQ_MISSIONS.push(...window.HQ_AHEAD_MISSIONS);
Object.assign(window.HQ_BANKS,window.HQ_AHEAD_BANKS);

Object.assign(window.HQ_LESSONS, {
 "ss4.1": {title:"The first Texans",
  big:"Long before Europeans came, many American Indian groups lived in Texas. <b>Where they lived decided how they lived</b>: farmers in the rainy east, fishers on the coast, buffalo hunters on the plains.",
  words:[["nomad","someone who moves from place to place to find food"],["adapt","change to fit where you live"],["culture","a group's way of life"]],
  ways:[{name:"Match the land",icon:"🗺️",text:"Rainy East Texas → Caddo farmers. Gulf Coast → Karankawa fishers. Plains → Comanche and Apache buffalo hunters. Dry west → Jumano traders."},
   {name:"Homes tell the story",icon:"🏠",text:"Farmers stayed put and built big grass houses. Hunters followed buffalo and used tipis they could carry."},
   {name:"Texas got its name",icon:"🤝",text:"The Caddo word \"taysha\" means friend. Spanish explorers wrote it as Tejas, and it became Texas."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking all American Indians lived the same way. Each group fit its own land."}],
  example:{q:"Why did the Karankawa move with the seasons?",steps:["They lived on the Gulf Coast.","Fish and shellfish moved with the seasons.","So they moved to follow their food."],answer:"They were nomads who followed their food."},
  why:{now:"This is the first Texas history unit after geography.",later:"5th grade U.S. history starts with American Indians too.",life:"Lots of Texas places have American Indian names, like Waco and Nacogdoches."},
  check:[{q:"The Caddo got food mostly by...",c:["Farming","Hunting whales","Buying it","Fishing in the desert"],why:"Rainy East Texas is good for crops."},
   {q:"The Comanche hunted...",c:["Buffalo","Whales","Penguins","Camels"],why:"On horseback on the plains."},
   {q:"A nomad is someone who...",c:["Moves to find food","Never moves","Builds cities","Sails to Europe"],why:"Like the Karankawa."},
   {q:"The word \"Texas\" comes from a word meaning...",c:["Friend","River","Big","Sun"],why:"Caddo \"taysha.\""},
   {q:"Tipis were good for hunters because...",c:["They were easy to move","They were made of stone","They floated","They were huge"],why:"Hunters followed the buffalo."},
   {q:"The Karankawa lived...",c:["On the Gulf Coast","In the mountains","On the plains","In Canada"],why:"They fished from canoes."}]},
 "ss4.2": {title:"Explorers and Spanish missions",
  big:"Europeans came to Texas for <b>gold, land and religion</b>. Spain explored first, France tried to claim it, and Spain answered by building <b>missions and presidios</b>.",
  words:[["explorer","someone who travels to learn about new places"],["mission","a church settlement to teach Christianity"],["presidio","a fort with soldiers that protected missions"]],
  ways:[{name:"Gold, glory, God",icon:"👑",text:"Riches (gold), power for their king (glory) and spreading Christianity (God)."},
   {name:"Three explorers",icon:"🧭",text:"Cabeza de Vaca: shipwrecked in 1528, wrote about Texas. Coronado: hunted for cities of gold. La Salle: a Frenchman who built a fort in 1685."},
   {name:"Spain answers France",icon:"⛪",text:"When Spain learned about La Salle's fort, it built missions in East Texas to hold the land. San Antonio was founded in 1718."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Mixing up mission and presidio. Mission = church. Presidio = fort."}],
  example:{q:"Why did Spain start building missions in East Texas?",steps:["France's La Salle built a fort on the Texas coast.","Spain worried France would take Texas.","Missions and presidios put Spanish people on the land."],answer:"To keep France from claiming Texas."},
  why:{now:"Explorers and missions come right after the first Texans.",later:"Coming up in Texas history: how Mexico and then Texans took over.",life:"You can visit the San Antonio missions, including the Alamo."},
  check:[{q:"Spain explored Texas for...",c:["Gold, land and religion","Oil","Vacation","Railroads"],why:"Gold, glory, God."},
   {q:"La Salle came from...",c:["France","Spain","Mexico","England"],why:"Fort St. Louis, 1685."},
   {q:"Coronado looked for...",c:["Cities of gold","Oil","Buffalo","The ocean"],why:"He never found them."},
   {q:"A presidio is a...",c:["Fort","Church","Farm","Ship"],why:"Soldiers lived there."},
   {q:"The Alamo started as a...",c:["Mission","Bank","Train station","Ranch"],why:"Mission San Antonio de Valero."},
   {q:"Cabeza de Vaca is known for...",c:["Writing about Texas after a shipwreck","Finding oil","Being governor","Building railroads"],why:"Shipwrecked in 1528."}]},
 "ss4.3": {title:"The Texas Revolution",
  big:"Mexico invited American settlers into Texas. When <b>Santa Anna</b> took away their rights, Texans fought back, declared <b>independence on March 2, 1836</b>, and won at <b>San Jacinto</b>.",
  words:[["empresario","an agent who brought settlers to Texas"],["revolution","fighting to replace a government"],["independence","being free to rule yourself"]],
  ways:[{name:"Cause → event → effect",icon:"🔗",text:"Cause: Santa Anna threw out the constitution. Event: the war. Effect: Texas became its own country."},
   {name:"The big dates",icon:"📅",text:"Gonzales (Oct 1835) → Declaration (Mar 2, 1836) → the Alamo falls (Mar 6) → San Jacinto (Apr 21)."},
   {name:"The people",icon:"🧑‍🤝‍🧑",text:"Stephen F. Austin brought settlers. Travis, Bowie, Crockett defended the Alamo. Juan Seguín carried messages. Sam Houston won at San Jacinto."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking Texans won at the Alamo. They lost the Alamo. They won at San Jacinto."}],
  example:{q:"Why did \"Remember the Alamo!\" matter at San Jacinto?",steps:["The Alamo defenders all died on March 6.","Texans were angry and wanted to win.","They shouted it as they attacked at San Jacinto."],answer:"It fired up Texans to win the battle that freed Texas."},
  why:{now:"The revolution is the biggest story in 4th-grade Texas history.",later:"7th grade Texas history goes deeper into it.",life:"The Alamo and the San Jacinto Monument near Houston are real places to visit."},
  check:[{q:"The Father of Texas is...",c:["Stephen F. Austin","Santa Anna","Coronado","La Salle"],why:"He brought the first settlers."},
   {q:"The first battle was at...",c:["Gonzales","San Jacinto","Galveston","Dallas"],why:"\"Come and Take It.\""},
   {q:"Texans declared independence on...",c:["March 2, 1836","July 4, 1776","April 21, 1836","1901"],why:"At Washington-on-the-Brazos."},
   {q:"Who won at the Alamo?",c:["Santa Anna's army","The Texans","France","No one"],why:"The defenders lost."},
   {q:"Who won at San Jacinto?",c:["Sam Houston's Texans","Santa Anna","Spain","France"],why:"About 18 minutes."},
   {q:"Before the revolution, Texas belonged to...",c:["Mexico","The U.S.","France","England"],why:"Since 1821."}]},
 "ss4.3c": {title:"The Republic and statehood",
  big:"For nine years (1836–1845) Texas was <b>its own country</b>. It had money troubles, so in <b>1845</b> it joined the United States as the <b>28th state</b>.",
  words:[["republic","a country where people elect their leaders"],["annexation","joining one place to another"],["debt","money you owe"]],
  ways:[{name:"Three presidents",icon:"🎩",text:"Sam Houston (first, and later again), Mirabeau B. Lamar (schools, moved the capital to Austin), Anson Jones (the last)."},
   {name:"Why join?",icon:"💰",text:"The Republic owed money, needed protection, and many Texans came from the U.S. Joining fixed all three."},
   {name:"Timeline",icon:"📅",text:"1836 Republic → 1845 statehood → 1846–48 war with Mexico → Rio Grande becomes the border."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking Texas joined the U.S. right after San Jacinto. It was its own country for nine years first."}],
  example:{q:"Why did Lamar get the name \"Father of Texas Education\"?",steps:["He set aside land.","Money from that land was meant to pay for public schools."],answer:"He planned for Texas schools to be paid for by public land."},
  why:{now:"This comes right after the Revolution.",later:"5th grade: how the U.S. grew west.",life:"The Lone Star on the Texas flag comes from the Republic."},
  check:[{q:"The Republic of Texas lasted from...",c:["1836 to 1845","1776 to 1800","1901 to 1950","1528 to 1600"],why:"Nine years."},
   {q:"The first elected president was...",c:["Sam Houston","Lamar","Austin","Crockett"],why:"He served twice."},
   {q:"Texas became the...",c:["28th state","1st state","50th state","13th state"],why:"In 1845."},
   {q:"Annexation means...",c:["Joining one place to another","Leaving a country","Fighting a war","Finding oil"],why:"Texas joined the U.S."},
   {q:"A big problem for the Republic was...",c:["Debt","Too much money","Too many schools","No land"],why:"It owed a lot."},
   {q:"The last president of the Republic was...",c:["Anson Jones","Sam Houston","Santa Anna","La Salle"],why:"He lowered the flag in 1846."}]},
 "ss4.4": {title:"Civil War, cattle drives and railroads",
  big:"After the <b>Civil War</b> and <b>Juneteenth</b>, Texas grew on <b>cattle and railroads</b>. Cowboys drove herds north to the trains, and towns grew along the tracks.",
  words:[["Juneteenth","June 19, 1865: freedom announced in Galveston"],["cattle drive","moving a big herd of cattle over a long trail"],["open range","land with no fences where cattle roamed"]],
  ways:[{name:"Follow the money",icon:"💵",text:"Cows were cheap in Texas but worth much more up north. Drive them to Kansas railroads and sell them high."},
   {name:"Inventions change everything",icon:"🔧",text:"Chuck wagon: food on the trail. Barbed wire: fences that ended the open range. Railroads: no more long drives."},
   {name:"Freedom",icon:"🕊️",text:"Enslaved Texans learned they were free on June 19, 1865. Juneteenth is now a national holiday."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking cattle drives went to Texas. They went FROM Texas north to railroads in Kansas."}],
  example:{q:"Why did towns grow along the railroad?",steps:["Trains brought people and goods.","Farmers and ranchers could ship what they made.","Stores and jobs followed."],answer:"Trains brought trade, so towns grew."},
  why:{now:"Late-1800s Texas comes after statehood.",later:"5th grade: the Civil War and Reconstruction for the whole country.",life:"Juneteenth started right here, in Galveston."},
  check:[{q:"Juneteenth is June 19, 1865, when...",c:["Enslaved Texans were told they were free","Texas became a state","Oil was found","The Alamo fell"],why:"In Galveston."},
   {q:"Cattle drives went...",c:["From Texas north to Kansas railroads","From Kansas to Texas","To the ocean","To Mexico City"],why:"To reach trains."},
   {q:"The Chisholm Trail ran to...",c:["Kansas","Florida","California","Canada"],why:"Abilene, Kansas."},
   {q:"The chuck wagon was a...",c:["Kitchen on wheels","Train car","Saddle","Fence"],why:"Charles Goodnight's idea."},
   {q:"Barbed wire ended the...",c:["Open range","Civil War","Railroads","Oil boom"],why:"Ranches got fences."},
   {q:"During the Civil War, Texas joined the...",c:["Confederacy","Union","Mexico","France"],why:"In 1861."}]},
 "ss4.5": {title:"Oil and 1900s Texas",
  big:"In <b>1901</b> oil burst out of the ground at <b>Spindletop</b>, and Texas changed fast. Then came hard times in the <b>1930s</b>, World War II, and <b>Mission Control in Houston</b>.",
  words:[["gusher","an oil well that shoots oil high into the air"],["boom","a time of fast growth"],["Great Depression","1930s: many people lost jobs and money"]],
  ways:[{name:"Boom!",icon:"🛢️",text:"Spindletop near Beaumont gushed oil over 100 feet high. Oil towns, jobs and money grew fast."},
   {name:"Hard times",icon:"🌪️",text:"In the 1930s the Great Depression took jobs, and the Dust Bowl blew away Panhandle soil."},
   {name:"Texans on the big stage",icon:"🚀",text:"Eisenhower (born in Denison) led in World War II. LBJ became president. NASA's Mission Control is in Houston."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking oil was found at the Alamo or in Austin. Spindletop is near Beaumont, in East Texas."}],
  example:{q:"How did Spindletop change Texas?",steps:["A huge gusher showed there was lots of oil.","Companies rushed in to drill.","Jobs, towns and money grew."],answer:"It started the Texas oil boom."},
  why:{now:"The 1900s are the last history unit before government.",later:"Science: oil and gas are nonrenewable resources.",life:"Houston's jobs, from oil to NASA, come from this history."},
  check:[{q:"Spindletop was a huge...",c:["Oil gusher","Battle","Cattle trail","Mission"],why:"1901."},
   {q:"Spindletop is near...",c:["Beaumont","El Paso","Austin","Amarillo"],why:"East Texas."},
   {q:"The Dust Bowl was...",c:["Dust storms in a drought","A football game","A flood","An oil well"],why:"1930s Panhandle."},
   {q:"Mission Control is in...",c:["Houston","Dallas","Waco","Lubbock"],why:"\"Houston, we...\""},
   {q:"A boom is...",c:["A time of fast growth","A storm","A war","A tax"],why:"Oil boom."},
   {q:"Pattillo Higgins believed...",c:["There was oil under Spindletop","Cows could fly","Texas was too small","Oil was gone"],why:"He was right."}]},
 "ss4.13": {title:"Texas government and good citizens",
  big:"Texas government has <b>three branches</b>: one makes laws, one carries them out, one decides what they mean. Good citizens <b>take part</b>: volunteering now, voting at 18.",
  words:[["legislative","makes laws (the Texas Legislature)"],["executive","carries out laws (the governor)"],["judicial","decides what laws mean (the courts)"],["constitution","the plan for a government"]],
  ways:[{name:"Three jobs",icon:"🏛️",text:"Make it (legislative), do it (executive), judge it (judicial). No branch gets all the power."},
   {name:"Symbols",icon:"⭐",text:"Six flags have flown over Texas. State flower: bluebonnet. State bird: mockingbird. State tree: pecan."},
   {name:"Kids count too",icon:"🙋",text:"Volunteer, write a letter to a leader, help clean a park. Adina De Zavala and Clara Driscoll helped save the Alamo."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking the governor makes the laws. The Legislature makes them; the governor carries them out."}],
  example:{q:"The Legislature passes a new law. Who carries it out, and who settles arguments about it?",steps:["Carrying out laws is the executive's job: the governor.","Deciding what a law means is the judicial branch: the courts."],answer:"The governor carries it out; the courts decide what it means."},
  why:{now:"Government and citizenship close out the year.",later:"5th grade: the U.S. Constitution and its three branches.",life:"Turn 18, register, vote. Until then, volunteer."},
  check:[{q:"Which branch makes laws?",c:["Legislative","Executive","Judicial","None"],why:"The Texas Legislature."},
   {q:"The governor leads the...",c:["Executive branch","Judicial branch","Legislative branch","Army"],why:"Carries out laws."},
   {q:"The capital of Texas is...",c:["Austin","Houston","Dallas","San Antonio"],why:"The Capitol."},
   {q:"The state flower is the...",c:["Bluebonnet","Rose","Tulip","Daisy"],why:"Spring roadsides."},
   {q:"You can vote when you are...",c:["18","10","13","30"],why:"Volunteer before then."},
   {q:"How many flags have flown over Texas?",c:["Six","Two","Ten","One"],why:"Spain, France, Mexico, Republic, Confederacy, U.S."}]}
});

(function(){
const V=window.HQ_VIS;if(!V||!window.HQ_LESSONS)return;
const P=(art,cap)=>({art,cap});
const ok='#5fd17a',no='#ff6b6f',Y='#ffc83d',B='#6fa8ff',O='#ff9a4a';
const ART={
'ss4.1':{
  big:P(V.tiles([['🌽','Caddo','East Texas farmers'],['🛶','Karankawa','Gulf Coast fishers'],['🐃','Comanche and Apache','Plains buffalo hunters'],['🏺','Jumano','West Texas traders']]),'Four kinds of first Texans, each fitting their land.'),
  ways:{0:P(V.flow([['🌧️','rainy east: farm'],['🌊','coast: fish'],['🌾','plains: hunt'],['🏜️','dry west: trade']]),'East to west, the land changes, and so does the way of life.'),
    1:P(V.cols([{icon:'🏠',h:'Stay put',col:ok,lines:['Caddo farmers','big grass houses']},{icon:'⛺',h:'Keep moving',col:O,lines:['buffalo hunters','tipis they can carry']}]),'Homes match how people got food.'),
    2:P(V.flow([['🤝','Caddo: "taysha"'],['✍️','Spanish: "Tejas"'],['⭐','Texas']]),'How a word for friend became the name of our state.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['"they all lived the same"']},{icon:'✅',h:'Truth',col:ok,lines:['each group fit its land']}]),'Different land, different life.')},
  ex:P(V.flow([['🐟','fish move with the seasons'],['🛶','Karankawa follow them'],['🔁','nomads']]),'Follow the food: that is what nomads do.')},
'ss4.2':{
  big:P(V.tiles([['🪙','gold'],['👑','glory'],['⛪','God']]),'Three reasons Europeans explored.'),
  ways:{0:P(V.cols([{icon:'🪙',h:'Gold',col:Y,lines:['riches']},{icon:'👑',h:'Glory',col:O,lines:['land for the king']},{icon:'⛪',h:'God',col:B,lines:['spread Christianity']}]),'Each "G" is one goal.'),
    1:P(V.table([['Cabeza de Vaca','Spain','1528 shipwreck, wrote about Texas'],['Coronado','Spain','looked for cities of gold'],['La Salle','France','fort on the coast, 1685']],['Explorer','From','Known for']),'Three explorers at a glance.'),
    2:P(V.flow([['🇫🇷','La Salle\'s fort'],['😟','Spain worries'],['⛪','missions in East Texas']]),'France moved in, so Spain built missions.'),
    3:P(V.cols([{icon:'⛪',h:'Mission',col:B,lines:['church','teaching']},{icon:'🛡️',h:'Presidio',col:no,lines:['fort','soldiers']}]),'Church vs fort.')},
  ex:P(V.flow([['🇫🇷','French fort'],['🇪🇸','Spain builds missions'],['🗺️','Spain holds Texas']]),'Spain used missions to keep France out.')},
'ss4.3':{
  big:P(V.flow([['🔥','Gonzales, Oct 1835'],['📜','Declaration, Mar 2'],['🏚️','Alamo falls, Mar 6'],['⭐','San Jacinto, Apr 21']]),'The Texas Revolution in four stops.'),
  ways:{0:P(V.flow([['📜','Santa Anna drops the constitution'],['⚔️','war'],['⭐','Texas is free']]),'Cause, event, effect.'),
    1:C2('Oct 1835 to April 1836: about six months from the first shot to freedom.'),
    2:P(V.tiles([['🤠','Stephen F. Austin','brought settlers'],['🏚️','Travis, Bowie, Crockett','defended the Alamo'],['📨','Juan Seguín','messenger and soldier'],['⭐','Sam Houston','won San Jacinto']]),'Who did what.'),
    3:P(V.cols([{icon:'🏚️',h:'The Alamo',col:no,lines:['Texans LOST','March 6, 1836']},{icon:'⭐',h:'San Jacinto',col:ok,lines:['Texans WON','April 21, 1836']}]),'Lost one, won the one that mattered most.')},
  ex:P(V.flow([['🏚️','the Alamo falls'],['😠','"Remember the Alamo!"'],['⭐','win at San Jacinto']]),'A loss turned into a rallying cry.')},
'ss4.3c':{
  big:P(V.flow([['⭐','1836: Republic of Texas'],['9 years','its own country'],['🇺🇸','1845: 28th state']]),'From country to state.'),
  ways:{0:P(V.table([['Sam Houston','first (and third) president'],['Mirabeau B. Lamar','schools; capital to Austin'],['Anson Jones','last president']],['President','Known for']),'The Republic\'s presidents.'),
    1:P(V.hub(['🇺🇸','join the U.S.'],[['💰','pay off debt'],['🛡️','protection'],['🏠','many came from the U.S.']]),'Three reasons Texans wanted to join.'),
    2:P(V.flow(['1836','1845','1846–48','Rio Grande border']),'Republic, statehood, war, new border.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['state right after 1836']},{icon:'✅',h:'Truth',col:ok,lines:['its own country first','for 9 years']}]),'Texas waited nine years to join.')},
  ex:P(V.flow([['🗺️','public land'],['💵','money from the land'],['🏫','schools']]),'Lamar\'s plan for paying for schools.')},
'ss4.4':{
  big:P(V.flow([['🕊️','Juneteenth 1865'],['🐄','cattle drives'],['🚂','railroads'],['🏘️','towns grow']]),'How Texas changed after the Civil War.'),
  ways:{0:P(V.cols([{icon:'🤠',h:'In Texas',col:B,lines:['lots of cattle','low price']},{icon:'🏙️',h:'Up north',col:ok,lines:['hungry cities','high price']}]),'Same cow, different price. That is why the drives happened.'),
    1:P(V.tiles([['🍲','chuck wagon','food on the trail'],['🪡','barbed wire','fences, no open range'],['🚂','railroads','no more long drives']]),'Three inventions that changed ranching.'),
    2:P(V.flow([['📜','Galveston, June 19, 1865'],['🕊️','freedom announced'],['🎉','Juneteenth holiday']]),'Where and when freedom came to Texas.'),
    3:P(V.flow([['🤠','Texas'],['⬆️','north on the trail'],['🚂','Kansas railroads']]),'The cattle went FROM Texas, north.')},
  ex:P(V.hub(['🚂','railroad town'],[['👨‍👩‍👧','people arrive'],['📦','goods ship out'],['🏪','stores open']]),'Why towns grew along the tracks.')},
'ss4.5':{
  big:P(V.flow([['🛢️','1901 Spindletop'],['🌪️','1930s hard times'],['⚔️','World War II'],['🚀','Mission Control']]),'Texas in the 1900s.'),
  ways:{0:P(V.bars([['before 1901',10,B,'small towns'],['after Spindletop',90,Y,'oil boom']]),'Made-up sizes to show the idea: oil made Texas grow very fast.'),
    1:P(V.cols([{icon:'💼',h:'Great Depression',col:no,lines:['jobs lost','money lost']},{icon:'🌪️',h:'Dust Bowl',col:O,lines:['drought','dust storms']}]),'Two kinds of hard times in the 1930s.'),
    2:P(V.tiles([['🎖️','Eisenhower','born in Denison'],['🏛️','LBJ','president from Texas'],['🚀','NASA','Mission Control, Houston']]),'Texas on the big stage.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['the Alamo','Austin']},{icon:'✅',h:'Spindletop',col:ok,lines:['near Beaumont']}]),'Where the big gusher really was.')},
  ex:P(V.flow([['🛢️','gusher'],['🏗️','companies drill'],['💼','jobs and towns grow']]),'How one well started a boom.')},
'ss4.13':{
  big:P(V.cols([{icon:'📜',h:'Legislative',col:Y,lines:['makes laws']},{icon:'🏛️',h:'Executive',col:B,lines:['carries out laws','the governor']},{icon:'⚖️',h:'Judicial',col:ok,lines:['decides what laws mean','the courts']}]),'The three branches of Texas government.'),
  ways:{0:P(V.flow([['📜','make it'],['🏛️','do it'],['⚖️','judge it']]),'Three jobs, three branches.'),
    1:P(V.tiles([['🌼','bluebonnet','flower'],['🐦','mockingbird','bird'],['🌳','pecan','tree'],['🚩','six flags','have flown here']]),'Texas symbols.'),
    2:P(V.tiles([['🤝','volunteer'],['✉️','write to a leader'],['🧹','clean a park'],['🗳️','vote at 18']]),'Ways to be a good citizen.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['the governor makes laws']},{icon:'✅',h:'Truth',col:ok,lines:['the Legislature makes laws','the governor carries them out']}]),'Who makes vs who does.')},
  ex:P(V.flow([['📜','Legislature passes it'],['🏛️','governor carries it out'],['⚖️','courts settle arguments']]),'One law, three branches.')}
};
const CS=(items,end,caps,o)=>V.chainSteps(items,Object.assign({end,caps},o||{}));
const STEPS={
'ss4.1':CS([['🏖️','Gulf Coast home'],['🐟','food moves with the seasons'],['🛶','so they move too']],['🔁','nomads who followed their food'],
  ['Where they lived decides what they ate: the coast meant fish and shellfish.','Fish and shellfish are in different places in different seasons.','To keep eating, the Karankawa moved camp to follow the food.']),
'ss4.2':CS([['🇫🇷','La Salle\'s French fort'],['😟','Spain is worried'],['⛪','missions and presidios']],['🗺️','keep France out of Texas'],
  ['The cause: France built a fort on land Spain claimed.','Spain feared losing Texas to France.','Spain answered by putting its own people on the land.']),
'ss4.3':CS([['🏚️','Alamo falls, March 6'],['😠','Texans are angry'],['📣','the battle cry at San Jacinto']],['⭐','fired up to win, April 21'],
  ['Every defender of the Alamo died. That loss is the cause.','The loss made Texans angry and determined.','They shouted "Remember the Alamo!" as they charged, and won Texas its freedom.']),
'ss4.3c':CS([['🗺️','land set aside'],['💵','money from the land pays for schools']],['🏫','"Father of Texas Education"'],
  ['Lamar set aside public land.','The money that land earned was meant for public schools. That plan earned him the nickname.']),
'ss4.4':CS([['🚂','trains bring people and goods'],['🐄','farmers and ranchers ship out'],['🏪','stores and jobs follow']],['🏘️','towns grow along the tracks'],
  ['A train stop brings new people and supplies.','Now farms and ranches can sell far away.','People with money and jobs need stores, so the town grows.']),
'ss4.5':CS([['🛢️','huge gusher: lots of oil'],['🏗️','companies rush to drill'],['💼','jobs, towns and money']],['🚀','the Texas oil boom'],
  ['Spindletop proved there was a lot of oil underground.','Oil companies hurried in to drill their own wells.','Workers came for jobs, and towns and money grew fast.']),
'ss4.13':CS([['🏛️','governor carries it out'],['⚖️','courts decide what it means']],['✅','executive does it, judicial judges it'],
  ['The Legislature already made the law. Carrying it out is the executive branch\'s job: the governor.','When people argue about what a law means, the judicial branch, the courts, decides.'],
  {top:k=>V.cols([{icon:'📜',h:'Legislative',col:'#7c8fa3',lines:['made the law']},{icon:'🏛️',h:'Executive',col:k===0?'#ffc83d':'#7c8fa3',lines:['carries it out']},{icon:'⚖️',h:'Judicial',col:k===1?'#ffc83d':'#7c8fa3',lines:['settles arguments']}])})
};
for(const k in STEPS){if(ART[k])ART[k].ex=Object.assign({},ART[k].ex,{steps:STEPS[k]})}
function C2(cap){return{art:V.table([['Oct 2, 1835','Gonzales'],['Mar 2, 1836','Declaration'],['Mar 6, 1836','Alamo falls'],['Apr 21, 1836','San Jacinto']],['Date','Event']),cap}}
V.merge(window.HQ_LESSONS,ART);
if(window.HQ_LESSON_ART)Object.assign(window.HQ_LESSON_ART,ART);
})();

self.KIDS=self.KIDS||{};self.KIDS.zeke={key:'zeke',name:'Captain',game:'Storm HQ',folder:'stormhq',prefix:'HQ1-',coin:'coins',pro:'he',
  TEKS:window.HQ_TEKS||[],SUBJECTS:window.HQ_SUBJECTS||{},MULT:window.HQ_MULT||{},
  MISSIONS:(window.HQ_MISSIONS||[]).concat(window.HQ_FOCUS_MISSIONS||[]),
  FOCUS:(window.HQ_FOCUS_MISSIONS||[]).filter(m=>m.focus).map(m=>m.id).concat(window.HQ_FOCUS_EXTRA||[]),
  LESSONS:window.HQ_LESSONS||{},SCHOOL:window.HQ_SCHOOL||null};
})();
(function(){const window={};
window.HQ_TEKS = [
  // ---------- Math (Math 6 + Math Lab) ----------
  {id:'m6.3',  sub:'math', code:'6.2–6.3',  name:'Integers and rational numbers', when:[0,2]},
  {id:'m6.7',  sub:'math', code:'6.7A–D',   name:'Order of operations and equivalent expressions', when:[2,3]},
  {id:'m6.9',  sub:'math', code:'6.9–6.10', name:'One-step equations and inequalities', when:[3,4]},
  {id:'m6.4',  sub:'math', code:'6.4–6.5',  name:'Ratios, rates and percents', when:[5,6]},
  {id:'m6.8',  sub:'math', code:'6.8A–D',   name:'Area of triangles, parallelograms and trapezoids', when:[7,7]},
  {id:'m6.6',  sub:'math', code:'6.6A–C',   name:'Independent and dependent quantities', when:[6,6]},
  {id:'m6.11', sub:'math', code:'6.11–6.13',name:'Coordinate plane and data', when:[8,8]},
  {id:'m6.14', sub:'math', code:'6.14A–H',  name:'Money smarts: banking, credit and college', when:[9,9]},
  // ---------- English / Reading ----------
  {id:'e6.2',  sub:'read', code:'6.2A–C',   name:'Word meaning: context clues, roots and affixes', when:[0,9]},
  {id:'e6.6',  sub:'read', code:'6.5F–6.6C',name:'Inferences and text evidence', when:[0,9]},
  {id:'e6.7',  sub:'read', code:'6.7A–D',   name:'Stories: theme, characters and plot', when:[0,9]},
  {id:'e6.8d', sub:'read', code:'6.8D',     name:'Informational text: central idea and structure', when:[1,5]},
  {id:'e6.8e', sub:'read', code:'6.8E',     name:'Argument: claim, evidence and counterargument', when:[3,5]},
  {id:'e6.12', sub:'read', code:'6.6–6.12C',name:'Writing an ECR and an argument', when:[2,5]},
  {id:'e6.8b', sub:'read', code:'6.8B–C',   name:'Poems and plays: line breaks, dialogue, stage directions', when:[5,6]},
  {id:'e6.9',  sub:'read', code:'6.9A–G',   name:"Author's craft: purpose, point of view, figurative language", when:[4,8]},
  // ---------- Social Studies (World Cultures) ----------
  // Her teacher's units, in class order. when = months from her scope and sequence (Dec 4, 2026).
  {id:'ss.cult',sub:'ss', code:'Unit 1',    name:'Culture and religion', when:[0,1]},
  {id:'ss.geo', sub:'ss', code:'Unit 2',    name:'Map skills: latitude, longitude, regions', when:[0,1]},
  {id:'ss.hum', sub:'ss', code:'Unit 3',    name:'Human geography: population and migration', when:[1,2]},
  {id:'ss.gov', sub:'ss', code:'Unit 4',    name:'Types of government', when:[2,2]},
  {id:'ss.econ',sub:'ss', code:'Unit 5',    name:'Economic systems', when:[2,2]},
  {id:'ss.usc', sub:'ss', code:'Unit 6',    name:'The United States and Canada', when:[3,3]},
  {id:'ss.lat', sub:'ss', code:'Unit 7',    name:'Latin America', when:[4,4]},
  {id:'ss.eur', sub:'ss', code:'Unit 8',    name:'Europe', when:[5,5]},
  {id:'ss.rus', sub:'ss', code:'Unit 9',    name:'Russia and the Eurasian Republics', when:[5,6]},
  {id:'ss.eas', sub:'ss', code:'Unit 10',   name:'East Asia', when:[6,6]},
  {id:'ss.sea', sub:'ss', code:'Unit 11',   name:'Southeast Asia', when:[6,7]},
  {id:'ss.sas', sub:'ss', code:'Unit 12',   name:'South Asia', when:[7,7]},
  {id:'ss.swa', sub:'ss', code:'Unit 13',   name:'Southwest Asia and North Africa', when:[7,8]},
  {id:'ss.ssa', sub:'ss', code:'Unit 14',   name:'Sub-Saharan Africa', when:[8,8]},
  {id:'ss.aus', sub:'ss', code:'Unit 15',   name:'Australia and the Pacific Realm', when:[9,9]},
  // ---------- Science ----------
  {id:'s6.6',  sub:'sci', code:'6.6A–E',    name:'Matter: elements, compounds, mixtures, density, changes', when:[0,2]},
  {id:'s6.7',  sub:'sci', code:'6.7A–C',    name:'Forces: net force and Newton\'s third law', when:[2,2]},
  {id:'s6.8',  sub:'sci', code:'6.8A–B',    name:'Energy: potential, kinetic, conservation, circuits', when:[3,4]},
  {id:'s6.8c', sub:'sci', code:'6.8C',      name:'Waves: transverse, longitudinal, amplitude, frequency', when:[3,4]},
  {id:'s6.10', sub:'sci', code:'6.10A–C',   name:'Earth: spheres, layers and the rock cycle', when:[5,5]},
  {id:'s6.9',  sub:'sci', code:'6.9A–B',    name:'Sun, Earth and Moon: seasons and tides', when:[7,8]},
  {id:'s6.11', sub:'sci', code:'6.11A–B',   name:'Managing Earth\'s resources', when:[8,9]},
  {id:'s6.12', sub:'sci', code:'6.12A–C',   name:'Ecosystems: biotic, abiotic and relationships', when:[6,7]},
  {id:'s6.13', sub:'sci', code:'6.13A–C',   name:'Cells and organisms: cell theory, kinds of cells, variation', when:[5,7]},
  {id:'s6.lab',sub:'sci', code:'6.1–6.5',   name:'Lab skills: tools, data, variables, hypothesis vs theory vs law', when:[0,9]}
];
window.HQ_MULT = {review:1, now:1.5, ahead:2};
window.HQ_SUBJECTS = {math:'Math', read:'English', ss:'Social Studies', sci:'Science'};
window.HQ_BREAKS = [
  {from:'2026-12-19', to:'2027-01-04', name:'Winter break'},
  {from:'2027-03-06', to:'2027-03-14', name:'Spring break'}
];

window.HQ_MISSIONS = [
  // ---------- Math ----------
  {id:'atelier', sub:'math', teks:'m6.9', kind:'game', page:'atelier/', name:"Pebble's Atelier", blurb:'Your math game: 5 workshop rooms with hands-on tools, 15 outfits and the Runway Show', pay:'5 gems a first-try answer + 30 for finishing'},
  {id:'mEq',    sub:'math', teks:'m6.9',  kind:'math', gen:'eq',    name:'Script Equations', blurb:'Solve one-step equations, like the ones on her CBA'},
  {id:'mIneq',  sub:'math', teks:'m6.9',  kind:'math', gen:'ineq',  name:'Ticket Line Inequalities', blurb:'Which numbers make it true? Solve and pick the graph'},
  {id:'mOps',   sub:'math', teks:'m6.7',  kind:'math', gen:'ops',   name:'Order of Operations Rehearsal', blurb:'Parentheses, exponents, then left to right'},
  {id:'mInt',   sub:'math', teks:'m6.3',  kind:'math', gen:'int',   name:'Stage Lift Integers', blurb:'Add, subtract and compare positive and negative numbers'},
  {id:'mRatio', sub:'math', teks:'m6.4',  kind:'math', gen:'ratio', name:'Box Office Ratios', blurb:'Ratios, unit rates and percents (coming up in class)'},
  {id:'mArea',  sub:'math', teks:'m6.8',  kind:'math', gen:'area',  name:'Set Builder', blurb:'Area of triangles and parallelograms (coming up in class)'},
  // ---------- English ----------
  {id:'scriptdoctor', sub:'read', teks:'e6.12', kind:'game', page:'scriptdoctor/', name:'The Script Doctor', blurb:'Your English game: prove-it passages, word building, story mountain, argument sorting and the ECR Builder', pay:'4 gems a first-try answer + 30 for each script'},
  {id:'rUnder', sub:'read', teks:'e6.7',  kind:'read', passage:'understudy', name:'Script Room: The Understudy', blurb:'Story · theme and character · prove it first'},
  {id:'rStop',  sub:'read', teks:'e6.8d', kind:'read', passage:'stopmotion', name:'Script Room: Twelve Moves a Second', blurb:'Informational · central idea · prove it first'},
  {id:'rArg',   sub:'read', teks:'e6.8e', kind:'read', passage:'theater',    name:'Script Room: Every School Needs a Stage', blurb:'Argument · claim and counterargument · prove it first'},
  {id:'eECR',   sub:'read', teks:'e6.12', kind:'bank', bank:'ecr',   name:'ECR Workshop', blurb:'Claim, evidence, explain: build a strong ECR'},
  {id:'eWord',  sub:'read', teks:'e6.2',  kind:'bank', bank:'words', name:'Word Detective', blurb:'Context clues, prefixes and roots'},
  // ---------- Social Studies ----------
  {id:'worldtour', sub:'ss', teks:'ss.usc', kind:'game', page:'worldtour/', name:'World Tour', blurb:'Your social studies game: tap-the-map latitude and longitude, U.S. vs Canada, economies, governments and a Latin America preview', pay:'4 gems a first-try answer + 30 for each stop'},
  {id:'ssUSC',  sub:'ss', teks:'ss.usc',  kind:'bank', bank:'usc',   name:'U.S. and Canada Tour', blurb:'Unit 6 review: land, government, trade and people'},
  {id:'ssEcon', sub:'ss', teks:'ss.econ', kind:'bank', bank:'econ',  name:'Market Day', blurb:'Traditional, command, market and mixed economies'},
  {id:'ssGov',  sub:'ss', teks:'ss.gov',  kind:'bank', bank:'gov',   name:'Who Holds the Power?', blurb:'Democracy, monarchy, dictatorship, limited government'},
  {id:'ssMap',  sub:'ss', teks:'ss.geo',  kind:'bank', bank:'map',   name:'Map Room', blurb:'Latitude, longitude, hemispheres and kinds of maps'},
  {id:'ssLat',  sub:'ss', teks:'ss.lat',  kind:'bank', bank:'latam', name:'Latin America Preview', blurb:'Get ahead: the Andes, the Amazon, languages and the canal'},
  // ---------- Science ----------
  {id:'detective', sub:'sci', teks:'s6.8', kind:'game', page:'detective/', name:'Energy Detective', blurb:'Your science game: 9 cases, the Wave Case and the Boss Case', pay:'6 gems a first-try answer + 30 for finishing'},
  {id:'sFinal', sub:'sci', teks:'s6.8c', kind:'bank', bank:'final',  name:'Fall Final Warm-up', blurb:'Waves, energy and circuits mixed, like the Dec 18 Fall Final'},
  {id:'sMatter',sub:'sci', teks:'s6.6',  kind:'bank', bank:'matter', name:'Matter Mix-Up', blurb:'Elements, compounds, mixtures, density and changes'},
  {id:'sForce', sub:'sci', teks:'s6.7',  kind:'bank', bank:'force',  name:'Stunt Forces', blurb:'Net force, balanced and unbalanced, Newton\'s third law'},
  {id:'sEarth', sub:'sci', teks:'s6.10', kind:'bank', bank:'earth',  name:'Under the Stage Floor', blurb:'Earth\'s four spheres, layers and the rock cycle (class starts Jan 5)'},
  {id:'sSky',   sub:'sci', teks:'s6.9',  kind:'bank', bank:'sky',    name:'Moonlight and Tides', blurb:'Why we have seasons, and spring and neap tides'},
  {id:'sRes',   sub:'sci', teks:'s6.11', kind:'bank', bank:'res',    name:'Save the Set', blurb:'Conservation, efficiency and clean air, water and soil'},
  {id:'sEco',   sub:'sci', teks:'s6.12', kind:'bank', bank:'eco',    name:'Ecosystem Ensemble', blurb:'Biotic and abiotic, populations, mutualism, parasitism, commensalism'},
  {id:'sCell',  sub:'sci', teks:'s6.13', kind:'bank', bank:'cell',   name:'Cell Theory Cast', blurb:'Cell theory, prokaryotes and eukaryotes, autotrophs, variation'},
  {id:'sLab',   sub:'sci', teks:'s6.lab',kind:'bank', bank:'lab',    name:'Lab Notebook', blurb:'Tools, units, variables, means, hypothesis vs theory vs law'}
];

window.HQ_PASSAGES = {
  understudy:{title:'The Understudy', genre:'Story', s:[
    'Lena had learned every line of the lead role, even though her name was printed in small letters under "Understudy."',
    'For six weeks she sat in the back row of the auditorium, mouthing the words while Priya rehearsed them on stage.',
    'On the afternoon of opening night, Mr. Okafor walked in holding his phone and wearing a worried frown.',
    '"Priya has a fever," he said. "Lena, you\'re on tonight."',
    'Lena\'s hands went cold, and the script she was holding suddenly felt as heavy as a brick.',
    'She had practiced alone a hundred times, but never with the lights, the costumes, or a full audience.',
    'In the first scene she skipped a line, and the boy playing her brother had to cover for her with a joke.',
    'Backstage, she wanted to hide behind the curtain until the show was over.',
    'Then she remembered what Priya always did between scenes: breathe in for four counts and picture the next line before saying it.',
    'Lena tried it, stepped back into the light, and spoke her next line loud enough to reach the last row.',
    'By the final scene, the audience was laughing in all the right places.',
    'At the curtain call, Lena bowed, then pointed toward the empty seat where Priya should have been.',
    'She understood now that being ready was not about never making a mistake, but about knowing how to keep going after one.'],
   q:[
    {teks:'e6.7',q:'Which statement best expresses the theme of the story?',c:['Being prepared means knowing how to recover from mistakes','Understudies should never get the lead role','Acting is easier than it looks','Fevers can ruin a school play'],a:0,proof:[13]},
    {teks:'e6.6',q:'How does Lena feel when she learns she will perform?',c:['Frightened and unsure','Proud and calm','Bored and annoyed','Angry at Priya'],a:0,proof:[5]},
    {teks:'e6.2',q:'In sentence 7, what does "cover for her" mean?',c:['Help hide her mistake so the scene keeps going','Put a blanket over her','Take her place in the play','Tell the audience she made a mistake'],a:0,proof:[7]},
    {teks:'e6.7',q:'What is the turning point of the story?',c:['Lena uses Priya\'s breathing trick and returns to the stage','Mr. Okafor walks in with his phone','Lena skips a line in the first scene','The audience laughs in the final scene'],a:0,proof:[9,10]},
    {teks:'e6.6',q:'Why does Lena point to the empty seat at the curtain call?',c:['She wants to give Priya credit for helping her','She is telling the audience to sit down','She is angry that Priya missed the show','She wants Mr. Okafor to fill the seat'],a:0,proof:[9,12]},
    {teks:'e6.7',q:'How does Lena change from the beginning to the end?',c:['She goes from doubting herself to trusting that she can keep going','She goes from loving theater to hating it','She goes from being the lead to being the understudy','She does not change at all'],a:0,proof:[8,13]}]},
  stopmotion:{title:'Twelve Moves a Second', genre:'Informational', s:[
    'In a stop-motion movie, nothing on screen is really moving by itself.',
    'Animators build small puppets and sets, then take one photograph at a time.',
    'Between each photo, they move a puppet\'s arm, head, or mouth just a tiny bit.',
    'When the photos are played back quickly, our eyes blend them together, and the puppet seems to move on its own.',
    'Movies usually play 24 frames, or pictures, every second.',
    'Many stop-motion films use each photo for two frames, so animators still need about 12 new poses for every second of film.',
    'That means a ten-minute short can take over 7,000 separate poses.',
    'Because the work is so slow, one animator might finish only a few seconds of film in a whole week.',
    'Animators often plan every move ahead of time, acting it out themselves or drawing it first.',
    'Even small changes in light can ruin a shot, so sets are built in closed studios where the lights never change.',
    'Today, you can try stop-motion at home with a phone, a free app, and a lump of clay.',
    'The steps are the same as in a big studio: move a little, take a picture, and repeat.'],
   q:[
    {teks:'e6.8d',q:'What is the central idea of the passage?',c:['Stop-motion uses many still photos of tiny moves to create the look of motion','Clay is the best material for making puppets','Movies always play 24 frames every second','Phones are better than studio cameras'],a:0,proof:[1,4]},
    {teks:'e6.6',q:'Why do stop-motion films take so long to make?',c:['Each second needs many separate poses, and each pose is moved by hand','The puppets are very heavy','The animators take long breaks','Phones are too slow'],a:0,proof:[6,8]},
    {teks:'e6.8d',q:'Which text structure does the author mostly use in sentences 2 through 4?',c:['Sequence: the steps of making the movie','Compare and contrast','Problem and solution','Description of a person'],a:0,proof:[2,3,4]},
    {teks:'e6.2',q:'In sentence 4, what does "blend" mean?',c:['Mix together into one','Break apart','Turn off','Paint a color'],a:0,proof:[4]},
    {teks:'e6.6',q:'Why are stop-motion sets built in closed studios?',c:['So the light never changes between photos','So nobody can steal the puppets','So the animators stay warm','So the sound is clear'],a:0,proof:[10]},
    {teks:'e6.8d',q:'Why does the author end with how to try stop-motion at home?',c:['To show readers they can use the same steps themselves','To prove that big studios are not needed','To sell a phone app','To explain why movies use 24 frames'],a:0,proof:[11,12]}]},
  theater:{title:'Every School Needs a Stage', genre:'Argument', s:[
    'Every middle school should offer a theater program.',
    'Theater teaches students to speak clearly in front of a group, a skill they will use in class presentations and job interviews.',
    'Students in a play also learn to work as a team, because one missing actor or one late cue can stop the whole show.',
    'Memorizing lines and blocking builds the same kind of memory practice that helps in other subjects.',
    'Theater also gives a place to students who do not play sports but still want to belong to a team.',
    'Some people argue that schools cannot afford theater when budgets are tight.',
    'However, a simple program needs only a room, a teacher, and scripts, and sets can be built from donated materials.',
    'Others say students should spend that time on core subjects like math and reading.',
    'Yet reading scripts is reading, and building sets uses measurement and geometry.',
    'A theater program is not a break from learning; it is learning that students actually want to do.',
    'Schools that want confident, creative students should give them a stage.'],
   q:[
    {teks:'e6.8e',q:'What is the author\'s claim?',c:['Every middle school should offer a theater program','Theater costs too much for most schools','Math and reading are the most important subjects','Students should build their own sets at home'],a:0,proof:[1]},
    {teks:'e6.8e',q:'Which sentence states a counterargument?',c:['Some people argue that schools cannot afford theater when budgets are tight.','Theater teaches students to speak clearly in front of a group.','Every middle school should offer a theater program.','Schools that want confident, creative students should give them a stage.'],a:0,proof:[6]},
    {teks:'e6.8e',q:'How does the author respond to the idea that students should spend the time on core subjects?',c:['By showing that theater uses reading and math too','By agreeing that theater should be cut','By saying math is not important','By ignoring the idea'],a:0,proof:[9]},
    {teks:'e6.6',q:'Which reason supports the claim that theater builds teamwork?',c:['One missing actor or late cue can stop the whole show','Scripts are a kind of reading','Sets can be built from donated materials','Theater needs only a room and a teacher'],a:0,proof:[3]},
    {teks:'e6.2',q:'In sentence 7, "donated" materials are ones that are...',c:['Given for free','Bought new','Borrowed from another school','Made of metal'],a:0,proof:[7]},
    {teks:'e6.8e',q:'Who is the author most likely trying to persuade?',c:['School leaders who decide what programs to offer','Professional actors','Students who already love sports','Movie studios'],a:0,proof:[1,11]}]}
};

window.HQ_BANKS = {
  ecr:[
    {q:'In an ECR, what should your FIRST sentence do?',c:['Answer the question directly with your claim','Retell the whole passage','Ask the reader a question','List three unrelated facts'],why:'Start with a clear claim that answers the prompt. Then prove it.'},
    {q:'What counts as text EVIDENCE?',c:['A quote or detail taken from the passage','Your favorite part of the weekend','What you think the author should have written','A guess with no support'],why:'Evidence comes from the text. Quote it or paraphrase it closely.'},
    {q:'After you give evidence, what comes next?',c:['Explain how the evidence proves your claim','Start a new topic','Copy the question again','End the paragraph right away'],why:'The explanation is where most points are earned: say HOW the evidence supports your claim.'},
    {q:'Prompt: "How does Lena change in The Understudy?" Which is the strongest claim?',c:['Lena changes from doubting herself to trusting she can recover from mistakes.','Lena is in a play.','The story is about theater.','I liked the story a lot.'],why:'A strong claim answers the exact question and can be proved with the text.'},
    {q:'Which sentence best EXPLAINS evidence?',c:['This shows that Lena found a way to keep going instead of hiding.','In paragraph 2, it says she sat in the back row.','The end.','Lena has a name.'],why:'Explaining connects the quote to the claim. "This shows..." is a strong start.'},
    {q:'Which transition best introduces a second piece of evidence?',c:['Also, later in the text,','In conclusion,','Once upon a time,','However, I disagree with myself,'],why:'"Also" or "Another example" adds evidence. "In conclusion" is for the end.'},
    {q:'Your evidence does not match your claim. What should you do?',c:['Find a different quote that actually proves the claim','Keep it anyway and hope','Make up a quote','Delete your claim'],why:'Evidence must prove the claim. Go back to the text and find a better match.'},
    {q:'In an argumentative essay, why include a counterargument?',c:['To show you understand the other side, then explain why your claim is stronger','To change your mind halfway through','To make the essay longer','To confuse the reader'],why:'Naming the other side and answering it makes your argument stronger.'},
    {q:'Which is the best concluding sentence for an argument that schools need a theater program?',c:['A stage gives students confidence that lasts long after the final bow.','Theater is a word.','There are many schools in Texas.','First, theater teaches teamwork.'],why:'A conclusion restates the claim in a fresh, memorable way.'}],
  words:[
    {q:'The prefix "pre-" means...',c:['Before','After','Not','Again'],why:'Preview = view before. Prepay = pay before.'},
    {q:'The prefix "mis-" means...',c:['Wrongly','Very','Under','Many'],why:'Misspell = spell wrongly. Misread = read wrongly.'},
    {q:'The root "aud" (as in audience, audio) has to do with...',c:['Hearing','Seeing','Writing','Moving'],why:'Aud = hear. An audience hears the show. Audio is sound.'},
    {q:'The root "spect" (as in spectator, inspect) has to do with...',c:['Looking','Speaking','Carrying','Building'],why:'Spect = look. A spectator looks on.'},
    {q:'"The actor was reluctant to go on stage; she stalled in the wings for a full minute." Reluctant means...',c:['Unwilling','Excited','Late','Famous'],why:'She stalled and waited, so she did not want to go. Reluctant = unwilling.'},
    {q:'"The set was elaborate, with three moving walls, a working fountain, and a hundred tiny lights." Elaborate means...',c:['Detailed and complicated','Plain and simple','Broken','Small'],why:'The list of many details is the clue: elaborate = detailed and complicated.'},
    {q:'The suffix "-less" means...',c:['Without','Full of','One who','Able to'],why:'Fearless = without fear. Careless = without care.'},
    {q:'"Unlike her calm brother, Mia was anxious before every test." Anxious means...',c:['Worried','Relaxed','Sleepy','Proud'],why:'"Unlike her calm brother" is a contrast clue, so anxious is the opposite of calm: worried.'},
    {q:'The root "graph" (as in autograph, paragraph) has to do with...',c:['Writing','Sound','Light','Time'],why:'Graph = write. An autograph is your name written by you.'}],
  usc:[
    {q:'What trade agreement links the United States, Canada and Mexico today?',c:['USMCA','NATO','The Louisiana Purchase','The Magna Carta'],why:'USMCA (the United States–Mexico–Canada Agreement) replaced NAFTA in 2020.'},
    {q:'What did USMCA replace?',c:['NAFTA','The United Nations','The Panama Canal treaty','The European Union'],why:'NAFTA started in 1994. USMCA took its place on July 1, 2020.'},
    {q:'What kind of government does Canada have?',c:['A parliamentary democracy and constitutional monarchy','An absolute monarchy','A dictatorship','A direct democracy with no leaders'],why:'Canadians elect Parliament, the Prime Minister leads the government, and the monarch is head of state with limited power.'},
    {q:'Who leads the government in Canada?',c:['The Prime Minister','The President','The Governor of Texas','The Mayor of Toronto'],why:'Canada\'s head of government is the Prime Minister. The U.S. has a President.'},
    {q:'What are Canada\'s two official languages?',c:['English and French','English and Spanish','French and Spanish','English and German'],why:'Most of Quebec speaks French; most other provinces speak mostly English.'},
    {q:'Which Canadian province is mostly French-speaking?',c:['Quebec','Alberta','British Columbia','Ontario'],why:'Quebec was settled by the French, and French is its main language today.'},
    {q:'Canada is divided into...',c:['10 provinces and 3 territories','50 states','13 colonies','4 regions only'],why:'The U.S. has 50 states. Canada has 10 provinces and 3 territories.'},
    {q:'Which bodies of water are shared by the U.S. and Canada?',c:['The Great Lakes (all but Lake Michigan)','The Gulf of Mexico','The Amazon River','The Mediterranean Sea'],why:'Four of the five Great Lakes are shared. Lake Michigan is only in the U.S.'},
    {q:'The huge region of very old rock around Hudson Bay is called...',c:['The Canadian Shield','The Great Plains','The Rocky Mountains','The Coastal Plain'],why:'The Canadian Shield covers about half of Canada and has many lakes and minerals.'},
    {q:'Where do most Canadians live?',c:['In the south, fairly close to the U.S. border','In the far north near the Arctic','On islands in the Pacific','Evenly spread across the country'],why:'The far north is very cold, so most people live in the warmer south near the border.'},
    {q:'What kind of economy do the U.S. and Canada both have?',c:['Mixed market (free enterprise with some government rules)','Traditional','Pure command','No economy'],why:'Both are mostly free enterprise, with some government rules and services.'},
    {q:'Which waterway connects the Great Lakes to the Atlantic Ocean?',c:['The St. Lawrence River and Seaway','The Mississippi River','The Rio Grande','The Panama Canal'],why:'Ships travel from the Great Lakes through the St. Lawrence to the Atlantic.'}],
  econ:[
    {q:'In a TRADITIONAL economy, decisions are based on...',c:['Customs and the way things have always been done','The government\'s plan','Buyers and sellers in a free market','A lottery'],why:'Traditional economies follow custom: people do what their families did.'},
    {q:'In a COMMAND economy, who makes most decisions?',c:['The government','Individual businesses','Customers','Families, by tradition'],why:'Command = the government commands what is made, how, and for whom.'},
    {q:'In a MARKET (free enterprise) economy, prices are set mostly by...',c:['Supply and demand','The government','Tradition','The weather'],why:'Buyers and sellers decide. Supply and demand move prices.'},
    {q:'Most countries today, including the U.S., have what kind of economy?',c:['Mixed','Purely traditional','Purely command','None'],why:'A mixed economy blends free markets with some government rules.'},
    {q:'A new game console is very popular, but stores have only a few. What usually happens to the price?',c:['It goes up','It goes down','It stays at zero','It disappears'],why:'High demand + low supply = higher price.'},
    {q:'What is scarcity?',c:['Wanting more than there is enough of','Having too much of everything','A kind of money','A type of government'],why:'Resources are limited but wants are not. That is scarcity.'},
    {q:'Profit is...',c:['Money left after a business pays its costs','The price tag on an item','Money the government prints','A kind of tax'],why:'Profit = money earned minus costs.'},
    {q:'Which is an example of a FREE ENTERPRISE choice?',c:['A student starts a bracelet business and sets her own prices','The government decides how many shoes every factory makes','Families farm the same crops their grandparents did','Everyone gets the same paycheck by law'],why:'Free enterprise lets people start businesses and make their own choices.'}],
  gov:[
    {q:'In a DEMOCRACY, power belongs to...',c:['The people','One king or queen','The army','A single party leader'],why:'Demo = people. Citizens vote for leaders or laws.'},
    {q:'In a REPRESENTATIVE democracy, citizens...',c:['Elect leaders to make laws for them','Vote on every single law themselves','Have no vote','Follow a king'],why:'The U.S. and Canada are representative democracies.'},
    {q:'In an ABSOLUTE monarchy, the king or queen...',c:['Has nearly unlimited power','Has no power at all','Is elected every year','Shares power with Parliament'],why:'Absolute = complete power. A constitutional monarch\'s power is limited by law.'},
    {q:'A CONSTITUTIONAL monarchy means...',c:['A king or queen whose power is limited by a constitution','A king with unlimited power','A country with no laws','A country run by the army'],why:'The United Kingdom and Canada are constitutional monarchies.'},
    {q:'A dictatorship is a kind of...',c:['Unlimited government ruled by one person or small group','Limited government','Direct democracy','Traditional economy'],why:'Dictators take power without the people\'s consent and are not limited by law.'},
    {q:'LIMITED government means...',c:['The government must follow laws and protect citizens\' rights','The government can do anything it wants','There is no government','Only one person rules'],why:'In a limited government, even leaders must obey the constitution.'},
    {q:'Which is a right citizens usually have in a democracy but not in a dictatorship?',c:['Voting in free elections','Paying for groceries','Going to school','Having a birthday'],why:'Free elections are a key sign of democracy.'},
    {q:'The U.S. is led by a President. Canada is led by a...',c:['Prime Minister','President','Dictator','Chief'],why:'In a parliamentary system, the head of government is the Prime Minister.'}],
  map:[
    {q:'Lines of LATITUDE run...',c:['East and west, measuring distance north or south of the equator','North and south, measuring east or west','Only around Texas','Diagonally'],why:'Latitude lines are flat, like the rungs of a ladder ("lat is flat").'},
    {q:'The equator is at...',c:['0° latitude','0° longitude','90° north','180° longitude'],why:'The equator splits Earth into the Northern and Southern Hemispheres.'},
    {q:'The Prime Meridian is at...',c:['0° longitude','0° latitude','90° south','45° north'],why:'It runs through Greenwich, England, and splits the Eastern and Western Hemispheres.'},
    {q:'Lines of LONGITUDE run from...',c:['The North Pole to the South Pole','East to west around the equator','Ocean to ocean only','Texas to Canada'],why:'Longitude lines (meridians) meet at the poles and measure east or west.'},
    {q:'Texas is in which two hemispheres?',c:['Northern and Western','Southern and Eastern','Northern and Eastern','Southern and Western'],why:'Texas is north of the equator and west of the Prime Meridian.'},
    {q:'A map showing where people speak each language is a...',c:['Thematic map','Physical map','Road map','Blank map'],why:'Thematic maps show one theme, like language, climate or population.'},
    {q:'A map that shows mountains, rivers and elevation is a...',c:['Physical map','Political map','Thematic map of votes','Calendar'],why:'Physical maps show landforms and water.'},
    {q:'What does a map\'s SCALE tell you?',c:['How map distance compares to real distance','Which way is north','What the colors mean','How old the map is'],why:'The compass rose shows direction, the legend explains symbols, and the scale shows distance.'}],
  latam:[
    {q:'Which mountain range runs down the west side of South America?',c:['The Andes','The Rockies','The Appalachians','The Alps'],why:'The Andes are the longest mountain range on any continent.'},
    {q:'The largest tropical rainforest in the world is the...',c:['Amazon','Sahara','Great Plains','Canadian Shield'],why:'The Amazon rainforest covers much of Brazil and its neighbors.'},
    {q:'What is the main language of Brazil?',c:['Portuguese','Spanish','French','English'],why:'Brazil was a Portuguese colony. Most of Latin America speaks Spanish.'},
    {q:'What is the main language in most of Latin America?',c:['Spanish','Portuguese','English','German'],why:'Spain colonized most of the region, so Spanish spread widely.'},
    {q:'The Panama Canal connects which two oceans?',c:['The Atlantic and the Pacific','The Atlantic and the Indian','The Pacific and the Arctic','The Indian and the Arctic'],why:'Opened in 1914, it saves ships a long trip around South America.'},
    {q:'What is the capital of Mexico?',c:['Mexico City','Cancún','Monterrey','Guadalajara'],why:'Mexico City was built on the site of the Aztec capital, Tenochtitlan.'},
    {q:'Which group built the city of Machu Picchu in the Andes?',c:['The Inca','The Aztec','The Vikings','The Romans'],why:'The Inca Empire stretched along the Andes.'},
    {q:'Why is it called LATIN America?',c:['Most of its languages (Spanish, Portuguese, French) come from Latin','Everyone there speaks Latin','It was named after a person called Latin','It is near Latvia'],why:'Spanish, Portuguese and French are Latin-based (Romance) languages.'}],
  final:[
    {q:'A wave carries...',c:['Energy, not matter','Matter, not energy','Only water','Nothing'],why:'The medium moves in place; the energy travels.'},
    {q:'In a transverse wave, the medium moves...',c:['Perpendicular (at a right angle) to the wave\'s direction','In the same direction as the wave','Not at all','In circles only'],why:'Up and down while the wave moves forward. Example: a shaken rope.'},
    {q:'Sound is a ___ wave.',c:['Longitudinal','Transverse','Light','Electric'],why:'Sound is compressions and rarefactions moving through a medium.'},
    {q:'A wave with a bigger amplitude has...',c:['More energy','Less energy','A different medium','No frequency'],why:'Taller wave (or louder sound) = more energy.'},
    {q:'More waves passing a point each second means a higher...',c:['Frequency','Amplitude','Medium','Mass'],why:'Frequency = waves per second (Hz).'},
    {q:'A ball at the top of a ramp has the most...',c:['Gravitational potential energy','Kinetic energy','Sound energy','Electrical energy'],why:'Height = stored (potential) energy. It becomes kinetic as the ball rolls.'},
    {q:'The law of conservation of energy says energy...',c:['Is not created or destroyed, only transferred or transformed','Is used up and disappears','Can be made from nothing','Only exists in batteries'],why:'Energy changes form but the total stays the same.'},
    {q:'A toaster changes electrical energy mostly into...',c:['Thermal energy','Sound energy','Chemical energy','Nuclear energy'],why:'That\'s a transformation: electrical to thermal.'},
    {q:'Which makes a circuit work?',c:['A closed (complete) loop','An open switch','A broken wire','A plastic gap'],why:'Electricity needs a complete path. An open switch breaks the loop.'},
    {q:'Which is a good conductor of electricity?',c:['Copper wire','Rubber','Plastic','Wood'],why:'Metals conduct. Rubber and plastic are insulators.'},
    {q:'Light can travel through space because...',c:['It does not need a medium','Space is full of air','It is a sound wave','It is longitudinal'],why:'Light is a transverse wave that can travel through a vacuum.'}],
  matter:[
    {q:'An ELEMENT is...',c:['A pure substance made of only one kind of atom','Any mixture','Two substances stirred together','A kind of energy'],why:'Examples: oxygen, gold, carbon. Each has its own spot on the periodic table.'},
    {q:'Water (H₂O) is a...',c:['Compound','Element','Mixture','Wave'],why:'Hydrogen and oxygen are chemically combined, so water is a compound.'},
    {q:'Trail mix is a...',c:['Mixture','Compound','Element','Solution of atoms'],why:'You can pick the parts apart; nothing chemically combined.'},
    {q:'Density is...',c:['Mass divided by volume','Volume divided by mass','Mass plus volume','How hot something is'],why:'D = m ÷ V. A block with mass 20 g and volume 10 cm³ has density 2 g/cm³.'},
    {q:'An object with a density LESS than water will...',c:['Float','Sink','Melt','Dissolve'],why:'Water\'s density is about 1 g/cm³. Less dense things float.'},
    {q:'Which is a CHEMICAL change?',c:['A nail rusting','Ice melting','Paper being cut','Sugar dissolving in tea'],why:'Rust is a new substance. Melting, cutting and dissolving are physical changes.'},
    {q:'Which is a sign that a chemical change may have happened?',c:['A gas forms or the color changes unexpectedly','The object is cut in half','The object changes shape','The object gets wet'],why:'Signs: gas bubbles, color change, temperature change, a new solid forms.'},
    {q:'Metals are usually...',c:['Shiny, good conductors, and malleable (can be hammered flat)','Dull and brittle','Always liquid','Poor conductors of heat'],why:'Nonmetals are usually dull, brittle and poor conductors.'}],
  force:[
    {q:'Newton\'s third law says that for every action force there is...',c:['An equal and opposite reaction force','A bigger reaction force','No reaction','A slower force'],why:'When you push on a wall, the wall pushes back on you just as hard.'},
    {q:'A rocket pushes gas down. What pushes the rocket up?',c:['The gas pushing back on the rocket','Gravity','Friction','Nothing'],why:'Action: rocket pushes gas down. Reaction: gas pushes rocket up.'},
    {q:'Two people push a box: one pushes right with 10 N, one pushes left with 4 N. What is the net force?',c:['6 N to the right','14 N to the right','6 N to the left','0 N'],why:'Opposite directions subtract: 10 − 4 = 6 N, toward the bigger push.'},
    {q:'Two people both push a box to the right, with 5 N and 7 N. Net force?',c:['12 N to the right','2 N to the right','2 N to the left','35 N'],why:'Same direction: add them. 5 + 7 = 12 N.'},
    {q:'Balanced forces cause...',c:['No change in motion','The object to speed up','The object to change direction','The object to disappear'],why:'Balanced = net force of zero, so motion does not change.'},
    {q:'Unbalanced forces cause an object to...',c:['Change its speed or direction','Stay exactly the same','Lose its mass','Become a liquid'],why:'A net force changes motion.'},
    {q:'Friction is a force that...',c:['Opposes motion between surfaces that touch','Always speeds things up','Only happens in space','Pulls things toward Earth'],why:'That\'s why a sliding book slows down and stops.'},
    {q:'The upward force a table puts on a book resting on it is the...',c:['Normal force','Magnetic force','Friction force','Applied force from your hand'],why:'Gravity pulls down; the normal force pushes up, so the book stays put.'}],
  earth:[
    {q:'Earth\'s thin, rocky outer layer is the...',c:['Crust','Mantle','Outer core','Inner core'],why:'We live on the crust. It is the thinnest layer.'},
    {q:'Which layer of Earth is liquid metal?',c:['Outer core','Inner core','Crust','Lithosphere'],why:'The outer core is liquid iron and nickel. The inner core is solid because of huge pressure.'},
    {q:'The thickest layer of Earth is the...',c:['Mantle','Crust','Inner core','Atmosphere'],why:'The mantle is hot rock that flows very slowly.'},
    {q:'Igneous rock forms when...',c:['Melted rock (magma or lava) cools and hardens','Layers of sediment are pressed together','Rock is squeezed by heat and pressure without melting','Water evaporates'],why:'Granite and basalt are igneous.'},
    {q:'Sedimentary rock forms when...',c:['Layers of sediment are pressed and cemented together','Lava cools quickly','Rock melts','Lightning strikes sand'],why:'Sandstone and limestone are sedimentary; fossils are often found in them.'},
    {q:'Metamorphic rock forms from...',c:['Heat and pressure changing existing rock','Lava cooling','Sand blowing in the wind','Ice freezing'],why:'Marble forms from limestone; slate forms from shale.'},
    {q:'Earth\'s crust and upper mantle are broken into large pieces called...',c:['Tectonic plates','Continents','Faults only','Cores'],why:'The plates move slowly and cause earthquakes and mountains where they meet.'},
    {q:'The hydrosphere is...',c:['All of Earth\'s water: oceans, rivers, ice and water vapor','The layer of gases around Earth','All living things','The solid, rocky part of Earth'],why:'Hydro means water. The four spheres are geosphere (rock), hydrosphere (water), atmosphere (air) and biosphere (life).'},
    {q:'A tree growing in soil is part of which sphere?',c:['Biosphere','Hydrosphere','Atmosphere','Geosphere'],why:'Bio means life. The soil it grows in is part of the geosphere, so the spheres connect.'},
    {q:'The atmosphere is...',c:['The layer of gases surrounding Earth','Earth\'s melted rock','All the oceans','Earth\'s center'],why:'The atmosphere holds the air we breathe and makes our weather.'},
    {q:'Mountains, sand and the rocky crust belong to the...',c:['Geosphere','Biosphere','Hydrosphere','Atmosphere'],why:'Geo means Earth. The geosphere is the solid, rocky part of the planet, all the way down to the core.'},
    {q:'Where plates push together, they can form...',c:['Mountains','Oceans of fresh water','Deserts only','Rainforests'],why:'Colliding plates crumple and lift land, like the Himalayas.'}],
  sky:[
    {q:'What causes Earth\'s seasons?',c:['Earth\'s tilted axis as it revolves around the Sun','Earth getting closer to and farther from the Sun','The Moon blocking sunlight','Earth spinning faster in summer'],why:'The tilt (about 23.5°) makes each half of Earth lean toward the Sun for part of the year. Distance is not the cause: Earth is actually closest to the Sun in early January.'},
    {q:'When it is summer in the Northern Hemisphere, the Southern Hemisphere has...',c:['Winter','Summer too','Spring','No season at all'],why:'When the north leans toward the Sun, the south leans away. That\'s why it is summer in Australia in December.'},
    {q:'In a Texas summer, sunlight hits the ground...',c:['More directly, and days are longer','At a low slant, and days are shorter','Exactly the same as in winter','Only in the morning'],why:'Direct rays and long days heat the ground more. In winter the rays slant and spread out, and days are short.'},
    {q:'One trip of Earth around the Sun (a revolution) takes about...',c:['365 days','24 hours','29 days','7 days'],why:'24 hours is one rotation (a day). About 29.5 days is one cycle of Moon phases.'},
    {q:'What mainly causes ocean tides?',c:['The Moon\'s gravity pulling on Earth\'s oceans','Wind blowing the water','Earth\'s tilt','Rivers flowing into the sea'],why:'The Moon is close, so its gravity pulls the oceans into bulges. The Sun\'s gravity helps too.'},
    {q:'Spring tides (the highest highs and lowest lows) happen when...',c:['The Sun, Earth and Moon line up, at new moon and full moon','The Sun and Moon make a right angle with Earth','It is springtime','The Moon is hidden behind clouds'],why:'Lined up, the Sun\'s and Moon\'s pulls add together. "Spring" means to leap up, not the season.'},
    {q:'Neap tides (the smallest difference between high and low) happen when...',c:['The Sun and Moon form a right angle with Earth, at first and third quarter moons','The Sun, Earth and Moon line up','There is a full moon','It is winter'],why:'At a right angle, the Sun\'s pull partly cancels the Moon\'s, so tides are gentler.'},
    {q:'How often do spring tides happen?',c:['About twice a month','Once a year, in spring','Every day','Only during an eclipse'],why:'New moon and full moon each come about once a month, and each brings a spring tide.'},
    {q:'Most beaches have about how many high tides each day?',c:['Two','One','Four','Ten'],why:'Earth spins through two bulges of water each day: one facing the Moon and one on the opposite side.'},
    {q:'Why is there a tidal bulge on the side of Earth facing away from the Moon?',c:['The Moon pulls the near side more than the far side, so water bulges on both sides','The Sun pushes the water there','Wind piles the water up','The ocean is deeper there'],why:'The pull is strongest on the near side and weakest on the far side. That difference stretches the oceans into two bulges.'}],
  res:[
    {q:'Conservation means...',c:['Using resources carefully so they last','Using as much as you want','Only using new things','Throwing things away quickly'],why:'Turning off lights, fixing leaks and reusing things are all conservation.'},
    {q:'Which is a renewable energy resource?',c:['Solar','Coal','Oil','Natural gas'],why:'Sunlight keeps coming. Coal, oil and gas took millions of years to form and run out.'},
    {q:'LED bulbs give the same light as old bulbs using much less electricity. That is an example of...',c:['Increased efficiency','Pollution','A nonrenewable resource','Erosion'],why:'Efficiency means getting the same job done with less energy.'},
    {q:'Drip irrigation helps farms manage water by...',c:['Delivering water right to the roots so less is wasted','Spraying water high in the air','Using only salt water','Flooding the fields every day'],why:'Less water evaporates or runs off, so more is saved.'},
    {q:'Planting cover crops and building terraces on hillsides helps protect...',c:['Soil from erosion','Air from smoke','Oil from spilling','Fish from predators'],why:'Roots and steps in the land hold soil in place when rain falls.'},
    {q:'"Energy poverty" means...',c:['People don\'t have reliable electricity or clean fuel for cooking and heating','People spend too much on video games','Power plants make too much energy','Batteries are too small'],why:'Around the world, many families cook over smoky fires. Better energy management helps them and the air.'},
    {q:'How can good resource management help fight malnutrition (not having enough healthy food)?',c:['Healthy soil and clean water help farms grow enough food','It makes food cost more','It stops people from farming','It only helps factories'],why:'Food depends on soil, water and energy. Protecting them protects the food supply.'},
    {q:'Burning gasoline in cars mostly adds to...',c:['Air pollution','Soil minerals','Fresh water','Sunlight'],why:'Exhaust puts gases and tiny particles into the air. Walking, carpooling and electric buses help.'},
    {q:'Which keeps water cleaner?',c:['Keeping trash and fertilizer out of storm drains','Pouring paint down the drain','Washing cars on the street with lots of soap','Dumping oil in the yard'],why:'Storm drains usually lead straight to creeks and bays without cleaning.'},
    {q:'A water treatment plant that cleans wastewater so it can be reused is an example of...',c:['Technology helping manage a resource','A renewable fossil fuel','Erosion','A food web'],why:'Conservation, efficiency and technology are the three big tools for managing air, water, soil and energy.'}],
  eco:[
    {q:'Which is an abiotic (nonliving) factor in an ecosystem?',c:['Sunlight','Grass','A rabbit','A mushroom'],why:'Abiotic factors include light, water, temperature and soil. Mushrooms are fungi, which are living.'},
    {q:'Which is a biotic (living) factor?',c:['Bacteria in the soil','Rainwater','Temperature','Rocks'],why:'Bacteria are tiny, but they are living things.'},
    {q:'Which order goes from smallest to largest?',c:['Organism, population, community','Community, population, organism','Population, organism, community','Organism, community, population'],why:'One organism; all of one species in an area is a population; all the populations together are a community.'},
    {q:'All the emperor penguins living in one colony are a...',c:['Population','Community','Organism','Biosphere'],why:'A population is one species in one area.'},
    {q:'Penguins, seals, fish and krill living in the same area make up a...',c:['Community','Population','Single organism','Cell'],why:'A community is many populations of different species living together.'},
    {q:'Bees get nectar from flowers, and the flowers get pollinated. This relationship is...',c:['Mutualism','Parasitism','Commensalism','Competition'],why:'Mutualism: both partners are helped.'},
    {q:'A tick drinks a dog\'s blood and can make the dog sick. This is...',c:['Parasitism','Mutualism','Commensalism','Predation by a big predator'],why:'Parasitism: one is helped and the other is harmed.'},
    {q:'Barnacles ride on a whale. The barnacles get a free ride and food, and the whale is not really helped or harmed. This is...',c:['Commensalism','Mutualism','Parasitism','Competition'],why:'Commensalism: one is helped and the other is not affected.'},
    {q:'Two hyenas fight over the same piece of food. This is...',c:['Competition','Mutualism','Commensalism','Photosynthesis'],why:'Organisms compete for limited things like food, water, mates and space.'},
    {q:'A drought dries up a pond. What most likely happens to the frog population?',c:['It shrinks, because water is a limiting abiotic factor','It grows, because there is more land','Nothing, frogs don\'t need water','It turns into a fish population'],why:'When an abiotic factor like water runs short, populations that depend on it decline.'},
    {q:'A hawk catches and eats a mouse. This is an example of...',c:['Predation','Mutualism','Commensalism','Decomposition'],why:'The hawk is the predator and the mouse is the prey.'}],
  cell:[
    {q:'Which statement is part of the cell theory?',c:['All living things are made of one or more cells','Only animals are made of cells','Cells can appear from nonliving things','Cells are too small to matter'],why:'Cell theory: all living things are made of cells, the cell is the basic unit of life, and cells come from existing cells.'},
    {q:'New cells come from...',c:['Cells that already exist','Dust and water','Nothing at all','Sunlight'],why:'Cells divide to make new cells. Rudolf Virchow added this idea in 1855.'},
    {q:'Who looked at cork with a microscope in 1665 and named the tiny boxes "cells"?',c:['Robert Hooke','Isaac Newton','Charles Darwin','Marie Curie'],why:'Hooke thought the boxes looked like small rooms called cells.'},
    {q:'Who built his own microscopes and was the first to see living single-celled organisms in pond water?',c:['Anton van Leeuwenhoek','Robert Hooke','Albert Einstein','Galileo Galilei'],why:'In the 1670s he called them "animalcules."'},
    {q:'Schleiden studied plants and Schwann studied animals. Together they concluded that...',c:['Both plants and animals are made of cells','Plants have no cells','Animals are made of crystals','Cells are only found in water'],why:'Their work in the late 1830s became the first two ideas of the cell theory.'},
    {q:'A prokaryotic cell, like a bacterium...',c:['Has no nucleus','Has a nucleus','Is always a plant','Is made of many cells'],why:'Pro = before, karyon = nucleus. Prokaryotes are simple cells with no nucleus.'},
    {q:'Plant, animal and fungus cells are...',c:['Eukaryotic: they have a nucleus','Prokaryotic: they have no nucleus','Not cells at all','All the same shape'],why:'Eu = true. Eukaryotic cells keep their DNA inside a nucleus.'},
    {q:'An autotroph is an organism that...',c:['Makes its own food, like a plant using sunlight','Eats other organisms','Never needs energy','Lives only in the ocean'],why:'Auto = self. Plants and algae make food by photosynthesis.'},
    {q:'A penguin is a heterotroph because it...',c:['Gets energy by eating other organisms','Makes food from sunlight','Has no cells','Is unicellular'],why:'Hetero = other. Penguins eat fish and krill.'},
    {q:'Which is unicellular (made of one cell)?',c:['A bacterium','An oak tree','A dog','A mushroom'],why:'Mushrooms, trees and dogs are multicellular: made of many cells.'},
    {q:'In a population of moths, dark moths survive better on soot-darkened trees. Why?',c:['Their color is a variation that helps them hide from predators','Dark moths are stronger','Soot feeds the moths','Light moths fly away'],why:'Variations can be an advantage or a disadvantage as the environment changes.'}],
  lab:[
    {q:'A hypothesis is...',c:['A testable explanation or prediction','A fact that can never change','A well-tested explanation backed by lots of evidence','A drawing of the lab'],why:'You test a hypothesis with an investigation.'},
    {q:'A scientific theory is...',c:['A well-tested explanation of why something happens, supported by lots of evidence','A guess','Something proven true forever','A law that isn\'t finished yet'],why:'Cell theory and plate tectonics are theories. Theories explain why.'},
    {q:'A scientific law...',c:['Describes what happens in nature, often with math, but doesn\'t explain why','Is a guess that will become a theory','Is a rule made by the government','Explains why something happens'],why:'Newton\'s laws describe motion. Theories and laws are different things; one doesn\'t turn into the other.'},
    {q:'Which tool measures the volume of a liquid?',c:['Graduated cylinder','Balance','Thermometer','Spring scale'],why:'Read it at the bottom of the curve (the meniscus), in milliliters.'},
    {q:'Mass is measured with a...',c:['Balance, in grams','Ruler, in meters','Spring scale, in liters','Thermometer, in °C'],why:'A spring scale measures force, in newtons.'},
    {q:'Why do scientists repeat trials?',c:['To make results more reliable and find the mean','To use up materials','Because the first try never counts','To change the variable each time'],why:'More trials make it easier to spot mistakes and find a fair average.'},
    {q:'Three trials gave 4 cm, 6 cm and 5 cm. What is the mean?',c:['5 cm','15 cm','6 cm','4 cm'],why:'Add them (15) and divide by the number of trials (3): 5 cm.'},
    {q:'The variable you change on purpose is the...',c:['Independent variable','Dependent variable','Controlled variable','Constant mistake'],why:'You change the independent variable and measure the dependent variable.'},
    {q:'In a plant experiment, you measure how tall the plants grow. Height is the...',c:['Dependent variable','Independent variable','Control group','Hypothesis'],why:'It depends on what you changed.'},
    {q:'A limitation of a tabletop model of the solar system is that...',c:['The sizes and distances are not to scale','It shows the planets','It is easy to see','It has the Sun in the middle'],why:'Real distances are so huge that a true-scale model wouldn\'t fit in a room.'},
    {q:'What should you wear when heating a liquid on a hot plate?',c:['Safety goggles','Sunglasses','Nothing special','Mittens'],why:'Goggles protect your eyes from splashes. Tie back long hair too.'}]
};

window.HQ_LESSONS = {
 "m6.3": {
  "title": "Integers: numbers below zero",
  "big": "Negative numbers are just the other side of zero. The farther from zero, the bigger the size (absolute value).",
  "words": [
   [
    "integer",
    "a whole number or its opposite: …, −2, −1, 0, 1, 2, …"
   ],
   [
    "opposite",
    "same distance from zero, other side"
   ],
   [
    "absolute value",
    "distance from zero, written |−5| = 5"
   ]
  ],
  "ways": [
   {
    "name": "Thermometer",
    "icon": "🌡️",
    "text": "Up is warmer, down is colder. -8° is colder than -3°, so -8 < -3."
   },
   {
    "name": "Money",
    "icon": "💵",
    "text": "Positive is money you have, negative is money you owe. Owing $8 is worse than owing $3."
   },
   {
    "name": "Number line",
    "icon": "📏",
    "text": "Numbers get bigger as you move right. Anything to the left is smaller, even if its digit looks bigger.",
    "art": "<svg width=\"340\" height=\"70\" viewBox=\"0 0 340 70\"><line x1=\"15\" y1=\"35\" x2=\"325\" y2=\"35\" stroke=\"#a8bccf\" stroke-width=\"3\"/><line x1=\"20\" y1=\"27\" x2=\"20\" y2=\"43\" stroke=\"#eef4fb\" stroke-width=\"2\"/><text x=\"20\" y=\"62\" fill=\"#eef4fb\" font-size=\"13\" text-anchor=\"middle\">-10</text><line x1=\"95\" y1=\"27\" x2=\"95\" y2=\"43\" stroke=\"#eef4fb\" stroke-width=\"2\"/><text x=\"95\" y=\"62\" fill=\"#eef4fb\" font-size=\"13\" text-anchor=\"middle\">-5</text><line x1=\"170\" y1=\"27\" x2=\"170\" y2=\"43\" stroke=\"#eef4fb\" stroke-width=\"2\"/><text x=\"170\" y=\"62\" fill=\"#eef4fb\" font-size=\"13\" text-anchor=\"middle\">0</text><line x1=\"245\" y1=\"27\" x2=\"245\" y2=\"43\" stroke=\"#eef4fb\" stroke-width=\"2\"/><text x=\"245\" y=\"62\" fill=\"#eef4fb\" font-size=\"13\" text-anchor=\"middle\">5</text><line x1=\"320\" y1=\"27\" x2=\"320\" y2=\"43\" stroke=\"#eef4fb\" stroke-width=\"2\"/><text x=\"320\" y=\"62\" fill=\"#eef4fb\" font-size=\"13\" text-anchor=\"middle\">10</text><circle cx=\"95\" cy=\"35\" r=\"7\" fill=\"#ffc83d\"/><text x=\"95\" y=\"18\" fill=\"#ffc83d\" font-size=\"14\" text-anchor=\"middle\">-5</text><circle cx=\"155\" cy=\"35\" r=\"7\" fill=\"#ffc83d\"/><text x=\"155\" y=\"18\" fill=\"#ffc83d\" font-size=\"14\" text-anchor=\"middle\">-1</text><circle cx=\"170\" cy=\"35\" r=\"7\" fill=\"#ffc83d\"/><text x=\"170\" y=\"18\" fill=\"#ffc83d\" font-size=\"14\" text-anchor=\"middle\">0</text><circle cx=\"200\" cy=\"35\" r=\"7\" fill=\"#ffc83d\"/><text x=\"200\" y=\"18\" fill=\"#ffc83d\" font-size=\"14\" text-anchor=\"middle\">2</text></svg>"
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking -5 is bigger than -1 because 5 is bigger than 1. On the negative side, bigger digits mean smaller numbers."
   }
  ],
  "example": {
   "q": "Order from least to greatest: 2, -5, 0, -1",
   "steps": [
    "Place them on a number line.",
    "Leftmost is smallest: -5.",
    "Then -1, then 0, then 2."
   ],
   "answer": "Answer: -5, -1, 0, 2"
  },
  "why": {
   "now": "Integer adding, subtracting and comparing show up in every Math 6 unit this year.",
   "later": "In 7th grade and algebra, negative numbers are everywhere: slopes, equations, graphs below the x-axis.",
   "life": "Bank balances that go below zero, temperatures, golf scores under par, and floors below ground in a building."
  },
  "check": [
   {
    "q": "Which is greater: -7 or -2?",
    "c": [
     "-2",
     "-7",
     "They are equal"
    ],
    "why": "-2 is closer to zero, so it is farther right."
   },
   {
    "q": "What is the absolute value of -9?",
    "c": [
     "9",
     "-9",
     "0"
    ],
    "why": "Absolute value is distance from zero, always positive."
   },
   {
    "q": "Which shows the numbers in order from least to greatest?",
    "c": [
     "−6, −2, 0, 3",
     "0, −2, 3, −6",
     "−2, −6, 0, 3"
    ],
    "why": "Leftmost on the number line first: −6 is farthest left."
   },
   {
    "q": "What is the opposite of −12?",
    "c": [
     "12",
     "−12",
     "0"
    ],
    "why": "Same distance from zero, other side."
   },
   {
    "q": "The temperature was −4°F and dropped 6 degrees. Now it is...",
    "c": [
     "−10°F",
     "2°F",
     "−2°F"
    ],
    "why": "Dropping moves left on the number line: −4 − 6 = −10."
   },
   {
    "q": "Which is true?",
    "c": [
     "|−8| > |3|",
     "−8 > 3",
     "|−8| < |3|"
    ],
    "why": "|−8| = 8 and |3| = 3, and 8 > 3."
   }
  ]
 },
 "m6.7": {
  "title": "Order of operations",
  "big": "Math has a reading order so everyone gets the same answer: grouping, exponents, multiply and divide left to right, add and subtract left to right.",
  "words": [
   [
    "expression",
    "numbers and operations with no equals sign"
   ],
   [
    "exponent",
    "how many times to multiply a number by itself: 4² = 4 × 4"
   ],
   [
    "equivalent",
    "worth the same"
   ]
  ],
  "ways": [
   {
    "name": "Backstage crew",
    "icon": "🎭",
    "text": "Parentheses go first like the stage crew sets up before the show. Exponents next, then the leads (× ÷), then the chorus (+ −)."
   },
   {
    "name": "Circle and solve",
    "icon": "⭕",
    "text": "Circle the one step you do first, solve it, rewrite the whole problem shorter, repeat.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">3 + 4 × <b>(4)</b>²</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">3 + 4 × <b>16</b></span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">3 + <b>64</b></span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\"><b>67</b></span></div>"
   },
   {
    "name": "Left to right ties",
    "icon": "➡️",
    "text": "× and ÷ are a tie, so go left to right. Same for + and −. 12 ÷ 3 × 2 is 8, not 2."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Adding first because it comes first. 3 + 4 × 2 is 11, not 14."
   }
  ],
  "example": {
   "q": "3 + 4 × (6 − 2)²",
   "steps": [
    "Parentheses: 6 − 2 = 4 → 3 + 4 × 4²",
    "Exponent: 4² = 16 → 3 + 4 × 16",
    "Multiply: 4 × 16 = 64 → 3 + 64"
   ],
   "answer": "Add: 67"
  },
  "why": {
   "now": "The equations unit and every expression question on Math 6 tests.",
   "later": "Algebra is built on this. 2x + 3 means \"times 2, then add 3\" because of the order.",
   "life": "Spreadsheets, calculator apps and video game code all follow this order. Typing a formula wrong gives a wrong bill."
  },
  "check": [
   {
    "q": "2 + 3 × 5 = ?",
    "c": [
     "17",
     "25",
     "10"
    ],
    "why": "Multiply first: 3 × 5 = 15, then 2 + 15."
   },
   {
    "q": "(8 − 2) ÷ 3 = ?",
    "c": [
     "2",
     "6",
     "7"
    ],
    "why": "Parentheses first: 6, then 6 ÷ 3."
   },
   {
    "q": "5 × 2² = ?",
    "c": [
     "20",
     "100",
     "14"
    ],
    "why": "Exponent first: 2² = 4. Then 5 × 4 = 20."
   },
   {
    "q": "18 − 6 ÷ 3 = ?",
    "c": [
     "16",
     "4",
     "2"
    ],
    "why": "Divide first: 6 ÷ 3 = 2. Then 18 − 2 = 16."
   },
   {
    "q": "Which expression is equivalent to 3(x + 4)?",
    "c": [
     "3x + 12",
     "3x + 4",
     "x + 12"
    ],
    "why": "Multiply 3 by both terms inside: 3 × x and 3 × 4."
   },
   {
    "q": "(2 + 4)² ÷ 3 = ?",
    "c": [
     "12",
     "6",
     "36"
    ],
    "why": "Parentheses: 6. Exponent: 36. Divide: 36 ÷ 3 = 12."
   }
  ]
 },
 "m6.9": {
  "title": "One-step equations and inequalities",
  "big": "An equation is a balance. Whatever you do to one side, do to the other, and undo the operation to get x alone.",
  "words": [
   [
    "equation",
    "two sides that are equal"
   ],
   [
    "variable",
    "a letter standing for an unknown number"
   ],
   [
    "inequality",
    "compares with <, >, ≤ or ≥; the answer is a range"
   ]
  ],
  "ways": [
   {
    "name": "Balance scale",
    "icon": "⚖️",
    "text": "x + 5 = 12 is a scale with x and 5 on one side, 12 on the other. Take 5 off both sides: x = 7.",
    "art": "<svg width=\"300\" height=\"120\" viewBox=\"0 0 300 120\"><polygon points=\"150,100 135,118 165,118\" fill=\"#a8bccf\"/><line x1=\"40\" y1=\"70\" x2=\"260\" y2=\"70\" stroke=\"#eef4fb\" stroke-width=\"5\"/><line x1=\"150\" y1=\"70\" x2=\"150\" y2=\"100\" stroke=\"#eef4fb\" stroke-width=\"5\"/><rect x=\"55\" y=\"34\" width=\"34\" height=\"34\" rx=\"6\" fill=\"#ffc83d\"/><text x=\"72\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0b141c\">x</text><rect x=\"95\" y=\"40\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#5fd17a\"/><text x=\"109\" y=\"60\" text-anchor=\"middle\" font-size=\"16\" fill=\"#0b141c\">5</text><rect x=\"195\" y=\"34\" width=\"44\" height=\"34\" rx=\"6\" fill=\"#5fd17a\"/><text x=\"217\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0b141c\">12</text><text x=\"150\" y=\"22\" text-anchor=\"middle\" font-size=\"15\" fill=\"#eef4fb\">x + 5 = 12</text></svg>"
   },
   {
    "name": "Undo it",
    "icon": "↩️",
    "text": "Ask \"what happened to x?\" then do the opposite. Added 5 → subtract 5. Times 4 → divide by 4."
   },
   {
    "name": "Inequalities are the same",
    "icon": "↔️",
    "text": "Solve x + 3 > 10 just like an equation: x > 7. The answer is a range, so draw an arrow on a number line."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Doing the operation to one side only. The scale tips and the answer is wrong."
   }
  ],
  "example": {
   "q": "4x = 28",
   "steps": [
    "x was multiplied by 4.",
    "Undo: divide both sides by 4.",
    "x = 7"
   ],
   "answer": "Check: 4 × 7 = 28 ✓"
  },
  "why": {
   "now": "This is the unit her class is on right now (Math 6, equations and inequalities).",
   "later": "Two-step equations in 7th grade and every algebra class after that are this same move, done twice.",
   "life": "\"I have $12 and the ticket costs x + $5 fees\" is an equation. So is figuring out how many hours of work buys something."
  },
  "check": [
   {
    "q": "x − 6 = 10. x = ?",
    "c": [
     "16",
     "4",
     "60"
    ],
    "why": "Undo subtracting 6 by adding 6: 10 + 6."
   },
   {
    "q": "x / 3 = 5. x = ?",
    "c": [
     "15",
     "8",
     "2"
    ],
    "why": "Undo dividing by 3 by multiplying by 3."
   },
   {
    "q": "Solve: x + 4 > 9",
    "c": [
     "x > 5",
     "x > 13",
     "x = 5"
    ],
    "why": "Subtract 4 from both sides. It stays an inequality, so the answer is a range."
   },
   {
    "q": "y + 9 = 20. y = ?",
    "c": [
     "11",
     "29",
     "2"
    ],
    "why": "Undo adding 9 by subtracting 9: 20 − 9."
   },
   {
    "q": "A store has x shirts. After selling 15, it has 40 left. Which equation fits?",
    "c": [
     "x − 15 = 40",
     "x + 15 = 40",
     "15x = 40"
    ],
    "why": "Start with x, take away 15, end with 40."
   },
   {
    "q": "Solve: 5n ≤ 35",
    "c": [
     "n ≤ 7",
     "n ≤ 30",
     "n ≥ 7"
    ],
    "why": "Divide both sides by 5. Dividing by a positive number keeps the sign the same."
   }
  ]
 },
 "m6.4": {
  "title": "Ratios, rates and percents",
  "big": "A ratio compares two amounts. Keep it fair by multiplying or dividing both parts by the same number.",
  "words": [
   [
    "ratio",
    "a comparison of two amounts, like 2:3"
   ],
   [
    "rate",
    "a ratio with different units, like miles per hour"
   ],
   [
    "unit rate",
    "the amount for just 1"
   ]
  ],
  "ways": [
   {
    "name": "Recipe",
    "icon": "🧁",
    "text": "2 cups flour for 3 cups milk. Double the batch: 4 to 6. The taste stays the same because the ratio stays the same."
   },
   {
    "name": "Ratio table",
    "icon": "📋",
    "text": "Make two rows and keep multiplying across. 2:3, 4:6, 6:9, 8:12.",
    "art": "<table><tr><td>Flour (cups)</td><td>2</td><td>4</td><td>6</td><td>8</td></tr><tr><td>Milk (cups)</td><td>3</td><td>6</td><td>9</td><td>12</td></tr></table>"
   },
   {
    "name": "Percent means out of 100",
    "icon": "💯",
    "text": "45% = 45 out of 100. To find 20% of 60, think 10% is 6, so 20% is 12."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Adding the same number to both parts (2:3 → 4:5). That changes the ratio."
   }
  ],
  "example": {
   "q": "5 songs take 20 minutes. How long for 8 songs?",
   "steps": [
    "Find the unit rate (time for 1 song): 20 ÷ 5 = 4 minutes per song.",
    "Scale up to 8 songs: multiply the unit rate by 8."
   ],
   "answer": "8 songs × 4 = 32 minutes."
  },
  "why": {
   "now": "The ratios and percents unit is next on the Math 6 list (this spring).",
   "later": "Proportions in 7th grade, slope in 8th grade, and percent change in high school.",
   "life": "Sale prices and tips, which size of snack is the better deal, scaling a recipe, and mixing stage makeup colors."
  },
  "check": [
   {
    "q": "What is 25% of 80?",
    "c": [
     "20",
     "25",
     "40"
    ],
    "why": "25% is one quarter. 80 ÷ 4 = 20."
   },
   {
    "q": "3:4 is equal to...",
    "c": [
     "9:12",
     "6:7",
     "4:5"
    ],
    "why": "Both parts times 3."
   },
   {
    "q": "Which is the better deal?",
    "c": [
     "4 for $6 ($1.50 each)",
     "3 for $5 (about $1.67 each)",
     "They cost the same"
    ],
    "why": "Find the unit rate for each. $1.50 is less than $1.67."
   },
   {
    "q": "What is 40% of 50?",
    "c": [
     "20",
     "40",
     "10"
    ],
    "why": "10% of 50 is 5, so 40% is 4 × 5 = 20."
   },
   {
    "q": "A car goes 150 miles in 3 hours. What is the unit rate?",
    "c": [
     "50 miles per hour",
     "450 miles per hour",
     "3 miles per hour"
    ],
    "why": "150 ÷ 3 = 50 miles for each hour."
   },
   {
    "q": "There are 4 red and 6 blue beads. What is the ratio of red to all beads?",
    "c": [
     "4:10",
     "4:6",
     "6:10"
    ],
    "why": "All beads = 4 + 6 = 10."
   }
  ]
 },
 "m6.8": {
  "title": "Area of triangles, parallelograms and trapezoids",
  "big": "These shapes are rectangles in disguise. Cut and slide them into rectangles, and the formulas make sense.",
  "words": [
   [
    "base",
    "the side the shape sits on"
   ],
   [
    "height",
    "the straight-up distance, at a right angle to the base"
   ],
   [
    "area",
    "how many unit squares cover the shape"
   ]
  ],
  "ways": [
   {
    "name": "Cut and slide",
    "icon": "✂️",
    "text": "A parallelogram: cut a triangle off one end and slide it to the other. Now it is a rectangle: base × height.",
    "art": "<svg width=\"320\" height=\"110\" viewBox=\"0 0 320 110\"><polygon points=\"30,90 70,20 170,20 130,90\" fill=\"#1b3043\" stroke=\"#ffc83d\" stroke-width=\"3\"/><line x1=\"70\" y1=\"20\" x2=\"70\" y2=\"90\" stroke=\"#a8bccf\" stroke-dasharray=\"5 4\" stroke-width=\"2\"/><text x=\"185\" y=\"60\" fill=\"#eef4fb\" font-size=\"22\">→</text><rect x=\"215\" y=\"20\" width=\"100\" height=\"70\" fill=\"#1b3043\" stroke=\"#5fd17a\" stroke-width=\"3\"/><text x=\"265\" y=\"105\" text-anchor=\"middle\" fill=\"#eef4fb\" font-size=\"13\">same area</text></svg>"
   },
   {
    "name": "Half a box",
    "icon": "📐",
    "text": "A triangle is exactly half of a parallelogram with the same base and height: ½ × b × h."
   },
   {
    "name": "Average the bases",
    "icon": "➗",
    "text": "A trapezoid: average the two parallel sides, then treat it like a rectangle: ½ × (b₁ + b₂) × h."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Using the slanted side instead of the height. Height is always straight up and down, at a right angle to the base."
   }
  ],
  "example": {
   "q": "Triangle with base 10 cm and height 6 cm",
   "steps": [
    "Area = ½ × b × h",
    "½ × 10 × 6"
   ],
   "answer": "= 30 square cm"
  },
  "why": {
   "now": "The area unit is on the Math 6 list for spring.",
   "later": "Surface area and volume in 7th grade use these exact formulas.",
   "life": "How much paint for a set wall, how much fabric for a costume panel, or carpet for a room."
  },
  "check": [
   {
    "q": "Parallelogram, base 8, height 5. Area?",
    "c": [
     "40",
     "20",
     "13"
    ],
    "why": "b × h = 8 × 5."
   },
   {
    "q": "Triangle, base 4, height 9. Area?",
    "c": [
     "18",
     "36",
     "13"
    ],
    "why": "½ × 4 × 9."
   },
   {
    "q": "Trapezoid with bases 6 and 10, height 4. Area?",
    "c": [
     "32",
     "64",
     "20"
    ],
    "why": "½ × (6 + 10) × 4 = ½ × 16 × 4 = 32."
   },
   {
    "q": "Triangle with base 12 and height 5. Area?",
    "c": [
     "30",
     "60",
     "17"
    ],
    "why": "½ × 12 × 5 = 30."
   },
   {
    "q": "Parallelogram with base 9 cm, slanted side 6 cm, height 4 cm. Area?",
    "c": [
     "36 sq cm",
     "54 sq cm",
     "24 sq cm"
    ],
    "why": "Use the height, not the slanted side: 9 × 4."
   },
   {
    "q": "Why is a triangle's area ½ × b × h?",
    "c": [
     "It is half of a parallelogram with the same base and height",
     "Triangles have half as many sides",
     "Because height is always half the base"
    ],
    "why": "Two copies of the triangle make a parallelogram."
   }
  ]
 },
 "m6.11": {
  "title": "Coordinate plane and data",
  "big": "A point is an address: (x, y). Go across first, then up or down.",
  "words": [
   [
    "ordered pair",
    "(x, y): across, then up or down"
   ],
   [
    "origin",
    "(0, 0), where the axes cross"
   ],
   [
    "mean",
    "the fair share: add them up, divide by how many"
   ]
  ],
  "ways": [
   {
    "name": "Walk then climb",
    "icon": "🚶",
    "text": "You walk along the hallway (x) before you climb the stairs (y). (3, -2): right 3, down 2."
   },
   {
    "name": "Four quadrants",
    "icon": "🧭",
    "text": "Signs tell the quadrant. (+,+) top right, (−,+) top left, (−,−) bottom left, (+,−) bottom right.",
    "art": "<table><tr><td>II (−, +)</td><td>I (+, +)</td></tr><tr><td>III (−, −)</td><td>IV (+, −)</td></tr></table>"
   },
   {
    "name": "Data shape",
    "icon": "📊",
    "text": "For a set of numbers, the mean is the fair share, the median is the middle, and the range is the spread."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Swapping x and y. Always across first."
   }
  ],
  "example": {
   "q": "Mean of 4, 7, 10",
   "steps": [
    "Add: 4 + 7 + 10 = 21",
    "Divide by how many: 21 ÷ 3"
   ],
   "answer": "Mean = 7"
  },
  "why": {
   "now": "The coordinate plane and data unit closes out Math 6 in the spring.",
   "later": "Graphing lines in 8th grade and algebra lives on this plane.",
   "life": "Maps, game positions, and reading graphs in the news and in science labs."
  },
  "check": [
   {
    "q": "(−4, 3) is in which quadrant?",
    "c": [
     "II (top left)",
     "I (top right)",
     "IV (bottom right)"
    ],
    "why": "x is negative (left), y is positive (up)."
   },
   {
    "q": "Median of 2, 9, 5?",
    "c": [
     "5",
     "9",
     "2"
    ],
    "why": "In order: 2, 5, 9. The middle is 5."
   },
   {
    "q": "Range of 3, 8, 12, 5?",
    "c": [
     "9",
     "12",
     "7"
    ],
    "why": "Biggest minus smallest: 12 − 3 = 9."
   },
   {
    "q": "Point (5, −2) is...",
    "c": [
     "Right 5, down 2",
     "Up 5, left 2",
     "Left 5, up 2"
    ],
    "why": "Across first (x), then up or down (y)."
   },
   {
    "q": "Mean of 6, 8 and 13?",
    "c": [
     "9",
     "8",
     "27"
    ],
    "why": "6 + 8 + 13 = 27, and 27 ÷ 3 = 9."
   },
   {
    "q": "Which point is on the y-axis?",
    "c": [
     "(0, 4)",
     "(4, 0)",
     "(4, 4)"
    ],
    "why": "On the y-axis, x is 0."
   }
  ]
 },
 "e6.2": {
  "title": "Figuring out new words",
  "big": "You can crack most unknown words with clues around them and the parts inside them.",
  "words": [
   [
    "context clue",
    "a hint in nearby words"
   ],
   [
    "prefix",
    "a part added to the front (un-, pre-, re-)"
   ],
   [
    "suffix",
    "a part added to the end (-able, -less, -ful)"
   ]
  ],
  "ways": [
   {
    "name": "Context clues",
    "icon": "🔍",
    "text": "Read the sentence before and after. Look for a definition, an example, a synonym or an opposite (\"unlike\", \"but\")."
   },
   {
    "name": "Word parts",
    "icon": "🧩",
    "text": "Break it up: un-predict-able = not + say before + able to. Prefix + root + suffix.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\"><b>un</b> = not</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\"><b>predict</b> = say before</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\"><b>able</b> = can be</span></div>"
   },
   {
    "name": "Swap test",
    "icon": "🔄",
    "text": "Put your guess in place of the word. If the sentence still makes sense, you are probably right."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Guessing from what the word looks like (\"reticent sounds like recent\") instead of reading the clues."
   }
  ],
  "example": {
   "q": "\"The usually talkative girl was reticent at the audition, barely saying a word.\"",
   "steps": [
    "Clue: \"barely saying a word\".",
    "Contrast: \"usually talkative\"."
   ],
   "answer": "Reticent = quiet, holding back."
  },
  "why": {
   "now": "Every English 6 reading test has vocabulary-in-context questions.",
   "later": "Science and history are full of Greek and Latin roots: photo-, geo-, bio-, -ology.",
   "life": "Reading contracts, medicine labels, and old-fashioned scripts and song lyrics."
  },
  "check": [
   {
    "q": "\"Bio\" in biology means...",
    "c": [
     "Life",
     "Earth",
     "Light"
    ],
    "why": "Biology is the study of life."
   },
   {
    "q": "The prefix \"pre-\" means...",
    "c": [
     "Before",
     "Again",
     "Not"
    ],
    "why": "Preview: see before."
   },
   {
    "q": "\"Careless\" means...",
    "c": [
     "Without care",
     "Full of care",
     "Care again"
    ],
    "why": "The suffix -less means without."
   },
   {
    "q": "\"Rebuild\" means...",
    "c": [
     "Build again",
     "Not build",
     "Build before"
    ],
    "why": "The prefix re- means again."
   },
   {
    "q": "\"The path was so narrow, only one person could pass at a time.\" Narrow means...",
    "c": [
     "Thin, not wide",
     "Long",
     "Crowded"
    ],
    "why": "Clue: only one person fits."
   },
   {
    "q": "\"Geo\" in geography means...",
    "c": [
     "Earth",
     "Water",
     "Life"
    ],
    "why": "Geography studies the Earth."
   }
  ]
 },
 "e6.6": {
  "title": "Inferences and text evidence",
  "big": "An inference is a smart guess built from clues in the text plus what you already know. Always point to the sentence that proves it.",
  "words": [
   [
    "inference",
    "a conclusion from clues plus what you know"
   ],
   [
    "text evidence",
    "the exact words that prove it"
   ],
   [
    "infer",
    "to read between the lines"
   ]
  ],
  "ways": [
   {
    "name": "Detective formula",
    "icon": "🕵️",
    "text": "Text clue + what I know = inference. \"Her hands shook\" + \"people shake when nervous\" = she is nervous.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Text clue</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">+ What I know</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">= Inference</span></div>"
   },
   {
    "name": "Proof first",
    "icon": "📌",
    "text": "Before you choose an answer, find the sentence that proves it. If you cannot point to it, it is a guess, not an inference."
   },
   {
    "name": "Cross out the extras",
    "icon": "❌",
    "text": "Wrong answers are often true-sounding but not in the text, or too extreme (\"always\", \"never\")."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Picking an answer that feels right but has no sentence to back it up."
   }
  ],
  "example": {
   "q": "\"Mara checked the clock again and tapped her foot.\" How does Mara feel?",
   "steps": [
    "Clues: checking clock, tapping foot.",
    "I know: people do that when waiting or impatient."
   ],
   "answer": "Inference: she is impatient."
  },
  "why": {
   "now": "Evidence questions are the biggest chunk of her English tests and the ECRs.",
   "later": "High school essays and the SAT reading section are inference plus evidence.",
   "life": "Reading people's feelings, spotting a misleading ad, and understanding what a message really means."
  },
  "check": [
   {
    "q": "An inference needs...",
    "c": [
     "Text clues plus what you know",
     "Only your opinion",
     "A quote with no thinking"
    ],
    "why": "Both pieces are needed."
   },
   {
    "q": "\"Answers that say always or never\" are often...",
    "c": [
     "Too extreme to be right",
     "Always right",
     "The theme"
    ],
    "why": "Texts rarely support absolute claims."
   },
   {
    "q": "\"Jo slammed the door and stomped upstairs.\" Jo is probably...",
    "c": [
     "Angry",
     "Sleepy",
     "Excited about a gift"
    ],
    "why": "Slamming and stomping are clues for anger."
   },
   {
    "q": "Which is the best way to prove an inference?",
    "c": [
     "Quote the sentence that supports it",
     "Say it is obvious",
     "Use your own experience only"
    ],
    "why": "Point to the text."
   },
   {
    "q": "\"Leo hid the broken vase behind the couch.\" Leo probably feels...",
    "c": [
     "Worried about getting in trouble",
     "Proud",
     "Bored"
    ],
    "why": "Hiding it is the clue."
   },
   {
    "q": "An answer choice is true in real life but not in the passage. You should...",
    "c": [
     "Not choose it",
     "Choose it",
     "Choose it if it sounds smart"
    ],
    "why": "Answers must come from the text."
   }
  ]
 },
 "e6.7": {
  "title": "Stories: theme, characters and plot",
  "big": "Plot is what happens. Theme is what it teaches about life. Characters change because of the conflict.",
  "words": [
   [
    "theme",
    "the life lesson, written as a sentence"
   ],
   [
    "conflict",
    "the problem the character faces"
   ],
   [
    "climax",
    "the turning point"
   ]
  ],
  "ways": [
   {
    "name": "Story Mountain",
    "icon": "⛰️",
    "text": "Exposition → rising action → climax (the turning point) → falling action → resolution.",
    "art": "<svg width=\"320\" height=\"120\" viewBox=\"0 0 320 120\"><polyline points=\"10,105 90,80 160,20 230,80 310,105\" fill=\"none\" stroke=\"#ffc83d\" stroke-width=\"4\"/><g fill=\"#eef4fb\" font-size=\"12\" text-anchor=\"middle\"><text x=\"40\" y=\"118\">Exposition</text><text x=\"95\" y=\"65\">Rising</text><text x=\"160\" y=\"14\">Climax</text><text x=\"235\" y=\"65\">Falling</text><text x=\"285\" y=\"118\">Resolution</text></g></svg>"
   },
   {
    "name": "Theme sentence",
    "icon": "💬",
    "text": "Theme is a full sentence about life, not one word. Not \"friendship\" but \"true friends tell you the truth even when it hurts.\""
   },
   {
    "name": "Before and after",
    "icon": "🦋",
    "text": "Compare the character at the start and the end. What they learned is usually the theme."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Writing the theme as a topic word, or as a summary of the plot."
   }
  ],
  "example": {
   "q": "A girl hides her stage fright, freezes at the show, then admits it and her friend helps her practice.",
   "steps": [
    "Conflict: stage fright.",
    "Climax: freezing on stage.",
    "Change: she asks for help."
   ],
   "answer": "Theme: asking for help makes you stronger."
  },
  "why": {
   "now": "Story questions and theme ECRs on English 6 tests.",
   "later": "Every novel and play in middle and high school, and writing your own stories.",
   "life": "Understanding why a show or musical hits you, and telling your own stories well."
  },
  "check": [
   {
    "q": "The climax is...",
    "c": [
     "The turning point of the story",
     "The very first event",
     "The list of characters"
    ],
    "why": "Highest tension, where things change."
   },
   {
    "q": "Which is a theme?",
    "c": [
     "Honesty builds trust",
     "Honesty",
     "A girl tells the truth"
    ],
    "why": "A theme is a lesson in a sentence."
   },
   {
    "q": "A character changes most because of the...",
    "c": [
     "Conflict",
     "Setting",
     "Title"
    ],
    "why": "Facing the problem is what changes them."
   },
   {
    "q": "Exposition is where the reader...",
    "c": [
     "Meets the characters and setting",
     "Sees the turning point",
     "Learns how it ends"
    ],
    "why": "It sets up the story."
   },
   {
    "q": "A character goes from selfish to generous. This is...",
    "c": [
     "Character change",
     "Setting",
     "Point of view"
    ],
    "why": "How a character grows is key to theme."
   },
   {
    "q": "Which is NOT a theme?",
    "c": [
     "Teamwork",
     "Teamwork helps people do more than they could alone",
     "Kindness can change someone's day"
    ],
    "why": "A theme is a full sentence about life, not one word."
   }
  ]
 },
 "e6.8d": {
  "title": "Central idea and text structure",
  "big": "The central idea is what the whole article is mostly about. Structure is how the writer organized it.",
  "words": [
   [
    "central idea",
    "what the whole text is mostly about"
   ],
   [
    "text structure",
    "how the text is organized"
   ],
   [
    "signal word",
    "a word that hints at the structure"
   ]
  ],
  "ways": [
   {
    "name": "Headline test",
    "icon": "📰",
    "text": "If you had to write a headline for the article in one sentence, that is the central idea."
   },
   {
    "name": "Signal words",
    "icon": "🚦",
    "text": "First, next = sequence. Because, so = cause and effect. However, but = compare and contrast. The problem, the solution = problem/solution.",
    "art": "<table><tr><th>Signal words</th><th>Structure</th></tr><tr><td>first, next, finally</td><td>Sequence</td></tr><tr><td>because, so, as a result</td><td>Cause and effect</td></tr><tr><td>however, but, similarly</td><td>Compare and contrast</td></tr><tr><td>problem, solution, fix</td><td>Problem and solution</td></tr></table>"
   },
   {
    "name": "Details hold it up",
    "icon": "🏛️",
    "text": "Each paragraph is a pillar holding up the central idea. If a detail does not support it, it is not the central idea."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Choosing one interesting detail as the central idea."
   }
  ],
  "example": {
   "q": "An article lists why bees are disappearing, then explains what farmers are doing about it.",
   "steps": [
    "Signal: \"the problem\", \"to fix this\".",
    "Structure: problem and solution."
   ],
   "answer": "Central idea: bee loss is serious, and people are working to fix it."
  },
  "why": {
   "now": "Informational passages are half of English 6 reading tests.",
   "later": "Science and history textbooks, research papers and notes all use these structures.",
   "life": "Skimming articles fast and knowing what the news is really saying."
  },
  "check": [
   {
    "q": "\"However\" signals...",
    "c": [
     "Compare and contrast",
     "Sequence",
     "Description"
    ],
    "why": "It shows a difference."
   },
   {
    "q": "The central idea is...",
    "c": [
     "What the whole text is mostly about",
     "The first sentence always",
     "The most fun fact"
    ],
    "why": "It covers the whole text."
   },
   {
    "q": "\"As a result\" signals...",
    "c": [
     "Cause and effect",
     "Sequence",
     "Description"
    ],
    "why": "It shows what happened because of something."
   },
   {
    "q": "An article explains steps to plant a garden in order. Its structure is...",
    "c": [
     "Sequence",
     "Compare and contrast",
     "Problem and solution"
    ],
    "why": "Steps in order = sequence."
   },
   {
    "q": "A detail supports the central idea when it...",
    "c": [
     "Helps prove what the text is mostly about",
     "Is the most surprising",
     "Appears last"
    ],
    "why": "Details hold up the central idea."
   },
   {
    "q": "\"Because the river flooded, farms were ruined.\" This shows...",
    "c": [
     "Cause and effect",
     "Sequence",
     "Description"
    ],
    "why": "\"Because\" signals a cause."
   }
  ]
 },
 "e6.8e": {
  "title": "Arguments: claim, evidence, counterargument",
  "big": "An argument has a claim (what I think), reasons and evidence (why), a counterargument (what the other side says) and a rebuttal (why I still win).",
  "words": [
   [
    "claim",
    "what the writer wants you to believe"
   ],
   [
    "counterargument",
    "the other side's point"
   ],
   [
    "rebuttal",
    "the answer to the other side"
   ]
  ],
  "ways": [
   {
    "name": "Courtroom",
    "icon": "⚖️",
    "text": "Claim is the verdict you want. Evidence is the exhibits. The counterargument is the other lawyer. The rebuttal is your comeback.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Claim</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Evidence</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Counterargument</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Rebuttal</span></div>"
   },
   {
    "name": "Color code",
    "icon": "🖍️",
    "text": "Highlight claim in one color, evidence in another, counterargument in a third. Strong arguments have all three."
   },
   {
    "name": "Fact vs opinion",
    "icon": "✅",
    "text": "Evidence should be checkable: numbers, studies, expert quotes. \"Everyone knows\" is not evidence."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Mixing up the counterargument with the claim, because both are opinions."
   }
  ],
  "example": {
   "q": "\"Schools should start later. Teens who sleep 8+ hours score higher (study). Some say buses cost more, but districts that switched saved on absences.\"",
   "steps": [
    "Claim: schools should start later.",
    "Evidence: the sleep study.",
    "Counterargument: buses cost more."
   ],
   "answer": "Rebuttal: savings on absences."
  },
  "why": {
   "now": "Argument passages and argumentative writing are on English 6 right now.",
   "later": "Persuasive essays all through high school, and debate.",
   "life": "Asking for a later bedtime and winning, and spotting a weak argument in an ad."
  },
  "check": [
   {
    "q": "\"Some people argue uniforms limit self-expression.\" This is a...",
    "c": [
     "Counterargument",
     "Claim",
     "Evidence"
    ],
    "why": "It is the other side, introduced by \"some people argue\"."
   },
   {
    "q": "Which is the best evidence?",
    "c": [
     "A survey of 2,000 students",
     "\"Everyone agrees\"",
     "\"I think so\""
    ],
    "why": "It can be checked."
   },
   {
    "q": "\"But the evidence shows uniforms save families money.\" This is a...",
    "c": [
     "Rebuttal",
     "Counterargument",
     "Title"
    ],
    "why": "It answers the other side."
   },
   {
    "q": "The claim is usually...",
    "c": [
     "What the writer wants you to believe",
     "A fact anyone can check",
     "The other side's view"
    ],
    "why": "Everything else supports the claim."
   },
   {
    "q": "Why does a writer include a counterargument?",
    "c": [
     "To show they considered the other side, then answer it",
     "To confuse the reader",
     "To change their own claim"
    ],
    "why": "Answering the other side makes the argument stronger."
   },
   {
    "q": "Which is evidence, not opinion?",
    "c": [
     "Students who read 20 minutes a day score higher, a 2024 study found",
     "Reading is the best hobby",
     "Everyone loves reading"
    ],
    "why": "A study result can be checked."
   }
  ]
 },
 "e6.12": {
  "title": "Writing an ECR",
  "big": "An ECR is a short paragraph: answer the question, prove it with two pieces of evidence, and explain how they prove it.",
  "words": [
   [
    "ECR",
    "extended constructed response: a short paragraph answer"
   ],
   [
    "claim",
    "your answer to the question"
   ],
   [
    "explanation",
    "how the evidence proves the claim"
   ]
  ],
  "ways": [
   {
    "name": "Sandwich",
    "icon": "🥪",
    "text": "Top bread: your claim. Filling: evidence 1 and evidence 2 with quotes. Bottom bread: explanation that ties it back.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Claim</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Evidence 1</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Evidence 2</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Explain</span></div>"
   },
   {
    "name": "Sentence starters",
    "icon": "✍️",
    "text": "\"In the text, ...\" / \"For example, the author writes ...\" / \"This shows that ...\" / \"Also, ...\""
   },
   {
    "name": "Turn the question around",
    "icon": "🔁",
    "text": "Use the words of the question in your first sentence so the grader sees you answered it."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Dropping a quote with no explanation. The explanation is where the points are."
   }
  ],
  "example": {
   "q": "How does the character change?",
   "steps": [
    "Claim: Lena goes from shy to confident.",
    "Evidence 1: \"She whispered her lines.\"",
    "Evidence 2: \"She stepped forward and sang.\""
   ],
   "answer": "Explain: Whispering shows fear; stepping forward shows she found her courage."
  },
  "why": {
   "now": "ECRs are a big part of the English 6 STAAR in April.",
   "later": "Every essay through high school and college.",
   "life": "Work emails and messages that need to make a point and back it up."
  },
  "check": [
   {
    "q": "How many pieces of evidence in a strong ECR?",
    "c": [
     "At least 2",
     "None",
     "Just 1 opinion"
    ],
    "why": "Two pieces of proof make it convincing."
   },
   {
    "q": "\"This shows that...\" starts the...",
    "c": [
     "Explanation",
     "Claim",
     "Title"
    ],
    "why": "It connects evidence to the claim."
   },
   {
    "q": "An ECR should start with...",
    "c": [
     "A claim that answers the question",
     "A random quote",
     "\"I like this story\""
    ],
    "why": "Answer the question first."
   },
   {
    "q": "After each piece of evidence you should...",
    "c": [
     "Explain how it proves your claim",
     "Add another quote right away",
     "Start a new topic"
    ],
    "why": "Explanation earns the points."
   },
   {
    "q": "Which is a strong claim for \"How does Maya feel about moving?\"",
    "c": [
     "Maya feels nervous about moving but hopeful by the end",
     "Maya moves",
     "This story is about Maya"
    ],
    "why": "It answers the question directly."
   },
   {
    "q": "Where should quotes come from?",
    "c": [
     "The passage",
     "Your memory",
     "Another book"
    ],
    "why": "Evidence must be from the text."
   }
  ]
 },
 "ss.geo": {
  "title": "Latitude and longitude",
  "big": "Latitude lines run east-west and measure north or south. Longitude lines run north-south and measure east or west. Together they give any place an exact address.",
  "words": [
   [
    "latitude",
    "lines that run east-west; measure north or south"
   ],
   [
    "longitude",
    "lines that run pole to pole; measure east or west"
   ],
   [
    "hemisphere",
    "half of Earth"
   ]
  ],
  "ways": [
   {
    "name": "Ladder",
    "icon": "🪜",
    "text": "LATitude sounds like LADDER: the rungs go side to side and you climb north or south.",
    "art": "<svg width=\"240\" height=\"140\" viewBox=\"0 0 240 140\"><circle cx=\"120\" cy=\"70\" r=\"60\" fill=\"#1b3043\" stroke=\"#a8bccf\" stroke-width=\"2\"/><line x1=\"60\" y1=\"70\" x2=\"180\" y2=\"70\" stroke=\"#ffc83d\" stroke-width=\"3\"/><ellipse cx=\"120\" cy=\"70\" rx=\"58\" ry=\"30\" fill=\"none\" stroke=\"#a8bccf\" stroke-width=\"1\"/><line x1=\"120\" y1=\"10\" x2=\"120\" y2=\"130\" stroke=\"#5fd17a\" stroke-width=\"3\"/><text x=\"190\" y=\"74\" fill=\"#ffc83d\" font-size=\"12\">Equator 0°</text><text x=\"126\" y=\"138\" fill=\"#5fd17a\" font-size=\"12\">Prime Meridian 0°</text></svg>"
   },
   {
    "name": "LONGitude is long",
    "icon": "🌐",
    "text": "Longitude lines are long, running pole to pole, and they all meet at the poles."
   },
   {
    "name": "Starting lines",
    "icon": "🏁",
    "text": "The Equator is 0° latitude. The Prime Meridian (through London) is 0° longitude."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Mixing up the order. Latitude (N/S) comes first."
   }
  ],
  "example": {
   "q": "Houston is about 30°N, 95°W.",
   "steps": [
    "30°N: 30 degrees north of the Equator.",
    "95°W: 95 degrees west of the Prime Meridian."
   ],
   "answer": "So it is in the Northern and Western Hemispheres."
  },
  "why": {
   "now": "Map skills come up in every Social Studies 6 unit, including World Tour.",
   "later": "World geography in high school, and earth science maps.",
   "life": "GPS, flights, weather radar, and finding a spot on any map."
  },
  "check": [
   {
    "q": "0° latitude is the...",
    "c": [
     "Equator",
     "Prime Meridian",
     "North Pole"
    ],
    "why": "Latitude starts at the Equator."
   },
   {
    "q": "Longitude measures...",
    "c": [
     "East or west",
     "North or south",
     "Height"
    ],
    "why": "Distance from the Prime Meridian."
   },
   {
    "q": "Houston (30°N, 95°W) is in which hemispheres?",
    "c": [
     "Northern and Western",
     "Southern and Eastern",
     "Northern and Eastern"
    ],
    "why": "N means north of the Equator, W means west of the Prime Meridian."
   },
   {
    "q": "Latitude lines measure distance...",
    "c": [
     "North or south of the Equator",
     "East or west of London",
     "Above sea level"
    ],
    "why": "Latitude = ladder rungs, north and south."
   },
   {
    "q": "Lines of longitude meet at the...",
    "c": [
     "North and South Poles",
     "Equator",
     "Prime Meridian only"
    ],
    "why": "They run pole to pole."
   },
   {
    "q": "A place at 40°S is in the...",
    "c": [
     "Southern Hemisphere",
     "Northern Hemisphere",
     "Eastern Hemisphere only"
    ],
    "why": "S means south of the Equator."
   }
  ]
 },
 "ss.econ": {
  "title": "Economic systems",
  "big": "Every society answers three questions: what to make, how to make it, and who gets it. Who answers them decides the system.",
  "words": [
   [
    "economy",
    "how a society makes, trades and uses goods"
   ],
   [
    "command",
    "government decides"
   ],
   [
    "market",
    "buyers and sellers decide"
   ]
  ],
  "ways": [
   {
    "name": "Who decides?",
    "icon": "🙋",
    "text": "Tradition decides = traditional. Government decides = command. Buyers and sellers decide = market. A blend = mixed.",
    "art": "<table><tr><th>Who decides?</th><th>Economy</th></tr><tr><td>Tradition</td><td>Traditional</td></tr><tr><td>Government</td><td>Command</td></tr><tr><td>Buyers and sellers</td><td>Market</td></tr><tr><td>A blend</td><td>Mixed</td></tr></table>"
   },
   {
    "name": "Lemonade stand",
    "icon": "🍋",
    "text": "In a market economy you choose the price and customers choose whether to buy. In a command economy the government sets the price."
   },
   {
    "name": "Real world",
    "icon": "🌎",
    "text": "Almost every country is mixed. The U.S. and Canada lean market; North Korea leans command."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking the U.S. is a pure market economy. It is mixed (roads, schools and rules come from government)."
   }
  ],
  "example": {
   "q": "A village farms the way their grandparents did and shares the harvest.",
   "steps": [
    "Ask the key question: who decides what to make and who gets it?",
    "Here, custom and tradition decide, not a government or buyers and sellers."
   ],
   "answer": "System: traditional economy."
  },
  "why": {
   "now": "Economic systems are part of every region she studies this year.",
   "later": "Economics class in high school and U.S. history.",
   "life": "Prices, jobs, taxes, and running any business she starts."
  },
  "check": [
   {
    "q": "Government decides prices and production:",
    "c": [
     "Command",
     "Market",
     "Traditional"
    ],
    "why": "Command = central government control."
   },
   {
    "q": "The U.S. economy is best called...",
    "c": [
     "Mixed",
     "Command",
     "Traditional"
    ],
    "why": "Mostly market, with some government role."
   },
   {
    "q": "In a market economy, prices are set mostly by...",
    "c": [
     "Supply and demand",
     "The king",
     "Tradition"
    ],
    "why": "Buyers and sellers decide."
   },
   {
    "q": "In a traditional economy, decisions are based on...",
    "c": [
     "Customs and how it has always been done",
     "Government plans",
     "Prices"
    ],
    "why": "Tradition decides."
   },
   {
    "q": "Who decides what to make in a command economy?",
    "c": [
     "The government",
     "Shoppers",
     "Families by custom"
    ],
    "why": "Command = central control."
   },
   {
    "q": "A business raises prices because many people want its product. This is an example of...",
    "c": [
     "Supply and demand in a market economy",
     "A command economy",
     "A traditional economy"
    ],
    "why": "Buyers and sellers set prices."
   }
  ]
 },
 "ss.gov": {
  "title": "Types of government",
  "big": "Governments differ in who holds power and whether it is limited. Limited = rulers must follow laws; unlimited = they do not have to.",
  "words": [
   [
    "democracy",
    "the people rule"
   ],
   [
    "monarchy",
    "a king or queen rules"
   ],
   [
    "limited government",
    "leaders must follow the law"
   ]
  ],
  "ways": [
   {
    "name": "How many rule?",
    "icon": "🙋",
    "text": "One person: autocracy (monarchy, dictatorship). A few: oligarchy. The people: democracy.",
    "art": "<table><tr><th>Who rules?</th><th>Type</th></tr><tr><td>One person</td><td>Monarchy, dictatorship</td></tr><tr><td>A few</td><td>Oligarchy</td></tr><tr><td>The people</td><td>Democracy</td></tr></table>"
   },
   {
    "name": "Direct vs representative",
    "icon": "🗳️",
    "text": "Direct democracy: everyone votes on every law. Representative: you elect people to vote for you (the U.S.)."
   },
   {
    "name": "Limited vs unlimited",
    "icon": "📜",
    "text": "A constitution and courts that can say \"no\" to leaders = limited. No checks = unlimited."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking every monarchy is unlimited. Many are constitutional."
   }
  ],
  "example": {
   "q": "A king whose power is limited by a parliament and a constitution.",
   "steps": [
    "How many rule? One person: a monarch.",
    "Is the power limited? Yes, by a parliament and a constitution."
   ],
   "answer": "A limited monarchy is a constitutional monarchy (like the U.K. or Canada)."
  },
  "why": {
   "now": "Government types come with every region in Social Studies 6.",
   "later": "U.S. government in high school and voting at 18.",
   "life": "Knowing your rights, voting, and following world news."
  },
  "check": [
   {
    "q": "Citizens elect people to make laws for them:",
    "c": [
     "Representative democracy",
     "Direct democracy",
     "Dictatorship"
    ],
    "why": "Representatives act for the people."
   },
   {
    "q": "Canada is a...",
    "c": [
     "Constitutional monarchy",
     "Dictatorship",
     "Oligarchy"
    ],
    "why": "Its monarch is limited by a constitution and parliament."
   },
   {
    "q": "A ruler with no limits on power leads a...",
    "c": [
     "Unlimited government",
     "Limited government",
     "Direct democracy"
    ],
    "why": "No laws or courts can stop them."
   },
   {
    "q": "In a direct democracy, citizens...",
    "c": [
     "Vote on laws themselves",
     "Elect a king",
     "Have no vote"
    ],
    "why": "Direct = everyone votes on each law."
   },
   {
    "q": "A dictatorship is usually...",
    "c": [
     "Unlimited government",
     "Limited government",
     "Direct democracy"
    ],
    "why": "One ruler with no checks."
   },
   {
    "q": "A constitution limits government by...",
    "c": [
     "Setting rules leaders must follow",
     "Choosing the king",
     "Ending all laws"
    ],
    "why": "Leaders must follow the written rules."
   }
  ]
 },
 "ss.usc": {
  "title": "The United States and Canada",
  "big": "Two big neighbors with a lot in common (history, trade, landforms) and some key differences (government, language, population).",
  "words": [
   [
    "federal",
    "power shared between national and state or province governments"
   ],
   [
    "parliament",
    "Canada's law-making body"
   ],
   [
    "province",
    "like a state, in Canada"
   ]
  ],
  "ways": [
   {
    "name": "Same and different",
    "icon": "🔀",
    "text": "Both: former British colonies, federal systems, market-leaning mixed economies. Different: Canada has a parliament and a monarch; Canada is bilingual (English and French).",
    "art": "<table><tr><th></th><th>U.S.</th><th>Canada</th></tr><tr><td>British colony</td><td>Yes</td><td>Yes</td></tr><tr><td>Leader</td><td>President</td><td>Prime minister</td></tr><tr><td>Languages</td><td>English (Spanish common)</td><td>English and French</td></tr><tr><td>Economy</td><td>Mixed, market-leaning</td><td>Mixed, market-leaning</td></tr></table>"
   },
   {
    "name": "Map it",
    "icon": "🗺️",
    "text": "Shared landforms run across both: the Rockies, Great Plains, Great Lakes and Canadian Shield."
   },
   {
    "name": "Population",
    "icon": "👥",
    "text": "Canada is bigger in land but has about one-eighth as many people. Most Canadians live near the U.S. border where it is warmer."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Assuming Canada has a president. It has a prime minister."
   }
  ],
  "example": {
   "q": "Why do most Canadians live in the south?",
   "steps": [
    "The north is very cold, with permafrost.",
    "The south has milder weather, farmland and trade with the U.S."
   ],
   "answer": "So cities cluster near the border."
  },
  "why": {
   "now": "Her class just finished the U.S. and Canada unit (Unit 6), so this is fresh review.",
   "later": "U.S. history in 8th grade and world history.",
   "life": "Trade, travel and the news. The two countries are each other's biggest trading partners."
  },
  "check": [
   {
    "q": "Canada's leader of government is the...",
    "c": [
     "Prime minister",
     "President",
     "Governor"
    ],
    "why": "Parliamentary system."
   },
   {
    "q": "Canada's two official languages are...",
    "c": [
     "English and French",
     "English and Spanish",
     "French and Spanish"
    ],
    "why": "From its British and French history."
   },
   {
    "q": "The Great Lakes are shared by...",
    "c": [
     "The U.S. and Canada",
     "Mexico and the U.S.",
     "Canada only"
    ],
    "why": "They sit on the border."
   },
   {
    "q": "The U.S. and Canada both have...",
    "c": [
     "Federal systems with states or provinces",
     "The same leader",
     "Only one official language"
    ],
    "why": "Power is shared between national and local governments."
   },
   {
    "q": "Most Canadians live...",
    "c": [
     "Near the U.S. border",
     "Near the Arctic",
     "In the Rocky Mountains"
    ],
    "why": "The south has a milder climate and more farmland."
   },
   {
    "q": "Canada's head of state is a monarch, so Canada is a...",
    "c": [
     "Constitutional monarchy",
     "Direct democracy",
     "Dictatorship"
    ],
    "why": "A limited monarch plus a parliament."
   }
  ]
 },
 "ss.lat": {
  "title": "Latin America",
  "big": "Latin America is Mexico, Central America, the Caribbean and South America, shaped by Indigenous empires, Spanish and Portuguese colonization, and huge landforms.",
  "words": [
   [
    "colony",
    "land ruled by a faraway country"
   ],
   [
    "Andes",
    "long mountain range in South America"
   ],
   [
    "Amazon",
    "largest rainforest, in Brazil and nearby"
   ]
  ],
  "ways": [
   {
    "name": "Languages tell history",
    "icon": "🗣️",
    "text": "Most speak Spanish. Brazil speaks Portuguese because Portugal colonized it."
   },
   {
    "name": "Big landforms",
    "icon": "🏔️",
    "text": "The Andes (longest mountain range on land), the Amazon (largest rainforest) and the Amazon River.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Mexico</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Central America</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Caribbean</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">South America</span></div>"
   },
   {
    "name": "Ancient civilizations",
    "icon": "🏛️",
    "text": "Maya and Aztec in Mexico and Central America; Inca in the Andes."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking Latin America is one country or that everyone speaks Spanish."
   }
  ],
  "example": {
   "q": "Why do Brazilians speak Portuguese?",
   "steps": [
    "A 1494 treaty split the Americas between Spain and Portugal.",
    "Brazil fell on Portugal's side."
   ],
   "answer": "So Portuguese became the language."
  },
  "why": {
   "now": "Latin America is the next Social Studies 6 unit.",
   "later": "World history, Spanish class and Texas history.",
   "life": "Texas culture, food, music and travel all connect to Latin America."
  },
  "check": [
   {
    "q": "The Inca empire was in the...",
    "c": [
     "Andes Mountains",
     "Sahara",
     "Alps"
    ],
    "why": "Centered in Peru."
   },
   {
    "q": "Brazil's main language is...",
    "c": [
     "Portuguese",
     "Spanish",
     "French"
    ],
    "why": "Portugal colonized Brazil."
   },
   {
    "q": "The longest mountain range on land is the...",
    "c": [
     "Andes",
     "Rockies",
     "Alps"
    ],
    "why": "It runs down the west side of South America."
   },
   {
    "q": "Which three areas make up Latin America with South America?",
    "c": [
     "Mexico, Central America and the Caribbean",
     "Canada, Mexico and Alaska",
     "Spain, Portugal and Mexico"
    ],
    "why": "Latin America runs from Mexico south."
   },
   {
    "q": "The Aztec empire was in present-day...",
    "c": [
     "Mexico",
     "Peru",
     "Brazil"
    ],
    "why": "Its capital was Tenochtitlan."
   },
   {
    "q": "Most of Latin America speaks Spanish because...",
    "c": [
     "Spain colonized most of it",
     "It is near Spain",
     "People chose it in 1900"
    ],
    "why": "Language follows colonization."
   }
  ]
 },
 "s6.6": {
  "title": "Matter: what stuff is made of",
  "big": "Elements are one kind of atom. Compounds are elements chemically joined. Mixtures are just mixed and can be separated.",
  "words": [
   [
    "element",
    "one kind of atom"
   ],
   [
    "compound",
    "elements chemically joined"
   ],
   [
    "density",
    "mass ÷ volume: how packed it is"
   ]
  ],
  "ways": [
   {
    "name": "LEGO",
    "icon": "🧱",
    "text": "An element is one color of brick. A compound is bricks snapped together into a new piece. A mixture is bricks tossed in a bin.",
    "art": "<table><tr><th></th><th>LEGO</th><th>Example</th></tr><tr><td>Element</td><td>One kind of brick</td><td>Gold, oxygen</td></tr><tr><td>Compound</td><td>Bricks snapped together</td><td>Water, salt</td></tr><tr><td>Mixture</td><td>Bricks in a bin</td><td>Trail mix, salt water</td></tr></table>"
   },
   {
    "name": "Density = how packed",
    "icon": "🧊",
    "text": "Density = mass ÷ volume. Less dense floats on more dense: oil floats on water."
   },
   {
    "name": "New substance?",
    "icon": "🧪",
    "text": "Chemical change makes something new: gas, color change, heat or light, a precipitate. Physical change (melting, cutting) keeps the same stuff."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Calling melting ice a chemical change. It is still water, so it is physical."
   }
  ],
  "example": {
   "q": "A block has mass 30 g and volume 10 cm³. Does it float in water (1 g/cm³)?",
   "steps": [
    "Density = 30 ÷ 10 = 3 g/cm³.",
    "3 is more than 1."
   ],
   "answer": "It sinks."
  },
  "why": {
   "now": "Matter was the first science unit, so this is review for the Fall Final and the 8th-grade science STAAR.",
   "later": "Chemistry in 8th grade and high school.",
   "life": "Cooking, cleaning products, medicine, and why ships float."
  },
  "check": [
   {
    "q": "Salt water is a...",
    "c": [
     "Mixture",
     "Element",
     "Compound"
    ],
    "why": "You can separate it by evaporating the water."
   },
   {
    "q": "Which shows a chemical change?",
    "c": [
     "Bubbles of a new gas form",
     "Ice melts",
     "Paper is cut"
    ],
    "why": "A new substance was made."
   },
   {
    "q": "Oil floats on water because oil is...",
    "c": [
     "Less dense",
     "More dense",
     "Heavier"
    ],
    "why": "Less dense floats on more dense."
   },
   {
    "q": "An object has mass 20 g and volume 40 cm³. Its density is...",
    "c": [
     "0.5 g/cm³",
     "2 g/cm³",
     "60 g/cm³"
    ],
    "why": "Density = mass ÷ volume = 20 ÷ 40."
   },
   {
    "q": "Oxygen (O) is an...",
    "c": [
     "Element",
     "Compound",
     "Mixture"
    ],
    "why": "One kind of atom."
   },
   {
    "q": "Which is a physical change?",
    "c": [
     "Water boiling",
     "Wood burning",
     "Iron rusting"
    ],
    "why": "Steam is still water."
   }
  ]
 },
 "s6.7": {
  "title": "Forces and motion",
  "big": "Forces are pushes or pulls. Add them up (net force). Balanced = no change in motion. Unbalanced = speeds up, slows down or turns.",
  "words": [
   [
    "force",
    "a push or pull, measured in newtons (N)"
   ],
   [
    "net force",
    "all the forces added up"
   ],
   [
    "balanced",
    "net force is zero"
   ]
  ],
  "ways": [
   {
    "name": "Tug of war",
    "icon": "🪢",
    "text": "10 N left vs 10 N right: balanced, nobody moves. 15 N vs 10 N: net 5 N toward the stronger team."
   },
   {
    "name": "Arrows",
    "icon": "➡️",
    "text": "Draw arrows for each force. Same direction: add. Opposite: subtract. The leftover is the net force.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">20 N →</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">← 5 N</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">= 15 N →</span></div>"
   },
   {
    "name": "Newton's third law",
    "icon": "🚀",
    "text": "Every push has an equal push back. You push the wall, the wall pushes you. A rocket pushes gas down, gas pushes the rocket up."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking action-reaction forces cancel. They act on different objects, so they do not."
   }
  ],
  "example": {
   "q": "A box is pushed right with 20 N and friction pulls left with 5 N.",
   "steps": [
    "Opposite directions: subtract.",
    "20 − 5 = 15 N."
   ],
   "answer": "Net force: 15 N to the right, so it speeds up."
  },
  "why": {
   "now": "Forces were Unit 4 in October, so this is review. It comes back on the 8th-grade science STAAR.",
   "later": "Physics in 8th grade and high school.",
   "life": "Sports, seat belts, and how stage rigging lifts performers safely."
  },
  "check": [
   {
    "q": "Balanced forces cause...",
    "c": [
     "No change in motion",
     "Speeding up",
     "Turning"
    ],
    "why": "Net force is zero."
   },
   {
    "q": "8 N right and 3 N left. Net force?",
    "c": [
     "5 N right",
     "11 N right",
     "5 N left"
    ],
    "why": "Opposite forces subtract."
   },
   {
    "q": "You push a wall. The wall...",
    "c": [
     "Pushes back on you equally",
     "Does nothing",
     "Pulls you in"
    ],
    "why": "Newton's third law: equal and opposite."
   },
   {
    "q": "A ball rolls to a stop on grass. Which force slows it?",
    "c": [
     "Friction",
     "Magnetism",
     "Thrust"
    ],
    "why": "Friction acts against motion."
   },
   {
    "q": "Two teams pull with 50 N each in opposite directions. The rope...",
    "c": [
     "Does not move",
     "Moves left",
     "Moves right"
    ],
    "why": "Balanced forces: net force 0."
   },
   {
    "q": "When a swimmer pushes the wall backward, the wall...",
    "c": [
     "Pushes the swimmer forward",
     "Does nothing",
     "Pulls the swimmer back"
    ],
    "why": "Equal and opposite forces."
   }
  ]
 },
 "s6.8": {
  "title": "Energy: stored and moving",
  "big": "Energy is never made or destroyed. It changes form: stored (potential) becomes motion (kinetic) and back.",
  "words": [
   [
    "potential energy",
    "stored energy"
   ],
   [
    "kinetic energy",
    "energy of motion"
   ],
   [
    "conservation",
    "the total never changes"
   ]
  ],
  "ways": [
   {
    "name": "Roller coaster",
    "icon": "🎢",
    "text": "At the top: most potential energy. Racing down: it turns into kinetic. The total stays the same (some becomes heat and sound)."
   },
   {
    "name": "Follow the energy",
    "icon": "🔦",
    "text": "Flashlight: chemical (battery) → electrical → light and heat. Write the chain with arrows.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Chemical (battery)</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Electrical</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Light + heat</span></div>"
   },
   {
    "name": "Circuits",
    "icon": "💡",
    "text": "A closed loop lets electricity flow. Open the switch and the loop breaks, so the bulb goes out."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Saying energy is \"used up\". It just changes into forms we cannot use as easily, like heat."
   }
  ],
  "example": {
   "q": "A ball is held up high, then dropped.",
   "steps": [
    "Held up: gravitational potential energy.",
    "Falling: potential turns into kinetic."
   ],
   "answer": "Hits the ground: kinetic becomes sound and heat."
  },
  "why": {
   "now": "Unit 5 Energy is in class right now, and it is on the Dec 18 Fall Final.",
   "later": "Energy comes back in 8th grade science, physics and chemistry.",
   "life": "Electric bills, batteries, solar panels and stage lights."
  },
  "check": [
   {
    "q": "A stretched rubber band has...",
    "c": [
     "Elastic potential energy",
     "Only kinetic energy",
     "No energy"
    ],
    "why": "Stored by stretching."
   },
   {
    "q": "Energy in a closed system...",
    "c": [
     "Stays the same total",
     "Disappears",
     "Doubles"
    ],
    "why": "Conservation of energy."
   },
   {
    "q": "A coaster at the top of the hill has the most...",
    "c": [
     "Potential energy",
     "Kinetic energy",
     "Sound energy"
    ],
    "why": "Highest point = most stored energy."
   },
   {
    "q": "A moving car has...",
    "c": [
     "Kinetic energy",
     "Only potential energy",
     "No energy"
    ],
    "why": "Moving = kinetic."
   },
   {
    "q": "In a toaster, electrical energy changes mostly to...",
    "c": [
     "Thermal energy",
     "Sound energy",
     "Chemical energy"
    ],
    "why": "It heats the bread."
   },
   {
    "q": "A bulb won't light because the switch is open. The circuit is...",
    "c": [
     "Open (broken loop)",
     "Closed",
     "Overloaded"
    ],
    "why": "Electricity needs a complete loop."
   }
  ]
 },
 "s6.8c": {
  "title": "Waves",
  "big": "Waves carry energy, not matter. Transverse waves wiggle sideways to the direction they travel. Longitudinal waves squeeze and stretch along it.",
  "words": [
   [
    "transverse",
    "moves at a right angle to the wave"
   ],
   [
    "longitudinal",
    "squeezes and stretches along the wave"
   ],
   [
    "amplitude",
    "how tall the wave is"
   ]
  ],
  "ways": [
   {
    "name": "Rope and spring",
    "icon": "〰️",
    "text": "Shake a rope up and down: transverse. Push a Slinky in and out: longitudinal (sound works like this).",
    "art": "<svg width=\"320\" height=\"110\" viewBox=\"0 0 320 110\"><path d=\"M10 35 Q40 5 70 35 T130 35 T190 35 T250 35 T310 35\" fill=\"none\" stroke=\"#ffc83d\" stroke-width=\"3\"/><text x=\"160\" y=\"62\" fill=\"#eef4fb\" font-size=\"13\" text-anchor=\"middle\">transverse (rope)</text><g stroke=\"#5fd17a\" stroke-width=\"3\"><line x1=\"14\" y1=\"74\" x2=\"14\" y2=\"94\"/><line x1=\"20\" y1=\"74\" x2=\"20\" y2=\"94\"/><line x1=\"26\" y1=\"74\" x2=\"26\" y2=\"94\"/><line x1=\"32\" y1=\"74\" x2=\"32\" y2=\"94\"/><line x1=\"60\" y1=\"74\" x2=\"60\" y2=\"94\"/><line x1=\"90\" y1=\"74\" x2=\"90\" y2=\"94\"/><line x1=\"104\" y1=\"74\" x2=\"104\" y2=\"94\"/><line x1=\"110\" y1=\"74\" x2=\"110\" y2=\"94\"/><line x1=\"116\" y1=\"74\" x2=\"116\" y2=\"94\"/><line x1=\"122\" y1=\"74\" x2=\"122\" y2=\"94\"/><line x1=\"150\" y1=\"74\" x2=\"150\" y2=\"94\"/><line x1=\"180\" y1=\"74\" x2=\"180\" y2=\"94\"/><line x1=\"194\" y1=\"74\" x2=\"194\" y2=\"94\"/><line x1=\"200\" y1=\"74\" x2=\"200\" y2=\"94\"/><line x1=\"206\" y1=\"74\" x2=\"206\" y2=\"94\"/><line x1=\"212\" y1=\"74\" x2=\"212\" y2=\"94\"/><line x1=\"240\" y1=\"74\" x2=\"240\" y2=\"94\"/><line x1=\"270\" y1=\"74\" x2=\"270\" y2=\"94\"/><line x1=\"284\" y1=\"74\" x2=\"284\" y2=\"94\"/><line x1=\"290\" y1=\"74\" x2=\"290\" y2=\"94\"/><line x1=\"296\" y1=\"74\" x2=\"296\" y2=\"94\"/></g><text x=\"160\" y=\"108\" fill=\"#eef4fb\" font-size=\"13\" text-anchor=\"middle\">longitudinal (Slinky, sound)</text></svg>"
   },
   {
    "name": "Stadium wave",
    "icon": "🏟️",
    "text": "People stand and sit in place, but the wave travels around the stadium. The energy moves, the people do not."
   },
   {
    "name": "Amplitude vs frequency",
    "icon": "🔊",
    "text": "Amplitude = how tall (louder or brighter, more energy). Frequency = how many per second (higher pitch)."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking sound can travel through space. Sound needs a medium; light does not."
   }
  ],
  "example": {
   "q": "A singer hits a higher note, just as loud.",
   "steps": [
    "Higher note = higher pitch.",
    "Higher pitch = higher frequency."
   ],
   "answer": "Same loudness = same amplitude."
  },
  "why": {
   "now": "Waves are in class this week (wave quiz Dec 4) and on the Fall Final.",
   "later": "Light and sound in 8th grade and physics.",
   "life": "Music, microphones, phones, Wi-Fi and ultrasound."
  },
  "check": [
   {
    "q": "Sound is a ___ wave.",
    "c": [
     "Longitudinal",
     "Transverse",
     "Light"
    ],
    "why": "Compressions moving through air."
   },
   {
    "q": "Bigger amplitude means...",
    "c": [
     "More energy",
     "Higher pitch",
     "Less energy"
    ],
    "why": "Taller wave, more energy."
   },
   {
    "q": "Which wave can travel through empty space?",
    "c": [
     "Light",
     "Sound",
     "Ocean waves"
    ],
    "why": "Light needs no medium."
   },
   {
    "q": "Wavelength is the distance...",
    "c": [
     "From one crest to the next crest",
     "From crest to trough height",
     "A wave travels in a second"
    ],
    "why": "One full wave."
   },
   {
    "q": "A shaken rope makes a ___ wave.",
    "c": [
     "Transverse",
     "Longitudinal",
     "Sound"
    ],
    "why": "The rope moves up and down, the wave moves forward."
   },
   {
    "q": "A louder sound has a bigger...",
    "c": [
     "Amplitude",
     "Frequency",
     "Medium"
    ],
    "why": "Amplitude = loudness and energy."
   }
  ]
 },
 "s6.10": {
  "title": "Earth: spheres, layers and rocks",
  "big": "Earth has four systems that interact: geosphere (rock), hydrosphere (water), atmosphere (air) and biosphere (life). Inside are crust, mantle, outer core and inner core. Rocks keep recycling.",
  "words": [
   [
    "geosphere",
    "the rocky part of Earth"
   ],
   [
    "hydrosphere",
    "all of Earth's water"
   ],
   [
    "mantle",
    "the thick layer under the crust"
   ]
  ],
  "ways": [
   {
    "name": "Peach",
    "icon": "🍑",
    "text": "Skin = crust (thin). Fruit = mantle (thick). Pit = core."
   },
   {
    "name": "Four spheres in one scene",
    "icon": "🌍",
    "text": "A tree (bio) grows in soil (geo), drinks rain (hydro) and breathes air (atmo). Any event touches more than one sphere."
   },
   {
    "name": "Rock cycle",
    "icon": "🪨",
    "text": "Melt + cool = igneous. Weather, deposit, press = sedimentary. Heat + pressure = metamorphic. Any rock can become any other.",
    "art": "<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;font-size:18px\"><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Igneous</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Sedimentary</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Metamorphic</span><b style=\"color:#ffc83d\">→</b><span style=\"background:#0b141c;border-radius:10px;padding:6px 10px\">Igneous</span></div>"
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking the rock cycle goes in one fixed order. It has many paths."
   }
  ],
  "example": {
   "q": "A volcano erupts.",
   "steps": [
    "Geosphere: lava and new rock.",
    "Atmosphere: ash and gas in the air.",
    "Biosphere: plants and animals affected."
   ],
   "answer": "Hydrosphere: ash in rivers."
  },
  "why": {
   "now": "Geosphere is the next science unit (Jan 5 to 22).",
   "later": "Earth science in 8th grade and high school.",
   "life": "Earthquakes, volcanoes, soil for farming, and where building stone comes from."
  },
  "check": [
   {
    "q": "The thickest layer of Earth is the...",
    "c": [
     "Mantle",
     "Crust",
     "Inner core"
    ],
    "why": "Like the fruit of a peach."
   },
   {
    "q": "Rock formed from cooled lava is...",
    "c": [
     "Igneous",
     "Sedimentary",
     "Metamorphic"
    ],
    "why": "Igneous means \"from fire\"."
   },
   {
    "q": "Heat and pressure change a rock into...",
    "c": [
     "Metamorphic rock",
     "Igneous rock",
     "Lava"
    ],
    "why": "Meta = change."
   },
   {
    "q": "The outermost layer of Earth is the...",
    "c": [
     "Crust",
     "Mantle",
     "Core"
    ],
    "why": "The thin skin of the peach."
   },
   {
    "q": "Rock made from layers of pressed sand and mud is...",
    "c": [
     "Sedimentary",
     "Igneous",
     "Metamorphic"
    ],
    "why": "Sediments pressed together."
   },
   {
    "q": "Rain falling on a mountain shows which two spheres interacting?",
    "c": [
     "Hydrosphere and geosphere",
     "Biosphere and atmosphere only",
     "None"
    ],
    "why": "Water (hydro) meets rock (geo)."
   }
  ]
 },
 "s6.9": {
  "title": "Sun, Earth and Moon",
  "big": "Seasons come from Earth's tilt, not its distance from the Sun. Tides come from the Moon's (and Sun's) gravity.",
  "words": [
   [
    "tilt",
    "Earth leans 23.5° on its axis"
   ],
   [
    "spring tide",
    "extra big tides when Sun, Earth and Moon line up"
   ],
   [
    "neap tide",
    "smaller tides at quarter moons"
   ]
  ],
  "ways": [
   {
    "name": "Flashlight",
    "icon": "🔦",
    "text": "Shine a flashlight straight down: small bright spot (summer). Tilt it: spread-out dim spot (winter). The tilt changes how direct the sunlight is."
   },
   {
    "name": "Lined up = big tides",
    "icon": "🌊",
    "text": "Sun, Earth and Moon in a line (new and full moon): spring tides, extra high and low. At right angles (quarter moons): neap tides, smaller.",
    "art": "<table><tr><th>Sun, Earth, Moon</th><th>Tide</th></tr><tr><td>Lined up (new or full moon)</td><td>Spring tide: biggest</td></tr><tr><td>Right angle (quarter moon)</td><td>Neap tide: smallest</td></tr></table>"
   },
   {
    "name": "Opposite hemispheres",
    "icon": "🌍",
    "text": "When it is summer in Texas, it is winter in Argentina, because the tilt points the other half away."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Saying summer happens because Earth is closer to the Sun. Earth is actually closest in January."
   }
  ],
  "example": {
   "q": "Why is it summer in June in Texas?",
   "steps": [
    "The Northern Hemisphere tilts toward the Sun.",
    "Sunlight hits more directly and days are longer."
   ],
   "answer": "So it is warmer."
  },
  "why": {
   "now": "Earth, Sun and Moon is the science unit from Mar 24 to Apr 28.",
   "later": "Astronomy and earth science in high school.",
   "life": "Calendars, beach and fishing trips, and why days are long in summer."
  },
  "check": [
   {
    "q": "Seasons are caused by...",
    "c": [
     "Earth's tilt",
     "Distance from the Sun",
     "The Moon"
    ],
    "why": "Tilt changes how direct the sunlight is."
   },
   {
    "q": "Spring tides happen when...",
    "c": [
     "Sun, Earth and Moon line up",
     "The Moon is at a right angle",
     "It is spring"
    ],
    "why": "Their pulls add together."
   },
   {
    "q": "In June it is winter in...",
    "c": [
     "Argentina",
     "Texas",
     "Canada"
    ],
    "why": "The Southern Hemisphere tilts away from the Sun then."
   },
   {
    "q": "Earth is tilted about...",
    "c": [
     "23.5°",
     "90°",
     "0°"
    ],
    "why": "That tilt causes seasons."
   },
   {
    "q": "Neap tides happen when the Sun and Moon are...",
    "c": [
     "At a right angle to Earth",
     "Lined up",
     "On the same side of Earth"
    ],
    "why": "Their pulls partly cancel."
   },
   {
    "q": "Summer days are longer because...",
    "c": [
     "Your hemisphere tilts toward the Sun",
     "Earth is closest to the Sun",
     "The Moon is full"
    ],
    "why": "Tilt toward the Sun = more daylight."
   }
  ]
 },
 "s6.11": {
  "title": "Managing Earth's resources",
  "big": "Some resources renew (sun, wind, trees if replanted); some run out (oil, coal). Conserving and using them efficiently keeps air, water and soil healthy.",
  "words": [
   [
    "renewable",
    "replaced naturally, fast enough to use"
   ],
   [
    "nonrenewable",
    "takes millions of years to form"
   ],
   [
    "conservation",
    "using less and protecting resources"
   ]
  ],
  "ways": [
   {
    "name": "Bank account",
    "icon": "💵",
    "text": "Renewable resources are like an allowance that keeps coming. Nonrenewable is savings: spend it and it is gone.",
    "art": "<table><tr><th>Resource</th><th>Type</th></tr><tr><td>Sun, wind, water</td><td>Renewable</td></tr><tr><td>Trees (if replanted)</td><td>Renewable</td></tr><tr><td>Oil, coal, natural gas</td><td>Nonrenewable</td></tr></table>"
   },
   {
    "name": "Reduce, reuse, recycle",
    "icon": "♻️",
    "text": "Reduce is best (use less), then reuse, then recycle."
   },
   {
    "name": "Trade-offs",
    "icon": "⚖️",
    "text": "Every choice has costs and benefits. Wind power is clean but needs wind and land."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking recycling is the most important step. Using less comes first."
   }
  ],
  "example": {
   "q": "Is natural gas renewable?",
   "steps": [
    "It formed over millions of years.",
    "We use it much faster than it forms."
   ],
   "answer": "Nonrenewable."
  },
  "why": {
   "now": "Resources is the last big science unit (Apr 29 to May 12).",
   "later": "Environmental science and engineering in high school.",
   "life": "Energy bills, Texas water limits in summer, and green careers."
  },
  "check": [
   {
    "q": "Which is renewable?",
    "c": [
     "Wind",
     "Coal",
     "Oil"
    ],
    "why": "It keeps coming."
   },
   {
    "q": "The best first step to conserve is...",
    "c": [
     "Reduce",
     "Recycle",
     "Throw away"
    ],
    "why": "Using less saves the most."
   },
   {
    "q": "Turning off lights when you leave a room is...",
    "c": [
     "Conservation",
     "Pollution",
     "Recycling"
    ],
    "why": "Using less is conserving."
   },
   {
    "q": "Which is nonrenewable?",
    "c": [
     "Oil",
     "Sunlight",
     "Wind"
    ],
    "why": "It takes millions of years to form."
   },
   {
    "q": "Using a reusable water bottle is an example of...",
    "c": [
     "Reuse",
     "Pollution",
     "Mining"
    ],
    "why": "Using something again."
   },
   {
    "q": "A trade-off of building a dam for clean power is...",
    "c": [
     "It floods land and changes habitats",
     "It makes no electricity",
     "It uses coal"
    ],
    "why": "Every choice has costs and benefits."
   }
  ]
 },
 "s6.12": {
  "title": "Ecosystems",
  "big": "An ecosystem is living things (biotic) and nonliving things (abiotic) working together. Organisms relate in three main ways: both win, one wins and one is hurt, or one wins and the other is not affected.",
  "words": [
   [
    "biotic",
    "living or once living"
   ],
   [
    "abiotic",
    "never alive: sun, water, rocks"
   ],
   [
    "symbiosis",
    "two species living closely together"
   ]
  ],
  "ways": [
   {
    "name": "Cast and set",
    "icon": "🎭",
    "text": "Biotic = the cast (plants, animals, fungi, bacteria). Abiotic = the set (sunlight, water, soil, temperature)."
   },
   {
    "name": "Relationship scoreboard",
    "icon": "🏆",
    "text": "Mutualism +/+ (bee and flower). Parasitism +/− (tick and dog). Commensalism +/0 (barnacle on a whale).",
    "art": "<table><tr><th>Relationship</th><th>A</th><th>B</th><th>Example</th></tr><tr><td>Mutualism</td><td>+</td><td>+</td><td>Bee and flower</td></tr><tr><td>Parasitism</td><td>+</td><td>−</td><td>Tick and dog</td></tr><tr><td>Commensalism</td><td>+</td><td>0</td><td>Barnacle on a whale</td></tr></table>"
   },
   {
    "name": "Levels",
    "icon": "🪜",
    "text": "Organism → population (same species) → community (all species) → ecosystem (plus the nonliving parts)."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Calling dead leaves abiotic. They came from a living thing, so they count as biotic."
   }
  ],
  "example": {
   "q": "Clownfish hide in an anemone and keep it clean.",
   "steps": [
    "Clownfish: protected (+).",
    "Anemone: cleaned (+)."
   ],
   "answer": "Both benefit: mutualism."
  },
  "why": {
   "now": "Ecosystems is the science unit from Feb 16 to Mar 23.",
   "later": "Biology in high school.",
   "life": "Gardens, pets, parks and protecting animals."
  },
  "check": [
   {
    "q": "Sunlight is...",
    "c": [
     "Abiotic",
     "Biotic",
     "A population"
    ],
    "why": "It is not alive."
   },
   {
    "q": "A tick feeding on a dog is...",
    "c": [
     "Parasitism",
     "Mutualism",
     "Commensalism"
    ],
    "why": "The tick wins, the dog is harmed."
   },
   {
    "q": "All the deer in one forest make a...",
    "c": [
     "Population",
     "Community",
     "Ecosystem"
    ],
    "why": "Same species in one place = population."
   },
   {
    "q": "A bird builds a nest in a tree; the tree is unaffected. This is...",
    "c": [
     "Commensalism",
     "Mutualism",
     "Parasitism"
    ],
    "why": "One benefits, the other is not helped or hurt."
   },
   {
    "q": "All the living things in a pond make up a...",
    "c": [
     "Community",
     "Population",
     "Habitat only"
    ],
    "why": "All species together = community."
   },
   {
    "q": "Which is biotic?",
    "c": [
     "A fallen log",
     "Sunlight",
     "A rock"
    ],
    "why": "It came from a living tree."
   }
  ]
 },
 "s6.13": {
  "title": "Cells and organisms",
  "big": "All living things are made of cells, cells are the basic unit of life, and new cells come from existing cells. Cells with a nucleus are eukaryotic; without one, prokaryotic.",
  "words": [
   [
    "cell",
    "the smallest unit of life"
   ],
   [
    "nucleus",
    "the control center with DNA"
   ],
   [
    "autotroph",
    "makes its own food"
   ]
  ],
  "ways": [
   {
    "name": "Theater building",
    "icon": "🎭",
    "text": "The nucleus is the director's office (DNA instructions). The cell membrane is the stage door (decides what comes in and out)."
   },
   {
    "name": "Pro = no",
    "icon": "🔬",
    "text": "PROkaryote: NO nucleus (bacteria). EUkaryote: has a nucleus (\"eu\" sounds like \"do\": do have one).",
    "art": "<table><tr><th></th><th>Nucleus?</th><th>Examples</th></tr><tr><td>Prokaryote</td><td>No</td><td>Bacteria</td></tr><tr><td>Eukaryote</td><td>Yes</td><td>Plants, animals, fungi</td></tr></table>"
   },
   {
    "name": "Food makers",
    "icon": "🌱",
    "text": "Autotrophs make their own food (plants, by photosynthesis). Heterotrophs eat other things (animals, fungi)."
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Thinking fungi are plants. They cannot make their own food."
   }
  ],
  "example": {
   "q": "A mushroom: autotroph or heterotroph?",
   "steps": [
    "It has no chlorophyll and cannot photosynthesize.",
    "It absorbs food from dead material."
   ],
   "answer": "Heterotroph."
  },
  "why": {
   "now": "Organisms and cells is the science unit from Jan 25 to Feb 12.",
   "later": "Life science in 7th grade and biology in high school.",
   "life": "Germs and health, how medicine and vaccines work, and food science."
  },
  "check": [
   {
    "q": "Bacteria are...",
    "c": [
     "Prokaryotes",
     "Eukaryotes",
     "Not living"
    ],
    "why": "No nucleus."
   },
   {
    "q": "Plants are...",
    "c": [
     "Autotrophs",
     "Heterotrophs",
     "Prokaryotes"
    ],
    "why": "They make food from sunlight."
   },
   {
    "q": "Cell theory says new cells come from...",
    "c": [
     "Existing cells",
     "Air",
     "Nothing"
    ],
    "why": "Cells divide to make new cells."
   },
   {
    "q": "Which has a nucleus?",
    "c": [
     "A plant cell",
     "A bacterium",
     "No cells"
    ],
    "why": "Plant cells are eukaryotic."
   },
   {
    "q": "An animal that eats plants is a...",
    "c": [
     "Heterotroph",
     "Autotroph",
     "Prokaryote"
    ],
    "why": "It gets food by eating."
   },
   {
    "q": "The basic unit of life is the...",
    "c": [
     "Cell",
     "Atom",
     "Organ"
    ],
    "why": "Cell theory."
   }
  ]
 },
 "s6.lab": {
  "title": "Thinking like a scientist",
  "big": "A fair test changes one thing (independent variable), measures one thing (dependent variable) and keeps everything else the same.",
  "words": [
   [
    "independent variable",
    "what you change"
   ],
   [
    "dependent variable",
    "what you measure"
   ],
   [
    "control",
    "what stays the same"
   ]
  ],
  "ways": [
   {
    "name": "I change, it responds",
    "icon": "🎛️",
    "text": "Independent = what I change. Dependent = what depends on it (what I measure)."
   },
   {
    "name": "Hypothesis, theory, law",
    "icon": "📖",
    "text": "Hypothesis: a testable guess. Theory: a well-tested explanation of why. Law: a description of what always happens (often a formula)."
   },
   {
    "name": "Right tool",
    "icon": "🧰",
    "text": "Mass: balance (g). Volume: graduated cylinder (mL). Length: metric ruler (cm). Temperature: thermometer (°C).",
    "art": "<table><tr><th>Measure</th><th>Tool</th><th>Unit</th></tr><tr><td>Mass</td><td>Balance</td><td>g</td></tr><tr><td>Volume</td><td>Graduated cylinder</td><td>mL</td></tr><tr><td>Length</td><td>Metric ruler</td><td>cm</td></tr><tr><td>Temperature</td><td>Thermometer</td><td>°C</td></tr></table>"
   },
   {
    "name": "Watch out for this trap",
    "icon": "⚠️",
    "text": "Changing two things at once. Then you cannot tell which one caused the result."
   }
  ],
  "example": {
   "q": "Does more sunlight make plants grow taller?",
   "steps": [
    "Independent: hours of sunlight.",
    "Dependent: plant height."
   ],
   "answer": "Controlled: same water, soil, pot and plant type."
  },
  "why": {
   "now": "Lab skills are on every science test and in every lab this year.",
   "later": "Science fairs and every lab class through high school.",
   "life": "Testing which study method works best for you, fairly."
  },
  "check": [
   {
    "q": "You measure the result. That is the...",
    "c": [
     "Dependent variable",
     "Independent variable",
     "Control"
    ],
    "why": "It depends on what you changed."
   },
   {
    "q": "A graduated cylinder measures...",
    "c": [
     "Volume",
     "Mass",
     "Length"
    ],
    "why": "In milliliters."
   },
   {
    "q": "A well-tested explanation of why something happens is a...",
    "c": [
     "Theory",
     "Hypothesis",
     "Guess"
    ],
    "why": "Theories are explanations backed by lots of evidence."
   },
   {
    "q": "In an experiment on fertilizer and plant height, fertilizer amount is the...",
    "c": [
     "Independent variable",
     "Dependent variable",
     "Control"
    ],
    "why": "It is what you change."
   },
   {
    "q": "Mass is measured with a...",
    "c": [
     "Balance",
     "Ruler",
     "Thermometer"
    ],
    "why": "In grams."
   },
   {
    "q": "A testable prediction is a...",
    "c": [
     "Hypothesis",
     "Law",
     "Theory"
    ],
    "why": "Tested by an experiment."
   }
  ]
 }
};

window.HQ_AHEAD_MISSIONS = [
  // ---------- Math ----------
  {id:'mRel',   sub:'math', teks:'m6.6',  kind:'bank', bank:'rel',   name:'Ticket Price Patterns', blurb:'Independent and dependent: tables, graphs and y = kx'},
  {id:'mMoney', sub:'math', teks:'m6.14', kind:'bank', bank:'money', name:'Box Office Money Smarts', blurb:'Debit vs credit, credit history, paying for college'},
  // ---------- English ----------
  {id:'ePoem',  sub:'read', teks:'e6.8b', kind:'bank', bank:'poem',  name:'Poems and Plays', blurb:'Line breaks, stanzas, stage directions and dialogue'},
  {id:'eCraft', sub:'read', teks:'e6.9',  kind:'bank', bank:'craft', name:"Author's Craft", blurb:'Purpose, point of view, figurative language and tone'},
  // ---------- Social Studies: the rest of the school year, in class order ----------
  {id:'ssCult', sub:'ss', teks:'ss.cult', kind:'bank', bank:'cult', name:'Culture Trunk', blurb:'Unit 1 review: culture traits, diffusion and five world religions'},
  {id:'ssHum',  sub:'ss', teks:'ss.hum',  kind:'bank', bank:'hum',  name:'Where People Live', blurb:'Unit 3 review: density, push and pull, cities'},
  {id:'ssEur',  sub:'ss', teks:'ss.eur',  kind:'bank', bank:'eur',  name:'Europe Tour', blurb:'Unit 8 (starts Jan 5): peninsulas, the EU, the Industrial Revolution'},
  {id:'ssRus',  sub:'ss', teks:'ss.rus',  kind:'bank', bank:'rus',  name:'Russia Rail', blurb:'Unit 9: the Urals, Siberia, the Soviet Union and its 15 republics'},
  {id:'ssEas',  sub:'ss', teks:'ss.eas',  kind:'bank', bank:'eas',  name:'East Asia Stage', blurb:'Unit 10: China, Japan, the Koreas and Mongolia'},
  {id:'ssSea',  sub:'ss', teks:'ss.sea',  kind:'bank', bank:'sea',  name:'Southeast Asia Islands', blurb:'Unit 11: monsoons, rice, the Mekong and island nations'},
  {id:'ssSas',  sub:'ss', teks:'ss.sas',  kind:'bank', bank:'sas',  name:'South Asia Spotlight', blurb:'Unit 12: the Himalayas, the Ganges, Gandhi and 1947'},
  {id:'ssSwa',  sub:'ss', teks:'ss.swa',  kind:'bank', bank:'swa',  name:'Desert Crossroads', blurb:'Unit 13: Southwest Asia and North Africa, oil, water and three faiths'},
  {id:'ssSsa',  sub:'ss', teks:'ss.ssa',  kind:'bank', bank:'ssa',  name:'Africa South of the Sahara', blurb:'Unit 14: the Sahel, savannas, independence and Mandela'},
  {id:'ssAus',  sub:'ss', teks:'ss.aus',  kind:'bank', bank:'aus',  name:'Pacific Finale', blurb:'Unit 15: Australia, New Zealand, Pacific islands and Antarctica'}
];

window.HQ_AHEAD_BANKS = {
  rel:[
    {q:'You earn $9 for every hour you babysit. Which quantity is the DEPENDENT one?',c:['The money you earn','The hours you babysit','The $9 rate','The kid you babysit'],why:'The money depends on how many hours you work, so money is dependent and hours are independent.'},
    {q:'Tickets cost $8 each. Which equation shows the total cost c for t tickets?',c:['c = 8t','t = 8c','c = t + 8','c = 8 − t'],why:'Each ticket adds $8, so multiply: c = 8 × t.'},
    {q:'A table shows x: 1, 2, 3 and y: 5, 10, 15. What is the rule?',c:['y = 5x','y = x + 5','y = x + 4','x = 5y'],why:'Each y is 5 times its x. Check every row: 5×1=5, 5×2=10, 5×3=15.'},
    {q:'A table shows x: 1, 2, 3 and y: 4, 5, 6. What is the rule?',c:['y = x + 3','y = 4x','y = 3x','y = x − 3'],why:'Each y is 3 more than x. 4×2 = 8, not 5, so it can\'t be multiplying.'},
    {q:'On a graph of hours (x) and money earned (y), which axis shows the dependent quantity?',c:['The y-axis (up and down)','The x-axis (side to side)','Neither axis','Both axes'],why:'Independent goes across on x; dependent goes up on y.'},
    {q:'A plant grows 2 cm every week. After 6 weeks, how tall has it grown?',c:['12 cm','8 cm','3 cm','26 cm'],why:'Height = 2 × weeks = 2 × 6 = 12 cm.'},
    {q:'Which situation is ADDITIVE (y = x + b), not multiplicative?',c:['You are always 3 years older than your cousin','Each pizza costs $12','Every pack has 6 pens','Each lap is 400 meters'],why:'Ages differ by the same amount, so you add 3. The others multiply by a rate.'},
    {q:'y = 4x. What is y when x = 7?',c:['28','11','47','3'],why:'Put 7 in for x: 4 × 7 = 28.'}],
  money:[
    {q:'When you pay with a DEBIT card, the money comes...',c:['Straight out of your bank account','From a loan you pay back later','From the store','From the government'],why:'Debit uses money you already have. Credit is borrowed money.'},
    {q:'When you pay with a CREDIT card, you are...',c:['Borrowing money you must pay back, maybe with interest','Spending money already in your account','Getting it free','Using cash'],why:'Credit is a loan. If you don\'t pay the full bill, you pay interest.'},
    {q:'A credit report shows...',c:['How well a person has paid back what they borrowed','How much money they have in their pocket','Their school grades','Their favorite stores'],why:'Lenders read it to decide whether to lend to you.'},
    {q:'Why does a good credit history matter?',c:['It makes it easier and cheaper to borrow for a car or a home','It doubles your paycheck','It lets you skip taxes','It is only for businesses'],why:'Lenders trust people who pay on time and charge them lower interest.'},
    {q:'Which way to pay for college does NOT have to be paid back?',c:['A scholarship','A student loan','A credit card','A car loan'],why:'Scholarships and grants are gifts. Loans must be repaid.'},
    {q:'Your account has $50. You deposit $20, then spend $35. What is the balance?',c:['$35','$105','$65','$15'],why:'50 + 20 = 70, then 70 − 35 = 35.'},
    {q:'A checking account is mostly used for...',c:['Paying for everyday things with a debit card or checks','Borrowing money','Hiding money from yourself','Buying stocks only'],why:'Checking is for spending; savings is for saving.'},
    {q:'Two jobs: one pays $40,000 a year and needs a 2-year degree; one pays $65,000 and needs a 4-year degree. What is a fair way to compare?',c:['Weigh the extra pay against the extra years and cost of school','Always pick the shorter school','Always pick more money','Pick at random'],why:'Careers mix pay, training time and cost. Looking at both sides is a smart money choice.'}],
  poem:[
    {q:'A group of lines in a poem, like a paragraph, is called a...',c:['Stanza','Scene','Chapter','Caption'],why:'Poems are built from lines and stanzas.'},
    {q:'Why might a poet end a line in the middle of a thought?',c:['To make the reader pause and notice a word','Because the paper ran out','To make it a play','To hide the theme'],why:'A line break is a pause. Poets use it to put weight on a word.'},
    {q:'In a play, words in italics or brackets that tell actors how to move are...',c:['Stage directions','Dialogue','Stanzas','Footnotes'],why:'Stage directions are not spoken aloud. They tell actors where to go and how to act.'},
    {q:'The lines characters speak to each other in a play are...',c:['Dialogue','Stage directions','Rhyme scheme','The cast list'],why:'A playwright builds characters mostly through what they say.'},
    {q:'(Nervously, LIA tugs her sleeve.) "I\'m fine." What does the stage direction show?',c:['Lia is not really fine','Lia is cold','Lia is angry at the audience','Lia wants a new shirt'],why:'Her action shows nerves, so her words don\'t match how she feels.'},
    {q:'A regular beat of stressed and unstressed syllables in a poem is its...',c:['Meter (rhythm)','Rhyme','Stanza','Setting'],why:'Meter is the poem\'s heartbeat.'},
    {q:'A play is divided into...',c:['Acts and scenes','Stanzas and lines','Chapters and pages','Paragraphs and topics'],why:'Acts are big sections; scenes are smaller parts inside an act.'},
    {q:'A poem with no regular rhyme or rhythm is...',c:['Free verse','A sonnet','A limerick','A script'],why:'Free verse follows the natural rhythm of speech.'}],
  craft:[
    {q:'"The wind whispered through the trees." This is...',c:['Personification','A simile','A fact','Alliteration'],why:'Wind can\'t really whisper. Giving it a human action is personification.'},
    {q:'"Her voice was as sharp as broken glass." This is a...',c:['Simile','Metaphor','Hyperbole','Stage direction'],why:'A simile compares with "like" or "as."'},
    {q:'A story told by a narrator who uses "I" is told in...',c:['First person','Third person','Second person','No point of view'],why:'"I" means the narrator is a character in the story.'},
    {q:'A narrator who knows the thoughts of EVERY character is...',c:['Third-person omniscient','First person','Third-person limited','Second person'],why:'Omniscient means all-knowing.'},
    {q:'An article lists facts about bats with diagrams. The author\'s main purpose is to...',c:['Inform','Entertain','Persuade','Complain'],why:'Facts and diagrams teach, so the purpose is to inform.'},
    {q:'The author\'s attitude toward the subject is the...',c:['Tone','Setting','Plot','Theme'],why:'Tone is the author\'s attitude (serious, playful, angry). Mood is how the reader feels.'},
    {q:'"I\'ve told you a million times!" This is...',c:['Hyperbole','A simile','Personification','A fact'],why:'Hyperbole is exaggeration on purpose.'},
    {q:'Why would an author use a cause-and-effect structure?',c:['To show why something happened and what it led to','To tell a joke','To list the steps in a recipe','To compare two things'],why:'Text structure matches the author\'s purpose.'}],
  cult:[
    {q:'Culture is...',c:['A group\'s whole way of life: language, beliefs, food, customs and more','Only the music a group likes','Only a country\'s government','The weather in a region'],why:'Culture is everything a group learns and shares.'},
    {q:'Tacos becoming popular in Japan is an example of...',c:['Cultural diffusion','Ethnocentrism','A command economy','Erosion'],why:'Diffusion is culture spreading from place to place.'},
    {q:'Which three religions began in Southwest Asia and worship one God?',c:['Judaism, Christianity and Islam','Hinduism, Buddhism and Islam','Buddhism, Judaism and Hinduism','Hinduism, Christianity and Buddhism'],why:'All three are monotheistic and trace back to Abraham.'},
    {q:'Hinduism and Buddhism both began in...',c:['South Asia','Europe','South America','Australia'],why:'Both started in the area that is now India and Nepal.'},
    {q:'The holy book of Islam is the...',c:['Quran','Torah','Vedas','Bible'],why:'The Torah is Judaism\'s, the Bible is Christianity\'s and the Vedas are Hinduism\'s.'},
    {q:'Judging another culture only by the rules of your own is called...',c:['Ethnocentrism','Diffusion','Migration','Urbanization'],why:'Geographers try to understand a culture on its own terms.'},
    {q:'Buddhism was founded by...',c:['Siddhartha Gautama, the Buddha','Abraham','Muhammad','Confucius'],why:'He taught a path to end suffering, in South Asia about 2,500 years ago.'},
    {q:'Which is a culture trait?',c:['A language a group speaks','The height of a mountain','The amount of rainfall','The size of a river'],why:'Traits are learned and shared by people. Mountains and rain are physical geography.'}],
  hum:[
    {q:'Population density means...',c:['How many people live in an area of land','How many people live in a whole country','How fast people move','How old people are'],why:'Density = people ÷ area, like people per square mile.'},
    {q:'1,000 people live on 10 square miles. What is the density?',c:['100 people per square mile','1,010 people per square mile','10 people per square mile','10,000 people per square mile'],why:'1,000 ÷ 10 = 100.'},
    {q:'War in a home country is an example of a...',c:['Push factor','Pull factor','Culture trait','Natural resource'],why:'Push factors drive people away. Pull factors draw them to a new place.'},
    {q:'Good jobs in a big city are an example of a...',c:['Pull factor','Push factor','Physical feature','Command economy'],why:'Jobs pull people toward a place.'},
    {q:'Urbanization means...',c:['People moving from farms and villages into cities','People moving to farms','Building roads','Cutting down forests'],why:'Today more than half the world lives in cities.'},
    {q:'Why do so many cities sit beside rivers and coasts?',c:['Water for drinking, farming and trade','Rivers keep out tourists','Mountains are easier to farm','Deserts have more jobs'],why:'Water and trade routes have pulled people for thousands of years.'},
    {q:'Canada is huge but has few people. Its population density is...',c:['Low','High','Exactly average','Impossible to find'],why:'Lots of land and few people means low density.'},
    {q:'Since 2023, the country with the most people is...',c:['India','China','The United States','Brazil'],why:'India passed China in 2023. Both have more than 1.4 billion people.'}],
  eur:[
    {q:'Europe is called a "peninsula of peninsulas" because...',c:['It is a big peninsula with many smaller ones, like Italy and Spain','It is an island','It has no coastline','It is mostly desert'],why:'Water on three sides, again and again. That gave Europe many ports and sea traders.'},
    {q:'The European Union (EU) is...',c:['A group of European countries that trade freely and work together','One country','An army','A mountain range'],why:'The EU has 27 member countries. Many share one money, the euro.'},
    {q:'Which country left the EU in 2020?',c:['The United Kingdom','France','Germany','Italy'],why:'Its exit is often called Brexit.'},
    {q:'The Industrial Revolution, when machines and factories took over, began in...',c:['Great Britain','Russia','Spain','Greece'],why:'It started in the 1700s with coal, steam engines and textile mills.'},
    {q:'The highest mountain range in western Europe is the...',c:['Alps','Andes','Rockies','Urals'],why:'The Alps cross Switzerland, Austria, Italy and France.'},
    {q:'Why is western Europe milder than Canada at the same latitude?',c:['A warm ocean current, the North Atlantic Drift, carries heat from the tropics','It is closer to the Equator','It has no winter','Volcanoes heat it'],why:'The warm water from the Gulf Stream warms the air.'},
    {q:'Democracy has roots in which ancient European civilization?',c:['Ancient Greece (Athens)','The Inca','Ancient Egypt','The Mongols'],why:'Citizens of Athens voted on laws about 2,500 years ago.'},
    {q:'Two big rivers that carried trade through Europe are the...',c:['Rhine and Danube','Amazon and Nile','Ganges and Indus','Mekong and Yangtze'],why:'The Rhine flows to the North Sea; the Danube to the Black Sea.'}],
  rus:[
    {q:'Which country is the largest in the world by land area?',c:['Russia','Canada','China','The United States'],why:'Russia stretches across Europe and Asia with 11 time zones.'},
    {q:'The mountains that divide Europe from Asia are the...',c:['Ural Mountains','Alps','Andes','Himalayas'],why:'Most Russians live west of the Urals, in the European part.'},
    {q:'Siberia is...',c:['The huge, cold Asian part of Russia','A warm beach region','A small island','Russia\'s capital'],why:'Much of it sits on permafrost, ground that stays frozen all year.'},
    {q:'In 1991 the Soviet Union broke apart into...',c:['15 independent republics','2 countries','50 states','The European Union'],why:'Russia is the largest. Others include Ukraine, Kazakhstan and Georgia.'},
    {q:'The Soviet Union had what kind of economy?',c:['Command','Market','Traditional','Mixed with mostly free markets'],why:'The government decided what to make and what it cost.'},
    {q:'The deepest lake in the world is...',c:['Lake Baikal in Siberia','Lake Superior','Lake Victoria','The Caspian Sea'],why:'Lake Baikal is more than a mile deep.'},
    {q:'The capital of Russia is...',c:['Moscow','Saint Petersburg','Kyiv','Siberia'],why:'Kyiv is Ukraine\'s capital.'},
    {q:'Permafrost makes it hard to...',c:['Farm and build roads','Ice skate','See the stars','Catch fish'],why:'The ground stays frozen, so crops and building are hard.'}],
  eas:[
    {q:'Which country in East Asia has about 1.4 billion people?',c:['China','Japan','Mongolia','South Korea'],why:'China and India are the two most populous countries.'},
    {q:'Japan is an archipelago. That means it is...',c:['A chain of islands','A desert','A peninsula','Landlocked'],why:'Japan has four main islands and thousands of small ones.'},
    {q:'Why does Japan have many earthquakes and volcanoes?',c:['It sits on the Ring of Fire, where tectonic plates meet','It is near the Equator','It has many rivers','It is very flat'],why:'Plates grinding together cause earthquakes, volcanoes and tsunamis.'},
    {q:'The longest river in Asia is the...',c:['Chang Jiang (Yangtze)','Nile','Amazon','Mississippi'],why:'China built the Three Gorges Dam on it.'},
    {q:'North and South Korea differ because...',c:['North Korea is a dictatorship with a command economy; South Korea is a democracy with a market economy','They speak different languages','South Korea is in Europe','North Korea is an island'],why:'Same peninsula, very different governments since 1948.'},
    {q:'The Gobi Desert lies in...',c:['Mongolia and northern China','Japan','South Korea','Taiwan'],why:'It is a cold desert.'},
    {q:'The teachings of Confucius stress...',c:['Respect for family, elders and order','Ending all governments','Living only in cities','Building pyramids'],why:'Confucianism shaped manners and government in China, Korea and Japan.'},
    {q:'The Great Wall was built mainly to...',c:['Protect China from invaders from the north','Hold back the ocean','Mark the Equator','Store rice'],why:'It was built and rebuilt over many centuries.'}],
  sea:[
    {q:'Southeast Asia is split into...',c:['A mainland part and an island part','Two deserts','Four ice caps','One large island'],why:'Mainland: Vietnam, Thailand and more. Islands: Indonesia, the Philippines and more.'},
    {q:'Monsoons are...',c:['Seasonal winds that bring a wet season and a dry season','Earthquakes','Volcanoes','Ocean currents'],why:'The summer monsoon brings heavy rain that farmers need for rice.'},
    {q:'The main food crop of Southeast Asia is...',c:['Rice','Wheat','Corn','Potatoes'],why:'Rice grows well in warm, wet paddies.'},
    {q:'Which country has more Muslims than any other country in the world?',c:['Indonesia','Thailand','Japan','Mexico'],why:'Indonesia has about 280 million people, most of them Muslim.'},
    {q:'Which Southeast Asian country was never colonized by Europeans?',c:['Thailand','Vietnam','Indonesia','The Philippines'],why:'Thailand stayed independent between British and French colonies.'},
    {q:'The great river of mainland Southeast Asia is the...',c:['Mekong','Rhine','Volga','Nile'],why:'It flows through six countries and feeds millions of farms.'},
    {q:'Angkor Wat, one of the largest religious buildings in the world, is in...',c:['Cambodia','Spain','Egypt','Peru'],why:'The Khmer Empire built it in the 1100s.'},
    {q:'Why does Indonesia have so many volcanoes?',c:['It sits on the Ring of Fire','It is in the Sahara','It is near Antarctica','It is very flat'],why:'Plate edges run right through the islands.'}],
  sas:[
    {q:'The highest mountain in the world, Mount Everest, is in the...',c:['Himalayas','Alps','Andes','Urals'],why:'It sits on the border of Nepal and China.'},
    {q:'Which river is sacred to Hindus?',c:['The Ganges','The Danube','The Amazon','The Thames'],why:'Millions bathe in the Ganges for religious reasons.'},
    {q:'India won independence from Great Britain in...',c:['1947','1776','1821','1991'],why:'British India was split into India and Pakistan that year.'},
    {q:'Mohandas Gandhi led India\'s independence movement using...',c:['Nonviolent protest','An army','A king\'s orders','Trade wars'],why:'His peaceful marches inspired Martin Luther King Jr. later.'},
    {q:'India is called the world\'s largest democracy because...',c:['It has more voters than any other democracy','It is the biggest country','It has no government','It has a king'],why:'Hundreds of millions vote in its elections.'},
    {q:'Monsoon rains in South Asia matter because...',c:['Farmers depend on them, but too much rain floods','They bring snow','They stop all farming','They only fall on mountains'],why:'Too little rain means drought; too much means floods, especially in Bangladesh.'},
    {q:'Which two religions began in South Asia?',c:['Hinduism and Buddhism','Christianity and Islam','Judaism and Christianity','Islam and Judaism'],why:'Hinduism is the oldest; Buddhism began about 2,500 years ago.'},
    {q:'One of the earliest civilizations grew along the...',c:['Indus River','Mississippi River','Amazon River','Rhine River'],why:'Indus Valley cities had planned streets and drains about 4,500 years ago.'}],
  swa:[
    {q:'The largest hot desert in the world is the...',c:['Sahara','Gobi','Mojave','Arabian'],why:'It covers most of North Africa.'},
    {q:'Mesopotamia, an early cradle of civilization, lay between the...',c:['Tigris and Euphrates rivers','Nile and Amazon','Ganges and Indus','Rhine and Danube'],why:'Mesopotamia means "land between rivers." It is mostly in today\'s Iraq.'},
    {q:'Why do most Egyptians live near the Nile?',c:['It is the main water source in a desert','The Nile is cold','The desert has more jobs','It has the most mountains'],why:'Almost all of Egypt is desert; the river gives water and farmland.'},
    {q:'Which resource made countries like Saudi Arabia rich?',c:['Oil','Gold','Coffee','Timber'],why:'The region holds a huge share of the world\'s oil.'},
    {q:'Jerusalem is a holy city for...',c:['Jews, Christians and Muslims','Hindus only','Buddhists only','No religion'],why:'All three faiths that began in this region hold it sacred.'},
    {q:'The Suez Canal connects the...',c:['Mediterranean Sea and the Red Sea','Atlantic and Pacific','Black Sea and Caspian Sea','Arctic and Indian Oceans'],why:'It opened in 1869 and saves ships the trip around Africa.'},
    {q:'Desalination plants turn...',c:['Salt water into fresh water','Oil into gas','Sand into glass','Fresh water into salt water'],why:'In a dry region, fresh water can be scarcer than oil.'},
    {q:'The most common language in this region is...',c:['Arabic','Spanish','Hindi','Russian'],why:'Turkish, Persian (Farsi) and Hebrew are spoken in some countries too.'}],
  ssa:[
    {q:'The Sahel is...',c:['A dry strip south of the Sahara that is turning into desert','A rainforest','A mountain','A big lake'],why:'Overgrazing and drought cause desertification there.'},
    {q:'A savanna is...',c:['Grassland with scattered trees','A frozen plain','A coral reef','A dense rainforest'],why:'Savannas cover much of Africa; lions, zebras and elephants live there.'},
    {q:'The highest mountain in Africa is...',c:['Mount Kilimanjaro','Mount Everest','Mont Blanc','Mount Fuji'],why:'It is in Tanzania.'},
    {q:'Which is the most populous country in Africa?',c:['Nigeria','Egypt','South Africa','Kenya'],why:'Nigeria has more than 200 million people.'},
    {q:'Most African countries won independence from European rulers in the...',c:['1950s and 1960s','1700s','1400s','2010s'],why:'Ghana was first south of the Sahara, in 1957.'},
    {q:'Apartheid in South Africa was...',c:['A system of laws that separated people by race','A kind of farming','A type of mountain','A trade deal'],why:'It ended in the early 1990s, and Nelson Mandela was elected president in 1994.'},
    {q:'Mansa Musa was a famously rich ruler of...',c:['The Mali Empire','Rome','China','The Aztec Empire'],why:'Mali grew rich from gold and salt trade across the Sahara.'},
    {q:'The Great Rift Valley was formed by...',c:['Tectonic plates pulling apart','A huge river','Glaciers','People digging'],why:'It runs through East Africa, where many early human fossils were found.'}],
  aus:[
    {q:'Australia is both a country and a...',c:['Continent','City','Peninsula','Desert only'],why:'It is the only country that covers a whole continent.'},
    {q:'The capital of Australia is...',c:['Canberra','Sydney','Melbourne','Perth'],why:'Sydney is the biggest city, but Canberra is the capital.'},
    {q:'The dry interior of Australia is called the...',c:['Outback','Sahel','Tundra','Pampas'],why:'Most Australians live along the coasts instead.'},
    {q:'The world\'s largest coral reef system is the...',c:['Great Barrier Reef','Great Rift Valley','Great Lakes','Great Wall'],why:'It lies off Australia\'s northeast coast.'},
    {q:'The first people of Australia are...',c:['Aboriginal Australians and Torres Strait Islanders','The Māori','The Inca','The Vikings'],why:'Their cultures go back tens of thousands of years. The Māori are New Zealand\'s first people.'},
    {q:'A coral atoll is a...',c:['Low island made of coral, often ring-shaped','Tall volcanic mountain','Desert','Glacier'],why:'"High" Pacific islands are volcanic; "low" islands are coral.'},
    {q:'Kangaroos and koalas are marsupials, which means they...',c:['Carry their babies in a pouch','Lay eggs in water','Live only in trees','Can fly'],why:'Most of the world\'s marsupials live in Australia.'},
    {q:'Antarctica is used mainly for...',c:['Science, under a 1959 treaty','Farming','Big cities','Oil drilling'],why:'No one lives there for good; scientists visit research stations.'}]
};

window.HQ_MISSIONS.push(...window.HQ_AHEAD_MISSIONS);
Object.assign(window.HQ_BANKS,window.HQ_AHEAD_BANKS);

Object.assign(window.HQ_LESSONS, {
 "m6.6": {title:"Independent and dependent: what changes what",
  big:"In a relationship, one quantity <b>causes</b> the change (independent, x) and the other <b>responds</b> (dependent, y). You can show it as a table, a graph or an equation.",
  words:[["independent","the quantity you choose or change (x)"],["dependent","the quantity that responds (y)"],["y = kx","multiply by the same number every time"]],
  ways:[{name:"Ask \"depends on\"",icon:"🔗",text:"Say it as a sentence: \"The cost depends on the number of tickets.\" Whatever comes after \"depends on\" is independent."},
   {name:"Table",icon:"📋",text:"Look down the columns. If y is always x times the same number, the rule is y = kx. If it is always x plus the same number, it is y = x + b."},
   {name:"Graph",icon:"📈",text:"Independent goes across (x-axis); dependent goes up (y-axis). y = kx makes a straight line through (0, 0)."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Checking only the first row. 1 → 4 could be ×4 or +3. Test EVERY row before you pick the rule."}],
  example:{q:"Tickets cost $8. Write the rule for the cost c of t tickets and find the cost of 5 tickets.",steps:["Cost depends on tickets, so t is independent and c is dependent.","Each ticket adds 8: c = 8t.","Put in 5: c = 8 × 5."],answer:"c = 8t, and 5 tickets cost $40."},
  why:{now:"Math 6 links ratios to tables, graphs and equations this spring.",later:"7th and 8th grade slope and y = mx + b start right here.",life:"Phone plans, hourly pay and gas prices are all y = kx."},
  check:[{q:"You get $6 for each lawn you mow. Which is the independent quantity?",c:["Lawns mowed","Money earned","$6","The mower"],why:"Money depends on lawns, so lawns are independent."},
   {q:"x: 1, 2, 3 → y: 7, 14, 21. The rule is...",c:["y = 7x","y = x + 6","y = x + 7","y = 6x"],why:"Every y is 7 times its x."},
   {q:"x: 2, 4, 6 → y: 5, 7, 9. The rule is...",c:["y = x + 3","y = 2.5x","y = 3x","y = x + 5"],why:"Add 3 every time; ×2.5 only works for the first row."},
   {q:"On a graph, the dependent quantity goes on the...",c:["y-axis","x-axis","title","legend"],why:"Dependent goes up, on y."},
   {q:"c = 12p. What is c when p = 3?",c:["36","15","4","123"],why:"12 × 3 = 36."},
   {q:"A pool fills 50 gallons each minute. Which equation fits?",c:["g = 50m","m = 50g","g = m + 50","g = 50 − m"],why:"Gallons depend on minutes, ×50 each minute."}]},
 "m6.14": {title:"Money smarts: banking, credit and college",
  big:"<b>Debit</b> spends money you already have. <b>Credit</b> borrows money you must pay back. How you pay back builds your <b>credit history</b>.",
  words:[["debit card","takes money straight from your checking account"],["credit card","a loan you repay, maybe with interest"],["interest","the extra cost of borrowing money"],["credit report","a record of how you paid back what you borrowed"]],
  ways:[{name:"Whose money?",icon:"👛",text:"Debit: your money, gone now. Credit: the bank's money, paid back later."},
   {name:"Credit is a report card",icon:"📄",text:"Pay on time and your credit report looks good, so borrowing later for a car or house costs less."},
   {name:"Paying for college",icon:"🎓",text:"Savings, scholarships and grants don't get paid back. Student loans do. Work-study is a job that helps pay."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking a credit card is free money. If the bill isn't paid in full, interest makes everything cost more."}],
  example:{q:"Your checking account has $80. You use your debit card for $25, then deposit $40. What is your balance?",steps:["Debit takes money out now: 80 − 25 = 55.","A deposit adds money: 55 + 40 = 95."],answer:"$95."},
  why:{now:"Personal financial literacy (6.14) is on the Math 6 STAAR.",later:"Your first job, your first account and your first car will use all of this.",life:"Every grown-up bill, loan and paycheck runs on these words."},
  check:[{q:"A debit card spends...",c:["Money already in your account","Borrowed money","The store's money","Free money"],why:"Debit is your own money."},
   {q:"A credit card is...",c:["A loan you pay back","Your savings","A gift","A debit card"],why:"Credit means borrowing."},
   {q:"Which does NOT get paid back?",c:["A scholarship","A student loan","A credit card bill","A car loan"],why:"Scholarships and grants are gifts."},
   {q:"Paying bills on time helps your...",c:["Credit history","Height","Grades","Phone battery"],why:"Lenders check it before lending."},
   {q:"$60 balance, spend $15, deposit $30. New balance?",c:["$75","$45","$105","$15"],why:"60 − 15 + 30 = 75."},
   {q:"Interest on a loan is...",c:["The extra cost of borrowing","A discount","A deposit","A paycheck"],why:"You pay back more than you borrowed."}]},
 "e6.8b": {title:"Poems and plays: how the shape makes meaning",
  big:"Poets use <b>line breaks, stanzas and rhythm</b> to slow you down and point at words. Playwrights build characters through <b>dialogue and stage directions</b>.",
  words:[["stanza","a group of lines in a poem"],["line break","where a poet ends a line, making a pause"],["stage directions","notes in brackets telling actors how to move or speak"],["dialogue","the words characters say"]],
  ways:[{name:"Read the white space",icon:"⬜",text:"A short line or a break mid-sentence is a pause. Ask: which word did the poet leave alone at the end?"},
   {name:"Act it out",icon:"🎭",text:"Read the stage directions as actions. (She slams the door.) tells you more about her mood than her words do."},
   {name:"Words vs actions",icon:"🔍",text:"When a character says one thing but the stage directions show another, the playwright is showing what they really feel."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Reading stage directions out loud as dialogue, or skipping them. They are never spoken, but they carry clues."}],
  example:{q:"MAX: (Looking at his shoes.) \"Sure. I'll sing the solo.\" How does Max feel?",steps:["His words say yes.","The stage direction shows him looking down, a sign of nerves or not wanting to.","Words and actions don't match."],answer:"Max is nervous or unwilling, even though he agrees."},
  why:{now:"English 6 reads poetry and drama this spring; STAAR passages include both.",later:"High school English studies Shakespeare's plays and poems.",life:"You already read people this way: what they do tells you more than what they say."},
  check:[{q:"A group of lines in a poem is a...",c:["Stanza","Scene","Paragraph","Act"],why:"Poems have stanzas; plays have scenes."},
   {q:"Stage directions tell...",c:["How actors move or speak","The words to say out loud","The rhyme scheme","The page number"],why:"They are never spoken."},
   {q:"A line break makes the reader...",c:["Pause on a word","Skip a line","Read faster","Stop reading"],why:"The pause adds weight."},
   {q:"(Grinning, Ana hides the letter.) Ana probably...",c:["Has a happy secret","Is scared","Is angry","Lost the letter"],why:"Grinning plus hiding points to a happy secret."},
   {q:"Plays are divided into...",c:["Acts and scenes","Stanzas and lines","Chapters","Verses"],why:"Acts are big; scenes are smaller."},
   {q:"A poem with no set rhyme or rhythm is...",c:["Free verse","A limerick","A sonnet","A script"],why:"Free verse sounds like natural speech."}]},
 "e6.9": {title:"Author's craft: why writers write it that way",
  big:"Every choice an author makes, from <b>point of view</b> to <b>figurative language</b> to <b>tone</b>, serves the author's <b>purpose</b>.",
  words:[["purpose","why the author wrote: inform, persuade, entertain, express"],["point of view","who tells the story: first person \"I\" or third person"],["tone","the author's attitude"],["figurative language","words that mean more than they literally say"]],
  ways:[{name:"Name the purpose",icon:"🎯",text:"Facts and diagrams inform. Opinions and reasons persuade. A plot with characters entertains."},
   {name:"Who is talking?",icon:"🗣️",text:"\"I\" = first person, a character. \"He / she / they\" = third person. Limited knows one character's thoughts; omniscient knows everyone's."},
   {name:"Spot the figure",icon:"✨",text:"Simile: like/as. Metaphor: says one thing IS another. Personification: human actions for things. Hyperbole: huge exaggeration."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Mixing up tone and mood. Tone is the author's attitude; mood is how YOU feel reading it."}],
  example:{q:"\"The old house groaned and sighed as the storm clawed at its windows.\" What craft is used, and why?",steps:["A house can't groan or sigh, and a storm can't claw: that is personification.","It makes the house and storm feel alive and threatening."],answer:"Personification, to build a tense, spooky mood."},
  why:{now:"STAAR asks \"why did the author...\" questions on almost every passage.",later:"Every essay you write in high school analyzes author's craft.",life:"Ads, speeches and videos all use craft to make you feel something."},
  check:[{q:"\"The stars winked at us.\" This is...",c:["Personification","A simile","Hyperbole","A fact"],why:"Stars can't wink."},
   {q:"\"My backpack weighs a ton!\" This is...",c:["Hyperbole","Personification","A simile","Alliteration"],why:"Exaggeration on purpose."},
   {q:"A narrator says \"I.\" That is...",c:["First person","Third person","Omniscient","Second person"],why:"\"I\" means the narrator is in the story."},
   {q:"An essay gives reasons to ban homework. Its purpose is to...",c:["Persuade","Entertain","Inform only","Describe a setting"],why:"Reasons for an opinion persuade."},
   {q:"Tone means...",c:["The author's attitude","How loud it is read","The setting","The theme"],why:"Mood is how the reader feels."},
   {q:"A narrator who knows every character's thoughts is...",c:["Third-person omniscient","First person","Third-person limited","None"],why:"Omniscient = all-knowing."}]},
 "ss.cult": {title:"Culture and religion",
  big:"<b>Culture</b> is a group's whole way of life: language, religion, food, clothing, customs, arts and government. Culture spreads from place to place (<b>diffusion</b>).",
  words:[["culture trait","one learned, shared part of a culture, like a language"],["cultural diffusion","culture spreading through trade, migration or the internet"],["monotheism","belief in one God"],["ethnocentrism","judging others only by your own culture"]],
  ways:[{name:"The culture iceberg",icon:"🧊",text:"Above the water you can see food, clothes and language. Below it, much bigger, are beliefs, values and family roles."},
   {name:"Culture travels",icon:"✈️",text:"Pizza from Italy, K-pop from South Korea, tacos from Mexico: they spread by migration, trade and technology."},
   {name:"Five world religions",icon:"🕊️",text:"Judaism, Christianity and Islam began in Southwest Asia and worship one God. Hinduism and Buddhism began in South Asia."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Calling another culture \"weird\" because it is different from yours. Geographers study a culture on its own terms."}],
  example:{q:"Sushi restaurants are now common in Houston. What is this an example of?",steps:["Food is a culture trait.","Sushi came from Japan through migration and trade.","A trait spreading to a new place is diffusion."],answer:"Cultural diffusion."},
  why:{now:"Unit 1 is on the KLA and the finals review.",later:"Every region unit this spring starts with its culture and religions.",life:"Houston is full of cultures: your classmates' foods, holidays and languages."},
  check:[{q:"Which is a culture trait?",c:["The language a group speaks","A mountain's height","Yearly rainfall","A river's length"],why:"Traits are learned and shared by people."},
   {q:"K-pop fans in Texas show...",c:["Cultural diffusion","Ethnocentrism","Urbanization","A command economy"],why:"Culture spreading."},
   {q:"Judaism, Christianity and Islam began in...",c:["Southwest Asia","South Asia","Europe","East Asia"],why:"All trace back to Abraham."},
   {q:"Hinduism and Buddhism began in...",c:["South Asia","Southwest Asia","Africa","Europe"],why:"Present-day India and Nepal."},
   {q:"The Quran is the holy book of...",c:["Islam","Judaism","Hinduism","Buddhism"],why:"Torah: Judaism. Vedas: Hinduism."},
   {q:"Ethnocentrism means...",c:["Judging others only by your own culture","Sharing food","Moving to a city","Believing in one God"],why:"The opposite of understanding a culture on its terms."}]},
 "ss.hum": {title:"Human geography: where and why people live",
  big:"People cluster where life is easier: near <b>water, flat land, good climate and jobs</b>. <b>Push</b> factors drive people away; <b>pull</b> factors draw them in.",
  words:[["population density","people per square mile (people ÷ area)"],["migration","moving from one place to live in another"],["push / pull factor","a reason to leave / a reason to come"],["urbanization","people moving into cities"]],
  ways:[{name:"Push and pull",icon:"🧲",text:"Push: war, drought, no jobs. Pull: jobs, safety, family, good schools."},
   {name:"Density is division",icon:"➗",text:"Density = people ÷ land area. Small land with many people = high density."},
   {name:"Follow the water",icon:"💧",text:"Most big cities sit on rivers or coasts: water to drink, farm and trade."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Mixing up total population and density. Canada is huge with few people, so its density is LOW."}],
  example:{q:"Town A has 5,000 people on 50 square miles. Town B has 3,000 on 10 square miles. Which is denser?",steps:["A: 5,000 ÷ 50 = 100 per square mile.","B: 3,000 ÷ 10 = 300 per square mile."],answer:"Town B is denser, even though it has fewer people."},
  why:{now:"Unit 3 is on the KLA and finals review.",later:"Every region this spring asks where people live and why.",life:"Houston grew fast because of pull factors: jobs, schools and space."},
  check:[{q:"Density means...",c:["People per area of land","Total people","Speed of moving","Average age"],why:"People ÷ area."},
   {q:"2,000 people on 20 square miles is...",c:["100 per square mile","40,000 per square mile","2,020 per square mile","10 per square mile"],why:"2,000 ÷ 20 = 100."},
   {q:"A drought that ruins farms is a...",c:["Push factor","Pull factor","Culture trait","Landform"],why:"It drives people away."},
   {q:"Good schools in a new city are a...",c:["Pull factor","Push factor","Physical feature","Trap"],why:"They draw people in."},
   {q:"Urbanization is...",c:["Moving into cities","Moving to farms","Planting forests","Building dams"],why:"More than half the world lives in cities."},
   {q:"Why do cities grow near rivers?",c:["Water for drinking, farming and trade","Rivers stop rain","Rivers are cold","No reason"],why:"Water pulls people."}]},
 "ss.eur": {title:"Europe",
  big:"Europe is a small continent with a <b>long coastline</b> of peninsulas. It gave the world ancient Greek democracy, Roman law and the <b>Industrial Revolution</b>, and today 27 countries work together in the <b>European Union</b>.",
  words:[["peninsula","land with water on three sides"],["European Union (EU)","27 countries that trade freely; many use the euro"],["Industrial Revolution","when machines and factories replaced handwork, starting in Britain"]],
  ways:[{name:"Water everywhere",icon:"⛵",text:"Italy, Spain, Greece and Scandinavia are peninsulas. Ports and seas made Europeans traders and explorers."},
   {name:"Ideas that spread",icon:"💡",text:"Greece: democracy. Rome: laws and roads. Britain: factories. These ideas spread around the world."},
   {name:"Working together",icon:"🤝",text:"After two world wars, European countries formed the EU to trade freely and keep peace. The UK left in 2020."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking Europe is cold because it is far north. A warm ocean current keeps western Europe milder than Canada at the same latitude."}],
  example:{q:"Why did the Industrial Revolution start in Great Britain?",steps:["Britain had lots of coal and iron.","It had rivers and ports for shipping goods.","It had money from trade to build factories."],answer:"Resources, transport and money came together there first."},
  why:{now:"Europe is Unit 8, starting Jan 5, right after winter break.",later:"World history and 8th grade U.S. history keep coming back to Europe.",life:"Many words, laws and foods in Texas came from Europe."},
  check:[{q:"A peninsula has water on...",c:["Three sides","One side","No sides","Four sides"],why:"An island has four."},
   {q:"The EU is...",c:["Countries that trade and work together","One country","A mountain range","An army only"],why:"27 members."},
   {q:"The Industrial Revolution began in...",c:["Great Britain","Russia","Italy","Greece"],why:"Coal, iron and ports."},
   {q:"Democracy has roots in ancient...",c:["Greece","Egypt","China","Mali"],why:"Athens."},
   {q:"Which country left the EU in 2020?",c:["United Kingdom","Spain","France","Poland"],why:"Brexit."},
   {q:"Western Europe stays mild because of...",c:["A warm ocean current","Being on the Equator","Volcanoes","No wind"],why:"The North Atlantic Drift."}]},
 "ss.rus": {title:"Russia and the Eurasian Republics",
  big:"Russia is the <b>largest country on Earth</b>, crossing Europe and Asia. Until 1991 it led the <b>Soviet Union</b>, which split into <b>15 republics</b>.",
  words:[["Ural Mountains","the line between Europe and Asia"],["Siberia","Russia's huge, cold Asian part"],["permafrost","ground frozen all year"],["Soviet Union (USSR)","the communist country that broke into 15 republics in 1991"]],
  ways:[{name:"Size",icon:"📏",text:"11 time zones. When it is morning in Moscow, it is evening on Russia's Pacific coast."},
   {name:"Cold shapes life",icon:"❄️",text:"Permafrost makes farming and building hard, so most Russians live west of the Urals, in the European part."},
   {name:"1991",icon:"🧩",text:"The Soviet Union had a command economy. When it fell apart, Ukraine, Kazakhstan, Georgia and 12 others became independent."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking Russia and the Soviet Union are the same thing. Russia was the biggest of 15 Soviet republics."}],
  example:{q:"Why do so few people live in Siberia?",steps:["It is extremely cold.","Permafrost makes farming and building hard.","Long distances make travel and trade costly."],answer:"Harsh climate and frozen ground push people west."},
  why:{now:"Unit 9, late January.",later:"World history covers the Cold War between the U.S. and the Soviet Union.",life:"Russia and Ukraine are often in the news; this is the background."},
  check:[{q:"The largest country by area is...",c:["Russia","Canada","China","USA"],why:"It spans two continents."},
   {q:"Europe and Asia are divided by the...",c:["Ural Mountains","Alps","Andes","Rockies"],why:"The Urals."},
   {q:"Permafrost is...",c:["Ground frozen all year","A forest","A river","A city"],why:"It stays frozen."},
   {q:"The USSR split in 1991 into...",c:["15 republics","2 countries","50 states","1 country"],why:"Russia is the largest."},
   {q:"The Soviet economy was...",c:["Command","Market","Traditional","Free enterprise"],why:"The government decided."},
   {q:"Most Russians live...",c:["West of the Urals","In Siberia","On islands","In deserts"],why:"Milder land in the European part."}]},
 "ss.eas": {title:"East Asia",
  big:"East Asia (China, Japan, North and South Korea, Mongolia and Taiwan) holds about one in five people on Earth. <b>Rivers</b> fed its civilizations; the <b>Ring of Fire</b> shakes Japan.",
  words:[["archipelago","a chain of islands, like Japan"],["Ring of Fire","the edge of the Pacific where plates meet: earthquakes and volcanoes"],["Confucianism","teachings about respect for family, elders and order"]],
  ways:[{name:"Rivers first",icon:"🏞️",text:"China's first cities grew along the Huang He (Yellow River). The Chang Jiang (Yangtze) is Asia's longest river."},
   {name:"Islands on the edge",icon:"🌋",text:"Japan sits where tectonic plates meet, so it has earthquakes, volcanoes and tsunamis."},
   {name:"One peninsula, two countries",icon:"🇰🇷",text:"North Korea: dictatorship and command economy. South Korea: democracy and market economy."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking China, Japan and Korea share one language and culture. They have different languages, histories and governments."}],
  example:{q:"Why is Japan's population packed along the coasts?",steps:["Japan is mostly mountains.","Flat land is mostly on the coasts.","People settle on flat land near the sea for farms, ports and cities."],answer:"Mountains leave only coastal plains for cities."},
  why:{now:"Unit 10, February.",later:"East Asia's trade and technology shape the world economy.",life:"Your phone, games and anime have East Asian roots."},
  check:[{q:"Japan is an...",c:["Archipelago","Peninsula","Desert","Landlocked country"],why:"A chain of islands."},
   {q:"Asia's longest river is the...",c:["Chang Jiang (Yangtze)","Nile","Amazon","Volga"],why:"In China."},
   {q:"Japan has many earthquakes because of the...",c:["Ring of Fire","Equator","Monsoon","Sahara"],why:"Plates meet there."},
   {q:"South Korea is a...",c:["Democracy","Dictatorship","Absolute monarchy","Colony"],why:"North Korea is a dictatorship."},
   {q:"Confucianism teaches...",c:["Respect for family and elders","No rules","Desert farming","Sea trade only"],why:"Order and respect."},
   {q:"The Gobi Desert is in...",c:["Mongolia and China","Japan","Korea","Taiwan"],why:"A cold desert."}]},
 "ss.sea": {title:"Southeast Asia",
  big:"Southeast Asia has a <b>mainland</b> (Vietnam, Thailand, Cambodia, Laos, Myanmar) and <b>islands</b> (Indonesia, the Philippines and more). <b>Monsoons</b> bring the rain that grows its rice.",
  words:[["monsoon","seasonal winds that bring a wet and a dry season"],["paddy","a flooded field for growing rice"],["colonialism","rule of one country by a faraway one"]],
  ways:[{name:"Two parts",icon:"🗺️",text:"Mainland countries share long rivers like the Mekong. Island countries sit on the Ring of Fire and have volcanoes."},
   {name:"Rice and rain",icon:"🌾",text:"The summer monsoon floods the paddies; rice is the main food across the region."},
   {name:"Colonies and freedom",icon:"🏳️",text:"Europeans and the U.S. ruled most of it. Thailand never became a colony. Most others won independence after World War II."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking the region has one religion. Thailand is mostly Buddhist, Indonesia mostly Muslim and the Philippines mostly Christian."}],
  example:{q:"Why do farmers in Vietnam depend on the monsoon?",steps:["Rice needs lots of water.","The summer monsoon brings heavy rain.","The rain floods the paddies where rice grows."],answer:"The monsoon rain waters the rice crop."},
  why:{now:"Unit 11, late February to March.",later:"KLA #2 covers U.S. and Canada through Southeast Asia.",life:"Lots of your clothes and electronics are made in Southeast Asia."},
  check:[{q:"Monsoons are...",c:["Seasonal winds bringing wet and dry seasons","Earthquakes","Volcanoes","Deserts"],why:"They bring the rain."},
   {q:"The main crop is...",c:["Rice","Wheat","Potatoes","Corn"],why:"Grown in paddies."},
   {q:"Never a European colony:",c:["Thailand","Vietnam","Indonesia","Myanmar"],why:"Thailand stayed independent."},
   {q:"The great river of the mainland is the...",c:["Mekong","Nile","Rhine","Volga"],why:"Six countries."},
   {q:"Most people in Indonesia are...",c:["Muslim","Buddhist","Hindu","Christian"],why:"More Muslims than any other country."},
   {q:"Island Southeast Asia has volcanoes because of the...",c:["Ring of Fire","Sahara","Gulf Stream","Urals"],why:"Plate edges."}]},
 "ss.sas": {title:"South Asia",
  big:"South Asia sits below the <b>Himalayas</b>, the world's highest mountains. It is home to <b>Hinduism and Buddhism</b>, and India, once ruled by Britain, became the <b>world's largest democracy</b> in 1947.",
  words:[["subcontinent","a large part of a continent, like India's"],["Himalayas","highest mountains on Earth, with Mount Everest"],["partition","the 1947 split of British India into India and Pakistan"],["nonviolence","protest without fighting, Gandhi's method"]],
  ways:[{name:"Mountains and rivers",icon:"🏔️",text:"Snow from the Himalayas feeds the Ganges and the Indus; people crowd along these rivers."},
   {name:"Monsoon life",icon:"🌧️",text:"The summer monsoon brings rain for crops. Too little means drought; too much floods low Bangladesh."},
   {name:"Freedom without war",icon:"✊",text:"Gandhi led marches and boycotts. In 1947 Britain left, and India and Pakistan were born."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking India is the whole region. Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka and the Maldives are South Asia too."}],
  example:{q:"Why did British India split into two countries in 1947?",steps:["Most people in India were Hindu.","Many in the northwest and east were Muslim.","Leaders divided the land mostly by religion."],answer:"India (mostly Hindu) and Pakistan (mostly Muslim) were formed."},
  why:{now:"Unit 12, March.",later:"World history: empires, independence movements and religions.",life:"Indian food, yoga and Bollywood are all over Houston."},
  check:[{q:"Mount Everest is in the...",c:["Himalayas","Alps","Andes","Urals"],why:"Nepal–China border."},
   {q:"India became independent in...",c:["1947","1776","1991","1821"],why:"From Britain."},
   {q:"Gandhi used...",c:["Nonviolent protest","An army","A king's order","Trade wars"],why:"Peaceful marches."},
   {q:"The river sacred to Hindus is the...",c:["Ganges","Thames","Amazon","Danube"],why:"Pilgrims bathe in it."},
   {q:"Hinduism and Buddhism began in...",c:["South Asia","Europe","Africa","East Asia"],why:"India and Nepal."},
   {q:"India is called the largest...",c:["Democracy","Monarchy","Desert","Island"],why:"Most voters."}]},
 "ss.swa": {title:"Southwest Asia and North Africa",
  big:"A mostly <b>dry</b> region where early civilizations grew along rivers, <b>three world religions</b> began, and <b>oil</b> now drives the economy. Fresh <b>water</b> is precious.",
  words:[["Fertile Crescent","curved farmland from the Nile to Mesopotamia"],["Mesopotamia","\"land between rivers\": the Tigris and Euphrates"],["OPEC","a group of oil-exporting countries"],["desalination","removing salt from sea water"]],
  ways:[{name:"Rivers in the desert",icon:"🏜️",text:"The Nile, Tigris and Euphrates let people farm where it hardly rains, so cities started there."},
   {name:"Three faiths",icon:"🕍",text:"Judaism, Christianity and Islam began here. Jerusalem is holy to all three."},
   {name:"Oil and water",icon:"🛢️",text:"Saudi Arabia and its neighbors have huge oil reserves, but water is scarce, so some turn sea water into fresh water."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking everyone there is Arab. Iran is mostly Persian, Turkey mostly Turkish and Israel mostly Jewish."}],
  example:{q:"Why do almost all Egyptians live near the Nile?",steps:["Most of Egypt is desert.","The Nile gives water and rich soil.","Farms and cities need both."],answer:"The river is the only big water source."},
  why:{now:"Unit 13, March to April.",later:"World history starts in Mesopotamia and Egypt.",life:"Gas prices in Texas move when oil from this region changes."},
  check:[{q:"Mesopotamia lies between the...",c:["Tigris and Euphrates","Nile and Congo","Rhine and Danube","Ganges and Indus"],why:"Land between rivers."},
   {q:"The largest hot desert is the...",c:["Sahara","Gobi","Mojave","Atacama"],why:"North Africa."},
   {q:"Jerusalem is holy to...",c:["Jews, Christians and Muslims","Hindus only","Buddhists only","No one"],why:"Three faiths."},
   {q:"The Suez Canal joins the...",c:["Mediterranean and Red Sea","Atlantic and Pacific","Black and Caspian","Arctic and Indian"],why:"Opened 1869."},
   {q:"The key resource for Saudi Arabia is...",c:["Oil","Coffee","Timber","Gold"],why:"Huge reserves."},
   {q:"Desalination makes...",c:["Fresh water from salt water","Oil from sand","Salt from rocks","Rain"],why:"Water is scarce."}]},
 "ss.ssa": {title:"Sub-Saharan Africa",
  big:"Africa south of the Sahara runs from the dry <b>Sahel</b> through <b>savannas</b> and <b>rainforest</b>. Its great empires traded gold; after European rule, most countries won <b>independence</b> in the 1950s and 1960s.",
  words:[["Sahel","dry strip south of the Sahara"],["desertification","good land turning into desert"],["savanna","grassland with scattered trees"],["apartheid","South Africa's laws separating people by race, ended in the 1990s"]],
  ways:[{name:"Bands of climate",icon:"🌍",text:"From north to the Equator: desert → Sahel → savanna → rainforest in the Congo Basin."},
   {name:"Empires of gold",icon:"👑",text:"Ghana, Mali and Songhai grew rich trading gold and salt across the Sahara. Mansa Musa of Mali is one of history's richest people."},
   {name:"Freedom",icon:"🗽",text:"Europeans split Africa into colonies. Ghana won independence in 1957; Nelson Mandela became South Africa's first Black president in 1994."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking Africa is one country or all jungle. It has 54 countries and is mostly savanna and desert."}],
  example:{q:"Why is the Sahel getting drier?",steps:["Droughts come often.","Too many animals graze and trees are cut.","Bare soil blows away."],answer:"Desertification: drought plus overuse turns land into desert."},
  why:{now:"Unit 14, April.",later:"World history and biology (human origins in the Rift Valley).",life:"Nigeria's music, movies and tech are growing fast and reach Texas."},
  check:[{q:"The Sahel is...",c:["A dry strip south of the Sahara","A rainforest","A mountain","A lake"],why:"Desertification."},
   {q:"A savanna is...",c:["Grassland with scattered trees","Ice","Coral","Rainforest"],why:"Lions and zebras."},
   {q:"Africa's highest mountain is...",c:["Kilimanjaro","Everest","Fuji","Mont Blanc"],why:"Tanzania."},
   {q:"Most African countries became independent in the...",c:["1950s–60s","1700s","1400s","2010s"],why:"Ghana first, 1957."},
   {q:"Apartheid was...",c:["Laws separating people by race","A crop","A river","An empire"],why:"Ended early 1990s."},
   {q:"Mansa Musa ruled...",c:["Mali","Rome","China","Egypt"],why:"Gold and salt trade."}]},
 "ss.aus": {title:"Australia and the Pacific Realm",
  big:"Australia is a <b>country and a continent</b>. Around it, thousands of Pacific islands are either tall <b>volcanic</b> islands or low <b>coral atolls</b>. Antarctica is kept for <b>science</b>.",
  words:[["Outback","Australia's dry interior"],["coral atoll","a low, ring-shaped coral island"],["marsupial","a mammal that carries its baby in a pouch"],["Aboriginal Australians","Australia's first people"]],
  ways:[{name:"Edges, not middle",icon:"🏖️",text:"Most Australians live on the coasts, mostly the southeast, because the Outback is so dry."},
   {name:"High and low islands",icon:"🏝️",text:"High islands like Hawaii and Fiji's big islands are volcanic, with good soil. Low islands are coral atolls with little fresh water."},
   {name:"First peoples",icon:"🪃",text:"Aboriginal Australians have lived there for tens of thousands of years. The Māori are New Zealand's first people."},
   {name:"Watch out for this trap",icon:"⚠️",text:"Thinking Sydney is Australia's capital. The capital is Canberra."}],
  example:{q:"Why are seasons in Australia opposite to Texas?",steps:["Australia is in the Southern Hemisphere.","In December the Southern Hemisphere tilts toward the Sun.","So December is summer there."],answer:"It is on the other side of the Equator."},
  why:{now:"Unit 15, May: the last unit of the year.",later:"Science: reefs, marsupials and climate.",life:"Christmas at the beach in Sydney is a real thing."},
  check:[{q:"Australia's capital is...",c:["Canberra","Sydney","Melbourne","Perth"],why:"Sydney is the biggest city."},
   {q:"The Outback is...",c:["Australia's dry interior","A coral reef","A city","An island"],why:"Few people live there."},
   {q:"A coral atoll is...",c:["A low, ring-shaped coral island","A volcano","A glacier","A desert"],why:"Low island."},
   {q:"Marsupials carry babies in a...",c:["Pouch","Nest","Shell","Burrow"],why:"Kangaroos and koalas."},
   {q:"New Zealand's first people are the...",c:["Māori","Inca","Vikings","Zulu"],why:"Polynesian voyagers."},
   {q:"Antarctica is used mainly for...",c:["Science","Farming","Cities","Mining"],why:"1959 treaty."}]}
});

(function(){
const V=window.HQ_VIS;if(!V||!window.HQ_LESSONS)return;
const P=(art,cap)=>({art,cap});
const ok='#5fd17a',no='#ff6b6f',Y='#ffc83d',B='#6fa8ff',O='#ff9a4a';
const ART={
'm6.6':{
  big:P(V.flow([['🎟️','tickets (x): I choose'],['× 8','same rate every time'],['💵','cost (y): it responds']]),'The independent quantity goes in, the rule acts on it, and the dependent quantity comes out.'),
  ways:{0:P(V.flow([['💵','cost'],['🔗','depends on'],['🎟️','tickets']]),'Read it as a sentence: what comes after "depends on" is the independent quantity.'),
    1:P(V.table([['1','8'],['2','16'],['3','24'],['5','40']],['tickets (x)','cost (y)']),'Every cost is 8 times its tickets, in every row, so the rule is y = 8x.'),
    2:P(V.bars([['1 ticket',8,B,'$8'],['2 tickets',16,B,'$16'],['3 tickets',24,B,'$24']]),'Each bar grows by the same $8: a steady y = kx pattern that would graph as a straight line.'),
    3:P(V.cols([{icon:'❓',h:'Row 1 only: 1 → 4',col:Y,lines:['×4?','+3?']},{icon:'✅',h:'Row 2: 2 → 5',col:ok,lines:['×4 gives 8 ✗','+3 gives 5 ✓']}]),'One row can fit two rules. The second row shows the real one: y = x + 3.')},
  ex:P(V.flow(['c = 8t','c = 8 × 5','c = 40'],{sym:'→'}),'Write the rule, put in 5 for t, multiply: 5 tickets cost $40.')},
'm6.14':{
  big:P(V.cols([{icon:'💳',h:'Debit',col:ok,lines:['your money','leaves your account now']},{icon:'🏦',h:'Credit',col:O,lines:['borrowed money','pay back later, maybe with interest']}]),'Two cards that look alike but work very differently.'),
  ways:{0:P(V.flow([['👛','your account'],['💳','debit card'],['🛒','store']]),'With debit, money flows straight from your own account to the store.'),
    1:P(V.tiles([['✅','pay on time','good report'],['⏰','pay late','bad report'],['🚗','borrow later','cheaper if your report is good']]),'Your credit report is a report card for paying back what you borrow.'),
    2:P(V.cols([{icon:'🎁',h:'Not paid back',col:ok,lines:['savings','scholarships','grants']},{icon:'🔁',h:'Paid back',col:no,lines:['student loans']}]),'Ways to pay for college, sorted by whether you owe it back.'),
    3:P(V.bars([['borrowed',100,B,'$100'],['paid back with interest',120,no,'$120']]),'Made-up numbers to show the idea: borrow $100, and with interest you might pay back $120.')},
  ex:P(V.table([['start','$80'],['debit −$25','$55'],['deposit +$40','$95']],['step','balance'],{hi:[1]}),'A check register: each line takes money out or puts it in, ending at $95.')},
'e6.8b':{
  big:P(V.cols([{icon:'📝',h:'Poem',col:Y,lines:['lines','stanzas','rhythm']},{icon:'🎭',h:'Play',col:B,lines:['dialogue','stage directions','acts and scenes']}]),'The building blocks of poems on one side and plays on the other.'),
  ways:{0:P(V.colm('<div style="font:18px Georgia,serif;line-height:1.6;text-align:left"><div>The house was quiet,</div><div>empty,</div><div>waiting.</div></div>'),'Three short lines instead of one sentence. Each break makes you stop on "empty" and "waiting."'),
    1:P(V.cols([{icon:'💬',h:'Dialogue (spoken)',col:ok,lines:['"I\'m fine."']},{icon:'🎬',h:'Stage direction (not spoken)',col:Y,lines:['(slams the door)']}]),'Spoken words on one side, actions on the other. Read both.'),
    2:P(V.cols([{icon:'🗣️',h:'Says',col:ok,lines:['"Sure, I\'ll do it."']},{icon:'👀',h:'Does',col:no,lines:['(looks at his shoes)']}]),'When words and actions disagree, believe the actions.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['reading (slams door) out loud','or skipping it']},{icon:'✅',h:'Do this',col:ok,lines:['read it silently as a clue']}]),'Stage directions are never spoken, but never skipped.')},
  ex:P(V.flow([['🗣️','"Sure."'],['👟','looks at his shoes'],['😬','nervous']]),'His words say yes; his action shows nerves.')},
'e6.9':{
  big:P(V.hub(['🎯','purpose'],[['🗣️','point of view'],['✨','figurative language'],['🎵','tone'],['🧱','structure']]),'Every craft choice points back to the author\'s purpose.'),
  ways:{0:P(V.tiles([['📊','inform','facts, diagrams'],['📢','persuade','opinion + reasons'],['📖','entertain','plot, characters']]),'Clues that tell you the purpose.'),
    1:P(V.cols([{icon:'🙋',h:'First person',col:Y,lines:['"I"','a character tells it']},{icon:'👁️',h:'Third person',col:B,lines:['"he, she, they"','limited or omniscient']}]),'Who is telling the story.'),
    2:P(V.tiles([['🔗','simile','like / as'],['🟰','metaphor','one thing IS another'],['🧍','personification','things act human'],['📣','hyperbole','huge exaggeration']]),'Four kinds of figurative language.'),
    3:P(V.cols([{icon:'✍️',h:'Tone',col:Y,lines:['the AUTHOR\'s attitude']},{icon:'😊',h:'Mood',col:B,lines:['how YOU feel reading']}]),'Tone belongs to the writer; mood belongs to the reader.')},
  ex:P(V.flow([['🏚️','house groans'],['🌩️','storm claws'],['😨','tense, spooky mood']]),'Personification makes the house and storm feel alive.')},
'ss.cult':{
  big:P(V.tiles([['🗣️','language'],['🕊️','religion'],['🍲','food'],['👘','clothing'],['🎉','customs'],['🎨','arts']]),'Six parts of culture. Together they are a group\'s way of life.'),
  ways:{0:P(V.stack([['you can see: food, clothes, language',Y],['hidden: beliefs, values, family roles',B]],{bh:46}),'The culture iceberg: a little shows on top, most of it is below the surface.'),
    1:P(V.flow([['🇮🇹','pizza'],['🇰🇷','K-pop'],['🇲🇽','tacos'],['🤠','all in Texas']]),'Cultural diffusion: traits travel by migration, trade and technology.'),
    2:P(V.cols([{icon:'🕍',h:'Southwest Asia',col:Y,lines:['Judaism','Christianity','Islam','one God']},{icon:'🪷',h:'South Asia',col:O,lines:['Hinduism','Buddhism']}]),'Where the five major world religions began.'),
    3:P(V.cols([{icon:'❌',h:'Ethnocentrism',col:no,lines:['"their way is weird"']},{icon:'✅',h:'Geographer',col:ok,lines:['"why do they do it that way?"']}]),'Study a culture on its own terms.')},
  ex:P(V.flow([['🍣','sushi (from Japan)'],['🚚','migration and trade'],['🏙️','restaurants in Houston']]),'A culture trait moved to a new place: diffusion.')},
'ss.hum':{
  big:P(V.tiles([['💧','water'],['🌾','flat land'],['🌤️','mild climate'],['💼','jobs']]),'What pulls people to a place.'),
  ways:{0:P(V.cols([{icon:'⬅️',h:'Push (leave)',col:no,lines:['war','drought','no jobs']},{icon:'➡️',h:'Pull (come)',col:ok,lines:['jobs','safety','family','schools']}]),'Reasons to leave on one side, reasons to come on the other.'),
    1:P(V.flow(['people','÷ area','= density']),'Density is a division problem.'),
    2:P(V.tiles([['🗽','New York','harbor'],['🏙️','Houston','ship channel'],['🗼','Paris','Seine River'],['🏯','Shanghai','Chang Jiang']]),'Big cities and the water beside them.'),
    3:P(V.bars([['Canada',4,B,'about 4 per sq km'],['Bangladesh',1300,no,'about 1,300 per sq km']]),'Canada has far more land, but Bangladesh is packed far tighter.')},
  ex:P(V.bars([['Town A',100,B,'100 per sq mi'],['Town B',300,O,'300 per sq mi']]),'Town B has fewer people but much less land, so it is three times as dense.')},
'ss.eur':{
  big:P(V.tiles([['⛵','peninsulas','Italy, Spain, Greece'],['🏛️','ideas','democracy, Roman law'],['🏭','Industrial Revolution','Britain'],['🇪🇺','EU','27 countries']]),'Four big ideas about Europe.'),
  ways:{0:P(V.tiles([['🇮🇹','Italy'],['🇪🇸','Spain and Portugal'],['🇬🇷','Greece'],['🇳🇴','Scandinavia']]),'Europe\'s main peninsulas, each with water on three sides.'),
    1:P(V.flow([['🏛️','Greece: democracy'],['🛣️','Rome: laws and roads'],['🏭','Britain: factories']]),'Ideas that started in Europe and spread around the world.'),
    2:P(V.flow([['⚔️','two world wars'],['🤝','working together'],['🇪🇺','European Union']]),'Trade partners are less likely to fight.'),
    3:P(V.cols([{icon:'🇨🇦',h:'Eastern Canada',col:B,lines:['cold, icy winters']},{icon:'🇬🇧',h:'Britain, same latitude',col:ok,lines:['mild, rainy winters','warm ocean current']}]),'Same distance from the Equator, very different winters.')},
  ex:P(V.hub(['🏭','Britain first'],[['⛏️','coal and iron'],['⚓','ports'],['💰','trade money']]),'Three things Britain had that factories needed.')},
'ss.rus':{
  big:P(V.cols([{icon:'🏙️',h:'European Russia',col:ok,lines:['west of the Urals','most people','Moscow']},{icon:'❄️',h:'Siberia (Asia)',col:B,lines:['east of the Urals','few people','permafrost']}]),'The Urals split Russia into a crowded west and a cold, empty east.'),
  ways:{0:P(V.bars([['Russia',17.1,no,'17.1 million sq km'],['Canada',10,B,'10.0'],['USA',9.8,Y,'9.8']]),'Russia is far bigger than the next largest countries.'),
    1:P(V.flow([['❄️','permafrost'],['🚫','hard to farm or build'],['🏙️','people live west']]),'Cold ground pushes people west.'),
    2:P(V.flow([['🏛️','Soviet Union'],['1991','breaks up'],['🧩','15 republics']]),'Russia is one of the 15 pieces.'),
    3:P(V.cols([{icon:'🧩',h:'Soviet Union',col:no,lines:['15 republics','ended 1991']},{icon:'🇷🇺',h:'Russia',col:ok,lines:['the biggest of the 15','a country today']}]),'Russia was part of the Soviet Union, not the whole thing.')},
  ex:P(V.hub(['❄️','Siberia'],[['🥶','extreme cold'],['🧊','frozen ground'],['🛤️','huge distances']]),'Three reasons few people live in Siberia.')},
'ss.eas':{
  big:P(V.tiles([['🇨🇳','China','rivers, Great Wall'],['🇯🇵','Japan','islands, Ring of Fire'],['🇰🇷','Koreas','one peninsula, two countries'],['🇲🇳','Mongolia','Gobi Desert']]),'The main countries of East Asia.'),
  ways:{0:P(V.tiles([['🟡','Huang He','Yellow River: first cities'],['🔵','Chang Jiang','Yangtze: Asia\'s longest']]),'China\'s two great rivers.'),
    1:P(V.flow([['🧱','plates meet'],['🌋','volcanoes'],['🌊','earthquakes and tsunamis']]),'Why Japan shakes.'),
    2:P(V.cols([{icon:'🔒',h:'North Korea',col:no,lines:['dictatorship','command economy']},{icon:'🗳️',h:'South Korea',col:ok,lines:['democracy','market economy']}]),'Same peninsula, opposite systems.'),
    3:P(V.tiles([['🇨🇳','Mandarin Chinese'],['🇯🇵','Japanese'],['🇰🇷','Korean']]),'Three different languages.')},
  ex:P(V.flow([['⛰️','mostly mountains'],['🏖️','flat land on coasts'],['🏙️','cities on coasts']]),'Japan\'s people crowd onto its coastal plains.')},
'ss.sea':{
  big:P(V.cols([{icon:'🛶',h:'Mainland',col:Y,lines:['Vietnam','Thailand','Cambodia','Laos','Myanmar']},{icon:'🏝️',h:'Islands',col:B,lines:['Indonesia','the Philippines','Malaysia (part)','Singapore']}]),'The two parts of Southeast Asia.'),
  ways:{0:P(V.tiles([['🏞️','Mekong River','mainland'],['🌋','Ring of Fire','islands']]),'Rivers on the mainland, volcanoes on the islands.'),
    1:P(V.flow([['🌧️','summer monsoon'],['💧','flooded paddies'],['🌾','rice']]),'The rain grows the rice.'),
    2:P(V.flow([['⛵','European and U.S. colonies'],['🏳️','independence after WWII'],['🇹🇭','Thailand: never a colony']]),'Colonies and freedom.'),
    3:P(V.tiles([['🇹🇭','Thailand','mostly Buddhist'],['🇮🇩','Indonesia','mostly Muslim'],['🇵🇭','Philippines','mostly Christian']]),'Three neighbors, three main religions.')},
  ex:P(V.flow([['🌧️','monsoon rain'],['🌾','paddies flood'],['🍚','rice harvest']]),'The farmer\'s year follows the monsoon.')},
'ss.sas':{
  big:P(V.tiles([['🏔️','Himalayas','Mount Everest'],['🕉️','Hinduism and Buddhism','began here'],['🗳️','India','largest democracy, 1947']]),'Three big ideas about South Asia.'),
  ways:{0:P(V.flow([['🏔️','Himalayan snow'],['🏞️','Ganges and Indus'],['👨‍👩‍👧','crowded river valleys']]),'Mountains feed rivers, rivers feed people.'),
    1:P(V.cols([{icon:'🏜️',h:'Too little rain',col:O,lines:['drought','crops fail']},{icon:'🌊',h:'Too much rain',col:B,lines:['floods','Bangladesh']}]),'The monsoon helps, but can hurt both ways.'),
    2:P(V.flow([['🇬🇧','British rule'],['✊','Gandhi: nonviolence'],['1947','India and Pakistan']]),'The road to independence.'),
    3:P(V.tiles([['🇮🇳','India'],['🇵🇰','Pakistan'],['🇧🇩','Bangladesh'],['🇳🇵','Nepal'],['🇧🇹','Bhutan'],['🇱🇰','Sri Lanka'],['🇲🇻','Maldives']]),'All seven are South Asia.')},
  ex:P(V.cols([{icon:'🇮🇳',h:'India',col:O,lines:['mostly Hindu']},{icon:'🇵🇰',h:'Pakistan',col:ok,lines:['mostly Muslim']}]),'The 1947 partition, mostly along religious lines.')},
'ss.swa':{
  big:P(V.tiles([['🏜️','dry land'],['🏞️','river civilizations'],['🕍','three faiths'],['🛢️','oil'],['💧','scarce water']]),'Five big ideas about Southwest Asia and North Africa.'),
  ways:{0:P(V.tiles([['🇪🇬','Nile','Egypt'],['🇮🇶','Tigris and Euphrates','Mesopotamia']]),'Rivers that made farming possible in a desert.'),
    1:P(V.hub(['🏛️','Jerusalem'],[['✡️','Judaism'],['✝️','Christianity'],['☪️','Islam']]),'One city, holy to three religions.'),
    2:P(V.cols([{icon:'🛢️',h:'Plenty',col:ok,lines:['oil']},{icon:'💧',h:'Scarce',col:no,lines:['fresh water']}]),'Rich in oil, short on water.'),
    3:P(V.tiles([['🇸🇦','Saudi Arabia','Arab'],['🇮🇷','Iran','Persian'],['🇹🇷','Turkey','Turkish'],['🇮🇱','Israel','Jewish']]),'Many peoples, not one.')},
  ex:P(V.flow([['🏜️','desert all around'],['🏞️','the Nile'],['🏙️','people along the river']]),'Water decides where Egyptians live.')},
'ss.ssa':{
  big:P(V.stack([['Sahara: desert','#c08a52'],['Sahel: dry strip',Y],['savanna: grassland','#8fbf5a'],['rainforest: Congo Basin',ok]],{bh:36}),'North to south, the land gets wetter: desert, Sahel, savanna, rainforest.'),
  ways:{0:P(V.flow([['🏜️','desert'],['🌾','Sahel'],['🦒','savanna'],['🌳','rainforest']]),'Climate bands from north to the Equator.'),
    1:P(V.flow([['🪙','gold from the south'],['🐪','caravans'],['🧂','salt from the north']]),'The gold-salt trade that made Mali rich.'),
    2:P(V.flow([['🏳️','colonies'],['1957','Ghana free'],['1994','Mandela president']]),'From colonies to independence.'),
    3:P(V.bars([['savanna and desert',70,Y,'most of Africa'],['rainforest',15,ok,'a smaller part']]),'Rough shares to show the idea: Africa is mostly savanna and desert, not jungle.')},
  ex:P(V.flow([['☀️','drought'],['🐐','overgrazing'],['🏜️','desert spreads']]),'How desertification happens in the Sahel.')},
'ss.aus':{
  big:P(V.tiles([['🇦🇺','Australia','country and continent'],['🇳🇿','New Zealand','Māori'],['🏝️','Pacific islands','high and low'],['🧊','Antarctica','science only']]),'The Pacific realm.'),
  ways:{0:P(V.cols([{icon:'🏖️',h:'Coasts',col:ok,lines:['Sydney','Melbourne','most people']},{icon:'🏜️',h:'Outback',col:O,lines:['dry interior','few people']}]),'Australians live on the edges.'),
    1:P(V.cols([{icon:'🌋',h:'High island',col:no,lines:['volcanic','good soil','fresh water']},{icon:'🪸',h:'Low island (atoll)',col:B,lines:['coral','sandy soil','little fresh water']}]),'Two kinds of Pacific islands.'),
    2:P(V.tiles([['🇦🇺','Aboriginal Australians','tens of thousands of years'],['🇳🇿','Māori','New Zealand']]),'The first peoples.'),
    3:P(V.cols([{icon:'❌',h:'Trap',col:no,lines:['Sydney']},{icon:'✅',h:'Capital',col:ok,lines:['Canberra']}]),'The biggest city is not the capital.')},
  ex:P(V.cols([{icon:'🤠',h:'Texas in December',col:B,lines:['tilted away','winter']},{icon:'🦘',h:'Australia in December',col:O,lines:['tilted toward','summer']}]),'Opposite hemispheres, opposite seasons.')}
};
const CS=(items,end,caps,o)=>V.chainSteps(items,Object.assign({end,caps},o||{}));
const STEPS={
'ss.cult':CS([['🍣','food is a culture trait'],['✈️','came from Japan by migration and trade'],['📍','spread to a new place']],['🌐','cultural diffusion'],
  ['Food, language and music are all traits of a culture.','People and trade carried sushi from Japan.','A trait showing up somewhere new is diffusion.']),
'ss.eur':CS([['⛏️','coal and iron'],['🚢','rivers and ports'],['💰','money from trade']],['🏭','factories started there first'],
  ['Resources to power and build machines.','Ways to ship goods.','Money to build factories. All three came together in Britain.'],{syms:['+','+']}),
'ss.rus':CS([['🥶','extremely cold'],['🧊','permafrost'],['🛤️','huge distances']],['🏙️','people live in the west'],
  ['Siberia has some of the coldest winters on Earth.','Frozen ground makes farming and building hard.','Far from everything, so travel and trade cost a lot.'],{syms:['+','+']}),
'ss.eas':CS([['⛰️','Japan: mostly mountains'],['🏖️','flat land: on the coasts'],['🏙️','farms, ports, cities there']],['📍','people packed on the coasts'],
  ['Most of Japan is too steep to build on.','The flat land is mostly by the sea.','People need flat land for farms and cities, and the sea for ports.']),
'ss.sea':CS([['🌾','rice needs lots of water'],['🌧️','summer monsoon: heavy rain'],['💧','rain floods the paddies']],['✅','the monsoon waters the rice'],
  ['Rice grows standing in water.','The monsoon brings months of rain.','That rain fills the paddies, so farmers depend on it.']),
'ss.sas':CS([['🕉️','most of India: Hindu'],['☪️','northwest and east: many Muslims'],['✂️','divided mostly by religion']],['🗺️','India and Pakistan'],
  ['The biggest group was Hindu.','Large Muslim areas were in the northwest and east.','Leaders drew borders mostly along those lines.']),
'ss.swa':CS([['🏜️','most of Egypt: desert'],['🌊','the Nile: water and rich soil'],['🏘️','farms and cities need both']],['📍','people live by the Nile'],
  ['Very little rain falls in most of Egypt.','The river brings water and leaves rich soil along its banks.','So almost everyone lives in that green strip.']),
'ss.ssa':CS([['☀️','droughts come often'],['🐐','overgrazing and cutting trees'],['💨','bare soil blows away']],['🏜️','desertification'],
  ['Dry years hit the Sahel again and again.','Too many animals and too few trees leave the ground bare.','Wind carries the soil away, and the land turns to desert.']),
'ss.aus':CS([['🌏','Southern Hemisphere'],['☀️','in December it tilts toward the Sun'],['🏖️','December = summer there']],['🔄','opposite seasons'],
  ['Australia is below the Equator.','In December the southern half leans toward the Sun.','So while Texas has winter, Australia has summer.'],{top:k=>k===1?V.tilt():''})
};
for(const k in STEPS){if(ART[k])ART[k].ex=Object.assign({},ART[k].ex,{steps:STEPS[k]})}
V.merge(window.HQ_LESSONS,ART);if(window.HQ_LESSON_STEPS)V.merge(window.HQ_LESSONS,window.HQ_LESSON_STEPS);
if(window.HQ_LESSON_ART)Object.assign(window.HQ_LESSON_ART,ART);
})();

self.KIDS=self.KIDS||{};self.KIDS.aria={key:'aria',name:'Star',game:'Spotlight HQ',folder:'spotlight',prefix:'AHQ1-',coin:'gems',pro:'she',
  TEKS:window.HQ_TEKS||[],SUBJECTS:window.HQ_SUBJECTS||{},MULT:window.HQ_MULT||{},
  MISSIONS:(window.HQ_MISSIONS||[]).concat(window.HQ_FOCUS_MISSIONS||[]),
  FOCUS:(window.HQ_FOCUS_MISSIONS||[]).filter(m=>m.focus).map(m=>m.id).concat(window.HQ_FOCUS_EXTRA||[]),
  LESSONS:window.HQ_LESSONS||{},SCHOOL:window.HQ_SCHOOL||null};
})();